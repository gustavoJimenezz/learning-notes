// Loaded in <head> without defer, so the theme is set before the first paint.
(() => {
  const root = document.documentElement;
  root.classList.add('cs-js');
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch {
    // The device preference applies.
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('[data-theme-toggle]').onclick = () => {
      const isDark = root.dataset.theme
        ? root.dataset.theme === 'dark'
        : matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = isDark ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', root.dataset.theme);
      } catch {
        // The change lasts for this page.
      }
    };
  });
})();
