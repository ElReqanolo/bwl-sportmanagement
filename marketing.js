// ===== Marketing: Zusammenfassung (7P, Multisensorik, Werbekonzept, PLZ, People, Promotion, Absatzmarkt, Betriebe) =====
// nutzt ri, pick, shuffle, mc, mcq, QB, G, SUBJ aus index.html sowie cls und KA aus bwl.js

const M_7P=[['Product','Produktpolitik'],['Price','Konditionen- und Preispolitik'],['Place','Distributionspolitik'],['Promotion','Kommunikationspolitik'],['People','Personal'],['Physical Environment','Verkaufsraum'],['Process','Dienstleistungsprozesse']];
const M_PLZ=[['Entwicklung','Noch keine Verkaufserlöse, aber erhebliche Kosten'],['Einführung','Absatz wächst langsam, noch keine Gewinne wegen hoher Einführungskosten'],['Wachstum','Schnelle Akzeptanz, Absatz steigt deutlich, Gewinne werden erzielt (Break-even)'],['Reife','Wachstum verlangsamt sich, fast alle potenziellen Kunden haben gekauft, Gewinne unter Druck, Marketingausgaben steigen wieder'],['Degeneration','Absatz geht zurück, Gewinne fallen, Produkt läuft aus oder wird ersetzt (oder Relaunch)']];
const M_WK=['Werbeobjekt','Werbesubjekt','Werbeziele','Werbebotschaft','Werbemedien','Werbeperiode','Werbeort','Werbebudget','Werbeerfolgskontrolle'];

// Produktlebenszyklus als SVG (eigene Zeichnung nach dem Skript)
const PLZ_SVG=`<svg viewBox="0 0 520 260" style="width:100%;max-width:560px;display:block;margin:.6rem 0" role="img" aria-label="Produktlebenszyklus: Umsatz und Gewinn über die Phasen Einführung, Wachstum, Reife, Sättigung, Degeneration">
<line x1="40" y1="200" x2="510" y2="200" stroke="currentColor"/><line x1="40" y1="20" x2="40" y2="245" stroke="currentColor"/>
<text x="500" y="216" font-size="11" fill="currentColor" text-anchor="end">Zeit</text><text x="46" y="28" font-size="11" fill="currentColor">Umsatz / Gewinn (€)</text>
${[134,228,322,416].map(x=>`<line x1="${x}" y1="30" x2="${x}" y2="245" stroke="currentColor" stroke-dasharray="3 4" opacity=".4"/>`).join('')}
${[['Einführung',87],['Wachstum',181],['Reife',275],['Sättigung',369],['Degeneration',463]].map(([t,x],i)=>`<text x="${x}" y="240" font-size="11" text-anchor="middle" fill="currentColor"><tspan font-weight="700">${['I','II','III','IV','V'][i]}</tspan> ${t}</text>`).join('')}
<path d="M40 198 C 100 196, 130 170, 180 120 S 270 40, 320 40 S 420 70, 460 140 S 500 195, 505 198" fill="none" stroke="#e8a200" stroke-width="3"/>
<path d="M40 235 C 90 232, 110 215, 140 200 S 230 120, 290 112 S 390 130, 440 175 S 495 215, 505 220" fill="none" stroke="#2f9e44" stroke-width="3"/>
<circle cx="140" cy="200" r="6" fill="none" stroke="#d6336c" stroke-width="2"/><text x="150" y="215" font-size="10" fill="#d6336c">Break-even</text>
<text x="300" y="34" font-size="12" font-weight="700" fill="#e8a200">Umsatz</text><text x="270" y="104" font-size="12" font-weight="700" fill="#2f9e44">Gewinn</text></svg>`;

