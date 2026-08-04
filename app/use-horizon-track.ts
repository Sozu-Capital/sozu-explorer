"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getNetwork, horizonUrl } from "@/lib/network";

export type TrackTx = {
  id: string;
  hash: string;
  ledger: number;
  createdAt: string;
  source: string;
  opCount: number;
  feeCharged: string;
  successful: boolean;
  memo?: string | null;
};

type HorizonTx = {
  id: string;
  hash: string;
  ledger: number;
  created_at: string;
  source_account: string;
  operation_count: number;
  fee_charged: string;
  successful: boolean;
  memo_type?: string;
  memo?: string;
  paging_token: string;
};

function toTrackTx(raw: HorizonTx): TrackTx {
  return {
    id: raw.id,
    hash: raw.hash,
    ledger: raw.ledger,
    createdAt: raw.created_at,
    source: raw.source_account,
    opCount: raw.operation_count,
    feeCharged: raw.fee_charged,
    successful: raw.successful,
    memo: raw.memo_type && raw.memo_type !== "none" ? raw.memo ?? null : null,
  };
}

/** Poll Horizon for recent txs onto the forward plane. Prototype — not hardened. */
export function useHorizonTrack(opts?: { pollMs?: number; max?: number }) {
  const pollMs = opts?.pollMs ?? 2500;
  const max = opts?.max ?? 48;
  const network = getNetwork();
  const horizon = horizonUrl(network);
  const [txs, setTxs] = useState<TrackTx[]>([]);
  const [status, setStatus] = useState<"boot" | "live" | "error">("boot");
  const [lastLatencyMs, setLastLatencyMs] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const seen = useRef(new Set<string>());
  const cursor = useRef<string | null>(null);

  const tick = useCallback(async () => {
    const t0 = performance.now();
    try {
      const url = cursor.current
        ? `${horizon}/transactions?order=asc&limit=12&cursor=${cursor.current}`
        : `${horizon}/transactions?order=desc&limit=16`;
      const res = await fetch(url);
      setLastLatencyMs(Math.round(performance.now() - t0));
      if (!res.ok) throw new Error(`Horizon ${res.status}`);
      const body = (await res.json()) as {
        _embedded?: { records?: HorizonTx[] };
      };
      let records = body._embedded?.records ?? [];
      if (!cursor.current) {
        records = [...records].reverse();
      }

      const fresh: HorizonTx[] = [];
      for (const r of records) {
        if (seen.current.has(r.hash)) continue;
        seen.current.add(r.hash);
        fresh.push(r);
        cursor.current = r.paging_token;
      }

      if (fresh.length === 0) {
        setStatus("live");
        return;
      }

      const mapped = fresh.map(toTrackTx);
      setTxs((prev) => {
        const next = [...prev, ...mapped];
        return next.length > max ? next.slice(next.length - max) : next;
      });
      setStatus("live");
      setError(null);
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Horizon error");
    }
  }, [horizon, max]);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      if (!cancelled) await tick();
    };
    void run();
    const id = setInterval(() => void run(), pollMs);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [tick, pollMs]);

  return { txs, status, lastLatencyMs, error, horizon, network };
}
