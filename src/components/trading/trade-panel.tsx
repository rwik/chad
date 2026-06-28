"use client";

import { useState } from "react";
import { useApp } from "@/lib/store";
import { TOKENS } from "@/lib/token-data";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { formatPrice, formatTokenAmount } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Zap, ShieldCheck } from "lucide-react";
import type { Token } from "@/lib/types";

const SLIPPAGE = ["0.5%", "1%", "3%", "5%"];

export function TradePanel({
  token,
  onRequireAuth,
}: {
  token: Token;
  onRequireAuth: () => void;
}) {
  const user = useApp((s) => s.user);
  const solBalance = useApp((s) => s.solBalance);
  const executeTrade = useApp((s) => s.executeTrade);
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");
  const [slip, setSlip] = useState("1%");

  const solPrice = TOKENS[0].price;
  const amountNum = parseFloat(amount) || 0;
  const usdValue = side === "buy" ? amountNum * solPrice : amountNum * token.price;
  const tokenOut = side === "buy" ? usdValue / token.price : amountNum;
  const solIn = side === "buy" ? amountNum : (amountNum * token.price) / solPrice;

  const position = useApp((s) => s.positions[token.address]);
  const insufficient =
    side === "buy" ? solIn > solBalance : !!position && amountNum > position.amount;

  const quick = side === "buy" ? [0.5, 1, 5] : [25, 50, 100];

  function handleQuick(p: number) {
    if (side === "buy") {
      setAmount(String(+(solBalance * (p / 100)).toFixed(3)));
    } else {
      setAmount(String(+( (position?.amount ?? 0) * (p / 100)).toFixed(2)));
    }
  }

  function handleSubmit() {
    if (!user) {
      onRequireAuth();
      return;
    }
    if (amountNum <= 0) {
      toast.error("Enter an amount");
      return;
    }
    if (insufficient) {
      toast.error(side === "buy" ? "Insufficient SOL balance" : `Insufficient ${token.symbol}`);
      return;
    }
    executeTrade(token.address, side, usdValue, token.price);
    toast.success(
      `${side === "buy" ? "Bought" : "Sold"} ${formatTokenAmount(tokenOut, 4)} ${token.symbol}`,
      {
        description: `Routed via Jupiter · ${slip} slippage`,
      }
    );
    setAmount("");
  }

  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur p-3">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-muted/60 p-1 mb-3">
        <button
          onClick={() => setSide("buy")}
          className={cn(
            "py-1.5 rounded-lg text-sm font-bold transition",
            side === "buy"
              ? "bg-sol-green text-black"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Buy
        </button>
        <button
          onClick={() => setSide("sell")}
          className={cn(
            "py-1.5 rounded-lg text-sm font-bold transition",
            side === "sell"
              ? "bg-red-500 text-white"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Sell
        </button>
      </div>

      {/* Pay row */}
      <div className="rounded-xl border border-border/60 bg-background/50 p-2.5">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
          <span>{side === "buy" ? "You pay" : "You sell"}</span>
          <span>
            {side === "buy" ? (
              <>Balance: {solBalance.toFixed(3)} SOL</>
            ) : (
              <>Balance: {formatTokenAmount(position?.amount ?? 0, 2)} {token.symbol}</>
            )}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="0.0"
            inputMode="decimal"
            className="min-w-0 flex-1 bg-transparent text-lg font-bold tabular-nums focus:outline-none placeholder:text-muted-foreground/50"
          />
          <div className="flex items-center gap-1.5 rounded-lg bg-muted px-2 py-1 text-sm font-semibold shrink-0">
            <span
              className="size-4 rounded-full"
              style={{ background: side === "buy" ? TOKENS[0].logoColor : token.logoColor }}
            />
            {side === "buy" ? "SOL" : token.symbol}
          </div>
        </div>
        <div className="mt-1 flex gap-1">
          {quick.map((p) => (
            <button
              key={p}
              onClick={() => handleQuick(p)}
              className="flex-1 rounded-md border border-border/60 bg-background/40 py-0.5 text-[10px] font-semibold text-muted-foreground hover:text-foreground hover:border-sol-green/40 transition"
            >
              {p}%
            </button>
          ))}
          <button
            onClick={() => handleQuick(side === "buy" ? 100 : 100)}
            className="flex-1 rounded-md border border-border/60 bg-background/40 py-0.5 text-[10px] font-semibold text-muted-foreground hover:text-foreground hover:border-sol-green/40 transition"
          >
            MAX
          </button>
        </div>
      </div>

      {/* Receive row */}
      <div className="my-2 flex items-center justify-center">
        <div className="size-7 rounded-full border border-border/60 bg-card grid place-items-center text-muted-foreground">
          <Zap className="size-3.5" />
        </div>
      </div>

      <div className="rounded-xl border border-border/60 bg-background/50 p-2.5">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
          <span>{side === "buy" ? "You receive (est.)" : "You receive (est.)"}</span>
          <span>1 {side === "buy" ? "SOL" : token.symbol} = {side === "buy" ? formatPrice(solPrice / token.price) : formatPrice(token.price / solPrice)} {side === "buy" ? token.symbol : "SOL"}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1 text-lg font-bold tabular-nums">
            {formatTokenAmount(tokenOut, 4)}
          </div>
          <div className="flex items-center gap-1.5 rounded-lg bg-muted px-2 py-1 text-sm font-semibold shrink-0">
            <span
              className="size-4 rounded-full"
              style={{ background: side === "buy" ? token.logoColor : TOKENS[0].logoColor }}
            />
            {side === "buy" ? token.symbol : "SOL"}
          </div>
        </div>
      </div>

      {/* slippage */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[11px] text-muted-foreground">Slippage</span>
        <div className="flex gap-0.5 rounded-lg border border-border/60 bg-background/40 p-0.5">
          {SLIPPAGE.map((s) => (
            <button
              key={s}
              onClick={() => setSlip(s)}
              className={cn(
                "px-1.5 py-0.5 text-[11px] font-semibold rounded-md transition",
                slip === s ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={!!user && (amountNum <= 0 || insufficient)}
        className={cn(
          "mt-3 w-full h-11 font-bold border-0 transition",
          side === "buy"
            ? "sol-gradient text-black hover:opacity-90"
            : "bg-red-500 text-white hover:bg-red-500/90",
          !user && "sol-gradient text-black"
        )}
      >
        {!user
          ? "Connect wallet"
          : insufficient
          ? side === "buy"
            ? "Insufficient SOL"
            : `Insufficient ${token.symbol}`
          : side === "buy"
          ? `Buy ${token.symbol}`
          : `Sell ${token.symbol}`}
      </Button>

      <div className="mt-2 flex items-center justify-center gap-1 text-[10px] text-muted-foreground/70">
        <ShieldCheck className="size-3" /> Routed via Jupiter · MEV-protected
      </div>
    </div>
  );
}
