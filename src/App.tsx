// Демо-обёртка для превью на Vercel. В приложении вместо неё
// компонент NeiroKroytorLand получает тему, язык и колбэки от приложения.
import { useEffect, useState } from 'react';
import NeiroKroytorLand, { type StartSource, type Theme } from './landing/NeiroKroytorLand';
import type { Lang } from './landing/i18n';
import type { ShotName } from './landing/data';

// В превью ночные экраны лежат в репозитории, дневные пока берутся с сервера приложения.
// После встраивания оба набора приложение отдаёт само, этот проп не нужен.
const APP_ORIGIN = 'https://46-224-229-207.sslip.io';
const shotSrc = (name: ShotName, theme: Theme) =>
  theme === 'dark' ? `/landing/shots/${name}-night.webp` : `${APP_ORIGIN}/home-land/shots/${name}-day.webp`;

const read = <T extends string>(key: string, allowed: T[]): T | null => {
  try {
    const v = localStorage.getItem(key) as T | null;
    return v && allowed.includes(v) ? v : null;
  } catch {
    return null;
  }
};
const write = (key: string, v: string) => {
  try {
    localStorage.setItem(key, v);
  } catch {
    /* noop */
  }
};

export default function App() {
  const [theme, setTheme] = useState<Theme>(
    () => read<Theme>('nkl-theme', ['light', 'dark']) ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  );
  const [lang, setLang] = useState<Lang>(() => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'ru') return q;
    return read<Lang>('nkl-lang', ['ru', 'en']) ?? 'ru';
  });
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    // цвет панелей браузера под текущую тему
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.remove());
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = theme === 'dark' ? '#0e111c' : '#faf8f4';
    document.head.appendChild(meta);
    document.documentElement.lang = lang;
  }, [theme, lang]);

  const onStart = (source: StartSource, email?: string) => {
    if (source !== 'final') {
      document.getElementById('start')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setToast(lang === 'ru' ? `Здесь откроется вход в приложение${email ? ` для ${email}` : ''}` : `The app sign-in opens here${email ? ` for ${email}` : ''}`);
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <>
      <NeiroKroytorLand
        theme={theme}
        lang={lang}
        onThemeToggle={() => {
          const next = theme === 'dark' ? 'light' : 'dark';
          setTheme(next);
          write('nkl-theme', next);
        }}
        onLangChange={(l) => {
          setLang(l);
          write('nkl-lang', l);
        }}
        onStart={onStart}
        onYandex={() => onStart('final')}
        shotSrc={shotSrc}
      />
      {toast && (
        <div
          role="status"
          style={{
            position: 'fixed',
            left: '50%',
            bottom: 24,
            transform: 'translateX(-50%)',
            zIndex: 200,
            padding: '12px 18px',
            borderRadius: 12,
            background: '#172048',
            color: '#fff',
            font: '14px/20px Geist, sans-serif',
            boxShadow: '0 10px 30px rgba(0,0,0,.2)',
          }}
        >
          {toast}
        </div>
      )}
    </>
  );
}
