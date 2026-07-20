import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  AUTH_UPDATED,
  fetchMe,
  getStoredUser,
  getToken,
} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(Boolean(getToken()));

  const refreshUser = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return null;
    }

    try {
      const me = await fetchMe();
      setUser(me);
      return me;
    } catch {
      setUser(getStoredUser());
      return getStoredUser();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const syncUser = () => setUser(getStoredUser());

    window.addEventListener(AUTH_UPDATED, syncUser);

    if (getToken()) {
      refreshUser();
    } else {
      setLoading(false);
    }

    return () => window.removeEventListener(AUTH_UPDATED, syncUser);
  }, [refreshUser]);

  return (
    <AuthContext.Provider value={{ user, loading, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
