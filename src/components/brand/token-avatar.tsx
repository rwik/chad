"use client";

import { cn } from "@/lib/utils";

/** Rounded token avatar rendered from two brand colors + the symbol glyph. */
export function TokenAvatar({
  symbol,
  color,
  color2,
  size = 32,
  className,
}: {
  symbol: string;
  color: string;
  color2: string;
  size?: number;
  className?: string;
}) {
  const id = `tg-${symbol}-${color.replace("#", "")}`;
  return (
    <div
      className={cn("relative shrink-0 overflow-hidden rounded-full", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 40 40" className="block">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor={color} />
            <stop offset="1" stopColor={color2} />
          </linearGradient>
        </defs>
        <circle cx="20" cy="20" r="20" fill={`url(#${id})`} />
        <circle cx="20" cy="20" r="20" fill="black" fillOpacity="0.15" />
      </svg>
      <span
        className="absolute inset-0 grid place-items-center font-bold text-white"
        style={{ fontSize: size * 0.36, textShadow: "0 1px 2px rgba(0,0,0,0.35)" }}
      >
        {symbol.slice(0, 1)}
      </span>
    </div>
  );
}
