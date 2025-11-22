import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900/70 backdrop-blur border border-white/10 rounded-2xl p-6 shadow-xl">
        
        <h1 className="text-2xl font-bold text-slate-50 mb-2">
          Créer un compte WENZE
        </h1>
        <p className="text-sm text-slate-400 mb-6">
          Rejoignez le marché digital sécurisé de Goma.
        </p>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Nom complet"
            className="w-full px-4 py-2 rounded-xl bg-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="email"
            placeholder="Adresse email"
            className="w-full px-4 py-2 rounded-xl bg-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="password"
            placeholder="Mot de passe"
            className="w-full px-4 py-2 rounded-xl bg-slate-800 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-xl shadow shadow-indigo-500/40"
          >
            Créer mon compte
          </button>

          <button className="w-full border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-200 py-2 rounded-xl text-sm">
            Continuer avec Google
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
          Déjà un compte ?{" "}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300"
          >
            Se connecter
          </Link>
        </p>

      </div>
    </div>
  );
}
