import React, { useMemo } from 'react';

export default function QrCodeSvg({ value = 'BK-2026-0845', size = 128 }) {
  const rects = useMemo(() => {
    const out = [];
    let h = 0;
    for (let i = 0; i < value.length; i += 1) {
      h = (h * 31 + value.charCodeAt(i)) >>> 0;
    }
    const n = 15;
    const cell = 100 / n;
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        const isFinder = (r < 4 && c < 4) || (r < 4 && c >= n - 4) || (r >= n - 4 && c < 4);
        let fill = false;
        if (isFinder) {
          const rr = r >= n - 4 ? r - (n - 4) : r;
          const cc = c >= n - 4 ? c - (n - 4) : c;
          fill = rr === 0 || rr === 3 || cc === 0 || cc === 3 || (rr >= 1 && rr <= 2 && cc >= 1 && cc <= 2);
        } else {
          h = (h * 1664525 + 1013904223) >>> 0;
          fill = ((h >> 16) % 2) === 0;
        }
        if (fill) {
          out.push({ x: (c * cell).toFixed(2), y: (r * cell).toFixed(2), w: (cell + 0.1).toFixed(2) });
        }
      }
    }
    return out;
  }, [value]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="bg-white p-1.5 rounded-xl border border-[#E2E8F0] shrink-0"
      aria-label={`Mã QR ${value}`}
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.w} fill="#0F172A" />
      ))}
    </svg>
  );
}
