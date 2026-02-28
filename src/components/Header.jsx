function Header() {
  const today = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="w-full bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between shadow-sm">
      {/* Date du jour */}
      <p className="text-slate-500 text-sm capitalize">{today}</p>

      {/* Droite : avatar fictif */}
      <div className="flex items-center gap-3">
        <span className="text-slate-600 text-sm font-medium">Bonjour 👋</span>
        <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">
          S
        </div>
      </div>
    </header>
  );
}

export default Header;