Object.assign(QB,{
m_mix:[
 ['Welche <b>7 P</b> gehören zum erweiterten Marketing-Mix?','Product, Price, Place, Promotion, People, Physical Environment, Process',['Product, Price, Place, Promotion, Profit, Partner, Planning','Product, Price, Place, Promotion, People, Planet, Profit','Product, Price, Packaging, Promotion, People, Process, Profit'],'Die klassischen 4 P plus 3 P für Dienstleistungen/Handel.'],
 ['Wofür steht <b>Place</b>?','Distributionspolitik',['Preispolitik','Verkaufsraum','Standortsteuer'],'Wie kommt das Produkt zum Kunden?'],
 ['Wofür steht <b>Physical Environment</b>?','Verkaufsraum (physisches Umfeld)',['Umweltschutzpolitik','Distributionspolitik','Personal'],'Gestaltung der Räume, in denen die Leistung erbracht wird.'],
 ['Wofür steht <b>Process</b>?','Dienstleistungsprozesse – der Vorgang der Leistungserstellung',['Produktionsprozess in der Fabrik','Gerichtsverfahren','Preisfindung'],'Wie läuft die Dienstleistung für den Kunden ab?'],
 ['Wofür steht <b>Price</b>?','Konditionen- und Preispolitik',['Produktpolitik','Preisausschreiben','Kommunikationspolitik'],'Neben dem Preis auch Rabatte, Zahlungs- und Lieferbedingungen.'],
 ['Wofür steht <b>Promotion</b>?','Kommunikationspolitik',['Beförderung von Mitarbeitern','Distributionspolitik','Verkaufsraum'],''],
 ['Welche drei P kommen zu den klassischen 4 P hinzu?','People, Physical Environment, Process',['Profit, Planet, People','Partner, Planning, Packaging','Product, Price, Place'],'Besonders wichtig bei Dienstleistungen und im Handel.'],
 ['Was sollte man beim Marketing-Mix laut Skript immer wieder berücksichtigen?','Die unterschiedlichen Perspektiven, z. B. Kunde, Anbieter, Hersteller, Händler',['Nur die Sicht des Herstellers','Nur die Sicht des Staates','Nur die Sicht der Konkurrenz'],''],
],
m_sinne:[
 ['Wie viel Prozent der vom Gehirn verarbeiteten Informationen werden über das <b>Auge</b> aufgenommen?','ca. 80 %',['ca. 10 %','ca. 50 %','ca. 1–4 %'],'Sehen ist der dominante Sinn.'],
 ['Wie schnell verarbeitet das Gehirn ein Bild (laut MIT)?','rund 13 Millisekunden',['rund 1 Sekunde','rund 130 Millisekunden','rund 3 Sekunden'],''],
 ['Welchen Anteil an den Informationen trägt das <b>Hören</b> bei?','rund 10 % (zusammen mit Sehen ca. 90 %)',['rund 80 %','rund 1–4 %','rund 50 %'],'Hören ist der zweitdominante Sinn.'],
 ['Welchen Anteil hat das <b>Riechen</b>?','1–4 %',['ca. 10 %','ca. 80 %','ca. 30 %'],'Aber: Geruch ist eng mit dem Gedächtnis verbunden (Nostalgie).'],
 ['Was ist <b>Sonic Branding</b>?','Akustische Markenführung, z. B. Jingles oder ein Erkennungssound (Bsp.: AIDA)',['Werbung nur im Radio','Lautstärke im Laden erhöhen','Ein Logo in Schallplattenform'],''],
 ['Was beschreibt der <b>Endowment- bzw. Besitztumseffekt</b>?','Wer ein Produkt anfasst und ausprobiert, schätzt es höher ein und ist eher bereit, es zu kaufen',['Wer viel besitzt, kauft weniger','Teure Produkte werden seltener angefasst','Kunden kaufen nur, was sie schon besitzen'],'Darum: Fühlen erhöht Kaufchancen und Zahlungsbereitschaft.'],
 ['Welche Geschmacksrichtungen gibt es im engeren Sinn?','süß, sauer, salzig, bitter und umami',['süß, sauer, scharf, bitter','süß, salzig, fettig, frisch','nur süß und salzig'],'Umami = herzhaft.'],
 ['Womit ist der <b>Geschmackssinn</b> laut Skript eng verbunden?','Mit Markentreue (sowie Glücksempfinden und Geselligkeit)',['Mit der Preisgestaltung','Mit dem Logo','Mit der Rechtsform'],'Beispiel: IKEA-Restaurant.'],
 ['Welche drei Schritte gehören zum Konzipieren <b>multisensorischer Erlebnisse</b>?','Schlüsselziele festlegen, multisensorische Touchpoints ermitteln, multisensorische Erlebnisse bieten',['Preis senken, Werbung schalten, Umsatz messen','Logo entwerfen, Laden mieten, Personal einstellen','Analyse, Planung, Kontrolle'],''],
 ['Was sollte man bei multisensorischen Erlebnissen <b>vermeiden</b>?','Sensorische Überfrachtung',['Ein Narrativ','Kohärente Reize','Touchpoints am Point of Sale'],'Reize sollen stimmig (kohärent) zum Narrativ passen.'],
 ['Was ist ein Beispiel für einen <b>multisensorischen Touchpoint</b>?','Point of Sale, Pop-up-Aktivierung oder die digitale Welt',['Die Bilanz','Das Handelsregister','Der Arbeitsvertrag'],''],
],
m_werbung:[
 ['Was ist das <b>Werbeobjekt</b>?','Das Produkt bzw. die Leistung, für die geworben wird',['Die Zielgruppe','Das Werbebudget','Die Plakatwand'],''],
 ['Was ist das <b>Werbesubjekt</b>?','Die Zielgruppe',['Das beworbene Produkt','Der Werbeslogan','Der Werbezeitraum'],'Stichwort: Streuverluste vermeiden.'],
 ['Was sind <b>Streuverluste</b>?','Werbekontakte mit Personen, die nicht zur Zielgruppe gehören',['Kosten für Werbegeschenke','Verlorene Prospekte im Briefkasten','Rabatte für Großkunden'],'Darum muss das Werbesubjekt genau bestimmt werden.'],
 ['Was ist der Unterschied zwischen <b>Werbeträger und Werbemittel</b>?','Werbeträger = Medium, das transportiert (z. B. Social-Media-Plattform), Werbemittel = konkrete Form der Botschaft (z. B. Video, Reel, TikTok-Ad)',['Werbeträger = Botschaft, Werbemittel = Plattform','Beides bedeutet dasselbe','Werbeträger = Budget, Werbemittel = Zeitraum'],'Zusammen: Werbemedien.'],
 ['Was legt der <b>Werbeort</b> fest?','Die räumliche Abgrenzung bzw. das Gebiet der Werbung',['Die Adresse der Werbeagentur','Den Ort der Produktion','Das Werbemittel'],''],
 ['Was ist die <b>Werbebotschaft</b>?','Inhalt und Aussage der Werbung (z. B. ein Slogan)',['Die Zielgruppe','Das Budget','Die Erfolgskontrolle'],'Bsp.: „Speedcat Ballet OG moves effortlessly between worlds“.'],
 ['Welcher Schritt steht im Werbekonzept am <b>Ende</b>?','Werbeerfolgskontrolle',['Werbeobjekt','Werbebotschaft','Werbeperiode'],'Z. B. monatlich oder vierteljährlich Verkaufszahlen prüfen.'],
 ['Im Puma-Beispiel ist die Zielgruppe „Frauen, 15–30 Jahre, modisch, trendbewusst“. Welches Element ist das?','Werbesubjekt',['Werbeobjekt','Werbeziel','Werbeperiode'],''],
 ['Im Puma-Beispiel heißt es: „Jan 2025 – Herbst 2026“. Welches Element ist das?','Werbeperiode',['Werbeort','Werbebudget','Werbebotschaft'],''],
],
m_plz:[
 ['Was stellt der <b>Produktlebenszyklus</b> dar?','Den Verlauf von Absatz/Umsatz und Gewinn bzw. Verlust eines Produkts über die Zeit',['Die Haltbarkeit eines Produkts','Die Lieferkette eines Produkts','Die Garantiezeit'],''],
 ['In welcher Phase entstehen <b>keine Verkaufserlöse</b>, aber erhebliche Kosten?','Entwicklung',['Einführung','Wachstum','Reife'],''],
 ['In welcher Phase wächst der Absatz <b>langsam</b> und es gibt noch keine Gewinne?','Einführung (Markteinführung)',['Wachstum','Reife','Degeneration'],'Die Einführung verursacht hohe Kosten.'],
 ['In welcher Phase steigt der Absatz <b>deutlich</b> und es werden erstmals Gewinne erzielt?','Wachstum',['Einführung','Reife','Degeneration'],'Hier liegt typischerweise der Break-even-Punkt.'],
 ['In welcher Phase haben <b>fast alle potenziellen Kunden gekauft</b> und die Marketingausgaben steigen wieder?','Reife',['Wachstum','Einführung','Entwicklung'],'Man verteidigt das Produkt gegen Konkurrenz und Imitationen.'],
 ['Was passiert in der <b>Degenerationsphase</b>?','Absatz und Gewinne gehen zurück; das Produkt läuft aus oder wird durch einen Nachfolger ersetzt',['Der Absatz steigt am stärksten','Es gibt noch keine Erlöse','Das Produkt wird erst eingeführt'],'Alternative: Relaunch.'],
 ['Was bezeichnet der <b>Break-even-Punkt</b> im Produktlebenszyklus?','Den Punkt, an dem der Gewinn von negativ zu positiv wechselt (Gewinnschwelle)',['Den höchsten Umsatz','Das Ende des Produkts','Den Beginn der Entwicklung'],''],
 ['Was ist ein <b>Relaunch</b>?','Eine Neuauflage/Überarbeitung des Produkts, um den Umsatzrückgang in der Degeneration aufzuhalten',['Die erste Markteinführung','Der Verkauf an einen Konkurrenten','Die Einstellung der Produktion'],''],
 ['Womit ist der Produktlebenszyklus laut Skript außerdem verbunden?','Mit dem Unterschied zwischen Verkäufer- und Käufermarkt',['Mit der Rechtsform','Mit der Steuerklasse','Mit dem Arbeitsrecht'],''],
],
m_people:[
 ['Warum widmet das Handelsmarketing dem Faktor <b>Personal</b> besondere Aufmerksamkeit?','Wegen seiner hohen Erfolgsrelevanz – nach den Wareneinstandskosten oft der zweitgrößte Kostenblock',['Weil Personal gesetzlich das wichtigste P ist','Weil Personal keine Kosten verursacht','Weil Discounter besonders viel Personal haben'],''],
 ['Was ist ein Beispiel für eine <b>personalextensive</b> Betriebsform?','Discounter',['Fachgeschäft mit Beratung','Boutique','Autohaus'],'Wenig Personal, wenig Beratung.'],
 ['Welche Aufgabe ist eine <b>dispositive</b> (führende) Aufgabe?','Finanzierung',['Kommissionieren','Lagern','Regale auffüllen'],'Dispositiv: Investition, Finanzierung, Rechnungswesen, Steuern, Datenverarbeitung, Personalführung, Arbeitsrecht.'],
 ['Wovon hängt die <b>Quantität</b> des Faktors Personal ab?','Vom Mengengerüst der Handelsware und der Anzahl der Kunden',['Von der Komplexität der Handelsgüter','Von der Rechtsform','Vom Logo'],'Je höher das Dienstleistungsspektrum, umso mehr Personal.'],
 ['Wovon hängt die <b>Qualität</b> des Faktors Personal ab?','Von der Komplexität der Handelsgüter (z. B. Getränkekisten vs. teure Maschine)',['Von der Anzahl der Kunden','Vom Mengengerüst der Ware','Von der Ladenöffnungszeit'],''],
 ['Welche Tätigkeit gehört zur <b>ausführenden</b> Arbeit im Handel?','Transport',['Investition','Personalführung','Rechnungswesen'],'Ausführend: Manipulation, Transport, Lagerung, Wartung, Reparatur, sonstige materielle Vorgänge.'],
 ['Welches Personal passt zur Tätigkeit <b>Lagerung</b>?','Lageristen',['Fahrer','Kundendienst-Techniker','Kommissionierer'],''],
 ['Welches Personal passt zur Tätigkeit <b>Reparatur/Wartung</b>?','Kundendienst-Techniker',['Lageristen','Fahrer','Inventurhilfen'],''],
 ['Was beschreibt das P <b>Process</b>?','Den Dienstleistungserstellungsprozess – den Vorgang der Leistungserstellung',['Den Gerichtsprozess','Die Werbekampagne','Die Preiskalkulation'],''],
],
m_promo:[
 ['Was ist die <b>Aufgabe</b> der Kommunikationspolitik?','Die planmäßige Gestaltung und Übermittlung von Informationen, die Wissen, Einstellungen, Erwartungen und Verhalten der Adressaten im Sinne der Unternehmensziele beeinflussen',['Die Festlegung der Preise','Die Auswahl der Vertriebswege','Die Einstellung von Personal'],''],
 ['Was ist das <b>Ziel</b> der Kommunikationspolitik?','Informationen über Produkte und Unternehmen an Kunden und Öffentlichkeit übermitteln, um gute Voraussetzungen (z. B. Markttransparenz) zur Bedürfnisbefriedigung zu schaffen',['Möglichst hohe Preise durchsetzen','Konkurrenten vom Markt verdrängen','Lagerkosten senken'],''],
 ['Wozu sollen Botschaften der Kommunikationspolitik laut Skript geeignet sein?','Absatzwiderstände zu überwinden',['Produktionskosten zu senken','Steuern zu sparen','Mitarbeiter zu entlassen'],''],
 ['Was kennzeichnet <b>informierende</b> Werbung?','Angaben zu Produkteigenschaften, Preis, Bedienung, Service, Bezugsquelle',['Erzeugung einer positiven Einstellung durch Animation','Nur Musik ohne Inhalt','Werbung ausschließlich für Mitarbeiter'],''],
 ['Was kennzeichnet <b>aktivierende</b> Werbung?','Animation: positive Einstellung erzeugen, Nachfrager sollen den Wunsch verspüren, das Produkt zu besitzen',['Technische Daten und Preise auflisten','Bedienungsanleitung erklären','Bezugsquellen nennen'],''],
 ['Welches P ist die <b>Kommunikationspolitik</b>?','Promotion',['Place','Price','Process'],''],
],
m_markt:[
 ['Welche <b>Akteure</b> gibt es auf dem Absatzmarkt?','Anbieter, Nachfrager, Konkurrenten, staatliche Einrichtungen, Interessenvertretungen',['Nur Anbieter und Nachfrager','Nur Hersteller und Händler','Nur Staat und Banken'],'Interessenvertretung z. B. Naturschutzverbände.'],
 ['Was steht an der Spitze des Dreiecks im <b>Absatzmarkt-Modell</b>?','Die Bedürfnisse der Nachfrager',['Das eigene Angebot','Das Angebot der Konkurrenten','Der Staat'],'Unten: eigenes Angebot und Angebot der Konkurrenten.'],
 ['Was ist <b>Benchmarking</b>?','Vergleichen, was die Konkurrenz macht, und daraus lernen',['Preise mit der Konkurrenz absprechen','Ein Sportwettbewerb','Eine Steuerprüfung'],''],
 ['Wodurch ist ein <b>Verkäufermarkt</b> gekennzeichnet?','Nachfrage > Angebot (Nachfrageüberhang), Knappheitswirtschaft',['Angebot > Nachfrage','Überflussgesellschaft','Engpass im Absatz'],'Nachfrager sind aktiver als Anbieter.'],
 ['Wodurch ist ein <b>Käufermarkt</b> gekennzeichnet?','Angebot > Nachfrage (Angebotsüberhang), Überflussgesellschaft',['Nachfrage > Angebot','Knappheitswirtschaft','Engpass in der Produktion'],'Anbieter sind aktiver als Nachfrager.'],
 ['Wo liegt der <b>Engpass</b> im Käufermarkt?','Im Absatz',['In der Beschaffung','In der Produktion','Beim Personal'],'Im Verkäufermarkt: Beschaffung und/oder Produktion.'],
 ['Was ist die primäre Anstrengung im <b>Käufermarkt</b>?','Nachfrage wecken und Präferenzen für das eigene Angebot schaffen',['Produktionskapazitäten rationell erweitern','Preise erhöhen','Werbung einstellen'],'Darum ist Marketing im Käufermarkt so wichtig.'],
 ['Was ist die primäre Anstrengung im <b>Verkäufermarkt</b>?','Rationelle Erweiterung der Beschaffungs- und Produktionskapazität',['Nachfrage wecken','Präferenzen schaffen','Werbung verstärken'],''],
],
m_betrieb:[
 ['Wie unterscheiden sich Betriebe nach dem <b>Betriebsziel</b>?','Erwerbswirtschaftliche Betriebe (Unternehmen) müssen sich selbst erhalten; Non-Profit-Betriebe verfolgen soziale, kulturelle oder ökologische Ziele und werden erhalten',['Große und kleine Betriebe','Private und staatliche Betriebe nach Steuerklasse','Betriebe mit und ohne Website'],''],
 ['Welcher Betrieb ist ein <b>Non-Profit-Betrieb</b>?','Ein gemeinnütziger Sportverein',['Eine Sportartikel-AG','Ein Fitnessstudio einer Kette','Ein Sportwettenanbieter'],'Verfolgt soziale Ziele und wird erhalten (Beiträge, Förderung).'],
 ['In welche zwei Gruppen teilt man Betriebe nach der <b>Art der erstellten Leistung</b>?','Sachleistungsbetriebe und Dienstleistungsbetriebe',['Handels- und Bankbetriebe','Profit und Non-Profit','Große und kleine Betriebe'],''],
 ['Welcher Betrieb ist ein <b>Sachleistungsbetrieb</b>?','Produktionsmittelbetrieb',['Handelsbetrieb','Bankbetrieb','Versicherungsbetrieb'],'Sachleistung: Rohstoffgewinnung, Produktionsmittel, Verbrauchsgüter.'],
 ['Welcher Betrieb ist ein <b>Dienstleistungsbetrieb</b>?','Handelsbetrieb',['Rohstoffgewinnungsbetrieb','Verbrauchsgüterbetrieb','Produktionsmittelbetrieb'],'Dienstleistung: Handel, Bank, Verkehr, Versicherung, Sonstige.'],
 ['Eine Online-Steuererklärung einer <b>Privatperson</b> ist …','Consumer-to-Administration (C2A)',['Business-to-Administration (B2A)','Consumer-to-Consumer (C2C)','Administration-to-Consumer (A2C)'],''],
 ['Eine <b>Auktionsplattform</b> zwischen Privatleuten ist …','Consumer-to-Consumer (C2C)',['Business-to-Consumer (B2C)','Consumer-to-Business (C2B)','Business-to-Business (B2B)'],''],
 ['Eine Bestellung eines Unternehmens bei einem Zulieferer per <b>EDI</b> ist …','Business-to-Business (B2B)',['Business-to-Consumer (B2C)','Administration-to-Business (A2B)','Consumer-to-Business (C2B)'],''],
 ['Die Auszahlung von <b>Arbeitslosengeld</b> ist …','Administration-to-Consumer (A2C)',['Consumer-to-Administration (C2A)','Business-to-Consumer (B2C)','Administration-to-Administration (A2A)'],''],
 ['Eine <b>Jobbörse</b> mit Anzeigen von Arbeitsuchenden ist …','Consumer-to-Business (C2B)',['Business-to-Consumer (B2C)','Consumer-to-Consumer (C2C)','Business-to-Business (B2B)'],'Der Consumer bietet (seine Arbeitskraft), das Business fragt nach.'],
],
});
for(const k of Object.keys(QB).filter(k=>k.startsWith('m_')))G['q_'+k]=()=>mcq(k);

