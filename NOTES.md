# Prototype notes — Sozu Explorer

Ported from sozu-faucet `/prototype/tx-track` (2026-08-04).

## API findings

### StellarExpert Open API (`api.stellar.expert`)

| Endpoint | Status |
|---|---|
| `GET /explorer/{net}/asset` | 200 (free) |
| `GET /explorer/directory` | 200 (free) |
| `GET /explorer/{net}/account/{G…}` | 200 (free) |
| `GET /explorer/{net}/tx` | **402 Payment Required** |

**Implication:** Live tx highway cannot use free Expert Open API. Horizon is the live spine; Expert enriches.

### Horizon

`GET /transactions?order=desc` + cursor poll (or SSE later) powers the **Forward Plane**.

## Kill switch

If Expert ToS / rate limits block enrichment, Spine still works on Horizon alone — link out to stellar.expert for depth.
