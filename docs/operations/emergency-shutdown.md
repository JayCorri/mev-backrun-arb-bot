# MEV Backrun Arbitrage — Emergency Shutdown Procedure

## Purpose

Define the operational procedure for disabling execution safely during incident conditions.

This procedure applies to V1 runtime operations.

---

## Objective

When a serious fault or abnormal condition is detected, the system must:

- stop sending live execution immediately
- preserve capital
- preserve logs and evidence
- maintain enough observability to diagnose the issue

---

## Emergency Conditions

Trigger emergency shutdown if any of the following occur:

- abnormal revert spike
- uncontrolled gas burn
- execution against wrong route or asset
- repeated malformed transaction planning
- RPC instability severe enough to corrupt decision quality
- signing or nonce behavior becomes unreliable
- runtime mode is inconsistent with operator intent
- suspected secret compromise
- unexplained capital movement
- repeated mismatch between simulated and realized behavior beyond threshold

---

## Runtime Response

Emergency shutdown means:

### Immediate
- stop real submissions
- force `SAFE_MODE`
- disable any path capable of sending live value

### Continue if safe
- logging
- metrics
- detection
- simulation
- artifact persistence

The goal is to stop capital exposure without blinding the system.

---

## Manual Shutdown Procedure

### Step 1 — Confirm incident
Verify the triggering condition from:

- logs
- metrics
- recent submissions
- runtime mode state

### Step 2 — Enter SAFE_MODE
Force the system into:

- no live execution
- no live bundle submission
- no live transaction send

### Step 3 — Freeze operator actions
Do not modify multiple unrelated variables during the initial response.

Avoid mixing:
- threshold edits
- RPC changes
- pair config changes
- secret rotation
- code changes

during the first containment step.

### Step 4 — Preserve evidence
Capture and retain:

- recent candidate logs
- route decisions
- execution payloads
- simulation inputs/outputs
- gas context
- RPC health state
- relevant timestamps

### Step 5 — Classify the incident
Classify as one of:

- execution fault
- simulation fault
- RPC/infrastructure fault
- config fault
- security fault
- unknown

### Step 6 — Prevent premature re-enable
Do not return to `LIVE_TRADE` until the incident is explained and corrected.

---

## Automatic SAFE_MODE Triggers

At minimum, V1 should auto-disable execution when:

- `revert_rate_1h > threshold`
- `daily_net_pnl < limit`
- RPC instability exceeds acceptable threshold
- simulation confidence falls below required level for live execution

These automatic triggers should prefer false pauses over uncontrolled loss.

---

## Operator Checklist

Before resuming from emergency shutdown, confirm:

- root cause identified
- fix applied
- paper-trade or observe-only verification completed
- metrics returned to expected range
- no unresolved secret or signing concerns
- current config reviewed
- runtime mode explicitly confirmed

---

## Recovery Path

Recovery should proceed in this order:

1. `SAFE_MODE`
2. `OBSERVE_ONLY`
3. `PAPER_TRADE`
4. `LIVE_TRADE` with conservative limits

Do not jump directly from emergency shutdown back to unrestricted live execution.

---

## Logging Requirements

Emergency shutdown must log:

- timestamp
- trigger condition
- current runtime mode
- operator action taken
- recent submission count
- recent revert count
- reason for shutdown
- recovery authorization note

---

## Post-Incident Review

Every emergency event must produce a short written postmortem containing:

- what happened
- how it was detected
- what was disabled
- whether capital was lost
- root cause
- corrective action
- whether thresholds or tooling need revision

---

## Design Principle

Emergency shutdown is not failure.
Failure is continuing to trade when confidence in the system has broken down.

The system should bias toward preserving capital first.