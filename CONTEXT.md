# Sozu Explorer

Network-wide Stellar **Explorer** at `explorer.sozu.capital` — **Spine** pages with **Live Presence** UX. Sibling to Sozu Faucet (not hosted under it).

## Language

**Explorer**:
A network-wide Stellar lookup product — any account, contract, tx — not limited to faucet claim verification.
_Avoid_: “claim verifier only”; calling the forward-plane prototype the whole product

**Live Presence**:
The UX feeling that the chain is moving now — forward-plane / atmospheric motion — layered on top of **Explorer**, not a substitute for lookup.
_Avoid_: treating atmosphere as the only job

**Forward Plane**:
Current prototype visualization: txs approach on a central perspective plane (Horizon-fed). Candidate skin for **Live Presence**.
_Avoid_: ledger-block conveyor; L→R timeline as the only Expert metaphor

**Consume (v1 data posture)**:
Reads chain data from existing public APIs without running Sozu’s own indexer.
_Avoid_: “we forked Expert” as implying own data

**Own Indexer**:
Sozu-operated continuous ingest + history DB + analytics. Explicit **non-goal for v1**.
_Avoid_: promising Expert-parity depth while on **Consume**

**Spine (v1 page set)**:
**Live Presence** home (**Forward Plane**) + **Tx** + **Account (G…)** + **Contract (C…)**. Asset, ledger list, directory, and analytics are out of v1.
_Avoid_: “full Expert clone”

**Dual Network (v1)**:
Mainnet and testnet are first-class equals — same **Spine**, explicit network in URL/chrome.
_Avoid_: testnet-only; mainnet-only with buried testnet flag

**Sibling Explorer**:
Standalone product at `explorer.sozu.capital`. Faucet deep-links in after claims; this repo is the product home.
_Avoid_: shipping permanently under `faucet.sozu.capital`

**Horizon+Expert (v1 feed)**:
**Live Presence** reads live txs from Horizon; Expert Open API for enrichment and Spine lookup. Free Expert `/tx` is paid (402) — not the live spine.
_Avoid_: “Expert-only live feed”

## Relationships

- **Explorer** is the product job; **Live Presence** is how it should feel
- **Forward Plane** implements **Live Presence**, not the whole **Explorer**
- v1 uses **Consume** via **Horizon+Expert**; **Own Indexer** is out of scope
- v1 ships the **Spine** only; deeper surfaces link out to stellar.expert until earned
- **Dual Network**: mainnet and testnet share the same **Spine**
- Sozu Faucet deep-links into this product; it does not own it

## Example dialogue

> **Dev:** “So the product is the forward plane?”
> **Domain expert:** “No. The product is an **Explorer**. **Live Presence** is the feeling; the **Forward Plane** is one skin.”
>
> **Dev:** “v1 is Expert Open API only for the live plane, right?”
> **Domain expert:** “No. **Horizon+Expert** — Horizon for **Live Presence**, Expert for enrichment. Free `/tx` is 402.”
>
> **Dev:** “Do we need asset holder charts in v1?”
> **Domain expert:** “No. v1 is the **Spine** — live home, tx, account, contract.”

## Flagged ambiguities

- Product job vs UX: **Explorer** + **Live Presence** — resolved.
- Data: **Consume** / **Horizon+Expert**; **Own Indexer** non-goal for v1.
- Pages: **Spine** only in v1.
- Network: **Dual Network**.
- Home: **Sibling Explorer** at `explorer.sozu.capital`.
- Open: URL path scheme (`/public/...` vs `/mainnet/...`) — not yet decided.
