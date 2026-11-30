import { useState } from 'react';
import { MiniCup } from '../art/MiniCup';
import { BASES, SWEETS, customDrink, type Base, type Custom, type Sweet } from '../content/drinks';
import { play } from '../game/sound';
import { Sheet } from './Sheets';

// Juju invents her own drink. Nini will start ordering it every few days.
export function Invent({ current, onSave, onClose }: { current?: Custom; onSave: (c: Custom) => void; onClose: () => void }) {
  const [c, setC] = useState<Custom>(current ?? { name: '', base: 'matcha', iced: false, sweet: 'honey' });
  const [saved, setSaved] = useState(false);
  const set = (patch: Partial<Custom>) => {
    setSaved(false);
    setC((old) => {
      const next = { ...old, ...patch };
      // Warm strawberry milk is not a thing. Strawberry drinks are always iced.
      if (next.base === 'strawberry') next.iced = true;
      return next;
    });
  };
  const drink = customDrink(c);
  const chip = (on: boolean) => 'btn soft' + (on ? ' on' : '');

  return (
    <Sheet title="Invent a drink" sub="Nini will order it every few days" onClose={onClose}>
      <div className="invent-cup"><MiniCup drink={drink} art={c.iced ? 'cream' : 'heart'} /></div>
      <label className="small" htmlFor="drink-name">Its name</label>
      <input id="drink-name" type="text" maxLength={28} value={c.name} placeholder="Juju special" onChange={(e) => set({ name: e.target.value })} />
      <span className="small">The base</span>
      <div className="chips">
        {(Object.keys(BASES) as Base[]).map((b) => (
          <button key={b} type="button" className={chip(c.base === b)} aria-pressed={c.base === b} onClick={() => set({ base: b })}>{BASES[b].label}</button>
        ))}
      </div>
      <span className="small">Hot or iced</span>
      <div className="chips">
        <button type="button" className={chip(!c.iced)} aria-pressed={!c.iced} disabled={c.base === 'strawberry'} onClick={() => set({ iced: false })}>Hot</button>
        <button type="button" className={chip(c.iced)} aria-pressed={c.iced} onClick={() => set({ iced: true })}>Iced</button>
      </div>
      <span className="small">A syrup</span>
      <div className="chips">
        {(Object.keys(SWEETS) as Sweet[]).map((s) => (
          <button key={s} type="button" className={chip(c.sweet === s)} aria-pressed={c.sweet === s} onClick={() => set({ sweet: s })}>{SWEETS[s].label}</button>
        ))}
      </div>
      <button type="button" className="btn" onClick={() => { onSave({ ...c, name: c.name.trim() || 'Juju special' }); setSaved(true); play('chime'); }}>
        {current ? 'Save my drink' : 'Add it to the menu'}
      </button>
      <p className="small" role="status">{saved ? `${drink.name} is on the menu. Nini has already heard about it.` : ''}</p>
    </Sheet>
  );
}
