# ChadWallet — Founding Engineer Take-Home Worklog

Project: ChadWallet landing page (fomo.family style) + trading page (bonus).
Stack: Next.js 16, Tailwind 4, shadcn/ui, Zustand, Recharts, z-ai-web-dev-sdk.

---
Task ID: 0
Agent: orchestrator (main)
Task: Plan and orchestrate the build.

Work Log:
- Explored existing scaffold: Next.js 16 app, shadcn/ui present, dev server running on :3000.
- Cannot access Google Drive brand assets; will generate a ChadWallet mascot via image-generation skill and craft an SVG logo.
- Cannot use real Privy/BirdEye/Alchemy keys in sandbox; will build UI against a simulated data layer (API routes that return realistic Solana token data) architected so real keys can be dropped in.
- Decided to keep everything on `/` (per instructions) and switch between landing and trading views via Zustand + URL hash.

Stage Summary:
- Architecture decided. Beginning asset generation + landing page build.

---
Task ID: 1
Agent: orchestrator (main)
Task: Build ChadWallet landing page + trading page end-to-end.

Work Log:
- Set up brand theme (Solana green #14f195 / purple #9945ff / chad gold) in globals.css, dark-first.
- Authored token dataset (12 real Solana tokens) + server-side market simulation (lib/market.ts) architected to swap in BirdEye/Alchemy.
- Built API routes: /api/tokens, /api/tokens/[address]/candles, /api/trades, /api/holders.
- Created ChadWallet SVG logo + TokenAvatar components; generated chad mascot + hero-bg PNGs via image-generation skill.
- Built landing view (fomo.family style): hero w/ mascot + live stat chips, stats strip, trending grid, features, how-it-works, app-download w/ App Store + Google Play links + QR, big CTA, footer, AND rotating token banners top+bottom (tap → trading).
- Built Privy-style auth modal (Continue with Apple / Google) wired to Zustand mock auth.
- Built trading view (bonus): 3-column desk — left trending list (search/sort), middle token header + recharts price chart (15M–1W ranges) + tabs (Live trades / Holders / About), right buy/sell panel (Jupiter-routed, slippage) + position panel (holdings/value/PnL/allocation).
- URL hash sync for deep-linkable trading view (#v=trade&trade=<address>).
- Lint clean. Verified end-to-end with Agent Browser + VLM: landing renders, sign-in flow works, banner→trading nav works, buy trade executes w/ toast + position update, holders tab works, token switching works, mobile responsive (390px).

Stage Summary:
- Both deliverables (landing minimum + trading bonus) complete and browser-verified.
- All required integrations stubbed/architected for real keys: Privy (auth modal ready), Birdeye (token/trade/holder shapes), Alchemy (RPC), Jupiter (swap routing label), TradingView (chart can be swapped).
- Demo runs on the Preview Panel at /.
