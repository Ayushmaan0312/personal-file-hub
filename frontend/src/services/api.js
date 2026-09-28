/**
 * Centralized API client with JWT authentication handling and error normalization
 */

export const API_BASE_URL = import.meta.env.VITE_API_URL || "https://personal-file-hub-7spm.onrender.com";

let onUnauthorizedCallback = null;

export function registerUnauthorizedHandler(callback) {
  onUnauthorizedCallback = callback;
}

export function getToken() {
  return localStorage.getItem("token");
}

export function setToken(token) {
  if (token) {
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("token");
  }
}

export function removeToken() {
  localStorage.removeItem("token");
}

export async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  
  const headers = {
    ...options.headers,
  };

  const token = getToken();
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Do not set Content-Type if body is FormData
  if (!(options.body instanceof FormData) && !headers['Content-Type'] && options.method && options.method !== 'GET') {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      removeToken();
      if (onUnauthorizedCallback) {
        onUnauthorizedCallback();
      }
      throw new Error("Session expired. Please log in again.");
    }

    // Check if the response should be treated as blob / stream
    if (options.responseType === 'blob') {
      if (!response.ok) {
        let errMessage = "Download failed";
        try {
          const errData = await response.json();
          errMessage = errData.detail || errData.message || errMessage;
        } catch {
          // Ignore
        }
        throw new Error(errMessage);
      }
      return await response.blob();
    }

    // Default: JSON response
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const message = data.detail || data.message || `Request failed (${response.status})`;
      const error = new Error(message);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
      throw new Error("Unable to connect to server. Check your network or API URL.");
    }
    throw error;
  }
}
