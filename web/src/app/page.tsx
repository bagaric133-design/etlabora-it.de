import { Start } from '../components/start';
import { Bild, Fuss, Kopf, Orte, Termin } from '../components/teile';
import { MAIL, TEL } from '../lib';

const schritte = [
  ['Sie erzählen', 'Sie buchen einen Termin und wir rufen an. Sie schildern, was nicht läuft oder was Sie vorhaben.'],
  ['Wir schätzen', 'Sie erfahren, was wir vorschlagen und was es voraussichtlich kostet. Dann entscheiden Sie.'],
  ['Wir erledigen es', 'Per Fernwartung oder bei Ihnen vor Ort. Danach bekommen Sie eine Übersicht, was eingerichtet wurde.'],
] as const;

export default function Seite() {
  return <>
    <Kopf />
    <main>
      <Start />
      <section className="bg-wand"><div className="breite grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <Bild name="support" alt="Arbeitsplatz mit Headset, Notizbuch, Werkzeug und einem blauen Netzwerkkabel" sizes="(min-width:64rem) 36rem, 100vw" w={1400} h={1050} className="w-full rounded-lg" />
        <div><h2 className="titel">So läuft es ab</h2>
          <ol className="mt-8 grid gap-7">{schritte.map(([n, t], i) => <li key={n} className="grid grid-cols-[2.5rem_1fr]"><span className="text-2xl leading-snug font-semibold text-kabel">{i + 1}</span><div><h3 className="text-2xl leading-snug font-semibold">{n}</h3><p className="mt-1 text-lg">{t}</p></div></li>)}</ol></div>
      </div></section>

      <section className="breite grid gap-10 py-20 lg:grid-cols-[1.45fr_1fr] lg:gap-20 lg:py-28">
        <div><h2 className="titel">Klein genug, um Sie zu kennen</h2>
          <div className="mt-6 grid max-w-2xl gap-5 text-xl leading-relaxed"><p>Beim großen Systemhaus landen viele kleine Betriebe in der Hotline, und jedes Mal kommt jemand anderes. Der Bekannte, der sich mit Computern auskennt, hilft gern, bis er keine Zeit mehr hat.</p><p>Etlabora IT liegt dazwischen: professionelle Arbeit, ein fester Ansprechpartner und kein Mindestvertrag.</p></div>
          <a href="/ueber-uns.html" className="mt-7 inline-block text-lg font-semibold text-kabel underline underline-offset-4">Mehr über Etlabora IT</a></div>
        <div className="self-end"><h3 className="mb-4 text-xl font-semibold">Vor Ort in Bonn und im Rhein-Sieg-Kreis, per Fernwartung überall</h3><Orte /></div>
      </section>

      <section className="bg-tinte text-[#cfd6ee]"><div className="breite flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-24">
        <div><h2 className="titel max-w-xl text-white">Erzählen Sie uns, was nicht läuft.</h2><p className="mt-5 max-w-lg text-xl">Das erste Gespräch ist kostenlos. Suchen Sie sich einfach eine Uhrzeit aus.</p></div>
        <div className="grid justify-items-start gap-5"><Termin hell /><p className="text-lg">Oder direkt: <a href={TEL.href} className="font-semibold text-white underline underline-offset-4">{TEL.text}</a>, <a href={`mailto:${MAIL}`} className="font-semibold text-white underline underline-offset-4">{MAIL}</a></p></div>
      </div></section>
    </main>
    <Fuss />
  </>;
}
