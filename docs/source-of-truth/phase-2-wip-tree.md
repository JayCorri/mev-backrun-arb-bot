# MEV Backrun Arbitrage — Phase 2 WIP Tree

## Purpose
This file is the working checklist for the current build window only.

It exists to:
- track concrete completion state for Phase 2
- reduce scrolling through long planning documents
- preserve a stable source reference for active work
- define hard gates before Phase 3 begins
- carry forward known unresolved notes from Phase 0–1

This is not a strategy document.
This is not a prompt.
This is not a full roadmap.

It is the current execution tree for:
- Phase 2 — RPC layer and mempool connectivity

---

## Usage Rules
- Mark items only when actually complete
- Do not mark a parent item complete if any child item is incomplete
- Do not start Phase 3 work until all Phase 2 exit gates are complete
- If a task is partially done, leave it unchecked and add a short status note under it
- If scope changes, update this file deliberately rather than keeping the change in chat only
- Preserve unresolved notes from the prior phase until they are explicitly verified or closed

---

# Status Key
- [ ] not started
- [~] in progress
- [x] complete
- [!] blocked

---

# Phase 2 WIP Tree

## 0. Source-of-truth scope
- [x] Confirm this WIP tree is the active execution checklist for current work window
- [x] Restrict current implementation scope to:
  - [x] Phase 2 — RPC layer and mempool connectivity
- [x] Explicitly defer:
  - [x] Phase 3 transaction fetch, decode, and normalization
  - [x] strategy qualification logic
  - [x] execution logic
  - [x] coordinator API
  - [x] dashboard work
  - [x] contract work

---

## 1. Phase 2 preconditions from Phase 0–1
- [x] Confirm Phase 0 exit gate was completed
- [x] Confirm Phase 1 codebase is the current baseline
- [x] Confirm no Phase 3 files were started prematurely
- [x] Confirm runtime skeleton remains intact before RPC work begins
- [~] Carry forward prior-phase note:
  - [x] `SIGINT` shutdown was verified in Phase 1
  - [ ] `SIGTERM` shutdown was not empirically verified in Phase 1
  - [~] Treat `SIGTERM` verification as an explicit Phase 2 validation item under real long-running conditions

Status note:
- Reason: carried-forward SIGTERM still has not been empirically verified under active runtime.

---

## 2. Required file graph

### 2.1 RPC infrastructure
#### `apps/bot-ts/src/infra/rpc/`
- [x] `http-client.ts`
- [x] `provider-pool.ts`
- [x] `ws-client.ts`
- [x] `ws-fallback.ts`

### 2.2 Mempool listener
#### `apps/bot-ts/src/ingest/mempool/`
- [x] `listener.ts`

### 2.3 Runtime integration
- [x] integrate Phase 2 components into `apps/bot-ts/src/main.ts` without breaking Phase 1 startup discipline

---

## 3. RPC HTTP client
- [x] define primary HTTP RPC configuration path
- [x] define secondary HTTP RPC configuration path if required by current config model
- [x] create deterministic provider initialization
- [x] fail fast on invalid HTTP endpoint config
- [x] ensure no secrets are logged
- [x] expose a narrow interface for later state-fetch usage
- [x] keep implementation limited to connectivity and provider management only

Status note:
- Do not add pool fetch, state fetch, or pricing logic here. This file is transport only.

---

## 4. RPC WebSocket client
- [x] define primary WebSocket RPC configuration path
- [x] create WebSocket connection lifecycle management
- [~] connect successfully to pending transaction subscription
- [ ] emit connection-open event
- [x] emit connection-close event
- [x] emit connection-error event
- [x] ensure reconnect behavior is deterministic
- [~] ensure no duplicate concurrent subscriptions survive reconnect

Status note:
- Phase 2 goal is raw pending hash streaming only, not tx decoding.

---

## 5. Provider pool and fallback control
- [x] define provider selection model
- [x] establish primary/secondary ordering
- [x] fail over cleanly when primary WebSocket provider is unavailable
- [x] preserve observable reason for fallback
- [ ] preserve observable reason for recovery back to primary if recovery behavior is implemented now
- [x] avoid hidden provider switching
- [~] avoid reconnect storm behavior

Status note:
- Provider selection must remain measurable and explainable in logs.

---

## 6. Mempool listener behavior
- [x] subscribe to pending transaction stream
- [~] receive raw tx hashes continuously
- [x] emit raw tx hash stream to logger
- [x] ensure listener can start from boot successfully
- [x] ensure listener can stop cleanly on shutdown
- [x] ensure listener does not perform decode/classification work yet
- [x] ensure listener remains isolated from strategy logic

