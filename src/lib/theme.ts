export type Theme = 'light' | 'dark';

export const THEME_KEY = 'theme';

/**
 * Runs inline in <head>, before the first paint, so a stored theme does not
 * flash. Without a stored theme, CSS follows the device preference.
 */
export const THEME_INIT_SCRIPT = `try{const t=localStorage.getItem('${THEME_KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`;

interface ThemeEnvironment {
  root: { dataset: DOMStringMap };
  prefersDark: () => boolean;
  /** A function because reading `window.localStorage` can throw. */
  getStorage: () => Pick<Storage, 'setItem'>;
}

/** Switches to the opposite theme and remembers it when the browser allows it. */
export function toggleTheme({
  root,
  prefersDark,
  getStorage,
}: ThemeEnvironment): Theme {
  const current = root.dataset.theme ?? (prefersDark() ? 'dark' : 'light');
  const next: Theme = current === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    getStorage().setItem(THEME_KEY, next);
  } catch {
    // Storage is blocked: the choice lasts for the current page only.
  }
  return next;
}
