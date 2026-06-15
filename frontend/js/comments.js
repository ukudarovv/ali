import { api, formatDate } from './api.js';
import { getUser } from './auth.js';

export async function loadComments(projectId) {
  const data = await api(`/projects/${projectId}/comments`);
  return data.data;
}

export async function addComment(projectId, text, parentCommentId = null) {
  const data = await api(`/projects/${projectId}/comments`, {
    method: 'POST',
    body: { text, parentCommentId },
  });
  return data.data;
}

export async function deleteComment(id) {
  return api(`/comments/${id}`, { method: 'DELETE' });
}

export function renderComments(comments, container, onReply) {
  if (!comments.length) {
    container.innerHTML = '<div class="empty-state">Пока нет комментариев</div>';
    return;
  }

  const user = getUser();

  container.innerHTML = comments.map((c) => {
    const authorName = c.author
      ? [c.author.firstName, c.author.lastName].filter(Boolean).join(' ') || c.author.username
      : 'Пользователь';
    const isOwner = user && (c.userId?.toString() === user.id?.toString());

    return `
      <div class="comment" data-id="${c._id}">
        <div class="comment__header">
          <span class="comment__author">${authorName}</span>
          <span class="comment__date">${formatDate(c.createdAt)}</span>
        </div>
        <p>${c.text}</p>
        <div style="margin-top:0.5rem;display:flex;gap:0.5rem">
          ${onReply ? `<button class="btn btn--ghost btn--sm reply-btn" data-id="${c._id}">Ответить</button>` : ''}
          ${isOwner && !c.isDeleted ? `<button class="btn btn--ghost btn--sm delete-comment-btn" data-id="${c._id}">Удалить</button>` : ''}
        </div>
        ${c.replies?.length ? `<div class="comment__replies">${c.replies.map((r) => {
          const rName = r.author ? [r.author.firstName, r.author.lastName].filter(Boolean).join(' ') : 'Пользователь';
          return `<div class="comment"><div class="comment__header"><span class="comment__author">${rName}</span><span class="comment__date">${formatDate(r.createdAt)}</span></div><p>${r.text}</p></div>`;
        }).join('')}</div>` : ''}
      </div>
    `;
  }).join('');

  container.querySelectorAll('.reply-btn').forEach((btn) => {
    btn.addEventListener('click', () => onReply(btn.dataset.id));
  });

  container.querySelectorAll('.delete-comment-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await deleteComment(btn.dataset.id);
      window.location.reload();
    });
  });
}
