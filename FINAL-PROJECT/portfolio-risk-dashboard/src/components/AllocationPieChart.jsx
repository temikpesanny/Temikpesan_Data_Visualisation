import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AllocationPieChart({ tickers, weights }) {
  const data = {
    labels: tickers,
    datasets: [
      {
        data: weights.map((w) => Number((w * 100).toFixed(2))),
        backgroundColor: [
          "#2563eb", "#0d9488", "#d97706", "#dc2626", "#7c3aed",
          "#059669", "#db2777", "#4f46e5", "#65a30d", "#ea580c",
        ],
      },
    ],
  };

  return (
    <section>
      <h2>Asset Allocation (%)</h2>
      <Doughnut data={data} />
    </section>
  );
}
