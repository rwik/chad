export type Token = {
  address: string;
  symbol: string;
  name: string;
  logoColor: string; // hex used to render the token avatar
  logoColor2: string;
  price: number;
  change24h: number; // percent
  volume24h: number;
  marketCap: number;
  liquidity: number;
  holders: number;
  supply: number;
  /** Decimals used to format raw amounts. */
  decimals: number;
  /** Short marketing blurb shown on the trading page. */
  tagline: string;
  /** Optional "verified" badge. */
  verified?: boolean;
  /** Social/community links. */
  website?: string;
  twitter?: string;
  telegram?: string;
};

export type Trade = {
  id: string;
  tokenAddress: string;
  symbol: string;
  side: "buy" | "sell";
  priceUsd: number;
  amountToken: number;
  amountUsd: number;
  trader: string; // wallet address (truncated client-side)
  timestamp: number;
};

export type Holder = {
  rank: number;
  address: string;
  amount: number;
  percent: number; // share of supply
  pnlPercent: number; // unrealized PnL %
  identity?: string; // e.g. "Raydium LP", "Binance"
};

export type Candle = {
  t: number; // timestamp ms
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
};

export type UserPosition = {
  tokenAddress: string;
  symbol: string;
  amount: number;
  avgEntry: number;
  currentPrice: number;
};
