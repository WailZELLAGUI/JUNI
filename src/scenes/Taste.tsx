import { MiniCup } from '../art/MiniCup';
import { customDrink, tasteNotes, type Custom } from '../content/drinks';

type Props = { recipe: Custom; art: string; strokes: string[]; onMenu: () => void; onChange: () => void; onClose: () => void; onMenuAlready: boolean };

// The result of a taste test. Every invention is a success.
export function Taste({ recipe, art, strokes, onMenu, onChange, onClose, onMenuAlready }: Props) {
  const notes = tasteNotes(recipe);
  return (
    <div className="scene note taste">
      <h1 className="gift-title">Taste test</h1>
      <div className="taste-cup"><MiniCup drink={customDrink(recipe)} art={art} strokes={strokes} /></div>
      <div className="note-card">
        <span className="small">{recipe.name}, five stars</span>
        <p className="stars" aria-hidden="true">★★★★★</p>
        <p className="taste-text">{notes.verdict}</p>
        <p className="taste-text">{notes.second}</p>
        <ul className="meters">
          {notes.meters.map(([label, value]) => (
            <li key={label}>
              <span className="small">{label}</span>
              <span className="bar"><span style={{ transform: `scaleX(${value / 100})` }} /></span>
            </li>
          ))}
        </ul>
        <p className="small">Tchipo sniffed it and wagged twice. That is his highest score.</p>
      </div>
      <div className="invent-actions">
        <button type="button" className="btn soft" onClick={onChange}>Change the recipe</button>
        {onMenuAlready ? (
          <button type="button" className="btn" onClick={onClose}>Back to the shop</button>
        ) : (
          <button type="button" className="btn" onClick={onMenu}>Put it on the menu</button>
        )}
      </div>
    </div>
  );
}
