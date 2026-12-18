export function normalizeWeights(weights) {
  const safe = weights.map((w) => (Number.isFinite(w) && w > 0 ? w : 0));
  const sum = safe.reduce((acc, w) => acc + w, 0);
  if (sum <= 0) {
    const equal = 1 / weights.length;
    return weights.map(() => equal);
  }
  return safe.map((w) => w / sum);
}

export function computePortfolioReturns(returnsMatrix, weights) {
  const w = normalizeWeights(weights);
  return returnsMatrix.map((row) =>
    row.reduce((acc, r, i) => acc + w[i] * r, 0)
  );
}

export function computeVolatility(series) {
  if (!series.length) return 0;
  const mean = series.reduce((a, b) => a + b, 0) / series.length;
  const variance =
    series.reduce((acc, x) => acc + (x - mean) ** 2, 0) /
    Math.max(series.length - 1, 1);
  return Math.sqrt(variance);
}

export function computeAssetVolatilities(returnsMatrix, tickers) {
  return tickers.map((ticker, colIdx) => {
    const series = returnsMatrix.map((row) => row[colIdx]);
    return { ticker, volatility: computeVolatility(series) };
  });
}

// Historical empirical VaR as a positive loss fraction (e.g., 0.95 or 0.99)
export function computeHistoricalVaR(portfolioReturns, confidence = 0.95) {
  if (!portfolioReturns.length) return 0;
  const sorted = [...portfolioReturns].sort((a, b) => a - b);
  const alpha = 1 - confidence;
  const idx = Math.min(Math.max(Math.floor(alpha * sorted.length), 0), sorted.length - 1);
  return Math.max(0, -sorted[idx]);
}

// shockPct is negative for a crash, e.g. -0.20 for a -20% market shock
export function applyMarketShock(portfolioValue, varFraction, shockPct = 0) {
  const shockedValue = portfolioValue * (1 + shockPct);
  const shockLoss = Math.max(0, portfolioValue - shockedValue);
  const stressedVaRLoss = shockedValue * varFraction;
  return {
    shockedValue,
    shockLoss,
    stressedVaRLoss,
    totalExposure: shockLoss + stressedVaRLoss,
  };
}
