import piexif from 'piexifjs';

// EXIF 2.31 timezone offset tags are omitted from piexifjs 1.0.6's built-in tag table.
// Registering them explicitly enables valid serialization via piexif.dump().
const EXIF_TAG_OFFSET_TIME = 36880;
const EXIF_TAG_OFFSET_TIME_ORIGINAL = 36881;
const EXIF_TAG_OFFSET_TIME_DIGITIZED = 36882;

if (piexif?.TAGS?.Exif) {
  piexif.TAGS.Exif[EXIF_TAG_OFFSET_TIME] = { name: 'OffsetTime', type: 'Ascii' };
  piexif.TAGS.Exif[EXIF_TAG_OFFSET_TIME_ORIGINAL] = { name: 'OffsetTimeOriginal', type: 'Ascii' };
  piexif.TAGS.Exif[EXIF_TAG_OFFSET_TIME_DIGITIZED] = { name: 'OffsetTimeDigitized', type: 'Ascii' };
}

export interface CameraDeviceProfile {
  id: string;
  make: string;
  model: string;
  softwarePool: string[];
  hostComputer?: string;
  focalLength: [number, number];
  focalLength35mm: number;
  fNumbers: [number, number][];
  lensMake: string;
  lensModel: string;
  lensSpec: [number, number][];
  isoPool: number[];
  shutterDenomPool: number[];
}

const CAMERA_PROFILES: readonly CameraDeviceProfile[] = [
  {
    id: 'iphone-15-pro',
    make: 'Apple',
    model: 'iPhone 15 Pro',
    softwarePool: ['17.5.1', '17.6.1', '18.0.1', '18.1'],
    hostComputer: 'iPhone 15 Pro',
    focalLength: [686, 100],
    focalLength35mm: 24,
    fNumbers: [[178, 100]],
    lensMake: 'Apple',
    lensModel: 'iPhone 15 Pro back triple camera 6.86mm f/1.78',
    lensSpec: [[222, 100], [900, 100], [178, 100], [280, 100]],
    isoPool: [50, 64, 80, 100, 125, 160, 200, 250, 320, 400],
    shutterDenomPool: [60, 100, 120, 125, 160, 200, 250, 320, 500, 800]
  },
  {
    id: 'iphone-16-pro',
    make: 'Apple',
    model: 'iPhone 16 Pro',
    softwarePool: ['18.0', '18.0.1', '18.1', '18.2'],
    hostComputer: 'iPhone 16 Pro',
    focalLength: [6765, 1000],
    focalLength35mm: 24,
    fNumbers: [[178, 100]],
    lensMake: 'Apple',
    lensModel: 'iPhone 16 Pro back triple camera 6.765mm f/1.78',
    lensSpec: [[222, 100], [1566, 100], [178, 100], [280, 100]],
    isoPool: [50, 64, 80, 100, 125, 160, 200, 250, 320],
    shutterDenomPool: [60, 100, 120, 160, 240, 320, 500, 1000]
  },
  {
    id: 'iphone-14-pro',
    make: 'Apple',
    model: 'iPhone 14 Pro',
    softwarePool: ['17.4.1', '17.6.1', '18.0'],
    hostComputer: 'iPhone 14 Pro',
    focalLength: [686, 100],
    focalLength35mm: 24,
    fNumbers: [[178, 100]],
    lensMake: 'Apple',
    lensModel: 'iPhone 14 Pro back triple camera 6.86mm f/1.78',
    lensSpec: [[222, 100], [900, 100], [178, 100], [280, 100]],
    isoPool: [50, 64, 80, 100, 125, 160, 250, 320],
    shutterDenomPool: [60, 100, 120, 160, 250, 400, 640]
  },
  {
    id: 'samsung-s24-ultra',
    make: 'samsung',
    model: 'SM-S928B',
    softwarePool: ['S928BXXU3AXH7', 'S928BXXS3AXG1', 'S928BXXU4AYB2'],
    focalLength: [630, 100],
    focalLength35mm: 23,
    fNumbers: [[170, 100]],
    lensMake: 'samsung',
    lensModel: 'Samsung Galaxy S24 Ultra Wide Camera 6.3mm f/1.7',
    lensSpec: [[220, 100], [1800, 100], [170, 100], [340, 100]],
    isoPool: [50, 64, 80, 100, 125, 160, 200, 250, 320, 400],
    shutterDenomPool: [60, 100, 125, 180, 250, 400, 640, 1000]
  },
  {
    id: 'huawei-p60-pro',
    make: 'HUAWEI',
    model: 'MNA-LX9',
    softwarePool: ['EMUI 13.1.0.210', 'EMUI 14.0.0.148', 'HarmonyOS 4.0.0.162'],
    focalLength: [610, 100],
    focalLength35mm: 27,
    // Authentic Huawei P60 Pro variable physical aperture blades
    fNumbers: [[140, 100], [200, 100], [280, 100], [400, 100]],
    lensMake: 'HUAWEI',
    lensModel: 'HUAWEI P60 Pro XMAGE 27mm f/1.4-4.0',
    lensSpec: [[270, 100], [900, 100], [140, 100], [400, 100]],
    isoPool: [50, 64, 100, 125, 160, 200, 250, 400],
    shutterDenomPool: [50, 100, 125, 200, 320, 500, 800]
  },
  {
    id: 'pixel-8-pro',
    make: 'Google',
    model: 'Pixel 8 Pro',
    softwarePool: ['HDR+ 1.0.619773893zd', 'HDR+ 1.0.642190441zd', 'HDR+ 1.0.668142110zd'],
    focalLength: [690, 100],
    focalLength35mm: 24,
    fNumbers: [[168, 100]],
    lensMake: 'Google',
    lensModel: 'Pixel 8 Pro back camera 6.9mm f/1.68',
    lensSpec: [[223, 100], [1800, 100], [168, 100], [280, 100]],
    isoPool: [45, 64, 80, 100, 125, 160, 200, 320],
    shutterDenomPool: [60, 100, 120, 160, 250, 500, 800]
  },
  {
    id: 'xiaomi-14-ultra',
    make: 'Xiaomi',
    model: '24030PN60G',
    softwarePool: ['OS1.0.12.0.UNAEUXM', 'OS1.0.16.0.UNAEUXM', 'OS2.0.3.0.VNAEUXM'],
    focalLength: [870, 100],
    focalLength35mm: 23,
    fNumbers: [[163, 100], [200, 100], [280, 100]],
    lensMake: 'Leica',
    lensModel: 'Leica Summilux 23mm f/1.63-4.0 ASPH',
    lensSpec: [[120, 100], [1200, 100], [163, 100], [400, 100]],
    isoPool: [50, 64, 80, 100, 125, 160, 200, 320],
    shutterDenomPool: [60, 100, 125, 200, 320, 640, 1000]
  }
];

