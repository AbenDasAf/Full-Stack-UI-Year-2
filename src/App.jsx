import React, { useMemo } from 'react';
import { ThemeProvider as CustomThemeProvider, useTheme } from './context/ThemeContext.jsx';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import Navbar from './components/Navbar.jsx';
import { Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

// Asaf's Pages (Student 1)
import Login from './pages/student1/Login.jsx';
import Register from './pages/student1/Register.jsx';
import Profile from './pages/student1/Profile.jsx';
import Tasks from './pages/student1/Tasks.jsx';

// Netanel's Pages (Student 2)
import Catalog from './pages/student2/Catalog.jsx';
import ItemDetails from './pages/student2/ItemDetails.jsx';
import Favorites from './pages/student2/Favorites.jsx';
import NotFound from './pages/student2/NotFound.jsx';

function AppContent() {
  const { theme } = useTheme(); // Assumes ThemeContext returns { theme: 'light' | 'dark' }

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: theme === 'dark' ? 'dark' : 'light',
        },
      }),
    [theme]
  );

  return (
    <MuiThemeProvider theme={muiTheme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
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
      </LocalizationProvider>
    </MuiThemeProvider>
  );
}

function App() {
  return (
    <CustomThemeProvider>
      <AppContent />
    </CustomThemeProvider>
  );
}

export default App;
