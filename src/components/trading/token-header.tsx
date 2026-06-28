"use client";

import { TokenAvatar } from "@/components/brand/token-avatar";
import { formatPrice, formatCompact, pct } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Globe, Twitter, ShieldCheck, ExternalLink } from "lucide-react";
import type { Token } from "@/lib/types";

export function TokenHeader({ token }: { token: Token }) {
  const up = token.change24h >= 0;
  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur p-4">
      <div className="flex flex-wrap items-center gap-3">
        <TokenAvatar
          symbol={token.symbol}
          color={token.logoColor}
          color2={token.logoColor2}
          size={48}
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold truncate">{token.name}</h1>
            <span className="text-sm text-muted-foreground font-mono">${token.symbol}</span>
            {token.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sol-green/15 text-sol-green text-[10px] font-bold px-2 py-0.5">
                <ShieldCheck className="size-3" /> VERIFIED
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
            <span className="font-mono">
              {token.address.slice(0, 6)}…{token.address.slice(-4)}
            </span>
            {token.website && (
              <a
                href={token.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground transition"
              >
                <Globe className="size-3" /> Site
              </a>
            )}
            {token.twitter && (
              <a
                href={token.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-foreground transition"
              >
                <Twitter className="size-3" /> X
              </a>
            )}
          </div>
        </div>

        <div className="ml-auto text-right">
          <div className="text-2xl font-extrabold tabular-nums">{formatPrice(token.price)}</div>
          <div
            className={cn(
              "text-sm font-bold tabular-nums",
              up ? "text-sol-green" : "text-red-400"
            )}
          >
            {pct(token.change24h)} <span className="text-muted-foreground font-normal">24h</span>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 border-t border-border/60 pt-3">
        <Stat label="Market cap" value={formatCompact(token.marketCap)} />
        <Stat label="24h volume" value={formatCompact(token.volume24h)} />
        <Stat label="Liquidity" value={formatCompact(token.liquidity)} />
        <Stat label="Holders" value={token.holders.toLocaleString("en-US")} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-sm font-bold tabular-nums">{value}</div>
    </div>
  );
}
