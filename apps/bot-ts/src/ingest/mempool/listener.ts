/*
 * File: /apps/bot-ts/src/ingest/mempool/listener.ts
 * Purpose:
 * - Own the Phase 2 pending-transaction subscription lifecycle.
 * - Subscribe to raw pending transaction hashes from the active WebSocket provider.
 * - Rebind cleanly if the active WebSocket provider changes due to reconnect/fallback.
 * - Stop cleanly without decode, classification, normalization, or strategy logic.
 */

import type { WsFallbackState } from "../../infra/rpc/ws-fallback.js";

export interface ListenerLogger {
	debug(message: string, context?: Record<string, unknown>): void;
	info(message: string, context?: Record<string, unknown>): void;
	warn(message: string, context?: Record<string, unknown>): void;
	error(message: string, context?: Record<string, unknown>): void;
}

export interface PendingTxListener {
	start(): Promise<void>;
	stop(): Promise<void>;
	rebind(): Promise<void>;
	isRunning(): boolean;
}

export interface CreatePendingTxListenerParams {
	wsState: WsFallbackState;
	logger: ListenerLogger;
	onPendingTxHash?: (txHash: string) => void;
}

export function createPendingTxListener(
	params: CreatePendingTxListenerParams,
): PendingTxListener {
	const { wsState, logger, onPendingTxHash } = params;

	let running = false;
	let boundRpcLabel: string | null = null;

	const handlePendingTx = (txHash: string): void => {
		logger.debug("pending tx hash received", {
			txHash,
			rpc: wsState.active.label,
			usingFallback: wsState.usingFallback,
		});

		if (onPendingTxHash !== undefined) {
			onPendingTxHash(txHash);
		}
	};

	function bindToActiveProvider(): void {
		wsState.active.provider.on("pending", handlePendingTx);
		boundRpcLabel = wsState.active.label;
	}

	function unbindFromActiveProvider(): void {
		wsState.active.provider.off("pending", handlePendingTx);
		boundRpcLabel = null;
	}

	return {
		async start(): Promise<void> {
			if (running) {
				return;
			}

			bindToActiveProvider();
			running = true;

			logger.info("pending tx listener started", {
				rpc: wsState.active.label,
				usingFallback: wsState.usingFallback,
			});
		},

		async stop(): Promise<void> {
			if (!running) {
				return;
			}

			unbindFromActiveProvider();
			running = false;

			logger.info("pending tx listener stopped", {
				rpc: wsState.active.label,
				usingFallback: wsState.usingFallback,
			});
		},

		async rebind(): Promise<void> {
			if (!running) {
				return;
			}

			if (boundRpcLabel === wsState.active.label) {
				return;
			}

			logger.warn("pending tx listener rebinding", {
				fromRpc: boundRpcLabel,
				toRpc: wsState.active.label,
				usingFallback: wsState.usingFallback,
				lastFailureReason: wsState.lastFailureReason,
			});

			if (boundRpcLabel !== null) {
				unbindFromActiveProvider();
			}

			bindToActiveProvider();

			logger.info("pending tx listener rebound", {
				rpc: wsState.active.label,
				usingFallback: wsState.usingFallback,
			});
		},

		isRunning(): boolean {
			return running;
		},
	};
}
