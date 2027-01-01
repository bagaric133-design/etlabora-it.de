# Websiteerstellung

## Tech Stack
- Next.js 15 + TypeScript + Tailwind CSS
- Framer Motion für Animationen (Paket `motion`, Import aus `motion/react`)

## Design-Regeln
- Nutze das AskUserQuestion Tool, um den Nutzer über das Websitedesign zu interviewen, damit du die Vorstellungen des Nutzers genau abbilden kannst
- Nutze den frontend-design Skill für alle UI-Entscheidungen
- Nutze UI/UX Pro Max für Design-System-Generierung
- Nutze ggf. 21st.dev für Component-Inspiration (falls vorgegeben)
- Keine generischen AI-Aesthetics
- Bold, distinctive Design-Choices
- Performance-optimiert (Core Web Vitals)

## Entscheidungen des Nutzers
- Kompletter Neubau in Next.js, Logo bleibt
- Stil (Januar 2027): hell, ruhig, clean, viel Weißraum, darf nicht nach AI aussehen. Betriebe und Privatkunden gleichwertig, Umschalter ganz oben. Hauptaktion ist die Terminbuchung (Cal.com). Preise werden gezeigt.
- Bilder nur aus Higgsfield, realistisch, keine erfundenen Mitarbeiter und keine angeblich echten Orte. Kosten vorher zeigen.

## Projektstand
- Die aktuelle Website besteht aus einzelnen HTML-Seiten und bleibt online, bis der Neubau fertig und getestet ist.
- Neubau in `web/` (Next.js, `npm run dev | build | lint`, Ausgabe `web/out`). Fertig ist die Startseite als Entwurf; die übrigen Seiten folgen nach Freigabe. Preise, Texte und Kontaktdaten stehen in `web/src/lib.ts`.
- Farben und Schrift (nur Schibsted Grotesk) in `web/src/app/globals.css`: `kabel` nur für Aktionen, `hell` nur für Markierungen. Keine Karten mit Schatten, keine Verläufe, keine 3D-Icons.
- Beim Umstieg müssen alle bisherigen Adressen (`*.html`) erreichbar bleiben oder weiterleiten.
