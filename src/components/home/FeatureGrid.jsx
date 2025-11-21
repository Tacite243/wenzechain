const features = [
  {
    title: "Commerce déjà là, mais fragile",
    desc: "Les ventes se font déjà sur WhatsApp, Facebook, TikTok... mais sans reçus, sans preuves, sans cadre. UzishaChain vient organiser cette réalité.",
  },
  {
    title: "Escrow blockchain Cardano",
    desc: "Chaque transaction importante peut passer par un coffre-fort numérique. L’argent est bloqué jusqu’à validation de la livraison.",
  },
  {
    title: "Mobile Money intégré",
    desc: "Tu peux payer avec Airtel Money, M-Pesa ou Orange Money, tout en profitant de la traçabilité Cardano côté technique.",
  },
  {
    title: "Réputation publique",
    desc: "Notes, étoiles, badges et historique des ventes permettent aux vendeurs sérieux de se démarquer et aux acheteurs d’éviter les arnaques.",
  },
  {
    title: "Mode testnet pédagogique",
    desc: "Même sans ADA réel, les utilisateurs peuvent tester la logique blockchain sans risque, en mode démo hackathon.",
  },
  {
    title: "Pensé pour Goma, exportable partout",
    desc: "Design léger, adapté aux smartphones basiques, avec une logique qui colle au terrain : débrouillardise, petits montants, confiance fragile.",
  },
];

export default function FeatureGrid() {
  return (
    <section
      id="features"
      className="border-t border-white/10 bg-slate-950 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-indigo-400">
            Pourquoi UzishaChain
          </h2>
          <p className="text-2xl font-bold text-slate-50 sm:text-3xl">
            On ne change pas les habitudes, on leur donne enfin un cadre fiable.
          </p>
          <p className="text-sm text-slate-400 sm:text-base">
            UzishaChain part de la réalité des jeunes de Goma : le téléphone est
            déjà l’outil de travail. On ajoute juste une couche de transparence,
            de sécurité et de réputation, sans compliquer la vie.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-900/70 p-4 text-sm shadow-sm shadow-black/40"
            >
              <h3 className="text-sm font-semibold text-slate-100">
                {f.title}
              </h3>
              <p className="text-xs leading-relaxed text-slate-400">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
