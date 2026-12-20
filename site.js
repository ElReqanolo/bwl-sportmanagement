// ===== Einstellungen dieser Seite. Alles andere ist in beiden Lern-Repos gleich (Original in facility-management). =====
const SITE={
  title:'Lern-Quest · BWL & Marketing',                 // Titel im Browser-Tab
  name:'Sportmanagement',                               // steht über der Fachauswahl
  key:'bwlsm',                                          // Name des Speicherstands im Browser – nie ändern, sonst ist der Fortschritt weg
  medien:'https://elreqanolo.github.io/semester-{n}-dlm/',   // Videos & Podcasts: eigenes Repo je Semester (semester-<N>-dlm), {n} = Semester
  start:'bwl',                                          // Fach, wenn noch keins gewählt ist
  hue:{bwl:32,marketing:330},                           // Farbton je Fach (0–360), neues Fach: deutlich anderen Wert wählen
  studium:'Sportmanagement',                            // erscheint in den NotebookLM-Quellen (tools/export-notebooklm.js)
  boss:{},                                              // Rekord im Boss-Kampf steht unter boss_<fach>
};
