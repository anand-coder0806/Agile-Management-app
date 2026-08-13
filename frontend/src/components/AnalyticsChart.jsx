import React from "react";
import { Pie, Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function AnalyticsChart({ todos, darkMode }) {
  const completed = todos.filter((t) => t.completed).length;
  const pending = todos.filter((t) => !t.completed).length;

  const high = todos.filter((t) => t.priority === "High").length;
  const medium = todos.filter((t) => t.priority === "Medium").length;
  const low = todos.filter((t) => t.priority === "Low").length;

  const pieData = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        data: [completed, pending],
        backgroundColor: ["#22c55e", "#f59e0b"],
        borderColor: darkMode ? "#111111" : "#ffffff",
        borderWidth: 2,
      },
    ],
  };

  const barData = {
    labels: ["High", "Medium", "Low"],
    datasets: [
      {
        label: "Tasks",
        data: [high, medium, low],
        backgroundColor: [
          "#ef4444",
          "#f59e0b",
          "#22c55e",
        ],
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: darkMode ? "#ffffff" : "#000000",
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },
    },

    scales: {
      x: {
        ticks: {
          color: darkMode ? "#ffffff" : "#000000",
        },
        grid: {
          color: darkMode
            ? "rgba(255,255,255,0.08)"
            : "rgba(0,0,0,0.08)",
        },
      },

      y: {
        beginAtZero: true,
        ticks: {
          color: darkMode ? "#ffffff" : "#000000",
        },
        grid: {
          color: darkMode
            ? "rgba(255,255,255,0.08)"
            : "rgba(0,0,0,0.08)",
        },
      },
    },
  };

  const cardStyle = darkMode
    ? {
        backgroundColor: "#111111",
        color: "#ffffff",
        border: "1px solid #2c2c2c",
      }
    : {};

  return (
    <div className="row mb-4">

      {/* Pie Chart */}

      <div className="col-lg-6 mb-3">

        <div
          className="card shadow-lg"
          style={cardStyle}
        >

          <div
            className={`card-header ${
              darkMode
                ? "bg-black text-white"
                : "bg-primary text-white"
            }`}
          >
            📊 Task Status
          </div>

          <div
            className="card-body"
            style={{ height: "330px" }}
          >

            <Pie
              data={pieData}
              options={chartOptions}
            />

          </div>

        </div>

      </div>

      {/* Bar Chart */}

      <div className="col-lg-6 mb-3">

        <div
          className="card shadow-lg"
          style={cardStyle}
        >

          <div
            className={`card-header ${
              darkMode
                ? "bg-black text-white"
                : "bg-success text-white"
            }`}
          >
            📈 Priority Analysis
          </div>

          <div
            className="card-body"
            style={{ height: "330px" }}
          >

            <Bar
              data={barData}
              options={chartOptions}
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default AnalyticsChart;