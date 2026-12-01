import { useState } from 'react';
import type { Award } from '../data/awards';
import { ArrowIcon } from './ArrowIcon';
import { ProofViewer } from './ProofViewer';
import { proofItems } from '../utils/achievementProof';

export function AwardRow({ award, expanded = false, compact = false }: {
  award: Award; expanded?: boolean; compact?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const items = proofItems(award);
  return (
    <>
      <div className={`ruled-row award-proof-row${compact ? ' award-compact' : ''}`}>
        <span className="numeral award-year">{award.year}</span>
        <div className="award-copy">
          <div className="award-title"><h3 className="headline">{award.title}</h3><span className="rank-pill">{award.rank}</span></div>
          <p className="footnote">{award.issuer}</p>
          {!compact && <p className="body">{award.summary}</p>}
          {expanded && award.detail && award.detail !== award.summary && <p className="body">{award.detail}</p>}
          {!compact && (items.length ? <div className="award-thumbs">
            {items.slice(0, expanded ? 3 : 1).map((proof, i) => (
              <button type="button" className="proof-thumb" key={proof.src} onClick={() => setIndex(i)} aria-label={`View proof ${i + 1} for ${award.title}`}>
                <img src={proof.src} alt={proof.alt} style={{ objectPosition: award.proof?.[i]?.focus }} loading="lazy" decoding="async" width="160" height="112" />
              </button>
            ))}
            {items.length > (expanded ? 3 : 1) && <button type="button" className="proof-link" onClick={() => setIndex(0)}>View proof ({items.length})</button>}
          </div> : <p className="footnote">Proof on request</p>)}
          {expanded && award.link && <a className="link-arrow" href={award.link.href} target="_blank" rel="noopener noreferrer">{award.link.label}<ArrowIcon /></a>}
        </div>
        {compact && (items.length ? <button type="button" className="proof-link" onClick={() => setIndex(0)} aria-label={`View proof for ${award.title}`}>Proof</button> : <span className="footnote">Proof on request</span>)}
      </div>
      {index !== null && <ProofViewer items={items} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />}
    </>
  );
}