const M_SINN={
 'Sehen':['Fassade, Logo und optische Gestaltung erzeugen den ersten Eindruck','Form, Farbe und Bilder auf der Verpackung','Eine Wahrnehmung von Form und Funktion auslösen'],
 'Hören':['Ein Jingle macht die Marke wiedererkennbar','Langsame Musik verändert die Zeitwahrnehmung im Laden','Klassische Musik signalisiert hohe Qualität'],
 'Riechen':['Eine Bäckerei-Werbetafel verströmt den Duft frischer Brötchen','Ein typischer Raumduft im Hotel-Foyer','Ein Duft weckt nostalgische Erinnerungen'],
 'Fühlen':['Kunden dürfen den Laufschuh anprobieren','Das Gewicht eines Smartphones signalisiert Qualität','Ein weicher Stoff vermittelt Emotionen'],
 'Schmecken':['Kostproben im Supermarkt','Das IKEA-Restaurant mit Köttbullar','Ein typischer Geschmack stärkt die Markentreue'],
};
const M_WK_EX={
 'Werbeobjekt':['Puma Speedcat Ballet (der Schuh)','Die neue Saison-Dauerkarte des Vereins','Ein neuer Proteinriegel'],
 'Werbesubjekt':['Frauen, 15–30 Jahre, modisch, trendbewusst','Familien mit Kindern aus der Region','Ambitionierte Hobbyläufer'],
 'Werbeziele':['Verbindung von Sportschuh und Ballet-Core, neue Kundinnen erreichen','Bekanntheit der Marke um 20 % steigern','500 neue Mitglieder gewinnen'],
 'Werbebotschaft':['„Speedcat Ballet OG moves effortlessly between worlds“','„Dein Verein. Deine Familie.“','„Mehr Power für dein Training“'],
 'Werbemedien':['Social Media als Werbeträger, Reels und TikTok-Videos als Werbemittel','Online-Shops mit Werbebannern','Plakate an Werbesäulen'],
 'Werbeperiode':['Januar 2025 bis Herbst 2026','Die vier Wochen vor Saisonstart','Von Black Friday bis Weihnachten'],
 'Werbeort':['Nur im Großraum München','Deutschland, Österreich und Schweiz','Im Umkreis von 20 km um das Stadion'],
 'Werbebudget':['250.000 € für die gesamte Kampagne','10 % des geplanten Umsatzes','5.000 € pro Monat für Social Ads'],
 'Werbeerfolgskontrolle':['Monatlich die Verkaufszahlen anschauen','Klickrate und Reichweite der Reels auswerten','Umfrage zur Markenbekanntheit nach der Kampagne'],
};
const M_TRAEGER={
 'Werbeträger':['Instagram','TikTok','Werbesäule','Zeitschrift','Online-Shop (z. B. Zalando)','Fernsehsender','Stadionbande'],
 'Werbemittel':['Reel','TikTok-Ad','Plakat','Werbebanner','Anzeige','Werbespot','Video'],
};
const M_PDISP={
 'dispositive (führende) Aufgabe':['Investition','Finanzierung','Rechnungswesen','Steuern','Datenverarbeitung','Personalführung','Arbeitsrecht'],
 'ausführende Arbeit':['Manipulation der Ware','Transport','Lagerung','Wartung','Reparatur','Kommissionieren'],
};
const M_WERBEART={
 'informierende Werbung':['Prospekt mit Preis und technischen Daten des Laufbands','„Jetzt in allen Filialen erhältlich – Öffnungszeiten 8–20 Uhr“','Erklärvideo zur Bedienung der Fitness-App','Hinweis auf 3 Jahre Garantie und kostenlosen Service'],
 'aktivierende Werbung':['Emotionaler Spot mit jubelnden Fans und Gänsehautmusik','Influencerin zeigt, wie cool sie im neuen Outfit aussieht','„Sei dabei, wenn Geschichte geschrieben wird!“','Bilder von glücklichen Menschen am Strand mit dem Produkt'],
};
const M_MARKT={
 'Verkäufermarkt':['Nachfrage > Angebot','Nachfrageüberhang','Knappheitswirtschaft','Engpass in Beschaffung/Produktion','Nachfrager aktiver als Anbieter','Produktionskapazitäten rationell erweitern'],
 'Käufermarkt':['Angebot > Nachfrage','Angebotsüberhang','Überflussgesellschaft','Engpass im Absatz','Anbieter aktiver als Nachfrager','Nachfrage wecken und Präferenzen schaffen'],
};
const M_LEIST={
 'Sachleistungsbetrieb':['Rohstoffgewinnungsbetrieb (z. B. Bergwerk)','Produktionsmittelbetrieb (z. B. Maschinenbauer)','Verbrauchsgüterbetrieb (z. B. Getränkehersteller)','Sportschuh-Fabrik'],
 'Dienstleistungsbetrieb':['Handelsbetrieb (z. B. Sporthändler)','Bankbetrieb','Verkehrsbetrieb (z. B. Busunternehmen)','Versicherungsbetrieb','Fitnessstudio'],
};
const M_TX=[['C2C','Consumer-to-Consumer','Auktionsplattformen, Internet-Kleinanzeigenmarkt'],['C2B','Consumer-to-Business','Jobbörsen mit Anzeigen von Arbeitsuchenden'],['C2A','Consumer-to-Administration','Online-Steuererklärung von Privatpersonen (Einkommensteuer)'],
 ['B2C','Business-to-Consumer','Shopping Mall, Electronic Retailing (Online-Shop)'],['B2B','Business-to-Business','Bestellung bei einem Zulieferer per EDI, unternehmensübergreifende Netzwerke'],['B2A','Business-to-Administration','Online-Steuererklärung von Unternehmen (Umsatzsteuer, Lohnsteuer)'],
 ['A2C','Administration-to-Consumer','Abwicklung von Unterstützungsleistungen (Arbeitslosengeld)'],['A2B','Administration-to-Business','Beschaffungsmaßnahmen öffentlicher Institutionen im Internet'],['A2A','Administration-to-Administration','Transaktionen zwischen öffentlichen Institutionen im In- und Ausland (z. B. Zoll)']];

