import { api, formatDate } from './api.js';

export async function loadNotifications(isRead) {
  const qs = isRead !== undefined ? `?isRead=${isRead}` : '';
  const data = await api(`/notifications${qs}`);
  return data.data;
}

export async function markAsRead(id) {
  return api(`/notifications/${id}/read`, { method: 'PUT' });
}

export async function markAllAsRead() {
  return api('/notifications/read-all', { method: 'PUT' });
}

export function renderNotifications(notifications, container) {
  if (!notifications.length) {
    container.innerHTML = '<div class="empty-state">Пока нет уведомлений</div>';
    return;
  }

  container.innerHTML = notifications.map((n) => `
    <div class="notification-item ${n.isRead ? '' : 'unread'}" data-id="${n._id}">
      <div>
        <div class="notification-item__title">${n.title}</div>
        <div class="notification-item__text">${n.text}</div>
        <div class="notification-item__date">${formatDate(n.createdAt)}</div>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.notification-item.unread').forEach((el) => {
    el.addEventListener('click', async () => {
      await markAsRead(el.dataset.id);
      el.classList.remove('unread');
    });
  });
}
