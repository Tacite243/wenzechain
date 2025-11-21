export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      {/* Glow d'arrière-plan */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:flex-row lg:items-center lg:pb-24 lg:pt-20 lg:px-8">
        {/* Texte principal */}
        <div className="max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Hackathon Cardano • Goma, Nord-Kivu
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
            Le marché en ligne de Goma,
            <span className="block bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              sécurisé par la blockchain Cardano.
            </span>
          </h1>

          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            UzishaChain transforme les ventes WhatsApp, Facebook et TikTok en
            transactions traçables, protégées par un escrow intelligent sur Cardano.
            Acheteurs, vendeurs et promoteurs gagnent enfin une vraie réputation
            numérique.
          </p>

          {/* Boutons d'action */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/40 hover:bg-indigo-400">
              Explorer les produits
            </button>
            <button className="inline-flex items-center justify-center rounded-xl border border-slate-600 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800">
              Ajouter un produit à vendre
            </button>
          </div>

          {/* Bande info rapide */}
          <div className="mt-4 grid gap-3 text-[11px] text-slate-300 sm:grid-cols-3 sm:text-xs">
            <div className="rounded-xl border border-white/5 bg-slate-900/60 p-3">
              <p className="font-semibold text-slate-100">Escrow sécurisé</p>
              <p className="mt-1 text-slate-400">
                L’argent est bloqué jusqu’à la confirmation de l’acheteur.
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-slate-900/60 p-3">
              <p className="font-semibold text-slate-100">Mobile Money & ADA</p>
              <p className="mt-1 text-slate-400">
                Payer en Airtel, M-Pesa, Orange ou en ADA (testnet).
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-slate-900/60 p-3">
              <p className="font-semibold text-slate-100">Réputation visible</p>
              <p className="mt-1 text-slate-400">
                Notes, badges et historique public des transactions.
              </p>
            </div>
          </div>
        </div>

        {/* Carte visuelle côté droit */}
        <div className="w-full max-w-md lg:ml-auto">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-2xl shadow-indigo-900/40">
            <div className="flex items-center justify-between pb-3">
              <div>
                <p className="text-xs font-medium text-slate-300">
                  Transaction en cours
                </p>
                <p className="text-sm font-semibold text-slate-50">
                  iPhone 11 – Goma Ville
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
                Escrow actif
              </span>
            </div>

            <div className="space-y-3 rounded-2xl bg-slate-950/70 p-3 text-[11px] text-slate-200">
              <div className="flex items-center justify-between">
                <span>Acheteur</span>
                <span className="font-semibold text-slate-100">@buyer243</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Vendeur</span>
                <span className="font-semibold text-slate-100">@gomaPhones</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Montant</span>
                <span className="font-semibold text-indigo-300">
                  320 ADA (testnet)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Etat</span>
                <span className="font-semibold text-amber-300">
                  En attente de confirmation
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2 text-[11px]">
              <button className="w-full rounded-xl bg-emerald-500 px-3 py-2 font-semibold text-slate-950 hover:bg-emerald-400">
                Confirmer la réception &amp; libérer les fonds
              </button>
              <button className="w-full rounded-xl border border-slate-600 bg-slate-900 px-3 py-2 font-medium text-slate-200 hover:bg-slate-800">
                Ouvrir le chat sécurisé
              </button>
            </div>

            <p className="mt-3 text-[10px] text-slate-500">
              Toutes les étapes sont enregistrées sur Cardano testnet. En cas de
              problème, les fonds peuvent être renvoyés à l’acheteur.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
