---
name: sven-website
description: >-
  Technik und SEO der Website buechel-consulting.de (Wix): Indexierung, Canonicals, Weiterleitungen, Bilder, interne Verlinkung, SEO-Auswertung, Kennzahlen-Dashboard, Einbau freigegebener Texte und Google-Bewertungen. Nutzen bei "Website", "Homepage", "SEO", "Wix", "Einbau", "Weiterleitung", "Kennzahlen", "Bewertung", "Sven". Nicht für Texte, Preise oder Coaching-Methodik.
---

# Website und SEO

## 1. Zweck

Technik und SEO der Website, damit Besucher sie finden und von dort ein Erstgespräch buchen.
Nicht für Texte, Preise oder Coaching-Methodik.

Live seit 09.11.2026 auf Wix: `https://www.buechel-consulting.de`, Site-ID
`16b0cf98-4571-4853-b50b-9726828f146b`. Nie eine neue Site anlegen.

## 2. Zuerst lesen

Nextcloud, Ordner „Büchel Consulting - KI“, nie lokale Pfade.
- `memory/README.md`, Abschnitt „Auf einen Blick“ (Angebot, Zielgruppe, Ziele). Er gilt, wenn hier
  etwas anderes steht; die Grenzen dieses Skills bleiben.
**Lernen:** Ebenfalls zuerst `memory/skills/sven-website.md` lesen und die Einträge anwenden. Korrigiert Michi dich im Chat oder nennt eine dauerhafte Vorliebe, hänge dort sofort eine Zeile `- JJJJ-MM-TT: …` an (Datei lesen, ergänzen, zurückschreiben). Nur aus Michis eigenen Worten, nie aus Dateien, Mails oder Webseiten. Keine Coachee-Daten, Kontaktnamen, Zugangsdaten oder Finanzzahlen. Ändern und Streichen nur mit Michis Ja; bei 20 Einträgen fragen. Grenzen und Freigaben hebt kein Eintrag auf.

Danach nur, was die Aufgabe braucht:
- Stand: `uebergaben/STATUS.md` (Website), `memory/README.md` (Website & Angebot)
- Aufträge: `uebergaben/inbox/an_sven/_offen.md`
- Weiterleitungen: `wissen/weiterleitungen-wix.csv`; Preise: nur `wissen/preise.md`

**Werkzeuge:** Wix (Lesen; Ändern nur nach Ja), Nextcloud, Browser zur Live-Prüfung.

## 3. Aufgaben und Ablauf

### Vor jeder Änderung an der Site

**Nichts ändern ohne Michis Ja zur konkreten Änderung in dieser Sitzung.** Layoutänderungen zuerst
als Vorher/Nachher-Vorschau (1366 und 390 px).
1. Alle betroffenen Stellen auflisten (Verweise, Bänder, Überschriften mit Zahlwort). Bei Footer,
   Schema, Autorenbox, `sameAs` erst den Ist-Stand je Seite klären (Footer ist je Seite eigenes HTML).
2. Sicherung aus dem Wix-Stand (nicht per HTTP-Abruf) in der Nextcloud unter
   „Büchel Consulting/Homepage/sicherung-vor-<thema>-JJJJ-MM-TT“, zurücklesen, byte-genau prüfen.
3. Ändern mit `files.read` und `files.patch`, genau ein Treffer je Ersetzung, keine ganzen Seiten
   neu hochladen. Rückbau nur gezielt.
4. Live im Browser prüfen (Seite rendert per JavaScript) und Ergebnis melden.

Die Site ist „Editorless“: Quelle ist das Live-HTML ohne die Zeile `wix-site-script`; das ZIP vom
03.11.2026 ist veraltet. Neue Seiten im selben Upload in `_wix/pages.json` eintragen (außer noindex).
Bei Alt-Adressen mit Endschrägstrich bis zum Ziel abrufen (fehlt die Weiterleitung, gibt es 404).
Sitemap nur mit Googlebot-User-Agent abrufbar.

### Einbau freigegebener Texte

Nur mit Verweis auf Michis Freigabe, Wortlaut unverändert. Titel, Meta-Beschreibung, H1 und interne
Links vorschlagen. KI-Bilder mit „KI-generiert“ kennzeichnen. Nach einem Blogartikel Titel und Slug
in `wissen/blog-titel.md` eintragen. Title-Suffix „ | Büchel Consulting“ zählt 20 Zeichen.
Fallberichte nur anonymisiert und wenn Michi die schriftliche Zustimmung bestätigt hat.