function cryptoRandomFloat(): number {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    globalThis.crypto.getRandomValues(arr);
    return arr[0] / 4294967296;
  }
  return Math.random();
}

function cryptoRandomInt(minInclusive: number, maxInclusive: number): number {
  const span = maxInclusive - minInclusive + 1;
  return minInclusive + Math.floor(cryptoRandomFloat() * span);
}

function pickRandom<T>(items: readonly T[]): T {
  return items[cryptoRandomInt(0, items.length - 1)];
}

/**
 * Zero-mean lookup table mapping uniform random bytes [0..255] to sub-visual
 * RGB micro-perturbations in [-2, +2]:
 * - ~43.75% -> 0
 * - ~25.00% -> +1, ~25.00% -> -1
 * - ~3.125% -> +2, ~3.125% -> -2
 * Exact mean = 0; keeps PSNR ~48+ dB while producing unique cryptographic hashes.
 */
const NOISE_LUT = (() => {
  const lut = new Int8Array(256);
  for (let i = 0; i < 256; i++) {
    if (i < 8) lut[i] = -2;
    else if (i < 72) lut[i] = -1;
    else if (i < 184) lut[i] = 0;
    else if (i < 248) lut[i] = 1;
    else lut[i] = 2;
  }
  return lut;
})();

/**
 * Clones a source canvas onto a fresh working canvas and injects an imperceptible
 * cryptographically random pixel noise layer (CSPRNG) across RGB channels.
 */
