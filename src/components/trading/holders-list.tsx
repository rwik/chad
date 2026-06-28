"use client";

import type { Holder, Token } from "@/lib/types";
import { formatTokenAmount, pct } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Crown, Building2, Bot } from "lucide-react";

export function HoldersList({ holders, token }: { holders: Holder[]; token: Token }) {
  const top10Pct = holders.slice(0, 10).reduce((a, h) => a + h.percent, 0);
  return (
    <div>
      <div className="flex items-center justify-between px-3 py-2 border-b border-border/60">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
          Top {holders.length} holders
        </span>
        <span className="text-[11px] text-muted-foreground">
          Top 10 own <span className="font-bold text-foreground">{top10Pct.toFixed(1)}%</span>
        </span>
      </div>

      {/* distribution bar */}
      <div className="px-3 py-3 border-b border-border/60">
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted">
          {holders.slice(0, 10).map((h, i) => {
            const colors = [
              "#14f195", "#9945ff", "#ffc83d", "#22d3ee",
              "#fb7185", "#a78bfa", "#34d399", "#f97316",
              "#60a5fa", "#f472b6",
            ];
            return (
              <div
                key={h.rank}
                style={{ width: `${h.percent}%`, backgroundColor: colors[i % colors.length] }}
                title={`#${i + 1} ${h.percent.toFixed(2)}%`}
              />
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-[auto_1fr_1fr_1fr_auto] gap-2 px-3 py-2 text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border/40">
        <span>#</span>
        <span>Address</span>
        <span className="text-right">Amount</span>
        <span className="text-right">Share</span>
        <span className="text-right">PnL</span>
      </div>

      <div className="max-h-[330px] overflow-y-auto scroll-thin">
        {holders.length === 0 && (
          <div className="px-3 py-8 text-center text-sm text-muted-foreground">
            Loading holders…
          </div>
        )}
        {holders.map((h) => {
          const isIdentity = !!h.identity;
          const pnlUp = h.pnlPercent >= 0;
          return (
            <div
              key={h.rank}
              className="grid grid-cols-[auto_1fr_1fr_1fr_auto] gap-2 px-3 py-1.5 border-b border-border/30 text-xs items-center"
            >
              <span className="text-muted-foreground tabular-nums w-5">
                {h.rank === 1 ? (
                  <Crown className="size-3 text-chad-gold" />
                ) : (
                  h.rank
                )}
              </span>
              <span className="flex items-center gap-1.5 min-w-0">
                {isIdentity && <IdentityIcon identity={h.identity!} />}
                <span className="font-mono truncate">{h.address}</span>
              </span>
              <span className="text-right font-mono tabular-nums">
                {formatTokenAmount(h.amount, 2)}
              </span>
              <span className="text-right font-mono tabular-nums">
                {h.percent.toFixed(2)}%
              </span>
              <span
                className={cn(
                  "text-right font-semibold tabular-nums",
                  pnlUp ? "text-sol-green" : "text-red-400"
                )}
              >
                {pct(h.pnlPercent)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function IdentityIcon({ identity }: { identity: string }) {
  const lower = identity.toLowerCase();
  let Icon = Building2;
  if (lower.includes("bot") || lower.includes("mev")) Icon = Bot;
  return <Icon className="size-3 text-sol-purple shrink-0" />;
}
