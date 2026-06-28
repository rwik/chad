"use client";

import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  YAxis,
  XAxis,
} from "recharts";
import type { Candle, Token } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/format";

const RANGES = [
  { k: "15M", count: 90, label: "15M" },
  { k: "1H", count: 180, label: "1H" },
  { k: "4H", count: 240, label: "4H" },
  { k: "1D", count: 288, label: "1D" },
  { k: "1W", count: 300, label: "1W" },
] as const;

export function PriceChart({ token }: { token: Token }) {
  const [range, setRange] = useState<(typeof RANGES)[number]["k"]>("1H");
  const [candles, setCandles] = useState<Candle[]>([]);
  const [loadedKey, setLoadedKey] = useState<string>("");

  const rangeCfg = RANGES.find((r) => r.k === range)!;
  const currentKey = `${token.address}:${range}`;

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const res = await fetch(
          `/api/tokens/${token.address}/candles?count=${rangeCfg.count}`
        );
        const json = await res.json();
        if (alive && json.candles) {
          setCandles(json.candles);
          setLoadedKey(currentKey);
        }
      } catch {
        /* ignore */
      }
    }
    load();
    const id = setInterval(load, 6000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [currentKey, rangeCfg.count]);

  const loading = loadedKey !== currentKey;

  const up = token.change24h >= 0;
  const color = up ? "#14f195" : "#ff5a5a";
  const colorTransparent = up ? "rgba(20,241,149,0.0)" : "rgba(255,90,90,0.0)";
  const colorFill = up ? "rgba(20,241,149,0.18)" : "rgba(255,90,90,0.18)";

  const data = candles.map((c) => ({ t: c.t, p: c.c }));
  const min = data.length ? Math.min(...data.map((d) => d.p)) : 0;
  const max = data.length ? Math.max(...data.map((d) => d.p)) : 1;
  const pad = (max - min) * 0.12 || max * 0.01;

  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur p-3">
      <div className="flex items-center justify-between mb-2 px-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Price
          </span>
          <span className="text-xs text-muted-foreground font-mono">{token.symbol}/USD</span>
        </div>
        <div className="flex gap-0.5 rounded-lg border border-border/60 bg-background/40 p-0.5">
          {RANGES.map((r) => (
            <button
              key={r.k}
              onClick={() => setRange(r.k)}
              className={cn(
                "px-2 py-0.5 text-[11px] font-semibold rounded-md transition",
                range === r.k
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[260px] sm:h-[320px] w-full">
        {loading && (
          <div className="absolute inset-0 grid place-items-center">
            <div className="size-6 rounded-full border-2 border-sol-green/30 border-t-sol-green animate-spin" />
          </div>
        )}
        {data.length > 0 && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`grad-${token.symbol}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colorFill} />
                  <stop offset="100%" stopColor={colorTransparent} />
                </linearGradient>
              </defs>
              <YAxis
                domain={[min - pad, max + pad]}
                hide
              />
              <XAxis
                dataKey="t"
                tickFormatter={(t) => {
                  const d = new Date(t);
                  return range === "1W"
                    ? `${d.getMonth() + 1}/${d.getDate()}`
                    : `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
                }}
                tick={{ fontSize: 10, fill: "rgb(145,145,160)" }}
                tickLine={false}
                axisLine={false}
                minTickGap={40}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || !payload.length) return null;
                  const d = payload[0].payload as { t: number; p: number };
                  return (
                    <div className="rounded-lg border border-border/60 bg-popover/95 backdrop-blur px-3 py-1.5 shadow-xl">
                      <div className="text-[11px] text-muted-foreground">
                        {new Date(d.t).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                      <div className="text-sm font-bold font-mono" style={{ color }}>
                        {formatPrice(d.p)}
                      </div>
                    </div>
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="p"
                stroke={color}
                strokeWidth={2}
                fill={`url(#grad-${token.symbol})`}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