export function prepareFingerprintedCanvas(sourceCanvas: HTMLCanvasElement): HTMLCanvasElement {
  const width = Math.max(1, sourceCanvas.width || 1);
  const height = Math.max(1, sourceCanvas.height || 1);
  const workCanvas = document.createElement('canvas');
  workCanvas.width = width;
  workCanvas.height = height;

  const ctx = workCanvas.getContext('2d');
  if (!ctx) {
    return sourceCanvas;
  }

  ctx.drawImage(sourceCanvas, 0, 0, width, height);

  try {
    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    const hasCrypto = typeof globalThis !== 'undefined' && Boolean(globalThis.crypto?.getRandomValues);

    // Web Crypto API enforces max 65,536 bytes per getRandomValues() call
    const CHUNK_SIZE = 65536;
    const randBuffer = new Uint8Array(CHUNK_SIZE);
    let randCursor = CHUNK_SIZE; // triggers immediate refill on first pixel

    const nextByte = (): number => {
      if (randCursor >= CHUNK_SIZE) {
        if (hasCrypto) {
          globalThis.crypto.getRandomValues(randBuffer);
        } else {
          for (let k = 0; k < CHUNK_SIZE; k++) {
            randBuffer[k] = (Math.random() * 256) | 0;
          }
        }
        randCursor = 0;
      }
      return randBuffer[randCursor++];
    };

    for (let i = 0; i < pixels.length; i += 4) {
      // Preserve fully transparent pixels untouched
      if (pixels[i + 3] === 0) {
        continue;
      }

      // Apply independent zero-mean micro-deltas to R, G, B (Uint8ClampedArray auto-clamps [0..255])
      pixels[i] = pixels[i] + NOISE_LUT[nextByte()];
      pixels[i + 1] = pixels[i + 1] + NOISE_LUT[nextByte()];
      pixels[i + 2] = pixels[i + 2] + NOISE_LUT[nextByte()];
    }

    ctx.putImageData(imageData, 0, 0);
  } catch (err) {
    console.warn('Skipping pixel fingerprint noise layer:', err);
  }

  return workCanvas;
}

/**
 * Generates a realistic capture timestamp between 1 and 14 days ago, weighted
 * naturally toward plausible daytime and evening hours (08:00–22:59).
 */
function generateRecentCaptureTimestamp(): { date: Date; subSecStr: string } {
  const now = new Date();
  const daysAgo = cryptoRandomInt(1, 14);
  const target = new Date(now.getTime() - daysAgo * 86400_000);

  // 88% chance of realistic daytime/evening capture (08:00–22:59), 12% late/early hours
  const isDayOrEvening = cryptoRandomFloat() < 0.88;
  const hour = isDayOrEvening ? cryptoRandomInt(8, 22) : pickRandom([0, 6, 7, 23]);
  const minute = cryptoRandomInt(0, 59);
  const second = cryptoRandomInt(0, 59);
  const millis = cryptoRandomInt(0, 999);

  target.setHours(hour, minute, second, millis);

  return {
    date: target,
    subSecStr: millis.toString().padStart(3, '0')
  };
}

/**
 * Builds serialized EXIF bytes ("Exif\0\0..." header + TIFF IFDs) for a randomly
 * selected flagship smartphone profile with physically coherent exposure settings
 * and a recent capture timestamp (1–14 days ago).
 */
