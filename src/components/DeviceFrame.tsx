import { type CSSProperties, type ReactNode } from 'react';

type DeviceVariant = 'iphone' | 'ipad' | 'mac';

interface DeviceFrameProps {
  children: ReactNode;
  variant?: DeviceVariant;
  width?: number;
  style?: CSSProperties;
}

/**
 * CSS hardware frames drawn per variant — iPhone (dynamic island),
 * iPad (camera dot), and MacBook (camera dot + hinge chin).
 * Screenshots sit inside as-is.
 */
export function DeviceFrame({ children, variant = 'iphone', width, style }: DeviceFrameProps) {
  return (
    <div
      className={`device device-${variant}`}
      style={{ width, ...style }}
    >
      <div className="device-lid">
        <div className="device-screen">{children}</div>
        {variant === 'iphone' ? <span className="device-island" aria-hidden="true" /> : <span className="device-cam" aria-hidden="true" />}
      </div>
      {variant === 'mac' && <span className="device-base" aria-hidden="true" />}
    </div>
  );
}