Object.assign(G,{
m7p(){const i=ri(0,6),[e,d]=M_7P[i],o=shuffle(M_7P.filter((_,j)=>j!==i)).slice(0,3),sol='Die 7 P: '+M_7P.map(([a,b])=>a===e?`<b>${a} = ${b}</b>`:`${a} = ${b}`).join(' · ');
 return Math.random()<.5?mc(`Was bedeutet das P <b>${e}</b>?`,d,o.map(x=>x[1]),sol):mc(`Welches P steht für <b>${d}</b>?`,e,o.map(x=>x[0]),sol)},
mSinn(){return cls(M_SINN,it=>`Multisensorisches Marketing: Welcher Sinn wird angesprochen? <b>${it}</b>`)},
mWk(){return cls(M_WK_EX,it=>`Werbekonzept: Welches Element ist das? <b>${it}</b>`,k=>`Richtig: <b>${k}</b>. Reihenfolge: ${M_WK.map((x,i)=>x===k?`<b>${i+1}. ${x}</b>`:`${i+1}. ${x}`).join(' · ')}`)},
mWkNext(){const i=ri(0,M_WK.length-2),r=M_WK[i+1],w=shuffle(M_WK.filter((_,j)=>j!==i&&j!==i+1)).slice(0,3);
 return mc(`Werbekonzept: Welcher Schritt folgt auf <b>${M_WK[i]}</b>?`,r,w,M_WK.map((x,j)=>j===i+1?`<b>${j+1}. ${x}</b>`:`${j+1}. ${x}`).join(' → '))},
mTraeger(){return cls(M_TRAEGER,it=>`Werbeträger oder Werbemittel? <b>${it}</b>`,()=>'Werbeträger = Medium/Ort, der die Werbung transportiert. Werbemittel = die konkrete Gestaltungsform (Video, Banner, Plakat).')},
mPlz(){const i=ri(0,4),[p,d]=M_PLZ[i],o=shuffle(M_PLZ.filter((_,j)=>j!==i)).slice(0,3),sol=M_PLZ.map(([a],j)=>j===i?`<b>${j+1}. ${a}</b>`:`${j+1}. ${a}`).join(' → ');
 return Math.random()<.6?mc(`Produktlebenszyklus: Welche Phase ist das? <b>${d}</b>`,p,o.map(x=>x[0]),sol):mc(`Was kennzeichnet die Phase <b>${p}</b>?`,d,o.map(x=>x[1]),sol)},
mPlzNext(){const i=ri(0,3),r=M_PLZ[i+1][0],w=M_PLZ.filter((_,j)=>j!==i&&j!==i+1).map(x=>x[0]);
 return mc(`Welche Phase folgt im Produktlebenszyklus auf <b>${M_PLZ[i][0]}</b>?`,r,w,M_PLZ.map(([a],j)=>j===i+1?`<b>${a}</b>`:a).join(' → '))},
mDisp(){return cls(M_PDISP,it=>`People im Handel: Ist <b>${it}</b> eine dispositive Aufgabe oder ausführende Arbeit?`)},
mWerbeart(){return cls(M_WERBEART,it=>`Informierende oder aktivierende Werbung? <b>${it}</b>`,k=>k.startsWith('info')?'Informierend: Fakten zu Eigenschaften, Preis, Bedienung, Service, Bezugsquelle.':'Aktivierend: Animation – positive Einstellung, der Wunsch, das Produkt zu besitzen.')},
mMarkt(){return cls(M_MARKT,it=>`Verkäufer- oder Käufermarkt? <b>${it}</b>`)},
mLeist(){return cls(M_LEIST,it=>`Sachleistungs- oder Dienstleistungsbetrieb? <b>${it}</b>`)},
mTx(){const i=ri(0,8),[k,n,b]=M_TX[i],o=shuffle(M_TX.filter((_,j)=>j!==i)).slice(0,3);
 return mc(`Welche Transaktionsart liegt vor? <b>${b}</b>`,`${n} (${k})`,o.map(x=>`${x[1]} (${x[0]})`),'Erst der <b>Anbieter</b> der Leistung, dann der <b>Nachfrager</b>: '+n+'.')},
});

