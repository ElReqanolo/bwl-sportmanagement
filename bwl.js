// ===== BWL: Zusammenfassung Kapitel 1–6 + Klausurhinweise (Sportmanagement) =====
// nutzt ri, pick, shuffle, de, eur, tn, mc, mcq, QB, G, SUBJ aus index.html
// ❗ = laut Skript „!lernen“ bzw. mit Klausurhinweis

// Zuordnungsaufgabe: {Kategorie:[Beispiele]} → Beispiel ziehen, Kategorie wählen (auch in marketing.js genutzt)
function cls(map,q,sol){const ks=Object.keys(map),k=pick(ks),it=pick(map[k]);return mc(q(it),k,ks.filter(x=>x!==k),sol?sol(k,it):`Richtig: <b>${k}</b>`)}
// Klausuraufgabe mit Musterlösung zum Aufklappen (in den Erklärungen)
const KA=(aufgabe,loesung)=>`<div class="card" style="margin:1rem 0;border-left:4px solid var(--gold)"><b>📝 So kommt es in der Klausur:</b> ${aufgabe}<details style="margin-top:.5rem"><summary><b>Musterlösung anzeigen</b></summary>${loesung}</details></div>`;

Object.assign(QB,{
b_grund:[
 ['Was versteht man unter <b>Betriebswirtschaftslehre</b>?','Die Lehre von der Planung, Steuerung und Kontrolle wirtschaftlicher Entscheidungen innerhalb von Unternehmen',['Die Lehre von der gesamten Volkswirtschaft eines Landes','Die Lehre von Buchführung und Steuern','Die Lehre vom Verhalten der Konsumenten am Markt'],'Ausgangspunkt ist die Knappheit der Ressourcen.'],
 ['Warum ist <b>Knappheit</b> die Grundlage wirtschaftlichen Handelns?','Weil Ressourcen begrenzt sind, die Bedürfnisse aber nahezu unbegrenzt – also muss man entscheiden, wie man sie möglichst sinnvoll einsetzt',['Weil Unternehmen gesetzlich zum Sparen verpflichtet sind','Weil nur knappe Güter einen Gewinn abwerfen','Weil der Staat die Menge aller Güter festlegt'],''],
 ['Was besagt das <b>Minimalprinzip</b>?','Ein bestimmtes Ziel soll mit möglichst geringem Mitteleinsatz erreicht werden',['Mit gegebenen Mitteln soll ein möglichst großer Erfolg erzielt werden','Möglichst wenig Ziele gleichzeitig verfolgen','Mit minimalem Risiko maximalen Gewinn erzielen'],'Ziel fest → Mittel minimieren.'],
 ['Was besagt das <b>Maximalprinzip</b>?','Mit gegebenen Mitteln soll ein möglichst großer Erfolg erzielt werden',['Ein bestimmtes Ziel soll mit möglichst geringem Mitteleinsatz erreicht werden','Den Gewinn um jeden Preis maximieren','Möglichst viele Mitarbeiter einstellen'],'Mittel fest → Ergebnis maximieren.'],
 ['Worin unterscheiden sich <b>BWL und VWL</b>?','BWL betrachtet das einzelne Unternehmen, VWL die gesamte Volkswirtschaft und ihre Zusammenhänge (Märkte, Konjunktur, Staat)',['BWL betrachtet nur Großunternehmen, VWL nur kleine Betriebe','BWL ist Theorie, VWL ist Praxis','Es gibt keinen Unterschied, beide Begriffe meinen dasselbe'],'Mikro-Sicht (Unternehmen) vs. Makro-Sicht (Gesamtwirtschaft).'],
 ['Warum müssen Unternehmen Entscheidungen <b>unter Unsicherheit</b> treffen?','Weil zukünftige Entwicklungen (Nachfrage, Wettbewerb, Preise, Politik) nicht sicher vorhersehbar sind',['Weil Manager zu wenig ausgebildet sind','Weil Gesetze Entscheidungen verbieten','Weil Unternehmen keine Daten sammeln dürfen'],'Man entscheidet heute über Folgen, die erst morgen eintreten.'],
 ['Was gehört zu den <b>zentralen Aufgaben</b> eines Unternehmens?','Erstellung und Vermarktung von Gütern und Dienstleistungen, Wertschöpfung und langfristige Sicherung der Existenz',['Ausschließlich die Gewinnausschüttung an Eigentümer','Nur die Zahlung von Steuern','Ausschließlich die Verwaltung von Personal'],''],
 ['Eine Sportartikelfirma will <b>10.000 Trikots</b> herstellen und sucht die kostengünstigste Produktionsweise. Welches Prinzip?','Minimalprinzip',['Maximalprinzip','Optimumprinzip','Stakeholder-Prinzip'],'Das Ziel (10.000 Stück) ist fest, der Mitteleinsatz (Kosten) wird minimiert.'],
 ['Ein Verein hat <b>100.000 € Marketingbudget</b> und will damit möglichst viele neue Mitglieder gewinnen. Welches Prinzip?','Maximalprinzip',['Minimalprinzip','Kostenprinzip','Shareholder-Prinzip'],'Die Mittel (Budget) sind fest, der Erfolg wird maximiert.'],
],
b_ziele:[
 ['Was ist eine <b>Zielharmonie</b>?','Zwei Ziele unterstützen sich gegenseitig',['Zwei Ziele stehen in Konkurrenz','Zwei Ziele beeinflussen sich gar nicht','Ein Ziel ersetzt ein anderes vollständig'],'Beispiel: bessere Produktqualität → höhere Kundenzufriedenheit.'],
 ['Was ist ein <b>Zielkonflikt</b>?','Zwei Ziele stehen miteinander in Konkurrenz – mehr vom einen bedeutet weniger vom anderen',['Zwei Ziele unterstützen sich gegenseitig','Zwei Ziele beeinflussen sich kaum','Ein Streit zwischen zwei Abteilungen'],'Beispiel: Löhne erhöhen, Preise senken und gleichzeitig die Gewinnmarge erhöhen.'],
 ['Was ist <b>Zielneutralität</b>?','Zwei Ziele beeinflussen sich kaum oder gar nicht',['Zwei Ziele unterstützen sich gegenseitig','Zwei Ziele stehen in Konkurrenz','Das Unternehmen verfolgt keine Ziele'],''],
 ['Was unterscheidet <b>quantitative</b> von <b>qualitativen</b> Zielen?','Quantitative Ziele sind in Zahlen messbar (z. B. Umsatz +10 %), qualitative beschreiben schwer messbare Zustände (z. B. Image verbessern)',['Quantitative Ziele sind kurzfristig, qualitative langfristig','Quantitative Ziele betreffen Mitarbeiter, qualitative Kunden','Qualitative Ziele sind immer wichtiger als quantitative'],'Unternehmensziele sollten möglichst klar formuliert und messbar sein.'],
 ['Was ist ein <b>Marktanteil</b>?','Der Anteil des eigenen Umsatzes (oder Absatzes) am gesamten Marktvolumen, in Prozent',['Der Anteil der Eigentümer am Gewinn','Die Zahl der Konkurrenten auf einem Markt','Der Anteil des Gewinns am Umsatz'],'Marktanteil = eigener Umsatz ÷ Marktvolumen · 100.'],
 ['Was bedeutet <b>Triple Bottom Line</b>?','Unternehmen messen ihren Erfolg nicht nur ökonomisch, sondern auch ökologisch und sozial (Profit, Planet, People)',['Drei Gewinnzeilen in der Bilanz','Drei Hierarchieebenen im Unternehmen','Drei Preisstufen für ein Produkt'],'Die drei Säulen der Nachhaltigkeit.'],
 ['Welches ist ein <b>typisches Unternehmensziel</b>?','Marktanteile erhöhen',['Steuern hinterziehen','Möglichst viele Hierarchieebenen schaffen','Kunden möglichst lange warten lassen'],'Weitere: Gewinn, Umsatz, Kosten senken, Kunden- und Mitarbeiterzufriedenheit, Innovation, Nachhaltigkeit.'],
 ['Welches Zielpaar steht typischerweise im <b>Konflikt</b>?','Löhne erhöhen und Kosten senken',['Produktqualität verbessern und Kundenzufriedenheit erhöhen','Mitarbeiterzufriedenheit steigern und Fluktuation senken','Bekanntheit steigern und Neukunden gewinnen'],'Höhere Löhne erhöhen die Kosten.'],
 ['Welches Zielpaar steht typischerweise in <b>Harmonie</b>?','Produktqualität verbessern und Kundenzufriedenheit erhöhen',['Preise senken und Gewinnmarge erhöhen','Löhne erhöhen und Personalkosten senken','Investitionen erhöhen und Liquidität kurzfristig steigern'],''],
],
b_stake:[
 ['Was sind <b>Stakeholder</b>?','Personen oder Gruppen, die von den Aktivitäten eines Unternehmens betroffen sind oder Einfluss auf das Unternehmen ausüben können',['Ausschließlich die Eigentümer eines Unternehmens','Nur die Mitarbeiter eines Unternehmens','Nur die Kunden eines Unternehmens'],'Auch: Anspruchsgruppen.'],
 ['Was sind <b>Shareholder</b>?','Die Eigentümer bzw. Anteilseigner eines Unternehmens',['Alle Personen, die vom Unternehmen betroffen sind','Die Lieferanten eines Unternehmens','Die Mitarbeiter mit Führungsverantwortung'],'Shareholder sind selbst auch Stakeholder – aber nicht umgekehrt.'],
 ['Was steht bei der <b>Shareholder-Perspektive</b> im Mittelpunkt?','Die Interessen der Eigentümer, z. B. die langfristige Steigerung des Unternehmenswerts',['Die Interessen aller Anspruchsgruppen gleichermaßen','Ausschließlich die Interessen des Staates','Die Interessen der Wettbewerber'],''],
 ['Was steht bei der <b>Stakeholder-Perspektive</b> im Mittelpunkt?','Langfristig erfolgreich sein und dabei die Interessen der wichtigsten Anspruchsgruppen berücksichtigen',['Nur der Aktienkurs','Nur der kurzfristige Gewinn','Nur die Interessen der Geschäftsführung'],''],
 ['Ein Unternehmen entlässt Mitarbeiter, um Kosten zu sparen. Wie bewerten das die Perspektiven typischerweise?','Shareholder-Sicht eher positiv (Kosten sinken, Gewinn steigt), Stakeholder-Sicht eher kritisch (Arbeitslosigkeit, Folgen für Mitarbeiter und Region)',['Beide Perspektiven bewerten das immer positiv','Beide Perspektiven bewerten das immer negativ','Shareholder-Sicht negativ, Stakeholder-Sicht positiv'],'Genau dieses Beispiel stammt aus den Klausurhinweisen.'],
 ['Bei welcher Rechtsform sind Shareholder und Stakeholder (Mitglieder) oft <b>dieselben Personen</b>?','Genossenschaft',['Aktiengesellschaft','Einzelunternehmen mit Fremdkapital','Kommanditgesellschaft'],'Die Mitglieder sind Eigentümer und zugleich Kunden/Nutzer.'],
 ['Welche Gruppe ist ein <b>Stakeholder, aber kein Shareholder</b>?','Lieferanten',['Aktionäre','Gesellschafter einer GmbH','Kommanditisten'],'Auch: Kunden, Mitarbeiter, Staat, Banken, Anwohner, Medien.'],
 ['Was unterscheidet Shareholder und Stakeholder?','Shareholder besitzen Anteile am Unternehmen; Stakeholder ist jeder, der betroffen ist oder Einfluss hat – also der weitere Begriff',['Stakeholder besitzen mehr Anteile als Shareholder','Shareholder sind nur Mitarbeiter, Stakeholder nur Kunden','Shareholder sind immer Banken'],''],
],
b_umwelt:[
 ['Unternehmen sind <b>offene Systeme</b>. Was bedeutet das?','Sie stehen in ständigem Austausch mit ihrer Umwelt und müssen interne und externe Entwicklungen berücksichtigen',['Sie stehen jedem Käufer offen','Ihre Bilanz ist öffentlich','Sie haben keine festen Öffnungszeiten'],''],
 ['Was bedeutet <b>PESTEL</b>?','Political, Economic, Social, Technological, Ecological (Environmental), Legal',['Price, Equity, Sales, Turnover, Earnings, Liquidity','Product, Engagement, Service, Team, Expertise, Leadership','People, Environment, Strategy, Tactics, Execution, Learning'],'Analyse des weiteren (Makro-)Umfelds.'],
 ['Was analysiert <b>Porters Five Forces</b>?','Die Wettbewerbsstruktur einer Branche',['Das weitere Umfeld (Politik, Wirtschaft, Gesellschaft …)','Die Stärken und Schwächen eines Unternehmens','Den Lebenszyklus eines Produkts'],'PESTEL betrachtet dagegen das weitere Umfeld.'],
 ['Was ist <b>keine</b> der fünf Wettbewerbskräfte nach Porter?','Inflationsrate',['Bedrohung durch neue Anbieter','Verhandlungsmacht der Lieferanten','Bedrohung durch Ersatzprodukte'],'Die fünf: neue Anbieter, Lieferantenmacht, Abnehmermacht, Ersatzprodukte, Rivalität unter bestehenden Wettbewerbern.'],
 ['Welche Teile der <b>SWOT-Analyse</b> sind intern?','Strengths und Weaknesses (Stärken und Schwächen)',['Opportunities und Threats','Strengths und Opportunities','Weaknesses und Threats'],'Opportunities und Threats (Chancen und Risiken) kommen aus der Umwelt – extern.'],
 ['Wozu dient die <b>SWOT-Analyse</b>?','Interne Stärken/Schwächen den externen Chancen/Risiken gegenüberstellen und daraus Strategien ableiten',['Den Gewinn eines Quartals berechnen','Die Rechtsform festlegen','Mitarbeiter bewerten'],''],
 ['Was ist der zentrale Merksatz zur Umweltanalyse?','Wer Veränderungen der Umwelt frühzeitig erkennt, kann seine Strategie entsprechend anpassen',['Unternehmen sollten ihre Umwelt ignorieren','Die Umwelt ist für die BWL unwichtig','Nur der Staat muss Umweltveränderungen beachten'],''],
],
b_gruend:[
 ['Was unterscheidet eine <b>Geschäftsidee</b> von einem <b>Geschäftsmodell</b>?','Die Idee ist nur der Einfall; das Geschäftsmodell beschreibt, wie damit Kundennutzen erzeugt und Geld verdient wird',['Es gibt keinen Unterschied','Das Geschäftsmodell ist der Firmenname','Die Geschäftsidee ist rechtlich verbindlich, das Modell nicht'],'„Eine Geschäftsidee ist noch kein Geschäftsmodell.“'],
 ['Welche <b>Funktionen</b> erfüllt ein Businessplan?','Er strukturiert das Gründungsvorhaben und macht Markt, Strategie, Organisation und Finanzierung transparent (auch für Kapitalgeber)',['Er ersetzt die Eintragung ins Handelsregister','Er ist die Steuererklärung des ersten Jahres','Er legt die Gehälter aller Mitarbeiter gesetzlich fest'],'Er zwingt Gründer, alles systematisch zu durchdenken.'],
 ['Welche <b>Bedeutung</b> hat die Wahl der Rechtsform?','Sie beeinflusst Haftung, Finanzierung, Eigentumsstruktur und Entscheidungswege',['Sie bestimmt nur den Firmennamen','Sie ist nur für die Werbung wichtig','Sie hat keine Auswirkungen'],'Sie sollte zu Größe, Strategie und Risikosituation passen.'],
 ['Was bedeutet <b>Haftungsbeschränkung</b>?','Die Eigentümer haften nur mit ihrer Einlage bzw. dem Gesellschaftsvermögen, nicht mit ihrem Privatvermögen',['Das Unternehmen haftet für gar nichts','Die Eigentümer haften unbeschränkt mit dem Privatvermögen','Nur die Mitarbeiter haften'],'Beispiele: GmbH, UG, AG. Bei Einzelunternehmen und OHG haftet man unbeschränkt.'],
 ['Welche Frage steht bei der Wahl der Rechtsform <b>nicht</b> im Mittelpunkt?','Welche Farbe hat das Logo?',['Wer haftet?','Wie wird es finanziert?','Wer entscheidet?'],'Weitere: Wer besitzt das Unternehmen? Wie soll es wachsen?'],
 ['Welcher Punkt ist ein typischer Bestandteil eines <b>Businessplans</b>?','Markt und Wettbewerb',['Lebenslauf aller Kunden','Urlaubsplanung der Mitarbeiter','Speiseplan der Kantine'],'10 Bestandteile: Idee, Team, Produkte, Markt & Wettbewerb, Marketing & Vertrieb, Organisation, Rechtsform, Finanzierung, Umsatz- & Kostenplanung, Chancen & Risiken.'],
 ['Womit beginnt eine erfolgreiche Unternehmensgründung?','Mit der Entwicklung und Prüfung einer tragfähigen Geschäftsidee',['Mit der Eintragung einer Gesellschaft','Mit der Anmietung eines Büros','Mit dem Druck von Visitenkarten'],''],
 ['Welche Frage muss sich ein <b>Gründer</b> stellen?','Welches Kundenproblem wird gelöst?',['Wie hoch ist der Leitzins in Japan?','Welche Rechtsform hat die Konkurrenz?','Wie viele Mitarbeiter hat der größte Wettbewerber?'],'Weitere: Wer sind die Kunden? Welche Leistung? Warum gerade wir? Wie Umsatz? Welche Kosten? Welche Wettbewerber? Welche Ressourcen?'],
],
b_org:[
 ['Warum benötigen Unternehmen eine <b>Organisation</b>?','Sie schafft Struktur und Koordination, damit Menschen, Informationen und Ressourcen effizient zusammenwirken',['Um möglichst viele Regeln zu schaffen','Weil das Gesetz eine bestimmte Anzahl an Abteilungen vorschreibt','Damit niemand Verantwortung trägt'],'„Organisation bedeutet nicht, möglichst viele Regeln zu schaffen.“'],
 ['Was ist der Unterschied zwischen <b>Aufbau- und Ablauforganisation</b>?','Aufbauorganisation = Struktur (Stellen, Abteilungen, Hierarchien), Ablauforganisation = Prozesse und ihre zeitliche/sachliche Abfolge',['Aufbau = Bau des Gebäudes, Ablauf = Abriss','Aufbau = Gründung, Ablauf = Insolvenz','Es gibt keinen Unterschied'],''],
 ['Was beschreibt die <b>Aufbauorganisation</b> insbesondere?','Stellen, Abteilungen, Hierarchien, Verantwortlichkeiten, Weisungsbeziehungen',['Die zeitliche Reihenfolge der Arbeitsschritte','Die Marketingstrategie','Die Finanzierungsquellen'],''],
 ['Was versteht man unter <b>Zentralisierung</b>?','Entscheidungen werden überwiegend auf höheren Hierarchieebenen getroffen',['Entscheidungen werden auf niedrigere Ebenen verlagert','Alle Mitarbeiter sitzen in einem Gebäude','Das Unternehmen zieht in die Innenstadt'],'Beispiel: Die Zentrale entscheidet über nahezu alle wesentlichen Investitionen.'],
 ['Was versteht man unter <b>Dezentralisierung</b>?','Entscheidungen werden stärker auf niedrigere Ebenen verlagert',['Entscheidungen fallen nur noch in der Zentrale','Das Unternehmen wird aufgelöst','Alle Filialen werden geschlossen'],'Beispiel: Ein Filialleiter darf selbst über bestimmte Investitionen oder Personalmaßnahmen entscheiden.'],
 ['Welche Organisationsform gehört zu den <b>klassischen</b> Formen?','Stab-Linien-Organisation',['Agile Teams','Virtuelle Teams','Selbstorganisierte Arbeitsformen'],'Klassisch: Ein-/Mehrlinien-, Stab-Linien-, funktionale, divisionale, Matrixorganisation.'],
 ['Wohin geht der grundlegende <b>Trend</b> in der Organisation?','Von rein hierarchischer Organisation hin zu mehr Kundenorientierung, Vernetzung, Eigenverantwortung und Flexibilität',['Zu immer mehr Hierarchieebenen','Zu weniger Kundenkontakt','Zu strengeren Weisungen von oben'],''],
 ['Eine Fitnessstudio-Kette will, dass ihre Studioleiter schnell auf lokale Kundenwünsche reagieren. Was passt?','Dezentralisierung',['Zentralisierung','Einlinienorganisation ohne Entscheidungsrechte','Mehr Kontrolle durch die Zentrale'],'Dezentral: schnellere Entscheidungen, Kundennähe, Eigenverantwortung.'],
 ['Ein Sportverband will, dass alle Landesverbände <b>einheitliche</b> Regeln anwenden und zentral kontrolliert werden. Was passt?','Zentralisierung',['Dezentralisierung','Laissez-faire','Virtuelle Teams'],'Zentral: einheitliche Entscheidungen, bessere zentrale Kontrolle.'],
],
b_fuehr:[
 ['Was umfasst <b>Unternehmensführung</b>?','Alle Aktivitäten, mit denen ein Unternehmen bzw. seine Führungskräfte darauf ausgerichtet werden, die Unternehmensziele zu erreichen',['Nur das Unterschreiben von Verträgen','Nur die Personalauswahl','Ausschließlich die Buchhaltung'],'Dazu gehören Planung, Entscheidung, Organisation, Führung, Kontrolle.'],
 ['Welche Aufgabe gehört <b>nicht</b> zu den klassischen Managementaufgaben?','Produktion am Fließband',['Planung','Kontrolle','Organisation'],'Die fünf: Planung, Entscheidung, Organisation, Führung, Kontrolle.'],
 ['Was ist der Unterschied zwischen <b>strategischem und operativem</b> Management?','Strategisch: langfristige Fragen und Ausrichtung; operativ: Tagesgeschäft und kurzfristige Umsetzung',['Strategisch: Tagesgeschäft; operativ: langfristige Fragen','Strategisch ist nur für Großunternehmen, operativ nur für kleine','Es gibt keinen Unterschied'],''],
 ['Was kennzeichnet den <b>autoritären</b> Führungsstil?','Die Führungskraft trifft Entscheidungen weitgehend selbst, Mitarbeiter erhalten klare Anweisungen',['Mitarbeiter werden stark in Entscheidungen einbezogen','Die Führungskraft greift kaum ein','Das Team entscheidet per Abstimmung'],''],
 ['Was ist ein <b>Vorteil</b> des autoritären Führungsstils?','Schnelle Entscheidungen und klare Verantwortlichkeit – in Krisen möglicherweise effektiv',['Hohe Beteiligung der Mitarbeiter','Starke Nutzung des Mitarbeiterwissens','Steigende Eigenverantwortung'],''],
 ['Was ist ein <b>Nachteil</b> des autoritären Führungsstils?','Gefahr sinkender Motivation und Abhängigkeit von der Führungskraft',['Entscheidungen dauern zu lange','Konflikte müssen moderiert werden','Fehlende Orientierung'],'Außerdem: geringe Beteiligung, geringere Eigenverantwortung.'],
 ['Was ist ein <b>Nachteil</b> des kooperativen Führungsstils?','Entscheidungen können länger dauern',['Gefahr sinkender Motivation','Abhängigkeit von der Führungskraft','Fehlende Beteiligung'],'Außerdem: nicht jede Entscheidung eignet sich für Beteiligung, Konflikte müssen moderiert werden.'],
 ['Wann kann <b>Laissez-faire</b> funktionieren?','Bei hochqualifizierten und selbstständigen Teams',['Bei neuen, unerfahrenen Mitarbeitern','In akuten Krisensituationen','Wenn Verantwortlichkeiten unklar sind'],'Risiken: fehlende Orientierung, unklare Verantwortlichkeiten, mangelnde Koordination.'],
 ['Welcher Führungsstil ist <b>grundsätzlich der beste</b>?','Keiner – entscheidend ist die Situation',['Immer der autoritäre','Immer der kooperative','Immer Laissez-faire'],'„Kein Führungsstil ist für jede Situation optimal.“'],
],
b_motiv:[
 ['Was ist <b>intrinsische Motivation</b>?','Eine Person arbeitet, weil sie die Tätigkeit selbst als interessant, sinnvoll oder befriedigend empfindet',['Verhalten wird durch äußere Anreize wie Gehalt gesteuert','Motivation durch Angst vor Strafe','Motivation nur durch Beförderung'],'Beispiel: Eine Softwareentwicklerin programmiert gern, weil sie Freude am Problemlösen hat.'],
 ['Was ist <b>extrinsische Motivation</b>?','Das Verhalten wird durch äußere Anreize beeinflusst (Gehalt, Bonus, Beförderung, Status, Prämien)',['Freude an der Tätigkeit selbst','Interesse an der Aufgabe','Neugier'],'In der Praxis wirken meist beide Formen zusammen.'],
 ['Welche zwei Faktoren unterscheidet <b>Herzberg</b>?','Hygienefaktoren und Motivatoren',['Intrinsische und extrinsische Faktoren','Harte und weiche Faktoren','Interne und externe Faktoren'],'Zwei-Faktoren-Theorie.'],
 ['Was passiert nach Herzberg, wenn <b>Hygienefaktoren fehlen</b>?','Es kann Unzufriedenheit entstehen',['Es entsteht besonders große Zufriedenheit','Nichts – sie sind unwichtig','Die Mitarbeiter werden automatisch intrinsisch motiviert'],'Hygienefaktoren müssen zuerst erfüllt sein, erst dann wirken Motivatoren.'],
 ['Was bewirken <b>Motivatoren</b> nach Herzberg?','Sie können echte Zufriedenheit und Motivation fördern',['Sie verhindern nur Unzufriedenheit','Sie senken die Lohnkosten','Sie haben keine Wirkung'],'Beispiele: Leistung, Anerkennung, Verantwortung, interessante Aufgaben, Entwicklung.'],
 ['Eine <b>Gehaltserhöhung</b> – was bewirkt sie nach Herzberg typischerweise?','Sie kann Unzufriedenheit reduzieren, garantiert aber keine langfristige Begeisterung',['Sie garantiert dauerhafte Begeisterung','Sie erhöht immer die intrinsische Motivation','Sie hat nach Herzberg keinerlei Wirkung'],'Gehalt ist ein Hygienefaktor.'],
 ['In welcher <b>Reihenfolge</b> wirken die Faktoren nach Herzberg (laut Skript)?','Erst müssen die Hygienefaktoren erfüllt sein, dann wirken die Motivatoren',['Erst Motivatoren, dann Hygienefaktoren','Beide wirken völlig unabhängig voneinander in beliebiger Reihenfolge','Nur Motivatoren zählen'],''],
],
b_kultur:[
 ['Was beschreibt <b>Unternehmenskultur</b>?','Die gemeinsamen Werte, Normen, Überzeugungen und Verhaltensweisen, die in einem Unternehmen vorherrschen',['Die Kunstsammlung eines Unternehmens','Das Betriebssportangebot','Die Rechtsform eines Unternehmens'],'Also: wie man miteinander arbeitet, entscheidet und mit Kunden, Fehlern und Veränderungen umgeht.'],
 ['Was ist ein Beispiel für einen <b>kulturellen Wert</b>?','Vertrauen',['Umsatzsteuer','Bilanzsumme','Handelsregister'],'Weitere: Innovation, Qualität, Kundenorientierung, Leistungsorientierung, Nachhaltigkeit.'],
 ['Was ist <b>Fachkompetenz</b>?','Kenntnisse des jeweiligen Fachgebiets',['Fähigkeit, mit anderen erfolgreich zusammenzuarbeiten','Fähigkeit zur Selbstreflexion','Fähigkeit, Probleme systematisch zu analysieren'],''],
 ['Was ist <b>Methodenkompetenz</b>?','Fähigkeit, Probleme systematisch zu analysieren und Lösungen zu entwickeln',['Kenntnisse des Fachgebiets','Fähigkeit zur Selbststeuerung','Fähigkeit, Konflikte im Team zu lösen'],''],
 ['Was ist <b>Sozialkompetenz</b>?','Fähigkeit, mit anderen Menschen erfolgreich zusammenzuarbeiten',['Kenntnisse des Fachgebiets','Fähigkeit, Probleme systematisch zu analysieren','Fähigkeit zur persönlichen Weiterentwicklung'],''],
 ['Was ist <b>Selbstkompetenz</b>?','Fähigkeit zur Selbstreflexion, Selbststeuerung und persönlichen Weiterentwicklung',['Fähigkeit, mit anderen zusammenzuarbeiten','Kenntnisse des Fachgebiets','Beherrschung von Präsentationstechniken'],''],
 ['Welche Kompetenz gewinnt für Führungskräfte <b>zusätzlich</b> an Bedeutung?','Digitale Kompetenz',['Handschriftliche Kompetenz','Kompetenz im Faxen','Bilanzfälschungskompetenz'],'Neben Fach-, Methoden-, Sozial- und Selbstkompetenz.'],
 ['Welche <b>vier Kompetenzen</b> braucht eine moderne Führungskraft?','Fach-, Methoden-, Sozial- und Selbstkompetenz',['Lese-, Schreib-, Rechen- und Sportkompetenz','Finanz-, Steuer-, Rechts- und Marketingkompetenz','Planungs-, Entscheidungs-, Organisations- und Kontrollkompetenz'],'Plus zunehmend digitale Kompetenz.'],
],
b_strat:[
 ['Was beschreibt die <b>Vision</b>?','Ein gewünschtes Zukunftsbild – „Wo wollen wir langfristig hin?“',['Den aktuellen Zweck – „Warum existieren wir?“','Die Grundprinzipien des Verhaltens','Den Jahresabschluss'],'Soll Orientierung geben und langfristig motivieren.'],
 ['Was beschreibt die <b>Mission</b>?','Den aktuellen Zweck – „Warum existiert unser Unternehmen und welchen Nutzen schaffen wir?“',['Ein gewünschtes Zukunftsbild','Die Organisationsstruktur','Die Werbebotschaft einer Kampagne'],''],
 ['Was sind <b>Unternehmenswerte</b>?','Grundprinzipien, an denen sich das Verhalten des Unternehmens orientieren soll',['Der Börsenwert des Unternehmens','Die Summe aller Vermögensgegenstände','Die Preise der Produkte'],'Beispiele: Qualität, Kundenorientierung, Nachhaltigkeit, Innovation, Vertrauen, Verantwortung, Fairness.'],
 ['„Wir wollen Europas führender Anbieter nachhaltiger Mobilitätslösungen werden.“ Was ist das?','Vision',['Mission','Unternehmenswert','Werbebotschaft'],'Zukunftsbild: Wo wollen wir hin?'],
 ['„Wir ermöglichen Menschen eine flexible, sichere und klimafreundliche Mobilität.“ Was ist das?','Mission',['Vision','Unternehmenswert','Zielkonflikt'],'Zweck und Nutzen heute.'],
 ['Was bilden Vision, Mission und Werte gemeinsam?','Den normativen Rahmen für die Unternehmensstrategie',['Die Bilanz','Den operativen Tagesplan','Die Aufbauorganisation'],''],
 ['Was legt eine <b>Strategie</b> fest?','Wo ein Unternehmen konkurrieren möchte und wie es dort einen nachhaltigen Wettbewerbsvorteil erreicht',['Die Urlaubsplanung','Die Gehälter der Mitarbeiter','Die tägliche Schichtplanung'],''],
 ['Welches Instrument gehört <b>nicht</b> zu den Instrumenten des strategischen Managements (laut Skript)?','Lohnabrechnung',['SWOT-Analyse','Ansoff-Matrix','BCG-Matrix'],'Weitere: Umwelt- und Unternehmensanalyse, Porter-Wettbewerbsstrategien.'],
 ['Wodurch sind <b>strategische Entscheidungen</b> gekennzeichnet?','Sie sind langfristig, oft mit hohen Investitionen verbunden und unterliegen erheblicher Unsicherheit',['Sie sind kurzfristig und leicht rückgängig zu machen','Sie betreffen nur das Tagesgeschäft','Sie werden immer von Mitarbeitern ohne Führungsverantwortung getroffen'],''],
 ['Was entscheidet laut Skript über den Erfolg einer Strategie?','Die Verbindung von Strategie, Organisation, Ressourcen, Umsetzung und Kontrolle',['Allein eine gute Strategie','Allein die Höhe des Werbebudgets','Allein die Rechtsform'],'„Eine gute Strategie allein garantiert noch keinen Erfolg.“'],
 ['Was ist der Unterschied zwischen <b>Vision und Mission</b>?','Die Vision zeigt das Zukunftsbild (wohin?), die Mission den heutigen Zweck und Nutzen (warum?)',['Die Mission ist das Zukunftsbild, die Vision der Zweck','Beides ist dasselbe','Die Vision gilt nur für Mitarbeiter, die Mission nur für Kunden'],''],
],
});
for(const k of Object.keys(QB).filter(k=>k.startsWith('b_')))G['q_'+k]=()=>mcq(k);

