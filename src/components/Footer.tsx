import { copy } from "../content/landing";

export function Footer() {
  return (
    <footer className="px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <p className="font-extrabold">
          <span className="text-royal">Devocional </span>
          <span className="text-coral">Family</span>
          <span className="text-muted"> · Rayssa Pires</span>
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{copy.footer.notice}</p>
      </div>
    </footer>
  );
}
