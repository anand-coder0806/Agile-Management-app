import React, { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [todos, setTodos] = useState([]);

  const loadData = async () => {
    try {
      const usersRes = await API.get("/todo/admin/users");
      const todosRes = await API.get("/todo");

      setUsers(usersRes.data);
      setTodos(todosRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="container mt-4">

      <h2 className="mb-4">
        Admin Dashboard
      </h2>

      <div className="row mb-4">

        <div className="col-md-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Total Users</h5>
              <h2>{users.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Total Tasks</h5>
              <h2>{todos.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Completed</h5>
              <h2>{todos.filter(t => t.completed).length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center">
            <div className="card-body">
              <h5>Pending</h5>
              <h2>{todos.filter(t => !t.completed).length}</h2>
            </div>
          </div>
        </div>

      </div>

      <h4>Users</h4>

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>

          {users.map(user => (

            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default AdminDashboard;