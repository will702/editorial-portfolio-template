import { useState } from 'react';

interface YouTubeLiteProps {
  id: string;
  title: string;
  poster?: string;
}

/**
 * Click-to-play YouTube facade: poster + play button, loads the
 * privacy-enhanced nocookie iframe only on first click.
 */
export function YouTubeLite({ id, title, poster }: YouTubeLiteProps) {
  const [active, setActive] = useState(false);

  return (
    <div className="yt-lite">
      {active ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="yt-lite-facade"
          onClick={() => setActive(true)}
          aria-label={`Play ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
            alt=""
            onError={(e) => {
              if (poster) (e.target as HTMLImageElement).src = poster;
            }}
          />
          <span className="yt-lite-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30">
              <path d="M8.5 5.8v12.4L19 12z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
