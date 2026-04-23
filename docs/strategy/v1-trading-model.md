# MEV Backrun Arbitrage — V1 Trading Model

## Trade Model

- Trigger: large Uniswap V3 swap
- Trade size:
  - 1–5% of trigger swap
- Expected frequency:
  - 0–5 trades/day (initial)

---

## Execution Economics

Each trade must explicitly model:

- gross_edge
- dex_fee_cost
- expected_gas_cost
- expected_slippage_cost
- expected_price_impact
- expected_simulation_error

Derived:

expected_net_profit =
  gross_edge
  - dex_fee_cost
  - expected_gas_cost
  - expected_slippage_cost
  - expected_price_impact

Execution condition:

expected_net_profit ≥ threshold

---

## Expected Value Model

expected_value =
  (expected_net_profit × inclusion_probability)
  - (failure_cost × revert_probability)

---

## Slippage Model

slippage_error = actual_output − expected_output

Slippage must be modeled explicitly.

It affects:
- realized output
- minOut thresholds
- qualification decisions
- trade sizing

---

## Simulation Error

simulation_error =
  difference between simulated and realized output

Used to:
- adjust thresholds
- tune slippage buffers
- detect model drift

---

## Missed Opportunity Tracking

Track:

- would_submit
- expected_profit
- actual_profit
- actual_post_state

Derived:
- missed_opportunities

---

## Adaptive Parameter System

Adjustable:

- min_profit_threshold
- swap_size
- gas_multiplier
- submission_rate
- slippage tolerance
- pair activation

Constraints:

- min/max bounds
- step size
- cooldown
- rollback rules

---

## Strategy Constraints

- all routes must start and end in WETH
- only Uniswap V3 and SushiSwap in V1
- no multi-hop unless proven necessary
- no strategy logic on-chain

## Trigger Venue Expansion Criteria

V1 uses a primary trigger venue and a broader evaluation venue set.

A second trigger venue is added only if post-run analysis shows:

- missed opportunities are materially attributable to the missing trigger source
- those missed opportunities would have been executable within latency budget
- expected incremental net value exceeds the added latency and noise cost

Required evidence:

- missed_trigger_opportunities_count
- missed_trigger_expected_net_profit
- candidate_volume_delta
- p95_detect_to_submit_latency impact
- qualification noise increase