# MEV Backrun Arbitrage — V1 Master Plan

## Objective
Build a production-oriented MEV backrun arbitrage system that:

- Detects large swaps in the mempool
- Simulates deterministic post-swap price movement
- Identifies cross-DEX arbitrage opportunities
- Executes atomic arbitrage transactions via bundle submission
- Iteratively optimizes toward profitability

---

## Scope (V1)

### Chain
- Ethereum Mainnet

### DEXs
- Uniswap V3
- SushiSwap

### Pairs
- WETH / USDC  
- WETH / DAI

---

## Core Strategy

- Observe pending swaps on the configured primary trigger venue
- Simulate post-swap state
- Evaluate cross-DEX opportunities across the allowlisted venue set
- Evaluate both allowed route directions
- Execute the highest-quality qualifying route
- Return to WETH

---

## Execution Constraints

- All routes must:
  - start in WETH
  - end in WETH
  - be atomic across both DEXs
  - include minOut protection

- Profitability must be:

net_profit = output − input − gas − fees − slippage

---

## System Topology

Single-node deployment (GCP VM):

- Listener Service
- Strategy Service
- Execution Service
- RPC Layer (primary + fallback)
- Flashbots Client
- Metrics/API Service
- Local storage (SQLite)

---

## Execution Flow

mempool tx  
- filter  
- decode  
- simulate post-state (DEX A)  
- simulate arbitrage across allowlisted venues  
- evaluate both route directions    
- compute net PnL  
- decision  
- build bundle  
- submit  
- log result  

---

## Development Phases

1. Ingestion
2. Simulation
3. Decision
4. Execution
5. Observability

---

## Success Criteria

### Required
- correct detection
- correct simulation
- correct execution ordering
- stable logging

### Target
- revert_rate < 5%
- approaching break-even PnL

---

## Principles

- fewer high-quality trades over more low-quality trades
- optimize for decision-correct simulation within latency budget
- avoid losses before chasing scale
- measure everything