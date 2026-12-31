import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div className="favorites-page">
      <h1>Pinned Favorites ({favorites.length})</h1>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <p>You haven't pinned any tasks yet.</p>
          <Link to="/my-tasks">Go to My Tasks</Link>
        </div>
      ) : (
        <div className="task-list">
          {favorites.map((item) => (
            <div key={item.id} className="task-card">
              <div className="task-header">
                <h3>{item.todo}</h3>
                <span>{item.completed ? "Completed" : "Pending"}</span>
              </div>

              <div className="task-details">
                {item.isPersonal ? (
                  <>
                    <p>Source: Personal Task</p>
                    {item.dueDate && <p>Due Date: {item.dueDate}</p>}
                  </>
                ) : (
                  <>
                    <p>Task ID: #{item.id}</p>
                    <p>Template User ID: {item.userId}</p>
                  </>
                )}
              </div>

              <div className="task-actions">
                {item.isPersonal ? (
                  <Link to="/my-tasks">
                    <button type="button">Open in My Tasks</button>
                  </Link>
                ) : (
                  <Link to={`/item/${item.id}`}>
                    <button type="button">View Details</button>
                  </Link>
                )}

                <button type="button" onClick={() => toggleFavorite(item)}>
                  Unpin Favorite ★
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
