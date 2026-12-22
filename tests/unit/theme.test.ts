import { describe, expect, it, vi } from 'vitest';
import { THEME_INIT_SCRIPT, THEME_KEY, toggleTheme } from '../../src/lib/theme';

const blocked = () => {
  throw new Error('Storage is blocked');
};

describe('THEME_INIT_SCRIPT', () => {
  const run = (getItem: (key: string) => string | null) => {
    const dataset: DOMStringMap = {};
    new Function('localStorage', 'document', THEME_INIT_SCRIPT)(
      { getItem },
      { documentElement: { dataset } },
    );
    return dataset.theme;
  };

  it.each(['light', 'dark'])('applies the stored theme: %s', (theme) => {
    expect(run((key) => (key === THEME_KEY ? theme : null))).toBe(theme);
  });

  it('follows the device without a valid stored theme', () => {
    expect(run(() => null)).toBeUndefined();
    expect(run(() => 'blue')).toBeUndefined();
    expect(run(blocked)).toBeUndefined();
  });
});

describe('toggleTheme', () => {
  const setup = (theme: string | undefined, prefersDark: boolean) => {
    const root = { dataset: { theme } as DOMStringMap };
    const setItem = vi.fn();
    return {
      root,
      setItem,
      environment: {
        root,
        prefersDark: () => prefersDark,
        getStorage: () => ({ setItem }),
      },
    };
  };

  it.each([
    [undefined, false, 'dark'],
    [undefined, true, 'light'],
    ['light', true, 'dark'],
    ['dark', false, 'light'],
  ])('from %s (device dark: %s) goes to %s', (theme, dark, expected) => {
    const { root, setItem, environment } = setup(theme, dark);
    expect(toggleTheme(environment)).toBe(expected);
    expect(root.dataset.theme).toBe(expected);
    expect(setItem).toHaveBeenCalledWith(THEME_KEY, expected);
  });

  it('still changes the theme when storage is blocked', () => {
    const { root, environment } = setup('light', false);
    expect(toggleTheme({ ...environment, getStorage: blocked })).toBe('dark');
    expect(root.dataset.theme).toBe('dark');
  });
});
