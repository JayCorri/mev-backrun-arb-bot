# MEV Backrun Arbitrage — Executor Contract Boundary

## Purpose

Define what a future on-chain executor contract is allowed to do, what it must not do, and how it relates to the off-chain system.

This document exists to prevent scope creep if a Solidity execution layer is adopted later.

---

## Current Status

A custom executor contract is **not included in initial V1 execution**.

Initial V1 executes directly against existing on-chain protocols from the off-chain bot.

This document exists as a boundary for future adoption, not as an instruction to implement the contract now.

---

## Role of the Executor Contract

If adopted later, the executor contract is an **execution primitive**, not a searcher or strategy engine.

Its role is limited to:

- custody of execution capital
- guarded swap execution
- token approval handling
- route structure enforcement
- minimum output enforcement
- emergency stop controls
- treasury withdrawal controls
- minimal read-only operational visibility

---

## Allowed Responsibilities

A future executor contract may:

- hold WETH and supported execution assets
- wrap and unwrap ETH/WETH when operationally required
- execute precomputed routes supplied by the off-chain system
- validate that routes begin and end with the expected base asset
- enforce `minOut` constraints
- restrict execution access to approved operator flow
- expose minimal config and status getters
- pause or disable execution during incidents

---

## Prohibited Responsibilities

A future executor contract must not:

- monitor the mempool
- discover opportunities
- choose routes
- rank routes
- compute profitability
- estimate expected value
- store analytics or history
- make adaptive parameter decisions
- perform strategy logic
- hold unnecessary governance complexity

---

## Off-Chain vs On-Chain Split

### Off-chain system
Responsible for:

- trigger detection
- decoding
- state gathering
- simulation
- bidirectional route evaluation
- slippage and gas-aware qualification
- route selection
- bundle construction
- transaction strategy
- replay and postmortem analysis

### On-chain executor
Responsible for:

- enforcing execution constraints
- executing the provided route
- protecting treasury movement
- exposing minimal operational controls

---

## Route Rules

If an executor contract is adopted later, all V1 routes must:

- start in WETH
- end in WETH
- be fully atomic
- respect minimum output constraints
- operate only on allowlisted venues and assets

The executor contract should validate route shape and reject invalid boundaries.

---

## Asset Policy

For Ethereum mainnet:

- WETH is the canonical execution base asset
- ETH is operational only
- mixed treasury accounting should be avoided
- unsupported assets must not be accepted implicitly

---

## Access Control Policy

If a contract is adopted later, it should use:

- minimal ownership model
- explicit pause control
- explicit emergency mode
- narrow treasury withdrawal paths
- no decorative role systems

Access control should remain small, explicit, and auditable.

---

## Dependency Policy

If a contract is adopted later, it must minimize mutable dependencies.

Preferred approach:

- allowlisted router/factory addresses
- minimal external address configurability
- explicit venue support only

The contract must not allow arbitrary external routing dependencies without strict validation.

---

## Observability Policy

If a contract is adopted later, it should expose only high-signal events and getters.

Good examples:

- ownership change
- pause/resume
- emergency activation
- deposit/withdrawal
- execution success/failure
- current config/status views

Avoid decorative events and synthetic analytics.

---

## Design Principle

The executor contract is an **execution enforcement layer**.

It is not:

- the bot
- the strategy
- the simulator
- the analytics engine

If future implementation begins to push intelligence on-chain, that is a design violation.

---

## Adoption Trigger

A custom executor contract should only be introduced if direct-router execution becomes a limiting factor for:

- execution structure
- treasury discipline
- safety enforcement
- multi-step route composition
- operational clarity

Until then, this document serves as a guardrail only.