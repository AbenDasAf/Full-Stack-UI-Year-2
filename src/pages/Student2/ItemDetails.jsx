import { useParams, Link, useNavigate } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useFavorites } from "../../context/FavoritesContext";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

const { data: item, loading, error } = useFetch("https://dummyjson.com" + "/todos/" + id);




  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  if (loading) {
    return (
      <div className="item-details-container">
        <p>Loading task details...</p>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="item-details-container">
        <h2>Task Not Found</h2>
        <p>{error || "Could not load the requested task."}</p>
        <Link to="/">Back to Catalog</Link>
      </div>
    );
  }

  const pinned = isFavorite ? isFavorite(item.id) : favorites?.some((fav) => fav.id === item.id);

  return (
    <div className="item-details-container">
      <button onClick={() => navigate(-1)} style={{ marginBottom: "1rem" }}>
        ← Back
      </button>

      <div className="item-details-card">
        <h1>Task #{item.id}</h1>
        <p>
          <strong>Description:</strong> {item.todo}
        </p>
        <p>
          <strong>Status:</strong>{" "}
          <span>{item.completed ? "✅ Completed" : "⏳ Pending"}</span>
        </p>
        <p>
          <strong>Assigned User ID:</strong> {item.userId}
        </p>

        <button onClick={() => toggleFavorite(item)}>
          {pinned ? "★ Remove from Favorites" : "☆ Add to Favorites"}
        </button>
      </div>
    </div>
  );
}
