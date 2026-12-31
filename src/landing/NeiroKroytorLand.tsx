import { useMemo, useRef, useState, type FormEvent, type JSX, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import './landing.css';
import { dict, type Lang } from './i18n';
import { books, chatMeta, diplomas, shots, START_SHOT, storyAvatars, tv, type ShotName } from './data';
import { useHeaderState, useMedia, useInView, useReached, useRevealOnce } from './hooks';
import { Gallery } from './Gallery';
import { Lightbox } from './Lightbox';
import {
  IconArrow,
  IconBrain,
  IconBulb,
  IconCard,
  IconChat,
  IconGift,
  IconHead,
  IconLayers,
  IconLock,
  IconSearch,
  IconTimer,
  IconMoon,
  IconStar,
  IconYandex,
  LogoMark,
} from './icons';

export type Theme = 'light' | 'dark';
export type StartSource = 'header' | 'hero' | 'sticky' | 'final';

export interface NeiroKroytorLandProps {
  lang?: Lang;
  onLangChange?: (lang: Lang) => void;
  theme?: Theme;
  onThemeToggle?: () => void;
  /** «Начать». В приложении здесь открывается окно входа. email передаётся из формы, если введён. */
  onStart?: (source: StartSource, email?: string) => void;
  /** «Войти через Яндекс». */
  onYandex?: () => void;
  /** Где лежат картинки (по умолчанию /landing/). */
  assetsBase?: string;
  /** Ссылка на свидетельство РЦИС. Пустая строка отключает ссылку. */
  certificateUrl?: string;
  /** Адрес экрана приложения в галерее. По умолчанию {assetsBase}shots/{name}-night.webp */
  shotSrc?: (name: ShotName) => string;
  /** Показывать ли собственную шапку лендинга. */
  showHeader?: boolean;
}

const benefitIcons = [IconLayers, IconMoon, IconChat, IconBulb, IconSearch, IconTimer, IconHead, IconBrain];
const desktopBenefits = [1, 2, 4, 5, 0, 3, 6, 7];
const mobileBenefits = benefitIcons.map((_, i) => i);

function Stars() {
  return (
    <span className="nkl-stars" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <IconStar key={i} />
      ))}
    </span>
  );
}

function Trust({ items }: { items: string[] }) {
  const icons = [IconGift, IconCard, IconLock];
  return (
    <ul className="nkl-trust">
      {items.map((t, i) => {
        const I = icons[i];
        return (
          <li key={t}>
            <I />
            {t}
          </li>
        );
      })}
    </ul>
  );
}

// Плавное появление. Состояние «показан» хранится в React, а не в classList,
// иначе при перерисовке (например, раскрытии истории) React затирает класс is-in и блок пропадает.
function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }: { as?: keyof JSX.IntrinsicElements; delay?: number; className?: string; children: ReactNode } & Record<string, unknown>) {
  const T = Tag as 'div';
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRevealOnce(ref);
  return (
    <T ref={ref} className={`nkl-reveal${shown ? ' is-in' : ''} ${className}`} style={{ ['--d' as string]: `${delay}s` }} {...rest}>
      {children}
    </T>
  );
}

