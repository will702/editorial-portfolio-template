import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AutoVideoProps {
  src: string;
  poster?: string;
  /** With controls: waits for the user, native poster + controls. Without:
   *  silent autoplay loop with the poster overlaid until playback starts. */
  controls?: boolean;
  className?: string;
  label?: string;
  priority?: boolean;
}

/**
 * Two modes:
 *  - Thumb (default): muted looping autoplay with the poster overlaid as a
 *    real <img> until playback genuinely starts. Guarantees a visible
 *    thumbnail even where autoplay is blocked (iOS Low Power Mode) and
 *    cross-fades into motion instead of a black flash.
 *  - Player (controls): native controls, no autoplay — the poster attribute
 *    covers the preview until the user presses play.
 */
export function AutoVideo({ src, poster, controls = false, className, label, priority = false }: AutoVideoProps) {
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video || controls) return;
    if (reduce) { video.pause(); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.15 });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, [controls, reduce]);

  if (controls) {
    return (
      <video
        className={className}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        controls
        aria-label={label}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    );
  }

  return (
    <div className={className} style={{ position: 'relative', width: '100%', height: '100%' }}>
      <video
        src={reduce ? undefined : src}
        poster={poster}
        muted
        loop
        playsInline
        ref={videoRef}
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onTimeUpdate={(e) => {
          if (e.currentTarget.currentTime > 0) setPlaying(true);
        }}
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
      {poster && (
        <motion.img
          src={poster}
          alt=""
          fetchPriority={priority ? 'high' : undefined}
          aria-hidden="true"
          initial={false}
          animate={{ opacity: playing && !reduce ? 0 : 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
