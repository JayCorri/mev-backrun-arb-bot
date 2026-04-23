# MEV Backrun Arbitrage — Off-Chain Searcher Boundary

## Purpose

Define the responsibilities of the off-chain system and prevent accidental leakage of strategy, analytics, or control logic into the wrong layer.

This document applies to active V1 implementation.

---

## Role of the Off-Chain Searcher

The off-chain system is the intelligence and control layer of the MEV system.

It is responsible for:

- observing trigger events
- decoding and normalizing transactions
- gathering market state
- simulating post-trigger conditions
- evaluating both allowed route directions
- computing gas-aware and slippage-aware net profitability
- selecting routes
- deciding whether to trade
- constructing and submitting transactions or bundles
- recording results and postmortems

---

## Active V1 Components

The off-chain system in V1 includes:

- `apps/bot-ts`
- `services/sim_py`
- shared interfaces and support packages used by those components

This means the off-chain system is the actual implementation focus for initial V1.

---

## Core Responsibilities

### 1. Trigger Detection
The off-chain system must:

- subscribe to the configured trigger venue
- identify relevant pending swaps
- reject irrelevant candidates quickly
- emit normalized candidate objects

### 2. Market-State Access
The off-chain system must:

- fetch current pool state for supported pairs
- maintain sufficient block and gas context
- support both configured venues for evaluation

### 3. Simulation
The off-chain system must:

- simulate post-trigger state
- simulate both allowed route directions
- estimate slippage and simulation error
- support replay and postmortem analysis

### 4. Qualification
The off-chain system must:

- compute expected net profit
- include gas, DEX fees, and slippage effects
- reject routes that do not close back to WETH
- reject low-confidence or low-quality opportunities

### 5. Execution
The off-chain system must:

- build the execution plan
- encode direct-router transaction paths
- construct bundle or transaction payloads
- submit in the current runtime mode
- log all outcomes

---

## Prohibited Responsibilities

The off-chain system must not:

- assume fixed profitable direction without evaluation
- ignore gas or slippage in qualification
- skip observability on decision paths
- rely on intuition instead of measured replay and metrics
- delegate strategy logic to a future contract layer

---

## Runtime Mode Responsibilities

The off-chain system must support:

### OBSERVE_ONLY
- detection
- normalization
- simulation
- logging
- no execution

### PAPER_TRADE
- full decision pipeline
- transaction planning
- no real value transfer

### LIVE_TRADE
- real submission
- strict limits
- high observability

### SAFE_MODE
- execution disabled
- detection and simulation continue where possible

---

## Decision Standard

The off-chain system is responsible for timely decision quality.

This means it must optimize for:

- decision-correct simulation
- latency within opportunity window
- conservative rejection of poor opportunities
- measurable behavior at every stage

The objective is not theoretical elegance.
The objective is profitable, observable execution decisions.

---

## Trigger Venue Policy

Initial V1 may start with one trigger venue and evaluate both directions across the allowlisted venue set.

The off-chain system must also gather the data needed to decide whether additional trigger venues are justified later.

That includes:

- missed opportunities attributable to missing trigger sources
- candidate-volume increase
- latency impact
- qualification-noise impact

---

## Boundary with Simulation Service

### `apps/bot-ts`
Owns:
- live ingestion
- live orchestration
- live qualification
- live submission

### `services/sim_py`
Owns:
- deterministic route simulation
- replay
- classification of misses and errors
- simulation drift analysis

These components must communicate through stable schemas.

---

## Boundary with Future Executor Contract

If a Solidity executor is adopted later:

- the off-chain system still owns all intelligence
- the contract only enforces execution constraints

The off-chain boundary does not shrink just because an executor exists.

---

## Required Outputs

Every major decision path must produce observable outputs such as:

- candidate detected
- candidate rejected and why
- route simulated
- route selected
- route rejected and why
- transaction planned
- transaction submitted
- result classified

If a decision cannot be explained from logs and artifacts later, the off-chain system is under-instrumented.

---

## Design Principle

The off-chain searcher is the real bot.

It must remain:

- measurable
- modular
- conservative in qualification
- fast enough to capture opportunity
- accurate enough to avoid false opportunity execution