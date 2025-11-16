import api from "./axios";
let accessToken: string | null = null;

// FIX: Update the type to accept string | null
export function setAccessToken(token: string | null) {
  accessToken = token;
}

export async function refreshAccessToken() {
  try {
    const res = await api.post("/auth/refresh");
    const newToken = res.data.accessToken;
    setAccessToken(newToken); 
    return newToken;
  } catch (err) {
    setAccessToken(null);
    return null;
  }
}

api.interceptors.request.use(async (config) => {
  if (!config.headers) {};

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  res => res,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const newToken = await refreshAccessToken();

      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`;
        return api(original);
      }
    }

    return Promise.reject(error);
  }
);

export async function loginUser(email: string, password: string) {
  const res = await api.post("/auth/login", { email, password });
  setAccessToken(res.data.accessToken);
  return res.data.user;
}

export async function registerUser(email: string, password: string, name?: string) {
  const res = await api.post("/auth/register", { email, password, name });
  setAccessToken(res.data.accessToken);
  return res.data.user;
}

export async function logoutUser() {
  await api.post("/auth/logout");
  setAccessToken(null);
}

export async function getCurrentUser() {
  const res = await api.get("/auth/me");
  return res.data;
}


export default api;