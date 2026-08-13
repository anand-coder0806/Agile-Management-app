import React from "react";

function Filter({ filter, setFilter }) {
  return (
    <div className="card shadow-sm border-0 mb-4">

      <div className="card-body d-flex flex-wrap gap-2">

        <button
          className={
            filter === "all"
              ? "btn btn-primary"
              : "btn btn-outline-primary"
          }
          onClick={() => setFilter("all")}
        >
          📋 All Tasks
        </button>

        <button
          className={
            filter === "completed"
              ? "btn btn-success"
              : "btn btn-outline-success"
          }
          onClick={() => setFilter("completed")}
        >
          ✅ Completed
        </button>

        <button
          className={
            filter === "pending"
              ? "btn btn-warning"
              : "btn btn-outline-warning"
          }
          onClick={() => setFilter("pending")}
        >
          ⏳ Pending
        </button>

      </div>

    </div>
  );
}

export default Filter;