'use client';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { TEL, WHATSAPP, festpreise, leistungen, preise, situationen } from '../lib';
import { Bild, Termin } from './teile';

type Wer = 'betrieb' | 'zuhause';
const kopf = {
  betrieb: { titel: 'IT-Service in Bonn für Betriebe ohne eigene IT-Abteilung', text: 'Wir kümmern uns um Netzwerk, Computer, Microsoft 365 und Datensicherung. Sie haben einen festen Ansprechpartner und wissen vorher, was es kostet.', alt: 'Aufgeräumter Empfang in einem hellen Altbau mit Bildschirm und Telefon' },
  zuhause: { titel: 'Computerhilfe in Bonn, auch bei Ihnen zu Hause', text: 'Neuer PC, langsames WLAN oder ein Drucker, der nicht will: Wir helfen per Fernwartung oder kommen vorbei. Zu Preisen, die Sie vorher kennen.', alt: 'Schreibtisch im Wohnzimmer mit Laptop, WLAN-Router und Drucker' },
};

const Wahl = ({ wer, setze, id }: { wer: Wer; setze: (w: Wer) => void; id: string }) =>
  <div role="group" aria-label="Für wen suchen Sie Hilfe?" className="inline-flex rounded-lg bg-wand p-1">
    {([['betrieb', 'Für meinen Betrieb'], ['zuhause', 'Für zu Hause']] as const).map(([w, n]) =>
      <button key={w} type="button" aria-pressed={wer === w} onClick={() => setze(w)} className={`relative h-12 cursor-pointer rounded-md px-2.5 text-[.9375rem] font-semibold whitespace-nowrap transition-colors min-[22rem]:px-4 min-[22rem]:text-base sm:px-5 ${wer === w ? 'text-tinte' : 'text-text hover:text-tinte'}`}>
        {wer === w && <motion.span layoutId={id} className="absolute inset-0 rounded-md bg-white shadow-[0_1px_4px_#14194a2e]" transition={{ duration: .25, ease: 'easeOut' }} />}
        <span className="relative">{n}</span>
      </button>)}
  </div>;

// Schilder auf dem Foto: jede Leistung zeigt auf das Gerät, um das es geht.
const schilder = [['netz', 30.5, 31], ['schutz', 55, 51.5], ['backup', 71.5, 53.5]] as const;

const Schrank = () => {
  const [an, setAn] = useState<string>();
  return <section className="breite py-20 lg:py-28">
    <h2 className="titel max-w-3xl">Alles, was im Schrank blinkt. Und alles, was daran hängt.</h2>
    <div className="mt-12 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
      <div className="relative self-start overflow-hidden rounded-lg lg:sticky lg:top-8">
        <Bild name="schrank" alt="Geöffneter Netzwerkschrank mit ordentlich verlegten blauen Kabeln, Firewall und Backup-Gerät" sizes="(min-width:64rem) 46rem, 100vw" w={1400} h={933} className="w-full" />
        {schilder.map(([id, y, x]) => <div key={id} aria-hidden className="absolute left-[2.5%] flex -translate-y-1/2 items-center" style={{ top: `${y}%`, width: `${x - 2.5}%` }}>
          <span className={`shrink-0 rounded-sm px-2 py-1 text-[.6875rem] leading-tight font-semibold shadow-sm transition-colors sm:px-3 sm:py-1.5 sm:text-sm ${an === id ? 'bg-kabel text-white' : 'bg-white text-tinte'}`}>{leistungen.find(l => l.id === id)!.name}</span>
          <span className={`h-0.5 flex-1 transition-colors ${an === id ? 'bg-hell' : 'bg-white'}`} /><span className={`size-2 shrink-0 rounded-full transition-colors ${an === id ? 'bg-hell' : 'bg-white'}`} />
        </div>)}
      </div>
      <ul className="border-b border-linie">{leistungen.map(l => <li key={l.id} onMouseEnter={() => setAn(l.id)} onMouseLeave={() => setAn(undefined)} onFocus={() => setAn(l.id)} onBlur={() => setAn(undefined)}>
        <a href={l.href} className="group block border-t border-linie py-5"><h3 className="text-xl font-semibold transition-colors group-hover:text-kabel">{l.name}</h3><p className="mt-1">{l.text}</p></a></li>)}</ul>
    </div>
  </section>;
};

const Preise = ({ wer }: { wer: Wer }) => <dl className="border-b border-linie">{preise[wer].map(([n, p, e]) =>
  <div key={n} className="flex items-baseline justify-between gap-6 border-t border-linie py-4"><dt className="text-lg">{n}</dt><dd className="shrink-0 text-right"><span className="text-xl font-semibold text-tinte">{p}</span><span className="block text-sm">{e}</span></dd></div>)}</dl>;

