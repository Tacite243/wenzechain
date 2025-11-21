export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-[11px]">
        <p>
          © {new Date().getFullYear()} UzishaChain. Conçu à Goma pour le commerce
          local sécurisé.
        </p>
        <p className="text-[11px] text-slate-500">
          Cardano • Escrow décentralisé • Mobile Money friendly
        </p>
      </div>
    </footer>
  );
}
