// /apps/bot-ts/src/main.ts

import { APP_COMPONENT, APP_NAME } from "./config/constants.js";
import { loadEnv } from "./config/env.js";
import { resolveNetwork } from "./config/network.js";
import { createHttpRpcClients } from "./infra/rpc/http-client.js";
import { createProviderSelection } from "./infra/rpc/provider-pool.js";
import { createWsFallbackState, destroyWsFallbackState } from "./infra/rpc/ws-fallback.js";
import { createPendingTxListener } from "./ingest/mempool/listener.js";
import { createLogger } from "./infra/logging/logger.js";

const logger = createLogger();

let isShuttingDown = false;
let pendingTxListener: ReturnType<typeof createPendingTxListener> | null = null;
let wsFallbackState: Awaited<ReturnType<typeof createWsFallbackState>> | null = null;
let unbindWsRuntimeEvents: (() => void) | null = null;

async function handleWsProviderFailure(reason: string): Promise<void> {
	if (isShuttingDown) {
		return;
	}

	if (wsFallbackState === null) {
		return;
	}

	logger.warn("ws provider failure detected", {
		app: APP_NAME,
		component: APP_COMPONENT,
		reason,
		activeRpc: wsFallbackState.active.label,
		usingFallback: wsFallbackState.usingFallback,
	});

	wsFallbackState.scheduleReconnect(reason);

	const switched = await wsFallbackState.switchToFallback(reason);

	if (!switched) {
		logger.warn("ws fallback switch not performed", {
			app: APP_NAME,
			component: APP_COMPONENT,
			reason,
			activeRpc: wsFallbackState.active.label,
			usingFallback: wsFallbackState.usingFallback,
		});

		return;
	}

    bindWsRuntimeEvents();

    if (pendingTxListener !== null) {
		await pendingTxListener.rebind();
	}

	logger.info("ws provider failure handled", {
		app: APP_NAME,
		component: APP_COMPONENT,
		reason,
		activeRpc: wsFallbackState.active.label,
		usingFallback: wsFallbackState.usingFallback,
	});
}

function bindWsRuntimeEvents(): void {
	if (unbindWsRuntimeEvents !== null) {
		unbindWsRuntimeEvents();
		unbindWsRuntimeEvents = null;
	}

	if (wsFallbackState === null) {
		return;
	}

	const websocket = (wsFallbackState.active.provider as unknown as {
		websocket?: {
			on(event: string, handler: (...args: unknown[]) => void): void;
			off?(event: string, handler: (...args: unknown[]) => void): void;
			removeListener?(
				event: string,
				handler: (...args: unknown[]) => void,
			): void;
		};
	}).websocket;

	if (!websocket) {
		logger.warn("ws runtime events unavailable", {
			app: APP_NAME,
			component: APP_COMPONENT,
			activeRpc: wsFallbackState.active.label,
			usingFallback: wsFallbackState.usingFallback,
		});

		return;
	}

	const handleClose = (): void => {
		void handleWsProviderFailure("ws-close");
	};

	const handleError = (error: unknown): void => {
		const message =
			error instanceof Error ? error.message : "Unknown websocket error";

		void handleWsProviderFailure(`ws-error:${message}`);
	};

	websocket.on("close", handleClose);
	websocket.on("error", handleError);

	unbindWsRuntimeEvents = (): void => {
		if (typeof websocket.off === "function") {
			websocket.off("close", handleClose);
			websocket.off("error", handleError);
			return;
		}

		if (typeof websocket.removeListener === "function") {
			websocket.removeListener("close", handleClose);
			websocket.removeListener("error", handleError);
		}
	};

	logger.info("ws runtime events bound", {
		app: APP_NAME,
		component: APP_COMPONENT,
		activeRpc: wsFallbackState.active.label,
		usingFallback: wsFallbackState.usingFallback,
	});
}

async function shutdown(reason: string, exitCode = 0): Promise<void> {
	if (isShuttingDown) {
		return;
	}

	isShuttingDown = true;

	logger.info("shutdown started", {
		app: APP_NAME,
		component: APP_COMPONENT,
		reason,
	});

	try {
        if (unbindWsRuntimeEvents !== null) {
	    	unbindWsRuntimeEvents();
			unbindWsRuntimeEvents = null;
		}
		
        if (pendingTxListener !== null) {
			await pendingTxListener.stop();
			pendingTxListener = null;
		}

		if (wsFallbackState !== null) {
			await destroyWsFallbackState(wsFallbackState);
			wsFallbackState = null;
		}

		logger.info("shutdown complete", {
			app: APP_NAME,
			component: APP_COMPONENT,
			reason,
		});

		process.exit(exitCode);
	} catch (error) {
		const message =
			error instanceof Error ? error.message : "Unknown shutdown failure";

		logger.error("shutdown failure", {
			app: APP_NAME,
			component: APP_COMPONENT,
			reason,
			error: message,
		});

		process.exit(1);
	}
}

function installLifecycleHandlers(): void {
	process.on("SIGINT", () => {
		void shutdown("SIGINT", 0);
	});

	process.on("SIGTERM", () => {
		void shutdown("SIGTERM", 0);
	});
}

async function main(): Promise<void> {
  try {
    const env = loadEnv();
    const network = resolveNetwork(env.chain);
    const httpRpcClients = createHttpRpcClients(env, network);
    const providerSelection = createProviderSelection(httpRpcClients);
	wsFallbackState = await createWsFallbackState({
		env,
		network,
		logger,
	});    

    bindWsRuntimeEvents();

    pendingTxListener = createPendingTxListener({
		wsState: wsFallbackState,
		logger,
	});

    installLifecycleHandlers();

    logger.info("boot complete", {
        app: APP_NAME,
        component: APP_COMPONENT,
        runtimeMode: env.runtimeMode,
        chain: network.chain,
        network: network.label,
        logLevel: env.logLevel,
        rpcPrimary: httpRpcClients.primary.label,
        rpcSecondary:
        httpRpcClients.secondary !== null
        ? httpRpcClients.secondary.label
        : null,
        activeRpc: providerSelection.active.label,
        usingFallback: providerSelection.usingFallback,
	    wsPrimary: wsFallbackState !== null ? wsFallbackState.active.label : null,
    });

    await pendingTxListener.start();

  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown startup failure";

    logger.error("fatal startup failure", {
      app: APP_NAME,
      component: APP_COMPONENT,
      error: message,
    });

    process.exit(1);
  }
}

void main();
