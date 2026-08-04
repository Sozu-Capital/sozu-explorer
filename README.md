# Sozu Explorer

Sibling Stellar **Explorer** for [`explorer.sozu.capital`](https://explorer.sozu.capital) — **Spine** (live home + tx + G… + C…) with **Live Presence** UX.

## v1 decisions (see `CONTEXT.md`)

- **Consume** data: Horizon for the live plane, Expert Open API for enrichment/lookup
- **Dual Network**: mainnet + testnet equal
- **Own Indexer**: non-goal for v1
- Sibling to [sozu-faucet](https://github.com/Sozu-Capital/sozu-faucet), not hosted under it

## Dev

```bash
npm install
npm run dev   # http://localhost:3020
```

Optional env:

```bash
NEXT_PUBLIC_NETWORK=testnet   # or public (mainnet)
NEXT_PUBLIC_HORIZON_URL=https://horizon-testnet.stellar.org
```

## Prototype status

Home route = **Forward Plane** (Horizon-fed). Tx/account/contract Spine pages and Expert enrichment come next.
