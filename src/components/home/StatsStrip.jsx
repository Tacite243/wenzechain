export default function StatsStrip() {
  return (
    <section
      id="stats"
      className="border-t border-white/10 bg-slate-950 py-8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5 text-center text-xs text-slate-200 sm:grid-cols-3 sm:text-sm">
          <div>
            <p className="text-2xl font-bold text-indigo-300 sm:text-3xl">
              1 200+
            </p>
            <p className="mt-1 text-slate-400">
              Transactions informelles estimées / jour sur réseaux sociaux à Goma
              (objectif : en sécuriser une partie via UzishaChain).
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold text-emerald-300 sm:text-3xl">
              60%+
            </p>
            <p className="mt-1 text-slate-400">
              Jeunes vendeurs utilisant déjà Mobile Money pour leurs ventes en
              ligne.
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold text-amber-300 sm:text-3xl">
              0 → ∞
            </p>
            <p className="mt-1 text-slate-400">
              Réputation numérique actuelle presque nulle, future traçable via
              Cardano grâce à UzishaChain.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