const MK_TOPICS=[
 {id:'m_mix',emo:'🧪',name:'Marketing-Mix & 7 P',gens:['m7p','m7p','q_m_mix','q_m_mix'],theory:`
<h3>❗ Die 7 P benennen</h3><table class="h">${M_7P.map(([a,b],i)=>`<tr><td><b>${a}</b>${i>3?' ➕':''}</td><td>${b}</td></tr>`).join('')}</table>
Die ersten 4 P sind der klassische Marketing-Mix, ➕ People, Physical Environment und Process ergänzen ihn für Dienstleistungen und Handel.
<h3>Process</h3>Dienstleistungserstellungsprozess = Vorgang der Leistungserstellung.
<h3>Perspektiven</h3>Immer die unterschiedlichen Sichtweisen berücksichtigen: Kunde, Anbieter, Hersteller, Händler.`,
  karten:[['Klausur: Benenne die 7 P des Marketing-Mix.','Product (Produktpolitik) · Price (Konditionen- und Preispolitik) · Place (Distributionspolitik) · Promotion (Kommunikationspolitik) · People (Personal) · Physical Environment (Verkaufsraum) · Process (Dienstleistungsprozesse)']]},
 {id:'m_sinne',emo:'👁️',name:'Multisensorisches Marketing',gens:['mSinn','mSinn','q_m_sinne','q_m_sinne'],theory:`
<h3>Die fünf Sinne</h3><table class="h"><tr><td><b>👁️ Sehen</b><br>ca. 80 %, ~13 ms</td><td>ersten Eindruck erzeugen (Fassade, Logo, Gestaltung, Verpackung: Form, Farbe, Bild) · Wahrnehmung von Form und Funktion · danach eine Berührung auslösen. Bsp.: Mastercard</td></tr>
<tr><td><b>👂 Hören</b><br>ca. 10 % (mit Sehen 90 %)</td><td>Sonic Branding/akustische Markenführung (z. B. AIDA), Jingles · Musiktempo beeinflusst Zeitwahrnehmung · Musikgenre sorgt für Qualitätswahrnehmung</td></tr>
<tr><td><b>👃 Riechen</b><br>1–4 %</td><td>Geruch + Gedächtnis = Nostalgie · duftende Werbetafeln (Aroma Billboards: Kaffee, Gebäck) · Raumduft zum Markenaufbau</td></tr>
<tr><td><b>✋ Fühlen</b></td><td>kein einzelnes Organ, viele Sinnesnerven der Haut · Form, Beschaffenheit, Gewicht, Temperatur · Endowment-/Besitztumseffekt: Anfassen erhöht Zahlungsbereitschaft · Qualitätswahrnehmung · Emotionen übertragen</td></tr>
<tr><td><b>👅 Schmecken</b></td><td>süß, sauer, salzig, bitter, umami; wirkt mit den anderen Sinnen zusammen · Bsp. IKEA · eng mit Markentreue verbunden · Glücksgefühle, Geselligkeit · Anosmie nach COVID-19</td></tr></table>
<h3>Multisensorische Erlebnisse konzipieren</h3>1. <b>Schlüsselziele festlegen</b> (Marken aufbauen, Gefühle hervorrufen, Umsatz steigern)<br>2. <b>Touchpoints ermitteln</b> (Point of Sale, Pop-up-Aktivierung, digitale Welt)<br>3. <b>Erlebnisse bieten</b> (Narrativ festlegen, kohärente Reize, sensorische Überfrachtung vermeiden)`},
 {id:'m_werbung',emo:'📣',name:'Werbekonzept',gens:['mWk','mWk','mWkNext','mTraeger','q_m_werbung','q_m_werbung'],theory:`
<h3>❗ Werbekonzept – 9 Schritte (F. 211)</h3><ol>${['Werbeobjekt → Produkt','Werbesubjekt → Zielgruppe (Stichwort: Streuverluste)','Werbeziele','Werbebotschaft → Inhalt, Aussage','Werbemedien → Werbeträger (z. B. Social-Media-Plattformen) + Werbemittel (z. B. Videos, Reels, TikTok Ads)','Werbeperiode','Werbeort → räumliche Abgrenzung/Gebiet','Werbebudget','Werbeerfolgskontrolle'].map(x=>`<li>${x}</li>`).join('')}</ol>
<h3>Beispiel: Puma Speedcat Ballet</h3><table class="h"><tr><td>Objekt</td><td>Puma Speedcat Ballet</td></tr><tr><td>Zielgruppe</td><td>Frauen, 15–30 Jahre, modisch, trendbewusst</td></tr><tr><td>Ziele</td><td>Sportschuh mit Ballet-Core verbinden, neue Kundinnen erreichen</td></tr><tr><td>Botschaft</td><td>„Speedcat Ballet OG moves effortlessly between worlds“ (Slogan mit Bedeutung)</td></tr><tr><td>Periode</td><td>Jan 2025 – Herbst 2026</td></tr>
<tr><td>Medien</td><td>Videos (Insta-Reels, TikToks) → Social Media (Kooperation mit Popflex Active/Cassey Ho) · Werbebanner → Online-Shops (eigener Shop, Zalando) · Plakate → Geschäfte, Werbesäulen</td></tr><tr><td>Kontrolle</td><td>Verkaufszahlen monatlich/vierteljährlich</td></tr></table>`,
  karten:[['Klausur: Erstelle ein Werbekonzept für ein Produkt deiner Wahl.','Alle Schritte durchgehen: <b>Objekt</b> (Produkt) · <b>Subjekt</b> (Zielgruppe, präzise → wenig Streuverluste) · <b>Ziele</b> · <b>Botschaft</b> (Slogan + Bedeutung) · <b>Medien</b> (Werbemittel ↔ Werbeträger als Tabelle) · <b>Periode</b> · <b>Ort</b> · <b>Budget</b> · <b>Erfolgskontrolle</b> (z. B. Verkaufszahlen monatlich).']]},
 {id:'m_plz',emo:'📈',name:'Produktlebenszyklus',gens:['mPlz','mPlz','mPlzNext','q_m_plz','q_m_plz'],theory:`
<h3>❗ Produktlebenszyklus (F. 99)</h3>Verlauf von Absatz/Umsatz und Gewinn/Verlust über die Zeit.${PLZ_SVG}
<table class="h">${M_PLZ.map(([a,b],i)=>`<tr><td><b>${i+1}. ${a}</b></td><td>${b}</td></tr>`).join('')}</table>
In manchen Darstellungen kommt zwischen Reife und Degeneration noch die <b>Sättigung</b>; die Entwicklung wird dann vor Phase I gezeichnet (Designprozess, nur Kosten). In der Degeneration ist ein <b>Relaunch</b> möglich. Verbunden mit Verkäufer- und Käufermarkt.`,
  karten:[['Klausur: Beschreibe die Phasen des Produktlebenszyklus.','<b>Entwicklung</b>: nur Kosten, keine Erlöse · <b>Einführung</b>: Absatz wächst langsam, noch Verlust · <b>Wachstum</b>: Absatz steigt deutlich, erste Gewinne (Break-even) · <b>Reife</b>: Wachstum flacht ab, Gewinne unter Druck, Marketing steigt · <b>Degeneration</b>: Absatz und Gewinn sinken, Auslaufen, Nachfolger oder Relaunch.']]},
 {id:'m_people',emo:'🧑‍💼',name:'People & Process im Handel',gens:['mDisp','mDisp','q_m_people','q_m_people'],theory:`
<h3>People (F. 184–187) – Dienstleistungspersonal</h3>Im Handelsmarketing bekommt der Faktor Personal wegen seiner <b>hohen Erfolgsrelevanz</b> besondere Aufmerksamkeit: allgemeine Strukturveränderung · personalextensive Betriebsformen (z. B. <b>Discounter</b>) · nach den Wareneinstandskosten oft <b>2. größter Kostenblock</b>.
<h3>Dispositiv vs. ausführend</h3><b>Dispositive (führende) Aufgaben</b>: Investition, Finanzierung, Rechnungswesen, Steuern, Datenverarbeitung, Personalführung, Arbeitsrecht.<br><b>Ausführende Arbeit</b> (große Bandbreite): Manipulation, Transport, Lagerung, Wartung, Reparatur, sonstige materielle Vorgänge → Kommissionierer, Fahrer, Lageristen, Kundendienst-Techniker, Inventurhilfen.
<h3>Qualität & Quantität</h3><table class="h"><tr><td>Komplexität der Handelsgüter</td><td>→ <b>Qualität</b> des Personals (Getränkekisten vs. teure Maschine)</td></tr><tr><td>Mengengerüst der Ware + Anzahl der Kunden</td><td>→ <b>Quantität</b> des Personals</td></tr></table>
Je höher das Dienstleistungsspektrum, umso mehr Personal ist nötig.
<h3>Process</h3>Dienstleistungserstellungsprozess – der Vorgang der Leistungserstellung.`},
 {id:'m_promo',emo:'📢',name:'Promotion: Kommunikationspolitik',gens:['mWerbeart','mWerbeart','q_m_promo','q_m_promo'],theory:`
<h3>Aufgabe</h3>Planmäßige Gestaltung und Übermittlung von Informationen, die bei den Adressaten <b>Wissen, Einstellungen, Erwartungen und Verhaltensweisen</b> im Sinne der Unternehmensziele beeinflussen sollen.
<h3>Ziel</h3>Informationen über Produkte und Unternehmen an gegenwärtige und potenzielle Kunden und die interessierte Öffentlichkeit übermitteln → optimale Voraussetzungen (z. B. <b>Markttransparenz</b>, Entscheidungsgrundlagen) zur Bedürfnisbefriedigung. Botschaften sollen <b>Absatzwiderstände überwinden</b>.
<h3>Zwei Arten von Werbung</h3><table class="h"><tr><td><b>Informierend</b></td><td>Informationen: Produkteigenschaften, Preis, Bedienung, Service, Bezugsquelle …</td></tr><tr><td><b>Aktivierend</b></td><td>Animation: positive Einstellung erzeugen; Nachfrager sollen den Wunsch verspüren, das Produkt zu besitzen</td></tr></table>`},
 {id:'m_markt',emo:'🏪',name:'Absatzmarkt & Akteure',gens:['mMarkt','mMarkt','q_m_markt','q_m_markt'],theory:`
<h3>4.1 Akteure</h3>Anbieter · Nachfrager (→ Bedürfnisse) · Konkurrenten · staatliche Einrichtungen · Interessenvertretungen (z. B. Naturschutz)
<h3>Absatzmarkt-Dreieck</h3>Oben: <b>Bedürfnisse der Nachfrager</b> · unten links: <b>eigenes Angebot</b> · unten rechts: <b>Angebot der Konkurrenten</b>. <b>Benchmarking</b>: schauen und vergleichen, was die Konkurrenz macht.
<h3>Verkäufermarkt vs. Käufermarkt</h3><table class="h"><tr><td><b>Merkmal</b></td><td><b>Verkäufermarkt</b></td><td><b>Käufermarkt</b></td></tr>
<tr><td>Entwicklungsstadium</td><td>Knappheitswirtschaft</td><td>Überflussgesellschaft</td></tr>
<tr><td>Angebot/Nachfrage</td><td>Nachfrage &gt; Angebot (Nachfrageüberhang), Nachfrager aktiver</td><td>Angebot &gt; Nachfrage (Angebotsüberhang), Anbieter aktiver</td></tr>
<tr><td>Engpass</td><td>Beschaffung und/oder Produktion</td><td>Absatz</td></tr>
<tr><td>Primäre Anstrengung</td><td>Beschaffungs- und Produktionskapazität rationell erweitern</td><td>Nachfrage wecken, Präferenzen für das eigene Angebot schaffen</td></tr></table>`},
 {id:'m_betrieb',emo:'🏭',name:'Betriebsarten & Transaktionen',gens:['mLeist','mLeist','mTx','mTx','q_m_betrieb'],theory:`
<h3>Nach dem Betriebsziel</h3><b>Erwerbswirtschaftlich</b> (= Unternehmen): müssen sich selbst erhalten. <b>Non-Profit</b>: soziale, kulturelle und/oder ökologische Ziele – werden erhalten.
<h3>Nach der Art der erstellten Leistung</h3><b>Sachleistungsbetriebe</b>: Rohstoffgewinnung, Produktionsmittel, Verbrauchsgüter.<br><b>Dienstleistungsbetriebe</b>: Handels-, Bank-, Verkehrs-, Versicherungs-, sonstige Dienstleistungsbetriebe.
<h3>Anbieter × Nachfrager</h3><div style="overflow-x:auto;font-size:.85em"><table class="h"><tr><td><b>Anbieter ↓ / Nachfrager →</b></td><td><b>Consumer</b></td><td><b>Business</b></td><td><b>Administration</b></td></tr>
${['C','B','A'].map((a,i)=>`<tr><td><b>${['Consumer','Business','Administration'][i]}</b></td>${M_TX.slice(i*3,i*3+3).map(x=>`<td><b>${x[0]}</b>: ${x[2]}</td>`).join('')}</tr>`).join('')}</table></div>`},
];

