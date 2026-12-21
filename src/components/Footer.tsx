import { copy } from "../content/landing";

export function Footer() {
  return (
    <footer id="rodape" className="border-t border-blue/10 bg-white px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-lg font-extrabold">
          <span className="text-blue">Devocional </span>
          <span className="text-brand-red">Family</span>
          <span className="text-muted"> · Rayssa Pires</span>
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted">{copy.footer.notice}</p>
      </div>
    </footer>
  );
}
