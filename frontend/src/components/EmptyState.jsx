import React from "react";
import { FaClipboardList } from "react-icons/fa";

function EmptyState({ darkMode }) {
  return (
    <div
      className={`card shadow mt-5 ${
        darkMode
          ? "bg-black text-white border-secondary"
          : ""
      }`}
    >
      <div
        className={`card-body text-center p-5 ${
          darkMode ? "bg-black text-white" : ""
        }`}
      >
        <FaClipboardList
          size={80}
          color={darkMode ? "#ffffff" : "#0d6efd"}
        />

        <h3 className="mt-4 fw-bold">
          No Tasks Found
        </h3>

        <p
          className={
            darkMode
              ? "text-light"
              : "text-muted"
          }
        >
          Create your first task to get started.
        </p>
      </div>
    </div>
  );
}

export default EmptyState;