const B_PESTEL={
 'Political (politisch)':['Neue Förderprogramme der Regierung für den Breitensport','Ein Regierungswechsel ändert die Sportförderung','Handelskonflikte zwischen zwei Staaten'],
 'Economic (ökonomisch)':['Steigende Inflation senkt die Kaufkraft','Die Zinsen steigen','Die Arbeitslosigkeit nimmt zu'],
 'Social (gesellschaftlich)':['Die Bevölkerung wird älter','Gesundheitsbewusstsein und Fitness-Trend nehmen zu','Mehr Menschen wollen flexibel und spontan Sport treiben'],
 'Technological (technologisch)':['Fitness-Apps und Wearables verbreiten sich','Künstliche Intelligenz verändert Trainingsanalysen','Streaming verändert Sportübertragungen'],
 'Ecological (ökologisch)':['Hitzesommer erschweren Outdoor-Veranstaltungen','Kunden verlangen klimaneutrale Events','Schneemangel trifft Skigebiete'],
 'Legal (rechtlich)':['Neue Datenschutzregeln (DSGVO)','Verschärftes Jugendschutzgesetz','Neue Vorschriften für Arbeitszeiten'],
};
const B_SWOT={
 'Stärke (intern)':['Sehr gut ausgebildete Trainer im eigenen Verein','Bekannte, beliebte Marke','Moderne eigene Sportanlage'],
 'Schwäche (intern)':['Veraltete Website und kaum Social-Media-Präsenz','Hohe Fluktuation im eigenen Personal','Geringes Eigenkapital'],
 'Chance (extern)':['Wachsender Trend zu Gesundheitssport','Die Stadt fördert neue Sportangebote','Ein Konkurrent zieht sich aus dem Markt zurück'],
 'Risiko (extern)':['Ein großer Discounter-Fitnessanbieter eröffnet nebenan','Steigende Energiepreise','Neue gesetzliche Auflagen erhöhen die Kosten'],
};
const B_FIVE={
 'Bedrohung durch neue Anbieter':['Eine neue Fitnessstudio-Kette will in die Stadt expandieren','Geringe Markteintrittsbarrieren locken Start-ups an'],
 'Verhandlungsmacht der Lieferanten':['Es gibt nur einen Hersteller für die benötigten Spezialgeräte','Der einzige Getränkelieferant erhöht die Preise'],
 'Verhandlungsmacht der Abnehmer':['Kunden können ohne Kosten zum Anbieter mit dem günstigsten Preis wechseln','Ein Großkunde macht 60 % des Umsatzes aus'],
 'Bedrohung durch Ersatzprodukte':['Home-Workout-Apps ersetzen den Studiobesuch','Joggen im Park statt Laufband im Studio'],
 'Rivalität unter bestehenden Wettbewerbern':['Drei etablierte Studios liefern sich einen Preiskampf','Viele gleich große Anbieter kämpfen um dieselben Kunden'],
};
const B_ZIELB={
 'Zielharmonie':['Produktqualität verbessern – Kundenzufriedenheit erhöhen','Mitarbeiterzufriedenheit steigern – Krankheitstage senken','Bekanntheit der Marke steigern – Umsatz erhöhen','Kundenservice verbessern – Kundenbindung erhöhen'],
 'Zielkonflikt':['Löhne erhöhen – Kosten senken','Preise senken – Gewinnmarge erhöhen','Umweltschutz verbessern – kurzfristig Kosten minimieren','Investitionen ausweiten – Liquidität kurzfristig erhöhen'],
 'Zielneutralität':['Kantinenessen verbessern – Marktanteil im Ausland steigern','Firmenwagen-Farbe vereinheitlichen – Lieferzeiten verkürzen','Archiv digitalisieren – Trikotdesign modernisieren'],
};
const B_PRINZ={
 'Minimalprinzip':['Ein Verein will das Vereinsheim renovieren und sucht den günstigsten Handwerker','Ein Hersteller will 5.000 Fußbälle mit möglichst geringen Kosten herstellen','Ein Event soll mit möglichst wenig Helfern reibungslos ablaufen','Eine Strecke von 10 km soll mit möglichst wenig Spritverbrauch gefahren werden'],
 'Maximalprinzip':['Mit 50.000 € Sponsoring-Budget möglichst viel Reichweite erzielen','Mit 20 Trainerstunden pro Woche möglichst viele Kinder betreuen','Mit einem festen Werbebudget möglichst viele Tickets verkaufen','Mit vorhandenen Hallenzeiten möglichst viele Kurse anbieten'],
};
const B_STAKE={
 'Shareholder (und Stakeholder)':['Aktionäre einer Sportartikel-AG','Gesellschafter einer GmbH','Investoren, die Anteile an einem Fußballclub besitzen'],
 'Stakeholder (kein Shareholder)':['Mitarbeiter','Kunden','Lieferanten','Banken als Kreditgeber','Staat und Kommune','Anwohner eines Stadions','Fans und Medien'],
};
const B_STIL={
 'autoritär':['Die Trainerin gibt in der Halbzeit klare Anweisungen, ohne Diskussion','Der Chef entscheidet allein und teilt das Ergebnis per E-Mail mit','In einer Krise entscheidet die Geschäftsführung sofort selbst'],
 'kooperativ':['Die Abteilungsleiterin bespricht neue Ideen im Team und entscheidet dann','Mitarbeiter werden in die Planung des Events einbezogen','Die Führungskraft gibt Orientierung, nutzt aber das Wissen des Teams'],
 'Laissez-faire':['Der Chef greift kaum ein, das Team organisiert sich völlig selbst','Ein erfahrenes Entwicklerteam bekommt maximale Freiräume','Niemand weiß genau, wer zuständig ist, weil die Führung nichts vorgibt'],
};
const B_HERZ={
 'Hygienefaktor':['Gehalt','Arbeitsbedingungen','Unternehmenspolitik','Arbeitsplatzsicherheit','Verhältnis zur Führungskraft'],
 'Motivator':['Leistung','Anerkennung','Verantwortung','Interessante Aufgaben','Entwicklungsmöglichkeiten'],
};
const B_MOT={
 'intrinsisch':['Ein Trainer coacht, weil er Freude daran hat, Spieler besser zu machen','Eine Mitarbeiterin findet ihre Aufgabe sinnvoll','Jemand löst gern knifflige Probleme'],
 'extrinsisch':['Bonus für das Erreichen der Verkaufsziele','Aussicht auf Beförderung','Höherer Status durch einen Titel','Prämie für gute Leistung'],
};
const B_KOMP={
 'Fachkompetenz':['Kennt die Regeln der Sportstättenfinanzierung genau','Weiß, wie eine Bilanz aufgebaut ist'],
 'Methodenkompetenz':['Analysiert ein Problem systematisch mit einer SWOT-Analyse','Strukturiert ein Projekt mit einem klaren Zeitplan'],
 'Sozialkompetenz':['Löst einen Konflikt im Team durch ein faires Gespräch','Arbeitet erfolgreich mit anderen Abteilungen zusammen'],
 'Selbstkompetenz':['Reflektiert die eigenen Fehler und lernt daraus','Organisiert sich selbst und bildet sich weiter'],
};
const B_VMW={
 'Vision':['„Wir wollen der beliebteste Sportverein der Region werden.“','„Bis 2035 die Nr. 1 für nachhaltige Laufschuhe in Europa.“'],
 'Mission':['„Wir bringen Kinder in Bewegung und fördern Teamgeist.“','„Wir bieten allen Menschen bezahlbaren Zugang zu Fitness.“'],
 'Unternehmenswert':['Fairness','Verantwortung','Nachhaltigkeit','Kundenorientierung'],
};
const B_ZENT={
 'Zentralisierung':['einheitliche Entscheidungen','bessere zentrale Kontrolle','Nutzung von Expertenwissen','Nachteil: langsamere Entscheidungen','Nachteil: Entfernung vom Kunden','Nachteil: geringere Eigenverantwortung'],
 'Dezentralisierung':['schnellere Entscheidungen','höhere Eigenverantwortung','stärkere Kundennähe','Nachteil: mögliche uneinheitliche Entscheidungen','Nachteil: Kontrollaufwand','Nachteil: Gefahr von Doppelarbeiten'],
};
const B_BP=['Geschäftsidee','Gründerteam','Produkte und Dienstleistungen','Markt und Wettbewerb','Marketing und Vertrieb','Organisation','Rechtsform','Finanzierung','Umsatz- und Kostenplanung','Chancen und Risiken'];
const B_AUFG=['Planung','Entscheidung','Organisation','Führung','Kontrolle'];

