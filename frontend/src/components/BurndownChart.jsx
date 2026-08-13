import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function BurndownChart({ todos, darkMode }) {

  const totalStoryPoints = todos.reduce(
    (sum, task) => sum + Number(task.story_points || 0),
    0
  );

  const completedStoryPoints = todos
    .filter((task) => task.completed)
    .reduce(
      (sum, task) => sum + Number(task.story_points || 0),
      0
    );

  const remaining = totalStoryPoints - completedStoryPoints;

  const data = {
    labels: [
      "Sprint Start",
      "Current",
      "Sprint End",
    ],

    datasets: [
      {
        label: "Ideal Burndown",
        data: [
          totalStoryPoints,
          totalStoryPoints / 2,
          0,
        ],
        borderColor: "#3b82f6",
        backgroundColor: "#3b82f6",
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
      },

      {
        label: "Actual Remaining",
        data: [
          totalStoryPoints,
          remaining,
          remaining,
        ],
        borderColor: "#ef4444",
        backgroundColor: "#ef4444",
        borderWidth: 3,
        tension: 0.4,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: darkMode ? "#ffffff" : "#000000",
          font: {
            size: 13,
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
    <div
      className="card shadow-lg mt-5"
      style={cardStyle}
    >

      <div
        className={`card-header ${
          darkMode
            ? "bg-black text-white"
            : "bg-danger text-white"
        }`}
      >
        <h4 className="mb-0">
          📉 Sprint Burndown Chart
        </h4>
      </div>

      <div
        className="card-body"
        style={{ height: "360px" }}
      >
        <Line
          data={data}
          options={options}
        />
      </div>

    </div>
  );
}

export default BurndownChart;