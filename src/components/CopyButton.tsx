import { useEffect, useRef, useState } from 'react';

interface CopyButtonProps {
  value: string;
  label?: string;
}

function copyWithSelection(value: string) {
  const text = document.createElement('textarea');
  const focused = document.activeElement;
  text.value = value;
  text.readOnly = true;
  text.className = 'clipboard-buffer';
  document.body.append(text);
  text.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    text.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  }
}

export function CopyButton({ value, label = 'Copy' }: CopyButtonProps) {
  const [result, setResult] = useState<'idle' | 'copied' | 'failed'>('idle');
  const reset = useRef<number>(undefined);
  const attempt = useRef(0);

  useEffect(() => () => {
    attempt.current++;
    window.clearTimeout(reset.current);
  }, []);

  const onCopy = async () => {
    const currentAttempt = ++attempt.current;
    window.clearTimeout(reset.current);
    let copied = false;

    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      if (attempt.current !== currentAttempt) return;
      copied = copyWithSelection(value);
    }
    if (attempt.current !== currentAttempt) return;

    setResult(copied ? 'copied' : 'failed');
    if (copied) reset.current = window.setTimeout(() => setResult('idle'), 2000);
  };

  return (
    <span className="copy-control">
      <button type="button" onClick={onCopy} className="btn btn-secondary copy-btn" aria-label={label} data-copied={result === 'copied'}>
        {result === 'copied' ? (
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8.5 6.5 12 13 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="5.5" y="5.5" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M10.5 5.5v-1a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        )}
        {result === 'copied' ? 'Copied' : label}
      </button>
      <span className={result === 'failed' ? 'footnote copy-error' : 'visually-hidden'} role="status">
        {result === 'copied' && 'Copied to clipboard'}
        {result === 'failed' && 'Copy failed. Select and copy the text manually.'}
      </span>
    </span>
  );
}
