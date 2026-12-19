import { copy } from "../content/landing";
import { cn } from "../lib/cn";
import { sectionSpacingClass } from "./ui";

export function Faq() {
  return (
    <section id="faq" aria-label="Perguntas frequentes" className={cn(sectionSpacingClass, "bg-white/75")}>
      <div className="mx-auto grid max-w-4xl gap-4">
        {copy.faq.map((item, index) => (
          <article
            key={item.q}
            className={`rounded-[1.6rem] border-l-8 bg-sky px-6 py-6 sm:px-8 ${["border-blue-deep", "border-sun", "border-ink", "border-blue", "border-sun"][index]}`}
          >
            <h2 className="text-xl font-extrabold leading-snug sm:text-2xl">{item.q}</h2>
            <p className="mt-2 text-lg leading-relaxed text-muted">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
