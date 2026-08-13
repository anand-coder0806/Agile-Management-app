import React, { useEffect, useState } from "react";
import API from "../services/api";

import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

import AnalyticsChart from "./AnalyticsChart";
import KanbanBoard from "./KanbanBoard";
import CalendarView from "./CalendarView";
import BurndownChart from "./BurndownChart";
import VelocityChart from "./VelocityChart";
import ExportCSV from "./ExportCSV";
import ExportPDF from "./ExportPDF";

function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("latest");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  const loadTodos = async () => {
    try {
      const res = await API.get("/todo");
      setTodos(res.data);
    } catch (error) {
      console.error("Error loading todos", error);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const filteredTodos = todos
    .filter((todo) => {
      const matchSearch =
        todo.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        (todo.description || "")
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchPriority =
        priorityFilter === "All"
          ? true
          : todo.priority === priorityFilter;

      const matchStatus =
        statusFilter === "All"
          ? true
          : todo.status === statusFilter;

      return (
        matchSearch &&
        matchPriority &&
        matchStatus
      );
    })
    .sort((a, b) => {
      switch (sort) {
        case "priority":
          const order = {
            High: 1,
            Medium: 2,
            Low: 3,
          };
          return order[a.priority] - order[b.priority];

        case "story":
          return (
            Number(b.story_points) -
            Number(a.story_points)
          );

        case "oldest":
          return (
            new Date(a.created_at) -
            new Date(b.created_at)
          );

        case "latest":
        default:
          return (
            new Date(b.created_at) -
            new Date(a.created_at)
          );
      }
    });

  const cardClass = darkMode
    ? "bg-dark text-white border-secondary"
    : "";

  const inputClass = darkMode
    ? "bg-dark text-white border-secondary"
    : "";

  return (
    <div
      className={`container-fluid py-4 ${
        darkMode
          ? "bg-black text-white min-vh-100"
          : ""
      }`}
    >
      {/* Dashboard Cards */}
      <div className="row mb-4">

        <div className="col-md-4 mb-3">
          <div className={`card shadow border-primary ${cardClass}`}>
            <div className="card-body text-center">
              <h5>Total Tasks</h5>
              <h2>{todos.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className={`card shadow border-success ${cardClass}`}>
            <div className="card-body text-center">
              <h5>Completed</h5>
              <h2>{todos.filter((t) => t.completed).length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className={`card shadow border-warning ${cardClass}`}>
            <div className="card-body text-center">
              <h5>Pending</h5>
              <h2>{todos.filter((t) => !t.completed).length}</h2>
            </div>
          </div>
        </div>

      </div>

      {/* Dark Mode Button */}
      <div className="d-flex justify-content-end mb-3">
        <button
          className={`btn ${
            darkMode ? "btn-light" : "btn-dark"
          }`}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Export Buttons */}
      <div className="d-flex gap-2 mb-4">
        <ExportCSV todos={filteredTodos} />
        <ExportPDF todos={filteredTodos} />
      </div>

      {/* Search + Filter + Sort */}
      <div className="row mb-4">

        <div className="col-md-3 mb-2">
          <input
            type="text"
            className={`form-control ${inputClass}`}
            placeholder="Search by Title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3 mb-2">
          <select
            className={`form-select ${inputClass}`}
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="col-md-3 mb-2">
          <select
            className={`form-select ${inputClass}`}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Todo">Todo</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>

        <div className="col-md-3 mb-2">
          <select
            className={`form-select ${inputClass}`}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="latest">Latest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">Priority Wise</option>
            <option value="story">Story Points</option>
          </select>
        </div>

      </div>
            {/* Analytics */}
      

      {/* Due Today Widgets */}
      <div className="row my-4">

        <div className="col-md-4 mb-3">
          <div className={`card shadow border-danger ${cardClass}`}>
            <div className="card-body text-center">
              <h5>📅 Due Today</h5>
              <h2>
                {
                  todos.filter((todo) => {
                    if (!todo.due_date) return false;

                    const today = new Date()
                      .toISOString()
                      .split("T")[0];

                    return todo.due_date === today;
                  }).length
                }
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className={`card shadow border-warning ${cardClass}`}>
            <div className="card-body text-center">
              <h5>⚠️ Overdue</h5>
              <h2>
                {
                  todos.filter((todo) => {
                    if (!todo.due_date || todo.completed)
                      return false;

                    const today = new Date()
                      .toISOString()
                      .split("T")[0];

                    return todo.due_date < today;
                  }).length
                }
              </h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className={`card shadow border-success ${cardClass}`}>
            <div className="card-body text-center">
              <h5>✅ Completed</h5>
              <h2>
                {
                  todos.filter((todo) => todo.completed)
                    .length
                }
              </h2>
            </div>
          </div>
        </div>

      </div>

      <AnalyticsChart
  todos={filteredTodos}
  darkMode={darkMode}
/>

<TodoForm
  refresh={loadTodos}
  darkMode={darkMode}
/>

<TodoList
  todos={filteredTodos}
  refresh={loadTodos}
  darkMode={darkMode}
/>

<KanbanBoard
  todos={filteredTodos}
  refresh={loadTodos}
  darkMode={darkMode}
/>

<CalendarView
  todos={filteredTodos}
  darkMode={darkMode}
/>

<BurndownChart
  todos={filteredTodos}
  darkMode={darkMode}
/>

<VelocityChart
  todos={filteredTodos}
  darkMode={darkMode}
/>

    </div>
  );
}

export default Dashboard;