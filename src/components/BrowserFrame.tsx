import { type CSSProperties, type ReactNode } from 'react';

interface BrowserFrameProps {
  children: ReactNode;
  title: string;
  width?: number;
  style?: CSSProperties;
}

/**
 * macOS-style window chrome (traffic lights + title bar) drawn in pure CSS.
 * Content keeps its natural landscape aspect — nothing gets cropped.
 */
export function BrowserFrame({ children, title, width, style }: BrowserFrameProps) {
  return (
    <div className="browser-frame" style={{ width, ...style }}>
      <div className="browser-frame-bar" aria-hidden="true">
        <span className="browser-frame-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-frame-title"><span className="browser-frame-lock" /><span>{title}</span></span>
      </div>
      <div className="browser-frame-body">{children}</div>
    </div>
  );
}
