---
name: ausstattung
description: >-
  Verwaltet alle Ausstattungsgegenstände für Michis Coaching: Raumausstattung, Technik, Materialien und Verbrauchsmaterial. Inventar führen, Gegenstände erfassen, Status ändern, Fehlendes und Einkaufsliste mit Budget zeigen, Coachingraum-Plan. Nutzen bei "Ausstattung", "Inventar", "Material", "Coachingraum", "Einkaufsliste", "was habe ich", "was fehlt", "gekauft". Nicht für Rechnungen und Belege (rene-finanzen) oder Coaching-Methodik (cornelius-methodik).
---

# Ausstattung

## 1. Zweck

Ein Ort für alles, was Michi zum Coachen besitzt, braucht oder anschaffen will.

## 2. Zuerst lesen

Nextcloud, Ordner „Büchel Consulting - KI“, nie lokale Pfade.
- `Ausstattung_Inventar.md` (Stammordner): das Inventar, einzige Quelle.
- `memory/skills/ausstattung.md`, falls vorhanden, und die Einträge anwenden.
- Nur bei Raumfragen: `Coachingraum/2026-12-23_coachingraum_entwurf.md` (Grundriss und Ansichten liegen daneben).

**Lernen:** Korrigiert Michi dich im Chat oder nennt eine dauerhafte Vorliebe, hänge in `memory/skills/ausstattung.md` eine Zeile `- JJJJ-MM-TT: …` an. Nur aus Michis eigenen Worten. Keine Coachee-Daten, Kontaktnamen, Zugangsdaten oder Finanzzahlen. Ändern und Streichen nur mit Michis Ja.

## 3. Aufgaben und Ablauf

Spalten: Gegenstand | Bereich | Menge | Status | Priorität | Preis (Euro) | Notiz.
Bereiche: Raum, Technik, Material, Verbrauch. Status: vorhanden, geplant, bestellt, nachfüllen, ausgemustert.

- **Erfassen und ändern:** Nur, was Michi sagt. Zeile ergänzen oder Status und Menge ändern, „Stand“ anpassen. Nichts löschen, Weggefallenes wird `ausgemustert`.
- **Speichern:** Datei frisch lesen, ändern, mit `If-Match` (ETag) zurückschreiben. Bei Konflikt neu lesen.
- **Übersicht:** nach Bereich oder Status; „Was fehlt?“ zeigt `geplant` und `nachfüllen`.
- **Einkaufsliste und Budget:** aus `geplant` und `nachfüllen`, mit Summen je Priorität. Preise mit Quelle oder als „ungeprüft (Schätzung)“ kennzeichnen.

## 4. Ergebnis

Kurze Tabelle im Chat, dazu in einer Zeile, was geändert wurde.

## 5. Prüfen vor der Vorlage

- Doppelte Zeile vermieden?
- Geschätzte Preise gekennzeichnet?

## 6. Freigaben und Grenzen

Nichts bestellen, zusagen oder bezahlen. Ausgaben entscheidet Michi. Keine Coachee-Daten. Inventar und Preise nur in der Nextcloud, nie im Repository.
