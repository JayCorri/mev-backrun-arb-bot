# MEV Backrun Arbitrage — Phase 0–1 WIP Tree

## Purpose
This file is a working checklist for the current build window only.

It exists to:
- track concrete completion state
- reduce scrolling through long planning documents
- give a stable source reference for what is in progress now
- define hard gates before Phase 2 begins

This is not a strategy document.
This is not a prompt.
This is not a full roadmap.

It is the current execution tree for:
- Phase 0 — Workspace bootstrap
- Phase 1 — Runtime skeleton for the live bot

---

## Usage Rules
- Mark items only when actually complete
- Do not mark a parent item complete if any child item is incomplete
- Do not start Phase 2 work until all Phase 1 exit gates are complete
- If a task is partially done, leave it unchecked and add a short status note under it
- If scope changes, update this file deliberately rather than keeping the change in chat only

---

# Status Key
- [ ] not started
- [~] in progress
- [x] complete
- [!] blocked

---

# Phase 0–1 WIP Tree

## 0. Source-of-truth scope
- [x] Confirm this WIP tree is the active execution checklist for current work window
- [x] Restrict current implementation scope to:
  - [x] Phase 0 — Workspace bootstrap
  - [x] Phase 1 — Runtime skeleton
- [x] Explicitly defer:
  - [x] Phase 2 RPC and WebSocket connectivity
  - [x] mempool ingestion
  - [x] strategy logic
  - [x] execution logic
  - [x] coordinator API
  - [x] dashboard work

---

## 1. Phase 0 — Workspace bootstrap

### 1.1 Root workspace files
- [x] `package.json`
- [x] `pnpm-workspace.yaml`
- [x] `tsconfig.base.json`
- [x] `turbo.json`
- [x] `.editorconfig`
- [x] `.gitignore`
- [x] `.env.example`
- [x] `README.md`

### 1.2 Bot app scaffold
- [x] `apps/bot-ts/package.json`
- [x] `apps/bot-ts/tsconfig.json`
- [x] `apps/bot-ts/src/main.ts`

### 1.3 Python simulation scaffold
- [x] `services/sim_py/pyproject.toml`
- [x] `services/sim_py/src/main.py`

### 1.4 Shared package scaffold
- [x] `packages/config/package.json`
- [x] `packages/shared-ts/package.json`
- [x] `packages/schemas/` initialized

### 1.5 Workspace integrity checks
- [x] `pnpm install` succeeds
- [x] `pnpm --filter @mev/bot-ts dev` starts without crash
- [x] `python services/sim_py/src/main.py` starts without crash
- [x] no broken imports
- [x] no naming inconsistencies

### 1.6 Phase 0 exit gate
- [x] Repo boots cleanly
- [x] TypeScript app starts
- [x] Python service starts
- [x] scaffold matches intended monorepo structure
- [x] safe to begin Phase 1

---

## 2. Phase 1 — Runtime skeleton for the live bot

### 2.1 Config module structure
#### `apps/bot-ts/src/config/`
- [x] `env.ts`
- [x] `constants.ts`
- [x] `network.ts`
- [x] `runtime-mode.ts`
- [x] `trigger-policy.ts`

### 2.2 Logging module structure
#### `apps/bot-ts/src/infra/logging/`
- [x] `logger.ts`

### 2.3 Runtime entrypoint
- [x] `apps/bot-ts/src/main.ts` updated from scaffold to runtime bootstrap entrypoint

### 2.4 Env loading and validation
- [x] environment variables load correctly
- [x] required env variables are validated at boot
- [x] missing env fails fast
- [x] failure output is readable
- [x] startup behavior is deterministic

### 2.5 Runtime mode foundation
- [x] runtime mode type is defined
- [x] supported modes are defined exactly:
  - [x] `OBSERVE_ONLY`
  - [x] `PAPER_TRADE`
  - [x] `LIVE_TRADE`
  - [x] `SAFE_MODE`
- [x] invalid runtime mode fails validation
- [x] resolved runtime mode is logged at startup

### 2.6 Network resolution
- [x] active network config resolves correctly
- [x] Ethereum mainnet is declared clearly for V1
- [x] resolved network is logged at startup
- [x] no live RPC calls are made yet

### 2.7 Logging bootstrap
- [x] logger initializes during startup
- [x] logger emits boot event
- [x] logger emits fatal startup failure clearly
- [x] logger supports clean shutdown logging

### 2.8 Process lifecycle behavior
- [x] clean startup path exists
- [x] clean shutdown path exists
- [x] `SIGINT` handled cleanly
- [ ] `SIGTERM` handled cleanly
- [x] non-zero exit on config failure
- [x] clean exit on intentional shutdown

### 2.9 Phase 1 verification commands
- [x] `pnpm --filter @mev/bot-ts dev`
- [x] `pnpm --filter @mev/bot-ts typecheck`

### 2.10 Phase 1 verification results
- [x] missing env vars fail fast with readable message
- [x] valid env starts process successfully
- [x] runtime mode logs on boot
- [x] active network logs on boot
- [x] no external RPC access yet

### 2.11 Phase 1 exit gate
- [x] deterministic config loading
- [x] deterministic startup behavior
- [x] deterministic failure behavior
- [x] runtime mode is validated and logged
- [x] active network is validated and logged
- [x] no external RPC calls yet
- [~] safe to begin Phase 2

---

## 3. Hard stop before Phase 2
- [x] Confirm Phase 0 exit gate is fully complete
- [ ] Confirm Phase 1 exit gate is fully complete
- [x] Confirm no Phase 2 files were started prematurely
- [x] Confirm no hidden scope expansion entered Phase 0–1 branch
- [x] Confirm current branch/state is stable enough for review

---

## 4. Review checklist before moving forward
- [x] file naming conventions respected
- [x] current structure matches monorepo plan
- [x] runtime modes match runtime policy
- [x] current implementation still reflects off-chain-first V1 boundary
- [x] no contract work was pulled into active V1 implementation
- [x] current code is reviewable without chat context

---

## 5. Current status notes
SIGTERM shutdown path is implemented but not empirically verified during Phase 1. Verification deferred to early Phase 2 when real long-running resources exist. Safe to begin Phase 2 with pending SIGTERM verification under real long-running conditions.

### Phase 0
- Status:
- Blocking issue:
- Next action:

### Phase 1
- Status:
- Blocking issue:
- Next action:

---

## 6. Definition of done for this file
This WIP tree is serving its job if:
- current work can be resumed from the repo without chat history
- completion state is visible at a glance
- the next concrete task is obvious
- Phase 2 cannot be started by accident
