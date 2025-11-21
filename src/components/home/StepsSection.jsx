const steps = [
  {
    step: "1",
    title: "Connexion simple",
    text: "L’utilisateur se connecte via Google, numéro ou plus tard wallet Cardano. Pas besoin de comprendre la crypto pour commencer.",
  },
  {
    step: "2",
    title: "Découverte et choix",
    text: "Il explore les produits publiés par les vendeurs locaux, avec prix, localisation et réputation visible.",
  },
  {
    step: "3",
    title: "Paiement sécurisé",
    text: "Il paie en Mobile Money ou ADA. L’argent va dans un escrow sur Cardano, pas directement chez le vendeur.",
  },
  {
    step: "4",
    title: "Chat & livraison",
    text: "Un chat encadré permet de fixer le lieu de livraison ou la modalité de remise du produit.",
  },
  {
    step: "5",
    title: "Confirmation & libération",
    text: "Une fois satisfait, l’acheteur confirme et les fonds sont libérés automatiquement vers le vendeur.",
  },
  {
    step: "6",
    title: "Notation & réputation",
    text: "Les deux côtés se notent. Le vendeur gagne des points WZP, des badges et monte dans le classement.",
  },
];

export default function StepsSection() {
  return (
    <section
      id="steps"
      className="border-t border-white/10 bg-slate-950 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-emerald-400">
            Comment ça marche
          </h2>
          <p className="text-2xl font-bold text-slate-50 sm:text-3xl">
            Du statut WhatsApp à une vraie transaction traçable.
          </p>
          <p className="text-sm text-slate-400 sm:text-base">
            On garde la simplicité du commerce informel, mais chaque étape clé
            est enregistrée et protégée. L’utilisateur n’a pas besoin de devenir
            développeur blockchain pour l’utiliser.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.step}
              className="relative flex flex-col gap-2 rounded-2xl border border-white/5 bg-slate-900/60 p-4 text-sm"
            >
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/80 text-xs font-bold text-white">
                  {s.step}
                </div>
                <h3 className="text-sm font-semibold text-slate-100">
                  {s.title}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
