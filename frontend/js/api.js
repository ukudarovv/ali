export const API_BASE = 'http://localhost:5000/api';
export const UPLOADS_BASE = 'http://localhost:5000';

export async function api(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { ...(options.headers || {}) };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const config = {
    ...options,
    headers,
    body: options.body instanceof FormData
      ? options.body
      : options.body
        ? JSON.stringify(options.body)
        : undefined,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Ошибка запроса');
  }

  return data;
}

export function getUploadUrl(path) {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${UPLOADS_BASE}${path}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function showError(el, message) {
  if (el) {
    el.textContent = message;
    el.hidden = false;
  }
}

export function showLoader(container) {
  if (container) {
    container.innerHTML = '<div class="loader-wrap"><span class="loader"></span> Загрузка...</div>';
  }
}

export function showEmpty(container, message) {
  if (container) {
    container.innerHTML = `<div class="empty-state">${message}</div>`;
  }
}

export function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

export function jobStatusLabel(status) {
  const labels = {
    looking: '🟢 Ищу работу',
    open: '🟡 Рассматриваю предложения',
    not_looking: '🔴 Не ищу работу',
  };
  return labels[status] || status;
}
