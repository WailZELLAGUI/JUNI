import { useState } from 'react';
import { MiniCup } from '../art/MiniCup';
import { BASES, MILKS, SWEETS, customDrink, icedOnly, surpriseDrink, type Base, type Custom, type Milk, type Sweet } from '../content/drinks';
import { play } from '../game/sound';
import { Sheet } from './Sheets';

type Props = { current?: Custom; draft?: Custom; onSave: (c: Custom) => void; onTaste: (c: Custom) => void; onClose: () => void };

// Juju invents her own drink. She can taste-test it first, and once it is on the
// menu Nini starts ordering it every few days.
export function Invent({ current, draft, onSave, onTaste, onClose }: Props) {
  const [c, setC] = useState<Custom>(draft ?? current ?? { name: '', base: 'matcha', iced: false, milk: 'oat', sweet: 'honey', shot: false });
  const [saved, setSaved] = useState(false);
  const set = (patch: Partial<Custom>) => {
    setSaved(false);
    setC((old) => {
      const next = { ...old, ...patch };
      if (icedOnly(next.base)) next.iced = true;
      if (BASES[next.base].kind === 'coffee') next.shot = false;
      return next;
    });
  };
  const named = { ...c, name: c.name.trim() || 'Juju special' };
  const drink = customDrink(named);
  const chip = (on: boolean) => 'btn soft' + (on ? ' on' : '');
  const coffee = BASES[c.base].kind === 'coffee';

  return (
    <Sheet title="Invent a drink" sub="Taste it first, then put it on the menu" onClose={onClose}>
      <div className="invent-cup"><MiniCup drink={drink} art={c.iced ? 'cream' : 'heart'} /></div>
      <button type="button" className="btn soft surprise" onClick={() => { set(surpriseDrink()); play('pop'); }}>Surprise me</button>

      <label className="small" htmlFor="drink-name">Its name</label>
      <input id="drink-name" type="text" maxLength={28} value={c.name} placeholder="Juju special" onChange={(e) => set({ name: e.target.value })} />

      <span className="small">The base</span>
      <div className="chips">
        {(Object.keys(BASES) as Base[]).map((b) => (
          <button key={b} type="button" className={chip(c.base === b)} aria-pressed={c.base === b} onClick={() => set({ base: b })}>{BASES[b].label}</button>
        ))}
      </div>

      <span className="small">Hot or iced{icedOnly(c.base) ? ', fruit drinks are always iced' : ''}</span>
      <div className="chips">
        <button type="button" className={chip(!c.iced)} aria-pressed={!c.iced} disabled={icedOnly(c.base)} onClick={() => set({ iced: false })}>Hot</button>
        <button type="button" className={chip(c.iced)} aria-pressed={c.iced} onClick={() => set({ iced: true })}>Iced</button>
      </div>

      <span className="small">The milk</span>
      <div className="chips">
        {(Object.keys(MILKS) as Milk[]).map((m) => (
          <button key={m} type="button" className={chip((c.milk ?? 'whole') === m)} aria-pressed={(c.milk ?? 'whole') === m} onClick={() => set({ milk: m })}>{MILKS[m].label}</button>
        ))}
      </div>

      <span className="small">A syrup</span>
      <div className="chips">
        {(Object.keys(SWEETS) as Sweet[]).map((s) => (
          <button key={s} type="button" className={chip(c.sweet === s)} aria-pressed={c.sweet === s} onClick={() => set({ sweet: s })}>{SWEETS[s].label}</button>
        ))}
      </div>

      {!coffee && (
        <>
          <span className="small">An espresso shot on top</span>
          <div className="chips">
            <button type="button" className={chip(!c.shot)} aria-pressed={!c.shot} onClick={() => set({ shot: false })}>No, thank you</button>
            <button type="button" className={chip(!!c.shot)} aria-pressed={!!c.shot} onClick={() => set({ shot: true })}>Yes, make it dirty</button>
          </div>
        </>
      )}

      <div className="invent-actions">
        <button type="button" className="btn soft" onClick={() => { play('pop'); onTaste(named); }}>Taste test it</button>
        <button type="button" className="btn" onClick={() => { onSave(named); setSaved(true); play('chime'); }}>
          {current ? 'Save to the menu' : 'Add it to the menu'}
        </button>
      </div>
      <p className="small" role="status">{saved ? `${drink.name} is on the menu. Nini has already heard about it.` : ''}</p>
    </Sheet>
  );
}
