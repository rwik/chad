"use client";

import { TokenBanner } from "./token-banner";
import { ChadWordmark, ChadLogo } from "@/components/brand/chad-logo";
import { TokenAvatar } from "@/components/brand/token-avatar";
import { AuthButton } from "@/components/auth/auth-modal";
import { useApp } from "@/lib/store";
import { TOKENS } from "@/lib/token-data";
import { liveTokens } from "@/lib/market";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Apple as AppleIcon,
  ShieldCheck,
  Zap,
  Wallet,
  LineChart,
  Globe,
  Twitter,
  Send,
  Github,
  Flame,
  Trophy,
  Sparkles,
  Smartphone,
  QrCode,
  Star,
} from "lucide-react";
import { formatCompact, formatNumber } from "@/lib/format";

const APPLE_URL = "https://apps.apple.com/us/app/chadwallet/id6757367474";
const ANDROID_URL =
  "https://play.google.com/store/apps/details?id=xyz.chadwallet.www";

export function LandingView() {
  const openTrading = useApp((s) => s.openTrading);
  const openAuth = useApp((s) => s.openAuthModal);
  const user = useApp((s) => s.user);
  const [tokens, setTokens] = useState(() => liveTokens());

  useEffect(() => {
    const id = setInterval(() => setTokens(liveTokens()), 5000);
    return () => clearInterval(id);
  }, []);

  // trending = top 6 by abs change
  const trending = [...tokens].sort(
    (a, b) => Math.abs(b.change24h) - Math.abs(a.change24h)
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TokenBanner position="top" />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <button onClick={() => useApp.getState().goLanding()} className="flex items-center">
            <ChadWordmark size={34} />
          </button>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how" className="hover:text-foreground transition-colors">How it works</a>
            <a href="#tokens" className="hover:text-foreground transition-colors">Tokens</a>
            <a href="#download" className="hover:text-foreground transition-colors">Download</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openTrading(TOKENS[0].address)}
              className="hidden sm:inline-flex text-muted-foreground hover:text-foreground"
            >
              Launch App <ArrowRight className="size-4" />
            </Button>
            <AuthButton />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          {/* generated hero background + animated gradient backdrop */}
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center opacity-40"
            style={{ backgroundImage: "url(/brand/hero-bg.png)" }}
          />
          <div className="absolute inset-0 -z-10 bg-grid opacity-50" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/60 to-background" />
          <div className="absolute -top-32 -left-32 -z-10 size-[420px] rounded-full bg-sol-purple/20 blur-[120px]" />
          <div className="absolute -top-24 right-0 -z-10 size-[460px] rounded-full bg-sol-green/15 blur-[120px]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -z-10 size-[520px] rounded-full bg-chad-gold/10 blur-[140px]" />

          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 py-16 md:py-24 lg:grid-cols-2">
            {/* Left: copy */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
                <span className="size-1.5 rounded-full bg-sol-green pulse-dot" />
                Built on Solana · Powered by Privy
              </div>

              <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                The wallet for the
                <br className="hidden sm:block" />{" "}
                <span className="sol-gradient-text">chadiest</span> traders on Solana.
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0">
                Sign in with Apple or Google. Trade memecoins, track your bags,
                and ride every pump — without ever leaving the browser. Your
                keys, your gains, your glory.
              </p>

              <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start justify-center">
                <Button
                  size="lg"
                  className="sol-gradient text-black font-bold border-0 h-12 px-7 text-base hover:opacity-90"
                  onClick={() => (user ? openTrading(TOKENS[1].address) : openAuth())}
                >
                  {user ? "Open Trading" : "Get started"} <ArrowRight className="size-5" />
                </Button>
                <a href={APPLE_URL} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 px-5 bg-card/60 backdrop-blur"
                  >
                    <AppleIcon className="size-5" /> App Store
                  </Button>
                </a>
                <a href={ANDROID_URL} target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 px-5 bg-card/60 backdrop-blur"
                  >
                    <GooglePlayGlyph /> Google Play
                  </Button>
                </a>
              </div>

              {/* social proof */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="size-3.5 fill-chad-gold text-chad-gold" />
                  <Star className="size-3.5 fill-chad-gold text-chad-gold" />
                  <Star className="size-3.5 fill-chad-gold text-chad-gold" />
                  <Star className="size-3.5 fill-chad-gold text-chad-gold" />
                  <Star className="size-3.5 fill-chad-gold text-chad-gold" />
                  <span className="ml-1 font-medium text-foreground">4.9</span> · 12k reviews
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wallet className="size-3.5 text-sol-green" /> 480k+ wallets created
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="size-3.5 text-chad-gold" /> $2.1B+ volume routed
                </span>
              </div>
            </div>

            {/* Right: chad mascot visual */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="absolute inset-0 -z-10 sol-gradient opacity-20 blur-3xl rounded-full" />
              <div className="relative">
                <img
                  src="/brand/chad-mascot.png"
                  alt="ChadWallet mascot — a confident chad holding a glowing wallet card"
                  className="size-64 sm:size-80 md:size-96 rounded-3xl object-cover border border-border/60 shadow-2xl glow-purple"
                />
                {/* floating stat chips */}
                <div className="absolute -left-6 top-8 rounded-2xl border border-border/60 bg-card/90 backdrop-blur px-3 py-2 shadow-xl">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Portfolio</div>
                  <div className="text-lg font-extrabold sol-gradient-text">+312.4%</div>
                </div>
                <div className="absolute -right-4 bottom-10 rounded-2xl border border-border/60 bg-card/90 backdrop-blur px-3 py-2 shadow-xl">
                  <div className="flex items-center gap-2">
                    <Flame className="size-4 text-chad-gold" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Live trade</div>
                      <div className="text-sm font-bold text-sol-green">BUY · 2.4 SOL</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="border-y border-border/60 bg-card/40">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border/60 md:grid-cols-4">
            {[
              { label: "Total Value Locked", value: "$184M", icon: Wallet },
              { label: "Tokens listed", value: "1,200+", icon: Sparkles },
              { label: "Avg. swap time", value: "0.4s", icon: Zap },
              { label: "Active chads (24h)", value: "38.2k", icon: Trophy },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1 px-4 py-6 text-center">
                <s.icon className="size-5 text-sol-green" />
                <div className="text-2xl font-extrabold tracking-tight">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Trending tokens grid */}
        <section id="tokens" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sol-green">
                <Flame className="size-4" /> Trending now
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                The chads are <span className="chad-gradient-text">cooking</span>.
              </h2>
              <p className="mt-2 text-muted-foreground">
                Live prices on Solana. Tap any token to open the trading desk.
              </p>
            </div>
            <Button
              variant="ghost"
              onClick={() => openTrading(TOKENS[0].address)}
              className="hidden sm:inline-flex text-muted-foreground hover:text-foreground"
            >
              View all <ArrowRight className="size-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {trending.slice(0, 6).map((t) => {
              const up = t.change24h >= 0;
              return (
                <button
                  key={t.address}
                  onClick={() => openTrading(t.address)}
                  className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-4 text-left backdrop-blur transition hover:border-sol-green/50 hover:bg-card"
                >
                  <div className="flex items-center justify-between">
                    <TokenAvatar
                      symbol={t.symbol}
                      color={t.logoColor}
                      color2={t.logoColor2}
                      size={36}
                    />
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        up ? "text-sol-green" : "text-red-400"
                      }`}
                    >
                      {up ? "+" : ""}
                      {t.change24h.toFixed(1)}%
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="text-sm font-bold">{t.symbol}</div>
                    <div className="text-xs text-muted-foreground truncate">{t.name}</div>
                  </div>
                  <div className="mt-2 text-lg font-extrabold tabular-nums">
                    {formatCompact(t.marketCap)}
                  </div>
                  <div className="text-[11px] text-muted-foreground">mcap · vol {formatCompact(t.volume24h)}</div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-y border-border/60 bg-card/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sol-purple">
                <Sparkles className="size-4" /> Why ChadWallet
              </div>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Everything a degen needs. Nothing they don&apos;t.
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-border/60 bg-background/60 p-6 backdrop-blur transition hover:border-sol-green/40 hover:-translate-y-0.5"
                >
                  <div className="size-11 rounded-xl grid place-items-center sol-gradient text-black">
                    <f.icon className="size-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-chad-gold">
              <Zap className="size-4" /> Three taps to chadhood
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From zero to first trade in under a minute.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl border border-border/60 bg-card/60 p-6 backdrop-blur">
                <div className="absolute -top-4 left-6 size-10 rounded-xl sol-gradient text-black font-black grid place-items-center text-lg shadow-lg">
                  {i + 1}
                </div>
                <div className="mt-4 text-lg font-bold">{s.title}</div>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Download CTA */}
        <section id="download" className="border-t border-border/60 bg-card/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-24">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sol-green">
                  <Smartphone className="size-4" /> Take it everywhere
                </div>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  The chad life fits in your pocket.
                </h2>
                <p className="mt-3 text-muted-foreground max-w-lg">
                  Get push alerts on every pump, trade from the lock screen, and
                  biometric-lock your bags. Available on iOS and Android.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a href={APPLE_URL} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <StoreButton
                      store="apple"
                      meta="Download on the"
                      title="App Store"
                    />
                  </a>
                  <a href={ANDROID_URL} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <StoreButton
                      store="google"
                      meta="Get it on"
                      title="Google Play"
                    />
                  </a>
                </div>

                <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-sol-green" /> Self-custodial
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="size-3.5 text-sol-purple" /> 180+ countries
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="size-3.5 text-chad-gold" /> 4.9★ rating
                  </span>
                </div>
              </div>

              {/* QR + phone mock */}
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="rounded-3xl border border-border/60 bg-card/80 p-6 backdrop-blur shadow-2xl">
                    <div className="flex items-center gap-4">
                      <div className="size-28 rounded-xl bg-white p-2 grid place-items-center">
                        <QrPlaceholder />
                      </div>
                      <div>
                        <div className="text-sm font-bold">Scan to install</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Point your camera here to{" "}
                          <span className="text-foreground font-medium">get ChadWallet</span>{" "}
                          on your phone.
                        </div>
                        <div className="mt-3 flex gap-2">
                          <AppleIcon className="size-4 text-muted-foreground" />
                          <GooglePlayGlyph className="text-muted-foreground" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -right-6 size-20 rounded-2xl sol-gradient grid place-items-center shadow-xl glow-green rotate-6">
                    <ChadLogo size={48} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Big CTA */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 p-10 md:p-14 text-center backdrop-blur">
            <div className="absolute inset-0 -z-10 sol-gradient opacity-10" />
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 -z-10 size-72 rounded-full bg-sol-purple/30 blur-[100px]" />
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              Ready to stop renting and start <span className="sol-gradient-text">owning</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Join 480k chads already trading on Solana. No seed phrase required.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
              <Button
                size="lg"
                className="sol-gradient text-black font-bold border-0 h-12 px-8 text-base hover:opacity-90"
                onClick={() => (user ? openTrading(TOKENS[1].address) : openAuth())}
              >
                {user ? "Open the trading desk" : "Create your wallet"} <ArrowRight className="size-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-6 bg-card/60 backdrop-blur"
                onClick={() => openTrading(TOKENS[0].address)}
              >
                <LineChart className="size-5" /> Explore markets
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom token banner */}
      <TokenBanner position="bottom" speed="fast" />

      {/* Footer */}
      <footer className="border-t border-border/60 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="md:col-span-1">
              <ChadWordmark size={32} />
              <p className="mt-3 text-sm text-muted-foreground max-w-xs">
                The chaddest wallet on Solana. Your keys, your coins, your glory.
              </p>
              <div className="mt-4 flex gap-3">
                {[
                  { icon: Twitter, href: "https://twitter.com" },
                  { icon: Send, href: "https://telegram.org" },
                  { icon: Github, href: "https://github.com" },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="size-9 rounded-lg border border-border/60 bg-card/60 grid place-items-center text-muted-foreground hover:text-foreground hover:border-sol-green/40 transition"
                  >
                    <s.icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            {FOOTER_LINKS.map((col) => (
              <div key={col.title}>
                <div className="text-sm font-semibold mb-3">{col.title}</div>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border/60 pt-6">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} ChadWallet. Built on Solana · Powered by Privy.
            </p>
            <p className="text-xs text-muted-foreground/70 max-w-md text-center sm:text-right">
              Crypto is risky. Memes are riskier. This is a demo — no real funds are traded.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------- small sub-components ---------- */

function GooglePlayGlyph({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#00d4ff" d="M3.6 2.4 13.2 12 3.6 21.6c-.3-.2-.5-.6-.5-1V3.4c0-.4.2-.8.5-1z" />
      <path fill="#00f176" d="m16.3 8.7 2.6 1.5c.9.5.9 1.6 0 2.1l-2.6 1.5L13.2 12l3.1-3.3z" />
      <path fill="#ffce00" d="M13.2 12 3.6 2.4c.3-.2.7-.2 1 0l11.7 6.3-3.1 3.3z" />
      <path fill="#ff3a44" d="M13.2 12 3.6 21.6c.3.2.7.2 1 0l11.7-6.3-3.1-3.3z" />
    </svg>
  );
}

function StoreButton({
  store,
  meta,
  title,
}: {
  store: "apple" | "google";
  meta: string;
  title: string;
}) {
  return (
    <div className="flex h-14 items-center justify-center gap-3 rounded-xl border border-border/60 bg-black px-5 text-white transition hover:bg-black/80">
      {store === "apple" ? (
        <AppleIcon className="size-7" />
      ) : (
        <GooglePlayGlyph className="size-6" />
      )}
      <div className="text-left leading-tight">
        <div className="text-[10px] opacity-80">{meta}</div>
        <div className="text-base font-bold">{title}</div>
      </div>
    </div>
  );
}

function QrPlaceholder() {
  // simple decorative QR-ish grid
  return (
    <svg viewBox="0 0 48 48" className="size-full">
      <rect width="48" height="48" fill="white" />
      {Array.from({ length: 8 }).map((_, y) =>
        Array.from({ length: 8 }).map((_, x) => {
          const on = (x * 7 + y * 13 + ((x * y) % 5)) % 3 === 0;
          if (!on) return null;
          return <rect key={`${x}-${y}`} x={x * 6} y={y * 6} width="6" height="6" fill="black" />;
        })
      )}
      {/* finder squares */}
      <rect x="0" y="0" width="18" height="18" fill="black" />
      <rect x="3" y="3" width="12" height="12" fill="white" />
      <rect x="6" y="6" width="6" height="6" fill="black" />
      <rect x="30" y="0" width="18" height="18" fill="black" />
      <rect x="33" y="3" width="12" height="12" fill="white" />
      <rect x="36" y="6" width="6" height="6" fill="black" />
      <rect x="0" y="30" width="18" height="18" fill="black" />
      <rect x="3" y="33" width="12" height="12" fill="white" />
      <rect x="6" y="36" width="6" height="6" fill="black" />
    </svg>
  );
}

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Sign in with Apple or Google",
    desc: "No seed phrases, no friction. Privy spins up a non-custodial Solana wallet the moment you authenticate. Recoverable, portable, yours.",
  },
  {
    icon: Zap,
    title: "Instant swaps via Jupiter",
    desc: "Best-price routing across Orca, Raydium, Meteora and 30+ DEXs. Settle in ~0.4s. Slippage you control, MEV protection built in.",
  },
  {
    icon: LineChart,
    title: "Pro-grade trading desk",
    desc: "Live charts, holders, and a streaming trade tape. Watch the smart money, ape the narrative, take profit — all in one panel.",
  },
  {
    icon: Flame,
    title: "Trending in real time",
    desc: "Birdeye-powered trending tokens, rotating across the top and bottom of every screen. Never miss the next 100x again.",
  },
  {
    icon: Wallet,
    title: "Self-custodial by design",
    desc: "Your private keys live encrypted on your device, secured by your biometrics. We can't touch your funds — even if we wanted to.",
  },
  {
    icon: Globe,
    title: "Solana-native, mobile-first",
    desc: "Built for the fastest chain on earth. Trade from web, iOS, or Android with one synced wallet across all your devices.",
  },
];

const STEPS = [
  {
    title: "Sign in",
    desc: "Tap Continue with Apple or Google. Privy mints your self-custodial Solana wallet in milliseconds — no seed phrase needed.",
  },
  {
    title: "Fund it",
    desc: "Buy SOL with a card, or bridge from anywhere. ChadWallet handles the gas, the routing, and the scary parts.",
  },
  {
    title: "Trade like a chad",
    desc: "Open the trading desk, pick a trending token, and ape. Live charts, holders, and a streaming tape keep you ahead.",
  },
];

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Trading desk", href: "#tokens" },
      { label: "Download", href: "#download" },
      { label: "Roadmap", href: "#" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Privy docs", href: "https://privy.io" },
      { label: "Birdeye API", href: "https://birdeye.so/data-api" },
      { label: "Jupiter", href: "https://developers.jup.ag/docs/get-started" },
      { label: "Solana RPC", href: "https://www.alchemy.com/rpc-api" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];
