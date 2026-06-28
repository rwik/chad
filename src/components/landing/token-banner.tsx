"use client";

import { useEffect, useState } from "react";
import { TOKENS } from "@/lib/token-data";
import { TokenAvatar } from "@/components/brand/token-avatar";
import { useApp } from "@/lib/store";
import { formatPrice, pct } from "@/lib/format";
import { liveTokens } from "@/lib/market";
import { cn } from "@/lib/utils";

type Props = {
  position: "top" | "bottom";
  speed?: "normal" | "fast";
};

/**
 * Rotating token marquee. Renders the full token list twice for a seamless
 * loop, pauses on hover, and opens the trading view when a token is tapped.
 */
export function TokenBanner({ position, speed = "normal" }: Props) {
  const openTrading = useApp((s) => s.openTrading);
  const [tokens, setTokens] = useState(() => liveTokens());

  // Refresh live prices every few seconds so the banner feels alive.
  useEffect(() => {
    const id = setInterval(() => setTokens(liveTokens()), 4000);
    return () => clearInterval(id);
  }, []);

  const doubled = [...tokens, ...tokens];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-border/60 bg-card/60 backdrop-blur",
        position === "top" ? "border-b" : "border-t",
        "marquee-paused"
      )}
    >
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />

      <div
        className={cn(
          "flex w-max items-center",
          speed === "fast" ? "animate-marquee-fast" : "animate-marquee"
        )}
      >
        {doubled.map((t, i) => {
          const up = t.change24h >= 0;
          return (
            <button
              key={`${t.address}-${i}`}
              onClick={() => openTrading(t.address)}
              className="group flex items-center gap-2.5 px-4 py-2 border-r border-border/40 hover:bg-muted/50 transition-colors whitespace-nowrap"
            >
              <TokenAvatar
                symbol={t.symbol}
                color={t.logoColor}
                color2={t.logoColor2}
                size={22}
              />
              <span className="text-sm font-semibold text-foreground group-hover:text-sol-green transition-colors">
                {t.symbol}
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                {formatPrice(t.price)}
              </span>
              <span
                className={cn(
                  "text-xs font-semibold tabular-nums",
                  up ? "text-sol-green" : "text-red-400"
                )}
              >
                {pct(t.change24h)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
