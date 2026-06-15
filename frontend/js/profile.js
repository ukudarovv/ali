import { api, getUploadUrl, formatDate, jobStatusLabel, showLoader, showEmpty } from './api.js';

export async function loadMyProfile() {
  const data = await api('/profiles/me');
  return data.data;
}

export async function loadPublicProfile(username) {
  const data = await api(`/profiles/${username}`);
  return data.data;
}

export async function updateProfile(body) {
  const data = await api('/profiles/me', { method: 'PUT', body });
  return data.data;
}

export async function uploadFile(endpoint, fieldName, file) {
  const formData = new FormData();
  formData.append(fieldName, file);
  return api(endpoint, { method: 'POST', body: formData });
}

export async function addSkill(name) {
  return api('/skills', { method: 'POST', body: { name } });
}

export async function deleteSkill(id) {
  return api(`/skills/${id}`, { method: 'DELETE' });
}

export async function addExperience(body) {
  return api('/experiences', { method: 'POST', body });
}

export async function deleteExperience(id) {
  return api(`/experiences/${id}`, { method: 'DELETE' });
}

export async function addEducation(body) {
  return api('/education', { method: 'POST', body });
}

export async function deleteEducation(id) {
  return api(`/education/${id}`, { method: 'DELETE' });
}

export async function addCertificate(title, file, receivedDate) {
  const formData = new FormData();
  formData.append('title', title);
  if (receivedDate) formData.append('receivedDate', receivedDate);
  if (file) formData.append('image', file);
  return api('/certificates', { method: 'POST', body: formData });
}

export async function deleteCertificate(id) {
  return api(`/certificates/${id}`, { method: 'DELETE' });
}

export function renderProfileHeader(profile, container) {
  const name = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || 'Без имени';
  const initials = (profile.firstName?.[0] || profile.username?.[0] || '?').toUpperCase();

  container.innerHTML = `
    <div class="profile-header">
      ${profile.banner
        ? `<img class="profile-banner" src="${getUploadUrl(profile.banner)}" alt="Баннер">`
        : '<div class="profile-banner profile-banner--empty"></div>'}
      <div class="profile-info">
        ${profile.avatar
          ? `<img class="profile-avatar" src="${getUploadUrl(profile.avatar)}" alt="${name}">`
          : `<div class="profile-avatar avatar--placeholder">${initials}</div>`}
        <div class="profile-meta">
          <h1>${name}</h1>
          ${profile.profession ? `<p class="profile-meta__profession">${profile.profession}</p>` : ''}
          ${profile.jobStatus ? `<span class="badge badge--status">${jobStatusLabel(profile.jobStatus)}</span>` : ''}
          ${profile.city || profile.country ? `<p class="profile-meta__profession">${[profile.city, profile.country].filter(Boolean).join(', ')}</p>` : ''}
          ${profile.shortDescription ? `<p style="margin-top:0.5rem">${profile.shortDescription}</p>` : ''}
        </div>
      </div>
    </div>
  `;
}

export function renderSkills(skills, container) {
  if (!skills.length) {
    container.innerHTML = '<p class="empty-state">Навыки не добавлены</p>';
    return;
  }
  container.innerHTML = `<div class="skills-list">${skills.map((s) => `<span class="badge badge--skill">${s.name}</span>`).join('')}</div>`;
}

export function renderExperiences(experiences, container) {
  if (!experiences.length) {
    container.innerHTML = '<p class="empty-state">Опыт не добавлен</p>';
    return;
  }
  container.innerHTML = experiences.map((e) => `
    <div class="experience-item">
      <h3>${e.position} — ${e.company}</h3>
      <p class="experience-item__period">${formatDate(e.startDate)} — ${e.isCurrent ? 'настоящее время' : formatDate(e.endDate)}</p>
      ${e.description ? `<p>${e.description}</p>` : ''}
    </div>
  `).join('');
}

export function renderEducation(education, container) {
  if (!education.length) {
    container.innerHTML = '<p class="empty-state">Образование не добавлено</p>';
    return;
  }
  container.innerHTML = education.map((e) => `
    <div class="education-item">
      <h3>${e.specialty} — ${e.institution}</h3>
      <p class="education-item__period">${formatDate(e.startDate)} — ${formatDate(e.endDate)}</p>
      ${e.description ? `<p>${e.description}</p>` : ''}
    </div>
  `).join('');
}

export { showLoader, showEmpty, getUploadUrl, formatDate, jobStatusLabel };
