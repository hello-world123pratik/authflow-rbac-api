import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/api";
import { setToken } from "../auth/auth"; // helper to save JWT and user info
import styles from "./Login.module.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", form);

      setToken(res.data.token, res.data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h2 className={styles.title}>Welcome Back</h2>
        <p className={styles.subtitle}>
          Log in to your account to access your dashboard.
        </p>

        <input
          className={styles.input}
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          className={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button className={styles.loginBtn} type="submit">
          Login
        </button>

        {error && <p className={styles.error}>{error}</p>}

        <p className={styles.footer}>
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