export default function NeiroKroytorLand({
  lang = 'ru',
  onLangChange,
  theme = 'light',
  onThemeToggle,
  onStart,
  onYandex,
  assetsBase = '/landing/',
  showHeader = true,
  certificateUrl = `${assetsBase}rcisCert.pdf`,
  shotSrc,
}: NeiroKroytorLandProps) {
  const t = dict[lang];
  const certificate = (
    <>
      <span
        aria-hidden="true"
        className="nkl-certificate__mark"
        style={{ ['--rcis-mark' as string]: `url("${assetsBase}rcis-mark.png")` }}
      />
      <strong>{t.method.registration}</strong>
      <span className="nkl-certificate__text">{t.method.certificate}</span>
      {certificateUrl && (
        <span className="nkl-certificate__link">
          {t.method.certificateLabel}
          <span>№ 0859-349-495 <IconArrow /></span>
        </span>
      )}
    </>
  );
  const root = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLElement>(null);
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const header = useHeaderState();
  const benefitOrder = useMedia('(min-width: 900px)') ? desktopBenefits : mobileBenefits;
  const finalReached = useReached(finalRef);
  const heroCtaInView = useInView(heroCtaRef);
  const [email, setEmail] = useState('');
  const [box, setBox] = useState<{ set: 'books' | 'tv' | 'docs'; i: number } | null>(null);

  const img = (name: string) => `${assetsBase}${name}.webp`;
  const photo = theme === 'dark' ? img('photo-dark') : img('photo');

  const galleryShots = useMemo(
    () => shots.map((s, i) => ({ hideTask: s === 'home' && !shotSrc, src: shotSrc ? shotSrc(s) : `${assetsBase}shots/${s}-night.webp`, ...t.app.shots[i] })),
    [t, shotSrc, assetsBase],
  );

  const sets = useMemo(
    () => ({
      books: books.map((b, i) => ({ src: img(b), alt: t.method.bookAlt.replace('{n}', String(i + 1)).replace('{total}', String(books.length)) })),
      tv: tv.map((v, i) => ({ src: img(v), alt: `${t.method.tvItems[i].channel}, ${t.method.tvItems[i].show}` })),
      docs: diplomas.map((d, i) => ({ src: img(d), alt: t.method.docAlt.replace('{n}', String(i + 1)).replace('{total}', String(diplomas.length)) })),
    }),
    [t, assetsBase], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const start = (source: StartSource) => onStart?.(source, email.trim() || undefined);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    start('final');
  };

  // отзывы колонками по три (как в макете)
  const cols = [0, 1, 2].map((c) => [c, c + 3, c + 6]);

  return (
    <div ref={root} className="nkl" data-theme={theme} lang={lang}>
      {showHeader && (
        <header className={`nkl-header${header.hidden ? ' is-hidden' : ''}${header.solid ? ' is-solid' : ''}`}>
          <div className="nkl-header__in">
            <a className="nkl-logo" href="#top" aria-label="NeuroLocus">
              <LogoMark />
              <span>
                <span className="nkl-logo__name">{t.brand.name}</span>
                <span className="nkl-logo__by">{t.brand.by}</span>
              </span>
            </a>
            <div className="nkl-lang">
              <button type="button" aria-pressed={lang === 'ru'} onClick={() => onLangChange?.('ru')}>
                RU
              </button>
              <span>/</span>
              <button type="button" aria-pressed={lang === 'en'} onClick={() => onLangChange?.('en')}>
                EN
              </button>
            </div>
            <button
              type="button"
              className="nkl-theme"
              aria-label={theme === 'dark' ? t.header.themeLight : t.header.themeDark}
              title={theme === 'dark' ? t.header.themeLight : t.header.themeDark}
              onClick={onThemeToggle}
            >
              {theme === 'light' ? <IconMoon /> : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </svg>
              )}
            </button>
          </div>
        </header>
      )}

      <main id="top">
        {/* 01 Первый экран */}
        <section className="nkl-hero">
          <div className="nkl-wrap nkl-hero__layout">
            <div className="nkl-hero__first">
              <div className="nkl-hero__text">
                <h1 className="nkl-h1">
                  <strong>{t.hero.title}</strong>
                  <br />
                  {t.hero.titleAccent}
                </h1>
                <p className="nkl-hero__lead">{t.hero.subtitle}</p>
              </div>
              <Reveal className="nkl-hero__media" delay={0.15}>
                <div className="nkl-hero__glow" />
                <div className="nkl-hero__photo">
                  <img src={photo} alt={t.method.name} width={1536} height={1024} fetchPriority="high" />
                </div>
              </Reveal>
              <Reveal as="figure" className="nkl-hero__quote nkl-quote" delay={0.1}>
                <div>
                  <p>{t.hero.quote}</p>
                  <cite>{t.hero.quoteCaption}</cite>
                </div>
              </Reveal>
              <Reveal className="nkl-hero__cta" delay={0.15}>
                <div ref={heroCtaRef} className="nkl-hero__cta-sensor" aria-hidden />
                <button type="button" className="nkl-btn" onClick={() => start('hero')}>
                  {t.hero.start}
                  <IconArrow />
                </button>
                <Trust items={t.hero.trust} />
              </Reveal>
            </div>
            <Gallery shots={galleryShots} start={START_SHOT} labels={t.app} />
          </div>
        </section>

        {/* 03 Как на личной сессии */}
        <section className="nkl-section nkl-benefits">
          <div className="nkl-wrap">
            <Reveal as="h2" className="nkl-h2">
              {t.benefits.title}
            </Reveal>
            <ul className="nkl-benefits__list">
              {benefitOrder.map((i, position) => {
                const b = t.benefits.items[i];
                const I = benefitIcons[i];
                return (
                  <Reveal as="li" key={b} className="nkl-benefit" delay={position * 0.025}>
                    <span className="nkl-benefit__icon">
                      <I />
                    </span>
                    <span>{b}</span>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 04 Отзывы */}
        <section className="nkl-section nkl-reviews">
          <div className="nkl-wrap">
            <Reveal className="nkl-reviews__head">
              <div className="nkl-rating">
                <span className="nkl-rating__value">{t.rating.value}</span>
                <span>
                  <Stars />
                  <span className="nkl-rating__caption">{t.rating.caption}</span>
                </span>
              </div>
              <h2 className="nkl-h2 nkl-pre">{t.reviews.title}</h2>
            </Reveal>
          </div>
          <ReviewsScroller>
            {cols.map((col, ci) => (
              <div className="nkl-reviews__col" key={ci}>
                {col.map((i) => {
                  const r = t.reviews.chat[i];
                  const m = chatMeta[i];
                  return (
                    <Reveal as="article" key={i} className="nkl-review" delay={(i % 3) * 0.06}>
                      <div className="nkl-review__head">
                        <span className="nkl-avatar" aria-hidden>
                          {r.name[0]}
                        </span>
                        <span className="nkl-review__name">{r.name}</span>
                        {m.time && <span className="nkl-review__time">{m.time}</span>}
                      </div>
                      <p className="nkl-review__text">{r.text}</p>
                      {m.reactions && (
                        <div className="nkl-reactions">
                          {m.reactions.map(([e, n]) => (
                            <span key={e}>
                              {e} {n}
                            </span>
                          ))}
                        </div>
                      )}
                    </Reveal>
                  );
                })}
              </div>
            ))}
          </ReviewsScroller>

          <div className="nkl-stories">
            <div className="nkl-wrap nkl-stories__head">
              <Reveal>
                <h3 className="nkl-h3">{t.reviews.storiesTitle}</h3>
                <p className="nkl-stories__note">{t.reviews.storiesNote}</p>
              </Reveal>
            </div>
            <div className="nkl-scroller nkl-stories__row">
              {t.reviews.stories.map((s, i) => (
                <Story key={s.name} story={s} avatar={img(storyAvatars[i])} source={t.reviews.source} more={t.reviews.more} less={t.reviews.less} id={`nkl-story-${i}`} delay={i * 0.08} />
              ))}
            </div>
          </div>
        </section>

        {/* 05 На чём основан процесс */}
        <section className="nkl-section nkl-method">
          <div className="nkl-wrap">
            <Reveal as="h2" className="nkl-h2">
              {t.method.title}
            </Reveal>
            <div className="nkl-method__about">
              <Reveal className="nkl-method__left">
                <div className="nkl-author">
                  <img src={img('author')} alt="" width={64} height={64} loading="lazy" />
                  <div>
                    <span>{t.method.eyebrow}</span>
                    <b>{t.method.name}</b>
                  </div>
                </div>
                <ul className="nkl-stats">
                  {t.method.stats.map((s) => (
                    <li key={s.label}>
                      <b>{s.value}</b>
                      <span>{s.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="nkl-method__phone">{t.method.phone}</p>
              </Reveal>
              <div className="nkl-method__right">
                {t.method.blocks.map((b, i) => (
                  <Reveal key={b.title} className="nkl-method__block" delay={i * 0.06}>
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </Reveal>
                ))}
                <Reveal>
                  {certificateUrl ? (
                    <a className="nkl-certificate" href={certificateUrl} target="_blank" rel="noopener noreferrer">
                      {certificate}
                    </a>
                  ) : (
                    <div className="nkl-certificate">{certificate}</div>
                  )}
                </Reveal>
              </div>
            </div>
          </div>

          <div className="nkl-proof">
            {(
              [
                ['books', t.method.books, 'nkl-thumb--book'],
                ['tv', t.method.tv, 'nkl-thumb--tv'],
                ['docs', t.method.diplomas, 'nkl-thumb--doc'],
              ] as const
            ).map(([key, label, cls]) => (
              <Reveal key={key}>
                <p className="nkl-proof__label">{label}</p>
                <div className="nkl-scroller nkl-proof__row">
                  {sets[key].map((it, i) => (
                    <button key={it.src} type="button" className={`nkl-thumb ${cls}`} aria-label={it.alt} onClick={() => setBox({ set: key, i })}>
                      <img src={it.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 06 Финальный блок */}
        <section ref={finalRef} className="nkl-final" id="start">
          <div className="nkl-wrap">
            <Reveal className="nkl-final__panel">
              <div className="nkl-final__top">
                <div className="nkl-final__text">
                  <h2 className="nkl-h2 nkl-pre">{t.final.title}</h2>
                  <p>{t.final.subtitle}</p>
                </div>
                <form className="nkl-form" onSubmit={submit} noValidate>
                  <button type="button" className="nkl-form__yandex" onClick={onYandex}>
                    <IconYandex />
                    {t.final.yandex}
                  </button>
                  <span className="nkl-form__or">{t.final.or}</span>
                  <input
                    className="nkl-form__input"
                    type="email"
                    name="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder={t.final.email}
                    aria-label={t.final.email}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button type="submit" className="nkl-btn">
                    {t.final.start}
                    <IconArrow />
                  </button>
                  <Trust items={t.hero.trust} />
                </form>
              </div>
              <div className="nkl-steps">
                <p className="nkl-steps__title">{t.final.stepsTitle}</p>
                <ol>
                  {t.final.steps.map((s, i) => (
                    <li key={s} className="nkl-step">
                      <span>0{i + 1}</span>
                      <p>{s}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 07 Подвал */}
      <footer className="nkl-footer">
        <div className="nkl-wrap nkl-footer__in">
          <p className="nkl-footer__disclaimer">{t.footer.disclaimer}</p>
          <div className="nkl-footer__company">
            <b>{t.footer.company}</b>
            <span>{t.footer.ids}</span>
            <a href={`mailto:${t.footer.email}`}>{t.footer.email}</a>
          </div>
          <nav className="nkl-footer__docs" aria-label="Документы">
            {t.footer.docs.map((d) => (
              <a key={d.href} href={d.href}>
                {d.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      {/* Закреплённая кнопка, только мобайл */}
      <div className={`nkl-sticky${finalReached || heroCtaInView ? ' is-hidden' : ''}`}>
        <div className="nkl-sticky__in">
          <button type="button" className="nkl-btn" onClick={() => start('sticky')}>
            {t.hero.start}
            <IconArrow />
          </button>
          <Trust items={t.hero.trust} />
        </div>
      </div>

      {box && (
        <Lightbox
          images={sets[box.set]}
          index={box.i}
          onChange={(i) => setBox({ ...box, i })}
          onClose={() => setBox(null)}
          labels={{ close: t.method.close, prev: t.app.prev, next: t.app.next }}
          theme={theme}
        />
      )}
    </div>
  );
}

/** Горизонтальная лента отзывов с полосой прогресса (на десктопе становится сеткой 3 × 3). */
function ReviewsScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  return (
    <>
      <div
        ref={ref}
        className="nkl-scroller nkl-reviews__grid"
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = el.scrollWidth - el.clientWidth;
          setP(max > 0 ? el.scrollLeft / max : 0);
        }}
      >
        {children}
      </div>
      <div className="nkl-progress" aria-hidden>
        <span style={{ transform: `translateX(${p * 199}%)` }} />
      </div>
    </>
  );
}

/** Карточка истории. «Читать полностью» плавно раскрывает текст по высоте. */
function Story({
  story,
  avatar,
  source,
  more,
  less,
  id,
  delay,
}: {
  story: { name: string; quote: string; text: string };
  avatar: string;
  source: string;
  more: string;
  less: string;
  id: string;
  delay: number;
}) {
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(false); // показан полный текст (во время раскрытия и после)
  const body = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);

  const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toggle = () => {
    const b = body.current;
    const p = text.current;
    if (!b || !p) return;
    if (!open) {
      const from = b.offsetHeight;
      flushSync(() => {
        setFull(true);
        setOpen(true);
      });
      if (reduced()) return;
      const to = p.scrollHeight;
      b.style.height = `${from}px`;
      void b.offsetHeight;
      b.style.height = `${to}px`;
    } else {
      if (reduced()) {
        setOpen(false);
        setFull(false);
        return;
      }
      const from = b.offsetHeight;
      const lines = parseFloat(getComputedStyle(b).getPropertyValue('--clamp')) || 3;
      const to = parseFloat(getComputedStyle(p).lineHeight) * lines;
      b.style.height = `${from}px`;
      void b.offsetHeight;
      b.style.height = `${to}px`;
      setOpen(false);
    }
  };

  const onEnd = (e: React.TransitionEvent) => {
    if (e.target !== body.current || e.propertyName !== 'height') return;
    const b = body.current;
    if (open) b.style.height = 'auto';
    else {
      setFull(false);
      b.style.height = '';
    }
  };

  return (
    <Reveal as="article" className={`nkl-story${open ? ' is-open' : ''}`} delay={delay}>
      <div className="nkl-story__author">
        <img src={avatar} alt="" width={40} height={40} loading="lazy" />
        <div>
          <b>{story.name}</b>
          <span>{source}</span>
        </div>
      </div>
      <p className="nkl-story__quote">«{story.quote}»</p>
      <div className="nkl-story__body" ref={body} onTransitionEnd={onEnd}>
        <p ref={text} className={`nkl-story__text${full ? ' is-full' : ''}`} id={id}>
          {full ? story.text : story.text.replace(/\s*\n+\s*/g, ' ')}
        </p>
      </div>
      <button type="button" className="nkl-story__more" aria-expanded={open} aria-controls={id} onClick={toggle}>
        {open ? less : more}
      </button>
    </Reveal>
  );
}