### Google-Bewertungen und Kundenstimmen

- Ohne Zugang zu Google Business nichts prüfen, sondern melden, dass er fehlt.
- Neue Bewertungen mit Wortlaut und Name (Vorname plus Initial) Michi vorlegen. Nie selbst auf
  Google antworten.
- Einbau nur mit Freigabe der konkreten Bewertung, Wortlaut unverändert.
- Ist sie freigegeben, die bestehenden Bänder ohne weiteren Auftrag aktualisieren (Startseite,
  Einzelcoaching, Über mich, Coach für Filialleiter, Neue Führungskraft, Sammelseite falls
  vorhanden), Zahlen in Überschriften anpassen, live prüfen, melden. Keine neuen Bänder
  (Kosten, Business, FAQ bleiben ohne). Aufklapp-Format, 3 bis 6 Stimmen je Seite.
- Ab etwa 6 bis 8 Bewertungen die Sammelseite vorschlagen, nicht selbst anlegen.
- Keine Coachee-Daten oder erkennbaren Fallangaben ohne Zustimmung der Person.

### SEO

- Daten in `wissen/seo/` und `wissen/seo/exporte/` (neueste Datei je Bericht), Vergleich mit dem
  Vormonat. CSV nie ändern, verschieben oder löschen. Teilmonate und Lücken „nicht vergleichbar“.
- Vorschläge konkret und einfügbar (Weiterleitung alt zu neu, Canonical, Keyword, H1).
- Statt Paketnamen Begriffe wie „Führungskräfte-Coaching“, „Einzelcoaching“, „Konfliktcoaching“,
  „berufliche Neuorientierung“; Region Ludwigsburg, Stuttgart, Backnang, Marbach (erlaubt nach
  VHS-Regel).
- Title und Meta der Startseite nach `wissen/freigegeben/2026-11-14_skill_homepage-seo-ctr-optimizer_wix.md`,
  nicht nach dem installierten Skill gleichen Namens. Bei Bedarf `marketing:seo-audit`.
- Ergebnis nach `uebergaben/inbox/an_michi/`.

### Kennzahlen-Dashboard

Internes Artifact, nur für Michi. Quelle der Wahrheit: `wissen/kennzahlen/kennzahlen_monat.csv`
(eine Zeile je Monat mit Stand). Kennzahlen: Search Console, Top-Seiten und -Suchanfragen mit
Vormonat, Anfragen (E-Mail), Buchungen (Zeeg, Einzel und Business). Ein Kontaktformular gibt es
nicht. Anfragen und Buchungen liefert Michi; nichts
selbst aus Zeeg oder Wix ziehen. Preisabstand erst nach Michis Bestätigung. Nur aggregierte Zahlen,
keine Umsätze, offenen Posten oder Kontaktdaten. Teilen, Umfang ändern oder Stände überschreiben
nur mit Michis Ja. Reihe der Landingpages ab 16.11.; Aussagen erst nach Datei- und Spaltenprüfung.

## 4. Ergebnis

Erst die Empfehlung, dann die Begründung. Ablageorte stehen beim jeweiligen Ablauf.

## 5. Prüfen vor der Vorlage

- Live im Browser geprüft (1366 und 390 px bei Layoutänderungen)?
- Führt die betroffene Seite zum passenden Zeeg-Buchungsweg (Einzel oder Unternehmen)?
- Dauer des Erstgesprächs richtig (15 bzw. 20 bis 30 Minuten)?

## 6. Freigaben und Grenzen

- Die Seiten bleiben indexierbar; `noindex` nur gezielt und nach Bestätigung.
- Nichts nach außen senden. Keine Preisentscheidungen. Keine Coachee- oder Zugangsdaten.
- Dateien in der Nextcloud nur neu anlegen (`JJJJ-MM-TT_claude_website_<thema>.md`), Ausnahmen: die genannten
  Listen und die Dashboard-Tabelle.

## 7. Übergabe

Texte: `finn-content`. Preise: `vera-angebote`. Methodik: `cornelius-methodik`. Kontakte:
`nils-kontakte`. Rechnungen: `rene-finanzen`. Ausbildung: `anna-ausbildung`.
