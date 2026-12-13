import type { CalibratedSceneConfig, Point2D } from './mockupCompositor';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// The last segment closes off the photograph's insert. Keep that segment
// straight so it can't tug either end of the visible contour towards it.
function traceContact(ctx: CanvasRenderingContext2D, path: Point2D[]) {
  ctx.beginPath();
  ctx.moveTo(...path[0]);
  for (let i = 1; i < path.length; i++) {
    const p = path[i - 1], q = path[i];
    const prev = path[i - 2] || p, next = path[i + 1] || q;
    ctx.bezierCurveTo(
      p[0] + (q[0] - prev[0]) / 6, p[1] + (q[1] - prev[1]) / 6,
      q[0] - (next[0] - p[0]) / 6, q[1] - (next[1] - p[1]) / 6, q[0], q[1]
    );
  }
  ctx.closePath();
}

// Three separable box passes approximate a Gaussian. Cost is independent of
// shadow width and the result is the same on browsers without canvas filters.
function soften(mask: Uint8ClampedArray, width: number, sigma: number) {
  const height = mask.length / width;
  const out = mask.slice(), tmp = new Uint8ClampedArray(mask.length);
  const pass = (src: Uint8ClampedArray, dst: Uint8ClampedArray, length: number, stride: number,
                count: number, step: number, radius: number) => {
    const divisor = 2 * radius + 1;
    for (let line = 0; line < count; line++) {
      const start = line * step;
      let sum = src[start] * radius;
      for (let k = 0; k <= radius; k++) sum += src[start + Math.min(k, length - 1) * stride];
      for (let j = 0; j < length; j++) {
        dst[start + j * stride] = sum / divisor;
        sum += src[start + Math.min(j + radius + 1, length - 1) * stride]
             - src[start + Math.max(j - radius, 0) * stride];
      }
    }
  };
  let variance = sigma * sigma;
  for (let i = 3; i > 0; i--) {
    const r = Math.round((Math.sqrt(1 + 12 * variance / i) - 1) / 2);
    if (r < 1) continue;
    pass(out, tmp, width, 1, height, width, r);
    pass(tmp, out, height, width, width, 1, r);
    variance = Math.max(0, variance - r * (r + 1) / 3);
  }
  return out;
}

/** Composite only the small rectangles where an object covers the new surface.
 * Fully covered pixels expose the unmodified photo. At the boundary, estimate
 * the foreground colour from inside the finger so the old print cannot fringe it.
 */
export function applyContacts(
  photo: CanvasRenderingContext2D, surface: ImageData, left: number, top: number,
  cfg: CalibratedSceneConfig, scale: number, strength: number
) {
  const { width: w, height: h } = photo.canvas;
  const { data, width, height } = surface;
  for (const contact of cfg.foregroundPolygons ?? []) {
    const points: Point2D[] = contact.points.map(([x, y]) => [x * w, y * h]);
    if (points.length < 3) continue;
    const [offsetX, offsetY, sigma, opacity] = contact.shadow;
    const dx = Math.round(offsetX * scale), dy = Math.round(offsetY * scale);
    const spread = Math.ceil(sigma * scale * 3) + 6;
    const x0 = Math.max(0, Math.floor(Math.min(...points.map(p => p[0]))) - spread + Math.min(0, dx));
    const y0 = Math.max(0, Math.floor(Math.min(...points.map(p => p[1]))) - spread + Math.min(0, dy));
    const x1 = Math.min(w, Math.ceil(Math.max(...points.map(p => p[0]))) + spread + Math.max(0, dx));
    const y1 = Math.min(h, Math.ceil(Math.max(...points.map(p => p[1]))) + spread + Math.max(0, dy));
    const pw = x1 - x0, ph = y1 - y0;
    if (pw < 1 || ph < 1 || x1 <= left || y1 <= top || x0 >= left + width || y0 >= top + height) continue;
    const canvas = document.createElement('canvas');
    canvas.width = pw; canvas.height = ph;
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    ctx.translate(-x0, -y0);
    traceContact(ctx, points);
    ctx.fill();
    const pixels = ctx.getImageData(0, 0, pw, ph).data;
    const mask = new Uint8ClampedArray(pw * ph);
    for (let i = 0; i < mask.length; i++) mask[i] = pixels[i * 4 + 3];
    const feather = Math.max(0.65, contact.featherPx * scale);
    const alpha = soften(mask, pw, feather);
    const tight = soften(mask, pw, Math.max(1.6, feather * 1.85));
    const diffuse = soften(mask, pw, sigma * scale);
    const original = photo.getImageData(x0, y0, pw, ph).data;

    for (let y = Math.max(top, y0); y < Math.min(y1, top + height); y++) {
      for (let x = Math.max(left, x0); x < Math.min(x1, left + width); x++) {
        const i = ((y - top) * width + x - left) * 4;
        if (!data[i + 3]) continue;
        const u = x - x0, v = y - y0, k = v * pw + u;
        if (alpha[k] >= 253) {
          data[i + 3] = 0;
          continue;
        }
        const cast = diffuse[Math.max(0, Math.min(ph - 1, v - dy)) * pw + Math.max(0, Math.min(pw - 1, u - dx))];
        const shade = Math.min(0.55, (cast * opacity + tight[k] * 0.24) * strength / 255);
        if (shade < 0.001 && !alpha[k]) continue;
        // A small amount of warm reflected light survives the contact shadow.
        data[i] *= 1 - shade * 0.92;
        data[i + 1] *= 1 - shade;
        data[i + 2] *= 1 - shade * 1.035;
        if (!alpha[k]) continue;

        const a = alpha[k] / 255;
        const gx = alpha[k + Number(u < pw - 1)] - alpha[k - Number(u > 0)];
        const gy = alpha[k + pw * Number(v < ph - 1)] - alpha[k - pw * Number(v > 0)];
        const step = (2.5 * feather + 1) / (Math.hypot(gx, gy) || 1);
        const ix = Math.max(0, Math.min(pw - 1, u + Math.round(gx * step)));
        const iy = Math.max(0, Math.min(ph - 1, v + Math.round(gy * step)));
        const seed = iy * pw + ix;
        const correction = clamp01((1 - a) * 1.7) * alpha[seed] / 255;
        for (let c = 0; c < 3; c++) {
          const source = original[k * 4 + c];
          const clean = source + (original[seed * 4 + c] - source) * correction;
          data[i + c] += a * (clean - data[i + c]);
        }
      }
    }
  }
}

