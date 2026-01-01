import { useState } from "react";
import { getUserFromToken } from "../auth/auth";
import styles from "./TaskItem.module.css";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const user = getUserFromToken();
  const ownerId = typeof task.owner === "object" ? task.owner._id : task.owner;
  const canEdit = ownerId === user.id || user.role === "admin";

  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState({
    title: task.title,
    description: task.description,
    completed: task.completed,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditedTask({
      ...editedTask,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    onUpdate({ ...task, ...editedTask });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTask({
      title: task.title,
      description: task.description,
      completed: task.completed,
    });
    setIsEditing(false);
  };

  return (
    <div
      className={`${styles.card} ${
        task.completed ? styles.completed : styles.pending
      } ${isEditing ? styles.editing : ""}`}
    >
      <div className={styles.content}>
        {isEditing ? (
          <>
            <input
              className={styles.input}
              name="title"
              value={editedTask.title}
              onChange={handleChange}
            />

            <textarea
              className={styles.input}
              name="description"
              value={editedTask.description}
              onChange={handleChange}
            />

            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="completed"
                checked={editedTask.completed}
                onChange={handleChange}
              />
              Completed
            </label>
          </>
        ) : (
          <>
            <div className={styles.title}>{task.title}</div>
            <div className={styles.description}>{task.description}</div>

            <span
              className={`${styles.status} ${
                task.completed ? styles.done : styles.todo
              }`}
            >
              {task.completed ? "Done" : "Pending"}
            </span>
          </>
        )}
      </div>

      {canEdit && (
        <div className={styles.actions}>
          {isEditing ? (
            <>
              <button className={styles.toggleBtn} onClick={handleSave}>
                Save
              </button>
              <button className={styles.deleteBtn} onClick={handleCancel}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className={styles.toggleBtn}
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
              <button
                className={styles.deleteBtn}
                onClick={() => onDelete(task)}
              >
                Delete
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
