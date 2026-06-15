import { api, formatDate } from './api.js';

export async function loadDialogs() {
  const data = await api('/dialogs');
  return data.data;
}

export async function loadMessages(dialogId) {
  const data = await api(`/dialogs/${dialogId}/messages`);
  return data.data;
}

export async function sendMessage(receiverId, text) {
  const data = await api('/messages', { method: 'POST', body: { receiverId, text } });
  return data.data;
}

export async function markAsRead(dialogId) {
  return api(`/dialogs/${dialogId}/read`, { method: 'PUT' });
}

export function renderDialogs(dialogs, container, activeId, onSelect) {
  if (!dialogs.length) {
    container.innerHTML = '<div class="empty-state">Пока нет сообщений</div>';
    return;
  }

  container.innerHTML = dialogs.map((d) => {
    const name = d.otherUser
      ? [d.otherUser.firstName, d.otherUser.lastName].filter(Boolean).join(' ') || d.otherUser.username
      : 'Пользователь';
    return `
      <div class="dialog-item ${d._id === activeId ? 'active' : ''}" data-id="${d._id}">
        <div class="dialog-item__info">
          <div class="dialog-item__name">${name}</div>
          <div class="dialog-item__preview">${d.lastMessage || ''}</div>
        </div>
        ${d.unreadCount ? `<span class="dialog-item__badge">${d.unreadCount}</span>` : ''}
      </div>
    `;
  }).join('');

  container.querySelectorAll('.dialog-item').forEach((el) => {
    el.addEventListener('click', () => onSelect(el.dataset.id));
  });
}

export function renderMessages(messages, container, currentUserId) {
  container.innerHTML = messages.map((m) => {
    const isSent = m.senderId === currentUserId || m.senderId?.toString() === currentUserId;
    return `
      <div class="message message--${isSent ? 'sent' : 'received'}">
        <div>${m.text}</div>
        <div class="message__time">${new Date(m.createdAt).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</div>
      </div>
    `;
  }).join('');
  container.scrollTop = container.scrollHeight;
}

export { formatDate };
