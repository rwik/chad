"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { TOKENS, getToken } from "@/lib/token-data";
import { liveTokens } from "@/lib/market";
import { TokenBanner } from "@/components/landing/token-banner";
import { ChadWordmark } from "@/components/brand/chad-logo";
import { TokenAvatar } from "@/components/brand/token-avatar";
import { AuthButton } from "@/components/auth/auth-modal";
import { TrendingList } from "./trending-list";
import { TokenHeader } from "./token-header";
import { PriceChart } from "./price-chart";
import { HoldersList } from "./holders-list";
import { LiveTrades } from "./live-trades";
import { TradePanel } from "./trade-panel";
import { PositionPanel } from "./position-panel";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ArrowLeft, LineChart, Users, Activity } from "lucide-react";
import type { Token, Trade, Holder } from "@/lib/types";

export function TradingView() {
  const selectedAddress = useApp((s) => s.selectedTokenAddress);
  const selectToken = useApp((s) => s.selectToken);
  const goLanding = useApp((s) => s.goLanding);
  const openAuth = useApp((s) => s.openAuthModal);
  const user = useApp((s) => s.user);

  const [tokens, setTokens] = useState<Token[]>(() => liveTokens());
  const [trades, setTrades] = useState<Trade[]>([]);
  const [holders, setHolders] = useState<Holder[]>([]);

  // live token prices (poll)
  useEffect(() => {
    const id = setInterval(() => setTokens(liveTokens()), 2500);
    return () => clearInterval(id);
  }, []);

  // selected token object (live-updated)
  const token = useMemo(
    () => tokens.find((t) => t.address === selectedAddress) ?? getToken(selectedAddress)!,
    [tokens, selectedAddress]
  );

  // load trades for selected token
  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const res = await fetch(`/api/trades?address=${selectedAddress}&limit=40`);
        const json = await res.json();
        if (alive && json.trades) setTrades(json.trades);
      } catch {
        /* ignore */
      }
    }
    load();
    const id = setInterval(load, 5000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [selectedAddress]);

  // load holders
  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const res = await fetch(`/api/holders?address=${selectedAddress}&limit=20`);
        const json = await res.json();
        if (alive && json.holders) setHolders(json.holders);
      } catch {
        /* ignore */
      }
    }
    load();
    const id = setInterval(load, 15000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [selectedAddress]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TokenBanner position="top" />

      {/* Trading header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-3 sm:px-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={goLanding}
              className="text-muted-foreground hover:text-foreground px-2"
            >
              <ArrowLeft className="size-4" /> <span className="hidden sm:inline">Back</span>
            </Button>
            <div className="hidden md:block">
              <ChadWordmark size={28} />
            </div>
            <div className="md:hidden">
              <ChadWordmark size={24} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-1.5 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs">
              <span className="size-1.5 rounded-full bg-sol-green pulse-dot" />
              <span className="text-muted-foreground">Solana mainnet</span>
            </div>
            <AuthButton compact />
          </div>
        </div>
      </header>

      {/* 3-column trading desk */}
      <main className="flex-1">
        <div className="mx-auto max-w-[1600px] gap-3 px-2 sm:px-3 py-3 grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)_340px] xl:grid-cols-[300px_minmax(0,1fr)_380px]">
          {/* Left: trending list */}
          <aside className="order-2 lg:order-1">
            <TrendingList
              tokens={tokens}
              selectedAddress={selectedAddress}
              onSelect={selectToken}
            />
          </aside>

          {/* Middle: chart + tabs */}
          <section className="order-1 lg:order-2 min-w-0 space-y-3">
            <TokenHeader token={token} />
            <PriceChart token={token} />
            <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur">
              <Tabs defaultValue="trades" className="w-full">
                <div className="flex items-center justify-between border-b border-border/60 px-3 pt-2">
                  <TabsList className="bg-transparent p-0 h-auto">
                    <TabsTrigger
                      value="trades"
                      className="data-[state=active]:bg-muted rounded-lg gap-1.5 px-3 py-1.5 text-sm"
                    >
                      <Activity className="size-3.5" /> Live trades
                    </TabsTrigger>
                    <TabsTrigger
                      value="holders"
                      className="data-[state=active]:bg-muted rounded-lg gap-1.5 px-3 py-1.5 text-sm"
                    >
                      <Users className="size-3.5" /> Holders
                    </TabsTrigger>
                    <TabsTrigger
                      value="about"
                      className="data-[state=active]:bg-muted rounded-lg gap-1.5 px-3 py-1.5 text-sm"
                    >
                      <LineChart className="size-3.5" /> About
                    </TabsTrigger>
                  </TabsList>
                </div>
                <TabsContent value="trades" className="mt-0 p-0">
                  <LiveTrades trades={trades} token={token} />
                </TabsContent>
                <TabsContent value="holders" className="mt-0 p-0">
                  <HoldersList holders={holders} token={token} />
                </TabsContent>
                <TabsContent value="about" className="mt-0 p-0">
                  <AboutPanel token={token} />
                </TabsContent>
              </Tabs>
            </div>
          </section>

          {/* Right: trade panel + position */}
          <aside className="order-3 space-y-3">
            <TradePanel token={token} onRequireAuth={openAuth} />
            <PositionPanel token={token} onRequireAuth={openAuth} />
          </aside>
        </div>
      </main>

      <TokenBanner position="bottom" speed="fast" />

      <footer className="border-t border-border/60 bg-background">
        <div className="mx-auto max-w-[1600px] px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ChadWallet · Trading desk · Demo data
          </p>
          <p className="text-xs text-muted-foreground/70">
            Prices simulated. Connect real Birdeye/Alchemy keys for live on-chain data.
          </p>
        </div>
      </footer>
    </div>
  );
}

