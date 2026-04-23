/*
 * File: /apps/bot-ts/src/infra/rpc/ws-fallback.ts
 * Purpose:
 * - Own active WebSocket provider lifecycle for Phase 2.
 * - Provide deterministic reconnect and fallback behavior across primary and secondary WS endpoints.
 * - Expose explicit state transitions without adding transaction decode, normalization, or strategy logic.
 */

import type { Env } from "../../config/env.js";
import type { NetworkConfig } from "../../config/network.js";
import {
	createWsRpcClient,
	destroyWsRpcClient,
	type WsRpcClient,
} from "./ws-client.js";

export interface WsFallbackLogger {
	info(message: string, context?: Record<string, unknown>): void;
	warn(message: string, context?: Record<string, unknown>): void;
	error(message: string, context?: Record<string, unknown>): void;
}

export interface WsFallbackState {
	active: WsRpcClient;
	secondaryUrl: string | null;
    usingFallback: boolean;
	isShuttingDown: boolean;
	reconnectDelayMs: number;
	reconnectTimer: NodeJS.Timeout | null;
	lastFailureReason: string | null;
	switchToFallback(reason: string): Promise<boolean>;
	scheduleReconnect(reason: string): void;
	clearReconnectTimer(): void;
	destroy(): Promise<void>;
}

export interface CreateWsFallbackStateParams {
	env: Env;
	network: NetworkConfig;
	logger: WsFallbackLogger;
	reconnectDelayMs?: number;
}

export async function createWsFallbackState(
	params: CreateWsFallbackStateParams,
): Promise<WsFallbackState> {
	const { env, network, logger, reconnectDelayMs = 2_000 } = params;

	const primary = createWsRpcClient(env.rpcWsPrimary, network);

	const state: WsFallbackState = {
		active: primary,
		secondaryUrl: env.rpcWsSecondary,
        usingFallback: false,
		isShuttingDown: false,
		reconnectDelayMs,
		reconnectTimer: null,
		lastFailureReason: null,

		async switchToFallback(reason: string): Promise<boolean> {
			if (state.isShuttingDown) {
				return false;
			}

			if (state.secondaryUrl === null) {
				logger.warn("ws fallback unavailable", {
					reason,
					activeRpc: state.active.label,
				});

				state.lastFailureReason = reason;

				return false;
			}

			if (state.usingFallback) {
				return true;
			}

			const nextClient = createWsRpcClient(state.secondaryUrl, network);

			logger.warn("ws fallback activated", {
				reason,
				fromRpc: state.active.label,
				toRpc: nextClient.label,
			});

			try {
				await destroyWsRpcClient(state.active);
			} catch (error) {
				const message =
					error instanceof Error ? error.message : "Unknown WS destroy failure";

				logger.warn("ws primary destroy failed during fallback", {
					reason,
					error: message,
					activeRpc: state.active.label,
				});
			}

			state.active = nextClient;
			state.usingFallback = true;
			state.lastFailureReason = reason;

			return true;
		},

		scheduleReconnect(reason: string): void {
			if (state.isShuttingDown) {
				return;
			}

			if (state.reconnectTimer !== null) {
				return;
			}

			state.lastFailureReason = reason;

			logger.info("ws reconnect scheduled", {
				reason,
				activeRpc: state.active.label,
				usingFallback: state.usingFallback,
				reconnectDelayMs: state.reconnectDelayMs,
			});

			state.reconnectTimer = setTimeout(() => {
				state.reconnectTimer = null;

				void state.switchToFallback(reason);
			}, state.reconnectDelayMs);
		},

		clearReconnectTimer(): void {
			if (state.reconnectTimer === null) {
				return;
			}

			clearTimeout(state.reconnectTimer);
			state.reconnectTimer = null;
		},

		async destroy(): Promise<void> {
			state.isShuttingDown = true;
			state.clearReconnectTimer();

			await destroyWsRpcClient(state.active);
            
            return;
		},
	};

	logger.info("ws fallback state created", {
		activeRpc: state.active.label,
		secondaryRpc: state.secondaryUrl,
        usingFallback: state.usingFallback,
		reconnectDelayMs: state.reconnectDelayMs,
	});

	return state;
}

export async function destroyWsFallbackState(
	state: WsFallbackState,
): Promise<void> {
	await state.destroy();
}