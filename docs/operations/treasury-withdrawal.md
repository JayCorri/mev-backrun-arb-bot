# MEV Backrun Arbitrage — Treasury Withdrawal Policy

## Purpose

Define how treasury withdrawals should be handled in both initial V1 operation and future contract-based execution architecture.

---

## Current Status

Initial V1 does **not** include a custom Solidity executor contract.

That means treasury handling in initial V1 is primarily operational and off-chain.

This document exists to:

- define current V1 treasury discipline
- define future withdrawal expectations if a contract is later adopted

---

## Initial V1 Treasury Policy

### Capital location
In initial V1, execution capital is controlled off-chain and used directly against existing on-chain protocols.

### Core rule
Only actively required execution capital should remain exposed for live trading.

### Operational guidance
- use conservative capital allocation
- keep a defined gas reserve
- keep a defined trading reserve
- do not leave unnecessary idle capital exposed
- review balances regularly

---

## Withdrawal Triggers

A treasury reduction or withdrawal should be considered when:

- system is in `SAFE_MODE`
- live trading is paused for an extended period
- strategy is being reworked
- capital efficiency is poor
- operator needs to reduce exposure
- unexplained behavior requires capital preservation

---

## Initial V1 Withdrawal Procedure

### Step 1 — Stop live trading
Move to:

- `SAFE_MODE`, or
- `OBSERVE_ONLY`

### Step 2 — Confirm no pending live execution intent
Verify:
- no active send path remains armed
- no current live submission loop is running
- no manual live action is in progress

### Step 3 — Reconcile operational state
Review:
- current balances
- recent submissions
- recent results
- recent gas spend
- last known opportunity state

### Step 4 — Withdraw only after reconciliation
Move capital only after the system state is understood.

### Step 5 — Log the withdrawal event
Record:
- timestamp
- amount
- asset
- reason
- current runtime mode

---

## Future Contract-Based Withdrawal Policy

If a custom Solidity executor is adopted later, treasury withdrawal should become:

- explicit
- owner-controlled
- narrow
- non-reentrant
- unavailable while live execution is running
- available via emergency path during incident response

That future contract should support:

- normal withdrawal path when not running
- emergency withdrawal path when emergency mode is active
- clear ETH/WETH handling rules
- minimal treasury-out surface

---

## Asset Policy

For Ethereum mainnet, future contract-based treasury policy should treat:

- WETH as canonical base execution asset
- ETH as operational bridge asset only

Withdrawals should avoid creating unnecessary mixed-asset ambiguity.

---

## Logging Requirements

Treasury withdrawal records should include:

- timestamp
- asset
- amount
- destination
- reason
- runtime mode
- whether withdrawal was routine or emergency

---

## Prohibited Behavior

Do not:

- withdraw during active uncontrolled execution
- move capital without logging the reason
- mix operational debugging with treasury movement carelessly
- change multiple critical variables while withdrawing capital during an incident

---

## Post-Withdrawal Review

After a material withdrawal, confirm:

- runtime mode still matches intent
- exposed capital matches revised plan
- remaining gas reserve is sufficient for intended mode
- paper-trade or observe-only posture is correct if live trading is no longer funded

---

## UI / Dashboard Policy (V1)

Treasury withdrawal and deposit are not exposed through the dashboard or coordinator API.

All capital movement must be performed externally via:
- wallet software (e.g. MetaMask)
- CLI tools
- direct transaction signing

### Dashboard limitations
The dashboard is limited to:
- balance visibility
- treasury state inspection
- historical tracking

### Rationale
- reduces risk of accidental loss
- avoids exposing signing logic in UI
- keeps execution system focused on trading

---

## Design Principle

Treasury withdrawal is a capital-preservation control, not an improvisational operator action.

Capital should move only under explicit, observable, and disciplined conditions.