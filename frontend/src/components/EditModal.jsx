import React, { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";

function EditModal({ todo, refresh, closeModal, darkMode }) {
  const [formData, setFormData] = useState({
    title: todo.title,
    description: todo.description || "",
    completed: todo.completed,
    priority: todo.priority,
    story_points: todo.story_points,
    status: todo.status,
    assignee: todo.assignee,
    sprint: todo.sprint,
    due_date: todo.due_date || "",
    tags: todo.tags || "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const updateTodo = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Title Required",
      });
      return;
    }

    try {
      await API.put(`/todo/${todo.id}`, formData);

      Swal.fire({
        icon: "success",
        title: "Task Updated Successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      refresh();
      closeModal();
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Unable to update task",
      });
    }
  };

  return (
    <div
      className="modal d-block"
      style={{ background: "rgba(0,0,0,.75)" }}
    >
      <div className="modal-dialog modal-lg">
        <div
          className={`modal-content ${
            darkMode
              ? "bg-black text-white border-secondary"
              : ""
          }`}
        >
          <div
            className={`modal-header ${
              darkMode
                ? "bg-black text-white border-secondary"
                : "bg-primary text-white"
            }`}
          >
            <h5 className="mb-0">✏️ Edit Task</h5>

            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={closeModal}
            ></button>
          </div>

          <form onSubmit={updateTodo}>
            <div
              className={`modal-body ${
                darkMode
                  ? "bg-black text-white"
                  : ""
              }`}
            >
              <div className="mb-3">
                <label className="form-label">
                  Title
                </label>

                <input
                  className={`form-control ${
                    darkMode
                      ? "bg-black text-white border-secondary"
                      : ""
                  }`}
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Description
                </label>

                <textarea
                  rows="3"
                  className={`form-control ${
                    darkMode
                      ? "bg-black text-white border-secondary"
                      : ""
                  }`}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">
                    Priority
                  </label>

                  <select
                    className={`form-select ${
                      darkMode
                        ? "bg-black text-white border-secondary"
                        : ""
                    }`}
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>

                <div className="col-md-4 mb-3">
                  <label className="form-label">
                    Story Points
                  </label>

                  <select
                    className={`form-select ${
                      darkMode
                        ? "bg-black text-white border-secondary"
                        : ""
                    }`}
                    name="story_points"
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
                  <label className="form-label">
                    Status
                  </label>

                  <select
                    className={`form-select ${
                      darkMode
                        ? "bg-black text-white border-secondary"
                        : ""
                    }`}
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option>Todo</option>
                    <option>In Progress</option>
                    <option>Done</option>
                  </select>
                </div>
              </div>

              <div className="row">
                                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Assignee
                  </label>

                  <input
                    className={`form-control ${
                      darkMode
                        ? "bg-black text-white border-secondary"
                        : ""
                    }`}
                    name="assignee"
                    value={formData.assignee}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Sprint
                  </label>

                  <select
                    className={`form-select ${
                      darkMode
                        ? "bg-black text-white border-secondary"
                        : ""
                    }`}
                    name="sprint"
                    value={formData.sprint}
                    onChange={handleChange}
                  >
                    <option>Sprint 1</option>
                    <option>Sprint 2</option>
                    <option>Sprint 3</option>
                  </select>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Due Date
                  </label>

                  <input
                    type="date"
                    className={`form-control ${
                      darkMode
                        ? "bg-black text-white border-secondary"
                        : ""
                    }`}
                    name="due_date"
                    value={formData.due_date}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Tags
                  </label>

                  <input
                    className={`form-control ${
                      darkMode
                        ? "bg-black text-white border-secondary"
                        : ""
                    }`}
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-check">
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
            </div>

            <div
              className={`modal-footer ${
                darkMode
                  ? "bg-black border-secondary"
                  : ""
              }`}
            >
              <button
                type="button"
                className="btn btn-secondary"
                onClick={closeModal}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn btn-success"
              >
                ✅ Update Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditModal;