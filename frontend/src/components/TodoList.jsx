import React from "react";
import TodoCard from "./TodoCard";
import EmptyState from "./EmptyState";

function TodoList({ todos, refresh, darkMode }) {
  if (todos.length === 0) {
    return <EmptyState darkMode={darkMode} />;
  }

  return (
    <div className="mt-4">
      <div className="row">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="col-xl-4 col-lg-6 col-md-6 mb-4"
          >
            <TodoCard
              todo={todo}
              refresh={refresh}
              darkMode={darkMode}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;