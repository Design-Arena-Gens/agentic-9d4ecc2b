const initiatives = [
  {
    tag: 'Energetika',
    title: 'Tvari energija seniūnijoms',
    description:
      'Padedame savivaldybėms diegti saulės parkus, energijos kooperatyvus ir išmaniųjų tinklų sprendimus, mažinančius energijos kainas gyventojams.'
  },
  {
    tag: 'Švietimas',
    title: 'Skaitmeninė laboratorija mokykloms',
    description:
      'Kuriame mobilią STEAM laboratoriją, keliaujančią per Lietuvos regionus ir suteikiančią prieigą prie modernių mokymo priemonių.'
  },
  {
    tag: 'Socialinė įtrauktis',
    title: 'Bendruomenių dialogai',
    description:
      'Organizuojame tarpsektorinius dialogus, jungiančius NVO, verslą ir savivaldą spręsti vietos bendruomenių poreikius.'
  }
];

export default function InitiativesSection() {
  return (
    <section id="iniciatyvos" className="section bg-white">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-3xl">
          <h2 className="section-title">Iniciatyvos, kurios keičia kasdienybę</h2>
          <p className="section-subtitle">
            Rengiame projektus kartu su vietos lyderiais ir ekspertais. Mūsų iniciatyvos apima energetikos, švietimo
            bei socialinės įtraukties sritis.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {initiatives.map((initiative) => (
            <article
              key={initiative.title}
              className="flex h-full flex-col rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm"
            >
              <span className="inline-flex w-fit rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark">
                {initiative.tag}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{initiative.title}</h3>
              <p className="mt-3 text-base text-slate-600">{initiative.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
