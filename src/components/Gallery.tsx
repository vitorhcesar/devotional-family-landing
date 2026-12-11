import { useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { cn } from "../lib/cn";

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function Gallery({ shots, className }: { shots: readonly Shot[]; className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const titleId = useId();
  const active = index != null ? shots[index] : null;

  function open(next: number) {
    flushSync(() => setIndex(next));
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }

  function step(delta: number) {
    setIndex((current) => {
      if (current == null) return current;
      const next = current + delta;
      if (next < 0 || next >= shots.length) return current;
      return next;
    });
  }

  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-4", className)}>
        {shots.map((shot, i) => (
          <li key={shot.src}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`Ampliar imagem: ${shot.alt}`}
              className="w-full overflow-hidden rounded-[1.4rem] bg-white shadow-[0_14px_34px_rgba(28,36,51,0.12)] transition-transform hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <img
                src={shot.src}
                alt=""
                width={shot.width}
                height={shot.height}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setIndex(null)}
        className="text-ink"
      >
        {active ? (
          <div className="rounded-[1.5rem] bg-cream p-3 shadow-2xl sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  className="min-h-11 rounded-full bg-white px-4 font-bold disabled:opacity-40"
                  onClick={() => step(-1)}
                  disabled={index === 0}
                >
                  Anterior
                </button>
                <button
                  type="button"
                  className="min-h-11 rounded-full bg-white px-4 font-bold disabled:opacity-40"
                  onClick={() => step(1)}
                  disabled={index === shots.length - 1}
                >
                  Próxima
                </button>
              </div>
              <button
                type="button"
                className="min-h-11 rounded-full bg-ink px-4 font-bold text-cream"
                onClick={() => dialogRef.current?.close()}
              >
                Fechar
              </button>
            </div>
            <h3 id={titleId} className="sr-only">
              {active.alt}
            </h3>
            <img
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              className="mx-auto max-h-[72vh] w-auto max-w-full rounded-2xl bg-white"
            />
          </div>
        ) : null}
      </dialog>
    </>
  );
}
