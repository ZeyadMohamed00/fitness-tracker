import { readJSON, removeJSON, writeJSON } from "./storage";

const AUTH_STORAGE_KEY = "fittrack-auth";

export function loadAuthState() {
  return readJSON(AUTH_STORAGE_KEY, {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  });
}

export function saveAuthState(authState) {
  writeJSON(AUTH_STORAGE_KEY, {
    user: authState.user,
    isAuthenticated: authState.isAuthenticated,
  });
}

export function clearAuthState() {
  removeJSON(AUTH_STORAGE_KEY);
}
