import { copy } from "../content/landing";

/** Faixa de destaque na base do hero. Repetida só para o loop; escondida de leitores de tela. */
export function Marquee() {
  const items = [...copy.marquee, ...copy.marquee];

  return (
    <div aria-hidden="true" className="marquee">
      <div className="track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
