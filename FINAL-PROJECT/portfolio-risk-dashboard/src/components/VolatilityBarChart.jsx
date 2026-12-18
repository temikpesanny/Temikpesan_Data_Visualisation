import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function VolatilityBarChart({ assetVols }) {
  const data = {
    labels: assetVols.map((a) => a.ticker),
    datasets: [
      {
        label: "Sample Volatility",
        data: assetVols.map((a) => Number((a.volatility * 100).toFixed(2))),
        backgroundColor: "#2563eb",
      },
    ],
  };

  return (
    <section>
      <h2>Asset Volatility (%)</h2>
      <Bar data={data} />
    </section>
  );
}
