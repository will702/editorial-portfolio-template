import { useEffect, useState } from 'react';
import { channels, contact, site } from '../data/site';
import { CopyButton } from '../components/CopyButton';
import { ArrowIcon } from '../components/ArrowIcon';
import { ChannelIcon } from '../components/ChannelIcon';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

function useLocalClock(timeZone: string) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);
}

/** Channels shown in the grid — email lives in the primary card above. */
const gridChannels = channels.filter((c) => c.id !== 'email');

export function Contact() {
  useDocumentMeta({
    title: 'Contact',
    description: `Reach ${site.name} via email or social channels. Currently focused on ${contact.focus}.`,
  });
  const clock = useLocalClock(site.ianaTimezone);

  return (
    <>
      <header className="page-header shell">
        <h1 className="display">Contact</h1>
        <p className="lede">
          The fastest way to reach me is email. Currently focused on {contact.focus}.{' '}
          {contact.focusNote}.
        </p>
      </header>

      <section className="shell page-content page-stack">
        <div>
          <div className="contact-primary">
            <div className="cluster">
              <a href={`mailto:${contact.email}`} className="title home-contact-email">
                {contact.email}
              </a>
              <CopyButton value={contact.email} label="Copy email" />
            </div>
            <div className="contact-local">
              <p className="eyebrow">Local time in {site.city}</p>
              <p className="contact-clock numeral" aria-label={`Local time in ${site.city}: ${clock}`}>
                {clock} <span className="footnote contact-timezone">{site.timezoneAbbr}</span>
              </p>
              <p className="footnote">{site.replyHours}</p>
            </div>
          </div>
        </div>

        <div>
          <div>
            <h2 className="title">Find me on</h2>
            <div className="channel-list">
              {gridChannels.map((c) => (
                <a
                  key={c.id}
                  href={c.href}
                  className="card channel-card"
                  data-channel={c.id}
                  target={c.id === 'phone' ? undefined : '_blank'}
                  rel={c.id === 'phone' ? undefined : 'noreferrer noopener'}
                >
                  <span className="channel-tile" aria-hidden="true">
                    <ChannelIcon id={c.id} />
                  </span>
                  <span className="channel-copy">
                    <span className="channel-label">{c.label}</span>
                    <span className="channel-value">{c.value}</span>
                  </span>
                  <span className="channel-arrow link-arrow">
                    <ArrowIcon />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