Object.assign(G,{
bPrinz(){return cls(B_PRINZ,it=>`Welches ökonomische Prinzip liegt vor? <b>${it}</b>`,k=>k==='Minimalprinzip'?'Das Ziel ist fest vorgegeben, der Mitteleinsatz wird so gering wie möglich gehalten.':'Die Mittel sind fest vorgegeben, der Erfolg wird so groß wie möglich.')},
bZielb(){return cls(B_ZIELB,it=>`Welche Zielbeziehung liegt vor? <b>${it}</b>`,k=>({Zielharmonie:'Die Ziele unterstützen sich gegenseitig.',Zielkonflikt:'Die Ziele konkurrieren: mehr vom einen heißt weniger vom anderen.',Zielneutralität:'Die Ziele beeinflussen sich kaum oder gar nicht.'})[k])},
bMarkt(){const mv=ri(4,60)*500000,p=ri(4,60)/2,u=mv*p/100;
 return{q:`Der Markt für Sportnahrung hat ein Volumen von <b>${eur(mv)}</b>. Dein Unternehmen setzt <b>${eur(u)}</b> um. Wie hoch ist dein Marktanteil (in %)?`,
  fields:[{l:'\\text{Marktanteil in }\\%',a:p,tol:0.06}],sol:`$$\\text{Marktanteil}=\\frac{\\text{eigener Umsatz}}{\\text{Marktvolumen}}\\cdot100=\\frac{${tn(u)}}{${tn(mv)}}\\cdot100=${tn(p)}\\,\\%$$`}},
bStake(){return cls(B_STAKE,it=>`Shareholder oder Stakeholder? <b>${it}</b>`,()=>'Shareholder = Eigentümer/Anteilseigner. Stakeholder = alle, die betroffen sind oder Einfluss haben. Jeder Shareholder ist auch Stakeholder.')},
bPestel(){return cls(B_PESTEL,it=>`PESTEL-Analyse: Zu welchem Faktor gehört <b>${it}</b>?`)},
bSwot(){return cls(B_SWOT,it=>`SWOT-Analyse eines Sportvereins: Wohin gehört <b>${it}</b>?`,k=>`Richtig: <b>${k}</b>. Stärken/Schwächen liegen im Unternehmen selbst (beeinflussbar), Chancen/Risiken kommen von außen.`)},
bFive(){return cls(B_FIVE,it=>`Porters Five Forces: Welche Wettbewerbskraft zeigt sich hier? <b>${it}</b>`)},
bBp(){const r=pick(B_BP),w=shuffle(['Lebensläufe aller Kunden','Urlaubsplan der Mitarbeiter','Steuererklärung der Gründer','Speiseplan der Kantine','Liste aller Hobbys des Teams','Bauplan des Firmengebäudes']).slice(0,3);
 return mc('Welcher Punkt ist ein typischer Bestandteil eines <b>Businessplans</b>?',r,w,'Die 10 Bestandteile: '+B_BP.map((x,i)=>x===r?`<b>${i+1}. ${x}</b>`:`${i+1}. ${x}`).join(' · '))},
bZent(){return cls(B_ZENT,it=>`Gehört das zur Zentralisierung oder Dezentralisierung? <b>${it}</b>`)},
bAufg(){const r=pick(B_AUFG),w=shuffle(['Produktion','Buchhaltung','Verkauf','Lagerhaltung','Werbung','Einkauf']).slice(0,3);return mc('Welche Tätigkeit gehört zu den <b>klassischen Managementaufgaben</b>?',r,w,'Die fünf Managementaufgaben: '+B_AUFG.join(' → '))},
bStil(){return cls(B_STIL,it=>`Welcher Führungsstil zeigt sich hier? <b>${it}</b>`)},
bHerz(){return cls(B_HERZ,it=>`Herzberg: Ist <b>${it}</b> ein Hygienefaktor oder ein Motivator?`,k=>k==='Hygienefaktor'?'Hygienefaktoren verhindern Unzufriedenheit – sie machen aber nicht dauerhaft begeistert.':'Motivatoren fördern echte Zufriedenheit und Motivation.')},
bMot(){return cls(B_MOT,it=>`Intrinsische oder extrinsische Motivation? <b>${it}</b>`)},
bKomp(){return cls(B_KOMP,it=>`Welche Managementkompetenz zeigt sich hier? <b>${it}</b>`)},
bVmw(){return cls(B_VMW,it=>`Vision, Mission oder Unternehmenswert? <b>${it}</b>`,k=>({Vision:'Vision = Zukunftsbild: Wo wollen wir langfristig hin?',Mission:'Mission = heutiger Zweck: Warum gibt es uns, welchen Nutzen schaffen wir?',Unternehmenswert:'Wert = Grundprinzip, an dem sich das Verhalten orientiert.'})[k])},
});

