import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section
      id="hero"
      className="section relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 md:flex-row md:items-center md:px-6">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1 text-sm font-semibold text-brand-dark">
            Mes už Ateitį
          </span>
          <h1 className="text-4xl font-display font-semibold leading-tight text-slate-900 md:text-5xl">
            Kuriame ateitį, kurioje kiekvienas balsas girdimas ir saugo Planeta.
          </h1>
          <p className="text-lg text-slate-600 md:text-xl">
            „Mes už Ateitį“ yra visuomeninis judėjimas, vienijantis žmones, besirūpinančius tvariu
            vystymusi, socialiniu teisingumu ir skaidria politika Lietuvoje. Kartu kuriame sprendimus,
            kurie veikia šiandien ir įkvepia rytojų.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="#prisijunk"
              className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Prisijunk prie judėjimo
            </Link>
            <Link
              href="#vizija"
              className="inline-flex items-center justify-center rounded-full border border-brand/40 px-6 py-3 text-base font-semibold text-brand-dark transition hover:border-brand hover:bg-white"
            >
              Sužinok daugiau
            </Link>
          </div>
          <dl className="grid grid-cols-1 gap-6 text-sm text-slate-500 sm:grid-cols-3">
            <div>
              <dt className="font-semibold text-slate-700">12 000+</dt>
              <dd>Aktyvių bendruomenės narių visoje Lietuvoje</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-700">58</dt>
              <dd>Savivaldybių partnerystės projektai ir forumai</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-700">350</dt>
              <dd>Įgyvendintų iniciatyvų tvarumo ir švietimo srityse</dd>
            </div>
          </dl>
        </div>
        <div className="flex-1">
          <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl bg-white shadow-xl shadow-brand/20">
            <Image
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
              alt="Bendruomenės susitikimas"
              width={900}
              height={720}
              className="h-full w-full object-cover"
              priority
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white/90 p-4 shadow-lg">
              <p className="text-sm font-semibold text-brand-dark">Nacionalinis dialogo forumas 2024</p>
              <p className="text-sm text-slate-600">
                Subūrėme savivaldos, verslo ir jaunimo atstovus kartu spręsti klimato ir švietimo iššūkius.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
