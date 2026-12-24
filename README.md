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

- `app/page.tsx`: project overview, protocol and staking specifications, security and Testnet RC1 details, snapshot claims, tokenomics, roadmap, whitepaper summary and FAQ.
- `app/globals.css`: responsive visual system.
- `app/layout.tsx` and `app/icon.svg`: page metadata and site icon.

The December 23, 2026 specification covers Phase 4 Public Testnet RC1 (phase4-testnet-rc1), with 18/18 suites verified per the project whitepaper. Phase 5 prepares open public testnet launch and pre-mainnet hardening. The Q2 and Q3 2027 dates are targets, not live network availability; mainnet remains fail-closed. Historical project links are references, not instructions for the revival.
