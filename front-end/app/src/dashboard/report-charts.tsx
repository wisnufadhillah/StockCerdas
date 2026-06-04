"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function ReportCharts({ type, products, transactions }: { type: "line" | "doughnut"; products: any[]; transactions: any[] }) {
  const groupedTx = transactions.reduce((acc: any, transaction: any) => {
    const date = new Date(transaction.transaction_date).toLocaleDateString("id-ID");
    acc[date] = (acc[date] || 0) + Number(transaction.quantity);
    return acc;
  }, {});

  const txDates = Object.keys(groupedTx).slice(-7);
  const txQuantities = txDates.map((date) => groupedTx[date]);

  const lineData = {
    labels: txDates.length ? txDates : ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
    datasets: [
      {
        label: "Volume Transaksi",
        data: txQuantities.length ? txQuantities : [12, 19, 3, 5, 2, 3, 9],
        borderColor: "#0f8276",
        backgroundColor: "rgba(15, 130, 118, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const categories: Record<string, number> = {};
  products.forEach((product) => {
    categories[product.category || "Lainnya"] = (categories[product.category || "Lainnya"] || 0) + product.current_stock;
  });

  const doughnutData = {
    labels: Object.keys(categories).length ? Object.keys(categories) : ["Minuman", "Snack", "Bahan Pokok"],
    datasets: [
      {
        data: Object.keys(categories).length ? Object.values(categories) : [300, 50, 100],
        backgroundColor: ["#0f8276", "#f0cf8a", "#a8c7f0", "#f0a8a8", "#a7d8cf"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="p-4 h-[300px] flex items-center justify-center">
      {type === "line" ? (
        <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false }} />
      ) : (
        <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false }} />
      )}
    </div>
  );
}
