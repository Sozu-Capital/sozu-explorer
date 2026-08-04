export type NetworkId = "public" | "testnet";

export function getNetwork(): NetworkId {
  const raw = process.env.NEXT_PUBLIC_NETWORK?.trim().toLowerCase();
  if (raw === "public" || raw === "mainnet") return "public";
  return "testnet";
}

export function horizonUrl(network: NetworkId = getNetwork()): string {
  const override = process.env.NEXT_PUBLIC_HORIZON_URL?.trim();
  if (override) return override.replace(/\/$/, "");
  return network === "public"
    ? "https://horizon.stellar.org"
    : "https://horizon-testnet.stellar.org";
}

/** Expert explorer path segment: public | testnet */
export function expertNetworkPath(network: NetworkId = getNetwork()): string {
  return network === "public" ? "public" : "testnet";
}

export function expertApiBase(): string {
  return (
    process.env.NEXT_PUBLIC_EXPERT_API_URL?.trim().replace(/\/$/, "") ||
    "https://api.stellar.expert"
  );
}
