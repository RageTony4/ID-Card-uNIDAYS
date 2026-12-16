import React, { useLayoutEffect, useRef } from 'react';

/** Fit the complete text to the available width, including loaded font metrics. */
export const SingleLineText = ({
  children,
  className = '',
  fontSize = 7.5,
  minFontSize = 4.5,
  letterSpacing,
}: {
  children: React.ReactNode;
  className?: string;
  fontSize?: number;
  minFontSize?: number;
  letterSpacing?: string;
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;
    let lastWidth = -1;
    let lastTextWidth = -1;
    const fit = () => {
      const style = getComputedStyle(container);
      const contentWidth = container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      lastWidth = contentWidth;
      const width = contentWidth - 1;
      if (width <= 0) return;
      container.style.fontSize = `${fontSize}px`;
      text.style.transform = '';
      text.style.display = 'inline-block';
      const naturalWidth = parseFloat(getComputedStyle(text).width);
      lastTextWidth = naturalWidth;
      if (naturalWidth <= width) return;

      const next = Math.max(Math.min(fontSize, minFontSize), fontSize * width / naturalWidth);
      container.style.fontSize = `${next}px`;
      // Fixed letter spacing and the font-size floor can leave a line too wide.
      // Preserve its height, fitting the remaining width from the left edge.
      const fittedWidth = parseFloat(getComputedStyle(text).width);
      lastTextWidth = fittedWidth;
      if (fittedWidth > width) {
        text.style.display = 'block';
        text.style.transform = `scaleX(${width / fittedWidth})`;
      }
    };
    fit();
    // A newly selected template can apply its font and tracking after mount.
    // Watch the actual text as well as the space allocated by its parent.
    let frame = 0;
    const observer = new ResizeObserver(entries => {
      const changed = entries.some(entry =>
        Math.abs(entry.contentRect.width - (entry.target === text ? lastTextWidth : lastWidth)) > 0.5
      );
      if (changed && !frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          fit();
        });
      }
    });
    observer.observe(container);
    observer.observe(text);
    document.fonts?.addEventListener('loadingdone', fit);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.fonts?.removeEventListener('loadingdone', fit);
    };
  }, [children, className, fontSize, minFontSize, letterSpacing]);

  return (
    <p
      ref={containerRef}
      className={`w-full min-w-0 whitespace-nowrap overflow-x-clip overflow-y-visible ${className}`}
      style={{ fontSize, letterSpacing }}
    >
      <span ref={textRef} className="inline-block whitespace-nowrap" style={{ width: 'max-content', transformOrigin: 'left center' }}>
        {children}
      </span>
    </p>
  );
};

/** Prefer breaking a school name near the middle, at a word boundary. */
export function splitHeading(title: string): [string, string] {
  const value = title.trim().replace(/\s+/g, ' ');
  const middle = value.length / 2;
  const left = value.lastIndexOf(' ', Math.floor(middle));
  const right = value.indexOf(' ', Math.ceil(middle));
  const split = right < 0 || (left >= 0 && middle - left <= right - middle) ? left : right;
  return split < 0 ? [value, ''] : [value.slice(0, split), value.slice(split + 1)];
}

export function CardHeading({ children, className, fontSize = 17, splitAfter = 28 }: {
  children: string;
  className: string;
  fontSize?: number;
  splitAfter?: number;
}) {
  const [first, second] = children.length > splitAfter ? splitHeading(children) : [children, ''];
  const size = second ? Math.min(14, fontSize) : fontSize;
  return (
    <div className={`w-full min-w-0 leading-[1.08] ${className}`}>
      <SingleLineText fontSize={size} minFontSize={10}>{first}</SingleLineText>
      {second && <SingleLineText fontSize={size} minFontSize={10}>{second}</SingleLineText>}
    </div>
  );
}

