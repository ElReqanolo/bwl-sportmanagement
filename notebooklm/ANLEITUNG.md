# Lernvideos und Podcasts mit Gemini Notebook (früher NotebookLM)

Hier liegt alles, um für jedes Thema der Lernseite ein **Lernvideo** (Video Overview) und einen **Podcast** (Audio Overview) zu erstellen und auf der Seite einzubauen – genau wie auf der Mathe-Seite.

- `quellen/` – eine Quelldatei pro Thema (`b_grund.md`, `m_plz.md`, …) und eine pro Fach (`bwl_gesamt.md`, `marketing_gesamt.md`). Sie enthalten Erklärung, Spickzettel, Klausuraufgabe mit Musterlösung und alle Übungsfragen der Seite.
- `export.js` – erzeugt die Quellen neu, wenn sich Inhalte in `bwl.js` oder `marketing.js` ändern: `node notebooklm/export.js`

## 1. Notebook anlegen

1. [notebook.google.com](https://notebook.google.com) öffnen (Gemini Notebook, früher NotebookLM) → **Neues Notebook**.
2. Am besten **ein Notebook pro Fach**: „BWL Sportmanagement“ und „Marketing Sportmanagement“.
3. Als Quellen hochladen:
   - die Original-PDFs aus dem Studium (BWL-Zusammenfassung, BWL-Fragen bzw. Marketing-Zusammenfassung),
   - `quellen/bwl_gesamt.md` bzw. `quellen/marketing_gesamt.md`,
   - alle Themen-Dateien des Fachs (`quellen/b_*.md` bzw. `quellen/m_*.md`).
4. Für ein **Themen-Video oder -Podcast** links in der Quellenliste nur die passende Themen-Datei (und das PDF) anhaken, alle anderen abwählen. Für die **Fach-Folge** alles anhaken.

## 2. Podcast erstellen (Audio Overview)

Studio → **Audio Overview** → Anpassen (Stift-Symbol):
- **Format:** Deep Dive (zwei Stimmen, wie auf der Mathe-Seite)
- **Sprache:** Deutsch
- **Fokus/Prompt** (falls ein Textfeld angeboten wird) – diesen Text einfügen und `THEMA` ersetzen:

```
Erkläre das Thema „THEMA“ für eine Klausur im Studiengang Sportmanagement.
Halte dich eng an die Quellen. Erkläre jeden Begriff einfach und mit einem Beispiel
aus dem Sport (Verein, Fitnessstudio, Sportartikelhersteller, Event).
Gehe die mit ❗ markierten Punkte besonders gründlich durch, nenne typische
Klausurfehler und beantworte am Ende die Klausuraufgabe aus der Quelle Schritt für Schritt.
Etwa 10–15 Minuten.
```

Für die **Fach-Folge** stattdessen:

```
Wiederhole alle Themen des Fachs FACH für die Klausur im Studiengang Sportmanagement.
Gehe die Themen in der Reihenfolge der Quellen durch, betone die mit ❗ markierten
Klausurschwerpunkte und typische Fallen, und schließe mit einer kurzen Checkliste,
was man vor der Klausur sicher können muss.
```

**Generieren** → warten → **Herunterladen**.

## 3. Lernvideo erstellen (Video Overview)

Studio → **Video Overview** → Anpassen:
- **Format:** Explainer (strukturiert, ausführlich; „Short“ ergibt nur etwa 60 Sekunden)
- **Sprache:** Deutsch
- **Visueller Stil:** z. B. Whiteboard oder Classic (Geschmackssache)
- **Fokus/Prompt:**

```
Erstelle ein Lernvideo zum Thema „THEMA“ für die Klausur im Studiengang Sportmanagement.
Nutze nur die Quellen. Zeige Definitionen, Tabellen und Abgrenzungen übersichtlich auf
den Folien, erkläre jedes Modell mit einem Sportbeispiel und beende das Video mit der
Klausuraufgabe aus der Quelle und ihrer Musterlösung.
```

Die Erstellung kann über 30 Minuten dauern. Danach **Herunterladen**.

## 4. Dateien verkleinern

Die Dateien sind oft groß; GitHub erlaubt höchstens 100 MB pro Datei. Mit [ffmpeg](https://ffmpeg.org) (gleiche Einstellungen wie auf der Mathe-Seite):

```bash
# Podcast (aus ~16 MB werden ~5 MB)
ffmpeg -i quelle.m4a -vn -c:a aac -b:a 32k -ac 1 -ar 24000 -movflags +faststart podcast/nlm/b_grund.m4a
# Video (aus ~45 MB werden ~10 MB)
ffmpeg -i quelle.mp4 -c:v libx264 -preset slow -crf 30 -tune stillimage -c:a aac -b:a 64k -ac 1 -movflags +faststart video/b_grund.mp4
```

Ohne ffmpeg: Dateien einfach unverändert hochladen (solange unter 100 MB), oder mir in einem Chat schicken, dann verkleinere und baue ich sie ein.

## 5. Auf der Seite einbauen

1. Dateien mit dem Namen aus der Tabelle unten ablegen: Podcast nach `podcast/nlm/`, Video nach `video/` (auf GitHub: Ordner öffnen → **Add file → Upload files**).
2. **Podcast eintragen** in `podcast.js` im Block `NLM`:
   ```js
   const NLM={
     b_grund:[['b_grund','Ökonomisches Prinzip einfach erklärt']],
     bwl:[['bwl','BWL: Alles für die Klausur']],      // Fach-Folge, erscheint auf der Fachseite
   };
   ```
3. **Video eintragen** in `index.html` im Block `const VIDEO={…}`:
   ```js
   bwl:'BWL-Klausur-Crashkurs',          // Überblicksvideo auf der Fachseite
   b_grund:'Ökonomisches Prinzip',       // Themenvideo oben in der Erklärung
   ```
4. In `index.html` bei `<script src="podcast.js?v=1">` die Zahl um eins erhöhen (sonst zeigt der Browser die alte Version).
5. Der Selbsttest (`npm test`, läuft auch automatisch auf GitHub) meldet, falls eine eingetragene Datei fehlt.

Jedes Video und jeder Podcast gibt beim ersten vollständigen Anschauen/Anhören XP (2 XP pro Minute, Vorspulen zählt nicht).

## Alle Themen und Dateinamen

### BWL

| Thema | Quelle hochladen | Datei Podcast | Datei Video |
|---|---|---|---|
| **Ganzes Fach** | `quellen/bwl_gesamt.md` + die PDFs | `podcast/nlm/bwl.m4a` | `video/bwl.mp4` |
| Grundlagen & ökonomisches Prinzip | `quellen/b_grund.md` | `podcast/nlm/b_grund.m4a` | `video/b_grund.mp4` |
| Unternehmensziele & Zielbeziehungen | `quellen/b_ziele.md` | `podcast/nlm/b_ziele.m4a` | `video/b_ziele.mp4` |
| Stakeholder & Shareholder | `quellen/b_stake.md` | `podcast/nlm/b_stake.m4a` | `video/b_stake.mp4` |
| Umweltanalyse: Five Forces, PESTEL, SWOT | `quellen/b_umwelt.md` | `podcast/nlm/b_umwelt.m4a` | `video/b_umwelt.mp4` |
| Gründung, Businessplan & Rechtsform | `quellen/b_gruend.md` | `podcast/nlm/b_gruend.m4a` | `video/b_gruend.mp4` |
| Organisation & Zentralisierung | `quellen/b_org.md` | `podcast/nlm/b_org.m4a` | `video/b_org.mp4` |
| Unternehmensführung & Führungsstile | `quellen/b_fuehr.md` | `podcast/nlm/b_fuehr.m4a` | `video/b_fuehr.mp4` |
| Motivation & Herzberg | `quellen/b_motiv.md` | `podcast/nlm/b_motiv.m4a` | `video/b_motiv.mp4` |
| Unternehmenskultur & Kompetenzen | `quellen/b_kultur.md` | `podcast/nlm/b_kultur.m4a` | `video/b_kultur.mp4` |
| Vision, Mission & Strategie | `quellen/b_strat.md` | `podcast/nlm/b_strat.m4a` | `video/b_strat.mp4` |

### Marketing

| Thema | Quelle hochladen | Datei Podcast | Datei Video |
|---|---|---|---|
| **Ganzes Fach** | `quellen/marketing_gesamt.md` + die PDFs | `podcast/nlm/marketing.m4a` | `video/marketing.mp4` |
| Marketing-Mix & 7 P | `quellen/m_mix.md` | `podcast/nlm/m_mix.m4a` | `video/m_mix.mp4` |
| Multisensorisches Marketing | `quellen/m_sinne.md` | `podcast/nlm/m_sinne.m4a` | `video/m_sinne.mp4` |
| Werbekonzept | `quellen/m_werbung.md` | `podcast/nlm/m_werbung.m4a` | `video/m_werbung.mp4` |
| Produktlebenszyklus | `quellen/m_plz.md` | `podcast/nlm/m_plz.m4a` | `video/m_plz.mp4` |
| People & Process im Handel | `quellen/m_people.md` | `podcast/nlm/m_people.m4a` | `video/m_people.mp4` |
| Promotion: Kommunikationspolitik | `quellen/m_promo.md` | `podcast/nlm/m_promo.m4a` | `video/m_promo.mp4` |
| Absatzmarkt & Akteure | `quellen/m_markt.md` | `podcast/nlm/m_markt.m4a` | `video/m_markt.mp4` |
| Betriebsarten & Transaktionen | `quellen/m_betrieb.md` | `podcast/nlm/m_betrieb.m4a` | `video/m_betrieb.mp4` |
