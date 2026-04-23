// /apps/bot-ts/src/infra/rpc/ws-client.ts

import { WebSocketProvider } from "ethers";
import type { NetworkConfig } from "../../config/network.js";
import { getSafeRpcLabel } from "./http-client.js";

export interface WsRpcClient {
  label: string;
  provider: WebSocketProvider;
}

function assertWsRpcUrl(value: string, fieldName: string): void {
  if (!value || value.trim() === "") {
    throw new Error(`${fieldName} is required`);
  }

  let parsed: URL;

  try {
    parsed = new URL(value);
  } catch {
    throw new Error(`${fieldName} must be a valid URL`);
  }

  if (parsed.protocol !== "ws:" && parsed.protocol !== "wss:") {
    throw new Error(`${fieldName} must use ws or wss`);
  }
}

export function createWsRpcClient(
  url: string,
  network: NetworkConfig,
): WsRpcClient {
  assertWsRpcUrl(url, "RPC_WS");

  const label = getSafeRpcLabel(url);
  const provider = new WebSocketProvider(url, network.rpcNetworkName);

  return {
    label,
    provider,
  };
}

export async function destroyWsRpcClient(client: WsRpcClient): Promise<void> {
  await client.provider.destroy();
}