import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { IconArrow } from './icons';

type Props = {
  images: { src: string; alt: string }[];
  index: number;
  onChange: (i: number) => void;
  onClose: () => void;
  labels: { close: string; prev: string; next: string };
  theme: string;
};

export function Lightbox({ images, index, onChange, onClose, labels, theme }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length);
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, images.length, onChange, onClose]);

  const img = images[index];
  return createPortal(
    <div className="nkl" data-theme={theme} style={{ background: 'none' }}>
      <div className="nkl-lightbox" role="dialog" aria-modal="true" aria-label={img.alt} onClick={onClose}>
        <img src={img.src} alt={img.alt} onClick={(e) => e.stopPropagation()} />
        <button type="button" className="nkl-lightbox__close" aria-label={labels.close} onClick={onClose}>
          ×
        </button>
        {images.length > 1 && (
          <>
            <button
              type="button"
              className="nkl-lightbox__nav nkl-lightbox__nav--prev"
              aria-label={labels.prev}
              onClick={(e) => {
                e.stopPropagation();
                onChange((index - 1 + images.length) % images.length);
              }}
            >
              <IconArrow />
            </button>
            <button
              type="button"
              className="nkl-lightbox__nav nkl-lightbox__nav--next"
              aria-label={labels.next}
              onClick={(e) => {
                e.stopPropagation();
                onChange((index + 1) % images.length);
              }}
            >
              <IconArrow />
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
