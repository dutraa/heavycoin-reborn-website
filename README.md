# HeavyCoin Reborn website

This repository serves the project overview. It does not contain node or wallet software or perform transactions.

## Local development

Use Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` before deploying. To test the production output, use `npm run start`.

## Content

- `app/page.tsx`: project overview, protocol and staking specifications, security, Stratum pool and Testnet RC2 details, snapshot claims, tokenomics, roadmap, whitepaper summary and FAQ.
- `app/globals.css`: responsive visual system.
- `app/layout.tsx` and `app/icon.svg`: page metadata and site icon.

The December 24, 2026 specification covers Public Testnet RC2 (phase5-testnet-rc2, commit 7c971b2), with 20/20 suites verified per the project whitepaper. Phase 5 Steps 9A and 9B are complete: OpenSSL 3.x, Stratum pool tooling and accelerated testnet cadence. Steps 9C and 9D prepare open testing and pre-mainnet hardening. Mainnet remains fail-closed and the Q2 and Q3 2027 dates are targets, not live network availability. Historical project links are references, not revival instructions.
