# MEV Backrun Arbitrage — V1 System Specification

## Executor vs Searcher Boundary

### On-chain (Executor)
- custody of funds
- swap execution
- token approvals
- route validation
- emergency controls
- minimal state exposure

### Off-chain (Searcher / Coordinator)
- mempool monitoring
- transaction decoding
- simulation (DEX A + DEX B)
- route selection
- profitability (gas-aware)
- bundle construction
- submission logic

### Prohibited On-chain
- profitability calculation
- route selection
- analytics/history storage
- mempool logic

---

## Services

### Listener Service
- subscribes to mempool (WebSocket)
- filters relevant swaps
- emits candidates

### Strategy Service
- decodes transactions
- simulates post-state (DEX A)
- simulates arbitrage (DEX B)
- computes net PnL
- outputs decision

### Execution Service
- builds arbitrage transaction
- enforces constraints
- constructs bundle
- submits to relay

### Metrics/API Service (Coordinator)
- exposes system metrics
- exposes scorecard summaries
- exposes opportunity data
- provides runtime control endpoints
- provides config and treasury read endpoints
- exposes OpenAPI/Swagger interface

---

## State Machine

DETECTED  
- FILTERED  
- DECODED  
- SIMULATED_DEX_A  
- SIMULATED_DEX_B  
- QUALIFIED  
- PLANNED  
- SUBMITTED  
- INCLUDED | DROPPED | EXPIRED  
- PROFIT | REVERT | NO_FILL  

---

## Execution Model

Atomic execution:

1. Execute the selected buy leg on the chosen venue
2. Execute the selected sell leg on the chosen venue
3. Validate constraints

If any step fails, revert entire transaction

---

## Execution Constraints

- route must start in WETH
- route must end in WETH
- all swaps must be atomic
- minOut must be enforced
- any failure must revert

---

## Data Contracts (Conceptual)

### Opportunity
- txHash
- decoded swap data
- estimated post-state

### Trade Plan
- steps[]
  - dex
  - tokenIn
  - tokenOut
  - amountIn
  - minOut
- expected_net_profit
- route_closure (must return to WETH)

### Execution Request
- steps[]
- expected_net_profit
- slippage bounds
- deadline

### Execution Result
- included
- reverted
- profit
- gas used