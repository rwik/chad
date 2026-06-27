import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChadWallet — The chaddest wallet on Solana",
  description:
    "Sign in with Apple or Google. Trade Solana memecoins, track your bags, and ride every pump. Self-custodial, powered by Privy, routed via Jupiter.",
  keywords: [
    "ChadWallet",
    "Solana",
    "wallet",
    "Privy",
    "Jupiter",
    "memecoins",
    "crypto",
    "trading",
  ],
  authors: [{ name: "ChadWallet" }],
  icons: {
    icon: "/brand/chad-mascot.png",
  },
  openGraph: {
    title: "ChadWallet — The chaddest wallet on Solana",
    description:
      "Sign in with Apple or Google. Trade Solana memecoins, track your bags, and ride every pump.",
    siteName: "ChadWallet",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ChadWallet",
    description: "The chaddest wallet on Solana. Self-custodial, powered by Privy.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        <SonnerToaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "oklch(0.21 0.025 280)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "white",
            },
          }}
        />
      </body>
    </html>
  );
}
