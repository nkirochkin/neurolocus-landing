import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useMedia } from './hooks';

type Shot = { hideTask?: boolean; src: string; top: string; sub: string };

type Props = {
  shots: Shot[];
  start: number;
  labels: { prev: string; next: string; slide: string };
};

// Для десктопа смещения в процентах ширины телефона, для мобильного в px.
// Figma 227:821: центр 220, соседние 185 (сдвиг 120 px = 54.8% ширины, ниже на 39 px = 8% высоты), прозрачность 32%.
const DESKTOP = { dx: [0, 54.8, 80], scale: [1, 185 / 220, 0.72], dy: [0, 8.02, 12], opacity: [1, 0.32, 0] };
const MOBILE = { dx: [0, 205, 380, 520], scale: [1, 148 / 172, 130 / 172, 120 / 172], dy: [0, 26, 40, 48], opacity: [1, 1, 0, 0] };

function lerp(arr: number[], t: number) {
  const a = Math.min(Math.floor(t), arr.length - 1);
  const b = Math.min(a + 1, arr.length - 1);
  const f = Math.min(t - a, 1);
  return arr[a] + (arr[b] - arr[a]) * f;
}

export function Gallery({ shots, start, labels }: Props) {
  const [index, setIndex] = useState(start);
  const [drag, setDrag] = useState(0); // смещение перетаскивания в слайдах
  const isDesktop = useMedia('(min-width: 900px)');
  const stepPx = isDesktop ? 120 : MOBILE.dx[1];
  const geo = isDesktop ? DESKTOP : MOBILE;
  const stage = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ x: number; id: number; moved: boolean } | null>(null);

  const go = useCallback((i: number) => setIndex(Math.max(0, Math.min(shots.length - 1, i))), [shots.length]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragState.current = { x: e.clientX, id: e.pointerId, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragState.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (d.moved) setDrag(-dx / stepPx);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = dragState.current;
    dragState.current = null;
    if (!d || !d.moved) return;
    const dx = e.clientX - d.x;
    const step = Math.abs(dx) > 40 ? Math.max(1, Math.round(Math.abs(dx) / stepPx)) * -Math.sign(dx) : 0;
    setDrag(0);
    go(index + step);
  };

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(index - 1);
      if (e.key === 'ArrowRight') go(index + 1);
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, [index, go]);

  const pos = Math.max(0, Math.min(shots.length - 1, index + drag));
  const unit = isDesktop ? '%' : 'px';

  return (
    <div className="nkl-gallery-wrap">
      <h2 className="nkl-gallery__caption" aria-live="polite" aria-atomic="true">
        {shots.map((s, i) => (
          <span key={s.top} aria-hidden={i !== index}>
            {s.top}<br /><small>{s.sub}</small>
          </span>
        ))}
      </h2>
      <div
        ref={stage}
        className={'nkl-gallery' + (drag ? ' is-dragging' : '')}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { dragState.current = null; setDrag(0); }}
      >
        <div className="nkl-gallery__glow" />
        {shots.map((s, i) => {
          const o = i - pos;
          const a = Math.abs(o);
          const sign = Math.sign(o);
          const style: CSSProperties = {
            transform: `translate3d(${sign * lerp(geo.dx, a)}${unit}, ${lerp(geo.dy, a)}${unit}, 0) scale(${lerp(geo.scale, a)})`,
            opacity: lerp(geo.opacity, a),
            pointerEvents: a >= 2 ? 'none' : undefined,
            zIndex: 10 - Math.round(a),
          };
          return (
            <button
              key={s.top + s.sub}
              type="button"
              className="nkl-gallery__item"
              style={style}
              aria-label={`${labels.slide} ${i + 1}: ${s.top} ${s.sub}`}
              aria-current={i === index}
              tabIndex={-1}
              onClick={() => {
                if (i !== index) go(i);
              }}
            >
              <div className="nkl-device">
                <div className="nkl-device__screen" data-hide-task={s.hideTask || undefined}>
                  <img src={s.src} alt="" loading={a < 2 ? 'eager' : 'lazy'} draggable={false} />
                </div>
                <div className="nkl-device__island" />
              </div>
            </button>
          );
        })}
      </div>
      <div className="nkl-gallery__controls">
        <button type="button" className="nkl-gallery__arrow" disabled={index === 0} aria-label={labels.prev} onClick={() => go(index - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <div className="nkl-dots">
          {shots.map((s, i) => (
            <button key={s.top + s.sub} type="button" aria-label={`${labels.slide} ${i + 1}`} aria-current={i === index} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" className="nkl-gallery__arrow" disabled={index === shots.length - 1} aria-label={labels.next} onClick={() => go(index + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>
  );
}
