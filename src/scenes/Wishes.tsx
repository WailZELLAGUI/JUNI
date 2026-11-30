import { useState } from 'react';
import { play } from '../game/sound';

type Props = { year: string; lastYear?: string[]; onSeal: (wishes: string[]) => void; onClose: () => void };

// New Year's Eve: Juju writes three wishes for the year ahead. They stay sealed
// on her phone and open here again next New Year's Eve.
export function Wishes({ year, lastYear, onSeal, onClose }: Props) {
  const [step, setStep] = useState<'remember' | 'write' | 'sealed'>(lastYear?.length ? 'remember' : 'write');
  const [wishes, setWishes] = useState(['', '', '']);
  const filled = wishes.map((w) => w.trim()).filter(Boolean);
  const next = Number(year) + 1;

  const share = async () => {
    const text = `Juju's wishes for ${next}:\n` + filled.map((w) => `- ${w}`).join('\n');
    try {
      if (navigator.share) await navigator.share({ text });
      else await navigator.clipboard.writeText(text);
    } catch {
      // She closed the share sheet. Nothing else to do.
    }
  };

  return (
    <div className="scene note wishes">
      {step === 'remember' && (
        <>
          <h1 className="gift-title">A year ago, you made three wishes</h1>
          <div className="note-card">
            <span className="small">Your wishes for {year}</span>
            <ul className="wish-list">{lastYear!.map((w, i) => <li key={i} className="note-text">{w}</li>)}</ul>
          </div>
          <p className="small center">Did they come true? Now make three new ones.</p>
          <button type="button" className="btn note-close" onClick={() => setStep('write')}>Write this year's wishes</button>
        </>
      )}
      {step === 'write' && (
        <>
          <h1 className="gift-title">Three wishes for {next}</h1>
          <p className="small center">They will be sealed until next New Year's Eve. Only you will see them.</p>
          <div className="wish-fields">
            {wishes.map((w, i) => (
              <input
                key={i}
                id={`wish-${i}`}
                type="text"
                maxLength={120}
                value={w}
                aria-label={`Wish ${i + 1}`}
                placeholder={['I wish...', 'And I wish...', 'And one more...'][i]}
                onChange={(e) => setWishes(wishes.map((x, j) => (j === i ? e.target.value : x)))}
              />
            ))}
          </div>
          <button type="button" className="btn note-close" disabled={!filled.length} onClick={() => { onSeal(filled); play('chime'); setStep('sealed'); }}>
            Seal them until next year
          </button>
          <button type="button" className="btn soft" onClick={onClose}>Maybe later</button>
        </>
      )}
      {step === 'sealed' && (
        <>
          <svg className="seal" viewBox="-60 -44 120 88" aria-hidden="true">
            <rect className="f-white" x="-56" y="-38" width="112" height="76" rx="8" />
            <path className="s s-cream" strokeWidth="4" d="M-52 -34l52 38 52-38" />
            <circle className="f-pink-deep" cy="4" r="14" />
            <path className="f-white" transform="translate(0 4) scale(.6)" d="M0 14c-17-12-13-24-5-24 4 0 5 4 5 4s1-4 5-4c8 0 12 12-5 24Z" />
          </svg>
          <h1 className="gift-title">Sealed</h1>
          <p className="small center">Your wishes will open here on 31 December {next}.</p>
          <button type="button" className="btn soft" onClick={share}>Share them with Nini</button>
          <button type="button" className="btn note-close" onClick={onClose}>Happy New Year</button>
        </>
      )}
    </div>
  );
}
