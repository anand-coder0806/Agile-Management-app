import React from "react";
import { saveAs } from "file-saver";
import Swal from "sweetalert2";

function ExportCSV({ todos, darkMode }) {
  const exportCSV = () => {
    if (todos.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "No Tasks",
        text: "No tasks available to export.",
      });
      return;
    }

    const headers = [
      "ID",
      "Title",
      "Description",
      "Priority",
      "Story Points",
      "Status",
      "Assignee",
      "Sprint",
      "Due Date",
      "Tags",
      "Completed",
      "Created At",
      "Updated At",
    ];

    const rows = todos.map((todo) => [
      todo.id,
      `"${todo.title}"`,
      `"${todo.description || ""}"`,
      todo.priority,
      todo.story_points,
      todo.status,
      todo.assignee,
      todo.sprint,
      todo.due_date || "",
      `"${todo.tags || ""}"`,
      todo.completed ? "Yes" : "No",
      todo.created_at
        ? new Date(todo.created_at).toLocaleString()
        : "",
      todo.updated_at
        ? new Date(todo.updated_at).toLocaleString()
        : "",
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const today = new Date().toISOString().split("T")[0];

    saveAs(blob, `Tasks_${today}.csv`);

    Swal.fire({
      icon: "success",
      title: "Export Successful",
      text: "CSV file downloaded successfully.",
      timer: 1500,
      showConfirmButton: false,
    });
  };

  return (
    <button
      className={`btn ${
        darkMode ? "btn-outline-success" : "btn-success"
      }`}
      onClick={exportCSV}
    >
      📤 Export CSV
    </button>
  );
}

export default ExportCSV;