const benefits = [
  'Prisijunk prie regioninių komandų ir įgyvendink projektus savo mieste',
  'Gauk ekspertų mentorystę tvarumo, švietimo ir bendruomenių įtraukimo temomis',
  'Kurki partnerystes su NVO, verslo ir valstybės institucijų atstovais'
];

export default function JoinSection() {
  return (
    <section id="prisijunk" className="section bg-gradient-to-br from-brand/10 via-white to-brand/10">
      <div className="mx-auto max-w-5xl rounded-3xl border border-brand/20 bg-white/80 px-6 py-12 shadow-xl shadow-brand/10 md:px-12">
        <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr] md:gap-12">
          <div>
            <h2 className="text-3xl font-display font-semibold text-slate-900 md:text-4xl">
              Prisijunk prie judėjimo ir kurkime pokyčius kartu
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Palik savo kontaktus ir kas mėnesį gausi naujienas, renginių kvietimus bei kvietimus į bendruomenės
              projektų komandas.
            </p>
            <ul className="mt-8 space-y-4 text-base text-slate-600">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white">
                    ✓
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <form className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-slate-700">
                Vardas ir pavardė
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Eglė Petrauskienė"
                className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                El. paštas
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="vardas@pastas.lt"
                className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>
            <div>
              <label htmlFor="region" className="block text-sm font-semibold text-slate-700">
                Regionas
              </label>
              <select
                id="region"
                name="region"
                className="mt-1 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              >
                <option value="">Pasirinkite...</option>
                <option value="vilnius">Vilnius</option>
                <option value="kaunas">Kaunas</option>
                <option value="klaipeda">Klaipėda</option>
                <option value="siauliai">Šiauliai</option>
                <option value="panevezys">Panevėžys</option>
                <option value="kiti">Kita savivaldybė</option>
              </select>
            </div>
            <div className="space-y-2 text-xs text-slate-500">
              <div className="flex items-start gap-3">
                <input id="updates" name="updates" type="checkbox" className="mt-1" />
                <label htmlFor="updates">
                  Sutinku gauti judėjimo naujienas ir kvietimus į renginius el. paštu.
                </label>
              </div>
              <p>
                Savo duomenis galėsite bet kada atnaujinti ar ištrinti susisiekę su mumis adresu
                <a href="mailto:laba@mesuzateiti.lt" className="ml-1 font-semibold text-brand">
                  laba@mesuzateiti.lt
                </a>
                .
              </p>
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-brand px-5 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:bg-brand-dark"
            >
              Siųsti
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
