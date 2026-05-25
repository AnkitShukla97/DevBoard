import { createSlice } from "@reduxjs/toolkit";
import { DEMO_USER } from "../../utils/constants";

const loadAuth = () => {
  try {
    const raw = localStorage.getItem("devboard_auth");
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return { user: null, isAuthenticated: false, loading: false };
};

const authSlice = createSlice({
  name: "auth",
  initialState: loadAuth(),
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.loading = false;
    },
  },
});

export const { login, logout, setLoading } = authSlice.actions;

export const loginAsync = (email, password) => async (dispatch) => {
  dispatch(setLoading(true));
  await new Promise((r) => setTimeout(r, 600));
  if (!email?.trim()) {
    dispatch(setLoading(false));
    throw new Error("Email is required");
  }
  dispatch(
    login({
      ...DEMO_USER,
      email: email.trim(),
      name: email.split("@")[0].replace(/\./g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    })
  );
  localStorage.setItem(
    "devboard_auth",
    JSON.stringify({ user: { ...DEMO_USER, email }, isAuthenticated: true, loading: false })
  );
  localStorage.setItem("devboard_token", "demo-jwt-token");
};

export const logoutAsync = () => (dispatch) => {
  dispatch(logout());
  localStorage.removeItem("devboard_auth");
  localStorage.removeItem("devboard_token");
};

export default authSlice.reducer;
