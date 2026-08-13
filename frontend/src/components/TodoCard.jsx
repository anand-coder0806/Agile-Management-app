import React, { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";
import EditModal from "./EditModal";

import {
  FaTrash,
  FaEdit,
  FaCheckCircle,
  FaClock,
  FaFlag,
  FaUser,
  FaCalendarAlt,
  FaTag,
  FaTasks,
} from "react-icons/fa";

function TodoCard({ todo, refresh, darkMode }) {
  const [showEdit, setShowEdit] = useState(false);

  const deleteTodo = async () => {
    const result = await Swal.fire({
      title: "Delete Task?",
      text: "This action cannot be undone.",
      icon: "warning",

      background: darkMode ? "#111111" : "#ffffff",
      color: darkMode ? "#ffffff" : "#000000",

      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Delete",
    });

    if (!result.isConfirmed) return;

    try {
      await API.delete(`/todo/${todo.id}`);

      Swal.fire({
        icon: "success",
        title: "Deleted Successfully",
        text: "Task Deleted Successfully",

        background: darkMode ? "#111111" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",

        timer: 1500,
        showConfirmButton: false,
      });

      refresh();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Unable to delete task",

        background: darkMode ? "#111111" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
      });
    }
  };

  const priorityColor = {
    High: "danger",
    Medium: "warning",
    Low: "success",
  };

  const statusColor = {
    Todo: "secondary",
    "In Progress": "primary",
    Done: "success",
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const cardStyle = darkMode
    ? {
        background: "#111111",
        color: "#ffffff",
        border: "1px solid #2b2b2b",
        borderRadius: "16px",
      }
    : {};

  const footerStyle = darkMode
    ? {
        background: "#0d0d0d",
        borderTop: "1px solid #2b2b2b",
      }
    : {};
      return (
    <>
      <div
        className="card shadow-lg h-100"
        style={cardStyle}
      >
        <div className="card-body">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h5 className="fw-bold mb-0">
              {todo.title}
            </h5>

            <span className="badge bg-dark">
              #{todo.id}
            </span>

          </div>

          <p
            style={{
              color: darkMode ? "#d1d5db" : "#6c757d",
            }}
          >
            {todo.description || "No Description"}
          </p>

          <div className="mb-3">

            <span
              className={`badge bg-${
                priorityColor[todo.priority] || "secondary"
              } me-2`}
            >
              <FaFlag className="me-1" />
              {todo.priority}
            </span>

            <span className="badge bg-success me-2">
              ⭐ {todo.story_points} SP
            </span>

            <span
              className={`badge bg-${
                statusColor[todo.status] || "secondary"
              }`}
            >
              {todo.status}
            </span>

          </div>

          <p className="mb-2">
            <FaUser className="me-2 text-info" />
            <strong>Assignee :</strong>{" "}
            {todo.assignee || "-"}
          </p>

          <p className="mb-2">
            <FaTasks className="me-2 text-success" />
            <strong>Sprint :</strong>{" "}
            {todo.sprint || "-"}
          </p>

          <p className="mb-2">
            <FaCalendarAlt className="me-2 text-danger" />
            <strong>Due :</strong>{" "}
            {formatDate(todo.due_date)}
          </p>

          <p className="mb-3">
            <FaTag className="me-2 text-warning" />
            <strong>Tags :</strong>{" "}
            {todo.tags || "-"}
          </p>

          {todo.completed ? (
            <span className="badge bg-success">
              <FaCheckCircle className="me-1" />
              Completed
            </span>
          ) : (
            <span className="badge bg-warning text-dark">
              <FaClock className="me-1" />
              Pending
            </span>
          )}

          {todo.created_at && (
            <p
              className="small mt-3 mb-0"
              style={{
                color: darkMode ? "#9ca3af" : "#6c757d",
              }}
            >
              Created : {formatDate(todo.created_at)}
            </p>
          )}

        </div>

        <div
          className="card-footer d-flex justify-content-between"
          style={footerStyle}
        >

          <button
            className="btn btn-primary px-4"
            onClick={() => setShowEdit(true)}
          >
            <FaEdit className="me-1" />
            Edit
          </button>

          <button
            className="btn btn-danger px-4"
            onClick={deleteTodo}
          >
            <FaTrash className="me-1" />
            Delete
          </button>

        </div>

      </div>

      {showEdit && (
        <EditModal
          todo={todo}
          refresh={refresh}
          closeModal={() => setShowEdit(false)}
          darkMode={darkMode}
        />
      )}
    </>
  );
}

export default TodoCard;