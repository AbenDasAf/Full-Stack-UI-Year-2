import React from "react";
import { useTheme } from "../context/ThemeContext";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { favorites } = useFavorites();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "normal",
    borderBottom: isActive ? "2px solid currentColor" : "none",
    paddingBottom: "2px",
  });

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        borderBottom: "1px solid #333",
        marginBottom: "1.5rem",
      }}
    >
      {/* Brand / Home Link */}
      <Link to="/" style={{ fontSize: "1.3rem", fontWeight: "bold", textDecoration: "none" }}>
        Taskflow
      </Link>

      {/* Navigation Links */}
      <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
        <NavLink to="/" style={linkStyle}>
          Catalog
        </NavLink>
<button onClick={toggleTheme}>
  {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
</button>
        {isAuthenticated ? (
          <>
            <NavLink to="/my-tasks" style={linkStyle}>
              My Tasks
            </NavLink>
            <NavLink to="/favorites" style={linkStyle}>
              Favorites ({favorites.length})
            </NavLink>
            <NavLink to="/profile" style={linkStyle}>
              Profile ({user?.firstName || user?.username})
            </NavLink>
            <button onClick={handleLogout}>Logout</button>
          </>
          
        ) : (
          <>
            <NavLink to="/login" style={linkStyle}>
              Login
            </NavLink>
            <NavLink to="/register" style={linkStyle}>
              Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
