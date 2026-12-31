
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session after page refresh
  useEffect(() => {
    const restoreSession = async () => {
      const token = localStorage.getItem("briefready_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/auth/me");
        const currentUser = response.data.data.user;

        setUser(currentUser);
        localStorage.setItem(
          "briefready_user",
          JSON.stringify(currentUser)
        );
      } catch (error) {
        localStorage.removeItem("briefready_token");
        localStorage.removeItem("briefready_user");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Login
  const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);

    const { user: loggedInUser, token } = response.data.data;

    localStorage.setItem("briefready_token", token);
    localStorage.setItem(
      "briefready_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return loggedInUser;
  };

  // Signup
  const signup = async (userData) => {
    const response = await api.post("/auth/register", userData);

    const { user: registeredUser, token } = response.data.data;

    localStorage.setItem("briefready_token", token);
    localStorage.setItem(
      "briefready_user",
      JSON.stringify(registeredUser)
    );

    setUser(registeredUser);

    return registeredUser;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("briefready_token");
    localStorage.removeItem("briefready_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: Boolean(user),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
