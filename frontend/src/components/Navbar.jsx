import React from "react";
import {
  FaTasks,
  FaChartLine,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { username, logout } = useAuth();

  const handleLogout = () => {
    Swal.fire({
      title: "Logout?",
      text: "Are you sure you want to logout?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        logout();

        Swal.fire({
          icon: "success",
          title: "Logged Out",
          text: "You have been logged out successfully",
          timer: 1200,
          showConfirmButton: false,
        });

        navigate("/login");
      }
    });
  };

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        background:
          "linear-gradient(90deg,#2563eb,#4f46e5,#7c3aed)",
      }}
    >
      <div className="container">

        {/* Logo / Title */}
        <h3
          className="text-white fw-bold mb-0"
          style={{ letterSpacing: "1px" }}
        >
          <FaTasks className="me-2" />
          Agile Task Manager
        </h3>

        <div className="d-flex align-items-center">

          {/* Productivity */}
          <div className="text-white me-4 d-none d-md-block">
            <FaChartLine className="me-2" />
            Productivity Dashboard
          </div>

          {/* Username */}
          <div className="text-white me-3 d-flex align-items-center">
            <FaUserCircle size={28} />

            <span className="ms-2 fw-semibold">
              {username || "User"}
            </span>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="btn btn-light btn-sm fw-semibold"
          >
            <FaSignOutAlt className="me-1" />
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;