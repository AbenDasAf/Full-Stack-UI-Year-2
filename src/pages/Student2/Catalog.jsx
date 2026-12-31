  import { useState, useMemo } from "react";
  import { Link } from "react-router-dom";
  import useFetch from "../../hooks/useFetch";
  import useDebounce from "../../hooks/useDebounce";
  import { useFavorites } from "../../context/FavoritesContext";

  export default function Catalog() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all"); // "all" | "completed" | "pending"
    const [skip, setSkip] = useState(0);
    const limit = 10;

    // Delay search input updates by 300ms
    const debouncedSearch = useDebounce(searchTerm, 300);

    // Fetch paginated tasks from DummyJSON
const { data, loading, error } = useFetch(
  "https://dummyjson.com" + "/todos?limit=" + limit + "&skip=" + skip
);
    // Access FavoritesContext helpers
    const { toggleFavorite, isFavorite } = useFavorites();

  // Filter tasks by debounced search text and status
  const filteredTodos = useMemo(() => {
    if (!data?.todos) return [];

    return data.todos.filter((item) => {
      const matchesSearch = item.todo
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());

      const matchesStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "completed"
          ? item.completed
          : !item.completed;

      return matchesSearch && matchesStatus;
    });
  }, [data, debouncedSearch, statusFilter]);

  return (
    <div className="catalog-container">
      <h1>Public Task & Template Catalog</h1>

      {/* Search & Status Filter Controls */}
      <div className="catalog-controls">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Loading, Error, and Empty States */}
      {loading && <p>Loading tasks...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && filteredTodos.length === 0 && (
        <p>No tasks found matching your criteria.</p>
      )}

      {/* Public Task Cards */}
      {!loading && !error && filteredTodos.length > 0 && (
        <div className="task-list">
          {filteredTodos.map((item) => {
            const pinned = isFavorite(item.id);

            return (
              <div key={item.id} className="task-card">
                <div className="task-header">
                  <h3>{item.todo}</h3>
                  <span>{item.completed ? "Completed" : "Pending"}</span>
                </div>

                <div className="task-details">
                  <p>Task ID: #{item.id}</p>
                  <p>Template User ID: {item.userId}</p>
                </div>

                <div className="task-actions">
                  <Link to={`/item/${item.id}`}>
                    <button type="button">View Details</button>
                  </Link>

                  <button type="button" onClick={() => toggleFavorite(item)}>
                    {pinned ? "Unpin Favorite ★" : "Pin to Favorites ☆"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      <div className="pagination">
        <button
          type="button"
          disabled={skip === 0 || loading}
          onClick={() => setSkip((prev) => Math.max(0, prev - limit))}
        >
          Previous
        </button>

        <span>
          Page {Math.floor(skip / limit) + 1} of{" "}
          {data?.total ? Math.ceil(data.total / limit) : 1}
        </span>

        <button
          type="button"
          disabled={!data || skip + limit >= data.total || loading}
          onClick={() => setSkip((prev) => prev + limit)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
