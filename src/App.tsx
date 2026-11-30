import { useCallback, useEffect, useMemo, useState } from 'react';
import { CARD, rewards } from './content/rewards';
import { reactions } from './content/reactions';
import { customDrink, puppuccino, type Custom } from './content/drinks';
import { valentineLetter } from './content/messages';
import { StickerDefs } from './art/stickers';
import { bonusSticker, dateKey, isDecember, moodFor, now, planFor, timeOfDay } from './game/daily';
import { clear, load, store, type Save } from './game/storage';
import { play } from './game/sound';
import { Home } from './scenes/Home';
import { Shop, type SheetId } from './scenes/Shop';
import { Make } from './scenes/Make';
import { Gift, Note } from './scenes/Note';
import { Advent } from './scenes/Advent';
import { Wishes } from './scenes/Wishes';
import { Invent } from './ui/Invent';
import { Taste } from './scenes/Taste';
import { Album, LetterBox, Reply, StampCard, StickerBook, unlockedRewards } from './ui/Sheets';

type Phase = 'home' | 'shop' | 'make' | 'sip' | 'note' | 'gift' | 'advent' | 'wishes' | 'pup' | 'taste' | 'tasted';

// Adding ?reset to the link starts the shop from an empty save.
if (new URLSearchParams(location.search).has('reset')) clear();

// The preview build can jump a day forward, so surprises can be tested without waiting.
const TESTING = !!import.meta.env.VITE_PREVIEW;