function AboutPanel({ token }: { token: Token }) {
  const stats = [
    { label: "Market cap", value: token.marketCap, fmt: "compact" as const },
    { label: "24h volume", value: token.volume24h, fmt: "compact" as const },
    { label: "Liquidity", value: token.liquidity, fmt: "compact" as const },
    { label: "Holders", value: token.holders, fmt: "number" as const },
    { label: "Circulating supply", value: token.supply, fmt: "number" as const },
  ];
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-start gap-3">
        <TokenAvatar
          symbol={token.symbol}
          color={token.logoColor}
          color2={token.logoColor2}
          size={44}
        />
        <div>
          <div className="font-bold flex items-center gap-2">
            {token.name}
            {token.verified && (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-sol-green/15 text-sol-green text-[10px] font-bold px-1.5 py-0.5">
                VERIFIED
              </span>
            )}
          </div>
          <div className="text-xs text-muted-foreground">${token.symbol}</div>
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{token.tagline}</p>

      <div className="grid grid-cols-2 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-border/60 bg-background/40 p-3">
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
              {s.label}
            </div>
            <div className="mt-1 font-bold tabular-nums">
              {s.fmt === "compact"
                ? formatCompactLocal(s.value)
                : formatNumberLocal(s.value)}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {token.website && (
          <a
            href={token.website}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border/60 bg-background/40 px-3 py-1.5 text-xs hover:border-sol-green/40 transition"
          >
            Website →
          </a>
        )}
        {token.twitter && (
          <a
            href={token.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border/60 bg-background/40 px-3 py-1.5 text-xs hover:border-sol-green/40 transition"
          >
            Twitter →
          </a>
        )}
      </div>
    </div>
  );
}

function formatCompactLocal(n: number) {
  const abs = Math.abs(n);
  if (abs >= 1e9) return "$" + (n / 1e9).toFixed(2) + "B";
  if (abs >= 1e6) return "$" + (n / 1e6).toFixed(2) + "M";
  if (abs >= 1e3) return "$" + (n / 1e3).toFixed(2) + "K";
  return "$" + n.toFixed(2);
}
function formatNumberLocal(n: number) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + "B";
  if (n >= 1e6) return (n / 1e6).toFixed(2) + "M";
  if (n >= 1e3) return (n / 1e3).toFixed(2) + "K";
  return n.toFixed(0);
}
