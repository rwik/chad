"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ChadLogo } from "@/components/brand/chad-logo";
import { useApp } from "@/lib/store";
import { Loader2, ShieldCheck, Zap } from "lucide-react";

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}

export function AuthModal() {
  const open = useApp((s) => s.authModalOpen);
  const loading = useApp((s) => s.authLoading);
  const signIn = useApp((s) => s.signIn);
  const close = useApp((s) => s.closeAuthModal);
  const [hovered, setHovered] = useState<"apple" | "google" | null>(null);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className="sm:max-w-md border-border/60 bg-card/95 backdrop-blur-xl p-0 overflow-hidden">
        <div className="sol-gradient h-1.5 w-full" />
        <div className="p-7">
          <DialogTitle className="sr-only">Sign in to ChadWallet</DialogTitle>
          <DialogDescription className="sr-only">
            Continue with Apple or Google via Privy to access your Solana wallet.
          </DialogDescription>

          <div className="flex flex-col items-center text-center gap-4 mb-7">
            <ChadLogo size={56} className="glow-purple" />
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                Welcome, <span className="chad-gradient-text">Chad</span>
              </h2>
              <p className="text-sm text-muted-foreground mt-1.5 max-w-[280px]">
                Sign in to trade Solana tokens, track your bags, and never fade a pump again.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              disabled={loading}
              onClick={() => signIn("apple")}
              onMouseEnter={() => setHovered("apple")}
              onMouseLeave={() => setHovered(null)}
              className="group relative w-full h-12 rounded-xl bg-white text-black font-semibold flex items-center justify-center gap-3 transition hover:bg-white/90 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading && hovered === "apple" ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <AppleIcon className="size-5" />
              )}
              Continue with Apple
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => signIn("google")}
              onMouseEnter={() => setHovered("google")}
              onMouseLeave={() => setHovered(null)}
              className="group relative w-full h-12 rounded-xl border border-border bg-background text-foreground font-semibold flex items-center justify-center gap-3 transition hover:bg-muted disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading && hovered === "google" ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <GoogleIcon className="size-5" />
              )}
              Continue with Google
            </button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-sol-green" /> Self-custodial
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="size-3.5 text-chad-gold" /> Powered by Privy
            </span>
          </div>

          <p className="mt-5 text-center text-[11px] leading-relaxed text-muted-foreground/70">
            By continuing you agree to ChadWallet&apos;s Terms and acknowledge the
            Privacy Policy. Your keys, your coins.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Header button that opens the modal (or shows the connected wallet). */
export function AuthButton({ compact = false }: { compact?: boolean }) {
  const user = useApp((s) => s.user);
  const open = useApp((s) => s.openAuthModal);
  const signOut = useApp((s) => s.signOut);

  if (user) {
    const initials = user.name
      .split(" ")
      .map((p) => p[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
    return (
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex flex-col items-end leading-tight">
          <span className="text-xs font-medium">{user.name}</span>
          <span className="text-[10px] text-muted-foreground font-mono">
            {user.address.slice(0, 4)}…{user.address.slice(-4)}
          </span>
        </div>
        <button
          onClick={signOut}
          title="Sign out"
          className="size-9 rounded-full sol-gradient grid place-items-center text-xs font-bold text-black hover:opacity-90 transition"
        >
          {initials}
        </button>
      </div>
    );
  }

  return (
    <Button
      onClick={open}
      size={compact ? "sm" : "default"}
      className="sol-gradient text-black font-bold hover:opacity-90 border-0"
    >
      Sign in
    </Button>
  );
}
