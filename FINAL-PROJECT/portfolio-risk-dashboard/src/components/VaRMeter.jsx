import React from "react";
export default function VaRMeter({ confidence, capital, shockPct, metrics }) {
  if (!metrics) return <p>Loading risk metrics...</p>;
  const { histVaR, varCash, portfolioVolatility, stress } = metrics;
  const pct = (v) => `${(v * 100).toFixed(2)}%`;
  const money = (v) =>
    v.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <section>
      <h2>Historical VaR & Shock Meter</h2>
      <p>Portfolio Volatility: <strong>{pct(portfolioVolatility)}</strong></p>
      <p>Historical VaR ({Math.round(confidence * 100)}%): <strong>{pct(histVaR)}</strong> ({money(varCash)})</p>
      <p>Shock ({pct(shockPct)}) Post-Shock Value: <strong>{money(stress.shockedValue)}</strong></p>
      <p>Shock Loss: <strong>{money(stress.shockLoss)}</strong></p>
      <p>Total Stress Exposure (Shock + Stressed VaR): <strong>{money(stress.totalExposure)}</strong></p>
    </section>
  );
}
