"use client";

import { cn } from "@/lib/utils";

/**
 * ChadWallet logo mark — a bold "C" (chad) wrapped in a wallet fold,
 * rendered with the Solana green→purple gradient. Pure SVG so it stays
 * crisp at any size and ships with zero asset weight.
 */
export function ChadLogo({
  className,
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="ChadWallet logo"
    >
      <defs>
        <linearGradient id="chad-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#14f195" />
          <stop offset="1" stopColor="#9945ff" />
        </linearGradient>
      </defs>
      {/* wallet body */}
      <rect x="4" y="9" width="40" height="30" rx="8" fill="url(#chad-grad)" />
      <rect x="4" y="9" width="40" height="30" rx="8" fill="black" fillOpacity="0.12" />
      {/* wallet fold flap */}
      <path d="M4 17h30a6 6 0 0 1 6 6v0a6 6 0 0 1-6 6H4z" fill="black" fillOpacity="0.18" />
      {/* chad "C" cutout */}
      <path
        d="M31 17.5a8.5 8.5 0 1 0 0 13"
        stroke="white"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* chad chin dot */}
      <circle cx="31" cy="31" r="2.2" fill="white" />
    </svg>
  );
}

/** Wordmark lockup: mark + "ChadWallet" text. */
export function ChadWordmark({
  className,
  size = 36,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      <ChadLogo size={size} />
      <div className="leading-none">
        <span className="font-extrabold tracking-tight text-[1.05em] text-foreground">
          Chad
        </span>
        <span className="font-extrabold tracking-tight text-[1.05em] sol-gradient-text">
          Wallet
        </span>
      </div>
    </div>
  );
}
