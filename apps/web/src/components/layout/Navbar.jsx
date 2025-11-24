import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo - Mise à jour pour WENZE */}
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/90 text-xl font-black text-white">
            W
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-wide text-slate-100">
              WENZE
            </span>
            <span className="text-[10px] text-slate-400 -mt-1">
              La confiance dans vos échanges
            </span>
          </div>
        </div>

        {/* Menu Desktop */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 sm:flex">
          <a href="#features" className="hover:text-indigo-300">
            Pourquoi Wenze ?
          </a>
          <a href="#steps" className="hover:text-indigo-300">
            Comment ça marche
          </a>
          <a href="#stats" className="hover:text-indigo-300">
            Impact
          </a>
        </nav>

        {/* Boutons Desktop */}
        <div className="hidden items-center gap-2 sm:flex">
          <a
            href="/Login"
            className="rounded-xl px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800"
          >
            Se connecter
          </a>
          <button className="rounded-xl bg-indigo-500 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/40 hover:bg-indigo-400">
            Lancer l’app
          </button>
        </div>

        {/* Hamburger Button (Mobile Only) */}
        <button
          className="sm:hidden flex items-center justify-center h-9 w-9 rounded-lg bg-slate-800 text-slate-200"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="sm:hidden border-t border-white/10 bg-slate-900/95 backdrop-blur px-4 py-4 space-y-3 text-sm text-slate-200">
          <a
            href="#features"
            className="block py-2 rounded-lg hover:bg-slate-800 px-2"
          >
            Pourquoi Wenze ?
          </a>
          <a
            href="#steps"
            className="block py-2 rounded-lg hover:bg-slate-800 px-2"
          >
            Comment ça marche
          </a>
          <a
            href="#stats"
            className="block py-2 rounded-lg hover:bg-slate-800 px-2"
          >
            Impact à Goma
          </a>

          <hr className="border-slate-700/60 my-2" />

          <a
            href="/Login"
            className="flex w-full justify-center rounded-xl px-3 py-2 text-xs font-medium text-slate-200 ring-1 ring-slate-700 hover:bg-slate-800"
          >
            Se connecter
          </a>

          <button className="w-full rounded-xl bg-indigo-500 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-500/40 hover:bg-indigo-400">
            Lancer l’app
          </button>
        </div>
      )}
    </header>
  );
}
