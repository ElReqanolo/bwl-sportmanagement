# So machst du daraus Podcasts und Videos in Gemini Notebook (früher NotebookLM)

1. notebook.google.com öffnen und pro Fach ein eigenes Notebook anlegen (z. B. „BWL Sportmanagement“ und „Marketing Sportmanagement“).
2. Als Quelle hochladen: entweder die eine Datei `<Fach>_alle_Themen.md` oder die einzelnen Themen-Dateien aus dem Fach-Ordner.
3. Rechts im Studio auf „Audio Overview“ (Podcast) oder „Video Overview“ (Lernvideo) tippen. Über „Anpassen“ Sprache Deutsch wählen und einen Fokus angeben, z. B.:
   „Konzentriere dich nur auf das Thema Produktlebenszyklus. Erkläre die Phasen mit Beispielen aus dem Sport, beantworte die Klausuraufgabe aus der Quelle Schritt für Schritt und nenne die typischen Fehler.“
4. Für eine Folge pro Thema: im Quellenbereich nur die eine Themen-Datei anhaken und dann die Audio- oder Video-Zusammenfassung erzeugen.
5. Fertige Dateien kommen nach `podcast/nlm/` bzw. `video/` und werden in `podcast.js` (NLM) bzw. `index.html` (VIDEO) eingetragen – Details in `notebooklm/ANLEITUNG.md` im Repo.
