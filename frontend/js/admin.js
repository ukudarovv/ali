import { api, getUploadUrl, formatDate } from './api.js';

export async function loadStats() {
  const data = await api('/admin/stats');
  return data.data;
}

export async function loadUsers(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const data = await api(`/admin/users${qs ? `?${qs}` : ''}`);
  return data.data;
}

export async function blockUser(id) {
  return api(`/admin/users/${id}/block`, { method: 'PUT' });
}

export async function unblockUser(id) {
  return api(`/admin/users/${id}/unblock`, { method: 'PUT' });
}

export async function deleteUser(id) {
  return api(`/admin/users/${id}`, { method: 'DELETE' });
}

export async function loadAdminNews() {
  const data = await api('/admin/news');
  return data.data;
}

export async function createNews(body, coverFile) {
  const formData = new FormData();
  Object.entries(body).forEach(([k, v]) => formData.append(k, v));
  if (coverFile) formData.append('cover', coverFile);
  return api('/admin/news', { method: 'POST', body: formData });
}

export async function deleteNews(id) {
  return api(`/admin/news/${id}`, { method: 'DELETE' });
}

export async function loadAdminAds() {
  const data = await api('/admin/ads');
  return data.data;
}

export async function createAd(body, imageFile) {
  const formData = new FormData();
  Object.entries(body).forEach(([k, v]) => formData.append(k, v));
  if (imageFile) formData.append('image', imageFile);
  return api('/admin/ads', { method: 'POST', body: formData });
}

export async function deleteAd(id) {
  return api(`/admin/ads/${id}`, { method: 'DELETE' });
}

export async function loadAdminProjects() {
  const data = await api('/admin/projects');
  return data.data;
}

export function renderStats(stats, container) {
  const items = [
    ['Пользователи', stats.usersCount],
    ['Соискатели', stats.applicantsCount],
    ['Работодатели', stats.employersCount],
    ['Проекты', stats.projectsCount],
    ['Сообщения', stats.messagesCount],
    ['Комментарии', stats.commentsCount],
    ['Лайки', stats.likesCount],
    ['Новости', stats.newsCount],
    ['Реклама', stats.activeAdsCount],
  ];

  container.innerHTML = `<div class="stat-grid">${items.map(([label, value]) => `
    <div class="stat-card">
      <div class="stat-card__value">${value}</div>
      <div class="stat-card__label">${label}</div>
    </div>
  `).join('')}</div>`;
}

export function renderUsersTable(users, container, onAction) {
  container.innerHTML = `
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr><th>Email</th><th>Роль</th><th>Статус</th><th>Действия</th></tr>
        </thead>
        <tbody>
          ${users.map((u) => `
            <tr>
              <td>${u.email}</td>
              <td><span class="badge badge--${u.role}">${u.role}</span></td>
              <td>${u.isBlocked ? '🔴 Заблокирован' : '🟢 Активен'}</td>
              <td>
                ${u.role !== 'admin' ? `
                  ${u.isBlocked
                    ? `<button class="btn btn--ghost btn--sm" data-action="unblock" data-id="${u.id}">Разблокировать</button>`
                    : `<button class="btn btn--ghost btn--sm" data-action="block" data-id="${u.id}">Заблокировать</button>`}
                  <button class="btn btn--danger btn--sm" data-action="delete" data-id="${u.id}">Удалить</button>
                ` : ''}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;

  container.querySelectorAll('button[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => onAction(btn.dataset.action, btn.dataset.id));
  });
}

export { getUploadUrl, formatDate };
