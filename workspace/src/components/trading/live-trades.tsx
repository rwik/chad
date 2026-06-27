"use client";

import { useEffect, useRef, useState } from "react";
import type { Trade, Token } from "@/lib/types";
import { formatPrice, formatTokenAmount, timeAgo, shortenAddress } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

export function LiveTrades({ trades, token }: { trades: Trade[]; token: Token }) {
  // Track newly added trades to flash them in.
  const prevCount = useRef(0);
  const [flashIds, setFlashIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (trades.length > prevCount.current) {
      const newOnes = trades.slice(0, trades.length - prevCount.current);
      setFlashIds(new Set(newOnes.map((t) => t.id)));
      const id = setTimeout(() => setFlashIds(new Set()), 800);
      prevCount.current = trades.length;
      return () => clearTimeout(id);
    }
    prevCount.current = trades.length;
  }, [trades]);

  return (
    <div>
      <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-2 px-3 py-2 border-b border-border/60 text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>Side</span>
        <span className="text-right">Price</span>
        <span className="text-right">Amount</span>
        <span className="text-right">Time</span>
      </div>
      <div className="max-h-[360px] overflow-y-auto scroll-thin">
        {trades.length === 0 && (
          <div className="px-3 py-8 text-center text-sm text-muted-foreground">
            Loading live trades…
          </div>
        )}
        {trades.map((t) => {
          const isBuy = t.side === "buy";
          const flash = flashIds.has(t.id);
          return (
            <div
              key={t.id}
              className={cn(
                "grid grid-cols-[1fr_1fr_1fr_auto] gap-2 px-3 py-1.5 border-b border-border/30 text-xs items-center",
                flash && (isBuy ? "flash-up" : "flash-down")
              )}
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <span
                  className={cn(
                    "inline-flex items-center justify-center size-4 rounded shrink-0",
                    isBuy ? "bg-sol-green/15 text-sol-green" : "bg-red-500/15 text-red-400"
                  )}
                >
                  {isBuy ? (
                    <ArrowUpRight className="size-3" />
                  ) : (
                    <ArrowDownLeft className="size-3" />
                  )}
                </span>
                <span
                  className={cn(
                    "font-bold",
                    isBuy ? "text-sol-green" : "text-red-400"
                  )}
                >
                  {isBuy ? "Buy" : "Sell"}
                </span>
              </span>
              <span className="text-right font-mono tabular-nums text-muted-foreground">
                {formatPrice(t.priceUsd)}
              </span>
              <span className="text-right font-mono tabular-nums">
                {formatTokenAmount(t.amountToken, 2)}
                <span className="text-muted-foreground"> {token.symbol}</span>
              </span>
              <span className="text-right text-muted-foreground tabular-nums">
                {timeAgo(t.timestamp)}
              </span>
            </div>
          );
        })}
      </div>
      {/* footer with trader info scrolling */}
      {trades[0] && (
        <div className="border-t border-border/60 px-3 py-1.5 text-[11px] text-muted-foreground flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-sol-green pulse-dot" />
          Latest: <span className="font-mono">{shortenAddress(trades[0].trader, 6)}</span>
          <span className="ml-auto">${trades[0].amountUsd.toFixed(2)}</span>
        </div>
      )}
    </div>
  );
}
