import { useEffect, useState } from "react";
import { copy } from "../content/landing";
import { IconClose, IconMenu } from "./Icons";
import { BuyLink } from "./ui";

const links = [
  { href: "#o-que-e", label: "O devocional" },
  { href: "#diferente", label: "Diferente" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#por-dentro", label: "Por dentro" },
  { href: "#passatempo", label: "Passatempo" },
  { href: "#faq", label: "Dúvidas" },
];

export function Header({ onMenuOpenChange }: { onMenuOpenChange?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    onMenuOpenChange?.(open);
  }, [open, onMenuOpenChange]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-white/90 backdrop-blur-md">
      <div className="flex h-1.5" aria-hidden="true">
        <span className="flex-1 bg-blue-deep" />
        <span className="flex-1 bg-sun" />
        <span className="flex-1 bg-ink" />
        <span className="flex-1 bg-blue" />
        <span className="flex-1 bg-butter" />
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#topo" className="whitespace-nowrap text-base font-extrabold tracking-tight sm:text-xl">
          <span className="text-blue">Devocional </span>
          <span className="text-brand-red">Family</span>
        </a>

        <nav className="hidden items-center gap-4 xl:flex" aria-label="Seções">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="shrink-0 whitespace-nowrap text-sm font-semibold text-ink hover:text-blue-deep">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden xl:block">
          <BuyLink size="md" className="whitespace-nowrap">{copy.hero.cta}</BuyLink>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-sm xl:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <IconClose className="size-6" /> : <IconMenu className="size-6" />}
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
        </button>
      </div>

      {open ? (
        <nav id="menu-mobile" className="border-t border-ink/5 px-5 py-4 xl:hidden" aria-label="Seções">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-2xl px-3 py-3 text-lg font-bold"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <BuyLink className="mt-3">{copy.hero.cta}</BuyLink>
        </nav>
      ) : null}
    </header>
  );
}
