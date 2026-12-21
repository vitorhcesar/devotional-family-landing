import { useEffect, useRef, useState } from "react";
import { copy } from "../content/landing";

/** Número que sobe até o valor final quando entra na tela (com movimento permitido). */
function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(() =>
    document.documentElement.classList.contains("motion") ? 0 : value,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    let frame = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1100);
        const eased = 1 - (1 - progress) ** 3;
        setCurrent(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || started) return;
        started = true;
        run();
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} aria-label={String(value)} className="tabular-nums">
      <span aria-hidden="true">{current}</span>
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="Números do devocional" className="bg-navy px-5 py-8 text-white sm:px-8 sm:py-10 md:py-12">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4">
        {copy.stats.map((stat) => (
          <li key={stat.label} className="text-center">
            <p className="text-3xl font-extrabold tracking-tight text-sun sm:text-5xl">
              <Count value={stat.value} />
            </p>
            <p className="mt-1.5 text-xs font-semibold text-white/85 sm:mt-2 sm:text-base">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
