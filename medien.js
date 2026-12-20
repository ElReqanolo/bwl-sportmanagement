// ===== Medien: Videos (VIDEO) und NotebookLM-Folgen (NLM) =====
// Anleitung zum Erstellen und Verkleinern: notebooklm/ANLEITUNG.md
Object.assign(VIDEO,{
  // Überblicksvideo je Fach: bwl:'Titel' → Datei video/bwl.mp4 (erscheint auf der Fachseite)
  // Themenvideos: b_grund:'Titel' → Datei video/b_grund.mp4 (erscheint oben in der Erklärung und als Knopf am Thema)
  bwl:'BWL-Klausur-Guide',marketing:'Klausur-Crashkurs Marketing',
  b_grund:'BWL: Klausur-Playbook',b_ziele:'BWL: Unternehmensziele',b_stake:'BWL: Stakeholder',b_umwelt:'BWL: Umweltanalyse',b_gruend:'BWL: Gründung & Businessplan',
  b_org:'BWL: Organisation',b_fuehr:'BWL: Unternehmensführung',b_motiv:'BWL: Motivation & Herzberg',b_kultur:'BWL: Kultur & Kompetenzen',b_strat:'BWL: Vision & Strategie',
  m_mix:'Marketing-Mix & 7 P',m_sinne:'Multisensorisches Marketing',m_werbung:'Das Werbekonzept',m_plz:'Produktlebenszyklus',m_people:'People & Process im Handel',
  m_promo:'Promotion',m_markt:'Absatzmarkt',m_betrieb:'Betriebe & Transaktionen',
});

// NLM: Themen-ID (oder Fach-ID bwl/marketing) → Liste aus [Dateiname in podcast/nlm/ ohne .m4a, Titel].
// Dateiname = Themen-ID. Mehrere Folgen pro Thema möglich (<id>-1, <id>-2), eine Folge darf an mehreren Themen hängen.
Object.assign(NLM,{
 b_grund:[['b_grund','Das ökonomische Prinzip im Sportmanagement']],
 b_ziele:[['b_ziele','Unternehmensziele und Zielbeziehungen im Sportmanagement']],
 b_stake:[['b_stake','Stakeholder und Shareholder in der BWL Klausur']],
 b_umwelt:[['b_umwelt','Porter PESTEL und SWOT im Sportmanagement']],
 b_gruend:[['b_gruend','Businessplan und Rechtsform im Sportmanagement']],
 b_org:[['b_org','Wer entscheidet wirklich in der Unternehmensorganisation']],
 b_fuehr:[['b_fuehr','Unternehmensführung und Führungsstile im Sportmanagement']],
 b_motiv:[['b_motiv','Warum Gehalt kein Motivator ist']],
 b_kultur:[['b_kultur','Managementkompetenzen und Unternehmenskultur im Sportbusiness']],
 b_strat:[['b_strat','Vision, Mission und Werte für die BWL-Klausur']],
 m_mix:[['m_mix','Die 7 P des Marketing-Mix']],
 m_sinne:[['m_sinne','Wie fünf Sinne Kaufentscheidungen im Sport steuern']],
 m_werbung:[['m_werbung','In neun Schritten zum Werbekonzept']],
 m_plz:[['m_plz','Der Produktlebenszyklus für deine Sportmanagement-Klausur']],
 m_people:[['m_people','Personal und Prozesse im Sportmarketing']],
 m_promo:[['m_promo','Wie Werbung Absatzwiderstände im Sport überwindet']],
 m_markt:[['m_markt','Machtverhältnisse und Akteure im Sportmarketing']],
 m_betrieb:[['m_betrieb','Betriebsarten und Transaktionen im Sportmanagement']],
 bwl:[['bwl','Stolperfallen in der Sportmanagement-Klausur']],
 marketing:[['marketing','Die größten Fallstricke der Sportmarketing-Klausur']],
});