SUBJ.marketing={emo:'📣',name:'Marketing',desc:'7 P, multisensorisches Marketing, Werbekonzept, Produktlebenszyklus, People, Promotion, Absatzmarkt, Betriebsarten',topics:()=>MK_TOPICS,
  card:`<div class="card" style="margin-bottom:1rem"><h3 style="margin:.2rem 0">🎯 Klausur-Schwerpunkte</h3>Laut deiner Zusammenfassung: <b>7 P benennen</b>, <b>Marketing-Mix & Multisensorik</b> (F. 55–65), <b>Werbekonzept</b> (F. 211, auch selbst eins erstellen), <b>Produktlebenszyklus</b> (F. 99), <b>People & Promotion</b> (F. 184–187), <b>Akteure & Absatzmarkt</b> (4.1) und <b>Process</b>.<div class="row"><button onclick="start('m_mix')">7 P</button><button onclick="start('m_werbung')">Werbekonzept</button><button onclick="start('m_plz')">Lebenszyklus</button><button onclick="start('m_markt')">Absatzmarkt</button></div></div>`,
  hint:'Alle Marketing-Aufgaben sind Auswahlfragen – die Zuordnungsaufgaben werden bei jedem Durchgang neu gemischt.'};

Object.entries({
m_mix:`
<h3>🎯 Worum geht's – und wozu?</h3>Der Marketing-Mix ist der <b>Werkzeugkasten</b> des Marketings. Jedes P ist ein Hebel, mit dem ein Unternehmen den Kunden erreicht. Für Sachgüter reichen oft die klassischen 4 P; für Dienstleistungen (Fitnessstudio, Event, Verein) kommen 3 weitere dazu, weil dort Menschen, Räume und Abläufe das Erlebnis prägen.
<h3>🛠️ Merkhilfe</h3><b>4 klassische P</b>: Was verkaufe ich (Product)? Zu welchem Preis (Price)? Wo/über welchen Weg (Place)? Wie spreche ich darüber (Promotion)?<br><b>3 Dienstleistungs-P</b>: Wer erbringt es (People)? Wo findet es statt (Physical Environment)? Wie läuft es ab (Process)?
<h3>⚠️ Typische Fehler</h3><b>Place</b> heißt nicht „Verkaufsraum“, sondern <b>Distribution</b> (Vertriebsweg). Der Verkaufsraum ist <b>Physical Environment</b>. <b>Promotion</b> ist die gesamte Kommunikationspolitik, nicht nur Rabattaktionen.
${KA('Benennen Sie die 7 P des Marketing-Mix.','<b>Product</b> (Produktpolitik), <b>Price</b> (Konditionen- und Preispolitik), <b>Place</b> (Distributionspolitik), <b>Promotion</b> (Kommunikationspolitik), <b>People</b> (Personal), <b>Physical Environment</b> (Verkaufsraum), <b>Process</b> (Dienstleistungsprozesse).')}`,
m_sinne:`
<h3>🎯 Worum geht's – und wozu?</h3>Menschen kaufen nicht nur mit dem Kopf. Wer <b>mehrere Sinne</b> gleichzeitig anspricht, erzeugt stärkere Erinnerungen und Gefühle und damit mehr Markenbindung und Umsatz.
<h3>🛠️ Den Sinn erkennen</h3>Frag einfach: <b>Womit</b> nimmt der Kunde das wahr? Logo, Farbe, Verpackung → Sehen. Musik, Jingle → Hören. Duft → Riechen. Anfassen, Gewicht, Stoff → Fühlen. Kostprobe → Schmecken.
<h3>🧠 Zahlen, die gern abgefragt werden</h3>Sehen ca. <b>80 %</b> (Bild in ~13 ms), Hören ca. <b>10 %</b> (zusammen 90 %), Riechen <b>1–4 %</b>.
<h3>🛠️ Ein Erlebnis planen</h3>Drei Schritte: <b>Ziele</b> (Marke, Gefühle, Umsatz) → <b>Touchpoints</b> (Laden, Pop-up, digital) → <b>Erlebnis</b> (Geschichte erzählen, Reize passen zusammen, nicht überfrachten). Denk dabei an alle Perspektiven: Kunde, Anbieter, Hersteller, Händler.
${KA('Erläutern Sie multisensorisches Marketing an einem Beispiel aus dem Sport.','Multisensorisches Marketing spricht mehrere Sinne gleichzeitig an, um Marken aufzubauen, Gefühle hervorzurufen und den Umsatz zu steigern. Bsp. <b>Sportartikel-Flagshipstore</b>: <b>Sehen</b>: auffällige Fassade und Schaufenster · <b>Hören</b>: energiegeladene Musik, eigener Marken-Sound · <b>Riechen</b>: frischer Raumduft · <b>Fühlen</b>: Schuhe auf einer Teststrecke ausprobieren (Besitztumseffekt) · <b>Schmecken</b>: Isodrink-Probe an der Kasse. Wichtig: ein stimmiges Narrativ und keine Reizüberflutung.')}`,
m_werbung:`
<h3>🎯 Worum geht's – und wozu?</h3>Ein Werbekonzept ist der <b>Bauplan einer Kampagne</b>. Die 9 Schritte sorgen dafür, dass man nichts vergisst: von „Wofür werben wir?“ bis „Hat es funktioniert?“.
<h3>🛠️ Die Reihenfolge merken</h3><b>Was</b> (Objekt) → <b>für wen</b> (Subjekt) → <b>wozu</b> (Ziele) → <b>was sagen wir</b> (Botschaft) → <b>womit</b> (Medien) → <b>wann</b> (Periode) → <b>wo</b> (Ort) → <b>wie teuer</b> (Budget) → <b>hat's geklappt</b> (Kontrolle).
<h3>🛠️ Werbeträger vs. Werbemittel</h3>Der <b>Träger</b> transportiert (Instagram, Litfaßsäule, Zeitschrift, Online-Shop). Das <b>Mittel</b> ist das, was man sieht (Reel, Plakat, Banner, Anzeige). Merksatz: Das Plakat (Mittel) hängt an der Werbesäule (Träger).
<h3>⚠️ Typische Fehler</h3>Werbe<b>objekt</b> = Produkt, Werbe<b>subjekt</b> = Zielgruppe (nicht umgekehrt). Die Zielgruppe so genau wie möglich beschreiben, sonst gibt es Streuverluste.
${KA('Erstellen Sie ein Werbekonzept für ein Produkt Ihrer Wahl (Übungsraster).','<b>Objekt</b>: neuer Laufschuh „CityRun“ · <b>Subjekt</b>: Hobbyläuferinnen und -läufer, 20–40 Jahre, Großstadt · <b>Ziel</b>: 15 % Marktanteil im Segment, Bekanntheit steigern · <b>Botschaft</b>: „Lauf deine Stadt.“ (Freiheit, urbanes Lebensgefühl) · <b>Periode</b>: März bis Juni (Laufsaison) · <b>Medien</b>: Reels → Instagram; Plakate → Werbesäulen an Laufstrecken; Banner → Online-Shop · <b>Ort</b>: deutsche Großstädte · <b>Budget</b>: 300.000 € · <b>Kontrolle</b>: monatlich Verkaufszahlen und Reichweite der Reels.')}`,
m_plz:`
<h3>🎯 Worum geht's – und wozu?</h3>Jedes Produkt „lebt“: Es wird entwickelt, eingeführt, wächst, reift und verschwindet wieder. Je nach Phase braucht es <b>andere Marketingmaßnahmen</b> – darum muss man die Phase erkennen.
<h3>🛠️ Phase erkennen</h3>Schau auf <b>Absatz und Gewinn</b>:<ul><li>keine Erlöse, nur Kosten → <b>Entwicklung</b></li><li>Absatz steigt langsam, noch Verlust → <b>Einführung</b></li><li>Absatz steigt stark, erste Gewinne → <b>Wachstum</b> (Break-even)</li><li>Wachstum flacht ab, fast alle haben gekauft, Konkurrenz und Imitationen → <b>Reife</b></li><li>Absatz und Gewinn fallen → <b>Degeneration</b> (Auslaufen, Nachfolger oder Relaunch)</li></ul>
<h3>⚠️ Typischer Fehler</h3>Der <b>Gewinn</b> erreicht sein Maximum meist <b>vor</b> dem Umsatz: In der Reife steigt der Umsatz noch, aber die Marketingkosten drücken den Gewinn.
${KA('Stellen Sie den Produktlebenszyklus dar und beschreiben Sie die einzelnen Phasen.','Achsen: Zeit (x) und Absatz/Umsatz bzw. Gewinn/Verlust (y). <b>1. Entwicklung</b>: Idee, Produkt wird entwickelt – erhebliche Kosten, keine Erlöse. <b>2. Markteinführung</b>: Absatz wächst langsam, wegen hoher Einführungskosten noch kein Gewinn. <b>3. Wachstum</b>: schnelle Akzeptanz, Absatz steigt deutlich, Gewinne. <b>4. Reife</b>: Wachstum verlangsamt sich, Gewinne unter Druck, Marketingausgaben steigen zur Verteidigung gegen Konkurrenz. <b>5. Degeneration</b>: Absatz und Gewinne fallen, das Produkt läuft aus oder wird ersetzt.')}`,
m_people:`
<h3>🎯 Worum geht's – und wozu?</h3>Im Handel und bei Dienstleistungen ist das <b>Personal</b> oft das, was der Kunde direkt erlebt. Gleichzeitig ist es nach dem Wareneinkauf meist der <b>zweitgrößte Kostenblock</b> – also ein wichtiger Hebel für Erfolg und Kosten.
<h3>🛠️ Dispositiv oder ausführend?</h3>Frag: <b>Wird hier geplant/gesteuert</b> (Geld, Steuern, Daten, Personal führen, Arbeitsrecht)? → dispositiv. <b>Wird etwas mit der Ware gemacht</b> (transportieren, lagern, reparieren, kommissionieren)? → ausführend.
<h3>🛠️ Wie viel und welches Personal?</h3><b>Wie gut</b> das Personal sein muss, hängt von der <b>Komplexität der Ware</b> ab (Getränkekisten vs. teure Maschine). <b>Wie viel</b> Personal nötig ist, hängt von <b>Warenmenge und Kundenzahl</b> ab – und vom Dienstleistungsspektrum.
<h3>🧠 Process</h3>Process meint den Ablauf der Dienstleistungserstellung, also wie die Leistung beim Kunden entsteht (z. B. Check-in, Training, Beratung im Fitnessstudio).`,
m_promo:`
<h3>🎯 Worum geht's – und wozu?</h3>Promotion = <b>Kommunikationspolitik</b>. Das Unternehmen will Kunden und Öffentlichkeit informieren und beeinflussen – also <b>Wissen, Einstellungen, Erwartungen und Verhalten</b> – damit Kaufhemmnisse (Absatzwiderstände) verschwinden.
<h3>🛠️ Informierend oder aktivierend?</h3>Stehen <b>Fakten</b> im Vordergrund (Preis, technische Daten, Service, Öffnungszeiten, Bedienung)? → <b>informierend</b>. Geht es um <b>Gefühle</b>, Bilder, Lebensgefühl, den Wunsch „Das will ich haben“? → <b>aktivierend</b>.
${KA('Erläutern Sie Aufgabe und Ziel der Kommunikationspolitik und unterscheiden Sie informierende und aktivierende Werbung.','<b>Aufgabe</b>: planmäßige Gestaltung und Übermittlung von Informationen, die Wissen, Einstellungen, Erwartungen und Verhalten der Adressaten im Sinne der Unternehmensziele beeinflussen. <b>Ziel</b>: Informationen über Produkte und Unternehmen an Kunden und Öffentlichkeit übermitteln, um Markttransparenz und Entscheidungsgrundlagen zu schaffen und Absatzwiderstände zu überwinden.<br><b>Informierende Werbung</b>: Angaben zu Eigenschaften, Preis, Bedienung, Service, Bezugsquelle. <b>Aktivierende Werbung</b>: erzeugt eine positive Einstellung und den Wunsch, das Produkt zu besitzen.')}`,
m_markt:`
<h3>🎯 Worum geht's – und wozu?</h3>Bevor man Marketing macht, muss man den <b>Markt</b> verstehen: Wer ist beteiligt, und wer hat die Macht – Käufer oder Verkäufer?
<h3>🛠️ Verkäufer- oder Käufermarkt?</h3>Frag: <b>Was ist knapp?</b> Gibt es zu wenig Ware (Nachfrage &gt; Angebot)? Dann können die Verkäufer bestimmen → <b>Verkäufermarkt</b>; das Problem liegt in der Produktion. Gibt es zu viel Ware (Angebot &gt; Nachfrage)? Dann bestimmen die Käufer → <b>Käufermarkt</b>; das Problem ist der Absatz, und Marketing wird wichtig.
<h3>🧠 Merkhilfe</h3>Der Markt ist nach der Seite benannt, die <b>die Macht hat</b>. Heute sind die meisten Märkte in Deutschland Käufermärkte (Überflussgesellschaft).
${KA('Nennen Sie die Akteure auf dem Absatzmarkt und grenzen Sie Verkäufer- und Käufermarkt voneinander ab.','<b>Akteure</b>: Anbieter, Nachfrager (mit ihren Bedürfnissen), Konkurrenten, staatliche Einrichtungen, Interessenvertretungen.<br><b>Verkäufermarkt</b>: Knappheitswirtschaft, Nachfrage &gt; Angebot, Engpass in Beschaffung/Produktion, Ziel: Kapazitäten erweitern. <b>Käufermarkt</b>: Überflussgesellschaft, Angebot &gt; Nachfrage, Engpass im Absatz, Ziel: Nachfrage wecken und Präferenzen für das eigene Angebot schaffen.')}`,
m_betrieb:`
<h3>🎯 Worum geht's – und wozu?</h3>Betriebe lassen sich auf mehrere Arten einteilen: nach dem <b>Ziel</b> (Gewinn oder gemeinnützig), nach der <b>Leistung</b> (Sachgut oder Dienstleistung) und bei Transaktionen danach, <b>wer an wen</b> liefert.
<h3>🛠️ Sach- oder Dienstleistung?</h3>Entsteht ein <b>anfassbares Produkt</b> (Rohstoff, Maschine, Getränk, Schuh)? → Sachleistung. Sonst (Handel, Bank, Transport, Versicherung, Fitnessstudio) → Dienstleistung. Achtung: Der <b>Handel</b> ist ein Dienstleistungsbetrieb, auch wenn er Waren verkauft.
<h3>🛠️ Transaktionsart bestimmen</h3>Immer zuerst den <b>Anbieter</b>, dann den <b>Nachfrager</b>: Privatperson verkauft an Privatperson → C2C. Unternehmen verkauft an Privatperson → B2C. Privatperson schickt Steuererklärung ans Finanzamt → C2A. Staat zahlt Arbeitslosengeld → A2C.`,
}).forEach(([id,h])=>MK_TOPICS.find(t=>t.id===id).lern=h);

