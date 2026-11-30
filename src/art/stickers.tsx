import type { ReactNode } from 'react';

// The collectible stickers. Each is drawn around 0,0 inside a 100 x 100 square.
export const HEART = 'M0 14c-17-12-13-24-5-24 4 0 5 4 5 4s1-4 5-4c8 0 12 12-5 24Z';

const face = (
  <>
    <circle className="f-ink" cx="-9" cy="-3" r="2.600" />
    <circle className="f-ink" cx="9" cy="-3" r="2.600" />
    <path className="s s-ink" strokeWidth="2.600" d="M-8 6q8 7 16 0" />
    <circle className="f-pink" cx="-17" cy="5" r="4.500" />
    <circle className="f-pink" cx="17" cy="5" r="4.500" />
  </>
);

export const stickers: Record<string, { name: string; art: ReactNode; set?: 'winter' | 'rare' }> = {
  heart: { name: 'Big heart', art: <path className="f-pink-deep" transform="scale(2.400) translate(0 -2)" d={HEART} /> },
  sun: { name: 'Morning sun', art: <><circle className="f-sun" r="31" />{face}</> },
  matcha: {
    name: 'Iced matcha',
    art: (
      <>
        <rect className="f-pink-deep" x="6" y="-46" width="7" height="34" rx="3" transform="rotate(12 9 -30)" />
        <path className="f-white" d="M-25 -28h50l-6 62h-38Z" />
        <path className="f-matcha-pale" d="M-23.500 -12h47l-1.500 14h-44Z" />
        <path className="f-matcha" d="M-22 0h44l-3.200 32h-37.600Z" />
        <ellipse className="f-cream" cx="0" cy="-28" rx="25" ry="5.500" />
        <path className="f-white" transform="translate(0 13) scale(.8)" d={HEART} />
      </>
    ),
  },
  croissant: {
    name: 'Croissant',
    art: (
      <>
        <g className="f-bake"><ellipse cx="-21" cy="6" rx="14" ry="11" /><ellipse cx="21" cy="6" rx="14" ry="11" /><ellipse cx="0" cy="0" rx="18" ry="15" /></g>
        <path className="s s-wood" strokeWidth="2.600" d="M-8 -11q-4 11 0 22M8 -11q4 11 0 22" />
      </>
    ),
  },
  strawberry: {
    name: 'Strawberry',
    art: (
      <g transform="scale(1.700) translate(-186 -479)">
        <path className="f-pink-deep" d="M186 462c14-8 25 4 19 17-4 9-12 14-19 17-7-3-15-8-19-17-6-13 5-25 19-17Z" />
        <path className="f-matcha-deep" d="M175 461l11 5 11-5-4-7-7 4-7-4Z" />
        <g className="f-white"><circle cx="178" cy="474" r="1.500" /><circle cx="188" cy="479" r="1.500" /><circle cx="195" cy="471" r="1.500" /><circle cx="184" cy="487" r="1.500" /></g>
      </g>
    ),
  },
  dog: {
    name: 'Tchipo',
    art: (
      <g transform="translate(-4 2)">
        <path className="s s-dog" strokeWidth="6" d="M-30 -2q-10-4-9-16" />
        <rect className="f-dog" x="-34" y="-8" width="56" height="24" rx="12" />
        <rect className="f-dog" x="-27" y="10" width="8" height="12" rx="4" /><rect className="f-dog" x="8" y="10" width="8" height="12" rx="4" />
        <circle className="f-dog" cx="24" cy="-12" r="13" />
        <ellipse className="f-dog" cx="37" cy="-7" rx="10" ry="7" />
        <circle className="f-ink" cx="45" cy="-9" r="3" />
        <ellipse className="f-ink" cx="18" cy="-7" rx="6" ry="12" transform="rotate(14 18 -7)" />
        <circle className="f-ink" cx="28" cy="-15" r="2" />
      </g>
    ),
  },
  mug: {
    name: 'Pink mug',
    art: (
      <>
        <path className="s s-pink" strokeWidth="7" d="M16 -8q17 0 17 12t-17 12" />
        <rect className="f-pink" x="-26" y="-20" width="44" height="44" rx="10" />
        <path className="f-white" transform="translate(-4 2)" d={HEART} />
      </>
    ),
  },
  plant: {
    name: 'Little plant',
    art: (
      <>
        <ellipse className="f-matcha-deep" cx="-10" cy="-10" rx="8" ry="19" transform="rotate(-24 -10 -10)" />
        <ellipse className="f-matcha" cx="10" cy="-10" rx="8" ry="19" transform="rotate(24 10 -10)" />
        <ellipse className="f-matcha" cx="0" cy="-17" rx="7" ry="20" />
        <rect className="f-pink-deep" x="-17" y="6" width="34" height="28" rx="6" />
      </>
    ),
  },
  cloud: {
    name: 'Sleepy cloud',
    art: (
      <>
        <g className="f-cream-deep"><ellipse cx="0" cy="8" rx="35" ry="17" /><circle cx="-12" cy="-5" r="16" /><circle cx="11" cy="-9" r="20" /></g>
        <g transform="translate(0 8)">{face}</g>
      </>
    ),
  },
  star: {
    name: 'Lucky star',
    art: (
      <>
        <polygon className="f-sun st-sun" strokeWidth="7" strokeLinejoin="round" points="0,-30 8.500,-11.500 29,-9.500 13.500,4.500 18,24.500 0,14.500 -18,24.500 -13.500,4.500 -29,-9.500 -8.500,-11.500" />
        <g transform="scale(.7)">{face}</g>
      </>
    ),
  },
  cookie: {
    name: 'Cookie',
    art: (
      <>
        <circle className="f-bake" r="30" />
        <g className="f-ink"><circle cx="-12" cy="-10" r="4" /><circle cx="9" cy="-14" r="3.500" /><circle cx="14" cy="6" r="4" /><circle cx="-6" cy="12" r="3.500" /><circle cx="2" cy="-1" r="3" /></g>
      </>
    ),
  },
  flower: {
    name: 'Pink flower',
    art: (
      <>
        <g className="f-pink"><circle cx="0" cy="-18" r="14" /><circle cx="17" cy="-6" r="14" /><circle cx="11" cy="15" r="14" /><circle cx="-11" cy="15" r="14" /><circle cx="-17" cy="-6" r="14" /></g>
        <circle className="f-sun" r="10" />
      </>
    ),
  },
  moon: { name: 'Goodnight moon', art: <path className="f-sun" transform="translate(-6 0)" d="M10 -30a30 30 0 1 0 22 42a25 25 0 0 1-22-42Z" /> },
  bear: {
    name: 'Latte bear',
    art: (
      <>
        <g className="f-wood"><circle cx="-21" cy="-19" r="11" /><circle cx="21" cy="-19" r="11" /><circle cy="3" r="29" /></g>
        <ellipse className="f-cream" cx="0" cy="11" rx="12" ry="9" />
        <g className="f-ink"><circle cx="-11" cy="-2" r="2.800" /><circle cx="11" cy="-2" r="2.800" /><circle cx="0" cy="8" r="3.200" /></g>
      </>
    ),
  },
  donut: {
    name: 'Donut',
    art: (
      <>
        <path className="f-bake" fillRule="evenodd" d="M0 -32a32 32 0 1 0 0 64a32 32 0 1 0 0-64ZM0 -9a9 9 0 1 1 0 18a9 9 0 1 1 0-18Z" />
        <path className="f-pink" fillRule="evenodd" d="M0 -27a27 27 0 1 0 0 54a27 27 0 1 0 0-54ZM0 -11a11 11 0 1 1 0 22a11 11 0 1 1 0-22Z" />
        <g className="f-white"><rect x="-17" y="-14" width="7" height="3" rx="1.500" transform="rotate(30 -14 -12)" /><rect x="10" y="-18" width="7" height="3" rx="1.500" transform="rotate(-40 13 -16)" /><rect x="14" y="8" width="7" height="3" rx="1.500" transform="rotate(60 17 9)" /><rect x="-16" y="12" width="7" height="3" rx="1.500" transform="rotate(-20 -13 13)" /></g>
      </>
    ),
  },
  letter: {
    name: 'Love letter',
    art: (
      <>
        <rect className="f-pink" x="-31" y="-21" width="62" height="44" rx="7" />
        <path className="s s-white" strokeWidth="3" d="M-28 -17l28 20 28-20" />
        <path className="f-pink-deep" transform="translate(0 6) scale(.8)" d={HEART} />
      </>
    ),
  },
  // The winter collection.
  snowman: {
    name: 'Snowman', set: 'winter',
    art: (
      <>
        <circle className="f-white" cy="18" r="24" /><circle className="f-white" cy="-16" r="17" />
        <path style={{ fill: 'var(--berry)' }} d="M-17 -2h34v8h-34ZM6 2h8v20h-8Z" />
        <g className="f-ink"><circle cx="-6" cy="-19" r="2.400" /><circle cx="6" cy="-19" r="2.400" /><circle cy="14" r="2.400" /><circle cy="26" r="2.400" /></g>
        <path style={{ fill: 'var(--bake)' }} d="M0 -14l14 3-14 3Z" />
        <path className="f-ink" d="M-15 -30h30v-4h-6v-14h-18v14h-6Z" />
      </>
    ),
  },
  mitten: {
    name: 'Cosy mitten', set: 'winter',
    art: (
      <>
        <path className="f-pink" d="M-18 22v-30q0-24 20-24t20 24v6l10-8q8-4 10 4t-6 12l-14 16Z" />
        <rect className="f-white" x="-22" y="18" width="44" height="16" rx="7" />
        <path className="f-white" transform="translate(-1 -4) scale(.7)" d="M0 14c-17-12-13-24-5-24 4 0 5 4 5 4s1-4 5-4c8 0 12 12-5 24Z" />
      </>
    ),
  },
  candycane: {
    name: 'Candy cane', set: 'winter',
    art: (
      <>
        <path className="s s-white" strokeWidth="14" d="M-6 38V-14a17 17 0 0 1 34 0v6" />
        <path className="s" style={{ stroke: 'var(--berry)' }} strokeWidth="14" strokeDasharray="9 10" d="M-6 38V-14a17 17 0 0 1 34 0v6" />
      </>
    ),
  },
  gingerbread: {
    name: 'Gingerbread man', set: 'winter',
    art: (
      <>
        <g style={{ fill: 'var(--gingerbread)' }}>
          <circle cy="-22" r="13" /><rect x="-14" y="-11" width="28" height="30" rx="11" />
          <rect x="-33" y="-10" width="22" height="11" rx="5.500" transform="rotate(-20 -22 -4)" /><rect x="11" y="-10" width="22" height="11" rx="5.500" transform="rotate(20 22 -4)" />
          <rect x="-15" y="12" width="12" height="26" rx="6" transform="rotate(12 -9 25)" /><rect x="3" y="12" width="12" height="26" rx="6" transform="rotate(-12 9 25)" />
        </g>
        <g className="f-white"><circle cx="-5" cy="-24" r="2.200" /><circle cx="5" cy="-24" r="2.200" /></g>
        <g style={{ fill: 'var(--berry)' }}><circle cy="-2" r="3" /><circle cy="8" r="3" /></g>
        <path className="s s-white" strokeWidth="2" d="M-5 -16q5 4 10 0" />
      </>
    ),
  },
  xmastree: {
    name: 'Christmas tree', set: 'winter',
    art: (
      <>
        <rect className="f-wood" x="-6" y="24" width="12" height="14" rx="3" />
        <path className="f-matcha-deep" d="M0 -26L-30 26H30Z" /><path className="f-matcha" d="M0 -36L-22 4H22Z" />
        <g><circle className="f-pink-deep" cx="-10" cy="14" r="4" /><circle className="f-sun" cx="12" cy="18" r="4" /><circle className="f-white" cx="4" cy="-6" r="3.500" /><circle style={{ fill: 'var(--berry)' }} cx="-6" cy="-14" r="3" /></g>
        <polygon className="f-sun" points="0,-48 4,-40 12,-39 6,-33 8,-25 0,-29 -8,-25 -6,-33 -12,-39 -4,-40" />
      </>
    ),
  },
  present: {
    name: 'Present', set: 'winter',
    art: (
      <>
        <rect className="f-pink" x="-28" y="-12" width="56" height="44" rx="6" />
        <rect className="f-pink-deep" x="-32" y="-22" width="64" height="14" rx="5" />
        <rect className="f-white" x="-6" y="-22" width="12" height="54" />
        <path className="s s-white" strokeWidth="6" d="M0 -22q-24-22-24-6q0 6 24 6q24 0 24-6q0-16-24 6" />
      </>
    ),
  },
  snowflake: {
    name: 'Snowflake', set: 'winter',
    art: (
      <g className="s st-sky" strokeWidth="7">
        {[0, 60, 120].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -36V36M-10 -28L0 -18L10 -28M-10 28L0 18L10 28" />)}
      </g>
    ),
  },
  tchipohat: {
    name: 'Tchipo in a beanie', set: 'winter',
    art: (
      <g transform="translate(-4 6)">
        <path className="s s-dog" strokeWidth="6" d="M-30 -2q-10-4-9-16" />
        <rect className="f-dog" x="-34" y="-8" width="56" height="24" rx="12" />
        <rect className="f-dog" x="-27" y="10" width="8" height="12" rx="4" /><rect className="f-dog" x="8" y="10" width="8" height="12" rx="4" />
        <circle className="f-dog" cx="24" cy="-12" r="13" /><ellipse className="f-dog" cx="37" cy="-7" rx="10" ry="7" />
        <circle className="f-ink" cx="45" cy="-9" r="3" /><ellipse className="f-ink" cx="18" cy="-7" rx="6" ry="12" transform="rotate(14 18 -7)" />
        <circle className="f-ink" cx="29" cy="-14" r="2" />
        <path style={{ fill: 'var(--berry)' }} d="M12 -18a12 12 0 0 1 24 0Z" /><rect className="f-white" x="10" y="-21" width="28" height="7" rx="3.500" /><circle className="f-white" cx="24" cy="-33" r="5" />
      </g>
    ),
  },
  cocoamug: {
    name: 'Cocoa and marshmallows', set: 'winter',
    art: (
      <>
        <path className="s" style={{ stroke: 'var(--berry)' }} strokeWidth="7" d="M18 -6q16 0 16 12t-16 12" />
        <rect style={{ fill: 'var(--berry)' }} x="-26" y="-16" width="46" height="44" rx="10" />
        <ellipse className="f-cream-deep" cx="-3" cy="-16" rx="21" ry="6" />
        <g className="f-white"><rect x="-18" y="-26" width="12" height="10" rx="3" /><rect x="-4" y="-28" width="12" height="10" rx="3" /><rect x="6" y="-22" width="10" height="9" rx="3" /></g>
        <path className="f-white" transform="translate(-3 8) scale(.7)" d="M0 14c-17-12-13-24-5-24 4 0 5 4 5 4s1-4 5-4c8 0 12 12-5 24Z" />
      </>
    ),
  },
  bauble: {
    name: 'Bauble', set: 'winter',
    art: (
      <>
        <rect className="f-sun" x="-8" y="-36" width="16" height="10" rx="3" />
        <circle className="f-pink-deep" cy="4" r="30" />
        <path className="s s-white" strokeWidth="5" d="M-28 -4q28 14 56 0M-26 16q26 12 52 0" />
        <ellipse className="f-white" opacity=".5" cx="-12" cy="-8" rx="6" ry="9" transform="rotate(30 -12 -8)" />
      </>
    ),
  },
  snowglobe: {
    name: 'Snow globe', set: 'winter',
    art: (
      <>
        <path className="f-wood" d="M-26 22h52l-6 16h-40Z" />
        <circle className="f-sky" cy="-6" r="30" />
        <path className="f-matcha-deep" d="M0 -22L-14 10H14Z" />
        <g className="f-white"><circle cx="-16" cy="-18" r="2.500" /><circle cx="14" cy="-24" r="2" /><circle cx="18" cy="-4" r="2.500" /><circle cx="-20" cy="2" r="2" /><ellipse cy="16" rx="24" ry="6" /></g>
        <ellipse className="f-white" opacity=".55" cx="-14" cy="-20" rx="5" ry="10" transform="rotate(35 -14 -20)" />
      </>
    ),
  },
  bell: {
    name: 'Jingle bell', set: 'winter',
    art: (
      <>
        <path className="f-sun" d="M-26 18q4-6 4-20a22 22 0 0 1 44 0q0 14 4 20Z" />
        <circle className="f-bake" cy="24" r="7" />
        <path style={{ fill: 'var(--berry)' }} d="M0 -26l-18-10v14ZM0 -26l18-10v14Z" />
        <circle style={{ fill: 'var(--berry)' }} cy="-26" r="5" />
      </>
    ),
  },
  holly: {
    name: 'Holly', set: 'winter',
    art: (
      <>
        <path className="f-matcha-deep" d="M-4 0q-14-20-38-14q8 6 4 12q8 0 6 8q14-6 28-6Z" />
        <path className="f-matcha" d="M4 0q14-20 38-14q-8 6-4 12q-8 0-6 8q-14-6-28-6Z" />
        <g style={{ fill: 'var(--berry)' }}><circle cx="-7" cy="6" r="8" /><circle cx="7" cy="6" r="8" /><circle cy="-6" r="8" /></g>
      </>
    ),
  },
  stocking: {
    name: 'Stocking', set: 'winter',
    art: (
      <>
        <path style={{ fill: 'var(--berry)' }} d="M-14 -26h28v34q0 8 8 12l8 4q8 6 2 14t-14 2l-24-14q-8-6-8-16Z" />
        <rect className="f-white" x="-18" y="-36" width="36" height="16" rx="6" />
        <path className="f-white" transform="translate(0 2) scale(.55)" d="M0 14c-17-12-13-24-5-24 4 0 5 4 5 4s1-4 5-4c8 0 12 12-5 24Z" />
      </>
    ),
  },
  penguin: {
    name: 'Little penguin', set: 'winter',
    art: (
      <>
        <ellipse className="f-ink" cy="4" rx="25" ry="32" />
        <ellipse className="f-white" cy="10" rx="16" ry="23" />
        <g className="f-white"><circle cx="-8" cy="-14" r="5" /><circle cx="8" cy="-14" r="5" /></g>
        <g className="f-ink"><circle cx="-7" cy="-14" r="2.400" /><circle cx="7" cy="-14" r="2.400" /></g>
        <path style={{ fill: 'var(--bake)' }} d="M-5 -7h10l-5 7ZM-16 34h12v5h-12ZM4 34h12v5h-12Z" />
        <circle className="f-pink" cx="-13" cy="-4" r="3.500" /><circle className="f-pink" cx="13" cy="-4" r="3.500" />
        <path style={{ fill: 'var(--berry)' }} d="M-20 -2h40v7h-40ZM10 2h8v16h-8Z" />
      </>
    ),
  },
  reindeer: {
    name: 'Reindeer', set: 'winter',
    art: (
      <>
        <path className="s s-wood" strokeWidth="5" d="M-12 -18q-6-14-18-18M-20 -26l-8 2M12 -18q6-14 18-18M20 -26l8 2" />
        <ellipse className="f-dog" cy="6" rx="22" ry="26" />
        <ellipse className="f-dog" cx="-22" cy="-8" rx="9" ry="5" transform="rotate(-25 -22 -8)" /><ellipse className="f-dog" cx="22" cy="-8" rx="9" ry="5" transform="rotate(25 22 -8)" />
        <ellipse className="f-wood-pale" cy="18" rx="13" ry="11" />
        <g className="f-ink"><circle cx="-8" cy="-2" r="2.800" /><circle cx="8" cy="-2" r="2.800" /></g>
        <circle style={{ fill: 'var(--berry)' }} cy="14" r="7" />
      </>
    ),
  },
  // Rare finds.
  puppuccino: {
    name: 'Puppuccino', set: 'rare',
    art: (
      <>
        <path className="f-white" d="M-24 -6h48l-6 40h-36Z" />
        <g className="f-white"><circle cx="-12" cy="-10" r="12" /><circle cx="12" cy="-10" r="12" /><circle cy="-22" r="13" /></g>
        <rect className="f-pink" x="-22" y="6" width="44" height="12" />
        <g className="f-dog" transform="translate(0 25) scale(.8)"><circle cx="0" cy="3" r="6" /><circle cx="-7" cy="-5" r="3" /><circle cx="0" cy="-8" r="3" /><circle cx="7" cy="-5" r="3" /></g>
        <path className="f-pink-deep" transform="translate(16 -32) scale(.5)" d="M0 14c-17-12-13-24-5-24 4 0 5 4 5 4s1-4 5-4c8 0 12 12-5 24Z" />
      </>
    ),
  },
};

export const stickerIds = Object.keys(stickers);
// Rare stickers only come from special moments, never as the daily reward.
export const commonStickerIds = stickerIds.filter((id) => stickers[id].set !== 'rare');

export function Sticker({ id, wobble }: { id: string; wobble?: boolean }) {
  const s = stickers[id];
  return (
    <svg className={'sticker' + (wobble ? ' wob' : '')} viewBox="-50 -50 100 100" role="img" aria-label={s ? s.name : 'Sticker'}>
      <g filter="url(#stk)">{s?.art}</g>
    </svg>
  );
}

// One shared filter gives every sticker its white edge and soft shadow.
export function StickerDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <filter id="stk" x="-25%" y="-25%" width="150%" height="150%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="4" result="d" />
          <feFlood className="fl-white" result="c" />
          <feComposite in="c" in2="d" operator="in" result="o" />
          <feDropShadow in="o" dx="0" dy="3" stdDeviation="2.500" className="fl-shadow" floodOpacity=".3" result="sh" />
          <feMerge><feMergeNode in="sh" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
    </svg>
  );
}
