// /apps/bot-ts/src/config/network.ts

export interface NetworkConfig {
    chain: string;
    label: string;
    chainId: number;
    rpcNetworkName: string;
}

export function resolveNetwork(chain: string): NetworkConfig {
  if (chain === "ethereum-mainnet") {
    return {
        chain,
        label: "Ethereum Mainnet",
        chainId: 1,
        rpcNetworkName: "mainnet",
    };
  }

  throw new Error(`Unsupported CHAIN "${chain}". Expected: ethereum-mainnet`);
}