import { useState } from 'react';
import { advent } from '../content/advent';
import { play } from '../game/sound';

// Ornament colours, by door number. The tree in the shop uses the same order.
export const ORNAMENT_COLORS = ['pink-deep', 'sun', 'white', 'berry', 'ube', 'pink'];

type Props = { today: number; served: boolean; opened: Set<number>; onOpenDoor: (door: number) => void; onClose: () => void };

// The advent calendar: 24 doors, one for each December morning. Missed doors stay
// open to catch up on, so nothing is ever lost.
export function Advent({ today, served, opened, onOpenDoor, onClose }: Props) {
  const [shown, setShown] = useState<number | null>(null);
  const [fresh, setFresh] = useState(false);
  const [hint, setHint] = useState('');
  const ready = Array.from({ length: today }, (_, i) => i + 1).filter((d) => !opened.has(d));

  const tap = (d: number) => {
    setHint('');
    if (opened.has(d)) {
      setShown(d);
      setFresh(false);
      play('pop');
      return;
    }
    setShown(null);
    if (d > today) return setHint(`Door ${d} opens on ${d} December.`);
    if (!served) return setHint('Make today\'s order for Nini first, then the doors open.');
    onOpenDoor(d);
    setShown(d);
    setFresh(true);
    play('chime');
  };

  const idle = !served && ready.length
    ? 'Make today\'s order for Nini first, then the doors open.'
    : ready.length
      ? ready.includes(today) && ready.length === 1 ? 'Today\'s door is waiting. Tap it.' : `${ready.length} doors are waiting for you.`
      : today >= 24 ? 'Every door is open. Merry Christmas, Juju.' : 'See you tomorrow for the next door.';

  return (
    <div className="scene advent">
      <div className="advent-head">
        <h1>Advent calendar</h1>
        <p className="small">{opened.size} of 24 ornaments on the tree</p>
      </div>
      <div className="doors">
        {Array.from({ length: 24 }, (_, i) => i + 1).map((d) => {
          const open = opened.has(d);
          const state = open ? 'open' : d > today ? 'locked' : served ? 'ready' : 'wait';
          return (
            <button
              key={d}
              type="button"
              className={`door ${state}${d === today && !open ? ' today' : ''}${shown === d ? ' on' : ''}`}
              aria-label={open ? `Door ${d}, open` : `Door ${d}`}
              onClick={() => tap(d)}
            >
              {open ? <span className="bauble" style={{ background: `var(--${ORNAMENT_COLORS[d % ORNAMENT_COLORS.length]})` }} /> : <span className="num">{d}</span>}
            </button>
          );
        })}
      </div>
      <div className="door-note" aria-live="polite">
        {shown ? (
          <div className="note-card" key={shown}>
            <span className="small">Door {shown}</span>
            <p className="note-text">{advent[shown - 1]}</p>
            {fresh && <p className="small">A new ornament is hanging on the tree.</p>}
          </div>
        ) : (
          <p className="small">{hint || idle}</p>
        )}
      </div>
      <button type="button" className="btn note-close" onClick={onClose}>Back to the shop</button>
    </div>
  );
}
