import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function VelocityChart({ todos, darkMode }) {

  const sprintMap = {};

  todos.forEach((todo) => {
    const sprint = todo.sprint || "No Sprint";

    if (!sprintMap[sprint]) {
      sprintMap[sprint] = 0;
    }

    if (todo.completed || todo.status === "Done") {
      sprintMap[sprint] += Number(todo.story_points || 0);
    }
  });

  const labels = Object.keys(sprintMap);
  const values = Object.values(sprintMap);

  const colors = [
    "#3b82f6",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
    "#f97316",
    "#14b8a6",
    "#6366f1",
    "#84cc16",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Completed Story Points",
        data: values,
        backgroundColor: colors.slice(0, labels.length),
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      title: {
        display: true,
        text: "Sprint Velocity",
        color: darkMode ? "#ffffff" : "#000000",
        font: {
          size: 20,
          weight: "bold",
        },
      },

      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.raw} Story Points`,
        },
      },
    },

    scales: {
      x: {
        ticks: {
          color: darkMode ? "#ffffff" : "#000000",
        },

        title: {
          display: true,
          text: "Sprint",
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
          stepSize: 1,
          color: darkMode ? "#ffffff" : "#000000",
        },

        title: {
          display: true,
          text: "Story Points",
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
            : "bg-success text-white"
        }`}
      >
        <h4 className="mb-0">
          🚀 Sprint Velocity Chart
        </h4>
      </div>

      <div
        className="card-body"
        style={{ height: "360px" }}
      >
        <Bar
          data={data}
          options={options}
        />
      </div>

    </div>
  );
}

export default VelocityChart;