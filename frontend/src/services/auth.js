import { request, setToken, removeToken, getToken } from './api';

export async function login(username, password) {
  const data = await request('/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

  if (data.success && data.token) {
    setToken(data.token);
  }
  return data;
}

export function logout() {
  removeToken();
}

export function isAuthenticated() {
  return Boolean(getToken());
}
