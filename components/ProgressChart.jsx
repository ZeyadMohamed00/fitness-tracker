import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

import Card from "./Card";
import "../styles/components/progress-chart.scss";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
  scales: {
    x: {
      grid: { color: "rgba(255,255,255,0.05)" },
      ticks: { color: "#94a3b8" },
    },
    y: {
      grid: { color: "rgba(255,255,255,0.05)" },
      ticks: { color: "#94a3b8" },
    },
  },
};

function ProgressChart({
  title,
  subtitle,
  type = "line",
  labels,
  values,
  unit = "",
}) {
  const accentLabel = type === "line" ? "Live trend" : "Weekly pulse";

  const data = {
    labels,
    datasets: [
      {
        data: values,
        borderColor: "#22c55e",
        backgroundColor:
          type === "line" ? "rgba(34, 197, 94, 0.1)" : "rgba(34, 197, 94, 0.6)",
        fill: type === "line",
        tension: 0.4,
        borderRadius: type === "bar" ? 6 : 0,
      },
    ],
  };

  const ChartComponent = type === "line" ? Line : Bar;

  return (
    <Card className="progress-chart" hover>
      <div className="progress-chart__header">
        <div className="progress-chart__heading">
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <span className="progress-chart__badge">{accentLabel}</span>
      </div>
      <div className="progress-chart__canvas">
        <ChartComponent data={data} options={chartOptions} />
      </div>
      {unit && <span className="progress-chart__unit">{unit}</span>}
    </Card>
  );
}

export default ProgressChart;
