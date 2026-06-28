import { TOKENS, type Token } from "./token-data";

/**
 * Lightweight in-memory market simulation. This makes the UI feel alive
 * (prices drift, trades stream) without any external API keys.
 *
 * In production, replace these helpers with calls to:
 *   - BirdEye  (https://birdeye.so/data-api) for prices / holders / trades
 *   - Alchemy  (https://www.alchemy.com/rpc-api) for on-chain RPC
 * The response shapes below are intentionally close to BirdEye's.
 */

const START = 1_718_000_000_000; // fixed epoch seed for determinism

function seededRand(seed: number) {
  // mulberry32
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic price for a token at a given millisecond timestamp. */
export function priceAt(token: Token, tsMs: number): number {
  const tick = Math.floor(tsMs / 1000); // per-second
  const rand = seededRand(
    token.address.split("").reduce((a, c) => a + c.charCodeAt(0), 0) + tick
  );
  // volatility scales with token "meme-ness" — bigger change24h => wilder
  const vol = (Math.abs(token.change24h) / 24 + 0.4) * 0.012;
  const drift = (rand() - 0.5) * 2 * vol;
  // also a slow sinusoidal trend so charts look like real markets
  const wave = Math.sin(tick / 90 + token.address.length) * vol * 0.6;
  const base = token.price;
  const factor = 1 + drift + wave;
  return Math.max(base * 0.2, base * factor);
}

/** All tokens with their "current" simulated price + recomputed change. */
export function liveTokens(tsMs = Date.now()): Token[] {
  return TOKENS.map((t) => {
    const now = priceAt(t, tsMs);
    const ago = priceAt(t, tsMs - 24 * 3600 * 1000);
    const change24h = ((now - ago) / ago) * 100;
    // gentle volume drift
    const rand = seededRand(Math.floor(tsMs / 5000) + t.address.length);
    const volume24h = t.volume24h * (0.85 + rand() * 0.4);
    const liquidity = t.liquidity * (0.9 + rand() * 0.2);
    return { ...t, price: now, change24h, volume24h, liquidity };
  });
}

export type LiveTrade = {
  id: string;
  tokenAddress: string;
  symbol: string;
  side: "buy" | "sell";
  priceUsd: number;
  amountToken: number;
  amountUsd: number;
  trader: string;
  timestamp: number;
};

const TRADER_POOL = [
  "GigaChadN8Fk...x9Qp",
  "DegenApe42...m2Lr",
  "MoonBoy7x...kP3v",
  "SolSister...w1Tz",
  "BasedWhale9...q8Yn",
  "FomoFomo...c4Bd",
  "PumpEnjoyer...r7Ka",
  "DiamondHands...n2Wx",
  "ApeInFast...l9Pm",
  "TakeProfitKing...t3Zs",
  "RaydiumLP...v5Hq",
  "JitoMEV...u6Bw",
];

const IDENTITIES = [
  "Raydium LP",
  "Orca Whirlpool",
  "Jupiter Router",
  "Meteora DLMM",
  "Pump.fun Bonding",
  "Binance Hot",
  "MEV Bot",
];

function pick<T>(arr: T[], r: number): T {
  return arr[Math.floor(r * arr.length) % arr.length];
}

/** Generate N synthetic trades ending at `untilMs`. */
export function generateTrades(token: Token, n: number, untilMs: number): LiveTrade[] {
  const out: LiveTrade[] = [];
  let t = untilMs;
  const rand = seededRand(token.address.length + Math.floor(untilMs / 60000));
  for (let i = 0; i < n; i++) {
    t -= Math.floor(800 + rand() * 14000); // 0.8–14.8s apart
    const side: "buy" | "sell" = rand() > 0.45 ? "buy" : "sell";
    const price = priceAt(token, t);
    const amountUsd = Math.round((20 + rand() * rand() * 4200) * 100) / 100;
    const amountToken = amountUsd / price;
    out.push({
      id: `${token.address}-${t}-${i}`,
      tokenAddress: token.address,
      symbol: token.symbol,
      side,
      priceUsd: price,
      amountToken,
      amountUsd,
      trader: pick(TRADER_POOL, rand()),
      timestamp: t,
    });
  }
  return out;
}

export type Holder = {
  rank: number;
  address: string;
  amount: number;
  percent: number;
  pnlPercent: number;
  identity?: string;
};

/** Deterministic top-holders list for a token. */
export function topHolders(token: Token, count = 20): Holder[] {
  const rand = seededRand(token.address.length * 7 + 13);
  const out: Holder[] = [];
  let remaining = 100;
  for (let i = 0; i < count; i++) {
    const isLast = i === count - 1;
    const share = isLast ? remaining : remaining * (0.18 + rand() * 0.32) * (1 - i / (count * 1.4));
    remaining = Math.max(0, remaining - share);
    const hasIdentity = rand() > 0.78;
    out.push({
      rank: i + 1,
      address: hasIdentity ? pick(IDENTITIES, rand()) : `${pick(TRADER_POOL, rand())}`,
      amount: (token.supply * share) / 100,
      percent: share,
      pnlPercent: (rand() - 0.32) * 600,
      identity: hasIdentity ? pick(IDENTITIES, rand()) : undefined,
    });
  }
  // sort desc so the biggest wallets are on top
  return out.sort((a, b) => b.percent - a.percent).map((h, i) => ({ ...h, rank: i + 1 }));
}

/** OHLC candles for the chart, ending at `untilMs`. Smoothed random walk
 *  anchored to the token's base price so the chart looks like a real market. */
export function candles(token: Token, count: number, untilMs: number) {
  const step = 5 * 60 * 1000; // 5m candles
  const rand = seededRand(token.address.length * 31 + Math.floor(untilMs / 60000));
  // overall trend from the 24h change, scaled down to per-candle drift
  const trend = (token.change24h / 100) / count; // gentle slope across the window
  // per-candle volatility — smaller for a smoother, realistic look
  const vol = 0.006 + Math.abs(token.change24h) / 100 * 0.01;

  const out: { t: number; o: number; h: number; l: number; c: number; v: number }[] = [];
  let prev = token.price * (1 - trend * count * 0.6); // start below current
  for (let i = 0; i < count; i++) {
    const ts = untilMs - (count - i) * step;
    const shock = (rand() - 0.5) * 2 * vol;
    const wave = Math.sin(i / (count / 4)) * vol * 0.5; // multi-cycle wave
    const c = Math.max(prev * 0.5, prev * (1 + trend + shock + wave));
    const o = prev;
    const hi = Math.max(o, c) * (1 + rand() * vol * 0.6);
    const lo = Math.min(o, c) * (1 - rand() * vol * 0.6);
    const v = (token.volume24h / count / 24) * (0.5 + rand());
    out.push({ t: ts, o, h: hi, l: lo, c, v });
    prev = c;
  }
  // snap the final candle close to the live price for consistency
  if (out.length) out[out.length - 1].c = token.price;
  return out;
}