export const Start = () => {
  const [wer, setWer] = useState<Wer>('betrieb');
  useEffect(() => { if (location.hash === '#zuhause') setWer('zuhause'); }, []);
  const setze = (w: Wer) => { setWer(w); history.replaceState(null, '', w === 'zuhause' ? '#zuhause' : location.pathname); };
  const k = kopf[wer];
  return <MotionConfig reducedMotion="user">
    <section className="relative lg:min-h-[41rem]">
      <div className="breite grid lg:grid-cols-2">
        <div className="pt-6 pb-10 lg:flex lg:min-h-[41rem] lg:flex-col lg:justify-center lg:py-12 lg:pr-16">
          <div><Wahl wer={wer} setze={setze} id="oben" /></div>
          <h1 className="mt-8 text-[clamp(2.35rem,1.5rem+3.1vw,4rem)] leading-[1.05] font-semibold tracking-[-.03em]">{k.titel}</h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed">{k.text}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"><Termin /><a href={TEL.href} className="text-lg font-semibold text-tinte underline decoration-linie decoration-2 underline-offset-[6px] hover:decoration-kabel">{TEL.text}</a><a href={WHATSAPP} className="text-lg font-semibold text-tinte underline decoration-linie decoration-2 underline-offset-[6px] hover:decoration-kabel">WhatsApp</a></div>
          <p className="mt-4 text-base">Kostenlos und unverbindlich. Sie wählen die Uhrzeit, wir rufen an.</p>
        </div>
      </div>
      <div className="relative h-[26rem] overflow-hidden bg-wand sm:h-[32rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
        <AnimatePresence initial={false}>
          <motion.div key={wer} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .45 }}>
            <Bild name={wer} alt={k.alt} sizes="(min-width:64rem) 50vw, 100vw" w={1400} h={1751} eager className="size-full object-cover object-[50%_78%]" /></motion.div>
        </AnimatePresence>
      </div>
    </section>

    <div hidden={wer !== 'betrieb'}>
      <section className="bg-wand py-20 lg:py-28"><div className="breite grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-14">
        <div><h2 className="titel">Kommt Ihnen das bekannt vor?</h2><p className="mt-5 max-w-sm text-lg">Das hören wir von kleinen Betrieben und Praxen am häufigsten.</p></div>
        <div className="border-b border-[#c9d0da]">{situationen.map(([f, a]) => <details key={f} name="situation" className="group border-t border-[#c9d0da]">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-xl leading-snug font-semibold text-tinte hover:text-kabel">{f}
            <svg viewBox="0 0 20 20" aria-hidden className="mt-1 size-5 shrink-0 transition-transform group-open:rotate-45"><path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="2" /></svg></summary>
          <p className="max-w-2xl pb-7 text-lg">{a}</p></details>)}</div>
      </div></section>
      <Schrank />
    </div>

    <div hidden={wer !== 'zuhause'}>
      <section className="bg-wand py-20 lg:py-28"><div className="breite">
        <h2 className="titel max-w-2xl">Womit können wir helfen?</h2><p className="mt-5 max-w-xl text-lg">Festpreise für den üblichen Umfang. Dauert es länger oder fehlt ein Teil, sprechen wir das vorher mit Ihnen ab.</p>
        <dl className="mt-10 grid border-b border-[#c9d0da] lg:grid-cols-2 lg:gap-x-14">{festpreise.map(([n, p, z]) => <div key={n} className="flex items-baseline justify-between gap-6 border-t border-[#c9d0da] py-4">
          <dt className="text-lg text-tinte">{n}{z && <span className="block text-sm text-text">{z}</span>}</dt><dd className="shrink-0 text-lg"><span className="text-base">ab </span><span className="text-xl font-semibold text-tinte">{p}</span></dd></div>)}</dl>
      </div></section>
    </div>

    <section id="preise" className={wer === 'betrieb' ? 'border-t border-linie' : ''}><div className="breite grid gap-10 py-20 lg:grid-cols-[1fr_1.45fr] lg:gap-14 lg:py-28">
      <div><h2 className="titel">Was eine Stunde kostet</h2><p className="mt-5 mb-7 max-w-sm text-lg">Sie bekommen vor Beginn eine Einschätzung der Kosten. Erst dann legen wir los.</p><Wahl wer={wer} setze={setze} id="preis" /></div>
      <div><Preise wer={wer} /><a href="/preise.html" className="mt-6 inline-block text-lg font-semibold text-kabel underline underline-offset-4">Alle Preise und Hinweise</a></div>
    </div></section>
  </MotionConfig>;
};
