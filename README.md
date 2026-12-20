# Lern-Quest · BWL & Marketing (Sportmanagement)

Spielerische Lernseite für den Studiengang Sportmanagement mit zwei Fächern: **BWL** und **Marketing**. `index.html` im Browser öffnen (läuft offline, ohne Build). Gleicher Aufbau wie die [Mathe-Lernseite](https://elreqanolo.github.io/mathe-lernen/): Startseite = Fachauswahl; XP, Level und Serie zählen fächerübergreifend. Der Speicherstand ist von der Mathe-Seite getrennt.

Jedes Thema hat eine **Erklärung** (worum es geht, wie man die Aufgaben löst, typische Fehler und eine **Klausuraufgabe mit Musterlösung** zum Aufklappen), einen **Spickzettel**, **Übungsaufgaben** (Ankreuzen, Begriff eintippen und Zuordnen, bei jedem Durchgang neu gemischt), **Karteikarten** (Leitner-System) und den **Boss-Kampf** mit 10 gemischten Aufgaben. ❗ markiert, was laut Unterlagen klausurrelevant ist („!lernen“, „in Klausur Bsp nennen“ …).

**Aufgabenarten:** ☑️ **Ankreuzen**, ⌨️ **Begriff eintippen** (Groß-/Kleinschreibung, Artikel und kleine Tippfehler zählen nicht als Fehler; Varianten wie „Opportunities (Chancen)“ oder „Betriebsergebnis / EBIT“ gelten in jeder Schreibweise), 🔗 **Zuordnen** (3–4 Zeilen, jeder Zeile die passende Kategorie bzw. Antwort geben), 🔢 **Rechnen** und 🎯 **Punkt anklicken**. Beim normalen Üben lassen sich die Arten unter „⚙️ Aufgabenarten“ an- und abwählen (gilt für alle Themen, gespeichert in `S.ax`); im Boss-Kampf und in der Prüfung kommen immer alle Arten. Ankreuzen kommt beim Mischen halb so oft wie die anderen Arten. Woher die Aufgaben kommen: Fragen der Fragenbank `QB` mit kurzer Antwort gibt es auch zum Eintippen und zum Zuordnen, Kategorie-Aufgaben (`cls`) auch zum Zuordnen, und pro Thema gibt es eine Begriffsliste (`…_BEGR` am Ende der Fach-Datei, `[Beschreibung, Begriff, weitere richtige Schreibweisen …]`, eingebunden mit `begriffe(…)`), aus der Eintipp-, Zuordnen- und Ankreuz-Aufgaben entstehen.

**BWL** (`bwl.js`, aus BWL-Zusammenfassung und BWL-Fragen): Grundlagen & ökonomisches Prinzip · Unternehmensziele & Zielbeziehungen (mit Marktanteil-Rechnung) · Stakeholder & Shareholder · Umweltanalyse (Five Forces, PESTEL, SWOT) · Gründung, Businessplan & Rechtsform · Organisation & Zentralisierung · Unternehmensführung & Führungsstile · Motivation & Herzberg · Unternehmenskultur & Kompetenzen · Vision, Mission & Strategie.

**Marketing** (`marketing.js`, aus der Marketing-Zusammenfassung): Marketing-Mix & 7 P · Multisensorisches Marketing · Werbekonzept (inkl. Puma-Beispiel) · Produktlebenszyklus · People & Process im Handel · Promotion/Kommunikationspolitik · Absatzmarkt & Akteure (Verkäufer-/Käufermarkt) · Betriebsarten & Transaktionen (C2C … A2A).

**Level-Belohnungen:** Jeder Aufstieg bringt je einen Joker (max. 5 pro Sorte): 💡 **Tipp** blendet bei Auswahlfragen die Hälfte der falschen Antworten aus oder trägt bei Rechenaufgaben einen Wert ein (dann halbe XP); ⏭️ **Überspringen** tauscht die Aufgabe gegen eine neue, ohne Leben oder Serie zu verlieren. Jedes Level braucht 20 XP mehr als das vorige (Level 2 = 100 XP, Level 3 = 220 XP, …); Ränge von Neuling (Level 1) über Profi (10), Meister (20) und Professor (55) bis Legende (Level 100, ~107.000 XP), ausgelegt auf alle 6 Semester, ab Level 5 und 10 je ein Extra-Leben im Boss-Kampf.

**Weitere XP:** gewonnener Boss-Kampf +50 XP (ohne Lebensverlust +100), jede fällige Karteikarte, die bei einer Wiederholung „Gewusst“ ist, +2 XP (neue Karten geben keine), einmaliger Sterne-Bonus pro Thema +25 / +50 / +100 XP für ⭐ / ⭐⭐ / ⭐⭐⭐.


**Fokus-Timer** ⏱️ (Knopf in der Kopfzeile): Dauer selbst einstellen (10–120 Minuten, schnell 25/45/60/90), wer durchzieht, bekommt Bonus-XP: 1 XP pro Minute, ab 25 Minuten 2, ab 45 Minuten 3, ab 60 Minuten 4 (25 Min = 50 XP, 45 Min = 135 XP, 60 Min = 240 XP). Kein Leerlauf-Farmen: Die Zeit läuft nur, solange gelernt wird (Antwort prüfen, Karteikarte bewerten, Video/Podcast läuft); nach 3 Minuten ohne Aktivität hält sie an. Wer den Tab länger als 30 Sekunden verlässt, verliert den Fokus und den Bonus. Neuladen der Seite beendet eine laufende Session. Geschaffte Sessions stehen in `S.fok`, die zuletzt gewählte Dauer in `S.fmin`, das zuletzt gewählte Aufgabenziel in `S.fziel`.

**Mehr als ein Timer:** Vor dem Start schreibst du dein Ziel für die Session auf und kannst ein Aufgabenziel wählen (10/20/30 richtige; geschafft = die Hälfte des Bonus obendrauf). Solange der Fokus läuft, zeigt eine **Fokus-Leiste** unten Restzeit, Ziel, richtige Antworten, Serie und Karteikarten; Level, XP und Menü oben sind abgedunkelt. Mit 💭 **Gedankenparkplatz** notierst du Ablenkungen und lernst weiter. Bei jedem Viertel der Zeit kommt ein **Zwischenziel**-Hinweis. Verlässt du den Tab, zählt der **Tab-Titel** die 30 Sekunden runter; wer rechtzeitig zurückkommt, sieht „Puh, knapp!“. Am Ende (auch bei verlorenem Fokus) gibt es eine **Auswertung** mit Trefferquote, bester Serie, verdienten XP, Ziel und den geparkten Gedanken. Während der Fokus läuft, gibt es **keine Ablenkungs-Animationen**: kein Level-up-Feuerwerk (nur ein kurzer Hinweis über der Leiste), kein Konfetti, keine fliegenden XP, Funken oder Serien-Banner; bei richtigen Antworten kommt nur der kurze Richtig-Ton.


## Lernvideos und Podcasts (Gemini Notebook / NotebookLM)

Anleitung, fertige Prompts und eine Quelldatei pro Thema liegen in [`notebooklm/`](notebooklm/ANLEITUNG.md). Fertige Dateien kommen nach `podcast/nlm/<id>.m4a` bzw. `video/<id>.mp4` und werden in `NLM` bzw. `VIDEO` in `medien.js` eingetragen. Dann erscheinen sie wie auf der Mathe-Seite am Thema und auf der Fachseite, und das erste vollständige Anschauen/Anhören gibt XP.

## Aufbau

- `index.html` – nur das Seitengerüst; lädt die Dateien unten.
- `engine.js` + `engine.css` – Spiellogik und Design plus gemeinsame Helfer für die Fach-Dateien (`ri`, `pick`, `shuffle`, `de`, `eur`, `tn`, `mc`, `mcq`, `cls`, `KA`, Fragenbank `QB`). **In beiden Lern-Repos (mathe-lernen und bwl-sportmanagement) identisch:** Änderungen immer in beiden machen. Der Testlauf auf GitHub warnt, wenn sie auseinanderlaufen.
- `site.js` – was nur diese Seite betrifft: Name, Speicher-Schlüssel, Startfach, Farbe je Fach, Studiengang.
- `bwl.js`, `marketing.js` – je ein Fach: Fragenbank (`QB`), Zuordnungs-Generatoren (`G`), Themenliste mit Spickzettel, Erklärung (`lern`) und Klausur-Karteikarten (`karten`), Eintrag `SUBJ.<fach>`.
- `medien.js` – alle Videos (`VIDEO`) und Podcast-Folgen (`NLM`); Dateien in `video/` und `podcast/nlm/`.
- `notebooklm/` – Anleitung, Prompts und Quellen für Gemini Notebook.
- `tools/` – `selftest.js` (`npm test`), `versionen.js`, `export-notebooklm.js`. Wird nicht von der Seite geladen.
- `katex/` – KaTeX 0.16.11 für Formeln (MIT-Lizenz).

**Nach jeder Änderung an einer `.js`- oder `.css`-Datei:** `node tools/versionen.js` ausführen. Das setzt hinter jede Datei in `index.html` eine Prüfsumme (`?v=…`), damit der Browser die neue Version lädt statt der alten aus dem Cache. Der Selbsttest schlägt fehl, wenn es vergessen wurde.

## Online stellen (GitHub Pages)

Settings → Pages → „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save. Nach ein bis zwei Minuten läuft die Seite unter `https://elreqanolo.github.io/bwl-sportmanagement/`.

## Selbsttest

```bash
npm ci
npx playwright install chromium
npm test
```

Läuft auf GitHub automatisch bei jedem Push (`.github/workflows/test.yml`).
