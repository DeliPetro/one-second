"use client";

import React, { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [startMs, setStartMs] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);
  const [bestDiffMs, setBestDiffMs] = useState<number | null>(null);

  // localStorage'dan best oku (client-side)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("oneSecondBestDiffMs");
      if (saved !== null) setBestDiffMs(Number(saved));
    } catch {
      // ignore
    }
  }, []);

  const diffMs = useMemo<number | null>(() => {
    if (elapsedMs === null) return null;
    return Math.abs(1000 - elapsedMs);
  }, [elapsedMs]);

  const handleStart = () => {
    setElapsedMs(null);
    setIsRunning(true);
    setStartMs(performance.now());
  };

  const handleStop = () => {
    if (!isRunning || startMs === null) return;

    const now = performance.now();
    const elapsed = now - startMs;

    setElapsedMs(elapsed);
    setIsRunning(false);
    setStartMs(null);

    const d = Math.abs(1000 - elapsed);

    setBestDiffMs((prev) => {
      const next = prev === null ? d : Math.min(prev, d);
      try {
        window.localStorage.setItem("oneSecondBestDiffMs", String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleResetBest = () => {
    try {
      window.localStorage.removeItem("oneSecondBestDiffMs");
    } catch {
      // ignore
    }
    setBestDiffMs(null);
  };

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>⏱️ One Second</h1>
        <p style={styles.subtitle}>
          Start’a bas, <b>1 saniye</b> geçtiğini düşündüğünde Stop’a bas.
        </p>

        <div style={styles.bigNumber}>
          {elapsedMs === null ? "—" : `${(elapsedMs / 1000).toFixed(3)}s`}
        </div>

        <div style={styles.row}>
          <button
            style={{ ...styles.button, opacity: isRunning ? 0.6 : 1 }}
            onClick={handleStart}
            disabled={isRunning}
          >
            Start
          </button>

          <button
            style={{
              ...styles.button,
              background: "#222",
              color: "white",
              opacity: !isRunning ? 0.6 : 1,
            }}
            onClick={handleStop}
            disabled={!isRunning}
          >
            Stop
          </button>
        </div>

        <div style={styles.stats}>
          <div>
            <div style={styles.label}>Hedef</div>
            <div style={styles.value}>1.000s</div>
          </div>

          <div>
            <div style={styles.label}>Fark</div>
            <div style={styles.value}>
              {diffMs === null ? "—" : `${diffMs.toFixed(0)} ms`}
            </div>
          </div>

          <div>
            <div style={styles.label}>Best</div>
            <div style={styles.value}>
              {bestDiffMs === null ? "—" : `${bestDiffMs.toFixed(0)} ms`}
            </div>
          </div>
        </div>

        <button style={styles.linkButton} onClick={handleResetBest}>
          Best’i sıfırla
        </button>
      </div>
    </main>
  );
}

// TSX'te style objeleri için tip vermek hataları önler:
const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 24,
    background: "#0b0b0f",
    color: "white",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial',
  },
  card: {
    width: "min(520px, 100%)",
    background: "#141420",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 18,
    padding: 22,
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
  },
  title: { margin: 0, fontSize: 28, letterSpacing: 0.2 },
  subtitle: {
    marginTop: 10,
    marginBottom: 18,
    color: "rgba(255,255,255,0.75)",
    lineHeight: 1.4,
  },
  bigNumber: {
    fontSize: 44,
    fontWeight: 800,
    letterSpacing: 1,
    textAlign: "center",
    padding: "14px 0",
    background: "rgba(255,255,255,0.06)",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.10)",
    marginBottom: 16,
  },
  row: { display: "flex", gap: 12, marginBottom: 16 },
  button: {
    flex: 1,
    padding: "12px 14px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "white",
    cursor: "pointer",
    fontWeight: 700,
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
    marginTop: 6,
  },
  label: { fontSize: 12, color: "rgba(255,255,255,0.55)" },
  value: { fontSize: 16, fontWeight: 700, marginTop: 4 },
  linkButton: {
    marginTop: 18,
    width: "100%",
    padding: "10px 12px",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "transparent",
    color: "rgba(255,255,255,0.8)",
    cursor: "pointer",
  },
};