---

## 7. Logging and observability requirements
- [x] log active RPC endpoints by safe identifier only
- [ ] log WebSocket connect event
- [x] log WebSocket disconnect event
- [x] log reconnect attempt
- [x] log fallback activation
- [x] log fallback recovery or persistence state
- [x] log pending tx hash receipt at an appropriate verbosity level
- [x] log shutdown sequence for long-running resources
- [x] preserve readable fatal startup failure if RPC config is invalid

---

## 8. Process lifecycle and shutdown behavior
- [x] Phase 1 clean startup path still works after Phase 2 integration
- [x] long-running listener can shut down cleanly
- [x] WebSocket connection closes intentionally during shutdown
- [x] reconnect timers or loops stop during shutdown
- [ ] `SIGINT` shuts down listener cleanly under active runtime
- [ ] `SIGTERM` shuts down listener cleanly under active runtime
- [ ] no hanging process remains after intentional shutdown
- [x] non-zero exit still occurs on fatal startup failure

Status note:
- This section explicitly absorbs the unverified `SIGTERM` note carried from Phase 0–1.

---

## 9. Verification commands
- [x] `pnpm --filter @mev/bot-ts dev`
- [x] `pnpm --filter @mev/bot-ts typecheck`
- [ ] relevant unit tests for RPC selection / reconnect logic
- [ ] manual disconnect test
- [ ] manual invalid-primary-endpoint test

---

## 10. Verification results

### 10.1 Boot and config
- [x] valid RPC config starts successfully
- [x] invalid RPC config fails fast with readable message
- [x] active runtime mode still logs on boot
- [x] active network still logs on boot

### 10.2 Connectivity
- [~] primary WebSocket connection succeeds
- [~] pending tx hashes stream continuously
- [ ] stream remains stable for extended runtime window
- [ ] no obvious memory leak during observation window

### 10.3 Reconnect and fallback
- [ ] manual WebSocket disconnect confirms reconnect path
- [x] invalid primary WebSocket endpoint confirms fallback path
- [x] reconnect timing is observable in logs
- [x] fallback decision is observable in logs
- [~] duplicate stream behavior is not observed after reconnect

### 10.4 Shutdown verification
- [ ] `SIGINT` confirmed under active long-running listener
- [ ] `SIGTERM` confirmed under active long-running listener
- [ ] shutdown logs are emitted clearly
- [ ] no residual reconnect loop survives shutdown

---

## 11. Phase 2 exit gate
- [ ] stable mempool stream exists
- [~] reconnect path confirmed
- [x] fallback path confirmed
- [ ] no obvious memory leak during runtime window
- [ ] shutdown path confirmed for `SIGINT`
- [ ] shutdown path confirmed for `SIGTERM`
- [x] Phase 2 remained limited to connectivity and raw hash streaming
- [x] no decode / normalization logic entered Phase 2
- [ ] safe to begin Phase 3

---

## 12. Hard stop before Phase 3
- [ ] Confirm Phase 2 exit gate is fully complete
- [x] Confirm raw pending tx hashes are the only emitted ingest artifact
- [x] Confirm no Phase 3 normalization files were started prematurely
- [x] Confirm no hidden scope expansion entered Phase 2 branch
- [x] Confirm current branch/state is stable enough for review

---

## 13. Review checklist before moving forward
- [x] file naming conventions respected
- [x] current structure matches monorepo plan
- [x] Phase 2 implementation matches DevOps coding order
- [x] runtime modes still match runtime policy
- [x] current implementation still reflects off-chain-first V1 boundary
- [x] no contract work was pulled into active V1 implementation
- [x] current code is reviewable without chat context

---

## 14. Current status notes

### Carried forward from Phase 0–1
`SIGTERM` shutdown path was implemented during Phase 1 but not empirically verified there. Phase 2 must close this gap under real long-running listener conditions before Phase 2 is marked complete.

### Phase 2
- Status:
- Blocking issue:
- Next action:

---

## 15. Definition of done for this file
This WIP tree is serving its job if:
- current work can be resumed from the repo without chat history
- completion state is visible at a glance
- the next concrete task is obvious
- Phase 3 cannot be started by accident

## Phase 2 Notes
Phase 2 status: [~] in progress
Implementation complete enough for review.
Remaining: real endpoint verification, stable stream verification, SIGINT/SIGTERM shutdown verification.