// ---------- Begriffe zum Eintippen (auch als Zuordnen/Ankreuzen): [Beschreibung, Begriff, weitere richtige Schreibweisen …] ----------
const MK_BEGR={
 m_mix:[['P für die Produktpolitik','Product'],['P für die Konditionen- und Preispolitik','Price'],['P für die Distributionspolitik','Place'],['P für die Kommunikationspolitik','Promotion'],
  ['Ergänztes P für das Personal','People'],['Ergänztes P für den Verkaufsraum','Physical Environment'],['Ergänztes P für die Dienstleistungsprozesse','Process']],
 m_sinne:[['Sinn mit ca. 80 % der Wahrnehmung, erzeugt den ersten Eindruck','Sehen'],['Sinn für Jingles und akustische Markenführung','Hören'],['Sinn, der mit Gedächtnis Nostalgie weckt (1–4 %)','Riechen'],
  ['Sinn ohne einzelnes Organ, über die Haut','Fühlen'],['Akustische Markenführung, z. B. Jingles','Sonic Branding'],['Anfassen erhöht die Zahlungsbereitschaft','Endowment-Effekt','Besitztumseffekt','Endowment'],
  ['Kontaktpunkte zwischen Kunde und Marke, z. B. Point of Sale','Touchpoints','Touchpoint']],
 m_werbung:[['Werbekonzept: das beworbene Produkt','Werbeobjekt'],['Werbekonzept: die Zielgruppe','Werbesubjekt'],['Werbung, die Personen außerhalb der Zielgruppe erreicht','Streuverluste','Streuverlust'],
  ['Medium, das die Werbung transportiert, z. B. eine Social-Media-Plattform','Werbeträger'],['Konkrete Form der Werbung, z. B. Video oder Reel','Werbemittel'],
  ['Letzter Schritt im Werbekonzept','Werbeerfolgskontrolle'],['Inhalt und Aussage der Werbung','Werbebotschaft']],
 m_plz:[['Modell für den Verlauf von Umsatz und Gewinn eines Produkts über die Zeit','Produktlebenszyklus'],['Phase mit schneller Akzeptanz, ersten Gewinnen','Wachstum','Wachstumsphase'],
  ['Phase, in der der Absatz zurückgeht und das Produkt ausläuft','Degeneration','Degenerationsphase'],['Punkt, ab dem erstmals Gewinn erzielt wird','Break-even','Break-even-Point'],
  ['Neustart eines Produkts in der Degenerationsphase','Relaunch'],['Phase, in der das Wachstum sich verlangsamt und fast alle Kunden gekauft haben','Reife','Reifephase'],['Phase, in der der Absatz langsam wächst, noch ohne Gewinn','Einführung','Einführungsphase']],
 m_people:[['Führende Aufgaben wie Finanzierung oder Personalführung','dispositiv','dispositive Aufgaben'],['Arbeit wie Transport, Lagerung, Kommissionierung','ausführende Arbeit','ausführend'],
  ['Der Vorgang der Leistungserstellung','Dienstleistungserstellungsprozess'],['Personalextensive Betriebsform im Handel','Discounter']],
 m_promo:[['Planmäßige Gestaltung und Übermittlung von Informationen an die Adressaten','Kommunikationspolitik'],['Werbung mit Produkteigenschaften, Preis, Service','informierende Werbung','informierend'],
  ['Werbung, die den Wunsch wecken soll, das Produkt zu besitzen','aktivierende Werbung','aktivierend'],['Widerstände, die Werbebotschaften überwinden sollen','Absatzwiderstände']],
 m_markt:[['Markt mit Nachfrageüberhang (Knappheitswirtschaft)','Verkäufermarkt'],['Markt mit Angebotsüberhang (Überflussgesellschaft)','Käufermarkt'],
  ['Schauen und vergleichen, was die Konkurrenz macht','Benchmarking'],['Engpass im Käufermarkt','Absatz'],['Akteure mit Bedürfnissen auf dem Absatzmarkt','Nachfrager']],
 m_betrieb:[['Transaktion zwischen Unternehmen, z. B. Bestellung beim Zulieferer','B2B'],['Transaktion Unternehmen an Konsument, z. B. Online-Shop','B2C'],
  ['Transaktion zwischen Privatpersonen, z. B. Kleinanzeigen','C2C'],['Transaktion zwischen öffentlichen Institutionen, z. B. Zoll','A2A'],
  ['Betrieb mit sozialen, kulturellen oder ökologischen Zielen','Non-Profit','Non-Profit-Organisation','NPO'],['Betrieb, der Rohstoffe, Produktionsmittel oder Verbrauchsgüter erstellt','Sachleistungsbetrieb','Sachleistungsbetriebe'],
  ['Betrieb, der sich selbst erhalten muss','erwerbswirtschaftlich','Unternehmen']]};
begriffe(MK_BEGR,MK_TOPICS);
