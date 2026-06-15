import { api, getUploadUrl, formatDate, showLoader, showEmpty } from './api.js';

export async function loadProjects(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const data = await api(`/projects${qs ? `?${qs}` : ''}`);
  return data.data;
}

export async function loadProject(id) {
  const data = await api(`/projects/${id}`);
  return data.data;
}

export async function createProject(body) {
  const data = await api('/projects', { method: 'POST', body });
  return data.data;
}

export async function updateProject(id, body) {
  const data = await api(`/projects/${id}`, { method: 'PUT', body });
  return data.data;
}

export async function deleteProject(id) {
  return api(`/projects/${id}`, { method: 'DELETE' });
}

export async function uploadScreenshots(id, files) {
  const formData = new FormData();
  Array.from(files).forEach((f) => formData.append('screenshots', f));
  return api(`/projects/${id}/screenshots`, { method: 'POST', body: formData });
}

export function renderProjectCard(project, author) {
  const screenshot = project.screenshots?.[0];
  const authorName = author
    ? [author.firstName, author.lastName].filter(Boolean).join(' ') || author.username
    : '';

  return `
    <article class="card">
      ${screenshot
        ? `<img class="card__image" src="${getUploadUrl(screenshot)}" alt="${project.title}">`
        : '<div class="card__image" style="display:flex;align-items:center;justify-content:center;color:var(--text-secondary)">Нет скриншота</div>'}
      <div class="card__body">
        <h3 class="card__title"><a href="project-detail.html?id=${project._id}">${project.title}</a></h3>
        ${authorName ? `<p class="card__text">${authorName}</p>` : ''}
        <p class="card__text">${project.description?.substring(0, 120) || ''}${project.description?.length > 120 ? '...' : ''}</p>
        <div class="tech-list">${(project.technologies || []).map((t) => `<span class="badge badge--skill">${t}</span>`).join('')}</div>
        <div class="card__stats">
          <span>❤️ ${project.likesCount || 0}</span>
          <span>💬 ${project.commentsCount || 0}</span>
          <span>${formatDate(project.createdAt)}</span>
        </div>
      </div>
    </article>
  `;
}

export function renderProjectsGrid(projects, authors, container) {
  if (!projects.length) {
    showEmpty(container, 'Пока нет проектов');
    return;
  }
  container.innerHTML = `<div class="grid grid--2">${projects.map((p) => {
    const author = authors?.find((a) => a?.userId === p.authorId || a?.userId?.toString() === p.authorId?.toString());
    return renderProjectCard(p, author);
  }).join('')}</div>`;
}

export { showLoader, showEmpty };
