import React from "react";
export default function PortfolioControls({
  tickers,
  weights,
  setWeights,
  capital,
  setCapital,
  confidence,
  setConfidence,
  shockPct,
  setShockPct,
}) {
  const handleWeightChange = (idx, value) => {
    const num = Number(value);
    const next = [...weights];
    next[idx] = Number.isFinite(num) ? Math.max(0, num) : 0;
    setWeights(next);
  };

  const resetEqual = () => {
    if (!tickers.length) return;
    setWeights(tickers.map(() => 1 / tickers.length));
  };

  return (
    <section>
      <h2>Portfolio Controls</h2>
      <label>
        Capital ($):
        <input
          type="number"
          value={capital}
          min={1000}
          step={5000}
          onChange={(e) => setCapital(Math.max(0, Number(e.target.value) || 0))}
        />
      </label>
      <label>
        Confidence:
        <select value={confidence} onChange={(e) => setConfidence(Number(e.target.value))}>
          <option value={0.95}>95%</option>
          <option value={0.99}>99%</option>
        </select>
      </label>
      <label>
        Market Shock ({Math.round(shockPct * 100)}%):
        <input
          type="range"
          min={-0.5}
          max={0}
          step={0.01}
          value={shockPct}
          onChange={(e) => setShockPct(Number(e.target.value))}
        />
      </label>
      <button type="button" onClick={resetEqual}>Equal Weights</button>
      <div>
        {tickers.map((ticker, i) => (
          <label key={ticker}>
            {ticker}:
            <input
              type="number"
              step={0.01}
              min={0}
              max={1}
              value={Number((weights[i] ?? 0).toFixed(3))}
              onChange={(e) => handleWeightChange(i, e.target.value)}
            />
          </label>
        ))}
      </div>
    </section>
  );
}
