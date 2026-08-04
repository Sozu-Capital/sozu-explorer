import { expertApiBase, expertNetworkPath, type NetworkId } from "./network";

/**
 * Thin Expert Open API client for Spine enrichment.
 * Free surface only — do not call /tx lists (402).
 */
export async function fetchExpertAccount(
  address: string,
  network: NetworkId,
): Promise<unknown | null> {
  const net = expertNetworkPath(network);
  const url = `${expertApiBase()}/explorer/${net}/account/${address}`;
  const res = await fetch(url);
  if (res.status === 429) throw new Error("Expert rate limited");
  if (!res.ok) return null;
  return res.json();
}

export function expertExplorerTxUrl(hash: string, network: NetworkId): string {
  return `https://stellar.expert/explorer/${expertNetworkPath(network)}/tx/${hash}`;
}

export function expertExplorerAccountUrl(
  address: string,
  network: NetworkId,
): string {
  const kind = address.trim().toUpperCase().startsWith("G")
    ? "account"
    : "contract";
  return `https://stellar.expert/explorer/${expertNetworkPath(network)}/${kind}/${address}`;
}
