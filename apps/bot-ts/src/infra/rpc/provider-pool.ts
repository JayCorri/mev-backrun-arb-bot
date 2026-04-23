// /apps/bot-ts/src/infra/rpc/provider-pool.ts

import type { HttpRpcClient, HttpRpcClients } from "./http-client.js";

export interface ProviderSelection {
  active: HttpRpcClient;
  standby: HttpRpcClient | null;
  usingFallback: boolean;
}

export function createProviderSelection(
  clients: HttpRpcClients,
): ProviderSelection {
  return {
    active: clients.primary,
    standby: clients.secondary,
    usingFallback: false,
  };
}
