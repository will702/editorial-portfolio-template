import { useState } from 'react';
import type { Certification } from '../data/certifications';
import { CopyButton } from './CopyButton';
import { ArrowIcon } from './ArrowIcon';
import { ProofViewer } from './ProofViewer';
import { proofItems } from '../utils/achievementProof';

export function CertificationCard({ certification: c }: { certification: Certification }) {
  const [index, setIndex] = useState<number | null>(null);
  const items = proofItems(c);
  return <article className="card cert-card">
    <div className="content-heading-row"><h2 className="headline">{c.title}</h2><span className="footnote numeral">{c.year}</span></div>
    <p className="footnote">{c.issuer}</p>
    {c.credentialId && <div className="credential-id"><code>{c.credentialId}</code><CopyButton value={c.credentialId} label="Copy ID" /></div>}
    {items.length ? <button type="button" className="proof-thumb cert-thumb" onClick={() => setIndex(0)} aria-label={`View certificate for ${c.title}`}>
      <img src={items[0].src} alt={items[0].alt} loading="lazy" decoding="async" width="480" height="336" />
    </button> : <p className="footnote cert-no-proof">Proof on request</p>}
    {c.verify && <a className="link-arrow cert-verify" href={c.verify.href} target="_blank" rel="noopener noreferrer">{c.verify.label}<ArrowIcon /></a>}
    {index !== null && <ProofViewer items={items} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />}
  </article>;
}
