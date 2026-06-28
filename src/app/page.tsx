"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/store";
import { LandingView } from "@/components/landing/landing-view";
import { TradingView } from "@/components/trading/trading-view";
import { AuthModal } from "@/components/auth/auth-modal";

export default function Home() {
  const view = useApp((s) => s.view);

  // Sync the active view + selected token to the URL hash so the trading
  // desk is deep-linkable (e.g. /#trade=BONK) and back-button friendly.
  useEffect(() => {
    function apply() {
      const hash = window.location.hash.replace(/^#/, "");
      const params = new URLSearchParams(hash);
      const trade = params.get("trade");
      const v = params.get("v");
      if (trade) {
        useApp.getState().openTrading(trade);
      } else if (v === "landing") {
        useApp.getState().goLanding();
      }
    }
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  // push current state to the hash
  useEffect(() => {
    const s = useApp.getState();
    if (s.view === "trading") {
      const next = `#v=trade&trade=${encodeURIComponent(s.selectedTokenAddress)}`;
      if (window.location.hash !== next) {
        window.history.replaceState(null, "", next);
      }
    } else {
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    }
  }, [view]);

  return (
    <>
      {view === "landing" ? <LandingView /> : <TradingView />}
      <AuthModal />
    </>
  );
}
