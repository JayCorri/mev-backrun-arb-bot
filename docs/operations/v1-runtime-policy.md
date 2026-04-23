# MEV Backrun Arbitrage — V1 Runtime Policy

## Runtime Modes

### OBSERVE_ONLY
- detection and logging only

### PAPER_TRADE
- full simulation
- no execution

### LIVE_TRADE
- real bundle submission

### SAFE_MODE
- execution disabled automatically

---

## Risk Policy

### Core Constraints

- max gas per attempt
- max daily gas spend
- minimum net profit threshold
- max revert rate
- max submissions per hour

### Safety Rules

- revert_rate_1h > threshold, SAFE_MODE
- daily_net_pnl < limit, PAUSE
- RPC instability, OBSERVE_ONLY

---

## Metrics

### Profitability

- expected_net_profit
- realized_net_profit
- gross_profit
- gas_spent
- dex_fee_cost

### Pipeline

- candidates_detected
- candidates_qualified
- submissions
- inclusion_rate

### Failures

- reverts
- revert_rate

### Advanced

- slippage_error
- simulation_error_bps
- expected_vs_realized_output
- latency_detect_to_submit
- opportunity_expiry_rate

---

## Deployment

- GCP Compute Engine VM
- region: us-east1

Processes:

- listener
- strategy
- execution
- metrics API

---

## RPC Configuration

- RPC_PRIMARY
- RPC_SECONDARY
- RPC_WS
- FLASHBOTS_RELAY

---

## Secret Management

- Google Secret Manager

Rules:

- never commit secrets
- never log secrets
- inject at runtime

---

## Capital Plan

- $500–$2,000 initial

Allocation:

- gas reserve
- trade capital
- failure buffer

---

## Build Plan

1. ingestion
2. simulation
3. decision
4. execution
5. observability

---

## Success Criteria

- revert_rate < 5%
- stable execution pipeline
- approaching break-even PnL

## Trigger Venue Expansion Metrics

Track:

- trigger_candidates_by_venue
- qualified_opportunities_by_trigger_venue
- missed_opportunities_due_to_unmonitored_trigger
- expected_pnl_missed_due_to_unmonitored_trigger
- detect_to_submit_latency_ms
- simulation_queue_depth
- false_positive_rate_by_trigger_source

## Operator Interface (V1)

### Coordinator API
Provides:
- system health
- metrics and scorecard
- opportunity inspection
- runtime mode control
- config visibility
- treasury visibility

### Dashboard
Provides:
- read-only visualization of system state
- scorecard and opportunity views
- safe runtime controls

### Restrictions
- no treasury withdrawal via UI
- no deposit via UI
- no secret or key management via UI
- no arbitrary config mutation

All capital movement must be performed externally.