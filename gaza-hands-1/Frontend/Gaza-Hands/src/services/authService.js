import { API_BASE_URL } from "../config/api";

const TOKEN_KEY = "gaza-hands-token";
const USER_KEY = "gaza-hands-user";

export const AUTH_UPDATED = "auth-updated";

export const notifyAuthUpdated = () => {
  window.dispatchEvent(new Event(AUTH_UPDATED));
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const saveSession = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyAuthUpdated();
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  notifyAuthUpdated();
};

const parseAuthResponse = (data) => {
  const token =
    data?.token ||
    data?.access_token ||
    data?.data?.token ||
    data?.data?.access_token;

  const user =
    data?.user ||
    data?.data?.user ||
    (data?.data?.id ? data.data : null);

  if (!token || !user) {
    throw new Error("استجابة غير متوقعة من الخادم");
  }

  return { token, user };
};

const apiRequest = async (path, options = {}) => {
  const headers = {
    Accept: "application/json",
    ...(options.headers || {}),
  };

  const token = getToken();
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      data?.message ||
      data?.error ||
      Object.values(data?.errors || {})
        .flat()
        .join(" ") ||
      "حدث خطأ، حاول مرة أخرى";
    throw new Error(message);
  }

  return data;
};

export const login = async (email, password) => {
  const formData = new FormData();
  formData.append("email", email);
  formData.append("password", password);

  const data = await apiRequest("/login", {
    method: "POST",
    body: formData,
  });

  const session = parseAuthResponse(data);
  saveSession(session.token, session.user);
  return session;
};

export const register = async ({ name, email, password, password_confirmation, role, phone }) => {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("email", email);
  formData.append("password", password);
  formData.append("password_confirmation", password_confirmation);
  formData.append("role", role);
  if (phone) formData.append("phone", phone);

  const data = await apiRequest("/register", {
    method: "POST",
    body: formData,
  });

  const session = parseAuthResponse(data);
  saveSession(session.token, session.user);
  return session;
};

export const logout = async () => {
  const token = getToken();
  if (token) {
    try {
      await apiRequest("/logout", { method: "POST" });
    } catch {
      // clear local session even if API fails
    }
  }
  clearSession();
};

export const fetchMe = async () => {
  const data = await apiRequest("/me");
  const user = data?.user || data?.data || data;
  if (user?.email) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    notifyAuthUpdated();
  }
  return user;
};

export const getHomeRouteByRole = (role) => {
  const normalizedRole = String(role || "").trim().toLowerCase();

  const routes = {
    admin: "/",
    organization: "/institution/profile",
    supplier: "/supplier/profile",
    worker: "/worker/profile",
  };

  return routes[normalizedRole] || "/";
};
