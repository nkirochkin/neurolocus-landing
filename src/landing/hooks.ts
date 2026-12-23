import { useEffect, useState, type RefObject } from 'react';

/** Плавное появление: true с момента, когда элемент впервые попал в экран. */
export function useRevealOnce(ref: RefObject<HTMLElement | null>) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, shown]);
  return shown;
}

/** Шапка: прячется при прокрутке вниз, появляется при прокрутке вверх. */
export function useHeaderState() {
  const [state, setState] = useState({ hidden: false, solid: false });
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const dy = y - last;
        setState((s) => {
          const solid = y > 8;
          let hidden = s.hidden;
          if (y < 120) hidden = false;
          else if (dy > 6) hidden = true;
          else if (dy < -6) hidden = false;
          return s.hidden === hidden && s.solid === solid ? s : { hidden, solid };
        });
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return state;
}

/** true, пока элемент виден на экране. */
export function useInView(ref: RefObject<HTMLElement | null>, rootMargin = '0px') {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false));
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}

/** true, когда верх элемента уже поднялся в нижние 10% экрана или выше (блок достигнут или пройден). */
export function useReached(ref: RefObject<HTMLElement | null>) {
  const [reached, setReached] = useState(false);
  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (!el) return;
      setReached(el.getBoundingClientRect().top < window.innerHeight * 0.9);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [ref]);
  return reached;
}
