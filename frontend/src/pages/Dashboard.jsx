import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import TaskItem from "../components/TaskItem";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get("/tasks");
        setTasks(res.data);
      } catch {
        setError("Failed to load tasks");
      }
    };

    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/tasks", form);
      setForm({ title: "", description: "" });

      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      setError("Failed to add task");
    }
  };

  const updateTask = async (updatedTask) => {
    try {
      await api.put(`/tasks/${updatedTask._id}`, {
        title: updatedTask.title,
        description: updatedTask.description,
        completed: updatedTask.completed,
      });

      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      setError("Failed to update task");
    }
  };

  const deleteTask = async (task) => {
    try {
      await api.delete(`/tasks/${task._id}`);

      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch {
      setError("Failed to delete task");
    }
  };

  return (
    <>
      <Navbar />

      <main className={styles.container}>
        {/* CREATE TASK CARD */}
        <section className={styles.card}>
          <h2 className={styles.heading}>Create Task</h2>

          <form className={styles.form} onSubmit={addTask}>
            <input
              className={styles.input}
              placeholder="Task title"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              required
            />

            <input
              className={styles.input}
              placeholder="Description (optional)"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <button className={styles.addBtn}>Add Task</button>
          </form>

          {error && <p className={styles.error}>{error}</p>}
        </section>

        {/* TASK LIST */}
        <section className={styles.list}>
          {tasks.length === 0 ? (
            <p className={styles.empty}>No tasks yet</p>
          ) : (
            tasks.map((t) => (
              <TaskItem
                key={t._id}
                task={t}
                onUpdate={updateTask}
                onDelete={deleteTask}
              />
            ))
          )}
        </section>
      </main>
    </>
  );
}
