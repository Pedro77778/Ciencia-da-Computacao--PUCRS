(() => {
  const storageKey = 'alest-linked-list-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const savedTheme = () => { try { const value = localStorage.getItem(storageKey); return value === 'light' || value === 'dark' ? value : null; } catch { return null; } };
  const updateButton = theme => {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    const dark = theme === 'dark';
    button.textContent = dark ? '☀ Tema claro' : '☾ Tema escuro';
    button.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
    button.setAttribute('aria-pressed', String(dark));
  };
  const applyTheme = theme => { document.documentElement.dataset.theme = theme; document.documentElement.style.colorScheme = theme; updateButton(theme); };
  applyTheme(savedTheme() || (systemTheme.matches ? 'dark' : 'light'));
  document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const button = document.createElement('button');
    button.className = 'theme-toggle'; button.type = 'button';
    button.addEventListener('click', () => {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(storageKey, theme); } catch { /* tema local */ }
      applyTheme(theme);
    });
    header.appendChild(button); updateButton(document.documentElement.dataset.theme);
  });
  systemTheme.addEventListener('change', event => { if (!savedTheme()) applyTheme(event.matches ? 'dark' : 'light'); });
})();