const BWL_TOPICS=[
 {id:'b_grund',emo:'⚖️',name:'Grundlagen & ökonomisches Prinzip',gens:['q_b_grund','q_b_grund','bPrinz','bPrinz'],theory:`
<h3>BWL</h3>Planung, Steuerung und Kontrolle wirtschaftlicher Entscheidungen <b>innerhalb von Unternehmen</b>. Ausgangspunkt: <b>Knappheit</b> von Ressourcen → Unternehmen müssen entscheiden, wie sie begrenzte Ressourcen sinnvoll einsetzen. VWL dagegen: die gesamte Volkswirtschaft.
<h3>❗ Ökonomisches Prinzip (Klausur: Beispiel nennen!)</h3><table class="h"><tr><td><b>Minimalprinzip</b></td><td>Ziel fest → mit möglichst <b>geringem Mitteleinsatz</b> erreichen.<br>Bsp.: 10.000 Produkte zu möglichst geringen Kosten herstellen.</td></tr>
<tr><td><b>Maximalprinzip</b></td><td>Mittel fest → möglichst <b>großer Erfolg</b>.<br>Bsp.: Mit 100.000 € Marketingbudget möglichst viele potenzielle Kunden erreichen.</td></tr></table>
<h3>Aufgaben eines Unternehmens</h3>Güter und Dienstleistungen erstellen und vermarkten · Wertschöpfung schaffen · langfristige Existenz sichern.
<h3>Entscheidungen unter Unsicherheit</h3>Die Zukunft (Nachfrage, Wettbewerb, Politik) ist nicht sicher vorhersehbar.`,
  karten:[['Klausur: Nenne ein eigenes Beispiel für das <b>Minimalprinzip</b>.','z. B.: Ein Verein will eine Sporthalle für 200 Zuschauer bestuhlen und sucht den günstigsten Anbieter. <b>Ziel fest, Kosten minimal.</b>'],['Klausur: Nenne ein eigenes Beispiel für das <b>Maximalprinzip</b>.','z. B.: Mit 50.000 € Sponsoringbudget möglichst viel Reichweite erzielen. <b>Mittel fest, Erfolg maximal.</b>']]},
 {id:'b_ziele',emo:'🎯',name:'Unternehmensziele & Zielbeziehungen',gens:['q_b_ziele','q_b_ziele','bZielb','bZielb','bMarkt'],theory:`
<h3>❗ Typische Unternehmensziele (1.9)</h3>Gewinn erzielen · Umsatz steigern · Marktanteile erhöhen · Kosten reduzieren · Kundenzufriedenheit verbessern · Mitarbeiterzufriedenheit erhöhen · Innovationen entwickeln · Nachhaltigkeit verbessern. Ziele können miteinander konkurrieren.
<h3>❗ Zielbeziehungen (2.10)</h3><table class="h"><tr><td><b>Zielharmonie</b></td><td>Ziele unterstützen sich. Bsp.: bessere Produktqualität → höhere Kundenzufriedenheit.</td></tr>
<tr><td><b>Zielkonflikt</b></td><td>Ziele konkurrieren. Bsp.: Löhne erhöhen + Preise senken + Gewinnmarge erhöhen.</td></tr>
<tr><td><b>Zielneutralität</b></td><td>Ziele beeinflussen sich kaum oder gar nicht.</td></tr></table>
<h3>Begriffe</h3><b>Quantitativ</b> = in Zahlen messbar · <b>qualitativ</b> = schwer messbar (Image, Zufriedenheit).<br><b>Marktanteil</b> = eigener Umsatz ÷ Marktvolumen · 100.<br><b>Triple Bottom Line</b>: Erfolg ökonomisch, ökologisch und sozial messen (Profit, Planet, People).`,
  formeln:FS(['Marktanteil','$\\dfrac{\\text{eigener Umsatz (Absatz)}}{\\text{Marktvolumen}}\\cdot 100\\,\\%$']),
  karten:[['Klausur: Erkläre an Beispielen <b>3 typische Unternehmensziele</b>.','z. B. <b>Gewinn</b> (Fitnessstudio will 10 % Umsatzrendite), <b>Marktanteil</b> (Sportartikelhersteller will von 5 % auf 8 %), <b>Kundenzufriedenheit</b> (Verein will die Mitgliederbewertung auf 4,5 Sterne steigern).'],['Klausur: Beschreibe die <b>3 Zielbeziehungen</b>.','<b>Harmonie</b>: unterstützen sich (Qualität ↑ → Zufriedenheit ↑). <b>Konflikt</b>: konkurrieren (Löhne ↑ vs. Kosten ↓). <b>Neutralität</b>: beeinflussen sich nicht.']]},
 {id:'b_stake',emo:'🤝',name:'Stakeholder & Shareholder',gens:['q_b_stake','q_b_stake','bStake','bStake'],theory:`
<h3>❗ Definitionen (1.11, !lernen)</h3><b>Stakeholder</b>: Personen oder Gruppen, die von den Aktivitäten eines Unternehmens <b>betroffen</b> sind oder <b>Einfluss</b> darauf ausüben können (Mitarbeiter, Kunden, Lieferanten, Banken, Staat, Anwohner …).<br><b>Shareholder</b>: die <b>Eigentümer bzw. Anteilseigner</b>.
<h3>Perspektiven</h3><table class="h"><tr><td><b>Shareholder-Perspektive</b></td><td>Interessen der Eigentümer: Wie lässt sich der Unternehmenswert langfristig steigern?</td></tr>
<tr><td><b>Stakeholder-Perspektive</b></td><td>Interessen verschiedener Anspruchsgruppen: Wie bleibt das Unternehmen langfristig erfolgreich und berücksichtigt gleichzeitig seine wichtigsten Anspruchsgruppen?</td></tr></table>
<h3>Klausurbeispiel</h3>Mitarbeiter entlassen → Shareholder: gut (Kostenblock sinkt, Gewinn steigt). Stakeholder: schlecht (Arbeitslosigkeit). <b>Genossenschaft</b>: Mitglieder sind Shareholder und Stakeholder zugleich.`,
  karten:[['Klausur: a) Definiere Stakeholder und Shareholder. b) Erläutere die beiden Perspektiven an einem Beispiel.','a) Stakeholder: betroffen oder Einfluss; Shareholder: Eigentümer/Anteilseigner. b) Bsp. Stellenabbau: Shareholder-Sicht positiv (Kosten ↓, Gewinn ↑), Stakeholder-Sicht negativ (Arbeitslosigkeit, Region, Motivation).']]},
 {id:'b_umwelt',emo:'🌍',name:'Umweltanalyse: Five Forces, PESTEL, SWOT',gens:['q_b_umwelt','bPestel','bPestel','bSwot','bSwot','bFive'],theory:`
<h3>Unternehmen als offene Systeme</h3>Ständiger Austausch mit der Umwelt; interne Faktoren und externe Entwicklungen beachten.
<h3>Five Forces nach Porter – Wettbewerbsstruktur einer Branche</h3>Bedrohung durch <b>neue Anbieter</b> · Verhandlungsmacht der <b>Lieferanten</b> · Verhandlungsmacht der <b>Abnehmer</b> · Bedrohung durch <b>Ersatzprodukte</b> · <b>Rivalität</b> unter bestehenden Wettbewerbern.
<h3>PESTEL – weiteres Umfeld</h3><b>P</b>olitical · <b>E</b>conomic · <b>S</b>ocial · <b>T</b>echnological · <b>E</b>cological · <b>L</b>egal
<h3>SWOT</h3><table class="h"><tr><td></td><td><b>positiv</b></td><td><b>negativ</b></td></tr><tr><td><b>intern</b></td><td>Strengths (Stärken)</td><td>Weaknesses (Schwächen)</td></tr><tr><td><b>extern</b></td><td>Opportunities (Chancen)</td><td>Threats (Risiken)</td></tr></table>
<h3>Merksatz</h3>Porter = Wettbewerb in der Branche · PESTEL = weiteres Umfeld · Wer Veränderungen früh erkennt, kann die Strategie anpassen.`},
 {id:'b_gruend',emo:'🚀',name:'Gründung, Businessplan & Rechtsform',gens:['q_b_gruend','q_b_gruend','bBp','bBp'],theory:`
<h3>❗ Fragen eines Gründers (3.1 – Klausur: 3 Aspekte in Stichworten)</h3>Welches Kundenproblem wird gelöst? · Wer sind die Kunden? · Welche Leistung? · Warum gerade dieses Angebot? · Wie wird Umsatz erzielt? · Welche Kosten? · Welche Wettbewerber? · Welche Ressourcen?
<h3>❗ Businessplan (3.3)</h3>1 Geschäftsidee · 2 Gründerteam · 3 Produkte & Dienstleistungen · 4 Markt & Wettbewerb · 5 Marketing & Vertrieb · 6 Organisation · 7 Rechtsform · 8 Finanzierung · 9 Umsatz- & Kostenplanung · 10 Chancen & Risiken
<h3>Geschäftsidee ≠ Geschäftsmodell</h3>Das Geschäftsmodell beschreibt, wie Kundennutzen erzeugt und Geld verdient wird. Der Businessplan macht Markt, Strategie, Organisation und Finanzierung transparent.
<h3>Rechtsform</h3>Fragen: Wer haftet? Wer besitzt? Wie finanziert? Wer entscheidet? Wie wachsen? Beeinflusst Haftung, Finanzierung, Eigentum, Entscheidungswege. <b>Haftungsbeschränkung</b>: Haftung nur mit Einlage/Gesellschaftsvermögen (z. B. GmbH, AG), nicht mit Privatvermögen.`,
  karten:[['Klausur: Nenne in Stichworten 3 Aspekte, die ein Gründer beantworten muss – und konkretisiere 3–4 Punkte des Businessplans an einer eigenen Idee.','Bsp. Idee „Padel-Halle“: <b>Kundenproblem</b>: zu wenige Padel-Plätze in der Stadt · <b>Kunden</b>: Sportbegeisterte 20–50 · <b>Umsatz</b>: Platzmiete + Kurse. Businessplan: <b>Markt & Wettbewerb</b> (2 Tennisclubs ohne Padel), <b>Marketing</b> (Instagram, Schnupperkurse), <b>Rechtsform</b> (GmbH wegen Haftungsbeschränkung), <b>Finanzierung</b> (Eigenkapital + Bankkredit).']]},
 {id:'b_org',emo:'🏗️',name:'Organisation & Zentralisierung',gens:['q_b_org','q_b_org','bZent','bZent'],theory:`
<h3>Aufbau vs. Ablauf</h3><b>Aufbauorganisation</b>: Stellen, Abteilungen, Hierarchien, Verantwortlichkeiten, Weisungsbeziehungen. <b>Ablauforganisation</b>: Prozesse und ihre zeitliche und sachliche Abfolge.
<h3>Organisationsformen</h3>Klassisch: Einlinien-, Mehrlinien-, Stab-Linien-, funktionale, divisionale, Matrixorganisation. Modern ergänzt durch Projekt-, Prozessorganisation, agile und virtuelle Teams, Selbstorganisation. Trend: weg von reiner Hierarchie, hin zu Kundenorientierung, Vernetzung, Eigenverantwortung, Flexibilität.
<h3>❗ Zentralisierung vs. Dezentralisierung (4.16, evtl. Fallbeispiel)</h3><table class="h"><tr><td></td><td><b>Zentralisierung</b><br>Entscheidungen oben</td><td><b>Dezentralisierung</b><br>Entscheidungen weiter unten</td></tr>
<tr><td>Bsp.</td><td>Zentrale entscheidet über fast alle Investitionen</td><td>Filialleiter entscheidet selbst über Investitionen/Personal</td></tr>
<tr><td>➕</td><td>einheitlich · zentrale Kontrolle · Expertenwissen</td><td>schneller · Eigenverantwortung · Kundennähe</td></tr>
<tr><td>➖</td><td>langsamer · weniger Eigenverantwortung · fern vom Kunden</td><td>uneinheitlich · Kontrollaufwand · Doppelarbeit</td></tr></table>
<h3>Merksatz</h3>Organisation heißt, Aufgaben, Verantwortung, Entscheidungen und Prozesse so zu gestalten, dass Menschen gemeinsam gute Ergebnisse erzielen.`,
  karten:[['Klausur-Fall: Eine Fitnessstudio-Kette mit 40 Studios überlegt, ob die Studioleiter selbst über Kurse und Aushilfen entscheiden sollen. Was empfiehlst du?','Eher <b>Dezentralisierung</b>: schnellere Entscheidungen, Nähe zu lokalen Kunden, Eigenverantwortung der Leiter. Risiko: uneinheitliche Qualität → zentrale Leitplanken (Markenstandards, Budget) behalten. Wichtig ist eine begründete Abwägung von Vor- und Nachteilen.']]},
 {id:'b_fuehr',emo:'🧭',name:'Unternehmensführung & Führungsstile',gens:['q_b_fuehr','q_b_fuehr','bStil','bStil','bAufg'],theory:`
<h3>❗ Unternehmensführung (5.1)</h3>Alle Aktivitäten, mit denen ein Unternehmen bzw. seine Führungskräfte darauf ausgerichtet werden, die Unternehmensziele zu erreichen. Managementaufgaben: <b>Planung · Entscheidung · Organisation · Führung · Kontrolle</b>.
<h3>Strategisch vs. operativ</h3><b>Strategisches</b> Management: langfristige Fragen. <b>Operatives</b> Management: Tagesgeschäft.
<h3>Führungsstile</h3><table class="h"><tr><td><b>Autoritär</b><br>Führungskraft entscheidet selbst, klare Anweisungen</td><td>➕ schnell, klare Verantwortung, in Krisen effektiv<br>➖ geringe Beteiligung, weniger Eigenverantwortung, sinkende Motivation, Abhängigkeit</td></tr>
<tr><td><b>Kooperativ</b><br>Mitarbeiter einbezogen, Führung gibt Orientierung</td><td>➕ Beteiligung, Identifikation, Mitarbeiterwissen, Eigenverantwortung<br>➖ dauert länger, nicht alles eignet sich, Konflikte moderieren</td></tr>
<tr><td><b>Laissez-faire</b><br>kaum Eingriffe, große Freiräume</td><td>➕ bei hochqualifizierten, selbstständigen Teams<br>➖ fehlende Orientierung, unklare Verantwortung, mangelnde Koordination</td></tr></table>
Kein Stil ist grundsätzlich gut oder schlecht – <b>entscheidend ist die Situation</b>.`,
  karten:[['Klausur: a) Definiere Unternehmensführung. b) Beschreibe zwei Führungsstile.','a) Alle Aktivitäten, mit denen Unternehmen/Führungskräfte auf die Unternehmensziele ausgerichtet werden (Planung, Entscheidung, Organisation, Führung, Kontrolle). b) <b>Autoritär</b>: Chef entscheidet allein, schnell, aber Motivation sinkt. <b>Kooperativ</b>: Mitarbeiter werden einbezogen, mehr Identifikation, aber langsamer.']]},
 {id:'b_motiv',emo:'🔥',name:'Motivation & Herzberg',gens:['q_b_motiv','q_b_motiv','bHerz','bHerz','bMot'],theory:`
<h3>Intrinsisch vs. extrinsisch (5.16)</h3><b>Intrinsisch</b>: Tätigkeit selbst ist interessant, sinnvoll, befriedigend (Bsp.: Entwicklerin programmiert gern).<br><b>Extrinsisch</b>: äußere Anreize – Gehalt, Bonus, Beförderung, Status, Prämien. In der Praxis wirken meist beide zusammen.
<h3>Herzbergs Zwei-Faktoren-Theorie (5.18)</h3><table class="h"><tr><td><b>Hygienefaktoren</b><br>(zuerst erfüllen!)</td><td>Gehalt · Arbeitsbedingungen · Unternehmenspolitik · Arbeitsplatzsicherheit · Verhältnis zur Führungskraft<br>Fehlen sie → <b>Unzufriedenheit</b></td></tr>
<tr><td><b>Motivatoren</b></td><td>Leistung · Anerkennung · Verantwortung · interessante Aufgaben · Entwicklungsmöglichkeiten<br>→ echte <b>Zufriedenheit und Motivation</b></td></tr></table>
Bsp.: Eine Gehaltserhöhung reduziert Unzufriedenheit, garantiert aber keine langfristige Begeisterung.`},
 {id:'b_kultur',emo:'🧩',name:'Unternehmenskultur & Kompetenzen',gens:['q_b_kultur','q_b_kultur','bKomp','bKomp'],theory:`
<h3>Unternehmenskultur (5.20)</h3>Gemeinsame <b>Werte, Normen, Überzeugungen und Verhaltensweisen</b> in einem Unternehmen – wie man zusammenarbeitet, entscheidet und mit Kunden, Fehlern und Veränderungen umgeht.<br>Werte z. B.: Vertrauen, Innovation, Qualität, Kundenorientierung, Leistungsorientierung, Nachhaltigkeit.
<h3>❗ Managementkompetenzen (5.23, !lernen)</h3><table class="h"><tr><td><b>Fachkompetenz</b></td><td>Kenntnisse des Fachgebiets</td></tr><tr><td><b>Methodenkompetenz</b></td><td>Probleme systematisch analysieren, Lösungen entwickeln</td></tr><tr><td><b>Sozialkompetenz</b></td><td>mit anderen erfolgreich zusammenarbeiten</td></tr><tr><td><b>Selbstkompetenz</b></td><td>Selbstreflexion, Selbststeuerung, persönliche Weiterentwicklung</td></tr></table>
Zusätzlich gewinnt <b>digitale Kompetenz</b> an Bedeutung.`},
 {id:'b_strat',emo:'♟️',name:'Vision, Mission & Strategie',gens:['q_b_strat','q_b_strat','bVmw','bVmw'],theory:`
<h3>❗ Vision, Mission, Werte (6.4, !lernen)</h3><table class="h"><tr><td><b>Vision</b></td><td>Gewünschtes Zukunftsbild – „Wo wollen wir langfristig hin?“<br>Bsp.: „Europas führender Anbieter nachhaltiger Mobilitätslösungen werden.“</td></tr>
<tr><td><b>Mission</b></td><td>Aktueller Zweck – „Warum existieren wir, welchen Nutzen schaffen wir?“<br>Bsp.: „Wir ermöglichen Menschen eine flexible, sichere und klimafreundliche Mobilität.“</td></tr>
<tr><td><b>Werte</b></td><td>Grundprinzipien des Verhaltens: Qualität, Kundenorientierung, Nachhaltigkeit, Innovation, Vertrauen, Verantwortung, Fairness</td></tr></table>
Gemeinsam: <b>normativer Rahmen</b> der Strategie.
<h3>Strategisches Management (6.17)</h3>Langfristige Entwicklung. Strategie = <b>wo</b> konkurrieren und <b>wie</b> einen nachhaltigen Wettbewerbsvorteil erreichen. Instrumente: Umwelt- und Unternehmensanalyse, SWOT, Porter-Wettbewerbsstrategien, Ansoff-Matrix, BCG-Matrix. Entscheidungen: langfristig, hohe Investitionen, große Unsicherheit.<br>Erfolg = <b>Strategie + Organisation + Ressourcen + Umsetzung + Kontrolle</b>.`,
  karten:[['Klausur: Was ist der Unterschied zwischen Vision und Mission? (mit Beispiel)','<b>Vision</b> = Zukunftsbild (wohin?), z. B. „Der beliebteste Sportverein der Region werden.“ <b>Mission</b> = heutiger Zweck (warum?), z. B. „Wir bringen Kinder in Bewegung und fördern Teamgeist.“']]},
];

