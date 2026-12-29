import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("my_tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [dayType, setDayType] = useState("weekday");
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("my_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Task title is required");
      return;
    }
    if (title.trim().length > 80) {
      setError("Task title must be under 80 characters");
      return;
    }

    const newTask = {
      id: Date.now(),
      todo: title.trim(),
      dayType,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTitle("");
    setError("");
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const weekdayTasks = tasks.filter((t) => t.dayType === "weekday");
  const weekendTasks = tasks.filter((t) => t.dayType === "weekend");

  return (
    <div className="tasks-page">
      <h1>My Tasks ({user?.firstName || user?.username || "User"})</h1>

      <form onSubmit={handleAddTask} style={{ margin: "1.5rem 0" }}>
        <input
          type="text"
          placeholder="Add a new personal task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={dayType} onChange={(e) => setDayType(e.target.value)}>
          <option value="weekday">Weekdays (Sun–Thu)</option>
          <option value="weekend">Weekend (Fri–Sat)</option>
        </select>
        <button type="submit">Add Task</button>
        {error && <p className="error">{error}</p>}
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        <section>
          <h2>Weekdays (Sun–Thu)</h2>
          {weekdayTasks.length === 0 ? (
            <p>No weekday tasks yet.</p>
          ) : (
            <ul>
              {weekdayTasks.map((task) => (
                <li key={task.id} style={{ marginBottom: "0.5rem" }}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                  />
                  <span style={{ textDecoration: task.completed ? "line-through" : "none", margin: "0 0.5rem" }}>
                    {task.todo}
                  </span>
                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2>Weekend (Fri–Sat)</h2>
          {weekendTasks.length === 0 ? (
            <p>No weekend tasks yet.</p>
          ) : (
            <ul>
              {weekendTasks.map((task) => (
                <li key={task.id} style={{ marginBottom: "0.5rem" }}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleComplete(task.id)}
                  />
                  <span style={{ textDecoration: task.completed ? "line-through" : "none", margin: "0 0.5rem" }}>
                    {task.todo}
                  </span>
                  <button onClick={() => deleteTask(task.id)}>Delete</button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
