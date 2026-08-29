import { create } from 'zustand';
import axios from 'axios';
import { API_BASE_URL } from '@/config';

export interface IUser {
  id?: string;
  _id?: string;
  email: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  role: string;
  isOnboarded?: boolean;
}

interface AuthState {
  user: IUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (user: IUser, token: string) => void;
  clearAuth: () => void;
  setLoading: (bool: boolean) => void;
  checkAuth: () => Promise<void>;
}

const SAVED_USER_KEY = 'pathfinder_user';
const SAVED_TOKEN_KEY = 'pathfinder_token';

const getInitialUser = (): IUser | null => {
  try {
    const saved = localStorage.getItem(SAVED_USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const getInitialToken = (): string | null => {
  try {
    return localStorage.getItem(SAVED_TOKEN_KEY);
  } catch {
    return null;
  }
};

const initialUser = getInitialUser();
const initialToken = getInitialToken();

export const useAuthStore = create<AuthState>((set, get) => ({
  user: initialUser,
  accessToken: initialToken,
  isAuthenticated: Boolean(initialUser && initialToken),
  isLoading: false,
  setAuth: (user, token) => {
    try {
      localStorage.setItem(SAVED_USER_KEY, JSON.stringify(user));
      localStorage.setItem(SAVED_TOKEN_KEY, token);
    } catch {}
    set({ user, accessToken: token, isAuthenticated: true, isLoading: false });
  },
  clearAuth: () => {
    try {
      localStorage.removeItem(SAVED_USER_KEY);
      localStorage.removeItem(SAVED_TOKEN_KEY);
    } catch {}
    set({ user: null, accessToken: null, isAuthenticated: false, isLoading: false });
  },
  setLoading: (bool) => set({ isLoading: bool }),
  checkAuth: async () => {
    const token = get().accessToken;
    if (!token) {
      // Try refresh token via cookie
      try {
        const res = await axios.post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true });
        const newAccessToken = res.data?.data?.accessToken;
        if (newAccessToken) {
          const userRes = await axios.get(`${API_BASE_URL}/auth/me`, {
            headers: { Authorization: `Bearer ${newAccessToken}` },
            withCredentials: true,
          });
          const fetchedUser = userRes.data?.data;
          if (fetchedUser) {
            get().setAuth(fetchedUser, newAccessToken);
            return;
          }
        }
      } catch {
        get().clearAuth();
        return;
      }
    } else {
      // Verify existing token with /auth/me
      try {
        const userRes = await axios.get(`${API_BASE_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });
        const fetchedUser = userRes.data?.data;
        if (fetchedUser) {
          get().setAuth(fetchedUser, token);
          return;
        }
      } catch {
        // Token expired, try refresh
        try {
          const res = await axios.post(`${API_BASE_URL}/auth/refresh`, {}, { withCredentials: true });
          const newAccessToken = res.data?.data?.accessToken;
          if (newAccessToken) {
            const userRes = await axios.get(`${API_BASE_URL}/auth/me`, {
              headers: { Authorization: `Bearer ${newAccessToken}` },
              withCredentials: true,
            });
            const fetchedUser = userRes.data?.data;
            if (fetchedUser) {
              get().setAuth(fetchedUser, newAccessToken);
              return;
            }
          }
        } catch {
          get().clearAuth();
          return;
        }
      }
    }
    set({ isLoading: false });
  },
}));