SUBJ.bwl={emo:'📊',name:'BWL',desc:'Ökonomisches Prinzip, Ziele, Stakeholder, Umweltanalyse, Gründung, Organisation, Führung, Motivation, Vision & Strategie',topics:()=>BWL_TOPICS,
  card:`<div class="card" style="margin-bottom:1rem"><h3 style="margin:.2rem 0">🎯 Klausur-Schwerpunkte</h3>Laut deinen Unterlagen besonders wichtig (❗): <b>ökonomisches Prinzip</b> mit eigenem Beispiel, <b>Unternehmensziele + Zielbeziehungen</b>, <b>Stakeholder/Shareholder</b>, <b>Gründerfragen + Businessplan</b>, <b>Zentralisierung</b> (Fallbeispiel), <b>Unternehmensführung & Führungsstile</b>, <b>Managementkompetenzen</b> und <b>Vision/Mission/Werte</b>. In jeder Erklärung steht eine Klausuraufgabe mit Musterlösung.<div class="row"><button onclick="start('b_grund')">Ökon. Prinzip</button><button onclick="start('b_stake')">Stakeholder</button><button onclick="start('b_fuehr')">Führung</button><button onclick="start('b_strat')">Vision & Mission</button></div></div>`,
  hint:'Fast alle Aufgaben sind Auswahlfragen; die Zuordnungsaufgaben werden bei jedem Durchgang neu gemischt. Beim Marktanteil: Zahl mit Komma eingeben (12,5), ohne %-Zeichen.'};

