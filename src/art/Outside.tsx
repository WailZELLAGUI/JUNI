import type { Fall as FallKind, Mood } from '../game/daily';

const HEART = 'M0 14c-17-12-13-24-5-24 4 0 5 4 5 4s1-4 5-4c8 0 12 12-5 24Z';

// Snow, petals or leaves drifting down. `wide` covers the whole scene, otherwise just the shop window.
export function Fall({ kind, wide }: { kind: FallKind; wide?: boolean }) {
  if (!kind) return null;
  const count = wide ? 48 : 35;
  const cols = wide ? 8 : 7;
  const pos = (i: number) => (wide
    ? [(i * 47) % 400 - 5, -160 + Math.floor(i / cols) * 130 + ((i * 53) % 110)]
    : [50 + (i % cols) * 24, -90 + Math.floor(i / cols) * 110 + (((i % cols) * 37) % 90)]);
  return (
    <g className={(wide ? 'fall-wide ' : 'fall ') + kind}>
      {Array.from({ length: count }, (_, i) => {
        const [x, y] = pos(i);
        if (kind === 'snow') return <circle key={i} className="f-white" cx={x} cy={y} r={1.800 + (i % 3)} />;
        if (kind === 'petals') return <ellipse key={i} className={i % 3 ? 'f-pink' : 'f-white'} cx={x} cy={y} rx="3.600" ry="2.200" transform={`rotate(${i * 40} ${x} ${y})`} />;
        return <path key={i} className={['f-bake', 'f-berry', 'f-sun'][i % 3]} transform={`translate(${x} ${y}) rotate(${i * 50})`} d="M0 -5q5 5 0 10q-5-5 0-10Z" />;
      })}
    </g>
  );
}

export function Snowman({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle className="f-white" cy="-18" r="18" />
      <circle className="f-white" cy="-46" r="12" />
      <path className="s s-wood" strokeWidth="2.400" d="M-14 -26l-14-8M14 -26l14-9M-24 -33l-5 1M25 -34l4-3" />
      <rect className="f-berry" x="-12" y="-37" width="24" height="6" rx="3" /><rect className="f-berry" x="4" y="-34" width="6" height="14" rx="3" />
      <g className="f-ink"><circle cx="-4" cy="-49" r="1.600" /><circle cx="4" cy="-49" r="1.600" /><circle cy="-22" r="1.800" /><circle cy="-13" r="1.800" /></g>
      <path className="f-bake" d="M0 -46l9 2-9 2Z" />
      <path className="f-ink" d="M-11 -56h22v-3h-4v-10h-14v10h-4Z" />
    </g>
  );
}

// A little pine with snow on its branches, and Christmas lights in December.
export function Pine({ x, y, s = 1, lights }: { x: number; y: number; s?: number; lights?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect className="f-wood" x="-4" y="-8" width="8" height="10" />
      <path className="f-matcha-deep" d="M0 -66L-22 -30H22ZM0 -50L-28 -6H28Z" />
      <path className="f-white" d="M0 -66L-8 -53q8 4 16 0ZM-22 -30q11 4 22 0q11 4 22 0l-4-6q-18 6-36 0ZM-28 -6q14 5 28 0q14 5 28 0l-4-6q-24 6-48 0Z" />
      {lights && (
        <g className="twinkle">
          <circle className="f-pink-deep" cx="-8" cy="-40" r="2.400" /><circle className="f-sun" cx="8" cy="-36" r="2.400" />
          <circle className="f-white" cx="-14" cy="-18" r="2.400" /><circle className="f-berry" cx="4" cy="-20" r="2.400" /><circle className="f-sun" cx="16" cy="-14" r="2.400" />
        </g>
      )}
    </g>
  );
}

// A string of little hearts, for Valentine's week.
export function HeartGarland({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const n = Math.round((x2 - x1) / 30);
  return (
    <g>
      <path className="s s-ink" strokeWidth="1.200" opacity=".45" d={`M${x1} ${y}` + Array.from({ length: n }, () => 'q15 10 30 0').join('')} />
      {Array.from({ length: n }, (_, i) => (
        <path key={i} className={i % 2 ? 'f-pink' : 'f-pink-deep'} transform={`translate(${x1 + 15 + i * 30} ${y + 9}) scale(.42)`} d={HEART} />
      ))}
    </g>
  );
}

// The view through the shop window: hills and a tree that change with the season.
export function WindowView({ mood }: { mood: Mood }) {
  const snowy = mood.snow;
  const crown = { spring: 'f-pink', summer: 'f-matcha', autumn: 'f-bake', winter: 'f-matcha' }[mood.season];
  return (
    <>
      {snowy ? (
        <>
          <Pine x={80} y={330} s={0.75} lights={mood.christmas} />
          <Snowman x={158} y={332} s={0.62} />
        </>
      ) : (
        <g>
          <rect className="f-wood" x="76" y="296" width="8" height="40" rx="3" />
          <g className={crown}><circle cx="80" cy="290" r="20" /><circle cx="66" cy="300" r="14" /><circle cx="94" cy="302" r="14" /></g>
          {mood.season === 'spring' && <g className="f-white"><circle cx="72" cy="284" r="3" /><circle cx="88" cy="296" r="3" /><circle cx="70" cy="304" r="2.500" /></g>}
          {mood.season === 'autumn' && <g className="f-berry"><circle cx="74" cy="286" r="4" /><circle cx="90" cy="300" r="4" /></g>}
        </g>
      )}
      <ellipse className={snowy ? 'f-white' : 'f-matcha'} cx="90" cy="372" rx="110" ry="50" />
      <ellipse className={snowy ? 'f-cream' : mood.season === 'autumn' ? 'f-bake' : 'f-matcha-deep'} cx="215" cy="382" rx="90" ry="42" />
    </>
  );
}
