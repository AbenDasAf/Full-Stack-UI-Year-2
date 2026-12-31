import React, { useState, useEffect } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useAuth } from "../../context/AuthContext";
import { useFavorites } from "../../context/FavoritesContext";

const DUMMY_TODOS_BASE = "https://dummyjson.com" + "/todos";

export default function Tasks() {
  const { user } = useAuth();
  const { toggleFavorite, isFavorite } = useFavorites();

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("my_tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Add form state
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState(dayjs());
  const [dayType, setDayType] = useState(() => {
    const day = dayjs().day();
    return day === 5 || day === 6 ? "weekend" : "weekday";
  });
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDueDate, setEditDueDate] = useState(dayjs());
  const [editDayType, setEditDayType] = useState("weekday");
  const [editError, setEditError] = useState("");

  useEffect(() => {
    localStorage.setItem("my_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Keep pinned task metadata synced in FavoritesContext
  const syncFavoriteIfPinned = (updatedTask) => {
    if (isFavorite(updatedTask.id)) {
      const payload = { ...updatedTask, isPersonal: true };
      toggleFavorite(payload);
      toggleFavorite(payload);
    }
  };

  const handleDateChange = (newValue) => {
    setDueDate(newValue);
    if (newValue && newValue.isValid()) {
      const dayOfWeek = newValue.day(); // 0=Sun..4=Thu, 5=Fri, 6=Sat
      setDayType(dayOfWeek === 5 || dayOfWeek === 6 ? "weekend" : "weekday");
    }
  };

  // 1. CREATE: POST /todos/add + LocalStorage Hybrid Sync
  const handleAddTask = async (e) => {
    e.preventDefault();

    // Client-side validation before sending API request
    if (!title.trim()) {
      setError("Task title is required");
      return;
    }
    if (title.trim().length < 2) {
      setError("Task title must be at least 2 characters");
      return;
    }
    if (title.trim().length > 80) {
      setError("Task title must be under 80 characters");
      return;
    }
    if (!["weekday", "weekend"].includes(dayType)) {
      setError("Please select a valid day classification");
      return;
    }
    if (!dueDate || !dueDate.isValid()) {
      setError("Please select a valid date");
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      await axios.post(DUMMY_TODOS_BASE + "/add", {
        todo: title.trim(),
        completed: false,
        userId: user?.id || 1,
      });
    } catch (err) {
      // Fallback gracefully if offline/mock endpoint fails
      console.warn("DummyJSON POST fallback:", err.message);
    } finally {
      const newTask = {
        id: Date.now(),
        todo: title.trim(),
        dueDate: dueDate.format("YYYY-MM-DD"),
        dayType,
        completed: false,
        isPersonal: true,
      };

      setTasks((prev) => [newTask, ...prev]);
      setTitle("");
      setIsSaving(false);
    }
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.todo);
    setEditDueDate(task.dueDate ? dayjs(task.dueDate) : dayjs());
    setEditDayType(task.dayType);
    setEditError("");
  };

  const handleEditDateChange = (newValue) => {
    setEditDueDate(newValue);
    if (newValue && newValue.isValid()) {
      const dayOfWeek = newValue.day();
      setEditDayType(dayOfWeek === 5 || dayOfWeek === 6 ? "weekend" : "weekday");
    }
  };

  // 2. UPDATE: PUT /todos/:id + LocalStorage Hybrid Sync
  const saveEdit = async (id) => {
    if (!editTitle.trim()) {
      setEditError("Task title is required");
      return;
    }
    if (editTitle.trim().length < 2 || editTitle.trim().length > 80) {
      setEditError("Task title must be between 2 and 80 characters");
      return;
    }
    if (!["weekday", "weekend"].includes(editDayType)) {
      setEditError("Please select a valid day classification");
      return;
    }
    if (!editDueDate || !editDueDate.isValid()) {
      setEditError("Please select a valid date");
      return;
    }

    const existing = tasks.find((t) => t.id === id);
    if (!existing) return;

    const updatedTask = {
      ...existing,
      todo: editTitle.trim(),
      dueDate: editDueDate.format("YYYY-MM-DD"),
      dayType: editDayType,
      isPersonal: true,
    };

    // Optimistic UI update + LocalStorage sync
    setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)));
    syncFavoriteIfPinned(updatedTask);
    setEditingId(null);
    setEditError("");

    try {
      await axios.put(DUMMY_TODOS_BASE + "/" + id, {
        todo: updatedTask.todo,
        completed: updatedTask.completed,
      });
    } catch (err) {
      // DummyJSON returns 404 for custom client-generated IDs (Date.now())
      console.warn("DummyJSON PUT simulated locally:", err.message);
    }
  };

  // 2b. TOGGLE COMPLETE: PUT /todos/:id + LocalStorage Hybrid Sync
  const toggleComplete = async (id) => {
    const existing = tasks.find((t) => t.id === id);
    if (!existing) return;

    const updatedTask = {
      ...existing,
      completed: !existing.completed,
      isPersonal: true,
    };

    setTasks((prev) => prev.map((task) => (task.id === id ? updatedTask : task)));
    syncFavoriteIfPinned(updatedTask);

    try {
      await axios.put(DUMMY_TODOS_BASE + "/" + id, {
        completed: updatedTask.completed,
      });
    } catch (err) {
      console.warn("DummyJSON PUT toggle simulated locally:", err.message);
    }
  };

  // 3. DELETE: DELETE /todos/:id + LocalStorage Hybrid Sync
  const deleteTask = async (id) => {
    const taskToDelete = tasks.find((t) => t.id === id);
    if (taskToDelete && isFavorite(id)) {
      toggleFavorite(taskToDelete);
    }

    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (editingId === id) setEditingId(null);

    try {
      await axios.delete(DUMMY_TODOS_BASE + "/" + id);
    } catch (err) {
      console.warn("DummyJSON DELETE simulated locally:", err.message);
    }
  };

  const weekdayTasks = tasks.filter((t) => t.dayType === "weekday");
  const weekendTasks = tasks.filter((t) => t.dayType === "weekend");

  const renderTaskItem = (task) => {
    const pinned = isFavorite(task.id);

    if (editingId === task.id) {
      return (
        <li
          key={task.id}
          style={{
            marginBottom: "0.75rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
          />
          <DatePicker
            label="Due Date"
            value={editDueDate}
            onChange={handleEditDateChange}
            slotProps={{ textField: { size: "small" } }}
          />
          <select value={editDayType} onChange={(e) => setEditDayType(e.target.value)}>
            <option value="weekday">Weekdays (Sun–Thu)</option>
            <option value="weekend">Weekend (Fri–Sat)</option>
          </select>
          <button type="button" onClick={() => saveEdit(task.id)}>
            Save
          </button>
          <button type="button" onClick={() => setEditingId(null)}>
            Cancel
          </button>
          {editError && (
            <p className="error" style={{ width: "100%", margin: 0 }}>
              {editError}
            </p>
          )}
        </li>
      );
    }

    return (
      <li key={task.id} style={{ marginBottom: "0.5rem" }}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />
        <span
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            margin: "0 0.5rem",
          }}
        >
          {task.todo}
        </span>
        {task.dueDate && (
          <small style={{ color: "#888", marginRight: "0.5rem" }}>
            ({task.dueDate})
          </small>
        )}
        <button
          type="button"
          onClick={() => toggleFavorite({ ...task, isPersonal: true })}
          style={{ marginRight: "0.35rem" }}
          title={pinned ? "Unpin from Favorites" : "Pin to Favorites"}
        >
          {pinned ? "★" : "☆"}
        </button>
        <button
          type="button"
          onClick={() => startEditing(task)}
          style={{ marginRight: "0.35rem" }}
        >
          Edit
        </button>
        <button type="button" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </li>
    );
  };

  return (
    <div className="tasks-page">
      <h1>My Tasks ({user?.firstName || user?.username || "User"})</h1>

      <form
        onSubmit={handleAddTask}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.75rem",
          alignItems: "center",
          justifyContent: "center",
          margin: "1.5rem 0",
        }}
      >
        <input
          type="text"
          placeholder="Add a new personal task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <DatePicker
          label="Due Date"
          value={dueDate}
          onChange={handleDateChange}
          slotProps={{ textField: { size: "small" } }}
        />

        <select value={dayType} onChange={(e) => setDayType(e.target.value)}>
          <option value="weekday">Weekdays (Sun–Thu)</option>
          <option value="weekend">Weekend (Fri–Sat)</option>
        </select>

        <button type="submit" disabled={isSaving}>
          {isSaving ? "Adding..." : "Add Task"}
        </button>

        {error && (
          <p className="error" style={{ width: "100%" }}>
            {error}
          </p>
        )}
      </form>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        <section>
          <h2>Weekdays (Sun–Thu)</h2>
          {weekdayTasks.length === 0 ? (
            <p>No weekday tasks yet.</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {weekdayTasks.map(renderTaskItem)}
            </ul>
          )}
        </section>

        <section>
          <h2>Weekend (Fri–Sat)</h2>
          {weekendTasks.length === 0 ? (
            <p>No weekend tasks yet.</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {weekendTasks.map(renderTaskItem)}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