// ---------- Erklärungen: wie man die Aufgaben eines Themas löst und warum ----------
Object.entries({
b_grund:`
<h3>🎯 Worum geht's – und wozu?</h3>BWL fragt, wie ein <b>einzelnes Unternehmen</b> gute wirtschaftliche Entscheidungen trifft. Der Grund, warum man überhaupt entscheiden muss: <b>Knappheit</b>. Geld, Zeit, Personal und Material sind begrenzt, die Wünsche aber nicht. Die VWL schaut dagegen auf die ganze Volkswirtschaft.
<h3>🛠️ Minimal- oder Maximalprinzip erkennen</h3>Frag dich: <b>Was ist im Beispiel fest vorgegeben?</b><ul><li>Das <b>Ziel/Ergebnis</b> ist fest (10.000 Stück, eine Renovierung, 10 km) → man spart bei den Mitteln → <b>Minimalprinzip</b>.</li><li>Die <b>Mittel</b> sind fest (Budget 100.000 €, 20 Stunden, vorhandene Hallenzeiten) → man holt das Maximum heraus → <b>Maximalprinzip</b>.</li></ul>
<h3>⚠️ Typischer Fehler</h3>„Mit möglichst wenig Mitteln möglichst viel erreichen“ ist <b>kein</b> ökonomisches Prinzip – man kann nicht beides gleichzeitig optimieren. Eine Größe muss fest sein.
${KA('Erläutern Sie das Minimal- und das Maximalprinzip jeweils an einem Beispiel.','<b>Minimalprinzip</b>: Ein bestimmtes Ziel soll mit möglichst geringem Mitteleinsatz erreicht werden. Bsp.: Ein Unternehmen möchte 10.000 Produkte herstellen und sucht die Produktionsweise mit den geringsten Kosten.<br><b>Maximalprinzip</b>: Mit gegebenen Mitteln soll ein möglichst großer Erfolg erzielt werden. Bsp.: Mit einem Marketingbudget von 100.000 € sollen möglichst viele potenzielle Kunden erreicht werden.')}`,
b_ziele:`
<h3>🎯 Worum geht's – und wozu?</h3>Unternehmen verfolgen nicht nur Gewinn, sondern <b>mehrere Ziele gleichzeitig</b>. Wichtig ist, wie diese Ziele zueinander stehen: Helfen sie sich, stören sie sich oder sind sie egal füreinander?
<h3>🛠️ Zielbeziehung bestimmen</h3>Stell dir vor, du verbesserst Ziel A. Was passiert mit Ziel B?<ul><li>B wird <b>auch besser</b> → <b>Zielharmonie</b></li><li>B wird <b>schlechter</b> → <b>Zielkonflikt</b> (meist, weil beide dasselbe Geld brauchen)</li><li>B <b>bleibt gleich</b> → <b>Zielneutralität</b></li></ul>
<h3>🛠️ Marktanteil berechnen</h3>Eigener Umsatz geteilt durch das gesamte Marktvolumen, mal 100. Beispiel: 2 Mio. € von 40 Mio. € → 5 %.
<h3>🧠 Begriffe</h3>Quantitative Ziele sind messbar (Zahlen), qualitative nicht direkt (Image). Triple Bottom Line: Profit, Planet, People.
${KA('a) Erklären Sie an Beispielen drei typische Unternehmensziele. b) Beschreiben und erklären Sie drei Zielbeziehungen.','a) <b>Gewinn erzielen</b>: Ein Fitnessstudio will im nächsten Jahr 200.000 € Gewinn machen. <b>Marktanteil erhöhen</b>: Ein Sportartikelhersteller will seinen Anteil am Laufschuhmarkt von 5 % auf 7 % steigern. <b>Kundenzufriedenheit verbessern</b>: Ein Verein will die Zufriedenheit seiner Mitglieder in der jährlichen Umfrage steigern.<br>b) <b>Zielharmonie</b>: Ziele unterstützen sich (bessere Qualität → zufriedenere Kunden). <b>Zielkonflikt</b>: Ziele konkurrieren (höhere Löhne vs. niedrigere Kosten/höhere Marge). <b>Zielneutralität</b>: Ziele beeinflussen sich kaum (z. B. neues Kantinenessen und Marktanteil im Ausland).')}`,
b_stake:`
<h3>🎯 Worum geht's – und wozu?</h3>Wessen Interessen soll ein Unternehmen verfolgen? Nur die der <b>Eigentümer</b> (Shareholder) oder die <b>aller Betroffenen</b> (Stakeholder)? Diese Frage prägt viele Entscheidungen.
<h3>🛠️ Shareholder oder Stakeholder?</h3>Frag: <b>Besitzt die Person Anteile am Unternehmen?</b> Ja → Shareholder (und damit auch Stakeholder). Nein, ist aber betroffen oder hat Einfluss → nur Stakeholder. Mitarbeiter, Kunden, Lieferanten, Banken, Staat, Anwohner, Fans sind Stakeholder.
<h3>🛠️ Die beiden Perspektiven an einem Beispiel</h3>Das Klausurbeispiel ist ein <b>Stellenabbau</b>: Aus Shareholder-Sicht gut, weil die Kosten sinken und der Gewinn steigt. Aus Stakeholder-Sicht schlecht, weil Menschen arbeitslos werden. Sonderfall <b>Genossenschaft</b>: Die Mitglieder sind Eigentümer und Kunden zugleich.
${KA('a) Definieren Sie die Begriffe Stakeholder und Shareholder. b) Erläutern Sie, was unter der Shareholder- und der Stakeholder-Perspektive zu verstehen ist.','a) <b>Stakeholder</b> sind Personen oder Gruppen, die von den Aktivitäten eines Unternehmens betroffen sind oder Einfluss auf das Unternehmen ausüben können. <b>Shareholder</b> sind die Eigentümer bzw. Anteilseigner.<br>b) Die <b>Shareholder-Perspektive</b> stellt die Interessen der Eigentümer in den Mittelpunkt: Wie kann der Unternehmenswert langfristig gesteigert werden? Die <b>Stakeholder-Perspektive</b> berücksichtigt die Interessen verschiedener Anspruchsgruppen: Wie kann das Unternehmen langfristig erfolgreich sein und zugleich die Interessen seiner wichtigsten Anspruchsgruppen beachten?<br>Bsp.: Entlassungen senken die Kosten (Shareholder profitieren), führen aber zu Arbeitslosigkeit (Stakeholder leiden).')}`,
b_umwelt:`
<h3>🎯 Worum geht's – und wozu?</h3>Kein Unternehmen lebt isoliert. Wer früh erkennt, was sich draußen ändert, kann rechtzeitig reagieren. Drei Werkzeuge helfen dabei, und jedes schaut auf etwas anderes.
<h3>🛠️ Welches Werkzeug wofür?</h3><ul><li><b>Five Forces (Porter)</b>: Wie hart ist der Wettbewerb <b>in meiner Branche</b>? Neue Anbieter, Lieferanten, Kunden, Ersatzprodukte, Rivalen.</li><li><b>PESTEL</b>: Was passiert im <b>weiteren Umfeld</b>? Politik, Wirtschaft, Gesellschaft, Technik, Ökologie, Recht.</li><li><b>SWOT</b>: Fasst zusammen – eigene <b>Stärken/Schwächen</b> (intern) und <b>Chancen/Risiken</b> (extern).</li></ul>
<h3>🛠️ SWOT-Zuordnung</h3>Kann das Unternehmen es <b>selbst beeinflussen</b>? Dann intern (Stärke/Schwäche). Kommt es <b>von außen</b>? Dann extern (Chance/Risiko).
<h3>⚠️ Typische Fehler</h3>„Ein Trend zu Fitness“ ist keine Stärke, sondern eine <b>Chance</b> (extern). Bei PESTEL: Gesetz = Legal, nicht Political. Political ist die Politik dahinter (Förderung, Regierung).`,
b_gruend:`
<h3>🎯 Worum geht's – und wozu?</h3>Von der Idee zum Unternehmen: Erst prüft man die Idee, dann macht man daraus ein Geschäftsmodell, schreibt es im Businessplan auf und wählt eine passende Rechtsform.
<h3>🛠️ So beantwortest du die Gründerfrage</h3>In der Klausur reichen <b>Stichworte</b>. Wähle drei Fragen, die zu deiner Idee passen, und beantworte sie kurz: Welches <b>Kundenproblem</b>? Wer sind die <b>Kunden</b>? Wie entsteht <b>Umsatz</b>?
<h3>🛠️ Businessplan konkretisieren</h3>Laut Klausurhinweis sollst du 3–4 Punkte des Businessplans an einer <b>eigenen Geschäftsidee</b> konkretisieren. Denk dir vorher eine Idee aus dem Sport aus, die du gut kennst (z. B. Padel-Halle, Fitness-App, Laufevent), dann hast du in der Klausur sofort Beispiele.
<h3>🧠 Rechtsform</h3>Fünf Leitfragen: Wer haftet? Wer besitzt? Wie finanziert? Wer entscheidet? Wie wachsen? Haftungsbeschränkung heißt: Das Privatvermögen der Eigentümer ist geschützt.
${KA('Erläutern Sie in kurzen Stichworten drei Aspekte eigener Wahl, die ein Gründer beantworten muss, und konkretisieren Sie drei Punkte des Businessplans an Ihrer eigenen Geschäftsidee.','Idee: <b>Padel-Halle</b> in einer Großstadt.<br><b>Kundenproblem</b>: zu wenige Plätze, lange Wartezeiten · <b>Kunden</b>: sportliche Berufstätige 20–50 · <b>Umsatz</b>: Platzmiete, Kurse, Getränke.<br>Businessplan: <b>Markt und Wettbewerb</b>: zwei Tennisvereine ohne Padel, kein spezialisierter Anbieter · <b>Marketing und Vertrieb</b>: Instagram, kostenlose Schnupperstunden, Online-Buchung · <b>Finanzierung</b>: 30 % Eigenkapital, Rest Bankkredit und Förderdarlehen.')}`,
b_org:`
<h3>🎯 Worum geht's – und wozu?</h3>Organisation klärt, <b>wer was macht</b> (Aufbau) und <b>in welcher Reihenfolge</b> (Ablauf). Eine wichtige Frage dabei: <b>Wo werden Entscheidungen getroffen</b> – oben in der Zentrale oder vor Ort?
<h3>🛠️ Fallbeispiel entscheiden</h3>Wenn ein Fall kommt, wäge ab:<ul><li>Braucht es <b>Einheitlichkeit</b> und Kontrolle (Marke, Sicherheit, Regeln)? → eher <b>zentral</b>.</li><li>Braucht es <b>Tempo</b> und <b>Kundennähe</b> (lokale Wünsche, schnelle Reaktion)? → eher <b>dezentral</b>.</li></ul>Nenne immer Vor- und Nachteile und begründe deine Entscheidung. Oft ist ein Mix sinnvoll: zentrale Leitplanken, dezentrale Umsetzung.
<h3>⚠️ Typischer Fehler</h3>Kundennähe ist ein Vorteil der <b>De</b>zentralisierung, nicht der Zentralisierung. Doppelarbeit ist ein Nachteil der <b>De</b>zentralisierung.
${KA('Erläutern Sie Zentralisierung und Dezentralisierung und nennen Sie jeweils Vor- und Nachteile.','<b>Zentralisierung</b>: Entscheidungen fallen überwiegend auf höheren Hierarchieebenen (Bsp.: Die Zentrale entscheidet über fast alle Investitionen). Vorteile: einheitliche Entscheidungen, bessere Kontrolle, Expertenwissen. Nachteile: langsamer, weniger Eigenverantwortung, Entfernung vom Kunden.<br><b>Dezentralisierung</b>: Entscheidungen werden auf niedrigere Ebenen verlagert (Bsp.: Der Filialleiter entscheidet selbst über bestimmte Investitionen). Vorteile: schneller, mehr Eigenverantwortung, Kundennähe. Nachteile: uneinheitliche Entscheidungen, Kontrollaufwand, Doppelarbeit.')}`,
b_fuehr:`
<h3>🎯 Worum geht's – und wozu?</h3>Führung sorgt dafür, dass alle in Richtung der Unternehmensziele arbeiten. Dazu gehören fünf Managementaufgaben und ein passender Führungsstil.
<h3>🛠️ Managementaufgaben merken</h3><b>P-E-O-F-K</b>: Planen → Entscheiden → Organisieren → Führen → Kontrollieren. Wie ein Kreislauf: Nach der Kontrolle wird neu geplant.
<h3>🛠️ Führungsstil erkennen</h3>Frag: <b>Wer entscheidet?</b><ul><li>Die Führungskraft allein → <b>autoritär</b></li><li>Die Führungskraft gemeinsam mit dem Team → <b>kooperativ</b></li><li>Eigentlich niemand, das Team macht einfach → <b>Laissez-faire</b></li></ul>
<h3>⚠️ Typischer Fehler</h3>Autoritär ist nicht automatisch „schlecht“: In Krisen kann es effektiv sein. Kein Stil passt immer, es kommt auf die Situation an.
${KA('a) Definieren Sie den Begriff Unternehmensführung. b) Beschreiben Sie zwei wesentliche Führungsstile.','a) Unternehmensführung umfasst alle Aktivitäten, mit denen ein Unternehmen bzw. seine Führungskräfte darauf ausgerichtet werden, die Unternehmensziele zu erreichen – insbesondere Planung, Entscheidung, Organisation, Führung und Kontrolle.<br>b) <b>Autoritär</b>: Die Führungskraft entscheidet weitgehend selbst, Mitarbeiter erhalten klare Anweisungen. Vorteile: schnelle Entscheidungen, klare Verantwortung. Nachteile: geringe Beteiligung, Gefahr sinkender Motivation.<br><b>Kooperativ</b>: Mitarbeiter werden in Entscheidungen einbezogen, die Führungskraft gibt Orientierung. Vorteile: Beteiligung, Identifikation, Nutzung des Mitarbeiterwissens. Nachteile: Entscheidungen dauern länger, Konflikte müssen moderiert werden.')}`,
b_motiv:`
<h3>🎯 Worum geht's – und wozu?</h3>Warum strengen sich Menschen an? Entweder aus <b>Freude an der Sache</b> (intrinsisch) oder wegen <b>Belohnungen von außen</b> (extrinsisch). Herzberg zeigt, dass Geld allein nicht dauerhaft begeistert.
<h3>🛠️ Hygienefaktor oder Motivator?</h3>Frag: <b>Würde ich mich beschweren, wenn es fehlt?</b> Dann Hygienefaktor (Gehalt, Arbeitsbedingungen, Sicherheit, Verhältnis zum Chef). <b>Macht es mich stolz oder begeistert?</b> Dann Motivator (Anerkennung, Verantwortung, spannende Aufgaben, Entwicklung).
<h3>🧠 Reihenfolge</h3>Erst müssen die Hygienefaktoren stimmen, dann wirken die Motivatoren.
<h3>⚠️ Typischer Fehler</h3>Gehalt ist bei Herzberg ein <b>Hygienefaktor</b>, kein Motivator. Und das Verhältnis zur Führungskraft auch.`,
b_kultur:`
<h3>🎯 Worum geht's – und wozu?</h3>Kultur ist das „<b>So machen wir das hier</b>“ eines Unternehmens: gemeinsame Werte, Normen und Verhaltensweisen. Und damit Führungskräfte diese Kultur prägen können, brauchen sie bestimmte Kompetenzen.
<h3>🛠️ Kompetenzen unterscheiden</h3><ul><li><b>Fach</b>: Was weiß ich? (Wissen über das Fachgebiet)</li><li><b>Methode</b>: Wie gehe ich vor? (Probleme systematisch lösen)</li><li><b>Sozial</b>: Wie gehe ich mit anderen um? (Zusammenarbeit)</li><li><b>Selbst</b>: Wie gehe ich mit mir um? (Reflexion, Selbststeuerung)</li></ul>Dazu kommt immer stärker die <b>digitale</b> Kompetenz.
${KA('Welche Kompetenzen benötigt eine moderne Führungskraft? Erläutern Sie diese kurz.','<b>Fachkompetenz</b>: Kenntnisse des jeweiligen Fachgebiets. <b>Methodenkompetenz</b>: Probleme systematisch analysieren und Lösungen entwickeln. <b>Sozialkompetenz</b>: mit anderen Menschen erfolgreich zusammenarbeiten. <b>Selbstkompetenz</b>: Selbstreflexion, Selbststeuerung und persönliche Weiterentwicklung. Zusätzlich gewinnt <b>digitale Kompetenz</b> an Bedeutung.')}`,
b_strat:`
<h3>🎯 Worum geht's – und wozu?</h3>Bevor ein Unternehmen eine Strategie wählt, klärt es, <b>wofür es steht</b> (Werte), <b>warum es existiert</b> (Mission) und <b>wohin es will</b> (Vision). Die Strategie zeigt dann den Weg dorthin.
<h3>🛠️ Vision oder Mission?</h3>Achte auf die Zeit: Die <b>Vision</b> beschreibt die <b>Zukunft</b> („werden“, „bis 2035“, „führender Anbieter“). Die <b>Mission</b> beschreibt das <b>Heute</b> („wir ermöglichen“, „wir bieten“, Nutzen für Kunden). Ein einzelnes Wort wie „Fairness“ ist ein <b>Wert</b>.
<h3>🧠 Strategie</h3>Wo konkurrieren wir, wie gewinnen wir dort? Langfristig, teuer, unsicher. Erfolg braucht Strategie + Organisation + Ressourcen + Umsetzung + Kontrolle.
${KA('Was ist der Unterschied zwischen Vision und Mission? Erläutern Sie zusätzlich die Bedeutung von Unternehmenswerten.','Die <b>Vision</b> beschreibt ein gewünschtes Zukunftsbild („Wo wollen wir langfristig hin?“), z. B. „Wir wollen Europas führender Anbieter nachhaltiger Mobilitätslösungen werden.“ Sie gibt Orientierung und motiviert.<br>Die <b>Mission</b> beschreibt den aktuellen Zweck („Warum existieren wir und welchen Nutzen schaffen wir?“), z. B. „Wir ermöglichen Menschen eine flexible, sichere und klimafreundliche Mobilität.“<br><b>Werte</b> sind Grundprinzipien für das Verhalten (Qualität, Fairness, Nachhaltigkeit …). Zusammen bilden Vision, Mission und Werte den normativen Rahmen der Strategie.')}`,
}).forEach(([id,h])=>BWL_TOPICS.find(t=>t.id===id).lern=h);
