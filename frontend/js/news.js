import { api, getUploadUrl, formatDate, showLoader, showEmpty } from './api.js';

export async function loadNews(params = {}) {
  const qs = new URLSearchParams(params).toString();
  const data = await api(`/news${qs ? `?${qs}` : ''}`);
  return data.data;
}

export async function loadNewsItem(slug) {
  const data = await api(`/news/${slug}`);
  return data.data;
}

export function renderNewsList(news, container) {
  if (!news.length) {
    showEmpty(container, 'Новостей пока нет');
    return;
  }

  container.innerHTML = `<div class="grid grid--2">${news.map((n) => `
    <article class="card">
      ${n.coverImage ? `<img class="card__image" src="${getUploadUrl(n.coverImage)}" alt="${n.title}">` : ''}
      <div class="card__body">
        <p class="news-card__date">${formatDate(n.createdAt)}</p>
        <h3 class="card__title"><a href="news-detail.html?slug=${n.slug}">${n.title}</a></h3>
        <p class="card__text">${n.excerpt || n.content?.substring(0, 150) || ''}</p>
        <a href="news-detail.html?slug=${n.slug}" class="btn btn--ghost btn--sm">Читать</a>
      </div>
    </article>
  `).join('')}</div>`;
}

export { showLoader, showEmpty };
