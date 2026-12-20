// ===== Einstellungen dieser Seite (alles andere steckt in engine.js, die in beiden Lern-Repos gleich ist) =====
const SITE={
  name:'Sportmanagement',                               // steht über der Fachauswahl
  key:'bwlsm',                                          // Name des Speicherstands im Browser – nie ändern, sonst ist der Fortschritt weg
  start:'bwl',                                          // Fach, wenn noch keins gewählt ist
  hue:{bwl:32,marketing:330},                           // Farbton je Fach (0–360), neues Fach: deutlich anderen Wert wählen
  studium:'Sportmanagement',                            // erscheint in den NotebookLM-Quellen (tools/export-notebooklm.js)
  boss:{},                                              // Rekord im Boss-Kampf steht unter boss_<fach>
};
