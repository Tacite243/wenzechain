export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo & titre */}
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/90 text-xl font-black text-white">
            U
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide text-slate-100">
              UzishaChain
            </span>
            <span className="text-xs text-slate-400">
              Quand la confiance rencontre la blockchain
            </span>
          </div>
        </div>

        {/* Liens */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 sm:flex">
          <a href="#features" className="hover:text-indigo-300">
            Pourquoi Uzisha ?
          </a>
          <a href="#steps" className="hover:text-indigo-300">
            Comment ça marche
          </a>
          <a href="#stats" className="hover:text-indigo-300">
            Impact à Goma
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button className="hidden rounded-xl px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800 sm:inline-flex">
            Se connecter
          </button>
          <button className="rounded-xl bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/40 hover:bg-indigo-400">
            Lancer l’app
          </button>
        </div>
      </div>
    </header>
  );
}
