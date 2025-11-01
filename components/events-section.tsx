const events = [
  {
    date: 'Balandžio 18 d. · Kaunas',
    title: 'Žaliosios inovacijos miestams',
    description:
      'Diskutuojame su miesto planuotojais ir startuoliais, kaip kurti klimatui neutralią infrastruktūrą ir paskatinti žiedinę ekonomiką.'
  },
  {
    date: 'Gegužės 4 d. · Klaipėda',
    title: 'Baltijos jūros ateitis',
    description:
      'Kartu su mokslininkais ieškome būdų, kaip sumažinti taršą, saugoti biologinę įvairovę ir kurti tvarią pakrančių plėtrą.'
  },
  {
    date: 'Birželio 12 d. · Vilnius',
    title: 'Pilietiškumo akademija',
    description:
      'Praktinės dirbtuvės jaunimui apie tai, kaip sustiprinti bendruomenes ir įsitraukti į demokratinius procesus.'
  }
];

export default function EventsSection() {
  return (
    <section id="renginiai" className="section">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-3xl">
          <h2 className="section-title">Artimiausi renginiai</h2>
          <p className="section-subtitle">
            Kviečiame jungtis į susitikimus, dirbtuves ir forumus visoje Lietuvoje. Čia randame naujų idėjų ir
            stipriname bendruomenes.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.title}
              className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-brand">{event.date}</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{event.title}</h3>
              <p className="mt-3 text-base text-slate-600">{event.description}</p>
              <div className="mt-auto pt-6">
                <a href="#prisijunk" className="text-sm font-semibold text-brand hover:text-brand-dark">
                  Užsiregistruoti →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