export function App() {
  const [save, setSave] = useState<Save>(load);
  const [phase, setPhase] = useState<Phase>('home');
  const [sheet, setSheet] = useState<SheetId | 'reply' | 'invent' | null>(null);
  const [reward, setReward] = useState<string | undefined>();
  const [leaving, setLeaving] = useState(false);
  const [found, setFound] = useState<{ id: string; text: string } | undefined>();
  const [giftIndex, setGiftIndex] = useState(0);
  // The recipe being taste-tested, and how it came out.
  const [draft, setDraft] = useState<Custom | undefined>();
  const [tasted, setTasted] = useState<{ art: string; strokes: string[] } | undefined>();
  const [skip, setSkip] = useState(0);
  const [wakes, setWakes] = useState(0);

  const today = useMemo(() => now(skip), [skip, wakes]);
  const key = dateKey(today);
  const time = timeOfDay(today);
  const mood = useMemo(() => moodFor(key), [key]);
  const record = save.days[key];
  const count = Object.keys(save.days).length;
  // The plan is fixed while the day is being played, so the note cannot shift mid-order.
  const plan = useMemo(() => planFor(key, save), [key, record === undefined]); // eslint-disable-line react-hooks/exhaustive-deps
  const decor = unlockedRewards(save).flatMap((r) => (r.kind === 'decor' ? [r.id] : []));
  const bonus = mood.lucky && !save.bonus?.[key] ? bonusSticker(key, save) : undefined;

  const commit = (next: Save) => {
    setSave(next);
    store(next);
  };

  const serve = (art: string, strokes: string[]) => {
    commit({
      ...save,
      days: { ...save.days, [key]: { title: plan.title, note: plan.note, drink: plan.drink.name, drinkId: plan.drink.id, art, strokes, sticker: plan.sticker } },
      stickers: { ...save.stickers, [plan.sticker]: (save.stickers[plan.sticker] ?? 0) + 1 },
    });
    setReward(plan.sticker);
    setLeaving(true);
    setPhase('sip');
    play('chime');
  };

  // On a lucky day, the first time Tchipo is petted he hands over a sticker.
  const pet = () => {
    if (!bonus) return;
    commit({ ...save, stickers: { ...save.stickers, [bonus]: (save.stickers[bonus] ?? 0) + 1 }, bonus: { ...save.bonus, [key]: bonus } });
    setFound({ id: bonus, text: 'Tchipo found something.' });
    play('chime');
  };

  const reply = (text: string) => {
    if (record) commit({ ...save, days: { ...save.days, [key]: { ...record, reply: text } } });
  };

  // Surprises after the note: a full stamp card, and the Valentine's letter on the 14th.
  const gifts = reward ? [count % CARD === 0 ? rewards[count / CARD - 1] : undefined, key.endsWith('-02-14') ? valentineLetter : undefined].filter((g) => !!g) : [];

  // December: the advent calendar and the tree it decorates.
  const december = isDecember(key);
  const year = key.slice(0, 4);
  const dom = Number(key.slice(8));
  const opened = new Set(Object.keys(save.advent ?? {}).filter((k) => k.startsWith(year + '-')).map((k) => Number(k.slice(5))));
  const adventDue = december && dom <= 24 && !!record && !opened.has(dom);
  const allDoors = Array.from({ length: 24 }, (_, i) => i + 1);
  const tree = december
    ? { ornaments: dom >= 25 ? allDoors : [...opened].sort((a, b) => a - b), star: dom >= 25 || opened.size >= 24, onOpen: () => { play('pop'); setPhase('advent'); } }
    : undefined;
  const openDoor = (door: number) => commit({ ...save, advent: { ...save.advent, [`${year}-${String(door).padStart(2, '0')}`]: key } });
  // New Year's Eve: three wishes, sealed until next year.
  const wishesDue = key.endsWith('-12-31') && !!record && !save.wishes?.[year];
  const afterGifts = () => setPhase(adventDue ? 'advent' : wishesDue ? 'wishes' : 'shop');

  // Tchipo's rare visit, once today's order is served.
  const visitDue = mood.visitor && !!record && !save.visits?.[key];
  const servePup = (art: string) => {
    commit({ ...save, visits: { ...save.visits, [key]: art }, stickers: { ...save.stickers, puppuccino: (save.stickers.puppuccino ?? 0) + 1 } });
    setFound({ id: 'puppuccino', text: 'Tchipo is the happiest dog in town.' });
    setLeaving(false);
    setPhase('shop');
    play('woof');
  };

  const closeSheet = useCallback(() => setSheet(null), []);
  const picked = record?.art.split('+') ?? [];
  const line = reactions[picked.includes('drawn') ? 'drawn' : picked[0]] ?? 'This is the best one yet.';

  // If JUNI was left open overnight, start the new day as soon as Juju comes back to it.
  useEffect(() => {
    const check = () => {
      if (document.visibilityState === 'visible' && (phase === 'shop' || phase === 'home') && dateKey(now(skip)) !== key) {
        setLeaving(false);
        setReward(undefined);
        setFound(undefined);
        setWakes((n) => n + 1);
      }
    };
    document.addEventListener('visibilitychange', check);
    window.addEventListener('focus', check);
    return () => {
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener('focus', check);
    };
  }, [phase, skip, key]);

  return (
    <div className="stage" data-time={time} data-rain={mood.rain || undefined} data-snow={mood.snow || undefined}>
      <StickerDefs />
      <div className="frame">
        {phase === 'home' && (
          <Home time={time} mood={mood} dateKey={key} served={!!record} onOpen={() => { play('pop'); setPhase('shop'); }} />
        )}
        {(phase === 'shop' || phase === 'sip') && (
          <Shop
            key={key + phase}
            plan={plan}
            time={time}
            mood={mood}
            served={!!record}
            nini={record ? (leaving ? 'out' : 'gone') : 'in'}
            decor={decor}
            sip={phase === 'sip' ? { line, color: plan.drink.mixed } : undefined}
            tree={tree}
            bonus={bonus}
            found={found}
            visitor={visitDue}
            albumNew={!save.seen?.invent}
            onVisit={() => setPhase('pup')}
            onPet={pet}
            onSkip={TESTING ? () => { setLeaving(false); setFound(undefined); setSkip((n) => n + 1); } : undefined}
            onStart={() => setPhase('make')}
            onReadNote={() => {
              if (phase !== 'sip') {
                setReward(undefined);
                setLeaving(false);
              }
              setPhase('note');
            }}
            onOpen={setSheet}
          />
        )}
        {phase === 'make' && <Make drink={plan.drink} onServe={serve} />}
        {phase === 'pup' && <Make drink={puppuccino} forName="Tchipo" onServe={servePup} />}
        {phase === 'taste' && draft && (
          <Make drink={customDrink(draft)} forName="your taste test" serveLabel="Taste it" onServe={(art, strokes) => { setTasted({ art, strokes }); setPhase('tasted'); play('chime'); }} />
        )}
        {phase === 'tasted' && draft && tasted && (
          <Taste
            recipe={draft}
            art={tasted.art}
            strokes={tasted.strokes}
            onMenuAlready={JSON.stringify(save.custom) === JSON.stringify(draft)}
            onMenu={() => { commit({ ...save, custom: draft }); play('chime'); setPhase('shop'); setSheet('album'); }}
            onChange={() => { setPhase('shop'); setSheet('invent'); }}
            onClose={() => setPhase('shop')}
          />
        )}
        {phase === 'note' && (
          <Note
            title={record?.title ?? plan.title}
            text={record?.note ?? plan.note}
            reward={reward}
            stamps={count % CARD || CARD}
            reply={record?.reply}
            onReply={() => setSheet('reply')}
            onClose={() => {
              if (gifts.length) {
                setGiftIndex(0);
                setPhase('gift');
              } else afterGifts();
            }}
          />
        )}
        {phase === 'gift' && gifts[giftIndex] && (
          <Gift key={giftIndex} reward={gifts[giftIndex]!} onClose={() => (giftIndex + 1 < gifts.length ? setGiftIndex(giftIndex + 1) : afterGifts())} />
        )}
        {phase === 'wishes' && (
          <Wishes
            year={year}
            lastYear={save.wishes?.[String(Number(year) - 1)]}
            onSeal={(list) => commit({ ...save, wishes: { ...save.wishes, [year]: list } })}
            onClose={() => setPhase('shop')}
          />
        )}
        {phase === 'advent' && <Advent today={Math.min(dom, 24)} served={!!record} opened={opened} onOpenDoor={openDoor} onClose={() => setPhase('shop')} />}
      </div>
      {sheet === 'letters' && <LetterBox save={save} onClose={closeSheet} />}
      {sheet === 'stickers' && <StickerBook save={save} onClose={closeSheet} />}
      {sheet === 'stamps' && <StampCard save={save} onClose={closeSheet} />}
      {sheet === 'album' && <Album save={save} onInvent={() => { if (!save.seen?.invent) commit({ ...save, seen: { ...save.seen, invent: true } }); setSheet('invent'); }} onClose={closeSheet} />}
      {sheet === 'invent' && (
        <Invent
          current={save.custom}
          draft={draft}
          onSave={(c) => { setDraft(c); commit({ ...save, custom: c }); }}
          onTaste={(c) => { setDraft(c); setTasted(undefined); setSheet(null); setPhase('taste'); }}
          onClose={closeSheet}
        />
      )}
      {sheet === 'reply' && <Reply note={record?.note ?? plan.note} current={record?.reply} onSave={reply} onClose={closeSheet} />}
    </div>
  );
}
