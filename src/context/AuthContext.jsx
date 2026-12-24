import { createContext, useContext, useState, useEffect } from "react";
import { loginUser, getCurrentUser } from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {

        const userData = await getCurrentUser(token);
        setUser(userData);
      } catch (error) {

        console.error("Session expired or invalid:", error);
        logout();
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, [token]);


  const login = async (username, password) => {
    const data = await loginUser(username, password);

    const authToken = data.accessToken || data.token;

    localStorage.setItem("token", authToken);
    localStorage.setItem("user", JSON.stringify(data));
    setToken(authToken);
    setUser(data);
    return data;
  };


  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        loading,
        login,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => useContext(AuthContext);
