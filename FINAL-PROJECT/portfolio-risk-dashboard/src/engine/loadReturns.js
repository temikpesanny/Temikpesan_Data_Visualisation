export async function loadReturnsDataset(url = "/returns.json") {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to load returns dataset (${res.status})`);
  }
  const data = await res.json();
  if (!Array.isArray(data.tickers) || !Array.isArray(data.returns)) {
    throw new Error("Invalid returns.json schema: expected tickers and returns arrays");
  }
  const expectedCols = data.tickers.length;
  const cleanReturns = data.returns.filter(
    (row) =>
      Array.isArray(row) &&
      row.length === expectedCols &&
      row.every((v) => typeof v === "number" && Number.isFinite(v))
  );
  return { tickers: data.tickers, returns: cleanReturns };
}
