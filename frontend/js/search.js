import { api, getUploadUrl, jobStatusLabel, showLoader, showEmpty } from './api.js';

export async function searchSpecialists(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const data = await api(`/profiles${qs ? `?${qs}` : ''}`);
  return data.data;
}

export function renderSpecialistCard(profile) {
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || profile.username || 'Специалист';
  const initials = (profile.firstName?.[0] || profile.username?.[0] || '?').toUpperCase();
  const skills = (profile.skills || []).slice(0, 4);

  return `
    <article class="card">
      <div class="card__body">
        <div style="display:flex;gap:0.75rem;align-items:center;margin-bottom:0.75rem">
          ${profile.avatar
            ? `<img class="avatar avatar--lg" src="${getUploadUrl(profile.avatar)}" alt="${name}">`
            : `<div class="avatar avatar--lg avatar--placeholder">${initials}</div>`}
          <div>
            <h3 class="card__title">${name}</h3>
            <p class="card__text">${profile.profession || 'Специалист'}</p>
            ${profile.jobStatus ? `<span class="badge badge--status">${jobStatusLabel(profile.jobStatus)}</span>` : ''}
          </div>
        </div>
        <p class="card__text">${[profile.city, profile.country].filter(Boolean).join(', ')}</p>
        <div class="skills-list" style="margin:0.75rem 0">${skills.map((s) => `<span class="badge badge--skill">${s.name}</span>`).join('')}</div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
          ${profile.username ? `<a href="public-profile.html?username=${profile.username}" class="btn btn--ghost btn--sm">Профиль</a>` : ''}
          <a href="messages.html?userId=${profile.userId}" class="btn btn--primary btn--sm">Написать</a>
        </div>
      </div>
    </article>
  `;
}

export function renderSpecialistsGrid(profiles, container) {
  if (!profiles.length) {
    showEmpty(container, 'Ничего не найдено');
    return;
  }
  container.innerHTML = `<div class="grid grid--2">${profiles.map(renderSpecialistCard).join('')}</div>`;
}

export { showLoader, showEmpty };
