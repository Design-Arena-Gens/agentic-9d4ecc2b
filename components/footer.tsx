export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between md:px-6">
        <p>© {new Date().getFullYear()} Mes už Ateitį. Visi teisės saugomos.</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="#privatumas" className="hover:text-brand-dark">
            Privatumo politika
          </a>
          <a href="#kontaktai" className="hover:text-brand-dark">
            Kontaktai
          </a>
        </div>
      </div>
    </footer>
  );
}