function buildRandomCameraExifBytes(width: number, height: number): string {
  const profile = pickRandom(CAMERA_PROFILES);
  const software = pickRandom(profile.softwarePool);
  const fNumber = pickRandom(profile.fNumbers);
  const iso = pickRandom(profile.isoPool);
  const shutterDenom = pickRandom(profile.shutterDenomPool);
  const { date, subSecStr } = generateRecentCaptureTimestamp();

  const pad = (n: number) => n.toString().padStart(2, '0');
  const dateStr = `${date.getFullYear()}:${pad(date.getMonth() + 1)}:${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const absOffset = Math.abs(offsetMinutes);
  const offsetStr = `${sign}${pad(Math.floor(absOffset / 60))}:${pad(absOffset % 60)}`;

  // Physically coherent APEX values from Aperture, Shutter Speed, and ISO
  const fVal = fNumber[0] / fNumber[1];
  const shutterApex = Math.round(Math.log2(shutterDenom) * 1000);
  const apertureApex = Math.round(2 * Math.log2(fVal) * 1000);
  const brightnessVal = Math.round(Math.log2((fVal * fVal * shutterDenom) / (iso / 100)) * 100);

  const zeroth: Record<number, any> = {};
  const exif: Record<number, any> = {};
  const gps: Record<number, any> = {};

  zeroth[piexif.ImageIFD.Make] = profile.make;
  zeroth[piexif.ImageIFD.Model] = profile.model;
  zeroth[piexif.ImageIFD.Software] = software;
  zeroth[piexif.ImageIFD.Orientation] = 1;
  zeroth[piexif.ImageIFD.XResolution] = [72, 1];
  zeroth[piexif.ImageIFD.YResolution] = [72, 1];
  zeroth[piexif.ImageIFD.ResolutionUnit] = 2;
  zeroth[piexif.ImageIFD.DateTime] = dateStr;
  if (profile.hostComputer) {
    zeroth[piexif.ImageIFD.HostComputer] = profile.hostComputer;
  }

  exif[piexif.ExifIFD.ExposureTime] = [1, shutterDenom];
  exif[piexif.ExifIFD.FNumber] = fNumber;
  exif[piexif.ExifIFD.ExposureProgram] = 2; // Normal program
  exif[piexif.ExifIFD.ISOSpeedRatings] = iso;
  exif[piexif.ExifIFD.ExifVersion] = '0232';
  exif[piexif.ExifIFD.DateTimeOriginal] = dateStr;
  exif[piexif.ExifIFD.DateTimeDigitized] = dateStr;
  exif[EXIF_TAG_OFFSET_TIME] = offsetStr;
  exif[EXIF_TAG_OFFSET_TIME_ORIGINAL] = offsetStr;
  exif[EXIF_TAG_OFFSET_TIME_DIGITIZED] = offsetStr;
  exif[piexif.ExifIFD.SubSecTime] = subSecStr;
  exif[piexif.ExifIFD.SubSecTimeOriginal] = subSecStr;
  exif[piexif.ExifIFD.SubSecTimeDigitized] = subSecStr;
  exif[piexif.ExifIFD.ShutterSpeedValue] = [shutterApex, 1000];
  exif[piexif.ExifIFD.ApertureValue] = [apertureApex, 1000];
  exif[piexif.ExifIFD.BrightnessValue] = [brightnessVal, 100];
  exif[piexif.ExifIFD.ExposureBiasValue] = [0, 1];
  exif[piexif.ExifIFD.MeteringMode] = 5; // Pattern
  exif[piexif.ExifIFD.Flash] = 16; // Flash off, did not fire
  exif[piexif.ExifIFD.FocalLength] = profile.focalLength;
  exif[piexif.ExifIFD.FocalLengthIn35mmFilm] = profile.focalLength35mm;
  exif[piexif.ExifIFD.ColorSpace] = 1; // sRGB
  exif[piexif.ExifIFD.PixelXDimension] = Math.max(1, Math.round(width));
  exif[piexif.ExifIFD.PixelYDimension] = Math.max(1, Math.round(height));
  exif[piexif.ExifIFD.SensingMethod] = 2; // One-chip color area sensor
  exif[piexif.ExifIFD.SceneType] = '\x01'; // Directly photographed (EXIF Undefined byte)
  exif[piexif.ExifIFD.ExposureMode] = 0; // Auto exposure
  exif[piexif.ExifIFD.WhiteBalance] = 0; // Auto white balance
  exif[piexif.ExifIFD.LensMake] = profile.lensMake;
  exif[piexif.ExifIFD.LensModel] = profile.lensModel;
  exif[piexif.ExifIFD.LensSpecification] = profile.lensSpec;

  const exifObj = { '0th': zeroth, Exif: exif, GPS: gps };
  return piexif.dump(exifObj);
}

// IEEE 802.3 CRC-32 lookup table for PNG chunk integrity
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(typeBytes: Uint8Array, dataBytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < typeBytes.length; i++) {
    c = CRC32_TABLE[(c ^ typeBytes[i]) & 0xff] ^ (c >>> 8);
  }
  for (let i = 0; i < dataBytes.length; i++) {
    c = CRC32_TABLE[(c ^ dataBytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function binaryStringToUint8Array(bin: string): Uint8Array {
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i) & 0xff;
  }
  return bytes;
}

function base64DataUrlToUint8Array(dataUrl: string): Uint8Array {
  const commaIdx = dataUrl.indexOf(',');
  const b64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;
  return binaryStringToUint8Array(atob(b64));
}

function uint8ArrayToPngDataUrl(bytes: Uint8Array): string {
  const CHUNK = 0x8000;
  const parts: string[] = [];
  for (let i = 0; i < bytes.length; i += CHUNK) {
    parts.push(String.fromCharCode(...bytes.subarray(i, i + CHUNK)));
  }
  return `data:image/png;base64,${btoa(parts.join(''))}`;
}

/**
 * Injects a spec-compliant PNG `eXIf` chunk (raw TIFF payload without "Exif\0\0" prefix,
 * with IEEE CRC-32 checksum) right before the first `IDAT` chunk.
 */
function injectExifIntoPngDataUrl(pngDataUrl: string, exifApp1Bytes: string): string {
  const pngBytes = base64DataUrlToUint8Array(pngDataUrl);

  // Verify 8-byte PNG signature: 89 50 4E 47 0D 0A 1A 0A
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (pngBytes.length < 24) return pngDataUrl;
  for (let i = 0; i < 8; i++) {
    if (pngBytes[i] !== sig[i]) return pngDataUrl;
  }

  // PNG eXIf payload begins directly at the TIFF header (strip 6-byte "Exif\0\0")
  const rawTiffStr = exifApp1Bytes.startsWith('Exif\x00\x00')
    ? exifApp1Bytes.slice(6)
    : exifApp1Bytes;
  const tiffData = binaryStringToUint8Array(rawTiffStr);

  // Build full eXIf chunk: [4B length][4B 'eXIf'][tiffData][4B CRC32]
  const typeBytes = new Uint8Array([0x65, 0x58, 0x49, 0x66]); // "eXIf"
  const exifChunk = new Uint8Array(12 + tiffData.length);
  const chunkView = new DataView(exifChunk.buffer);
  chunkView.setUint32(0, tiffData.length, false);
  exifChunk.set(typeBytes, 4);
  exifChunk.set(tiffData, 8);
  chunkView.setUint32(8 + tiffData.length, crc32(typeBytes, tiffData), false);

  // Scan PNG chunks, stripping any existing eXIf chunk and finding the first IDAT
  const pngView = new DataView(pngBytes.buffer, pngBytes.byteOffset, pngBytes.byteLength);
  const keptSegments: Uint8Array[] = [pngBytes.subarray(0, 8)];
  let inserted = false;
  let offset = 8;

  while (offset + 12 <= pngBytes.length) {
    const chunkLen = pngView.getUint32(offset, false);
    const totalChunkLen = 12 + chunkLen;
    if (offset + totalChunkLen > pngBytes.length) {
      return pngDataUrl;
    }

    const cType = String.fromCharCode(
      pngBytes[offset + 4],
      pngBytes[offset + 5],
      pngBytes[offset + 6],
      pngBytes[offset + 7]
    );

    if (cType === 'eXIf') {
      offset += totalChunkLen;
      continue;
    }

    if (cType === 'IDAT' && !inserted) {
      keptSegments.push(exifChunk);
      inserted = true;
    }

    keptSegments.push(pngBytes.subarray(offset, offset + totalChunkLen));
    offset += totalChunkLen;
  }

  if (!inserted) {
    return pngDataUrl;
  }

  const totalOutLen = keptSegments.reduce((sum, seg) => sum + seg.length, 0);
  const output = new Uint8Array(totalOutLen);
  let writePos = 0;
  for (const seg of keptSegments) {
    output.set(seg, writePos);
    writePos += seg.length;
  }

  return uint8ArrayToPngDataUrl(output);
}

/**
 * Exports any canvas to JPEG. When writeExif is true, applies invisible random pixel noise,
 * subtle JPEG quality jitter (0.92–0.96), and randomized flagship smartphone EXIF metadata.
 * When writeExif is false, outputs a clean standard JPEG with no EXIF metadata.
 */
export function canvasToCameraJpeg(
  canvas: HTMLCanvasElement,
  quality: number = 0.95,
  writeExif: boolean = true
): string {
  if (!writeExif) {
    return canvas.toDataURL('image/jpeg', quality);
  }

  const workingCanvas = prepareFingerprintedCanvas(canvas);
  // Subtle randomized quality jitter around requested target so DCT tables vary per export
  const jitter = (cryptoRandomFloat() - 0.5) * 0.04;
  const effectiveQuality = Math.min(0.96, Math.max(0.92, quality + jitter));
  const rawJpegDataUrl = workingCanvas.toDataURL('image/jpeg', effectiveQuality);

  try {
    const exifBytes = buildRandomCameraExifBytes(workingCanvas.width, workingCanvas.height);
    const cleanJpeg = piexif.remove(rawJpegDataUrl);
    return piexif.insert(exifBytes, cleanJpeg);
  } catch (err) {
    console.error('Failed to attach randomized camera EXIF to JPEG:', err);
    return rawJpegDataUrl;
  }
}

/**
 * Exports any canvas to lossless PNG. When writeExif is true, applies invisible random pixel noise
 * and a spec-compliant PNG `eXIf` chunk. When writeExif is false, outputs a clean standard PNG.
 */
export function canvasToCameraPng(
  canvas: HTMLCanvasElement,
  writeExif: boolean = true
): string {
  if (!writeExif) {
    return canvas.toDataURL('image/png');
  }

  const workingCanvas = prepareFingerprintedCanvas(canvas);
  const rawPngDataUrl = workingCanvas.toDataURL('image/png');

  try {
    const exifBytes = buildRandomCameraExifBytes(workingCanvas.width, workingCanvas.height);
    return injectExifIntoPngDataUrl(rawPngDataUrl, exifBytes);
  } catch (err) {
    console.error('Failed to attach randomized camera EXIF to PNG:', err);
    return rawPngDataUrl;
  }
}

function loadCanvasFromUrl(imgDataUrl: string): Promise<HTMLCanvasElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;
      if (!width || !height) {
        resolve(null);
        return;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(null);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas);
    };
    img.onerror = () => resolve(null);
    img.src = imgDataUrl;
  });
}

export async function imageUrlToCameraJpeg(
  imgDataUrl: string,
  quality: number = 0.95,
  writeExif: boolean = true
): Promise<string> {
  const canvas = await loadCanvasFromUrl(imgDataUrl);
  if (!canvas) return imgDataUrl;
  return canvasToCameraJpeg(canvas, quality, writeExif);
}

export async function imageUrlToCameraPng(
  imgDataUrl: string,
  writeExif: boolean = true
): Promise<string> {
  const canvas = await loadCanvasFromUrl(imgDataUrl);
  if (!canvas) return imgDataUrl;
  return canvasToCameraPng(canvas, writeExif);
}

/**
 * Converts a data: URL to a Blob object URL for reliable mobile browser downloads
 * while preserving exact file bytes (with or without EXIF metadata).
 */
export function triggerDataUrlDownload(dataUrl: string, fileName: string): void {
  let href = dataUrl;
  let objectUrl: string | null = null;

  try {
    const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (match) {
      const mimeType = match[1];
      const binStr = atob(match[2]);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) {
        bytes[i] = binStr.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeType });
      objectUrl = URL.createObjectURL(blob);
      href = objectUrl;
    }
  } catch {
    href = dataUrl;
  }

  const link = document.createElement('a');
  link.href = href;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  if (objectUrl) {
    setTimeout(() => {
      URL.revokeObjectURL(objectUrl!);
    }, 10000);
  }
}

// Backward-compatible aliases
export const canvasToIPhoneJpeg = canvasToCameraJpeg;
export const imageUrlToIPhoneJpeg = imageUrlToCameraJpeg;
