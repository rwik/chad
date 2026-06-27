"use client";

import { useState } from "react";
import { TokenAvatar } from "@/components/brand/token-avatar";
import { formatPrice, pct } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Search, Flame, TrendingUp, TrendingDown } from "lucide-react";
import type { Token } from "@/lib/types";

export function TrendingList({
  tokens,
  selectedAddress,
  onSelect,
}: {
  tokens: Token[];
  selectedAddress: string;
  onSelect: (a: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"trending" | "gainers" | "losers">("trending");

  const filtered = tokens.filter(
    (t) =>
      t.symbol.toLowerCase().includes(query.toLowerCase()) ||
      t.name.toLowerCase().includes(query.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === "gainers") return b.change24h - a.change24h;
    if (sort === "losers") return a.change24h - b.change24h;
    // trending = by volume
    return b.volume24h - a.volume24h;
  });

  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur overflow-hidden">
      <div className="p-3 border-b border-border/60">
        <div className="flex items-center gap-2 mb-3">
          <Flame className="size-4 text-chad-gold" />
          <h2 className="text-sm font-bold">Markets</h2>
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search token…"
            className="w-full h-8 rounded-lg border border-border/60 bg-background/60 pl-8 pr-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-sol-green/50"
          />
        </div>
        <div className="mt-2 flex gap-1">
          {(
            [
              { k: "trending", label: "Trending", icon: Flame },
              { k: "gainers", label: "Gainers", icon: TrendingUp },
              { k: "losers", label: "Losers", icon: TrendingDown },
            ] as const
          ).map((opt) => (
            <button
              key={opt.k}
              onClick={() => setSort(opt.k)}
              className={cn(
                "flex-1 inline-flex items-center justify-center gap-1 rounded-md py-1 text-[11px] font-medium transition",
                sort === opt.k
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <opt.icon className="size-3" />
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-[60vh] lg:max-h-[calc(100vh-220px)] overflow-y-auto scroll-thin">
        {sorted.map((t, i) => {
          const up = t.change24h >= 0;
          const active = t.address === selectedAddress;
          return (
            <button
              key={t.address}
              onClick={() => onSelect(t.address)}
              className={cn(
                "flex w-full items-center gap-2.5 px-3 py-2.5 border-b border-border/40 text-left transition",
                active
                  ? "bg-sol-green/10 border-l-2 border-l-sol-green"
                  : "hover:bg-muted/50 border-l-2 border-l-transparent"
              )}
            >
              <span className="w-4 text-[11px] text-muted-foreground tabular-nums">
                {i + 1}
              </span>
              <TokenAvatar
                symbol={t.symbol}
                color={t.logoColor}
                color2={t.logoColor2}
                size={26}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold truncate">{t.symbol}</span>
                  {t.verified && (
                    <span className="size-1.5 rounded-full bg-sol-green" title="Verified" />
                  )}
                </div>
                <div className="text-[11px] text-muted-foreground truncate">{t.name}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-mono font-medium">{formatPrice(t.price)}</div>
                <div
                  className={cn(
                    "text-[11px] font-semibold tabular-nums",
                    up ? "text-sol-green" : "text-red-400"
                  )}
                >
                  {pct(t.change24h)}
                </div>
              </div>
            </button>
          );
        })}
        {sorted.length === 0 && (
          <div className="px-3 py-8 text-center text-sm text-muted-foreground">
            No tokens found.
          </div>
        )}
      </div>
    </div>
  );
}
