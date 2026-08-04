"use client";

/**
 * PROTOTYPE — Forward Plane home (Live Presence).
 * Spine tx/account/contract pages come next. See CONTEXT.md + NOTES.md.
 */

import { useMemo, useState, type CSSProperties } from "react";
import { expertExplorerTxUrl } from "@/lib/expert";
import { useHorizonTrack, type TrackTx } from "./use-horizon-track";
import "./track.css";

const STAR_CHARS = [".", "+", "*", "·", "✦"];

function short(s: string, n = 4) {
  return s.length <= n * 2 + 1 ? s : `${s.slice(0, n)}…${s.slice(-n)}`;
}

function AsciiStarfield({ count = 80 }: { count?: number }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const x = ((i * 47) % 1000) / 10;
        const y = ((i * 91) % 1000) / 10;
        const ch = STAR_CHARS[i % STAR_CHARS.length]!;
        const dur = 2.2 + (i % 7) * 0.55;
        const delay = (i % 11) * 0.35;
        const peak = 0.25 + (i % 5) * 0.12;
        return { i, x, y, ch, dur, delay, peak };
      }),
    [count],
  );

  return (
    <div className="starfield" aria-hidden>
      {stars.map((s) => (
        <span
          key={s.i}
          style={
            {
              left: `${s.x}%`,
              top: `${s.y}%`,
              "--dur": `${s.dur}s`,
              "--delay": `${s.delay}s`,
              "--peak": s.peak,
            } as CSSProperties
          }
        >
          {s.ch}
        </span>
      ))}
    </div>
  );
}

function DetailDock({
  tx,
  network,
}: {
  tx: TrackTx | null;
  network: "public" | "testnet";
}) {
  if (!tx) {
    return (
      <aside className="txproto-dock">
        <h2>Transaction</h2>
        <p className="txproto-empty">
          Click a transaction on the plane — hash, ledger, source, ops, fee.
        </p>
      </aside>
    );
  }

  return (
    <aside className="txproto-dock">
      <h2>Transaction</h2>
      <dl>
        <dt>hash</dt>
        <dd>
          <a
            href={expertExplorerTxUrl(tx.hash, network)}
            target="_blank"
            rel="noreferrer"
          >
            {tx.hash}
          </a>
        </dd>
        <dt>ledger</dt>
        <dd>{tx.ledger}</dd>
        <dt>time</dt>
        <dd>{tx.createdAt}</dd>
        <dt>source</dt>
        <dd>{tx.source}</dd>
        <dt>ops / fee</dt>
        <dd>
          {tx.opCount} ops · {tx.feeCharged} stroops ·{" "}
          {tx.successful ? "ok" : "failed"}
        </dd>
      </dl>
    </aside>
  );
}

function ForwardPlane({
  txs,
  selected,
  onSelect,
}: {
  txs: TrackTx[];
  selected: string | null;
  onSelect: (hash: string) => void;
}) {
  const window = txs.slice(-16);

  return (
    <div className="plane" aria-label="Forward transaction plane">
      <div className="plane-floor" />
      <div className="plane-vanish" />
      <div className="plane-hit" />
      {window.map((tx, i) => {
        const t = i / Math.max(window.length - 1, 1);
        const bottom = 16 + t * 68;
        const scale = 0.28 + t * 0.95;
        const opacity = 0.25 + t * 0.75;
        const xJitter = ((i * 17) % 9) - 4;

        return (
          <button
            key={tx.hash}
            type="button"
            className={`plane-tx${selected === tx.hash ? " selected" : ""}${
              tx.successful ? "" : " fail"
            }`}
            style={{
              bottom: `${bottom}%`,
              transform: `translateX(${xJitter}%) scale(${scale})`,
              opacity,
            }}
            onClick={() => onSelect(tx.hash)}
            title={tx.hash}
          >
            {short(tx.hash, 4)}
          </button>
        );
      })}
    </div>
  );
}

export default function HomePage() {
  const { txs, status, lastLatencyMs, error, horizon, network } =
    useHorizonTrack();
  const [selectedHash, setSelectedHash] = useState<string | null>(null);
  const selected = txs.find((t) => t.hash === selectedHash) ?? null;

  return (
    <div className="txproto">
      <AsciiStarfield />

      <header className="txproto-hud">
        <h1>SOZU EXPLORER</h1>
        <div className="meta">
          <strong>{network}</strong>
          {" · "}
          <strong>{status}</strong>
          {lastLatencyMs != null ? <> · {lastLatencyMs}ms</> : null}
          {" · "}
          {txs.length} txs · {horizon.replace("https://", "")}
          {error ? <> · {error}</> : null}
        </div>
      </header>

      <p className="txproto-note">
        Live Presence via Horizon · Expert Open API for enrichment · Spine v1
        (tx / G… / C… pages next)
      </p>

      <div className="txproto-stage">
        <ForwardPlane
          txs={txs}
          selected={selectedHash}
          onSelect={setSelectedHash}
        />
      </div>

      <DetailDock tx={selected} network={network} />
    </div>
  );
}
