import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../api/api";
import Navbar from "../components/Navbar";
import { getUserFromToken } from "../auth/auth";
import styles from "./Users.module.css";

export default function Users() {
  // 🔹 Hooks must always come first
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  // 🔹 Get currentUser from token
  const [currentUser] = useState(getUserFromToken());

  // 🔹 Load users safely inside useEffect
  useEffect(() => {
    const fetchUsers = async () => {
      if (currentUser?.role !== "admin") return; // Only admins load users
      try {
        const res = await api.get("/users");
        setUsers(res.data);
      } catch {
        setError("Failed to load users");
      }
    };

    fetchUsers();
  }, [currentUser]);

  // 🔹 Admin actions
  const createAdmin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/users/create-admin", form);
      setForm({ name: "", email: "", password: "" });

      // Reload users after creation
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create admin");
    }
  };

  const deleteUser = async (id) => {
    try {
      await api.delete(`/users/${id}`);
      const res = await api.get("/users");
      setUsers(res.data);
    } catch {
      setError("Failed to delete user");
    }
  };

  // 🔒 Redirect non-admins
  if (!currentUser || currentUser.role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  return (
    <>
      <Navbar />
      <main className={styles.container}>
        <h2>All Users</h2>
        {error && <p className={styles.error}>{error}</p>}

        <form className={styles.adminForm} onSubmit={createAdmin}>
          <h3>Create Admin</h3>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button>Create Admin</button>
        </form>

        <ul className={styles.list}>
          {users.map((u) => (
            <li key={u._id} className={styles.userCard}>
              <span>{u.name}</span> ({u.role})
              {u.role !== "admin" && (
                <button onClick={() => deleteUser(u._id)}>Delete</button>
              )}
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
