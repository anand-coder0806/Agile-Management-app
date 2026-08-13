import React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import Swal from "sweetalert2";

function CalendarView({ todos, darkMode }) {

  const events = todos
    .filter((todo) => todo.due_date)
    .map((todo) => ({
      id: String(todo.id),
      title: todo.title,
      date: todo.due_date,

      backgroundColor:
        todo.priority === "High"
          ? "#ef4444"
          : todo.priority === "Medium"
          ? "#f59e0b"
          : "#22c55e",

      borderColor:
        todo.priority === "High"
          ? "#ef4444"
          : todo.priority === "Medium"
          ? "#f59e0b"
          : "#22c55e",

      textColor: "#ffffff",

      extendedProps: {
        description: todo.description,
        priority: todo.priority,
        status: todo.status,
        assignee: todo.assignee,
        sprint: todo.sprint,
        story_points: todo.story_points,
        tags: todo.tags,
      },
    }));

  const handleEventClick = (info) => {

    const task = info.event;

    Swal.fire({
      title: task.title,

      html: `
        <p><b>Description:</b> ${task.extendedProps.description || "-"}</p>
        <p><b>Priority:</b> ${task.extendedProps.priority}</p>
        <p><b>Status:</b> ${task.extendedProps.status}</p>
        <p><b>Story Points:</b> ${task.extendedProps.story_points}</p>
        <p><b>Assignee:</b> ${task.extendedProps.assignee}</p>
        <p><b>Sprint:</b> ${task.extendedProps.sprint}</p>
        <p><b>Tags:</b> ${task.extendedProps.tags || "-"}</p>
      `,

      icon: "info",

      background: darkMode ? "#111111" : "#ffffff",

      color: darkMode ? "#ffffff" : "#000000",

      confirmButtonColor: "#0d6efd",
    });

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
            : "bg-dark text-white"
        }`}
      >
        <h4 className="mb-0">
          📅 Project Calendar
        </h4>
      </div>

      <div
        className={`calendar-wrapper ${
          darkMode ? "calendar-dark" : "calendar-light"
        }`}
      >
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          events={events}
          height="700px"
          eventClick={handleEventClick}
          dayMaxEvents={true}
          fixedWeekCount={false}
          expandRows={true}
          displayEventTime={false}
          headerToolbar={{
            left: "title",
            center: "",
            right: "today prev,next",
          }}
        />
      </div>
    </div>
  );
}

export default CalendarView;