import { useEffect, useRef, useState } from 'react';

export interface ProofItem { src: string; alt: string; caption?: string }
interface Props {
  items: ProofItem[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
}

export function ProofViewer({ items, index, onClose, onIndex }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState<string | null>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    // Keyboard activation opens immediately; pointer activation gets a brief arrival cue.
    if (!opener?.matches(':focus-visible') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialog.animate([{ opacity: 0, transform: 'scale(.98)' }, { opacity: 1, transform: 'scale(1)' }], {
        duration: 160, easing: getComputedStyle(dialog).getPropertyValue('--ease-out').trim(),
      });
    }
    return () => {
      dialog.getAnimations().forEach((animation) => animation.cancel());
      dialog.close();
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);
  const item = items[index];
  if (!item) return null;
  const move = (step: number) => onIndex((index + step + items.length) % items.length);
  return (
    <dialog ref={ref} className="proof-viewer" aria-labelledby="proof-caption"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <header className="proof-toolbar">
        <p id="proof-caption">{item.caption ?? item.alt}</p>
        <button type="button" autoFocus onClick={onClose}>Close</button>
      </header>
      {failed === item.src ? <p className="proof-error">Preview unavailable. Open the original below.</p> :
        <img src={item.src} alt={item.alt} loading="lazy" decoding="async" onError={() => setFailed(item.src)} />}
      <footer className="proof-toolbar">
        <div className="proof-navigation">
          <button type="button" aria-label="Previous proof" disabled={items.length < 2} onClick={() => move(-1)}>Previous</button>
          <span className="numeral" aria-live="polite">{index + 1} of {items.length}</span>
          <button type="button" aria-label="Next proof" disabled={items.length < 2} onClick={() => move(1)}>Next</button>
        </div>
        <a href={item.src} target="_blank" rel="noopener noreferrer">Open original</a>
      </footer>
    </dialog>
  );
}
