import { useEffect, useMemo, useState } from "react";
import { loadReturnsDataset } from "../engine/loadReturns";
import {
  applyMarketShock,
  computeAssetVolatilities,
  computeHistoricalVaR,
  computePortfolioReturns,
  normalizeWeights,
} from "../engine/historicalVaR";

export function usePortfolioRisk() {
  const [dataset, setDataset] = useState({ tickers: [], returns: [] });
  const [weights, setWeights] = useState([]);
  const [capital, setCapital] = useState(100000);
  const [confidence, setConfidence] = useState(0.95);
  const [shockPct, setShockPct] = useState(-0.2);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    loadReturnsDataset()
      .then((loaded) => {
        if (!active) return;
        setDataset(loaded);
        const equal = 1 / loaded.tickers.length;
        setWeights(loaded.tickers.map(() => equal));
      })
      .catch((err) => {
        if (active) setError(err.message);
      });
    return () => {
      active = false;
    };
  }, []);

  const normalizedWeights = useMemo(
    () => (weights.length ? normalizeWeights(weights) : []),
    [weights]
  );

  const metrics = useMemo(() => {
    if (!dataset.returns.length || !normalizedWeights.length) return null;
    const portfolioReturns = computePortfolioReturns(dataset.returns, normalizedWeights);
    const assetVols = computeAssetVolatilities(dataset.returns, dataset.tickers);
    const portfolioVolatility = computeAssetVolatilities(
      portfolioReturns.map((r) => [r]),
      ["PORT"]
    )[0].volatility;
    const histVaR = computeHistoricalVaR(portfolioReturns, confidence);
    const stress = applyMarketShock(capital, histVaR, shockPct);
    return {
      assetVols,
      portfolioVolatility,
      histVaR,
      varCash: capital * histVaR,
      stress,
    };
  }, [dataset, normalizedWeights, capital, confidence, shockPct]);

  return {
    tickers: dataset.tickers,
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
  };
}
