// Everything JUNI remembers lives in this one object, saved on the device.

export type DayRecord = { title?: string; note: string; drink: string; drinkId?: string; art: string; strokes?: string[]; sticker: string; reply?: string };
import type { Custom } from '../content/drinks';

export type Save = {
  v: 1;
  days: Record<string, DayRecord>;
  stickers: Record<string, number>;
  bonus?: Record<string, string>;
  advent?: Record<string, string>;
  // Juju's own drink, if she has invented one.
  custom?: Custom;
  // New Year wishes, by the year they were written in.
  wishes?: Record<string, string[]>;
  // Days Tchipo got his puppuccino.
  visits?: Record<string, string>;
  // New things Juju has already noticed, so their red dot goes away.
  seen?: Record<string, boolean>;
};

const KEY = 'juni.save.v1';
const empty = (): Save => ({ v: 1, days: {}, stickers: {} });

export function load(): Save {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const data = JSON.parse(raw);
    if (data && data.v === 1 && data.days && data.stickers) return data as Save;
  } catch {
    // Storage can be blocked or cleared. The shop still opens, just with a fresh book.
  }
  return empty();
}

export function store(save: Save): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    // Nothing to do: the day still plays, it just will not be remembered.
  }
}

export function clear(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Same as above.
  }
}
