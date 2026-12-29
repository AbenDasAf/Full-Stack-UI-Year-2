import React from 'react';
import { ThemeProvider } from './context/ThemeContext.jsx';
import Navbar from './components/Navbar.jsx';
import { Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Asaf's Pages (Student 1)
import Login from './pages/Student1/Login.jsx';
import Register from './pages/Student1/Register.jsx';
import Profile from './pages/Student1/Profile.jsx';
import Tasks from './pages/Student1/Tasks.jsx';

// Netanel's Pages (Student 2)
import Catalog from './pages/Student2/Catalog.jsx';
import ItemDetails from './pages/Student2/ItemDetails.jsx';
import Favorites from './pages/Student2/Favorites.jsx';
import NotFound from './pages/Student2/NotFound.jsx';

function App() {
  return (
    <ThemeProvider>
    <AuthProvider>
          <FavoritesProvider>
                <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Catalog />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes (Asaf) */}
        <Route path="/my-tasks" element={<ProtectedRoute><Tasks /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Protected Routes (Netanel) */}
        <Route path="/item/:id" element={<ProtectedRoute><ItemDetails /></ProtectedRoute>} />
        <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />

        {/* 404 Catch-All */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </FavoritesProvider>
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
