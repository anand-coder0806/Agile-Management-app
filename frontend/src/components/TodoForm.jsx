import React, { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";

function TodoForm({ refresh, darkMode }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    completed: false,
    priority: "Medium",
    story_points: 1,
    status: "Todo",
    assignee: "Unassigned",
    sprint: "Sprint 1",
    due_date: "",
    tags: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Title Required",
        text: "Please enter task title",
      });
      return;
    }

    try {
      await API.post("/todo", formData);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Task Added Successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      setFormData({
        title: "",
        description: "",
        completed: false,
        priority: "Medium",
        story_points: 1,
        status: "Todo",
        assignee: "Unassigned",
        sprint: "Sprint 1",
        due_date: "",
        tags: "",
      });

      refresh();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Unable to create task",
      });
    }
  };

  return (
    <div
      className={`card shadow mb-4 ${
        darkMode
          ? "bg-black text-white border-secondary"
          : ""
      }`}
    >
      <div
        className={`card-header ${
          darkMode
            ? "bg-black text-white border-secondary"
            : "bg-primary text-white"
        }`}
      >
        <h4 className="mb-0">➕ Add New Task</h4>
      </div>

      <div
        className={`card-body ${
          darkMode ? "bg-black text-white" : ""
        }`}
      >
        <form onSubmit={handleSubmit}>
          {/* Title */}

          <div className="mb-3">
            <label className="form-label">Title</label>

            <input
              type="text"
              name="title"
              className={`form-control ${
                darkMode
                  ? "bg-black text-white border-secondary"
                  : ""
              }`}
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          {/* Description */}

          <div className="mb-3">
            <label className="form-label">Description</label>

            <textarea
              name="description"
              rows="3"
              className={`form-control ${
                darkMode
                  ? "bg-black text-white border-secondary"
                  : ""
              }`}
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Priority / Story Points / Status */}

          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Priority</label>

              <select
                name="priority"
                className={`form-select ${
                  darkMode
                    ? "bg-black text-white border-secondary"
                    : ""
                }`}
                value={formData.priority}
                onChange={handleChange}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Story Points</label>

              <select
                name="story_points"
                className={`form-select ${
                  darkMode
                    ? "bg-black text-white border-secondary"
                    : ""
                }`}
                value={formData.story_points}
                onChange={handleChange}
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
                <option value={5}>5</option>
                <option value={8}>8</option>
                <option value={13}>13</option>
              </select>
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Status</label>

              <select
                name="status"
                className={`form-select ${
                  darkMode
                    ? "bg-black text-white border-secondary"
                    : ""
                }`}
                value={formData.status}
                onChange={handleChange}
              >
                <option>Todo</option>
                <option>In Progress</option>
                <option>Done</option>
              </select>
            </div>
          </div>

          {/* Assignee / Sprint */}
                    <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Assignee</label>

              <input
                type="text"
                name="assignee"
                className={`form-control ${
                  darkMode
                    ? "bg-black text-white border-secondary"
                    : ""
                }`}
                value={formData.assignee}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Sprint</label>

              <select
                name="sprint"
                className={`form-select ${
                  darkMode
                    ? "bg-black text-white border-secondary"
                    : ""
                }`}
                value={formData.sprint}
                onChange={handleChange}
              >
                <option>Sprint 1</option>
                <option>Sprint 2</option>
                <option>Sprint 3</option>
              </select>
            </div>
          </div>

          {/* Due Date / Tags */}

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Due Date</label>

              <input
                type="date"
                name="due_date"
                className={`form-control ${
                  darkMode
                    ? "bg-black text-white border-secondary"
                    : ""
                }`}
                value={formData.due_date}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Tags</label>

              <input
                type="text"
                name="tags"
                placeholder="React, FastAPI"
                className={`form-control ${
                  darkMode
                    ? "bg-black text-white border-secondary"
                    : ""
                }`}
                value={formData.tags}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Completed */}

          <div className="form-check mb-4">
            <input
              type="checkbox"
              className="form-check-input"
              name="completed"
              checked={formData.completed}
              onChange={handleChange}
            />

            <label
              className={`form-check-label ${
                darkMode ? "text-white" : ""
              }`}
            >
              Completed
            </label>
          </div>

          <button className="btn btn-success w-100 fw-bold">
            ➕ Add Task
          </button>
        </form>
      </div>
    </div>
  );
}

export default TodoForm;