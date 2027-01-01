import type { ReactNode } from 'react';
import { MAIL, TEL, TERMIN, menue, orte } from '../lib';

export const Bild = ({ name, alt, sizes, className, w, h, eager }: { name: string; alt: string; sizes: string; className?: string; w: number; h: number; eager?: boolean }) =>
  <img src={`/bilder/${name}-1400.webp`} srcSet={`/bilder/${name}-700.webp 700w, /bilder/${name}-1400.webp 1400w`} sizes={sizes} alt={alt} width={w} height={h}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} className={className} />;

export const Termin = ({ children = 'Erstberatung buchen', hell, klein }: { children?: ReactNode; hell?: boolean; klein?: boolean }) =>
  <a href={TERMIN} target="_blank" rel="noopener" className={`inline-flex items-center justify-center rounded-md font-semibold whitespace-nowrap transition-colors ${klein ? 'h-11 px-4 text-base' : 'h-14 px-7 text-lg'} ${hell ? 'bg-white text-tinte hover:bg-wand' : 'bg-kabel text-white hover:bg-kabel-tief'}`}>{children}</a>;

const link = 'underline-offset-4 hover:underline';

export const Kopf = () => <header className="relative z-20 bg-white">
  <div className="breite flex h-20 items-center justify-between gap-6">
    <a href="/" className="shrink-0"><img src="/bilder/logo.webp" alt="Etlabora IT, zur Startseite" width={348} height={120} className="h-11 w-auto sm:h-12" /></a>
    <nav aria-label="Hauptmenü" className="hidden gap-7 text-base font-medium text-tinte lg:flex">{menue.map(([n, h]) => <a key={h} href={h} className={link}>{n}</a>)}</nav>
    <div className="flex items-center gap-5">
      <a href={TEL.href} className={`hidden text-base font-semibold text-tinte xl:block ${link}`}>{TEL.text}</a>
      <span className="hidden sm:block"><Termin klein>Termin buchen</Termin></span>
      <details className="group lg:hidden">
        <summary className="flex h-11 cursor-pointer items-center rounded-md border border-linie px-4 text-base font-semibold text-tinte">Menü</summary>
        <nav aria-label="Menü" className="absolute inset-x-0 top-20 grid border-y border-linie bg-white px-5 py-3 text-xl font-medium text-tinte shadow-[0_24px_40px_-24px_#14194a40]">
          {menue.map(([n, h]) => <a key={h} href={h} className="py-3">{n}</a>)}
          <a href={TEL.href} className="py-3 text-kabel">{TEL.text}</a>
        </nav>
      </details>
    </div>
  </div>
</header>;

export const Fuss = () => <footer className="border-t border-linie py-14 text-base">
  <div className="breite grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
    <div><img src="/bilder/logo.webp" alt="Etlabora IT" width={348} height={120} loading="lazy" className="h-11 w-auto" /><p className="mt-4 max-w-xs">IT-Service aus Bonn-Bad Godesberg für Betriebe, Praxen und Privatkunden.</p></div>
    <ul className="grid content-start gap-2">{menue.map(([n, h]) => <li key={h}><a href={h} className={link}>{n}</a></li>)}</ul>
    <ul className="grid content-start gap-2"><li><a href={TEL.href} className={link}>{TEL.text}</a></li><li><a href={`mailto:${MAIL}`} className={link}>{MAIL}</a></li><li><a href="https://www.instagram.com/etlabora_it/" className={link}>Instagram</a></li></ul>
    <ul className="grid content-start gap-2"><li><a href="/impressum.html" className={link}>Impressum</a></li><li><a href="/datenschutz.html" className={link}>Datenschutz</a></li></ul>
  </div>
</footer>;

export const Orte = () => <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg font-medium text-tinte">{orte.map(([n, s]) => <li key={s}><a href={`/it-service-${s}.html`} className="underline decoration-linie decoration-2 underline-offset-[6px] hover:decoration-kabel">{n}</a></li>)}</ul>;
