import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import './globals.css';

const schrift = localFont({ src: './schibsted-grotesk-latin-wght-normal.woff2', weight: '400 900', variable: '--schibsted', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.etlabora-it.de'),
  title: 'IT-Service Bonn & Rhein-Sieg für Betriebe und Privatkunden | Etlabora IT',
  description: 'IT-Service in Bonn und im Rhein-Sieg-Kreis für kleine Betriebe, Praxen und Privatkunden: Netzwerk, Microsoft 365, IT-Sicherheit, Backup und Fernwartung. Mit klaren Preisen.',
  alternates: { canonical: '/' },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="de" className={schrift.variable}><body>{children}</body></html>;
}
