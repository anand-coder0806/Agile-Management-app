import React from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import API from "../services/api";

function KanbanBoard({ todos, refresh, darkMode }) {
  const columns = {
    Todo: todos.filter((t) => t.status === "Todo"),
    "In Progress": todos.filter(
      (t) => t.status === "In Progress"
    ),
    Done: todos.filter((t) => t.status === "Done"),
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const source = result.source.droppableId;
    const destination = result.destination.droppableId;

    if (source === destination) return;

    const task = columns[source][result.source.index];

    try {
      await API.patch(`/${task.id}/status`, {
        status: destination,
      });

      refresh();
    } catch (err) {
      console.log(err);
      alert("Unable to update task.");
    }
  };

  const boardStyle = {
    backgroundColor: darkMode ? "#111111" : "#ffffff",
    color: darkMode ? "#ffffff" : "#000000",
    border: darkMode
      ? "1px solid #333333"
      : "1px solid #dee2e6",
    borderRadius: "18px",
  };

  const bodyStyle = {
    backgroundColor: darkMode
      ? "#1a1a1a"
      : "#f8f9fa",
    minHeight: "520px",
    transition: "0.3s",
  };

  const taskStyle = {
    backgroundColor: darkMode
      ? "#222222"
      : "#ffffff",
    color: darkMode ? "#ffffff" : "#000000",
    border: darkMode
      ? "1px solid #333333"
      : "1px solid #dee2e6",
    borderRadius: "14px",
  };

  return (
    <div className="mt-5">

      <h3
        className="fw-bold mb-4"
        style={{
          color: darkMode
            ? "#ffffff"
            : "#1e293b",
        }}
      >
        📋 Agile Kanban Board
      </h3>

      <DragDropContext onDragEnd={onDragEnd}>

        <div className="row">

          {Object.keys(columns).map((column) => (

            <div
              className="col-lg-4 mb-4"
              key={column}
            >

              <div
                className="card shadow-lg h-100"
                style={boardStyle}
              >

                <div
                  className={`card-header ${
                    darkMode
                      ? "bg-black text-white"
                      : "bg-primary text-white"
                  }`}
                >

                  <div className="d-flex justify-content-between align-items-center">

                    <strong>{column}</strong>

                    <span className="badge bg-warning text-dark rounded-pill px-3 py-2">
                      {columns[column].length}
                    </span>

                  </div>

                </div>

                <Droppable droppableId={column}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="card-body"
                      style={bodyStyle}
                    >
                      {columns[column].map((todo, index) => (
                        <Draggable
                          key={todo.id}
                          draggableId={String(todo.id)}
                          index={index}
                        >
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="card mb-3 shadow-sm"
                              style={{
                                ...taskStyle,
                                ...provided.draggableProps.style,
                              }}
                            >
                              <div className="card-body">
                                <h6
                                  className="fw-bold"
                                  style={{
                                    color: darkMode ? "#fff" : "#212529",
                                  }}
                                >
                                  {todo.title}
                                </h6>

                                <small
                                  style={{
                                    color: darkMode ? "#bfbfbf" : "#6c757d",
                                  }}
                                >
                                  {todo.description || "No Description"}
                                </small>

                                <hr
                                  style={{
                                    borderColor: darkMode ? "#444" : "#dee2e6",
                                  }}
                                />

                                <div className="d-flex flex-wrap gap-2">
                                  <span
                                    className={`badge ${
                                      todo.priority === "High"
                                        ? "bg-danger"
                                        : todo.priority === "Medium"
                                        ? "bg-warning text-dark"
                                        : "bg-success"
                                    }`}
                                  >
                                    {todo.priority}
                                  </span>

                                  <span className="badge bg-primary">
                                    ⭐ {todo.story_points}
                                  </span>

                                  {todo.assignee && (
                                    <span className="badge bg-info text-dark">
                                      👤 {todo.assignee}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}

                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}

export default KanbanBoard;