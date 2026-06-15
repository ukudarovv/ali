import { api } from './api.js';

export async function checkLike(projectId) {
  const data = await api(`/projects/${projectId}/like`);
  return data.data.liked;
}

export async function likeProject(projectId) {
  return api(`/projects/${projectId}/like`, { method: 'POST' });
}

export async function unlikeProject(projectId) {
  return api(`/projects/${projectId}/like`, { method: 'DELETE' });
}

export function initLikeButton(btn, projectId, countEl) {
  let liked = false;

  const updateUI = (isLiked, count) => {
    liked = isLiked;
    btn.classList.toggle('liked', isLiked);
    btn.textContent = isLiked ? '❤️ Убрать лайк' : '🤍 Лайк';
    if (countEl) countEl.textContent = count;
  };

  btn.addEventListener('click', async () => {
    try {
      const data = liked
        ? await unlikeProject(projectId)
        : await likeProject(projectId);
      updateUI(!liked, data.data.likesCount);
    } catch (err) {
      alert(err.message);
    }
  });

  return {
    setLiked: updateUI,
    async load() {
      try {
        liked = await checkLike(projectId);
        updateUI(liked, countEl?.textContent);
      } catch {
        btn.hidden = true;
      }
    },
  };
}
