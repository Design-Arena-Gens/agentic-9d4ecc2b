const pillars = [
  {
    title: 'Klimato neutralumas 2040',
    description:
      'Skatiname atsinaujinančios energetikos sprendimus, žaliojo transporto plėtrą ir bendruomenių įsitraukimą, kad Lietuva taptų klimato neutralia jau iki 2040 m.'
  },
  {
    title: 'Atvira ir skaitmeninė demokratija',
    description:
      'Plečiame elektroninių įrankių prieinamumą, stipriname vietos bendruomenes ir kuriame skaidrumo kultūrą, kad kiekvienas balsas būtų išgirstas.'
  },
  {
    title: 'Švietimas visam gyvenimui',
    description:
      'Remiame švietimo programas, padedančias jaunimui ir suaugusiems įgyti ateities kompetencijas – nuo tiksliųjų mokslų iki kritinio mąstymo.'
  }
];

export default function VisionSection() {
  return (
    <section id="vizija" className="section">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-3xl">
          <h2 className="section-title">Mūsų vizija Lietuvai</h2>
          <p className="section-subtitle">
            Siekiame kurti atvirą, tvarią ir solidarią Lietuvą. Mūsų vizija remiasi trimis kertiniais principais,
            sujungiančiais žmonių, verslo ir valstybės pastangas.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <h3 className="text-xl font-semibold text-brand-dark">{pillar.title}</h3>
              <p className="mt-3 text-base text-slate-600">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
