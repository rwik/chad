"use client";

import { create } from "zustand";
import { TOKENS } from "./token-data";

export type View = "landing" | "trading";

export type AuthUser = {
  address: string;
  provider: "google" | "apple";
  email: string;
  name: string;
};

type Position = {
  tokenAddress: string;
  amount: number;
  avgEntry: number;
};

type State = {
  view: View;
  selectedTokenAddress: string;
  /** Auth (mock Privy). In production swap for usePrivy(). */
  user: AuthUser | null;
  authModalOpen: boolean;
  authLoading: boolean;
  /** Simulated wallet balances so the trading panel feels real. */
  solBalance: number;
  positions: Record<string, Position>;

  setView: (v: View) => void;
  selectToken: (address: string) => void;
  openTrading: (address: string) => void;
  goLanding: () => void;

  openAuthModal: () => void;
  closeAuthModal: () => void;
  signIn: (provider: "google" | "apple") => Promise<void>;
  signOut: () => void;

  executeTrade: (
    tokenAddress: string,
    side: "buy" | "sell",
    amountUsd: number,
    price: number
  ) => void;
};

function randomAddress(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789";
  let s = "";
  for (let i = 0; i < 44; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

export const useApp = create<State>((set, get) => ({
  view: "landing",
  selectedTokenAddress: TOKENS[1].address, // BONK by default on trading view
  user: null,
  authModalOpen: false,
  authLoading: false,
  solBalance: 12.4,
  positions: {
    [TOKENS[0].address]: { tokenAddress: TOKENS[0].address, amount: 3.2, avgEntry: 142.1 },
    [TOKENS[1].address]: { tokenAddress: TOKENS[1].address, amount: 8_400_000, avgEntry: 0.0000192 },
    [TOKENS[5].address]: { tokenAddress: TOKENS[5].address, amount: 48_000, avgEntry: 0.00171 },
  },

  setView: (v) => set({ view: v }),
  selectToken: (address) => set({ selectedTokenAddress: address }),
  openTrading: (address) => set({ view: "trading", selectedTokenAddress: address }),
  goLanding: () => set({ view: "landing" }),

  openAuthModal: () => set({ authModalOpen: true }),
  closeAuthModal: () => set({ authModalOpen: false }),
  signIn: async (provider) => {
    set({ authLoading: true });
    // Simulate Privy OAuth handshake latency
    await new Promise((r) => setTimeout(r, 1100));
    const names =
      provider === "google"
        ? ["Chad Magnus", "Giga Mind", "Alpha Nate"]
        : ["Steve Appleseed", "Craig " + "the Chad", "Big Apple"];
    set({
      authLoading: false,
      authModalOpen: false,
      user: {
        address: randomAddress(),
        provider,
        email: `chad${Math.floor(Math.random() * 9000 + 1000)}@${
          provider === "google" ? "gmail.com" : "icloud.com"
        }`,
        name: names[Math.floor(Math.random() * names.length)],
      },
    });
  },
  signOut: () => set({ user: null }),

  executeTrade: (tokenAddress, side, amountUsd, price) => {
    const state = get();
    if (!state.user) return;
    const token = TOKENS.find((t) => t.address === tokenAddress);
    if (!token) return;
    const tokenAmount = amountUsd / price;
    const positions = { ...state.positions };
    const solBalance = state.solBalance;
    const solPrice = TOKENS[0].price;
    const solDelta = amountUsd / solPrice;

    if (side === "buy") {
      if (solDelta > solBalance) return; // insufficient
      const existing = positions[tokenAddress];
      if (existing) {
        const totalCost = existing.amount * existing.avgEntry + amountUsd;
        const totalAmt = existing.amount + tokenAmount;
        positions[tokenAddress] = {
          tokenAddress,
          amount: totalAmt,
          avgEntry: totalCost / totalAmt,
        };
      } else {
        positions[tokenAddress] = { tokenAddress, amount: tokenAmount, avgEntry: price };
      }
      set({ positions, solBalance: solBalance - solDelta });
    } else {
      const existing = positions[tokenAddress];
      if (!existing || tokenAmount > existing.amount) return;
      const remaining = existing.amount - tokenAmount;
      if (remaining < token.supply * 1e-9) {
        delete positions[tokenAddress];
      } else {
        positions[tokenAddress] = { ...existing, amount: remaining };
      }
      set({ positions, solBalance: solBalance + solDelta });
    }
  },
}));
