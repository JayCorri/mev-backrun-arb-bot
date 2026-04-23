# mev-backrun-arb-bot

## Overview

MEV backrun arbitrage system targeting Ethereum mainnet.

V1 design:
- detect large swaps in the mempool
- simulate post-swap state off-chain
- evaluate cross-DEX arbitrage routes
- execute only when net profit (after gas and fees) is positive

System model:
- off-chain searcher = intelligence (detection, simulation, decision)
- on-chain interaction = execution only (no strategy on-chain)

---

## Repository Structure

- apps/
  - bot-ts/            → live trading application (primary V1 focus)
  - coordinator-ts/    → operator API (later phase)
  - dashboard-ts/      → operator UI (later phase)

- packages/
  - config/            → shared config definitions
  - shared-ts/         → shared TS utilities and domain logic
  - abi-ts/            → ABI bindings (future use)

- services/
  - sim_py/            → Python simulation service

- data/
  - logs, artifacts, local state (runtime output only)

- docs/
  - architecture, strategy, operations, and system boundaries

---

## Requirements

- Node.js >= 20
- pnpm (via Corepack)
- Python 3.10+ (for simulation service later)

---

## Setup

Install dependencies:

```bash
pnpm install
```

## Status
Phase 2 (WIP)

## What is implemented
- RPC HTTP + WS connectivity
- WebSocket fallback + reconnect logic
- Pending transaction listener
- Clean shutdown lifecycle

## What is pending
- Live RPC endpoint verification
- Continuous mempool stream validation
- SIGINT / SIGTERM shutdown verification

## Notes
This version is architecture-complete for Phase 2 but still undergoing runtime validation.
