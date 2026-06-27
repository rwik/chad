"use client";

import { useApp } from "@/lib/store";
import { TOKENS } from "@/lib/token-data";
import { formatPrice, formatCompact, formatTokenAmount, pct } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";
import type { Token } from "@/lib/types";

export function PositionPanel({
  token,
  onRequireAuth,
}: {
  token: Token;
  onRequireAuth: () => void;
}) {
  const user = useApp((s) => s.user);
  const solBalance = useApp((s) => s.solBalance);
  const position = useApp((s) => s.positions[token.address]);

  if (!user) {
    return (
      <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur p-4 text-center">
        <div className="mx-auto size-10 rounded-xl sol-gradient grid place-items-center text-black mb-2">
          <Wallet className="size-5" />
        </div>
        <div className="text-sm font-bold">Your position</div>
        <p className="mt-1 text-xs text-muted-foreground">
          Sign in to view and trade your {token.symbol} bag.
        </p>
        <button
          onClick={onRequireAuth}
          className="mt-3 w-full rounded-lg border border-border/60 bg-background/40 py-2 text-xs font-semibold hover:border-sol-green/40 transition"
        >
          Connect wallet
        </button>
      </div>
    );
  }

  const solPrice = TOKENS[0].price;
  const solUsd = solBalance * solPrice;

  if (!position) {
    return (
      <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold">Your position</span>
          <span className="text-xs text-muted-foreground">
            {solBalance.toFixed(3)} SOL · {formatCompact(solUsd)}
          </span>
        </div>
        <div className="rounded-xl border border-dashed border-border/60 bg-background/40 p-5 text-center">
          <Wallet className="mx-auto size-6 text-muted-foreground/60" />
          <p className="mt-2 text-xs text-muted-foreground">
            You don&apos;t hold any <span className="font-bold text-foreground">{token.symbol}</span> yet.
          </p>
          <p className="text-[11px] text-muted-foreground/70 mt-0.5">
            Use the panel above to make your first trade.
          </p>
        </div>
      </div>
    );
  }

  const valueUsd = position.amount * token.price;
  const costUsd = position.amount * position.avgEntry;
  const pnlUsd = valueUsd - costUsd;
  const pnlPct = costUsd > 0 ? (pnlUsd / costUsd) * 100 : 0;
  const up = pnlUsd >= 0;

  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-bold">Your position</span>
        <span className="text-xs text-muted-foreground">
          {solBalance.toFixed(3)} SOL · {formatCompact(solUsd)}
        </span>
      </div>

      <div className="rounded-xl border border-border/60 bg-background/40 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Holdings</span>
          <span className="text-sm font-bold">
            {formatTokenAmount(position.amount, 4)}{" "}
            <span className="text-muted-foreground font-normal">{token.symbol}</span>
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Value</span>
          <span className="text-sm font-bold tabular-nums">{formatCompact(valueUsd)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Avg. entry</span>
          <span className="text-sm font-mono tabular-nums">{formatPrice(position.avgEntry)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-border/60 pt-2">
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            {up ? <TrendingUp className="size-3 text-sol-green" /> : <TrendingDown className="size-3 text-red-400" />}
            PnL
          </span>
          <span
            className={cn(
              "text-sm font-bold tabular-nums",
              up ? "text-sol-green" : "text-red-400"
            )}
          >
            {up ? "+" : ""}
            {formatCompact(pnlUsd)} ({pct(pnlPct)})
          </span>
        </div>
      </div>

      {/* mini allocation bar */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
          <span>Portfolio allocation</span>
          <span>
            {((valueUsd / (valueUsd + solUsd)) * 100).toFixed(1)}% {token.symbol}
          </span>
        </div>
        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="bg-sol-green" style={{ width: `${(valueUsd / (valueUsd + solUsd)) * 100}%` }} />
          <div className="bg-sol-purple" style={{ width: `${(solUsd / (valueUsd + solUsd)) * 100}%` }} />
        </div>
        <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
          <span className="text-sol-green">{token.symbol}</span>
          <span className="text-sol-purple">SOL</span>
        </div>
      </div>
    </div>
  );
}
