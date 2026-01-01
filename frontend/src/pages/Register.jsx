import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import styles from "./Register.module.css";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState([]);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    try {
      await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      const responseErrors =
        err.response?.data?.errors ||
        (err.response?.data?.message
          ? [{ message: err.response.data.message }]
          : [{ message: "Registration failed. Please try again." }]);
      setErrors(responseErrors);
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h2 className={styles.title}>Create Account</h2>
        <input
          className={styles.input}
          name="name"
          placeholder="Full name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className={styles.input}
          type="email"
          name="email"
          placeholder="Email address"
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
        <button className={styles.registerBtn} type="submit">
          Create Account
        </button>

        {errors.length > 0 &&
          errors.map((e, i) => (
            <p key={i} className={styles.error}>
              {e.message}
            </p>
          ))}

        <p className={styles.footer}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
