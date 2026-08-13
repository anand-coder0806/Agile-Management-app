import React from "react";
import { FaSearch } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <div className="card shadow-sm mb-3 border-0">
      <div className="card-body">

        <div className="input-group input-group-lg">

          <span className="input-group-text bg-primary text-white">
            <FaSearch />
          </span>

          <input
            type="text"
            className="form-control"
            placeholder="Search by Title, Description, Assignee or Tags..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>
    </div>
  );
}

export default SearchBar;