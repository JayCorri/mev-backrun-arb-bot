# MEV Backrun Arbitrage — Comprehensive Monorepo Repository Structure
# Status model:
# - Active in V1: built now
# - Included as reserve: intentional future boundary, not active in initial V1
# Naming:
# - repo root: mev-backrun-arb-bot
# - TypeScript files: kebab-case
# - Python files: snake_case
# - Solidity files: PascalCase
# - Markdown / JSON / YAML: kebab-case

mev-backrun-arb-bot/
├─ .github/
│  └─ workflows/
│     ├─ ci.yml
│     ├─ python.yml
│     ├─ release.yml
│     ├─ rust.yml                     # reserve; inactive until Rust is adopted
│     ├─ solidity.yml                 # reserve; inactive until Solidity is adopted
│     └─ typescript.yml
├─ apps/                             # runnable off-chain applications
│  ├─ bot-ts/                        # ACTIVE V1: live trading application
│  │  ├─ src/
│  │  │  ├─ config/
│  │  │  │  ├─ constants.ts
│  │  │  │  ├─ env.ts
│  │  │  │  ├─ network.ts
│  │  │  │  ├─ runtime-mode.ts
│  │  │  │  └─ trigger-policy.ts
│  │  │  ├─ execution/
│  │  │  │  ├─ build-bundle.ts
│  │  │  │  ├─ build-direct-router-calldata.ts
│  │  │  │  ├─ build-execution-request.ts
│  │  │  │  ├─ executor.ts
│  │  │  │  ├─ guards.ts
│  │  │  │  ├─ planner.ts
│  │  │  │  ├─ submit-bundle.ts
│  │  │  │  ├─ submit-transaction.ts
│  │  │  │  └─ tx-builder.ts
│  │  │  ├─ ingest/
│  │  │  │  ├─ blocks/
│  │  │  │  │  └─ block-stream.ts
│  │  │  │  ├─ logs/
│  │  │  │  │  └─ log-stream.ts
│  │  │  │  └─ mempool/
│  │  │  │     ├─ classify-swap.ts
│  │  │  │     ├─ filter-candidate.ts
│  │  │  │     ├─ listener.ts
│  │  │  │     ├─ normalize-pending-tx.ts
│  │  │  │     └─ trigger-thresholds.ts
│  │  │  ├─ infra/
│  │  │  │  ├─ flashbots/
│  │  │  │  │  ├─ bundle-builder.ts
│  │  │  │  │  ├─ relay-client.ts
│  │  │  │  │  └─ relay-simulator.ts
│  │  │  │  ├─ logging/
│  │  │  │  │  └─ logger.ts
│  │  │  │  ├─ rpc/
│  │  │  │  │  ├─ http-client.ts
│  │  │  │  │  ├─ provider-pool.ts
│  │  │  │  │  ├─ ws-client.ts
│  │  │  │  │  └─ ws-fallback.ts
│  │  │  │  ├─ secrets/
│  │  │  │  │  └─ secret-manager.ts
│  │  │  │  └─ wallet/
│  │  │  │     ├─ nonce-manager.ts
│  │  │  │     └─ signer.ts
│  │  │  ├─ risk/
│  │  │  │  ├─ check-daily-limits.ts
│  │  │  │  ├─ check-execution-allowed.ts
│  │  │  │  ├─ check-net-profit.ts
│  │  │  │  ├─ check-revert-rate.ts
│  │  │  │  ├─ check-route-closure.ts
│  │  │  │  ├─ check-simulation-confidence.ts
│  │  │  │  └─ check-slippage-bounds.ts
│  │  │  ├─ state/
│  │  │  │  ├─ block-state.ts
│  │  │  │  ├─ gas-state.ts
│  │  │  │  ├─ pool-state.ts
│  │  │  │  ├─ price-state.ts
│  │  │  │  └─ trigger-state.ts
│  │  │  ├─ strategy/
│  │  │  │  ├─ build-candidate.ts
│  │  │  │  ├─ evaluate-directions.ts
│  │  │  │  ├─ qualify-opportunity.ts
│  │  │  │  ├─ score-opportunity.ts
│  │  │  │  ├─ select-route.ts
│  │  │  │  ├─ simulate-trigger-post-state.ts
│  │  │  │  ├─ state-machine.ts
│  │  │  │  └─ trigger-venue-expansion.ts
│  │  │  ├─ telemetry/
│  │  │  │  ├─ health.ts
│  │  │  │  ├─ metrics.ts
│  │  │  │  ├─ pnl.ts
│  │  │  │  └─ tracing.ts
│  │  │  ├─ types/
│  │  │  │  ├─ domain.ts
│  │  │  │  ├─ events.ts
│  │  │  │  └─ results.ts
│  │  │  ├─ utils/
│  │  │  │  ├─ clocks.ts
│  │  │  │  ├─ ids.ts
│  │  │  │  └─ math.ts
│  │  │  └─ main.ts
│  │  ├─ package.json
│  │  ├─ tsconfig.json
│  │  └─ vitest.config.ts
│  ├─ coordinator-ts/               # ACTIVE V1: admin/control API (OpenAPI)
│  │  ├─ src/
│  │  │  ├─ api/
│  │  │  │  ├─ app.ts
│  │  │  │  ├─ routes-health.ts
│  │  │  │  ├─ routes-metrics.ts
│  │  │  │  └─ routes-opportunities.ts
│  │  │  ├─ jobs/
│  │  │  │  ├─ summarize-day.ts
│  │  │  │  └─ summarize-hour.ts
│  │  │  ├─ orchestration/
│  │  │  │  ├─ mode-switcher.ts
│  │  │  │  ├─ trigger-venue-review.ts
│  │  │  │  └─ venue-policy.ts
│  │  │  └─ main.ts
│  │  ├─ package.json
│  │  ├─ tsconfig.json
│  │  └─ vitest.config.ts
│  └─ dashboard-ts/                 # ACTIVE V1: operator dashboard (thin UI)
│     ├─ src/
│     │  ├─ pages/
│     │  │  ├─ health.tsx
│     │  │  ├─ metrics.tsx
│     │  │  └─ opportunities.tsx
│     │  ├─ app.tsx
│     │  └─ main.tsx
│     ├─ index.html
│     ├─ package.json
│     ├─ tsconfig.json
│     └─ vite.config.ts
├─ data/                            # runtime outputs; not source-of-truth
│  ├─ artifacts/
│  │  ├─ bundle-simulations/
│  │  ├─ replay-outputs/
│  │  └─ route-evaluations/
│  ├─ db/
│  │  ├─ dev.sqlite3
│  │  └─ README.md
│  └─ logs/
│     ├─ app.log
│     └─ README.md
├─ docs/
│  ├─ architecture/
│  │  ├─ executor-contract-boundary.md
│  │  ├─ offchain-searcher-boundary.md
│  │  └─ v1-system-spec.md
│  ├─ operations/
│  │  ├─ emergency-shutdown.md
│  │  ├─ treasury-withdrawal.md
│  │  └─ v1-runtime-policy.md
│  ├─ source-of-truth/
│  │  └─ v1-master-plan.md
│  └─ strategy/
│     └─ v1-trading-model.md
├─ infra/                           # local/dev/prod infrastructure assets
│  ├─ docker/
│  │  ├─ bot.Dockerfile
│  │  ├─ coordinator.Dockerfile
│  │  └─ sim.Dockerfile
│  ├─ grafana/
│  │  ├─ dashboards/
│  │  │  ├─ latency.json
│  │  │  ├─ profitability.json
│  │  │  ├─ simulation-drift.json
│  │  │  └─ trigger-venue.json
│  │  └─ provisioning.yaml
│  ├─ postgres/
│  │  └─ init.sql
│  ├─ prometheus/
│  │  └─ prometheus.yml
│  ├─ redis/
│  │  └─ redis.conf
│  └─ scripts/
│     ├─ bootstrap-local.ps1
│     ├─ bootstrap-local.sh
│     └─ start-observability.sh
├─ native/                          # future performance-critical native modules
│  └─ rust/                         # INCLUDED AS RESERVE; inactive in initial V1
│     ├─ crates/
│     │  ├─ mempool-parser/
│     │  │  ├─ src/
│     │  │  │  └─ lib.rs
│     │  │  └─ Cargo.toml
│     │  ├─ route-evaluator/
│     │  │  ├─ src/
│     │  │  │  └─ lib.rs
│     │  │  └─ Cargo.toml
│     │  └─ sim-kernel/
│     │     ├─ src/
│     │     │  └─ lib.rs
│     │     └─ Cargo.toml
│     ├─ Cargo.toml
│     └─ README.md
├─ packages/                        # shared/versioned packages
│  ├─ abi-ts/                       # generated ABI bindings for TS; reserve until Solidity is adopted
│  │  ├─ src/
│  │  │  ├─ ArbExecutor.ts
│  │  │  ├─ SushiSwapAdapter.ts
│  │  │  └─ UniswapV3Adapter.ts
│  │  ├─ package.json
│  │  └─ tsconfig.json
│  ├─ config/                       # ACTIVE V1
│  │  ├─ src/
│  │  │  ├─ chains/
│  │  │  │  └─ ethereum-mainnet.ts
│  │  │  ├─ dexes/
│  │  │  │  ├─ sushiswap.ts
│  │  │  │  └─ uniswap-v3.ts
│  │  │  ├─ pairs/
│  │  │  │  ├─ weth-dai.ts
│  │  │  │  └─ weth-usdc.ts
│  │  │  ├─ thresholds/
│  │  │  │  └─ default.ts
│  │  │  └─ trigger-policy/
│  │  │     └─ v1.ts
│  │  ├─ package.json
│  │  └─ tsconfig.json
│  ├─ contracts/                    # INCLUDED AS RESERVE; inactive in initial V1
│  │  ├─ script/
│  │  │  └─ Deploy.s.sol
│  │  ├─ src/
│  │  │  ├─ adapters/
│  │  │  │  ├─ SushiSwapAdapter.sol
│  │  │  │  └─ UniswapV3Adapter.sol
│  │  │  ├─ errors/
│  │  │  │  └─ Errors.sol
│  │  │  ├─ interfaces/
│  │  │  │  ├─ IERC20.sol
│  │  │  │  ├─ ISushiRouter.sol
│  │  │  │  ├─ IUniswapV2Router.sol
│  │  │  │  ├─ IUniswapV3Factory.sol
│  │  │  │  ├─ IUniswapV3Router.sol
│  │  │  │  └─ IWETH.sol
│  │  │  ├─ libraries/
│  │  │  │  ├─ AdminControls.sol
│  │  │  │  ├─ TokenSafety.sol
│  │  │  │  ├─ TreasuryBase.sol
│  │  │  │  └─ V3Path.sol
│  │  │  └─ ArbExecutor.sol
│  │  ├─ test/
│  │  │  ├─ AdminControls.t.sol
│  │  │  ├─ ArbExecutor.t.sol
│  │  │  ├─ TokenSafety.t.sol
│  │  │  ├─ TreasuryBase.t.sol
│  │  │  └─ V3PathValidation.t.sol
│  │  ├─ foundry.toml
│  │  └─ remappings.txt
│  ├─ schemas/                      # ACTIVE V1
│  │  ├─ execution/
│  │  │  ├─ execution-request.schema.json
│  │  │  └─ execution-result.schema.json
│  │  ├─ market/
│  │  │  ├─ pool-state.schema.json
│  │  │  └─ trigger-event.schema.json
│  │  ├─ opportunity/
│  │  │  └─ opportunity.schema.json
│  │  ├─ simulation/
│  │  │  ├─ simulation-request.schema.json
│  │  │  └─ simulation-result.schema.json
│  │  └─ trade/
│  │     └─ trade-plan.schema.json
│  └─ shared-ts/                    # ACTIVE V1
│     ├─ src/
│     │  ├─ codecs/
│     │  │  ├─ execution-request.ts
│     │  │  └─ opportunity.ts
│     │  ├─ domain/
│     │  │  ├─ direction.ts
│     │  │  ├─ pair.ts
│     │  │  ├─ route.ts
│     │  │  └─ runtime-mode.ts
│     │  ├─ errors/
│     │  │  ├─ config-error.ts
│     │  │  ├─ execution-error.ts
│     │  │  └─ strategy-error.ts
│     │  ├─ math/
│     │  │  ├─ bps.ts
│     │  │  ├─ pnl.ts
│     │  │  └─ slippage.ts
│     │  └─ utils/
│     │     ├─ assert.ts
│     │     ├─ clocks.ts
│     │     └─ ids.ts
│     ├─ package.json
│     └─ tsconfig.json
├─ py/                              # shared Python support code; ACTIVE V1
│  ├─ clients/
│  │  ├─ db/
│  │  │  ├─ sqlite_client.py
│  │  │  └─ views.py
│  │  ├─ rpc/
│  │  │  ├─ http_client.py
│  │  │  └─ ws_client.py
│  │  └─ storage/
│  │     ├─ json_store.py
│  │     └─ parquet_store.py
│  ├─ codecs/
│  │  ├─ execution_request.py
│  │  ├─ opportunity.py
│  │  └─ trade_plan.py
│  └─ common/
│     ├─ logging/
│     │  └─ logger.py
│     ├─ math/
│     │  ├─ pnl.py
│     │  └─ slippage.py
│     ├─ models/
│     │  ├─ events.py
│     │  ├─ opportunity.py
│     │  └─ simulation.py
│     └─ utils/
│        ├─ ids.py
│        └─ time.py
├─ scripts/
│  ├─ bootstrap-foundry.ps1         # reserve until Solidity is adopted
│  ├─ bootstrap-foundry.sh          # reserve until Solidity is adopted
│  ├─ build-abi-ts.ps1              # reserve until Solidity is adopted
│  ├─ build-abi-ts.sh               # reserve until Solidity is adopted
│  ├─ dev-bot.ps1
│  ├─ dev-bot.sh
│  ├─ dev-sim.ps1
│  ├─ dev-sim.sh
│  ├─ paper-trade.ps1
│  ├─ paper-trade.sh
│  ├─ smoke-test.ps1
│  └─ smoke-test.sh
├─ services/                        # runnable support services
│  ├─ analytics_py/                 # reserve for early post-V1 analytics
│  │  ├─ src/
│  │  │  ├─ attribution/
│  │  │  │  ├─ latency.py
│  │  │  │  ├─ missed_opportunities.py
│  │  │  │  └─ pnl.py
│  │  │  ├─ exports/
│  │  │  │  ├─ csv_export.py
│  │  │  │  └─ json_export.py
│  │  │  ├─ pipelines/
│  │  │  │  ├─ build_daily_report.py
│  │  │  │  └─ build_pair_report.py
│  │  │  └─ main.py
│  │  ├─ pyproject.toml
│  │  └─ pytest.ini
│  ├─ research_py/                  # reserve for experiments / model iteration
│  │  ├─ notebooks/
│  │  │  ├─ profitability_sensitivity.ipynb
│  │  │  └─ trigger_venue_expansion.ipynb
│  │  ├─ src/
│  │  │  ├─ experiments/
│  │  │  │  ├─ latency_budget.py
│  │  │  │  ├─ slippage_buffer.py
│  │  │  │  └─ trigger_thresholds.py
│  │  │  ├─ feature_gen/
│  │  │  │  ├─ candidate_features.py
│  │  │  │  └─ opportunity_features.py
│  │  │  ├─ models/
│  │  │  │  ├─ expected_value.py
│  │  │  │  └─ inclusion_probability.py
│  │  │  └─ main.py
│  │  ├─ pyproject.toml
│  │  └─ pytest.ini
│  └─ sim_py/                       # ACTIVE V1
│     ├─ src/
│     │  ├─ classification/
│     │  │  ├─ classify_false_positive.py
│     │  │  ├─ classify_no_fill.py
│     │  │  └─ classify_revert.py
│     │  ├─ mev/
│     │  │  ├─ cross_dex_route.py
│     │  │  ├─ direction_eval.py
│     │  │  └─ trigger_impact.py
│     │  ├─ replay/
│     │  │  ├─ replay_block.py
│     │  │  ├─ replay_candidate.py
│     │  │  └─ replay_transaction.py
│     │  ├─ reports/
│     │  │  ├─ replay_summary.py
│     │  │  └─ simulation_drift.py
│     │  ├─ scenarios/
│     │  │  ├─ simulate_pair.py
│     │  │  ├─ simulate_route.py
│     │  │  └─ sweep_parameters.py
│     │  └─ main.py
│     ├─ pyproject.toml
│     └─ pytest.ini
├─ sql/
│  ├─ analytics/
│  │  ├─ pair-performance.sql
│  │  ├─ trigger-venue-expansion.sql
│  │  └─ unfilled-opportunities.sql
│  ├─ migrations/
│  │  ├─ 001-init.sql
│  │  ├─ 002-candidates.sql
│  │  ├─ 003-opportunities.sql
│  │  └─ 004-executions.sql
│  └─ views/
│     ├─ candidate-summary.sql
│     ├─ execution-summary.sql
│     └─ opportunity-summary.sql
├─ tests/
│  ├─ e2e/
│  │  ├─ bot-pipeline.test.ts
│  │  └─ paper-trade-flow.test.ts
│  ├─ fixtures/
│  │  ├─ pending-swap-uni-v3.json
│  │  ├─ pool-state-sushi.json
│  │  └─ pool-state-uni-v3.json
│  ├─ integration/
│  │  ├─ bundle-submission.test.ts
│  │  ├─ route-selection.test.ts
│  │  └─ test_simulation_bridge.py
│  └─ unit/
│     ├─ pnl.test.ts
│     ├─ route-closure.test.ts
│     ├─ test_slippage.py
│     └─ trigger-filter.test.ts
├─ .editorconfig
├─ .env.example
├─ .gitignore
├─ Makefile
├─ README.md
├─ package.json
├─ pnpm-workspace.yaml
├─ pyproject.toml
├─ requirements.txt
├─ tsconfig.base.json
└─ turbo.json


# Component inventory

# Active in initial V1
- apps/bot-ts
- apps/coordinator-ts
- apps/dashboard-ts
- services/sim_py
- packages/config
- packages/schemas
- packages/shared-ts
- py/

# Included as future reserve / boundary
- services/analytics_py
- services/research_py
- packages/contracts
- packages/abi-ts
- native/rust

# Language allocation
- TypeScript: apps/, packages/config, packages/shared-ts, packages/abi-ts
- Python: services/, py/
- Solidity: packages/contracts
- Rust: native/rust
- JSON Schema: packages/schemas
- Markdown: docs/
- SQL: sql/

# Architectural rules
- one monorepo
- multiple runnable off-chain apps/services
- packages/ contains shared versioned packages
- py/ contains shared Python support code
- all route selection and profitability decisions remain off-chain
- all V1 routes start and end in WETH
- V1 may start with one trigger venue and evaluate both directions across the allowlisted venue set
- Solidity is included as a future execution boundary, not initial V1 execution
- Rust is included as a future optimization boundary, not initial V1 execution