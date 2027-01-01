// Angaben, die auf mehreren Seiten stehen. Preise stammen aus der bisherigen preise.html.
export const TERMIN = 'https://cal.com/etlabora-it/erstberatung';
export const TEL = { text: '015 510 385216', href: 'tel:+4915510385216' };
export const WHATSAPP = 'https://wa.me/4915510385216';
export const MAIL = 'info@etlabora-it.de';

export const menue = [['Leistungen', '/leistungen.html'], ['Preise', '/preise.html'], ['Fernwartung', '/remote.html'], ['Über uns', '/ueber-uns.html'], ['Kontakt', '/kontakt.html']] as const;

export const situationen = [
  ['Ich habe noch keinen IT-Dienstleister und brauche Unterstützung.', 'Wir schauen uns Ihre IT in Ruhe an, erklären verständlich, was gut läuft und was nicht, und übernehmen danach die Betreuung. Ohne langfristige Verträge.'],
  ['Mein IT-Dienstleister ist schwer erreichbar.', 'Bei uns haben Sie einen festen Ansprechpartner statt einer Hotline. Viele Probleme lösen wir direkt per Fernwartung, ohne dass Sie auf einen Termin vor Ort warten müssen.'],
  ['Die IT ist langsam und niemand weiß, woran es liegt.', 'Langsame Rechner, abbrechendes WLAN oder hängende Programme haben fast immer eine klare Ursache. Wir suchen sie systematisch und beheben sie dauerhaft.'],
  ['Ich mache mir Sorgen wegen Hackern oder Datenverlust.', 'Beim Sicherheitscheck prüfen wir Konten, Passwörter, Updates, Virenschutz und Backups. Danach wissen Sie, wo Risiken liegen, und wir schließen die Lücken Schritt für Schritt.'],
  ['Meine Praxis oder Kanzlei muss Datenschutz-Vorgaben erfüllen.', 'Wir setzen die technischen Maßnahmen um, zum Beispiel sichere Zugänge, verschlüsselte Geräte und nachvollziehbare Backups, und dokumentieren sie verständlich.'],
  ['Ich will mich um die IT nicht mehr kümmern müssen.', 'Wir übernehmen Updates, Backups, Benutzerkonten und neue Geräte. Auf Wunsch zu einer festen monatlichen Pauschale.'],
] as const;

export const leistungen = [
  { id: 'netz', name: 'Netzwerk und Server', text: 'Stabiles WLAN, saubere Verkabelung, Windows Server und VPN.', href: '/netzwerk-server.html' },
  { id: 'schutz', name: 'IT-Sicherheit', text: 'Firewall, Virenschutz und Anmeldung in zwei Schritten.', href: '/it-security.html' },
  { id: 'backup', name: 'Datensicherung', text: 'Automatisch vor Ort und in der Cloud, mit geprüfter Wiederherstellung.', href: '/backup-cloud.html' },
  { id: 'cloud', name: 'Microsoft 365 und Cloud', text: 'E-Mail, Teams, OneDrive und Geräteverwaltung eingerichtet und betreut.', href: '/microsoft365.html' },
  { id: 'rat', name: 'Beratung und Planung', text: 'Wir empfehlen nur, was Ihr Betrieb wirklich braucht.', href: '/it-beratung.html' },
  { id: 'hilfe', name: 'Laufende Betreuung', text: 'Hilfe per Fernwartung oder vor Ort, wenn etwas klemmt.', href: '/service-support.html' },
] as const;

export const preise = {
  betrieb: [['Support per Fernwartung', '89 €', 'pro Stunde'], ['Service vor Ort', '99 €', 'pro Stunde'], ['Server, Netzwerk, Microsoft 365', '109 €', 'pro Stunde'], ['Anfahrt innerhalb Bonns', '29 €', 'pauschal'], ['Laufende Betreuung und Projekte', 'Angebot', 'passend zum Betrieb']],
  zuhause: [['Fernwartung', '69 €', 'pro Stunde'], ['Service vor Ort', '79 €', 'pro Stunde'], ['Anfahrt innerhalb Bonns', '19 €', 'pauschal'], ['Anfahrt außerhalb Bonns', '0,50 €', 'pro Kilometer'], ['Kurzes Erstgespräch am Telefon', 'kostenlos', 'bis etwa 10 Minuten']],
} as const;

export const festpreise = [
  ['Neuen PC einrichten', '99 €'], ['PC einrichten und Daten übertragen', '159 €'], ['Windows neu installieren', '149 €'],
  ['WLAN und Router einrichten', '79 €', 'zzgl. Anfahrt'], ['Drucker per Fernwartung einrichten', '49 €'], ['Drucker vor Ort einrichten', '69 €', 'zzgl. Anfahrt'],
  ['Viren- und Sicherheitsprüfung', '89 €'], ['Datensicherung einrichten', '89 €'], ['Langsamen PC bereinigen', '79 €'], ['E-Mail-Konto einrichten', '39 €'],
] as readonly (readonly [string, string, string?])[];

export const orte = [['Bonn', 'bonn'], ['Bad Godesberg', 'bad-godesberg'], ['Beuel', 'beuel'], ['Siegburg', 'siegburg'], ['Sankt Augustin', 'sankt-augustin'], ['Troisdorf', 'troisdorf'], ['Königswinter', 'koenigswinter'], ['Köln', 'koeln']] as const;
