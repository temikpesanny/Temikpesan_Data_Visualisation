import React from "react";
import AllocationPieChart from "./components/AllocationPieChart";
import PortfolioControls from "./components/PortfolioControls";
import VaRMeter from "./components/VaRMeter";
import VolatilityBarChart from "./components/VolatilityBarChart";
import { usePortfolioRisk } from "./hooks/usePortfolioRisk";

export default function App() {
  const {
    tickers,
    weights,
    setWeights,
    normalizedWeights,
    capital,
    setCapital,
    confidence,
    setConfidence,
    shockPct,
    setShockPct,
    metrics,
    error,
  } = usePortfolioRisk();

  if (error) return <main><p>Error: {error}</p></main>;

  return (
    <main>
      <h1>Russian Equity Portfolio Risk Dashboard</h1>
      <PortfolioControls
        tickers={tickers}
        weights={weights}
        setWeights={setWeights}
        capital={capital}
        setCapital={setCapital}
        confidence={confidence}
        setConfidence={setConfidence}
        shockPct={shockPct}
        setShockPct={setShockPct}
      />
      {normalizedWeights.length > 0 && (
        <AllocationPieChart tickers={tickers} weights={normalizedWeights} />
      )}
      {metrics && <VolatilityBarChart assetVols={metrics.assetVols} />}
      <VaRMeter
        confidence={confidence}
        capital={capital}
        shockPct={shockPct}
        metrics={metrics}
      />
    </main>
  );
}
