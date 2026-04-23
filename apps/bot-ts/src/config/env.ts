// /apps/bot-ts/src/config/env.ts


import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { parseRuntimeMode, type RuntimeMode } from "./runtime-mode.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, "../../../../.env"),
});

export interface Env {
    runtimeMode: RuntimeMode;
    chain: string;
    logLevel: string;

    rpcPrimary: string;
    rpcSecondary: string | null;
    rpcWsPrimary: string;
    rpcWsSecondary: string | null;
}

function requireEnv(name: string): string {
    const value = process.env[name];

    if (!value || value.trim() === "") {
        throw new Error(`Missing required env var: ${name}`);
    }

    return value;
}

function optionalEnv(name: string): string | null {
    const value = process.env[name];
    if (!value || value.trim() === "") {
        return null;
    }
    return value;
}

export function loadEnv(): Env {
    const runtimeModeRaw = requireEnv("RUNTIME_MODE");
    const chain = requireEnv("CHAIN");

    const rpcPrimary = requireEnv("RPC_PRIMARY");
    const rpcSecondary = optionalEnv("RPC_SECONDARY");
    const rpcWsPrimary = requireEnv("RPC_WS_PRIMARY");
    const rpcWsSecondary = optionalEnv("RPC_WS_SECONDARY");

    const logLevel = process.env.LOG_LEVEL ?? "info";

    const runtimeMode = parseRuntimeMode(runtimeModeRaw);

    return {
        runtimeMode,
        chain,
        logLevel,
        rpcPrimary,
        rpcSecondary,
        rpcWsPrimary,
        rpcWsSecondary,
    };
}
