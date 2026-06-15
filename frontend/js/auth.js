import { api } from './api.js';

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function setAuth(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

export function isLoggedIn() {
  return !!getToken();
}

export async function register(email, password, role) {
  const data = await api('/auth/register', {
    method: 'POST',
    body: { email, password, role },
  });
  setAuth(data.token, data.user);
  return data;
}

export async function login(email, password) {
  const data = await api('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  setAuth(data.token, data.user);
  return data;
}

export async function logout() {
  try {
    await api('/auth/logout', { method: 'POST' });
  } catch {
    // ignore
  }
  clearAuth();
  window.location.href = '/pages/login.html';
}

export async function fetchMe() {
  const data = await api('/auth/me');
  localStorage.setItem(USER_KEY, JSON.stringify(data.data));
  return data.data;
}

export function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = '/pages/login.html';
    return false;
  }
  return true;
}

export function requireRole(role) {
  const user = getUser();
  if (!user || user.role !== role) {
    window.location.href = '/index.html';
    return false;
  }
  return true;
}

export function initNavbar() {
  const navAuth = document.getElementById('nav-auth');
  const navUser = document.getElementById('nav-user');
  const userName = document.getElementById('nav-username');
  const user = getUser();

  if (!navAuth || !navUser) return;

  if (user) {
    navAuth.hidden = true;
    navUser.hidden = false;
    if (userName) userName.textContent = user.email;

    if (user.role === 'admin') {
      const nav = document.querySelector('.nav');
      if (nav && !nav.querySelector('[href="/pages/admin.html"]')) {
        nav.insertAdjacentHTML('beforeend', '<a href="/pages/admin.html">Админ</a>');
      }
    }
  } else {
    navAuth.hidden = false;
    navUser.hidden = true;
  }

  document.getElementById('logout-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    logout();
  });
}
