// /apps/bot-ts/src/infra/rpc/http-client.ts

import { JsonRpcProvider } from "ethers";
import type { Env } from "../../config/env.js";
import type { NetworkConfig } from "../../config/network.js";

export interface HttpRpcClient {
  label: string;
  provider: JsonRpcProvider;
}

export interface HttpRpcClients {
  primary: HttpRpcClient;
  secondary: HttpRpcClient | null;
}

function assertHttpRpcUrl(value: string, fieldName: string): void {
  if (!value || value.trim() === "") {
    throw new Error(`${fieldName} is required`);
  }

  let parsed: URL;

  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${fieldName} must be a valid URL`);
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`${fieldName} must use http or https`);
  }
}

export function getSafeRpcLabel(url: string): string {
  const parsed = new URL(url);
  const host = parsed.hostname || "unknown-host";
  const port = parsed.port ? `:${parsed.port}` : "";
  const pathHint = parsed.pathname && parsed.pathname !== "/" ? "/..." : "";

  return `${parsed.protocol}//${host}${port}${pathHint}`;
}

function createHttpRpcClient(
  url: string,
  rpcNetworkName: string,
): HttpRpcClient {
  const label = getSafeRpcLabel(url);
  const provider = new JsonRpcProvider(url, rpcNetworkName);

  return {
    label,
    provider,
  };
}

export function createHttpRpcClients(
  env: Env,
  network: NetworkConfig,
): HttpRpcClients {
  assertHttpRpcUrl(env.rpcPrimary, "RPC_PRIMARY");

  if (env.rpcSecondary !== null) {
    assertHttpRpcUrl(env.rpcSecondary, "RPC_SECONDARY");
  }

  const primary = createHttpRpcClient(
    env.rpcPrimary,
    network.rpcNetworkName,
  );

  const secondary =
    env.rpcSecondary !== null
      ? createHttpRpcClient(env.rpcSecondary, network.rpcNetworkName)
      : null;

  return {
    primary,
    secondary,
  };
}
