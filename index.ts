// index.ts
import "dotenv/config";
import {
  MultiProvider,
  type ChainMetadata,
  type ChainMap,
} from "@hyperlane-xyz/sdk";
import { ProtocolType } from "@hyperlane-xyz/utils";

// Add this import for core contracts
import { coreFactories, type CoreFactories } from "@hyperlane-xyz/sdk";

// Class for common interactions with Hyperlane core deployments.
import { HyperlaneCore } from "@hyperlane-xyz/sdk";

// Define chain
const chains: ChainMap<ChainMetadata> = {
  sepolia: {
    name: "sepolia",
    chainId: 11155111,
    domainId: 11155111,
    protocol: ProtocolType.Ethereum,
    rpcUrls: [{ http: process.env.SEPOLIA_RPC_URL! }],
  },
  polygonamoy: {
    name: "polygonamoy",
    chainId: 80002,
    domainId: 80002,
    protocol: ProtocolType.Ethereum,
    rpcUrls: [{ http: process.env.POLYGON_AMOY_RPC_URL! }],
  },
};

// Create the MultiProvider with our chain metadata
const mp = new MultiProvider(chains);

// Chain metadata and providers
async function showcaseChainManagement() {
  console.log("=== Hyperlane Chain Management ===");
  console.log("Known chains:", mp.getKnownChainNames());
  console.log("Total chains:", mp.getKnownChainNames().length);

  // Chain metadata
  const sepoliaChain = mp.getChainMetadata("sepolia");
  console.log("\nSepolia chain metadata:", {
    name: sepoliaChain.name,
    chainId: sepoliaChain.chainId,
    domainId: sepoliaChain.domainId,
    protocol: sepoliaChain.protocol,
    rpcUrls: sepoliaChain.rpcUrls,
  });

  // Provider type
  const provider = mp.getProvider("sepolia");
  console.log("\nProvider type:", provider.constructor.name);

  // Chain name utilities
  const chainName = mp.getChainName(11155111);
  console.log("Chain name for ID 11155111:", chainName);
}

// Core protocol contracts
// Core protocol contracts
async function showcaseCoreContracts() {
  console.log("\n=== Hyperlane Core Protocol Contracts ===");
}

// Token operations
async function showcaseTokenOperations() {
  console.log("\n=== Hyperlane Token Operations ===");
}

async function main() {
  // 1. Hyperlane chain management
  // await showcaseChainManagement();

  // 2. Showcase core protocol contracts
  await showcaseCoreContracts();

  // 6. Showcase token operations
  // await showcaseTokenOperations();
}

main().catch(console.error);
