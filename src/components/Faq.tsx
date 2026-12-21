import { useState, type KeyboardEvent } from "react";
import { copy } from "../content/landing";
import { Eyebrow, Title, sectionSpacingClass } from "./ui";
import { Reveal } from "./Reveal";

/** Acordeão com navegação por setas, como na referência. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof HTMLButtonElement)) return;
    const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button[aria-expanded]"));
    const index = buttons.indexOf(target);
    if (index < 0) return;
    let next = index;
    if (event.key === "ArrowDown") next = Math.min(buttons.length - 1, index + 1);
    else if (event.key === "ArrowUp") next = Math.max(0, index - 1);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = buttons.length - 1;
    else return;
    event.preventDefault();
    buttons[next]?.focus();
  }

  return (
    <section id="faq" aria-labelledby="faq-titulo" className={`${sectionSpacingClass} bg-white scroll-mt-4`}>
      <div className="mx-auto w-full max-w-3xl">
        <Reveal>
          <Eyebrow>Dúvidas</Eyebrow>
          <Title id="faq-titulo">Perguntas frequentes</Title>
        </Reveal>
        <div className="mt-8 divide-y divide-blue/15 border-y border-blue/15 sm:mt-12" onKeyDown={onKeyDown}>
          {copy.faq.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q}>
                <h3>
                  <button
                    id={`faq-button-${index}`}
                    type="button"
                    className="flex min-h-12 w-full items-center justify-between gap-4 py-4 text-left text-base font-extrabold sm:min-h-14 sm:py-5 sm:text-lg md:text-xl"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    {item.q}
                    <span className="faq-plus text-blue" aria-hidden="true">
                      <svg viewBox="0 0 20 20" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  className="faq-panel"
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  data-open={isOpen ? "true" : "false"}
                >
                  <div className="overflow-hidden" inert={isOpen ? undefined : true}>
                    <p className="pb-4 text-[15px] leading-relaxed text-muted sm:pb-5 sm:text-lg">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
