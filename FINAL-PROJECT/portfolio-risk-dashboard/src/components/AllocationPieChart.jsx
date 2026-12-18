import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const RUSSIAN_FIRM_NAMES = {
  ALRS: "Alrosa",
  ROLO: "Rusolovo",
  ISKJ: "Artgen Biotech",
  GAZP: "Gazprom",
  LSRG: "LSR Group",
  PIKK: "PIK Group",
  SBER: "Sberbank",
  MOEX: "Moscow Exchange",
  MGNT: "Magnit",
  GCHE: "Cherkizovo Group",
};

const PIE_COLORS = [
  "#2563eb",
  "#0d9488",
  "#d97706",
  "#dc2626",
  "#7c3aed",
  "#db2777",
  "#4f46e5",
  "#65a30d",
  "#ea580c",
  "#059669",
];

function formatFirmLabel(ticker) {
  const code = String(ticker ?? "").trim().toUpperCase();
  const fullName = RUSSIAN_FIRM_NAMES[code];
  return fullName ? `${fullName} (${code})` : code;
}

export default function AllocationPieChart({ tickers, weights }) {
  const labels = tickers.map(formatFirmLabel);

  const data = {
    labels,
    datasets: [
      {
        data: weights.map((w) => Number((w * 100).toFixed(2))),
        backgroundColor: PIE_COLORS.slice(0, tickers.length),
        borderColor: "#ffffff",
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    radius: "102%",
    cutout: "54%",
    layout: {
      padding: {
        top: 6,
        bottom: 6,
        left: 4,
        right: 12,
      },
    },
    plugins: {
      legend: {
        position: "right",
        labels: {
          boxWidth: 20,
          boxHeight: 14,
          padding: 13,
          font: {
            size: 14,
            weight: 500,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.parsed}%`,
        },
      },
    },
  };

  return (
    <section>
      <h2>Allocation</h2>
      <div className="chart-box chart-box--pie">
        <Doughnut data={data} options={options} />
      </div>
    </section>
  );
}