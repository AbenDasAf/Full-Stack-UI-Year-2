import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useFavorites } from "../../context/FavoritesContext";

export default function Profile() {
  const { user } = useAuth();
  const { favorites } = useFavorites();

  const savedTasks = JSON.parse(localStorage.getItem("my_tasks") || "[]");
  const totalTasks = savedTasks.length;
  const completedTasks = savedTasks.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const weekdayCount = savedTasks.filter((t) => t.dayType === "weekday").length;
  const weekendCount = savedTasks.filter((t) => t.dayType === "weekend").length;

  return (
    <div className="profile-page">
      <h1>User Profile</h1>

      <section style={{ margin: "1.5rem 0" }}>
        <h2>Account Details</h2>
        <p><strong>Name:</strong> {user?.firstName} {user?.lastName}</p>
        <p><strong>Username:</strong> {user?.username}</p>
        {user?.email && <p><strong>Email:</strong> {user.email}</p>}
      </section>

      <section>
        <h2>Task Statistics Summary</h2>
        <ul>
          <li><strong>Total Personal Tasks:</strong> {totalTasks}</li>
          <li><strong>Completed:</strong> {completedTasks}</li>
          <li><strong>Pending:</strong> {pendingTasks}</li>
          <li><strong>Weekdays (Sun–Thu):</strong> {weekdayCount}</li>
          <li><strong>Weekend (Fri–Sat):</strong> {weekendCount}</li>
          <li><strong>Pinned Favorites:</strong> {favorites.length}</li>
        </ul>
      </section>
    </div>
  );
}
