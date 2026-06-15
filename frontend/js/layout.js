export function getHeader(active = '') {
  const links = [
    { href: '/index.html', label: 'Главная', key: 'home' },
    { href: '/pages/specialists.html', label: 'Специалисты', key: 'specialists' },
    { href: '/pages/projects.html', label: 'Проекты', key: 'projects' },
    { href: '/pages/news.html', label: 'Новости', key: 'news' },
  ];

  return `
    <header class="header">
      <div class="container header__inner">
        <a href="/index.html" class="logo">Portfolio Platform</a>
        <nav class="nav">
          ${links.map((l) => `<a href="${l.href}" class="${active === l.key ? 'active' : ''}">${l.label}</a>`).join('')}
        </nav>
        <div class="header__actions">
          <button id="theme-toggle" class="btn btn--ghost btn--icon" title="Тема">🌙</button>
          <div id="nav-auth">
            <a href="/pages/login.html" class="btn btn--ghost">Войти</a>
            <a href="/pages/register.html" class="btn btn--primary">Регистрация</a>
          </div>
          <div id="nav-user" hidden class="user-menu">
            <a href="/pages/profile.html" class="btn btn--ghost btn--sm">Профиль</a>
            <a href="/pages/messages.html" class="btn btn--ghost btn--sm">💬</a>
            <a href="/pages/notifications.html" class="btn btn--ghost btn--sm">🔔</a>
            <span id="nav-username" class="user-menu__email"></span>
            <a href="#" id="logout-btn" class="btn btn--ghost btn--sm">Выйти</a>
          </div>
        </div>
      </div>
    </header>
  `;
}

export function getFooter() {
  return `
    <footer class="footer">
      <div class="container footer__inner">
        <div>
          <div class="footer__title">Portfolio Platform</div>
          <p class="footer__copy">Платформа для создания портфолио и поиска специалистов.</p>
        </div>
        <div class="footer__links">
          <a href="/pages/specialists.html">Специалисты</a>
          <a href="/pages/projects.html">Проекты</a>
          <a href="/pages/news.html">Новости</a>
          <a href="/pages/register.html">Регистрация</a>
        </div>
        <p class="footer__copy">&copy; 2026 Portfolio Platform</p>
      </div>
    </footer>
  `;
}

export function getStyles(extra = '') {
  return `
    <link rel="stylesheet" href="/css/variables.css">
    <link rel="stylesheet" href="/css/reset.css">
    <link rel="stylesheet" href="/css/layout.css">
    <link rel="stylesheet" href="/css/components.css">
    <link rel="stylesheet" href="/css/themes.css">
    ${extra}
  `;
}

export function initPage(active) {
  const headerEl = document.getElementById('app-header');
  const footerEl = document.getElementById('app-footer');
  if (headerEl) headerEl.innerHTML = getHeader(active);
  if (footerEl) footerEl.innerHTML = getFooter();
}
