/*
 * LERNINHALTE – diese Datei ist die einzige Stelle, an der Inhalte gepflegt werden.
 *
 * Bearbeiten: entweder direkt hier im Text-Editor ODER bequem in der App unter
 * "Verwaltung" und danach dort "data.js exportieren" und diese Datei ersetzen.
 *
 * Aufbau eines Lernfelds:
 *   id          eindeutiger Kurzname ohne Leerzeichen (z. B. "lf4")
 *   nummer      Nummer des Lernfelds
 *   titel       Überschrift
 *   beschreibung kurzer Einleitungssatz
 *   farbe       Akzentfarbe (Hex)
 *   lernziele   Liste von Sätzen
 *   themen      Infoboxen: { titel, text, merke }   (im Text: "- " = Aufzählung, **fett**)
 *   karten      Karteikarten: { vorne, hinten }
 *   quiz        Fragen: { frage, antworten:[4 Texte], richtig: 0-3, stufe: 1-3, erklaerung }
 *   raetsel     Kreuzworträtsel: { wort, hinweis }   (ein Wort, ohne Leerzeichen)
 *   paragrafen  Paragrafen in einfacher Sprache: { gruppe, ref, text }
 *   registerId / registerStand  Herkunft aus dem Lernregister (für die Wochen-Aktualisierung, nicht ändern)
 *   themenInfo  je Thema (Name der Paragrafen-Gruppe): { ueberblick, achten[], fallen[], pruefung: hoch|mittel|gering, pruefungText, quelle }
 *   kurz        optionales Kürzel statt "LF <nummer>" (z. B. "SK" für ein Fach ohne LF-Nummer)
 *
 * Hinweis: Es werden ausschließlich Lernfelder angezeigt. Einträge, die als
 * EStG-/USt-Seminar benannt sind, blendet die App automatisch aus.
 */
window.LERN_DATEN = {
 "titel": "Lernfeld-Trainer",
 "untertitel": "Erklären, üben, spielen – alle Lernfelder an einem Ort.",
 "lernfelder": [
  {
   "id": "lf1",
   "nummer": 1,
   "titel": "Ausbildung und Betrieb mitgestalten",
   "beschreibung": "Duales System, Ausbildungsvertrag sowie Rechte und Pflichten in der Ausbildung.",
   "farbe": "#6366f1",
   "lernziele": [
    "Ich kann das duale Ausbildungssystem und seine Lernorte erklären.",
    "Ich kenne die wichtigsten Inhalte des Berufsausbildungsvertrags.",
    "Ich kann Rechte und Pflichten von Auszubildenden und Ausbildenden unterscheiden.",
    "Ich weiß, wie ein Ausbildungsverhältnis beginnt und endet."
   ],
   "themen": [
    {
     "titel": "Das duale System",
     "text": "Die Berufsausbildung findet an **zwei Lernorten** statt:\n- **Betrieb:** vermittelt die praktischen Fertigkeiten nach der Ausbildungsordnung.\n- **Berufsschule:** vermittelt die Theorie nach dem Rahmenlehrplan, gegliedert in Lernfelder.\nÜberwacht wird die Ausbildung von der **zuständigen Stelle** (der Kammer). Sie führt das Verzeichnis der Ausbildungsverhältnisse und nimmt die Prüfungen ab.",
     "merke": "Dual = zwei Lernorte: Betrieb (Praxis) und Berufsschule (Theorie)."
    },
    {
     "titel": "Der Berufsausbildungsvertrag",
     "text": "Grundlage ist das **Berufsbildungsgesetz (BBiG)**. Der Vertrag wird zwischen Ausbildendem und Auszubildendem geschlossen; bei Minderjährigen unterschreiben zusätzlich die gesetzlichen Vertreter.\nMindestinhalte sind unter anderem:\n- Art, Gliederung und Ziel der Ausbildung\n- Beginn und Dauer\n- Dauer der täglichen Ausbildungszeit\n- Dauer der Probezeit\n- Höhe der Vergütung\n- Dauer des Urlaubs\n- Voraussetzungen der Kündigung",
     "merke": "Die Probezeit dauert mindestens 1 Monat und höchstens 4 Monate."
    },
    {
     "titel": "Rechte und Pflichten",
     "text": "**Pflichten der Auszubildenden:**\n- Lernpflicht und sorgfältiges Ausführen der Aufgaben\n- Weisungen befolgen, Betriebsordnung beachten\n- Berufsschule besuchen, Ausbildungsnachweis führen\n- Verschwiegenheit über Betriebs- und Mandantengeheimnisse\n**Pflichten der Ausbildenden:**\n- Ausbildungspflicht: alle Inhalte planmäßig vermitteln\n- Ausbildungsmittel kostenlos bereitstellen\n- für die Berufsschule und Prüfungen freistellen\n- angemessene Vergütung zahlen\n- am Ende ein Zeugnis ausstellen",
     "merke": "Die Pflichten der einen Seite sind die Rechte der anderen."
    },
    {
     "titel": "Beginn und Ende der Ausbildung",
     "text": "Die Ausbildung beginnt mit der **Probezeit**. In dieser Zeit können beide Seiten jederzeit **ohne Frist** kündigen.\nNach der Probezeit gilt:\n- Kündigung aus **wichtigem Grund** ohne Frist (beide Seiten)\n- Auszubildende mit **4 Wochen Frist**, wenn sie die Ausbildung aufgeben oder den Beruf wechseln\n- Jede Kündigung muss **schriftlich** erfolgen\nDas Ausbildungsverhältnis endet regulär mit dem Ablauf der Ausbildungszeit oder vorher mit Bekanntgabe des Bestehens der Abschlussprüfung.",
     "merke": "Nach der Probezeit kann der Betrieb nur noch aus wichtigem Grund kündigen."
    }
   ],
   "karten": [
    {
     "vorne": "Was bedeutet „duales System“?",
     "hinten": "Ausbildung an zwei Lernorten: im Betrieb (Praxis) und in der Berufsschule (Theorie)."
    },
    {
     "vorne": "Welches Gesetz regelt die Berufsausbildung?",
     "hinten": "Das Berufsbildungsgesetz (BBiG)."
    },
    {
     "vorne": "Wie lange dauert die Probezeit?",
     "hinten": "Mindestens 1 Monat, höchstens 4 Monate."
    },
    {
     "vorne": "Wie kann in der Probezeit gekündigt werden?",
     "hinten": "Jederzeit, ohne Frist und ohne Angabe von Gründen – aber schriftlich."
    },
    {
     "vorne": "Wann dürfen Auszubildende nach der Probezeit ordentlich kündigen?",
     "hinten": "Mit 4 Wochen Frist, wenn sie die Berufsausbildung aufgeben oder einen anderen Beruf erlernen wollen."
    },
    {
     "vorne": "Nenne drei Pflichten der Auszubildenden.",
     "hinten": "Zum Beispiel: Lernpflicht, Weisungen befolgen, Berufsschule besuchen, Ausbildungsnachweis führen, Verschwiegenheit."
    },
    {
     "vorne": "Nenne drei Pflichten der Ausbildenden.",
     "hinten": "Zum Beispiel: Ausbildungspflicht, Vergütung zahlen, Ausbildungsmittel stellen, für die Berufsschule freistellen, Zeugnis ausstellen."
    },
    {
     "vorne": "Was ist die „zuständige Stelle“?",
     "hinten": "Die Kammer. Sie überwacht die Ausbildung, führt das Verzeichnis der Ausbildungsverhältnisse und nimmt Prüfungen ab."
    },
    {
     "vorne": "Wann endet das Ausbildungsverhältnis?",
     "hinten": "Mit Ablauf der Ausbildungszeit oder früher mit Bekanntgabe des Bestehens der Abschlussprüfung."
    },
    {
     "vorne": "Wie lange dürfen Jugendliche höchstens arbeiten?",
     "hinten": "Nach dem Jugendarbeitsschutzgesetz grundsätzlich 8 Stunden täglich und 40 Stunden wöchentlich."
    }
   ],
   "quiz": [
    {
     "frage": "An welchen zwei Lernorten findet die duale Ausbildung statt?",
     "antworten": [
      "Betrieb und Berufsschule",
      "Betrieb und Universität",
      "Berufsschule und Kammer",
      "Kammer und Finanzamt"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Dual heißt: Praxis im Betrieb, Theorie in der Berufsschule."
    },
    {
     "frage": "Welches Gesetz ist die wichtigste Grundlage der Berufsausbildung?",
     "antworten": [
      "Handelsgesetzbuch",
      "Berufsbildungsgesetz",
      "Betriebsverfassungsgesetz",
      "Kündigungsschutzgesetz"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Das BBiG regelt Vertrag, Rechte, Pflichten und Prüfungen."
    },
    {
     "frage": "Wer muss bei einer 17-jährigen Auszubildenden den Vertrag zusätzlich unterschreiben?",
     "antworten": [
      "Die Klassenlehrkraft",
      "Die Kammer",
      "Die gesetzlichen Vertreter",
      "Niemand"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Minderjährige sind beschränkt geschäftsfähig – die gesetzlichen Vertreter müssen zustimmen."
    },
    {
     "frage": "Wie lange darf die Probezeit höchstens dauern?",
     "antworten": [
      "1 Monat",
      "3 Monate",
      "4 Monate",
      "6 Monate"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Mindestens 1 Monat, höchstens 4 Monate."
    },
    {
     "frage": "Was gehört NICHT zu den Pflichten der Auszubildenden?",
     "antworten": [
      "Berufsschule besuchen",
      "Ausbildungsmittel selbst bezahlen",
      "Ausbildungsnachweis führen",
      "Weisungen befolgen"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Ausbildungsmittel stellt der Ausbildende kostenlos zur Verfügung."
    },
    {
     "frage": "Welche Form ist für eine Kündigung des Ausbildungsverhältnisses vorgeschrieben?",
     "antworten": [
      "Mündlich genügt",
      "Per Telefon",
      "Schriftlich",
      "Notariell beurkundet"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Die Kündigung muss schriftlich erfolgen."
    },
    {
     "frage": "Wer überwacht die Durchführung der Berufsausbildung?",
     "antworten": [
      "Das Arbeitsgericht",
      "Die zuständige Stelle (Kammer)",
      "Die Berufsschule",
      "Die Agentur für Arbeit"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Die Kammer führt auch das Verzeichnis der Ausbildungsverhältnisse."
    },
    {
     "frage": "Ein Auszubildender möchte nach der Probezeit einen anderen Beruf erlernen. Welche Kündigungsfrist gilt?",
     "antworten": [
      "Keine Frist",
      "2 Wochen",
      "4 Wochen",
      "3 Monate"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Bei Berufsaufgabe oder Berufswechsel können Auszubildende mit 4 Wochen Frist kündigen."
    },
    {
     "frage": "Unter welcher Voraussetzung kann der Ausbildungsbetrieb nach der Probezeit kündigen?",
     "antworten": [
      "Jederzeit mit 4 Wochen Frist",
      "Nur aus wichtigem Grund",
      "Nur mit Zustimmung der Berufsschule",
      "Gar nicht"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Nach der Probezeit ist für den Betrieb nur die fristlose Kündigung aus wichtigem Grund möglich."
    },
    {
     "frage": "Wann endet das Ausbildungsverhältnis, wenn die Abschlussprüfung vor Vertragsende bestanden wird?",
     "antworten": [
      "Am vertraglich vereinbarten Enddatum",
      "Am Ende des Monats",
      "Mit Bekanntgabe des Ergebnisses durch den Prüfungsausschuss",
      "Am Tag der Zeugnisübergabe in der Schule"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Mit der Bekanntgabe des Bestehens endet die Ausbildung sofort."
    }
   ],
   "raetsel": [
    {
     "wort": "PROBEZEIT",
     "hinweis": "Beginn der Ausbildung, 1 bis 4 Monate"
    },
    {
     "wort": "BERUFSSCHULE",
     "hinweis": "Lernort für die Theorie"
    },
    {
     "wort": "KAMMER",
     "hinweis": "Zuständige Stelle, die die Ausbildung überwacht"
    },
    {
     "wort": "ZEUGNIS",
     "hinweis": "Erhält man am Ende der Ausbildung vom Betrieb"
    },
    {
     "wort": "VERGÜTUNG",
     "hinweis": "Monatliche Zahlung an Auszubildende"
    },
    {
     "wort": "KÜNDIGUNG",
     "hinweis": "Einseitige Beendigung des Vertrags, nur schriftlich"
    },
    {
     "wort": "URLAUB",
     "hinweis": "Bezahlte Erholungszeit"
    },
    {
     "wort": "DUAL",
     "hinweis": "So heißt das System mit zwei Lernorten"
    },
    {
     "wort": "LERNPFLICHT",
     "hinweis": "Wichtigste Pflicht der Auszubildenden"
    },
    {
     "wort": "BETRIEB",
     "hinweis": "Lernort für die Praxis"
    }
   ],
   "paragrafen": []
  },
  {
   "id": "lf2",
   "nummer": 2,
   "titel": "Geschäftsvorfälle erfassen und buchen",
   "beschreibung": "Von der Inventur über die Bilanz bis zum Buchungssatz.",
   "farbe": "#0ea5a4",
   "lernziele": [
    "Ich kann Inventur, Inventar und Bilanz unterscheiden.",
    "Ich kann den Aufbau der Bilanz erklären.",
    "Ich kann einfache Buchungssätze bilden.",
    "Ich weiß, wie Bestands- und Erfolgskonten abgeschlossen werden."
   ],
   "themen": [
    {
     "titel": "Inventur, Inventar, Bilanz",
     "text": "- **Inventur:** die Tätigkeit – alle Vermögensteile und Schulden werden mengen- und wertmäßig aufgenommen (zählen, messen, wiegen, schätzen).\n- **Inventar:** das Ergebnis – ein ausführliches Verzeichnis in Staffelform: Vermögen, Schulden, Reinvermögen.\n- **Bilanz:** die Kurzfassung in Kontenform, ohne Mengenangaben.",
     "merke": "Inventur ist die Tätigkeit, Inventar das Verzeichnis, Bilanz die Kurzfassung."
    },
    {
     "titel": "Aufbau der Bilanz",
     "text": "**Aktiva (links)** zeigen die Mittelverwendung:\n- Anlagevermögen\n- Umlaufvermögen\n**Passiva (rechts)** zeigen die Mittelherkunft:\n- Eigenkapital\n- Fremdkapital (Schulden)\nBeide Seiten sind immer gleich groß. Das Eigenkapital ergibt sich als Vermögen minus Schulden.",
     "merke": "Summe Aktiva = Summe Passiva."
    },
    {
     "titel": "Konten und Buchungssatz",
     "text": "Jeder Geschäftsvorfall wird auf mindestens zwei Konten gebucht – einmal im **Soll**, einmal im **Haben**.\n- **Aktivkonten:** Anfangsbestand und Zugänge im Soll, Abgänge im Haben.\n- **Passivkonten:** Anfangsbestand und Zugänge im Haben, Abgänge im Soll.\nDer Buchungssatz lautet immer **Soll an Haben**, zum Beispiel bei einer Barabhebung vom Bankkonto: Kasse an Bank.",
     "merke": "Keine Buchung ohne Beleg – und immer Soll an Haben."
    },
    {
     "titel": "Erfolgskonten",
     "text": "Aufwendungen und Erträge verändern das Eigenkapital.\n- **Aufwandskonten** werden im Soll gebucht (z. B. Miete, Löhne).\n- **Ertragskonten** werden im Haben gebucht (z. B. Umsatzerlöse, Zinserträge).\nBeide werden über das **Gewinn- und Verlustkonto (GuV)** abgeschlossen. Dessen Saldo – Gewinn oder Verlust – wird auf das Eigenkapitalkonto übertragen.",
     "merke": "Erträge größer als Aufwendungen = Gewinn."
    }
   ],
   "karten": [
    {
     "vorne": "Was ist die Inventur?",
     "hinten": "Die mengen- und wertmäßige Bestandsaufnahme aller Vermögensteile und Schulden zu einem Stichtag."
    },
    {
     "vorne": "Was ist das Inventar?",
     "hinten": "Das ausführliche Bestandsverzeichnis in Staffelform: Vermögen, Schulden, Reinvermögen."
    },
    {
     "vorne": "Wie berechnet man das Eigenkapital?",
     "hinten": "Vermögen minus Schulden."
    },
    {
     "vorne": "Was steht auf der Aktivseite der Bilanz?",
     "hinten": "Das Vermögen: Anlagevermögen und Umlaufvermögen (Mittelverwendung)."
    },
    {
     "vorne": "Was steht auf der Passivseite der Bilanz?",
     "hinten": "Das Kapital: Eigenkapital und Fremdkapital (Mittelherkunft)."
    },
    {
     "vorne": "Wie lautet die Grundform des Buchungssatzes?",
     "hinten": "Soll an Haben."
    },
    {
     "vorne": "Auf welcher Seite nehmen Aktivkonten zu?",
     "hinten": "Im Soll."
    },
    {
     "vorne": "Auf welcher Seite nehmen Passivkonten zu?",
     "hinten": "Im Haben."
    },
    {
     "vorne": "Was ist ein Aktivtausch?",
     "hinten": "Ein Aktivposten nimmt zu, ein anderer nimmt um denselben Betrag ab. Die Bilanzsumme bleibt gleich."
    },
    {
     "vorne": "Über welches Konto werden Erfolgskonten abgeschlossen?",
     "hinten": "Über das Gewinn- und Verlustkonto (GuV)."
    },
    {
     "vorne": "Prüfschema Gewinnermittlung",
     "hinten": "1. Buchführungspflicht nach HGB oder § 140 AO? 2. Sonst § 141 AO (gewerbliche Unternehmer, Land- und Forstwirte). 3. Sonst freiwillige Bücher? Dann BV-Vergleich, sonst EÜR nach § 4 Abs. 3 EStG."
    },
    {
     "vorne": "Grenzen des § 141 AO",
     "hinten": "Umsatz über 800.000 € oder Gewinn über 80.000 €, eine reicht. Bei Land- und Forstwirten kommt der Wirtschaftswert über 25.000 € hinzu (§ 141 AO)."
    },
    {
     "vorne": "BV-Vergleich: Formel",
     "hinten": "Gewinn = BV am Jahresende − BV am Vorjahresende + Entnahmen − Einlagen (§ 4 Abs. 1 S. 1 EStG). Beispiel: BV 2025 = −20.000 €, BV 2026 = 25.000 € → 25.000 − (−20.000) = 45.000 €."
    },
    {
     "vorne": "Kaufmann und § 241a HGB",
     "hinten": "Die Befreiung nach § 241a HGB greift nicht, wenn die Schwellen an zwei aufeinanderfolgenden Stichtagen überschritten wurden. Dann gelten die Pflichten nach §§ 238 ff. HGB (Aufgabe Tross)."
    },
    {
     "vorne": "Freiberufler und Gewinnermittlung",
     "hinten": "Ohne freiwillige Bücher: EÜR nach § 4 Abs. 3 EStG, unabhängig von Umsatz und Gewinn. Mit freiwilligen Büchern: BV-Vergleich nach § 4 Abs. 1 EStG."
    }
   ],
   "quiz": [
    {
     "frage": "Wie nennt man die Bestandsaufnahme durch Zählen, Messen und Wiegen?",
     "antworten": [
      "Inventar",
      "Inventur",
      "Bilanz",
      "Buchung"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Die Inventur ist die Tätigkeit, das Inventar ihr Ergebnis."
    },
    {
     "frage": "Was gilt für jede Bilanz?",
     "antworten": [
      "Aktiva = Passiva",
      "Aktiva > Passiva",
      "Soll > Haben",
      "Vermögen = Schulden"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Beide Seiten der Bilanz sind immer gleich groß."
    },
    {
     "frage": "Auf welcher Seite der Bilanz steht das Eigenkapital?",
     "antworten": [
      "Aktivseite",
      "Passivseite",
      "Auf beiden Seiten",
      "Es steht nicht in der Bilanz"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Die Passivseite zeigt die Mittelherkunft: Eigen- und Fremdkapital."
    },
    {
     "frage": "Wie lautet der Grundsatz zur Belegpflicht?",
     "antworten": [
      "Keine Buchung ohne Beleg",
      "Kein Beleg ohne Unterschrift",
      "Jede Buchung braucht zwei Belege",
      "Belege sind freiwillig"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Jede Buchung muss durch einen Beleg nachweisbar sein."
    },
    {
     "frage": "Bargeld wird vom Bankkonto abgehoben. Wie lautet der Buchungssatz?",
     "antworten": [
      "Bank an Kasse",
      "Kasse an Bank",
      "Kasse an Eigenkapital",
      "Bank an Forderungen"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Die Kasse (Aktivkonto) nimmt im Soll zu, die Bank im Haben ab."
    },
    {
     "frage": "Ein Kunde überweist eine offene Rechnung. Wie wird gebucht?",
     "antworten": [
      "Forderungen an Bank",
      "Bank an Verbindlichkeiten",
      "Bank an Forderungen",
      "Kasse an Bank"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Das Bankguthaben steigt (Soll), die Forderung erlischt (Haben)."
    },
    {
     "frage": "Auf welcher Seite werden Aufwendungen gebucht?",
     "antworten": [
      "Im Haben",
      "Im Soll",
      "Auf beiden Seiten",
      "Gar nicht, nur in der Bilanz"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Aufwendungen mindern das Eigenkapital und stehen daher im Soll."
    },
    {
     "frage": "Waren werden auf Ziel eingekauft. Welche Bilanzveränderung liegt vor?",
     "antworten": [
      "Aktivtausch",
      "Passivtausch",
      "Aktiv-Passiv-Mehrung",
      "Aktiv-Passiv-Minderung"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Vermögen und Verbindlichkeiten nehmen zu – die Bilanzsumme steigt."
    },
    {
     "frage": "Eine Lieferantenverbindlichkeit wird in ein Darlehen umgewandelt. Was liegt vor?",
     "antworten": [
      "Aktivtausch",
      "Passivtausch",
      "Bilanzverlängerung",
      "Bilanzverkürzung"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Zwei Passivposten ändern sich gegenläufig, die Bilanzsumme bleibt gleich."
    },
    {
     "frage": "Wohin wird der Saldo des GuV-Kontos übertragen?",
     "antworten": [
      "Auf das Bankkonto",
      "Auf das Eigenkapitalkonto",
      "Auf das Kassenkonto",
      "Auf das Konto Verbindlichkeiten"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Gewinn erhöht, Verlust mindert das Eigenkapital."
    },
    {
     "frage": "Ein im Handelsregister eingetragener Einzelkaufmann ermittelt seinen Gewinn. Welche Methode gilt?",
     "antworten": [
      "Einnahmenüberschussrechnung nach § 4 Abs. 3 EStG",
      "Pauschalierung nach § 13a EStG",
      "Betriebsvermögensvergleich nach § 5 Abs. 1 EStG",
      "Nach Wahl, ohne Regel"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Kaufleute sind buchführungspflichtig (§§ 238 ff. HGB, § 140 AO), deshalb gilt der BV-Vergleich nach § 5 Abs. 1 EStG."
    },
    {
     "frage": "Welche Umsatzgrenze gilt nach § 141 AO für gewerbliche Unternehmer ohne HGB-Pflicht?",
     "antworten": [
      "über 600.000 €",
      "über 500.000 €",
      "über 800.000 €",
      "über 1.000.000 €"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "§ 141 Abs. 1 AO: Umsatz über 800.000 € oder Gewinn über 80.000 €, eine der beiden Grenzen reicht."
    },
    {
     "frage": "Freiberufler Gehlhardt hat einen Gewinn von 610.000 € und einen Umsatz von 6,3 Mio. €, er führt keine freiwilligen Bücher. Welche Gewinnermittlung gilt?",
     "antworten": [
      "BV-Vergleich nach § 5 EStG, weil die Umsätze so hoch sind",
      "Betriebsvermögensvergleich nach § 4 Abs. 1 EStG",
      "Gar keine Gewinnermittlung",
      "Einnahmenüberschussrechnung nach § 4 Abs. 3 EStG"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Als Freiberufler ohne Kaufmannseigenschaft greifen §§ 140, 141 AO nicht, hohe Umsätze ändern nichts (Aufgabe 1b)."
    },
    {
     "frage": "Architekt Maier ist Freiberufler und führt freiwillig Bücher. Welche Gewinnermittlung gilt?",
     "antworten": [
      "Einnahmenüberschussrechnung nach § 4 Abs. 3 EStG",
      "Betriebsvermögensvergleich nach § 4 Abs. 1 EStG",
      "Betriebsvermögensvergleich nach § 5 EStG",
      "Gar keine Gewinnermittlung"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Freiwillige Buchführung schließt § 4 Abs. 3 aus. § 5 gilt nur für Gewerbetreibende (Aufgabe 1c)."
    },
    {
     "frage": "Betriebsvermögen 31.12.2026 −30.000 €, 31.12.2025 60.000 €, Entnahmen 100.000 €, Einlagen 5.000 €. Wie hoch ist der Gewinn nach § 4 Abs. 1 EStG?",
     "antworten": [
      "5.000 €",
      "−5.000 €",
      "95.000 €",
      "−90.000 €"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "−30.000 € − 60.000 € = −90.000 €, + 100.000 € Entnahmen − 5.000 € Einlagen = 5.000 € (Aufgabe 2a)."
    },
    {
     "frage": "Betriebsvermögen 31.12.2026 −70.000 €, 31.12.2025 −50.000 €, Einlagen 20.000 €, keine Entnahmen. Wie lautet das Ergebnis nach § 4 Abs. 1 EStG?",
     "antworten": [
      "Gewinn 40.000 €",
      "Verlust 40.000 €",
      "Verlust 20.000 €",
      "Gewinn 20.000 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "−70.000 € − (−50.000 €) = −20.000 €, minus 20.000 € Einlagen = −40.000 €, also Verlust 40.000 € (Aufgabe 2d)."
    }
   ],
   "raetsel": [
    {
     "wort": "INVENTUR",
     "hinweis": "Bestandsaufnahme durch Zählen, Messen, Wiegen"
    },
    {
     "wort": "INVENTAR",
     "hinweis": "Ausführliches Bestandsverzeichnis in Staffelform"
    },
    {
     "wort": "BILANZ",
     "hinweis": "Kurzfassung des Inventars in Kontenform"
    },
    {
     "wort": "AKTIVA",
     "hinweis": "Linke Seite der Bilanz"
    },
    {
     "wort": "PASSIVA",
     "hinweis": "Rechte Seite der Bilanz"
    },
    {
     "wort": "SOLL",
     "hinweis": "Linke Seite eines Kontos"
    },
    {
     "wort": "HABEN",
     "hinweis": "Rechte Seite eines Kontos"
    },
    {
     "wort": "BELEG",
     "hinweis": "Ohne ihn keine Buchung"
    },
    {
     "wort": "EIGENKAPITAL",
     "hinweis": "Vermögen minus Schulden"
    },
    {
     "wort": "AUFWAND",
     "hinweis": "Mindert das Eigenkapital"
    },
    {
     "wort": "ERTRAG",
     "hinweis": "Erhöht das Eigenkapital"
    },
    {
     "wort": "SALDO",
     "hinweis": "Unterschied zwischen Soll- und Habenseite"
    }
   ],
   "paragrafen": [
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 1 HGB; §§ 238 ff. HGB; § 241a HGB (Aufgabe 1a)",
     "text": "Der Getränkehändler Tross ist Kaufmann. Die Befreiung nach § 241a HGB greift nicht, weil er an zwei aufeinanderfolgenden Stichtagen die Schwellen überschritten hat. Deshalb gilt die Buchführungspflicht nach §§ 238 ff. HGB und der BV-Vergleich nach § 5 Abs. 1 EStG."
    },
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 141 AO",
     "text": "Gewerbliche Unternehmer ohne HGB-Pflicht werden buchführungspflichtig, wenn der Umsatz über 800.000 € oder der Gewinn über 80.000 € liegt. Eine der beiden Grenzen reicht. Die Pflicht beginnt mit dem Wirtschaftsjahr nach der Mitteilung des Finanzamts (§ 141 Abs. 2 AO)."
    },
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 4 Abs. 3 EStG; § 18 Abs. 1 Nr. 1 EStG (Aufgabe 1b)",
     "text": "Ein Freiberufler ist kein Kaufmann und kein Gewerbetreibender. Die Grenzen der §§ 140, 141 AO greifen nicht, auch bei 6,3 Mio. € Umsatz und 610.000 € Gewinn. Ohne freiwillige Bücher bleibt es bei der EÜR."
    },
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 4 Abs. 1 EStG (Aufgabe 1c)",
     "text": "Ein Freiberufler, der freiwillig Bücher führt und Abschlüsse macht, ermittelt den Gewinn per BV-Vergleich. Beispiel Architekt Maier (Gewinn 18.000 €): Freiwillige Bücher schließen § 4 Abs. 3 aus. § 5 gilt nicht, weil er kein Gewerbetreibender ist."
    },
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 4 Abs. 1 EStG; § 13a EStG (Aufgabe 1e)",
     "text": "Landwirt Harder ist nicht im Handelsregister eingetragen, führt aber freiwillig Bücher. Die Grenzen des § 141 AO sind nicht überschritten (Umsatz 430.000 €, Gewinn 36.000 €). Er ermittelt deshalb den Gewinn per BV-Vergleich nach § 4 Abs. 1 EStG."
    },
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 4 Abs. 1 S. 1 EStG (Aufgabe 2)",
     "text": "Gewinn = Betriebsvermögen am Jahresende minus Betriebsvermögen am Vorjahresende, plus Entnahmen, minus Einlagen. Entnahmen erhöhen den Gewinn, Einlagen mindern ihn."
    },
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 4 Abs. 1 S. 1 EStG (Beispiel a)",
     "text": "Beispiel a: BV 2026 −30.000 €, BV 2025 60.000 €, Entnahmen 100.000 €, Einlagen 5.000 €. Rechnung: −90.000 € + 100.000 € − 5.000 € = Gewinn 5.000 €."
    },
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 4 Abs. 1 S. 1 EStG (Beispiel b)",
     "text": "Beispiel b: BV 2026 25.000 €, BV 2025 −20.000 €, Entnahmen 10.000 €, Einlagen 15.000 €. Minus mal minus ergibt plus: 25.000 € − (−20.000 €) = 45.000 €, also Gewinn 40.000 €."
    },
    {
     "gruppe": "Gewinnermittlungsarten und Betriebsvermögensvergleich",
     "ref": "§ 4 Abs. 1 S. 1 EStG (Beispiel d)",
     "text": "Beispiel d: BV 2026 −70.000 €, BV 2025 −50.000 €, Einlagen 20.000 €, keine Entnahmen. Ergebnis: −20.000 € − 20.000 € = Verlust 40.000 €. Negatives Betriebsvermögen heißt: die Schulden sind höher als das Vermögen."
    }
   ],
   "themenInfo": {
    "Gewinnermittlungsarten und Betriebsvermögensvergleich": {
     "ueberblick": "Die Gewinnermittlungsart hängt von Buchführungspflicht und freiwilliger Buchführung ab, nicht von der Berufsart allein. Buchführung führt zum Betriebsvermögensvergleich (§ 4 Abs. 1, § 5 EStG), sonst bleibt es bei der EÜR (§ 4 Abs. 3 EStG).",
     "achten": [
      "1. Prüfschema: Buchführungspflicht nach HGB oder § 140 AO? Wenn nein: § 141 AO prüfen. Wenn nein: freiwillige Bücher?",
      "2. Kaufmann (§ 1 HGB) mit Buchführungspflicht: BV-Vergleich nach § 5 Abs. 1 EStG.",
      "3. Freiberufler: Die §§ 140, 141 AO greifen nicht. Ohne freiwillige Bücher bleibt es bei der EÜR.",
      "4. BV-Formel: Gewinn = BV Ende − BV Anfang + Entnahmen − Einlagen. Minus mal minus ergibt plus.",
      "5. Schwellen merken: 800.000 € Umsatz oder 80.000 € Gewinn (§ 141 AO)."
     ],
     "fallen": [
      "Freiberufler mit freiwilligen Büchern müssen den BV-Vergleich nehmen, auch wenn § 4 Abs. 3 einfacher wäre.",
      "§ 141 AO: Eine Grenze reicht. Die Pflicht beginnt erst mit dem Wirtschaftsjahr nach der Mitteilung des Finanzamts.",
      "Entnahmen werden addiert, Einlagen abgezogen. Wer das vertauscht, bekommt einen falschen Gewinn.",
      "Negatives Betriebsvermögen ist kein Rechenfehler: Die Schulden sind größer als das Vermögen.",
      "Bei b) gilt 25.000 − (−20.000) = 45.000, nicht 5.000."
     ],
     "pruefung": "hoch",
     "pruefungText": "Prüfung: jede Gewinnermittlungsart mit Rechtsgrundlage begründen und beim BV-Vergleich den Rechenweg zeigen.",
     "quelle": "Unterlagen"
    }
   }
  },
  {
   "id": "lf3",
   "nummer": 3,
   "titel": "Verträge schließen und erfüllen",
   "beschreibung": "Geschäftsfähigkeit, Willenserklärungen und der Kaufvertrag.",
   "farbe": "#f59e0b",
   "lernziele": [
    "Ich kann die Stufen der Geschäftsfähigkeit unterscheiden.",
    "Ich kann erklären, wie ein Vertrag zustande kommt.",
    "Ich kenne die Pflichten aus dem Kaufvertrag.",
    "Ich kann die Rechte des Käufers bei Mängeln nennen."
   ],
   "themen": [
    {
     "titel": "Geschäftsfähigkeit",
     "text": "Geschäftsfähigkeit ist die Fähigkeit, Rechtsgeschäfte wirksam abzuschließen.\n- **Geschäftsunfähig:** Kinder unter 7 Jahren. Ihre Willenserklärungen sind nichtig.\n- **Beschränkt geschäftsfähig:** von 7 bis unter 18 Jahren. Verträge ohne Zustimmung der gesetzlichen Vertreter sind schwebend unwirksam.\n- **Voll geschäftsfähig:** ab 18 Jahren.\nAusnahme: Was Minderjährige mit eigenem Taschengeld sofort bezahlen, ist von Anfang an wirksam.",
     "merke": "Unter 7: geschäftsunfähig. 7 bis 17: beschränkt. Ab 18: voll geschäftsfähig."
    },
    {
     "titel": "So entsteht ein Vertrag",
     "text": "Ein Vertrag kommt durch zwei **übereinstimmende Willenserklärungen** zustande: **Antrag** (Angebot) und **Annahme**.\n- Eine Schaufensterauslage oder ein Prospekt ist kein Antrag, sondern nur eine Aufforderung, selbst ein Angebot abzugeben.\n- Schweigen gilt grundsätzlich nicht als Annahme.\n- Verträge sind in der Regel formfrei. Ausnahme zum Beispiel: Der Grundstückskauf muss notariell beurkundet werden.",
     "merke": "Antrag + Annahme = Vertrag."
    },
    {
     "titel": "Der Kaufvertrag",
     "text": "Mit dem Kaufvertrag entstehen Pflichten (**Verpflichtungsgeschäft**):\n- **Verkäufer:** Sache mangelfrei übergeben und das Eigentum verschaffen.\n- **Käufer:** Kaufpreis zahlen und die Sache abnehmen.\nMit Übergabe und Zahlung werden die Pflichten erfüllt (**Erfüllungsgeschäft**).\n**Besitz** ist die tatsächliche Herrschaft über eine Sache, **Eigentum** die rechtliche.",
     "merke": "Wer ein Buch ausleiht, ist Besitzer – Eigentümer bleibt der Verleiher."
    },
    {
     "titel": "Wenn etwas schiefgeht",
     "text": "Ist die Ware mangelhaft, hat der Käufer zunächst Anspruch auf **Nacherfüllung**: Nachbesserung oder Ersatzlieferung.\nErst wenn die Nacherfüllung scheitert, kommen in Betracht:\n- Rücktritt vom Vertrag\n- Minderung des Kaufpreises\n- Schadensersatz\nMängelansprüche bei beweglichen Sachen verjähren in der Regel nach **2 Jahren**. Die regelmäßige Verjährungsfrist beträgt **3 Jahre** und beginnt am Ende des Jahres, in dem der Anspruch entstanden ist.",
     "merke": "Zuerst Nacherfüllung – dann Rücktritt oder Minderung."
    }
   ],
   "karten": [
    {
     "vorne": "Was bedeutet Geschäftsfähigkeit?",
     "hinten": "Die Fähigkeit, Rechtsgeschäfte selbstständig und wirksam abzuschließen."
    },
    {
     "vorne": "Wer ist geschäftsunfähig?",
     "hinten": "Kinder unter 7 Jahren (und dauerhaft Geisteskranke)."
    },
    {
     "vorne": "Was bedeutet „schwebend unwirksam“?",
     "hinten": "Der Vertrag eines beschränkt Geschäftsfähigen wird erst wirksam, wenn die gesetzlichen Vertreter ihn genehmigen."
    },
    {
     "vorne": "Wie kommt ein Vertrag zustande?",
     "hinten": "Durch zwei übereinstimmende Willenserklärungen: Antrag und Annahme."
    },
    {
     "vorne": "Ist eine Schaufensterauslage ein verbindliches Angebot?",
     "hinten": "Nein. Sie ist nur eine Aufforderung an Kunden, selbst ein Angebot abzugeben."
    },
    {
     "vorne": "Welche Pflichten hat der Verkäufer?",
     "hinten": "Die Sache mangelfrei übergeben und dem Käufer das Eigentum verschaffen."
    },
    {
     "vorne": "Welche Pflichten hat der Käufer?",
     "hinten": "Den Kaufpreis zahlen und die Sache abnehmen."
    },
    {
     "vorne": "Unterschied zwischen Besitz und Eigentum?",
     "hinten": "Besitz = tatsächliche Herrschaft über eine Sache. Eigentum = rechtliche Herrschaft."
    },
    {
     "vorne": "Welches Recht hat der Käufer bei einem Mangel zuerst?",
     "hinten": "Nacherfüllung: Nachbesserung oder Ersatzlieferung."
    },
    {
     "vorne": "Wie lang ist die regelmäßige Verjährungsfrist?",
     "hinten": "3 Jahre, beginnend am Ende des Jahres, in dem der Anspruch entstanden ist."
    }
   ],
   "quiz": [
    {
     "frage": "Ab welchem Alter ist man voll geschäftsfähig?",
     "antworten": [
      "16 Jahre",
      "18 Jahre",
      "21 Jahre",
      "14 Jahre"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Mit Vollendung des 18. Lebensjahres."
    },
    {
     "frage": "Wodurch kommt ein Vertrag zustande?",
     "antworten": [
      "Durch Antrag und Annahme",
      "Durch Zahlung",
      "Durch Lieferung",
      "Durch eine Rechnung"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Zwei übereinstimmende Willenserklärungen sind nötig."
    },
    {
     "frage": "Was ist die Hauptpflicht des Käufers?",
     "antworten": [
      "Die Ware prüfen",
      "Den Kaufpreis zahlen und die Ware abnehmen",
      "Eine Quittung ausstellen",
      "Die Ware versichern"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Zahlung und Abnahme sind die Pflichten des Käufers."
    },
    {
     "frage": "Ein Sechsjähriger kauft ein Spielzeug. Der Vertrag ist …",
     "antworten": [
      "wirksam",
      "schwebend unwirksam",
      "nichtig",
      "anfechtbar"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Kinder unter 7 sind geschäftsunfähig – ihre Willenserklärungen sind nichtig."
    },
    {
     "frage": "Wer ein Auto mietet, ist …",
     "antworten": [
      "Eigentümer",
      "Besitzer",
      "Eigentümer und Besitzer",
      "keines von beidem"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Der Mieter hat die tatsächliche Herrschaft (Besitz), Eigentümer bleibt der Vermieter."
    },
    {
     "frage": "Wie ist eine Ware im Schaufenster rechtlich einzuordnen?",
     "antworten": [
      "Als verbindlicher Antrag",
      "Als Annahme",
      "Als Aufforderung, ein Angebot abzugeben",
      "Als Kaufvertrag"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Der Händler will sich nicht gegenüber jedem binden."
    },
    {
     "frage": "Eine 15-Jährige kauft ohne Wissen der Eltern ein teures Smartphone auf Raten. Der Vertrag ist …",
     "antworten": [
      "sofort wirksam",
      "schwebend unwirksam",
      "von Anfang an nichtig",
      "nur mündlich gültig"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Er hängt von der Genehmigung der gesetzlichen Vertreter ab."
    },
    {
     "frage": "Welches Recht steht dem Käufer bei mangelhafter Ware vorrangig zu?",
     "antworten": [
      "Rücktritt",
      "Minderung",
      "Nacherfüllung",
      "Schadensersatz"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Der Verkäufer bekommt zuerst die Chance, nachzubessern oder neu zu liefern."
    },
    {
     "frage": "Welcher Vertrag muss notariell beurkundet werden?",
     "antworten": [
      "Kauf eines Gebrauchtwagens",
      "Kauf eines Grundstücks",
      "Mietvertrag über ein Zimmer",
      "Kauf eines Laptops"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Für Grundstückskäufe schreibt das Gesetz die notarielle Beurkundung vor."
    },
    {
     "frage": "Ein Anspruch entsteht im März 2024. Wann beginnt die regelmäßige Verjährungsfrist?",
     "antworten": [
      "Im März 2024",
      "Am 31.12.2024",
      "Am 01.01.2024",
      "Im März 2025"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Sie beginnt mit dem Schluss des Jahres, in dem der Anspruch entstanden ist."
    }
   ],
   "raetsel": [
    {
     "wort": "ANTRAG",
     "hinweis": "Erste Willenserklärung beim Vertragsschluss"
    },
    {
     "wort": "ANNAHME",
     "hinweis": "Zweite Willenserklärung beim Vertragsschluss"
    },
    {
     "wort": "KAUFVERTRAG",
     "hinweis": "Verpflichtet zu Lieferung und Zahlung"
    },
    {
     "wort": "EIGENTUM",
     "hinweis": "Rechtliche Herrschaft über eine Sache"
    },
    {
     "wort": "BESITZ",
     "hinweis": "Tatsächliche Herrschaft über eine Sache"
    },
    {
     "wort": "MANGEL",
     "hinweis": "Fehler an der gelieferten Ware"
    },
    {
     "wort": "NICHTIG",
     "hinweis": "Von Anfang an unwirksam"
    },
    {
     "wort": "VERJÄHRUNG",
     "hinweis": "Nach ihr kann ein Anspruch nicht mehr durchgesetzt werden"
    },
    {
     "wort": "RÜCKTRITT",
     "hinweis": "Rückabwicklung des Vertrags nach gescheiterter Nacherfüllung"
    },
    {
     "wort": "MINDERUNG",
     "hinweis": "Herabsetzung des Kaufpreises"
    },
    {
     "wort": "NOTAR",
     "hinweis": "Beurkundet den Grundstückskauf"
    }
   ],
   "paragrafen": []
  },
  {
   "id": "lf5",
   "nummer": 5,
   "titel": "Sozialversicherung und Lohnnebenkosten",
   "beschreibung": "Die fünf Zweige der Sozialversicherung, ihre Beiträge und die Pflichten des Arbeitgebers.",
   "farbe": "#0f6b6f",
   "lernziele": [
    "Ich kann die fünf Zweige der Sozialversicherung und ihre Träger nennen.",
    "Ich weiß, wer die Beiträge trägt und wer sie zahlt.",
    "Ich kenne die Beitragssätze und Beitragsbemessungsgrenzen 2026.",
    "Ich kann Umlagen U1, U2 und U3 unterscheiden."
   ],
   "themen": [],
   "paragrafen": [
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "SGB V",
     "text": "Die Krankenversicherung (SGB V) zahlt Vorsorge, Krankenbehandlung, Krankengeld, Zahnersatz, Reha und das Mutterschaftsgeld. Träger sind die Krankenkassen."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "SGB XI",
     "text": "Die Pflegeversicherung hilft bei Pflegebedürftigkeit. Träger sind die Pflegekassen bei den Krankenkassen."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "SGB VI",
     "text": "Die Rentenversicherung zahlt Reha, Alters-, Erwerbsminderungs- und Hinterbliebenenrenten und Zuschüsse zur Krankenversicherung der Rentner. Träger ist die Deutsche Rentenversicherung."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "SGB III",
     "text": "Die Arbeitsförderung zahlt Arbeitslosengeld, Kurzarbeitergeld und Insolvenzgeld. Sie vermittelt Arbeit, berät zum Beruf und fördert Aus- und Weiterbildung. Träger ist die Bundesagentur für Arbeit."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "SGB VII, § 150 Abs. 1 SGB VII",
     "text": "Die Unfallversicherung bietet Prävention, Heilbehandlung, Verletztengeld sowie Unfall- und Hinterbliebenenrenten. Den Beitrag zahlt allein der Unternehmer. Träger sind die Berufsgenossenschaften."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "§ 249 Abs. 1 SGB V",
     "text": "Den Beitrag zur Krankenversicherung samt Zusatzbeitrag tragen Arbeitgeber und Arbeitnehmer je zur Hälfte."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "§ 58 Abs. 1 SGB XI",
     "text": "Den Pflegeversicherungsbeitrag tragen beide je zur Hälfte. Den Zuschlag für Kinderlose zahlt der Arbeitnehmer allein. In Sachsen ist die Aufteilung anders (§ 58 Abs. 3 SGB XI)."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "§ 168 Abs. 1 Nr. 1 SGB VI",
     "text": "Den Rentenversicherungsbeitrag tragen Arbeitgeber und Arbeitnehmer je zur Hälfte."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "§ 346 Abs. 1 SGB III",
     "text": "Den Beitrag zur Arbeitslosenversicherung tragen beide je zur Hälfte."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "§ 28d SGB IV",
     "text": "Der Gesamtsozialversicherungsbeitrag besteht aus den Beiträgen zur Kranken-, Pflege-, Renten- und Arbeitslosenversicherung."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "§ 28e Abs. 1, § 28g SGB IV",
     "text": "Der Arbeitgeber schuldet und zahlt den Gesamtsozialversicherungsbeitrag. Den Arbeitnehmeranteil zieht er vom Lohn ab."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "§ 28h Abs. 1 SGB IV",
     "text": "Einzugsstelle ist die Krankenkasse des Arbeitnehmers. Sie verteilt das Geld an die anderen Träger."
    },
    {
     "gruppe": "Die fünf Zweige der Sozialversicherung",
     "ref": "§ 23 Abs. 1 Satz 2 SGB IV",
     "text": "Die Beiträge sind spätestens am drittletzten Bankarbeitstag des Monats fällig, in dem gearbeitet wurde."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 241 SGB V",
     "text": "Der allgemeine Beitragssatz zur Krankenversicherung beträgt 14,6 %. Davon zahlt der Arbeitnehmer 7,3 %."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 242, § 242a SGB V",
     "text": "Dazu kommt ein Zusatzbeitrag der Krankenkasse. Der durchschnittliche Zusatzbeitrag 2026 beträgt 2,9 %, der Arbeitnehmer zahlt 1,45 %."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 6 Abs. 6 und 7, § 223 Abs. 3 SGB V",
     "text": "Die Versicherungspflichtgrenze 2026 liegt bei 77.400 € im Jahr (6.450 € im Monat). Die Beitragsbemessungsgrenze für Kranken- und Pflegeversicherung beträgt 69.750 € im Jahr (5.812,50 € im Monat). Verdienst darüber ist beitragsfrei."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 55 Abs. 1 SGB XI",
     "text": "Der Beitragssatz zur Pflegeversicherung beträgt 3,6 %. Der Arbeitnehmer zahlt 1,8 %."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 55 Abs. 3 SGB XI",
     "text": "Kinderlose ab 23 Jahren zahlen 0,6 % Zuschlag, der Arbeitnehmer dann also 2,4 %. Ab dem 2. Kind unter 25 Jahren gibt es einen Abschlag von 0,25 % je Kind. Der Arbeitnehmeranteil beträgt bei 2 Kindern 1,55 %, bei 3 Kindern 1,30 %, bei 4 Kindern 1,05 % und ab 5 Kindern 0,80 %."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 158, § 159 SGB VI",
     "text": "Der Beitragssatz zur Rentenversicherung beträgt 18,6 %. Der Arbeitnehmer zahlt 9,3 %. Die Beitragsbemessungsgrenze 2026 beträgt bundesweit 101.400 € im Jahr (8.450 € im Monat)."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 341 Abs. 2 und 4 SGB III",
     "text": "Der Beitragssatz zur Arbeitslosenversicherung beträgt 2,6 %. Der Arbeitnehmer zahlt 1,3 %. Es gilt die Beitragsbemessungsgrenze der Rentenversicherung."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 1, § 3 Abs. 1 AAG",
     "text": "Die Umlage U1 (Entgeltfortzahlung bei Krankheit) zahlen nur Arbeitgeber mit bis zu 30 Arbeitnehmern. Azubis und schwerbehinderte Menschen zählen nicht mit, Teilzeitkräfte anteilig. Die Umlage U2 (Mutterschaft) zahlen alle Arbeitgeber. Sie erstattet 100 % (Zuschuss zum Mutterschaftsgeld nach § 20 MuSchG und Mutterschutzlohn)."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§ 7 AAG",
     "text": "Die Umlagen trägt der Arbeitgeber allein. Die Höhe legt die Krankenkasse in ihrer Satzung fest."
    },
    {
     "gruppe": "Beiträge berechnen: Grenzen und Beitragssätze 2026",
     "ref": "§§ 358, 360 SGB III",
     "text": "Die Insolvenzgeldumlage (U3) zahlt nur der Arbeitgeber. 2026 beträgt sie 0,15 % des rentenversicherungspflichtigen Entgelts, auch für Auszubildende."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§ 19 EStG, § 2 LStDV",
     "text": "Arbeitslohn ist alles, was ein Arbeitnehmer für seine Arbeit bekommt: Gehalt, Zulagen und Sachbezüge. Davon gehen Steuern und Sozialversicherung ab."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§ 14 SGB IV",
     "text": "Arbeitsentgelt in der Sozialversicherung sind alle laufenden und einmaligen Einnahmen aus der Beschäftigung. Steuerfreie oder beitragsfreie Teile können dazu führen, dass Steuer-Brutto und SV-Brutto verschieden hoch sind."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§§ 38, 38a, 39b EStG",
     "text": "Der Arbeitgeber behält die Lohnsteuer vom Lohn ein. Ihre Höhe hängt vom Brutto und der Steuerklasse ab. In Steuerklasse III ist sie wegen des Splittingtarifs deutlich niedriger als in Klasse I."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§§ 3, 4 SolzG",
     "text": "Solidaritätszuschlag fällt erst an, wenn die Lohnsteuer über der Freigrenze liegt. Im Monat waren das 2025 1.662,50 € Lohnsteuer in Steuerklasse I und 3.325 € in Steuerklasse III. Normale Gehälter zahlen deshalb meist keinen Soli."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§ 51a EStG, Kirchensteuergesetz des Landes",
     "text": "Kirchensteuer zahlen nur Kirchenmitglieder. In Niedersachsen beträgt sie 9 % der Lohnsteuer; der Betrag wird auf volle Cent abgerundet."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§ 108 GewO",
     "text": "Der Arbeitnehmer bekommt eine Abrechnung in Textform. Sie zeigt Brutto, die einzelnen Abzüge und den Auszahlungsbetrag."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§ 249 SGB V, § 58 SGB XI, § 168 SGB VI, § 346 SGB III",
     "text": "Der Arbeitgeberanteil ist in KV (inkl. halbem Zusatzbeitrag), RV und AV genauso hoch wie der Arbeitnehmeranteil. In der PV zahlt der Arbeitgeber immer 1,8 % (außer in Sachsen): Den Kinderlosenzuschlag trägt nur der Arbeitnehmer, den Kinderabschlag bekommt nur der Arbeitnehmer."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§ 3 Nr. 62 EStG",
     "text": "Der gesetzliche Arbeitgeberanteil zur Sozialversicherung ist steuerfrei. Er steht nicht im Brutto, ist aber für den Betrieb zusätzlicher Personalaufwand."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§ 41a EStG",
     "text": "Lohn- und Kirchensteuer meldet der Arbeitgeber bis zum 10. des Folgemonats an und führt sie ans Finanzamt ab (bei monatlicher Anmeldung)."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "§ 4 Abs. 4 EStG",
     "text": "Bruttogehalt und Arbeitgeberanteil sind Betriebsausgaben. Der gesamte Personalaufwand eines Arbeitnehmers ist also Brutto plus Arbeitgeberanteil."
    },
    {
     "gruppe": "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung",
     "ref": "Verrechnungsmethode (SKR 03 / SKR 04)",
     "text": "Gebucht wird über Verrechnungskonten: 1. SV-Vorauszahlung: 1759 (3759) an Bank. 2. Gehälter 4120 (6020) an Lohn- und Gehaltsverrechnung 1755 (3790). 3. 1755 an Verbindlichkeiten Lohn- und Kirchensteuer 1741 (3730). 4. 1755 an 1759 (AN-Anteil SV). 5. Gesetzliche soziale Aufwendungen 4130 (6110) an 1759 (AG-Anteil). 6. 1755 an Verbindlichkeiten Lohn und Gehalt 1740 (3720). 7. Netto: 1740 an Bank. 8. Steuern: 1741 an Bank. Am Ende sind 1755, 1759, 1740 und 1741 ausgeglichen."
    }
   ],
   "karten": [
    {
     "vorne": "Nenne die fünf Zweige der Sozialversicherung.",
     "hinten": "Krankenversicherung (SGB V), Pflegeversicherung (SGB XI), Rentenversicherung (SGB VI), Arbeitslosenversicherung (SGB III), Unfallversicherung (SGB VII)."
    },
    {
     "vorne": "Welcher Zweig wird allein vom Arbeitgeber bezahlt?",
     "hinten": "Die Unfallversicherung (§ 150 Abs. 1 SGB VII). Sie geht direkt an die Berufsgenossenschaft."
    },
    {
     "vorne": "Woraus besteht der Gesamtsozialversicherungsbeitrag?",
     "hinten": "Aus den Beiträgen zur Kranken-, Pflege-, Renten- und Arbeitslosenversicherung (§ 28d SGB IV). Die Unfallversicherung gehört nicht dazu."
    },
    {
     "vorne": "Wer zahlt den Gesamtsozialversicherungsbeitrag an wen?",
     "hinten": "Der Arbeitgeber schuldet und zahlt ihn (§ 28e SGB IV) an die Krankenkasse des Arbeitnehmers als Einzugsstelle (§ 28h SGB IV)."
    },
    {
     "vorne": "Wann sind die Beiträge fällig?",
     "hinten": "Spätestens am drittletzten Bankarbeitstag des Monats, in dem gearbeitet wurde (§ 23 Abs. 1 Satz 2 SGB IV)."
    },
    {
     "vorne": "Wie hoch ist der Arbeitnehmeranteil 2026 in den einzelnen Zweigen?",
     "hinten": "KV 7,3 % + 1,45 % Zusatzbeitrag, PV 1,8 % (kinderlos ab 23: 2,4 %), RV 9,3 %, AV 1,3 %. Zusammen 21,15 %, kinderlos 21,75 %."
    },
    {
     "vorne": "Was ist der Unterschied zwischen Versicherungspflichtgrenze und Beitragsbemessungsgrenze?",
     "hinten": "Versicherungspflichtgrenze (6.450 €/Monat): ab hier darf man aus der gesetzlichen Krankenversicherung aussteigen. Beitragsbemessungsgrenze (KV/PV 5.812,50 €, RV/AV 8.450 €): bis hierhin werden Beiträge berechnet."
    },
    {
     "vorne": "Was zahlt ein Kinderloser ab 23 in der Pflegeversicherung?",
     "hinten": "Einen Zuschlag von 0,6 %, den der Arbeitnehmer allein trägt: Anteil 2,4 % statt 1,8 % (§ 55 Abs. 3 SGB XI)."
    },
    {
     "vorne": "Wie sinkt der Pflegebeitrag mit Kindern?",
     "hinten": "Ab dem 2. Kind unter 25: Abschlag 0,25 % je Kind. 2 Kinder 1,55 %, 3 Kinder 1,30 %, 4 Kinder 1,05 %, ab 5 Kindern 0,80 %."
    },
    {
     "vorne": "Was sind die Umlagen U1, U2 und U3?",
     "hinten": "U1: Entgeltfortzahlung bei Krankheit (nur Betriebe bis 30 Arbeitnehmer). U2: Mutterschaft (alle Arbeitgeber). U3: Insolvenzgeld (0,15 % 2026). Alle zahlt der Arbeitgeber allein."
    },
    {
     "vorne": "Berechnungsschema der Entgeltabrechnung?",
     "hinten": "Brutto (+ sonstige Bezüge) − Lohnsteuer − Soli − Kirchensteuer − AN-Anteile KV, PV, RV, AV = Netto; +/− sonstige Bezüge und Abzüge = Auszahlungsbetrag."
    },
    {
     "vorne": "Worin unterscheiden sich AN- und AG-Anteil zur Sozialversicherung?",
     "hinten": "KV (inkl. halbem Zusatzbeitrag), RV und AV gleich hoch. PV: AG immer 1,8 % (außer Sachsen); Kinderlosenzuschlag zahlt nur der AN, den Kinderabschlag bekommt nur der AN."
    },
    {
     "vorne": "Buchungen bei der Verrechnungsmethode (SKR 03)?",
     "hinten": "1759 an Bank (SV-Vorauszahlung) · 4120 an 1755 (Brutto) · 1755 an 1741 (Steuern) · 1755 an 1759 (AN-Anteil) · 4130 an 1759 (AG-Anteil) · 1755 an 1740 (Netto) · 1740 an Bank · 1741 an Bank."
    },
    {
     "vorne": "Wie hoch ist der Personalaufwand für einen Arbeitnehmer?",
     "hinten": "Bruttogehalt + Arbeitgeberanteil zur Sozialversicherung (beides Betriebsausgaben, § 4 Abs. 4 EStG). Bei Jessie Mayers: 3.600 € + 761,40 € = 4.361,40 €."
    },
    {
     "vorne": "Fälligkeit SV-Beiträge und Lohnsteuer?",
     "hinten": "SV: drittletzter Bankarbeitstag des Beschäftigungsmonats (§ 23 SGB IV). Lohn- und Kirchensteuer: Anmeldung und Zahlung bis zum 10. des Folgemonats (§ 41a EStG)."
    }
   ],
   "quiz": [
    {
     "frage": "Wie viele Zweige hat die gesetzliche Sozialversicherung?",
     "antworten": [
      "Vier",
      "Sechs",
      "Drei",
      "Fünf"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung."
    },
    {
     "frage": "Welchen Sozialversicherungszweig bezahlt der Arbeitgeber allein?",
     "antworten": [
      "Die Rentenversicherung",
      "Die Unfallversicherung",
      "Die Pflegeversicherung",
      "Die Arbeitslosenversicherung"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Den Beitrag zur Unfallversicherung zahlt allein der Unternehmer, § 150 Abs. 1 SGB VII."
    },
    {
     "frage": "Wer ist Träger der gesetzlichen Unfallversicherung?",
     "antworten": [
      "Die Berufsgenossenschaften",
      "Die Krankenkassen",
      "Die Deutsche Rentenversicherung",
      "Die Bundesagentur für Arbeit"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Träger sind die Berufsgenossenschaften (SGB VII). Der Beitrag läuft nicht über die Krankenkasse."
    },
    {
     "frage": "Wer ist Einzugsstelle für den Gesamtsozialversicherungsbeitrag?",
     "antworten": [
      "Das Finanzamt",
      "Die Berufsgenossenschaft",
      "Die Krankenkasse des Arbeitnehmers",
      "Die Deutsche Rentenversicherung"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Die Krankenkasse zieht ein und verteilt an die anderen Träger, § 28h Abs. 1 SGB IV."
    },
    {
     "frage": "Wann sind die Sozialversicherungsbeiträge spätestens fällig?",
     "antworten": [
      "Am drittletzten Bankarbeitstag des Monats, in dem gearbeitet wurde",
      "Am 10. des Folgemonats",
      "Am letzten Tag des Folgemonats",
      "Am 15. des Monats, in dem gearbeitet wurde"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Fälligkeit: drittletzter Bankarbeitstag des Arbeitsmonats, § 23 Abs. 1 Satz 2 SGB IV."
    },
    {
     "frage": "Wie viel Prozent vom allgemeinen Beitragssatz zur Krankenversicherung (14,6 %) zahlt der Arbeitnehmer?",
     "antworten": [
      "7,3 %",
      "14,6 %",
      "8,75 %",
      "9,3 %"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Der allgemeine Beitragssatz wird hälftig geteilt: 7,3 %, § 241 SGB V."
    },
    {
     "frage": "Der durchschnittliche Zusatzbeitrag 2026 beträgt 2,9 %. Wie viel davon zahlt der Arbeitnehmer?",
     "antworten": [
      "2,9 %",
      "1,45 %",
      "0,725 %",
      "Nichts"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Auch den Zusatzbeitrag tragen beide je zur Hälfte: 1,45 %, § 249 Abs. 1 SGB V."
    },
    {
     "frage": "Welche monatliche Grenze gilt 2026 für die Beitragsbemessung in der Kranken- und Pflegeversicherung?",
     "antworten": [
      "6.450,00 €",
      "8.450,00 €",
      "7.000,00 €",
      "5.812,50 €"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "BBG Kranken-/Pflegeversicherung: 69.750 € im Jahr, 5.812,50 € im Monat, § 223 Abs. 3 SGB V."
    },
    {
     "frage": "Welche monatliche Grenze gilt 2026 für die Beitragsbemessung in der Renten- und Arbeitslosenversicherung?",
     "antworten": [
      "8.450,00 €",
      "5.812,50 €",
      "6.450,00 €",
      "9.000,00 €"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "BBG Rentenversicherung: 101.400 € im Jahr, 8.450 € im Monat, § 159 SGB VI. Sie gilt auch für die Arbeitslosenversicherung."
    },
    {
     "frage": "Ab welchem Monatsverdienst 2026 darf ein Angestellter aus der gesetzlichen Krankenversicherung ausscheiden (Versicherungspflichtgrenze)?",
     "antworten": [
      "Über 5.812,50 €",
      "Über 8.450 €",
      "Über 4.800 €",
      "Über 6.450 €"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Versicherungspflichtgrenze 2026: 77.400 € im Jahr, also 6.450 € im Monat, § 6 Abs. 6 SGB V. Nicht mit der Beitragsbemessungsgrenze verwechseln."
    },
    {
     "frage": "Wie hoch ist der Arbeitnehmeranteil zur Pflegeversicherung bei zwei Kindern unter 25 Jahren?",
     "antworten": [
      "1,8 %",
      "1,55 %",
      "2,4 %",
      "1,30 %"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Ab dem 2. Kind unter 25 gibt es 0,25 % Abschlag je Kind: 1,8 % − 0,25 % = 1,55 %, § 55 Abs. 3 SGB XI."
    },
    {
     "frage": "Lena ist 30, kinderlos und verdient 2.400 € brutto. Wie hoch ist ihr gesamter Arbeitnehmeranteil (KV mit Zusatzbeitrag, PV, RV, AV)?",
     "antworten": [
      "507,60 €",
      "540,00 €",
      "504,00 €",
      "522,00 €"
     ],
     "richtig": 3,
     "stufe": 3,
     "erklaerung": "KV 7,3 % + 1,45 %, PV 2,4 % (kinderlos), RV 9,3 %, AV 1,3 % = 21,75 % von 2.400 € = 522,00 €. Mit Kind wären es nur 507,60 €."
    },
    {
     "frage": "Brutto 7.000 €. Wie hoch ist der Arbeitnehmeranteil zur Krankenversicherung (7,3 % + 1,45 %)?",
     "antworten": [
      "612,50 €",
      "508,59 €",
      "739,38 €",
      "490,00 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Gedeckelt auf 5.812,50 €: 5.812,50 € × 8,75 % = 508,59 €. Die vollen 7.000 € ergäben 612,50 €."
    },
    {
     "frage": "Brutto 9.000 €. Wie hoch ist der Arbeitnehmeranteil zur Rentenversicherung?",
     "antworten": [
      "837,00 €",
      "785,85 €",
      "540,56 €",
      "1.571,70 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Beitragsbemessungsgrenze 8.450 €: 8.450 € × 9,3 % = 785,85 €. Der Arbeitnehmer zahlt nur den halben Satz."
    },
    {
     "frage": "Für welche Arbeitgeber gilt die Umlage U1 (Entgeltfortzahlung bei Krankheit)?",
     "antworten": [
      "Für alle Arbeitgeber",
      "Nur für Arbeitgeber mit mehr als 30 Arbeitnehmern",
      "Nur für Arbeitgeber mit Auszubildenden",
      "Nur für Arbeitgeber mit bis zu 30 Arbeitnehmern"
     ],
     "richtig": 3,
     "stufe": 3,
     "erklaerung": "U1 zahlen nur kleine Betriebe (bis 30 Arbeitnehmer; Azubis zählen nicht mit, Teilzeit anteilig), § 3 Abs. 1 AAG. U2 zahlen alle."
    },
    {
     "frage": "Wer zahlt die Insolvenzgeldumlage (U3), 2026 sind es 0,15 %?",
     "antworten": [
      "Der Arbeitgeber allein",
      "Arbeitgeber und Arbeitnehmer je zur Hälfte",
      "Der Arbeitnehmer allein",
      "Die Krankenkasse"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "Die Umlagen U1 bis U3 trägt der Arbeitgeber allein, §§ 358, 360 SGB III."
    },
    {
     "frage": "Was kommt im Berechnungsschema direkt nach dem Abzug von Steuern und Sozialversicherung?",
     "antworten": [
      "Das Nettoentgelt",
      "Der Auszahlungsbetrag",
      "Das sozialversicherungspflichtige Brutto",
      "Der Arbeitgeberanteil"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Brutto − Steuern − AN-Anteile SV = Nettoentgelt. Erst danach kommen sonstige Abzüge wie VWL oder Vorschuss, dann der Auszahlungsbetrag."
    },
    {
     "frage": "Jessie (23, kinderlos) verdient 3.600 € brutto. Wie hoch ist ihr Arbeitnehmeranteil zur Pflegeversicherung?",
     "antworten": [
      "64,80 €",
      "55,80 €",
      "86,40 €",
      "108,00 €"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "1,8 % + 0,6 % Kinderlosenzuschlag = 2,4 %; 3.600 € × 2,4 % = 86,40 €. Den Zuschlag zahlt sie allein (§ 58 Abs. 1 SGB XI)."
    },
    {
     "frage": "Wie hoch ist der Arbeitgeberanteil zur Pflegeversicherung bei 3.600 € Brutto für eine kinderlose 23-Jährige (nicht in Sachsen)?",
     "antworten": [
      "86,40 €",
      "64,80 €",
      "43,20 €",
      "75,60 €"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Der Arbeitgeber zahlt immer 1,8 %: 3.600 € × 1,8 % = 64,80 €. Der Zuschlag von 0,6 % betrifft nur den Arbeitnehmer."
    },
    {
     "frage": "Marcello hat zwei Kinder (15 und 18). Welcher PV-Satz gilt für seinen Arbeitnehmeranteil?",
     "antworten": [
      "1,8 %",
      "1,30 %",
      "1,55 %",
      "2,4 %"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Ab dem zweiten Kind unter 25 sinkt der AN-Anteil um 0,25 Prozentpunkte je Kind: 1,8 % − 0,25 % = 1,55 % (§ 55 Abs. 3 SGB XI)."
    },
    {
     "frage": "Wie wird der Arbeitgeberanteil zur Sozialversicherung gebucht (SKR 03)?",
     "antworten": [
      "Gehälter 4120 an Lohn- und Gehaltsverrechnung 1755",
      "Lohn- und Gehaltsverrechnung 1755 an Voraussichtliche Beitragsschuld SV 1759",
      "Voraussichtliche Beitragsschuld SV 1759 an Bank 1200",
      "Gesetzliche soziale Aufwendungen 4130 an Voraussichtliche Beitragsschuld SV 1759"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Der AG-Anteil ist zusätzlicher Aufwand: 4130 (6110) an 1759 (3759). 1755 an 1759 ist dagegen der Arbeitnehmeranteil."
    },
    {
     "frage": "Wann muss der Arbeitgeber die SV-Beiträge für November 2025 spätestens zahlen?",
     "antworten": [
      "Am 10.12.2025",
      "Am 15.12.2025",
      "Am 30.11.2025",
      "Am 26.11.2025, dem drittletzten Bankarbeitstag"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "SV-Beiträge sind am drittletzten Bankarbeitstag des Beschäftigungsmonats fällig (§ 23 Abs. 1 SGB IV). Die Lohnsteuer folgt bis zum 10. des Folgemonats (§ 41a EStG)."
    },
    {
     "frage": "Ist der gesetzliche Arbeitgeberanteil zur Sozialversicherung beim Arbeitnehmer steuerpflichtig?",
     "antworten": [
      "Ja, er gehört zum Arbeitslohn",
      "Nur der Anteil zur Rentenversicherung",
      "Nur über der Beitragsbemessungsgrenze",
      "Nein, er ist steuerfrei nach § 3 Nr. 62 EStG"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Der gesetzliche AG-Anteil ist steuerfrei (§ 3 Nr. 62 EStG). Für den Betrieb ist er trotzdem Betriebsausgabe."
    }
   ],
   "raetsel": [],
   "registerId": "0fbsnlzh1hsp4s16gp2y",
   "registerStand": 1794599471386,
   "themenInfo": {
    "Die fünf Zweige der Sozialversicherung": {
     "ueberblick": "Die gesetzliche Sozialversicherung hat fünf Zweige: Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung. KV, PV, RV und AV tragen Arbeitgeber und Arbeitnehmer grundsätzlich je zur Hälfte; ihre Beiträge bilden zusammen den Gesamtsozialversicherungsbeitrag. Die Unfallversicherung zahlt der Arbeitgeber allein an die Berufsgenossenschaft. Der Arbeitgeber behält den Arbeitnehmeranteil vom Lohn ein und überweist alles an die Krankenkasse als Einzugsstelle.",
     "achten": [
      "Merksatz: 4 Zweige halb-halb (KV, PV, RV, AV), 1 Zweig nur Arbeitgeber (UV).",
      "Bei „Wer erhält die Beiträge?“: Gesamtsozialversicherungsbeitrag an die Krankenkasse (Einzugsstelle, § 28h SGB IV); UV-Beitrag direkt an die Berufsgenossenschaft; Minijob an die Minijob-Zentrale.",
      "Immer das passende Sozialgesetzbuch dazuschreiben (SGB V, XI, VI, III, VII)."
     ],
     "fallen": [
      "Unfallversicherung gehört nicht zum Gesamtsozialversicherungsbeitrag und hat keinen Arbeitnehmeranteil.",
      "Der Zusatzbeitrag zur KV wird ebenfalls halbiert (seit 2019), nicht vom Arbeitnehmer allein getragen.",
      "Kinderlosenzuschlag in der PV trägt nur der Arbeitnehmer."
     ],
     "pruefung": "mittel",
     "pruefungText": "Zweige, Träger und Beitragstragung werden eher als Kurzfragen gestellt (WiSo, mündliche Prüfung) oder als Einstieg in eine Entgeltabrechnung. In WiSo-Prüfungen kommt Sozialversicherung z. B. über Minijob-Fälle (welche Beiträge, an welche Stelle).",
     "quelle": "Lernregister"
    },
    "Beiträge berechnen: Grenzen und Beitragssätze 2026": {
     "ueberblick": "Der Beitrag ist beitragspflichtiges Entgelt mal Beitragssatz, höchstens bis zur Beitragsbemessungsgrenze. Es gibt zwei Grenzen: 5.812,50 € im Monat für KV und PV, 8.450 € für RV und AV. Die Versicherungspflichtgrenze (6.450 € im Monat) entscheidet dagegen, ob jemand überhaupt gesetzlich krankenversichert sein muss. Der Arbeitnehmeranteil beträgt im Normalfall 21,15 %, der PV-Satz hängt von der Kinderzahl ab.",
     "achten": [
      "1. Brutto mit BBG KV/PV (5.812,50 €) und RV/AV (8.450 €) vergleichen; jeweils den kleineren Wert als Basis nehmen.",
      "2. PV-Satz nach Kinderzahl/Alter bestimmen (kinderlos ab 23: 2,4 %; ein Kind 1,8 %; je weiteres Kind −0,25 %).",
      "3. Jeden Zweig einzeln rechnen und auf Cent runden: KV 7,3 %, ZKV halber Zusatzbeitrag, PV, RV 9,3 %, AV 1,3 %.",
      "4. Summe bilden und Probe mit dem Gesamtsatz (z. B. 21,15 % × Brutto, wenn keine Grenze überschritten)."
     ],
     "fallen": [
      "Beitragsbemessungsgrenze ≠ Versicherungspflichtgrenze: Die BBG deckelt den Beitrag, die JAEG entscheidet über die Pflicht zur gesetzlichen KV.",
      "Bei Brutto zwischen 5.812,50 € und 8.450 € unterschiedliche Basis: KV/PV gedeckelt, RV/AV vom vollen Brutto (Hildegard, Peter).",
      "Folie nennt „zum 01.01.2025“, die Zahlen sind aber die Werte 2026 (2025 wären 5.512,50 € und 8.050 €). Geprüft: Die Werte 5.812,50 €, 8.450 €, 6.450 €, 2,9 % und 0,15 % stimmen für 2026.",
      "Der PV-Abschlag gilt nur für Kinder unter 25 Jahren; der AG-Anteil bleibt immer 1,8 % (außer Sachsen)."
     ],
     "pruefung": "hoch",
     "pruefungText": "Entgeltabrechnung ist Teil des Abschlussprüfungsbereichs „Finanzbuchhaltungen, Entgeltabrechnungen und Jahresabschlüsse“ (§ 15 StFachAngAusbV). Typisch: Beiträge mit BBG berechnen, AN- und AG-Anteil trennen und die Abrechnung buchen. Die Werte des Prüfungsjahres stehen meist im Aufgabentext.",
     "quelle": "Lernregister"
    },
    "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung": {
     "ueberblick": "Die Entgeltabrechnung führt vom Brutto zum Auszahlungsbetrag: Brutto minus Lohnsteuer, Soli und Kirchensteuer minus Arbeitnehmeranteile zur KV, PV, RV und AV ergibt das Netto; danach kommen sonstige Abzüge wie VWL oder Vorschuss. Den Arbeitgeberanteil zahlt der Betrieb zusätzlich, er ist steuerfrei und Personalaufwand. Gebucht wird meist mit der Verrechnungsmethode über das Konto Lohn- und Gehaltsverrechnung.",
     "achten": [
      "1. Erst die Steuern abziehen (Lohnsteuer, Soli nur über der Freigrenze, Kirchensteuer nur für Mitglieder).",
      "2. SV-Zweige einzeln rechnen und auf Cent runden: KV 7,3 % + halber Zusatzbeitrag, PV nach Alter und Kinderzahl, RV 9,3 %, AV 1,3 %.",
      "3. Beitragsbemessungsgrenzen prüfen, bevor du rechnest.",
      "4. Arbeitgeberanteil getrennt rechnen: in der PV immer 1,8 % (außer Sachsen).",
      "5. Buchen: Vorauszahlung SV (1759 an Bank), Brutto an 1755, Steuern und AN-Anteil aus 1755 heraus, AG-Anteil 4130 an 1759, Netto über 1740 an Bank, Steuern über 1741 an Bank."
     ],
     "fallen": [
      "Kinderlosenzuschlag und Kinderabschlag gelten nur für den Arbeitnehmer; der AG-Anteil zur PV bleibt 1,8 %.",
      "Der Kinderlosenzuschlag gilt erst nach Vollendung des 23. Lebensjahres; der Kinderabschlag nur für Kinder unter 25 und erst ab dem zweiten Kind.",
      "Der AG-Anteil steht nicht im Brutto und nicht auf der Abrechnung als Abzug – er ist zusätzlicher Aufwand (4130/6110).",
      "Die SV-Beiträge sind schon am drittletzten Bankarbeitstag des laufenden Monats fällig, die Lohnsteuer erst am 10. des Folgemonats.",
      "Die Aufgabe rechnet mit Werten 2025 (BBG KV/PV 5.512,50 €, RV/AV 8.050 €). Für 2026 gelten 5.812,50 € und 8.450 €; die Beitragssätze sind gleich."
     ],
     "pruefung": "hoch",
     "pruefungText": "Entgeltabrechnung mit Buchung ist ein Standardteil der Abschlussprüfung im Bereich „Finanzbuchhaltungen, Entgeltabrechnungen und Jahresabschlüsse“ (§ 15 StFachAngAusbV): Netto berechnen, AG-Anteil ermitteln und die Buchungssätze bilden.",
     "quelle": "Unterlagen (Lösung Entgeltabrechnung Lernjob 1 bis 3)",
     "loesungen": [
      {
       "titel": "Lernjob 1 a): Berechnungsschema der Entgeltabrechnung",
       "aufgabe": "Notieren Sie das Berechnungsschema für Entgeltabrechnungen (nur die Begriffe in der richtigen Reihenfolge).",
       "loesung": "- Bruttogehalt / Bruttolohn\n- + sonstige Bezüge (Zulagen, Sachbezüge, VWL-Zuschuss des Arbeitgebers)\n- = steuer- und sozialversicherungspflichtiges Brutto\n- − Lohnsteuer, − Solidaritätszuschlag, − Kirchensteuer\n- − Kranken-, Pflege-, Renten- und Arbeitslosenversicherung (Arbeitnehmeranteile)\n- = Nettoentgelt\n- +/− sonstige Bezüge und Abzüge (VWL-Sparrate, Vorschuss, Sachbezüge)\n- = Auszahlungsbetrag",
       "hinweis": "Bereits erhaltene Sachbezüge stehen im Brutto und werden beim Auszahlungsbetrag wieder abgezogen."
      },
      {
       "titel": "Lernjob 1 b): Entgeltabrechnung Jessie Mayers (November 2025)",
       "aufgabe": "Jessie Mayers, 23 Jahre, ledig, keine Kinder. Brutto 3.600 €, Lohnsteuer 428,75 €, Kirchensteuer 38,58 €, Zusatzbeitrag 2,9 %. Erstellen Sie die Entgeltabrechnung.",
       "loesung": "- Brutto 3.600,00 €\n- − Lohnsteuer 428,75 €, − Soli 0,00 € (unter der Freigrenze), − Kirchensteuer 38,58 € = Steuern 467,33 €\n- − KV 3.600 € × 8,75 % = 315,00 €\n- − PV 3.600 € × 2,4 % (1,8 % + 0,6 % Kinderlosenzuschlag) = 86,40 €\n- − RV 3.600 € × 9,3 % = 334,80 €\n- − AV 3.600 € × 1,3 % = 46,80 €\n- = SV gesamt 783,00 €\n- **Netto = Auszahlung 2.349,67 €**",
       "hinweis": "Jessie hat das 23. Lebensjahr vollendet und ist kinderlos, deshalb zahlt sie den PV-Zuschlag. Die Bemessungsgrenzen 2025 (KV/PV 5.512,50 €, RV/AV 8.050 €) sind nicht erreicht."
      },
      {
       "titel": "Lernjob 1 b): Entgeltabrechnung Marcello Ricoh (November 2025)",
       "aufgabe": "Marcello Ricoh, 40 Jahre, verheiratet, Steuerklasse III, zwei Kinder (15 und 18). Brutto 4.000 €, Lohnsteuer 210 €, keine Kirchensteuer, Zusatzbeitrag 2,9 %. Erstellen Sie die Entgeltabrechnung.",
       "loesung": "- Brutto 4.000,00 €\n- − Lohnsteuer 210,00 €, Soli und Kirchensteuer 0,00 €\n- − KV 4.000 € × 8,75 % = 350,00 €\n- − PV 4.000 € × 1,55 % (1,8 % − 0,25 % für das zweite Kind) = 62,00 €\n- − RV 4.000 € × 9,3 % = 372,00 €\n- − AV 4.000 € × 1,3 % = 52,00 €\n- = SV gesamt 836,00 €\n- **Netto = Auszahlung 2.954,00 €**",
       "hinweis": "Beide Kinder sind unter 25, also gilt ab dem zweiten Kind der Abschlag von 0,25 Prozentpunkten. Die Lohnsteuer ist trotz höherem Brutto niedriger, weil Klasse III den Splittingtarif berücksichtigt."
      },
      {
       "titel": "Lernjob 2: Arbeitgeberanteil zur Sozialversicherung",
       "aufgabe": "Berechnen Sie den Arbeitgeberanteil für Jessie Mayers und Marcello Ricoh und den Arbeitgeberanteil gesamt.",
       "loesung": "- Mayers: KV 315,00 € + PV 3.600 € × 1,8 % = 64,80 € + RV 334,80 € + AV 46,80 € = **761,40 €**\n- Ricoh: KV 350,00 € + PV 4.000 € × 1,8 % = 72,00 € + RV 372,00 € + AV 52,00 € = **846,00 €**\n- Gesamt: 761,40 € + 846,00 € = **1.607,40 €**",
       "hinweis": "Der AG-Anteil weicht nur in der PV vom AN-Anteil ab: Zuschlag und Kinderabschlag betreffen allein den Arbeitnehmer. Umlagen (U1, U2, U3) waren nicht gefragt."
      },
      {
       "titel": "Lernjob 3: Buchungen Jessie Mayers (Verrechnungsmethode)",
       "aufgabe": "Buchen Sie die Entgeltabrechnung von Jessie Mayers mit der Verrechnungsmethode einschließlich der Zahlungen (SKR 03, in Klammern SKR 04).",
       "loesung": "- 1. bis 26.11.: Voraussichtliche Beitragsschuld SV 1759 (3759) an Bank 1200 (1800) 1.544,40 €\n- 2. Gehälter 4120 (6020) an Lohn- und Gehaltsverrechnung 1755 (3790) 3.600,00 €\n- 3. 1755 (3790) an Verbindlichkeiten Lohn- und Kirchensteuer 1741 (3730) 467,33 €\n- 4. 1755 (3790) an 1759 (3759) 783,00 € (AN-Anteil)\n- 5. Gesetzliche soziale Aufwendungen 4130 (6110) an 1759 (3759) 761,40 € (AG-Anteil)\n- 6. 1755 (3790) an Verbindlichkeiten Lohn und Gehalt 1740 (3720) 2.349,67 €\n- 7. 1740 (3720) an Bank 2.349,67 €\n- 8. bis 10.12.: 1741 (3730) an Bank 467,33 €",
       "hinweis": "Für Marcello Ricoh genauso: Vorauszahlung 1.682,00 €, Steuern 210,00 €, AN-Anteil 836,00 €, AG-Anteil 846,00 €, Netto 2.954,00 €. Kontrolle: Aufwand = Brutto + AG-Anteil; 1755, 1759, 1740 und 1741 sind am Ende ausgeglichen. Der 26.11.2025 war der drittletzte Bankarbeitstag im November."
      }
     ]
    }
   }
  },
  {
   "id": "lf6",
   "nummer": 6,
   "titel": "Einkauf über die Grenze und Steuerpflicht",
   "beschreibung": "Innergemeinschaftlicher Erwerb, Einfuhr aus dem Drittland und die persönliche Einkommensteuerpflicht.",
   "farbe": "#8a4fbf",
   "lernziele": [
    "Ich kann einen innergemeinschaftlichen Erwerb erkennen und prüfen.",
    "Ich kann Einfuhr und innergemeinschaftlichen Erwerb unterscheiden.",
    "Ich kann unbeschränkte und beschränkte Steuerpflicht erklären.",
    "Ich kenne die Veranlagungsarten für Ehepaare und die Abgabefristen."
   ],
   "themen": [],
   "karten": [
    {
     "vorne": "Innergemeinschaftlicher Erwerb: Welche Voraussetzungen gelten?",
     "hinten": "Ware gelangt von einem EU-Land in ein anderes, der Käufer ist Unternehmer und kauft für sein Unternehmen, der Verkäufer ist Unternehmer und kein Kleinunternehmer (§ 1a Abs. 1 UStG)."
    },
    {
     "vorne": "Was ist ein „Verbringen“?",
     "hinten": "Ein Unternehmer bringt eigene Ware aus einem anderen EU-Land dauerhaft nach Deutschland, z. B. ins eigene Lager. Das gilt als Erwerb, obwohl nichts gekauft wurde (§ 1a Abs. 2 UStG). Bemessung: Einkaufspreis plus Nebenkosten (§ 10 Abs. 4 UStG)."
    },
    {
     "vorne": "Erwerbsschwelle und Verzicht",
     "hinten": "Halbunternehmer (z. B. Kleinunternehmer, Ärzte) versteuern Erwerbe erst ab 12.500 € im Jahr. Wer die USt-IdNr. verwendet, verzichtet und ist zwei Jahre gebunden (§ 1a Abs. 3 und 4 UStG)."
    },
    {
     "vorne": "Wo wird der innergemeinschaftliche Erwerb versteuert?",
     "hinten": "Dort, wo die Ware am Ende ankommt (§ 3d Satz 1 UStG). Wer die USt-IdNr. eines anderen Landes verwendet, versteuert zusätzlich dort, bis er die Besteuerung im Ankunftsland nachweist (§ 3d Satz 2 UStG)."
    },
    {
     "vorne": "Entstehung, Schuldner und Vorsteuer beim Erwerb",
     "hinten": "Entsteht mit der Rechnung, spätestens Ende des Folgemonats (§ 13 Abs. 1 Nr. 6). Schuldner ist der Erwerber (§ 13a). Er zieht die Erwerbsteuer meist gleich wieder als Vorsteuer ab (§ 15 Abs. 1 Nr. 3 UStG)."
    },
    {
     "vorne": "Einfuhrumsatzsteuer: Wer, wie viel, wie zurück?",
     "hinten": "Der Zoll erhebt sie bei Ware aus Drittländern. Bemessung: Zollwert + Zoll + Transport bis zum ersten Zielort in der EU (§ 11 UStG). Unternehmer ziehen sie als Vorsteuer ab (§ 15 Abs. 1 Nr. 2 UStG)."
    },
    {
     "vorne": "Unbeschränkt oder beschränkt steuerpflichtig?",
     "hinten": "Unbeschränkt: Wohnsitz oder gewöhnlicher Aufenthalt in Deutschland, Welteinkommen wird versteuert (§ 1 Abs. 1 EStG). Beschränkt: kein Wohnsitz, nur inländische Einkünfte (§ 1 Abs. 4, § 49 EStG), viele Vergünstigungen fehlen (§ 50 EStG)."
    },
    {
     "vorne": "Wohnsitz und gewöhnlicher Aufenthalt",
     "hinten": "Wohnsitz: eine Wohnung, die man behalten und nutzen will, auch ein Zimmer bei den Eltern (§ 8 AO). Gewöhnlicher Aufenthalt: nicht nur vorübergehend, bei mehr als 6 Monaten immer, vom ersten Tag an (§ 9 AO)."
    },
    {
     "vorne": "Zusammen- oder Einzelveranlagung?",
     "hinten": "Wahlrecht für Ehepaare, die in Deutschland wohnen und nicht dauernd getrennt leben (§ 26 EStG). Zusammen: Splittingtarif, lohnt bei sehr unterschiedlichem Einkommen. Ohne Wahl gilt die Zusammenveranlagung."
    },
    {
     "vorne": "Abgabepflicht und Fristen",
     "hinten": "Pflicht z. B. bei mehr als 410 € Nebeneinkünften oder Lohnersatz, Steuerklasse VI, III/V (§ 46 EStG). Frist ohne Berater 31. Juli des Folgejahres, mit Berater Ende Februar des übernächsten Jahres (§ 149 AO). Freiwillig: vier Jahre Zeit."
    },
    {
     "vorne": "Drittland nach § 1 Abs. 2a UStG?",
     "hinten": "Alles, was nicht zum Gemeinschaftsgebiet gehört. Das Gemeinschaftsgebiet sind Inland und übrige EU-Staaten. Norwegen ist Drittland, auch wenn es zum EWR gehört."
    },
    {
     "vorne": "Ausfuhrlieferung: Wer befördert?",
     "hinten": "Nr. 1: Der Unternehmer befördert oder versendet selbst in das Drittland (§ 6 Abs. 1 S. 1 Nr. 1 UStG). Nr. 2: Der Abnehmer tut es, und er ist ausländischer Unternehmer (§ 6 Abs. 1 S. 1 Nr. 2, Abs. 2 S. 1 Nr. 1 UStG)."
    },
    {
     "vorne": "Steuerfrei? Welche Vorschrift?",
     "hinten": "§ 4 Nr. 1 Buchst. a UStG. Die Lieferung ist steuerbar, aber steuerfrei. Die Einfuhr wird im Bestimmungsland besteuert."
    },
    {
     "vorne": "Welcher Nachweis für die Ausfuhrlieferung?",
     "hinten": "Belegnachweis: Ausgangsvermerk der Zollbehörde (§ 6 Abs. 4 UStG, §§ 8–11 UStDV). Buchnachweis: § 13 UStDV. Eine Aktennotiz reicht nicht."
    },
    {
     "vorne": "Vorsteuer aus Eingangsrechnungen bei Ausfuhr?",
     "hinten": "Voll abziehbar. § 15 Abs. 3 Nr. 1 Buchst. a UStG hebt den Ausschluss nach § 15 Abs. 2 S. 1 Nr. 1 UStG für § 4 Nr. 1 bis 7 UStG auf."
    },
    {
     "vorne": "Ohne Ausgangsvermerk: was passiert?",
     "hinten": "Die Steuerbefreiung wird grundsätzlich versagt, die Lieferung ist mit 19 % steuerpflichtig (§ 6 Abs. 4 UStG). Nur wenn objektiv feststeht, dass die Voraussetzungen erfüllt sind, kann die Befreiung ausnahmsweise bleiben."
    }
   ],
   "quiz": [
    {
     "frage": "Ein deutsches Unternehmen kauft Ware bei einem Unternehmer in Frankreich. Wie heißt der Vorgang in Deutschland umsatzsteuerlich?",
     "antworten": [
      "Einfuhr",
      "Ausfuhrlieferung",
      "Innergemeinschaftliche Lieferung",
      "Innergemeinschaftlicher Erwerb"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Beim Käufer in Deutschland ist es ein innergemeinschaftlicher Erwerb, § 1 Abs. 1 Nr. 5, § 1a UStG. Für den Verkäufer in Frankreich ist es eine innergemeinschaftliche Lieferung."
    },
    {
     "frage": "Wer schuldet beim innergemeinschaftlichen Erwerb die Umsatzsteuer?",
     "antworten": [
      "Der Verkäufer im anderen EU-Land",
      "Der Käufer (Erwerber)",
      "Der Spediteur",
      "Das Zollamt"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Steuerschuldner ist der Erwerber, § 13a Abs. 1 Nr. 2 UStG."
    },
    {
     "frage": "Innergemeinschaftlicher Erwerb: Ware für 20.000 € netto aus Italien, 19 %. Was ergibt sich für den voll vorsteuerabzugsberechtigten Käufer?",
     "antworten": [
      "3.800,00 € Erwerbsteuer ohne Vorsteuerabzug",
      "3.800,00 € Erwerbsteuer und 3.800,00 € Vorsteuer, Zahllast 0 €",
      "Nichts, der Erwerb ist steuerfrei",
      "3.800,00 € an den italienischen Verkäufer"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Der Käufer versteuert den Erwerb (19 % von 20.000 € = 3.800 €) und zieht denselben Betrag als Vorsteuer ab, § 15 Abs. 1 Satz 1 Nr. 3 UStG."
    },
    {
     "frage": "Wie hoch ist die Erwerbsschwelle für „Halbunternehmer“ wie Kleinunternehmer oder Ärzte?",
     "antworten": [
      "12.500 € im Jahr",
      "10.000 € im Jahr",
      "22.000 € im Jahr",
      "50.000 € im Jahr"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Unter 12.500 € Einkäufen aus dem EU-Ausland müssen sie keinen Erwerb versteuern, § 1a Abs. 3 UStG."
    },
    {
     "frage": "Ein Kleinunternehmer gibt beim Einkauf in Österreich seine USt-IdNr. an. Wie lange ist er an diesen Verzicht auf die Erwerbsschwelle gebunden?",
     "antworten": [
      "Mindestens zwei Jahre",
      "Ein Jahr",
      "Fünf Jahre",
      "Nur für diesen einen Einkauf"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "Mit der Angabe der USt-IdNr. verzichtet er auf die Erwerbsschwelle und ist mindestens zwei Kalenderjahre gebunden, § 1a Abs. 4 UStG."
    },
    {
     "frage": "Eine Privatperson kauft ein neues Auto in Belgien und bringt es nach Deutschland. Wo zahlt sie die Umsatzsteuer?",
     "antworten": [
      "In Belgien beim Händler",
      "In Deutschland als innergemeinschaftlicher Erwerb",
      "Gar nicht, Privatleute zahlen keine Erwerbsteuer",
      "In beiden Ländern"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Bei neuen Fahrzeugen versteuert immer der Käufer in Deutschland, auch eine Privatperson, § 1b UStG."
    },
    {
     "frage": "Wann entsteht die Steuer beim innergemeinschaftlichen Erwerb?",
     "antworten": [
      "Mit der Rechnung, spätestens am Ende des Monats nach dem Erwerb",
      "Erst, wenn bezahlt wird",
      "Am Ende des Kalenderjahres",
      "Wenn die Ware beim Zoll angemeldet wird"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Maßgeblich ist die Ausstellung der Rechnung, spätestens der Ablauf des Folgemonats, § 13 Abs. 1 Nr. 6 UStG. Die Zahlung ist egal."
    },
    {
     "frage": "Wer erhebt die Einfuhrumsatzsteuer, wenn Ware aus China nach Deutschland kommt?",
     "antworten": [
      "Der Zoll",
      "Das Finanzamt des Käufers",
      "Der chinesische Verkäufer",
      "Die Bundesagentur für Arbeit"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Die Einfuhrumsatzsteuer erhebt der Zoll; es gelten die Zollvorschriften, § 1 Abs. 1 Nr. 4, § 21 Abs. 2 UStG."
    },
    {
     "frage": "Einfuhr aus den USA: Zollwert 10.000 €, Zoll 400 €, Transport bis zum ersten Zielort in der EU 600 €, Steuersatz 19 %. Wie hoch ist die Einfuhrumsatzsteuer?",
     "antworten": [
      "1.900,00 €",
      "2.090,00 €",
      "1.976,00 €",
      "2.014,00 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Bemessung: Zollwert + Zoll + Transport bis zum ersten Bestimmungsort = 11.000 €, davon 19 % = 2.090 €, § 11 Abs. 1 und 3 UStG."
    },
    {
     "frage": "Lisa wohnt in Hannover und hat Mieteinnahmen aus einer Wohnung in Spanien. Was versteuert sie in Deutschland?",
     "antworten": [
      "Ihr Welteinkommen, also auch die spanischen Mieten",
      "Nur ihre deutschen Einkünfte",
      "Nichts, Auslandseinkünfte sind steuerfrei",
      "Nur die Mieten, nicht ihren Lohn"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Wer in Deutschland wohnt, ist unbeschränkt steuerpflichtig mit allen Einkünften weltweit, § 1 Abs. 1 EStG. Ein Doppelbesteuerungsabkommen kann das später regeln."
    },
    {
     "frage": "Ab wann hat jemand in Deutschland in jedem Fall seinen gewöhnlichen Aufenthalt?",
     "antworten": [
      "Ab 3 Monaten",
      "Bei mehr als 6 Monaten am Stück, und zwar vom ersten Tag an",
      "Erst nach einem vollen Kalenderjahr",
      "Erst mit der Anmeldung beim Einwohnermeldeamt"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Ein zeitlich zusammenhängender Aufenthalt von mehr als sechs Monaten begründet den gewöhnlichen Aufenthalt von Beginn an, § 9 AO."
    },
    {
     "frage": "Was versteuert ein beschränkt Steuerpflichtiger in Deutschland?",
     "antworten": [
      "Nur seine inländischen Einkünfte",
      "Sein gesamtes Welteinkommen",
      "Gar nichts",
      "Nur Kapitalerträge"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Beschränkt steuerpflichtig ist, wer hier weder Wohnsitz noch gewöhnlichen Aufenthalt hat; er versteuert nur inländische Einkünfte, § 1 Abs. 4, § 49 EStG."
    },
    {
     "frage": "Ein Ehepaar sagt dem Finanzamt nicht, welche Veranlagung es wählt. Was gilt?",
     "antworten": [
      "Zusammenveranlagung",
      "Einzelveranlagung",
      "Das Finanzamt wählt die teuerste",
      "Es gibt keine Veranlagung"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Ohne Wahl wird zusammen veranlagt, § 26 Abs. 2 EStG. Dann gilt der Splittingtarif."
    },
    {
     "frage": "Steuererklärung 2025 mit Steuerberater: Bis wann muss sie spätestens beim Finanzamt sein?",
     "antworten": [
      "Freitag, 31. Juli 2026",
      "Sonntag, 28. Februar 2027",
      "Montag, 1. März 2027",
      "Montag, 31. Dezember 2029"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Mit Berater Ende Februar des übernächsten Jahres, § 149 Abs. 3 AO. Der 28.02.2027 ist ein Sonntag, deshalb gilt der nächste Werktag."
    },
    {
     "frage": "Ab welchen Nebeneinkünften muss ein Arbeitnehmer eine Steuererklärung abgeben?",
     "antworten": [
      "Mehr als 820 €",
      "Mehr als 1.230 €",
      "Ab dem ersten Euro",
      "Mehr als 410 €"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Pflichtveranlagung bei Nebeneinkünften oder Lohnersatzleistungen über 410 €, § 46 Abs. 2 Nr. 1 EStG. Bis 820 € hilft der Härteausgleich."
    },
    {
     "frage": "Schneider aus Hamburg liefert mit eigenem Fahrzeug an die Harkon AS in Oslo. Wo liegt nach § 3 Abs. 6 UStG der Ort der Lieferung?",
     "antworten": [
      "Oslo, dort endet die Beförderung",
      "Hamburg, dort beginnt die Beförderung",
      "Norwegen, weil der Abnehmer dort ansässig ist",
      "Hamburg, weil der Kunde dort bestellt hat"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "§ 3 Abs. 6 S. 1 UStG: Befördert der Lieferer selbst, liegt der Ort dort, wo die Beförderung beginnt. Das ist Hamburg."
    },
    {
     "frage": "Gehört Norwegen zum umsatzsteuerlichen Gemeinschaftsgebiet?",
     "antworten": [
      "Ja, weil Norwegen zum EWR gehört",
      "Nein, Norwegen ist ein Drittland, weil es kein EU-Staat ist",
      "Ja, weil Norwegen zum Schengen-Raum gehört",
      "Nein, nur Helgoland und Büsingen sind Drittland"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "§ 1 Abs. 2a S. 1 und 3 UStG: Zum Gemeinschaftsgebiet gehören Inland und übrige EU-Staaten. Der EWR zählt dafür nicht."
    },
    {
     "frage": "Schneider befördert eine Lieferung mit eigenem Fahrzeug nach Oslo. Welche Befreiung greift?",
     "antworten": [
      "Innergemeinschaftliche Lieferung nach § 6a UStG",
      "Ermäßigter Steuersatz nach § 12 Abs. 2 UStG",
      "Ausfuhrlieferung nach § 4 Nr. 1 Buchst. a i. V. m. § 6 Abs. 1 S. 1 Nr. 1 UStG",
      "Keine Befreiung, weil der Abnehmer ein Unternehmer ist"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "§ 6 Abs. 1 S. 1 Nr. 1 UStG: Befördert der Unternehmer selbst in ein Drittland, ist es eine Ausfuhrlieferung. Sie ist nach § 4 Nr. 1 Buchst. a UStG steuerfrei."
    },
    {
     "frage": "Harkon AS holt die Ware in Hamburg mit eigener Luftfracht ab. Welcher Nachweis ist für die Steuerfreiheit zentral?",
     "antworten": [
      "Eine Aktennotiz, dass die Ware nach Norwegen gelangt ist",
      "Eine Bestätigung der Hausbank des Abnehmers",
      "Der Vermerk „Steuerfrei“ auf der Rechnung allein",
      "Der Ausgangsvermerk der Zollbehörde als Belegnachweis"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "§ 6 Abs. 4 UStG, §§ 8–11 UStDV: Der Belegnachweis ist der Ausgangsvermerk der Zollbehörde. Eine Aktennotiz reicht nicht."
    },
    {
     "frage": "Schneider stellt Harkon AS 10.000 € netto in Rechnung und weist 19 % USt aus, obwohl die Lieferung steuerfrei ist. Wie viel USt schuldet er dem Finanzamt bis zur Berichtigung?",
     "antworten": [
      "0 €, weil der Kunde im Ausland sitzt",
      "950 €, weil die Hälfte steuerfrei ist",
      "1.900 €, nach § 14c Abs. 1 UStG",
      "2.000 €, weil 20 % USt gelten"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "§ 14c Abs. 1 UStG: Wer unrichtig USt ausweist, schuldet sie. 19 % von 10.000 € sind 1.900 €."
    },
    {
     "frage": "Welche Vorsteuer darf Schneider aus Eingangsrechnungen für Ersatzteile abziehen, die er für die steuerfreie Ausfuhr einkauft?",
     "antworten": [
      "Die volle Vorsteuer, weil der Ausschluss für steuerfreie Umsätze nach § 4 Nr. 1 bis 7 UStG nicht greift",
      "Keine, weil die Ausfuhr steuerfrei ist",
      "Nur die Hälfte der Vorsteuer",
      "Nur, wenn der Abnehmer ein Privatmann ist"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "§ 15 Abs. 3 Nr. 1 Buchst. a UStG: Der Ausschluss nach § 15 Abs. 2 UStG gilt nicht für Umsätze nach § 4 Nr. 1 bis 7 UStG."
    },
    {
     "frage": "Welcher Hinweis gehört bei einer steuerfreien Ausfuhrlieferung in die Rechnung?",
     "antworten": [
      "Der Satz „Steuerschuldnerschaft des Leistungsempfängers“",
      "Die Angabe „Kleinunternehmer nach § 19 UStG“",
      "Die Angabe von 7 % USt",
      "Ein Hinweis auf die Steuerbefreiung, z. B. „Steuerfreie Ausfuhrlieferung gemäß § 4 Nr. 1 Buchst. a i. V. m. § 6 UStG“"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "§ 14 Abs. 4 S. 1 Nr. 8 UStG: Die Rechnung muss auf die Steuerbefreiung hinweisen. Die übrigen Pflichtangaben gelten weiter."
    }
   ],
   "raetsel": [],
   "paragrafen": [
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 1 Abs. 1 Nr. 5 UStG",
     "text": "Kaufst du als Unternehmen Ware aus einem anderen EU-Land, fällt dafür in Deutschland Umsatzsteuer an. Das nennt man „innergemeinschaftlicher Erwerb“ (igE)."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 1a Abs. 1 UStG",
     "text": "Drei Dinge müssen stimmen: 1. Die Ware kommt wirklich von einem EU-Land in ein anderes. 2. Der Käufer ist ein Unternehmer und kauft für seine Firma. 3. Der Verkäufer ist auch ein Unternehmer und kein Kleinunternehmer."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 1a Abs. 2 UStG",
     "text": "Bringt eine Firma ihre eigene Ware aus einem EU-Land dauerhaft nach Deutschland (z. B. ins eigene Lager), zählt das auch als Erwerb – obwohl niemand etwas gekauft hat. Das heißt „Verbringen“."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 1a Abs. 3 UStG",
     "text": "Ausnahme für „Halbunternehmer“ (z. B. Kleinunternehmer, Ärzte mit nur steuerfreien Umsätzen): Kaufen sie nur wenig im EU-Ausland ein (unter der Erwerbsschwelle von 12.500 € im Jahr), müssen sie keinen Erwerb versteuern."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 1a Abs. 4 UStG",
     "text": "Diese Halbunternehmer dürfen freiwillig auf die Erwerbsschwelle verzichten. Wer beim Einkauf seine USt-IdNr. angibt, hat damit verzichtet – und ist daran mindestens zwei Jahre gebunden."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 1b UStG",
     "text": "Bei neuen Fahrzeugen aus dem EU-Ausland gilt immer: Der Käufer versteuert in Deutschland. Das gilt sogar für Privatleute."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 3d Satz 1 UStG",
     "text": "Wo wird versteuert? Dort, wo die Ware am Ende der Fahrt ankommt. Landet sie in Deutschland, ist der Erwerb in Deutschland."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 3d Satz 2 UStG",
     "text": "Benutzt der Käufer die USt-IdNr. eines anderen Landes als des Ankunftslandes, muss er zusätzlich auch dort versteuern – so lange, bis er nachweist, dass im Ankunftsland versteuert wurde."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 4b UStG",
     "text": "In wenigen Fällen ist der Erwerb steuerfrei. Der Normalfall ist aber: Der Erwerb ist steuerpflichtig."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 10 Abs. 1 UStG",
     "text": "Die Steuer wird vom Entgelt berechnet. Das ist alles, was der Käufer bezahlt – ohne die Umsatzsteuer selbst."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 10 Abs. 4 Satz 1 Nr. 1 UStG",
     "text": "Beim Verbringen gibt es keinen Kaufpreis. Dann nimmt man den Einkaufspreis der Ware plus Nebenkosten (oder die Selbstkosten)."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 12 Abs. 1 und 2 UStG",
     "text": "Der normale Steuersatz ist 19 %. Für bestimmte Waren wie Lebensmittel oder Bücher gilt der ermäßigte Satz von 7 %."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 13 Abs. 1 Nr. 6 UStG",
     "text": "Die Steuer entsteht, wenn die Rechnung ausgestellt wird – spätestens aber am Ende des Monats nach dem Erwerb. Wann bezahlt wird, ist egal."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 13a Abs. 1 Nr. 2 UStG",
     "text": "Die Steuer schuldet der Käufer (Erwerber), nicht der Verkäufer."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 15 Abs. 1 Satz 1 Nr. 3 UStG",
     "text": "Die Erwerbsteuer darf der Unternehmer gleichzeitig als Vorsteuer abziehen. Meist ergibt das am Ende null. Die „Strafsteuer“ nach § 3d Satz 2 ist aber nicht abziehbar."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 17 Abs. 1 UStG",
     "text": "Wird der Preis später niedriger (z. B. durch Skonto oder Rabatt), müssen Erwerbsteuer und Vorsteuer entsprechend korrigiert werden."
    },
    {
     "gruppe": "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)",
     "ref": "§ 3 Abs. 6 Satz 1 UStG",
     "text": "Für den Verkäufer gilt: Seine Lieferung findet dort statt, wo der Transport beginnt. Dort ist sie als innergemeinschaftliche Lieferung normalerweise steuerfrei."
    },
    {
     "gruppe": "Einkauf aus einem Nicht-EU-Land (Einfuhr)",
     "ref": "§ 1 Abs. 1 Nr. 4 UStG",
     "text": "Kommt Ware aus einem Land außerhalb der EU (Drittland, z. B. China oder USA) nach Deutschland, ist das eine „Einfuhr“. Dafür erhebt der Zoll die Einfuhrumsatzsteuer."
    },
    {
     "gruppe": "Einkauf aus einem Nicht-EU-Land (Einfuhr)",
     "ref": "§ 11 Abs. 1 und 3 UStG",
     "text": "So wird die Einfuhrumsatzsteuer berechnet: Zollwert der Ware + Zoll + Transportkosten bis zum ersten Zielort in der EU. Auf diese Summe kommen 19 % oder 7 %."
    },
    {
     "gruppe": "Einkauf aus einem Nicht-EU-Land (Einfuhr)",
     "ref": "§ 21 Abs. 2 UStG",
     "text": "Für die Einfuhrumsatzsteuer gelten die Regeln des Zolls. Bezahlen muss sie, wer die Ware beim Zoll anmeldet."
    },
    {
     "gruppe": "Einkauf aus einem Nicht-EU-Land (Einfuhr)",
     "ref": "§ 15 Abs. 1 Satz 1 Nr. 2 UStG",
     "text": "Die bezahlte Einfuhrumsatzsteuer darf ein Unternehmer als Vorsteuer abziehen, wenn die Ware für seine Firma eingeführt wurde."
    },
    {
     "gruppe": "Einkauf aus einem Nicht-EU-Land (Einfuhr)",
     "ref": "§ 3 Abs. 8 UStG",
     "text": "Liefert der ausländische Verkäufer „verzollt und versteuert“, zahlt er die Einfuhrumsatzsteuer. Dann gilt seine Lieferung als in Deutschland ausgeführt und der Kunde zieht die Vorsteuer ganz normal aus der Rechnung."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 1 Abs. 1 EStG",
     "text": "Wer in Deutschland wohnt oder sich hier gewöhnlich aufhält, ist „unbeschränkt steuerpflichtig“. Das heißt: Alle Einkünfte aus der ganzen Welt werden in Deutschland versteuert. Das gilt nur für Menschen (natürliche Personen)."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 8 AO",
     "text": "Einen Wohnsitz hat man dort, wo man eine Wohnung hat, die man behalten und benutzen will. Auch ein Zimmer bei den Eltern oder ein WG-Zimmer zählt."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 9 AO",
     "text": "Gewöhnlicher Aufenthalt bedeutet: Man ist nicht nur kurz da. Wer länger als 6 Monate am Stück in Deutschland ist, hat ihn immer – und zwar vom ersten Tag an."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 1 Abs. 2 EStG",
     "text": "Deutsche, die für den deutschen Staat im Ausland arbeiten (z. B. Diplomaten), bleiben in Deutschland unbeschränkt steuerpflichtig."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 1 Abs. 3 EStG",
     "text": "Wer nicht in Deutschland wohnt, aber fast sein ganzes Einkommen (mindestens 90 %) hier verdient, kann auf Antrag wie ein Inländer behandelt werden."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 1 Abs. 4 EStG",
     "text": "Wer nicht in Deutschland wohnt, aber hier Einkünfte hat, ist „beschränkt steuerpflichtig“. Er versteuert nur die deutschen Einkünfte."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 49 EStG",
     "text": "Hier steht, was deutsche (inländische) Einkünfte sind – zum Beispiel Lohn für Arbeit, die in Deutschland gemacht wird, oder eine deutsche gesetzliche Rente."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 50 Abs. 1 EStG",
     "text": "Beschränkt Steuerpflichtige bekommen viele Vergünstigungen nicht, z. B. keine außergewöhnlichen Belastungen und keine Kinderfreibeträge."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 2 Abs. 7 Satz 3 EStG",
     "text": "Zieht jemand im Laufe des Jahres nach Deutschland oder weg, gibt es trotzdem nur eine Steuererklärung für das ganze Jahr."
    },
    {
     "gruppe": "Wer muss in Deutschland Einkommensteuer zahlen?",
     "ref": "§ 180 Abs. 1 Satz 1 Nr. 2 Buchst. a AO",
     "text": "Eine OHG oder KG zahlt selbst keine Einkommensteuer. Ihr Gewinn wird festgestellt, auf die Gesellschafter verteilt und von jedem selbst versteuert."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 26 Abs. 1 EStG",
     "text": "Ehepaare dürfen wählen: gemeinsame Steuererklärung (Zusammenveranlagung) oder jeder für sich (Einzelveranlagung). Bedingung: Beide wohnen in Deutschland und leben nicht dauernd getrennt. Es reicht, wenn das an einem Tag im Jahr so war."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 26 Abs. 2 EStG",
     "text": "Die Wahl wird jedes Jahr neu getroffen. Sagt das Paar nichts, gilt die Zusammenveranlagung."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 26a EStG",
     "text": "Einzelveranlagung: Jeder versteuert seine eigenen Einkünfte. Kosten wie Sonderausgaben zieht der ab, der sie bezahlt hat – oder auf gemeinsamen Antrag jeder die Hälfte."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 26b, § 32a Abs. 5 EStG",
     "text": "Zusammenveranlagung: Die Einkünfte beider werden zusammengezählt. Dann wird das Einkommen halbiert, die Steuer dafür berechnet und verdoppelt. Das ist der Splittingtarif – er lohnt sich, wenn einer viel mehr verdient."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 32a Abs. 6 EStG",
     "text": "Stirbt ein Ehepartner, bekommt der andere im Jahr danach noch einmal den günstigen Splittingtarif („Gnadensplitting“)."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 46 Abs. 2 Nr. 1 EStG",
     "text": "Arbeitnehmer müssen eine Steuererklärung abgeben, wenn sie mehr als 410 € Nebeneinkünfte haben oder mehr als 410 € Lohnersatz bekommen haben (z. B. Elterngeld, Krankengeld)."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 46 Abs. 2 Nr. 2 und 3a EStG",
     "text": "Pflicht zur Steuererklärung auch bei zwei Jobs gleichzeitig (Steuerklasse VI) und bei Ehepaaren mit den Steuerklassen III/V oder IV mit Faktor."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 46 Abs. 2 Nr. 8 EStG",
     "text": "Wer nicht muss, darf trotzdem freiwillig eine Steuererklärung abgeben, z. B. um Geld zurückzubekommen. Dafür hat man vier Jahre Zeit."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 46 Abs. 3 EStG, § 70 EStDV",
     "text": "Kleine Nebeneinkünfte bis 410 € bleiben für Arbeitnehmer steuerfrei. Zwischen 410 € und 820 € gibt es einen gleitenden Abzug (Härteausgleich)."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 149 AO",
     "text": "Abgabefrist: ohne Steuerberater bis 31. Juli des Folgejahres, mit Steuerberater bis Ende Februar des übernächsten Jahres. Fällt das Ende auf ein Wochenende oder einen Feiertag, gilt der nächste Werktag."
    },
    {
     "gruppe": "Ehepaare, Pflicht zur Steuererklärung und Fristen",
     "ref": "§ 169, § 170 AO",
     "text": "Nach vier Jahren darf das Finanzamt die Steuer nicht mehr festsetzen (Festsetzungsfrist). Die Frist beginnt am Ende des Jahres, in dem die Steuer entstanden ist."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 1 Abs. 1 Nr. 1 UStG",
     "text": "Die Lieferung im Inland gegen Entgelt ist steuerbar. Schneider verkauft Ersatzteile an Harkon AS in Oslo, also ist das ein steuerbarer Umsatz. Steuerbar heißt aber nur, dass das UStG gilt; ob Steuer anfällt, wird danach geprüft."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 1 Abs. 2a UStG",
     "text": "Zum Gemeinschaftsgebiet gehören das Inland und die übrigen EU-Staaten. Alles andere ist Drittland. Norwegen liegt im EWR, ist aber kein EU-Staat, also ist es Drittland."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 3 Abs. 6 S. 1 und 3 UStG",
     "text": "Der Ort der Lieferung liegt dort, wo die Beförderung beginnt. Bei Schneider ist das Hamburg. Das gilt auch, wenn der Abnehmer die Ware abholt oder die Versendung beauftragt."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 6 Abs. 1 S. 1 Nr. 1 UStG",
     "text": "Befördert der Unternehmer die Ware selbst in das Drittland, ist es eine Ausfuhrlieferung. Beispiel: Schneider fährt die Ersatzteile mit dem eigenen Fahrzeug nach Oslo."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 6 Abs. 1 S. 1 Nr. 2 und Abs. 2 S. 1 Nr. 1 UStG",
     "text": "Ist der Abnehmer selbst für die Beförderung zuständig, ist es auch eine Ausfuhrlieferung. Dann muss der Abnehmer aber ein ausländischer Unternehmer sein. Beispiel: Die Harkon AS holt die Ware per Luftfracht in Hamburg ab."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 4 Nr. 1 Buchst. a UStG",
     "text": "Ausfuhrlieferungen sind steuerfrei. Die Lieferung ist also steuerbar, aber nicht steuerpflichtig. Die Einfuhr wird dann im Bestimmungsland Norwegen besteuert."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 6 Abs. 3a UStG",
     "text": "Die Sonderregel für Waren im persönlichen Reisegepäck gilt nur für Nicht-Unternehmer. Herr Harkon kauft für sein Unternehmen, daher gelten die Mindestgrenze und die Frist von 3 Monaten nicht."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 6 Abs. 4 UStG; §§ 8–11 UStDV",
     "text": "Schneider muss die Ausfuhr nachweisen. Der Belegnachweis ist in der Regel der elektronische Ausgangsvermerk der Zollbehörde. Eine selbst geschriebene Aktennotiz reicht nicht."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 13 UStDV",
     "text": "Zusätzlich braucht Schneider den Buchnachweis in der Buchführung. Dazu gehören Menge und Art der Ware, Name und Anschrift des Abnehmers, Tag der Lieferung und das Entgelt. Beispiel: Ersatzteile für 10.000 € netto an Harkon AS."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 14 Abs. 2 S. 1 Nr. 2 und Abs. 4 S. 1 Nr. 8 UStG",
     "text": "Schneider muss eine Rechnung stellen, weil er an ein anderes Unternehmen liefert. Die Rechnung weist keine USt aus, sondern enthält einen Hinweis auf die Steuerbefreiung. Beispiel: „Steuerfreie Ausfuhrlieferung gemäß § 4 Nr. 1 Buchst. a i. V. m. § 6 UStG“."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 14c Abs. 1 UStG",
     "text": "Wer trotzdem USt ausweist, schuldet sie dem Finanzamt, bis die Rechnung berichtigt ist. Beispiel: 19 % von 10.000 € sind 1.900 €. Harkon AS kann daraus keine Vorsteuer ziehen."
    },
    {
     "gruppe": "Ausfuhrlieferung in ein Drittland (Fall Schneider)",
     "ref": "§ 15 Abs. 2 S. 1 Nr. 1 und Abs. 3 Nr. 1 Buchst. a UStG",
     "text": "Schneider darf die Vorsteuer aus Eingangsrechnungen für Ersatzteile voll abziehen. Der Ausschluss für Waren, die für steuerfreie Umsätze genutzt werden, gilt hier nicht. Grund: Die Ausfuhrlieferung fällt unter § 4 Nr. 1 bis 7 UStG."
    }
   ],
   "registerId": "iq1aemufhjk50450ky6x",
   "registerStand": 1794514339782,
   "themenInfo": {
    "Einkauf aus einem anderen EU-Land (innergemeinschaftlicher Erwerb)": {
     "ueberblick": "Gelangt eine Ware aus einem EU-Mitgliedstaat in einen anderen, liefert der Verkäufer im Abgangsland steuerfrei (innergemeinschaftliche Lieferung) und der Käufer versteuert den Kauf im Bestimmungsland als innergemeinschaftlichen Erwerb (igE). So wird die Ware mit der Umsatzsteuer des Landes belastet, in dem sie ankommt. Der deutsche Unternehmer schuldet die Erwerbsteuer selbst und zieht sie im selben Voranmeldungszeitraum wieder als Vorsteuer ab – bei vollem Vorsteuerabzug bleibt also keine Belastung. Kommt die Ware aus einem Drittland (z. B. USA, Schweiz, Albanien, Serbien), ist kein igE, sondern die Einfuhr (Einfuhrumsatzsteuer) zu prüfen. Wie ein igE behandelt wird auch das Verbringen eigener Gegenstände in eine deutsche Betriebsstätte zur dauerhaften Nutzung.",
     "achten": [
      "Erst klären: Woher kommt die Ware? EU-Staat → igE prüfen; Drittland → Einfuhr (§ 1 Abs. 1 Nr. 4 UStG). Maßgeblich ist, wo die Ware zollrechtlich in den freien Verkehr kommt, nicht die Durchfahrt.",
      "In der Lösungstabelle als „Art des Umsatzes“ ausdrücklich „innergemeinschaftlicher Erwerb“ bzw. „innergemeinschaftliches Verbringen (§ 1a Abs. 2 UStG)“ schreiben – das Wort allein bringt oft schon einen Punkt.",
      "Entstehung: Rechnungsdatum mit dem Ende des Folgemonats vergleichen – das frühere Datum gewinnt. Das Zahlungsdatum ignorieren.",
      "In der Umsatzsteuer-Voranmeldung: Bemessungsgrundlage des igE zu 19 % in Kennzahl 89, zu 7 % in Kennzahl 93; die Vorsteuer aus igE in Kennzahl 61."
     ],
     "fallen": [
      "Durchfahrt durch EU-Staaten macht aus Drittlandsware keinen igE (Albanien über Österreich nach Deutschland → Einfuhr).",
      "Ware aus dem Drittland, die bereits in einem anderen EU-Staat verzollt wurde (Serbien → Slowenien), ist danach Gemeinschaftsware: in Deutschland igE, keine Einfuhr.",
      "Die USt-IdNr. ersetzt nicht die Prüfung der Tatbestandsmerkmale des § 1a UStG.",
      "Erwerbsteuer nur aus § 3d Satz 2 UStG (falsche/fremde USt-IdNr.) ist NICHT als Vorsteuer abziehbar – doppelte Besteuerung bis zum Nachweis, dann Berichtigung nach § 17 Abs. 2 Nr. 4 UStG.",
      "Erwerbsschwelle 12.500 € gilt nur für Halbunternehmer (§ 1a Abs. 3 UStG) – beim normalen regelbesteuerten Unternehmer spielt sie keine Rolle."
     ],
     "pruefung": "mittel",
     "pruefungText": "In der Abschlussprüfung (Bereich Steuerrecht) ist Umsatzsteuer jedes Mal ein eigener Sachverhalt mit Lösungstabelle; EU-Warenbezüge tauchen dort regelmäßig als einer von mehreren Teilsachverhalten auf (z. B. Fernseher von einem Unternehmen aus Linz/Österreich, Berlin Winter 2023/24). Gefragt sind dann Art des Umsatzes (igE), Ort (§ 3d Satz 1), steuerbar/steuerpflichtig, Bemessungsgrundlage, Erwerbsteuer, Entstehung, Steuerschuldner und Vorsteuer – jeweils mit Paragraph.",
     "quelle": "Lernregister"
    },
    "Einkauf aus einem Nicht-EU-Land (Einfuhr)": {
     "ueberblick": "Kommt Ware aus einem Drittland (z. B. China, USA, Brasilien) nach Deutschland, liegt eine steuerbare Einfuhr vor; der Zoll erhebt Einfuhrumsatzsteuer auf den Zollwert plus Zoll und Beförderungskosten bis zum ersten Bestimmungsort. Unternehmer ziehen die entstandene Einfuhrumsatzsteuer als Vorsteuer ab, Privatpersonen nicht. Liefert der ausländische Lieferer „verzollt und versteuert“ und schuldet er selbst die Einfuhrumsatzsteuer, verlagert sich der Ort seiner Lieferung ins Inland – er muss sich dann in Deutschland registrieren und eine Rechnung mit deutscher Umsatzsteuer stellen. Wird die Ware zuerst in einem anderen EU-Staat eingeführt, ist der Erwerb in Deutschland ein innergemeinschaftlicher Erwerb.",
     "achten": [
      "„Verzollt und versteuert“ ⇒ § 3 Abs. 8 ⇒ inländische Lieferung, Vorsteuer aus Rechnung (Nr. 1).",
      "Buchung unverzollt: Wareneingang an Verbindlichkeiten; EUSt (Vorsteuer aus EUSt) an Bank."
     ],
     "fallen": [
      "Ein Lieferer, der nach § 3 Abs. 8 im Inland liefert, muss sich in Deutschland umsatzsteuerlich registrieren.",
      "Privatpersonen (z. B. Motorradkauf in den USA) zahlen EUSt ohne Vorsteuerabzug.",
      "Ermäßigter Satz für Kunst nur unter den Voraussetzungen der Anlage 2 (z. B. Lieferung durch den Urheber) – prüfen.",
      "Zitat § 13a Abs. 2 UStG ist vertretbar: Er verweist für die EUSt auf § 21 Abs. 2 UStG (Zollrecht)."
     ],
     "pruefung": "mittel",
     "pruefungText": "Drittlandsfälle (Einfuhr, EUSt als Vorsteuer, Buchung unverzollt/verzollt) erscheinen in USt-Sachverhalten und in der Buchführung (LF 6).",
     "quelle": "Lernregister"
    },
    "Wer muss in Deutschland Einkommensteuer zahlen?": {
     "ueberblick": "Einkommensteuerpflichtig sind nur natürliche Personen. Wer im Inland einen Wohnsitz oder gewöhnlichen Aufenthalt hat, ist unbeschränkt steuerpflichtig und versteuert sein Welteinkommen. Deutsche im Auslandsdienst des Staates sind erweitert unbeschränkt steuerpflichtig; Grenzpendler können auf Antrag als unbeschränkt steuerpflichtig behandelt werden, wenn fast alle Einkünfte in Deutschland steuerpflichtig sind. Alle anderen mit inländischen Einkünften sind beschränkt steuerpflichtig. Wechselt die Steuerpflicht im Jahr, gibt es trotzdem nur eine Veranlagung.",
     "achten": [
      "Aufenthaltsdauer in Tagen ausrechnen (Monate einzeln addieren) und mit 183 Tagen / 6 Monaten vergleichen.",
      "90-%-Test: inländische Einkünfte ÷ Welteinkünfte; Grundfreibetrag-Test: ausländische Einkünfte ≤ 12.348 €. Eine Grenze reicht."
     ],
     "fallen": [
      "Zitate: § 1 Abs. 1 S. 1 EStG (nicht „Nr. 1“); der Wohnsitz steht in § 8 AO, nicht im EStG.",
      "Für § 1 Abs. 3 ist § 19 EStG keine Rechtsgrundlage – richtig ist § 1 Abs. 3 S. 2 EStG.",
      "Die 6 Monate nach § 9 S. 2 AO wirken ab Beginn des Aufenthalts (rückwirkend), nicht erst ab dem 7. Monat.",
      "Bei Wegzug im Jahr: nicht zwei Veranlagungen, sondern eine (§ 2 Abs. 7 S. 3 EStG)."
     ],
     "pruefung": "hoch",
     "pruefungText": "Die Prüfung der persönlichen Steuerpflicht steht am Anfang jedes ESt-Veranlagungsfalls; eigene Kurzfälle (Saisonarbeiter, Wegzug, Grenzpendler) sind häufig.",
     "quelle": "Lernregister"
    },
    "Ehepaare, Pflicht zur Steuererklärung und Fristen": {
     "ueberblick": "Ehegatten, die beide unbeschränkt steuerpflichtig sind und nicht dauernd getrennt leben, haben ein Wahlrecht zwischen Zusammenveranlagung (Splittingtarif) und Einzelveranlagung (Grundtarif); es genügt, dass die Voraussetzungen an einem Tag im Jahr vorliegen. Im Jahr nach dem Tod eines Ehegatten gilt für den Überlebenden noch der Splittingtarif (Gnadensplitting). Arbeitnehmer werden nur in den Fällen des § 46 Abs. 2 EStG von Amts wegen veranlagt, sonst auf Antrag innerhalb von vier Jahren. Pflichterklärungen sind ohne Berater bis 31.07. des Folgejahres, mit Berater bis Ende Februar des zweiten Folgejahres abzugeben.",
     "achten": [
      "Ehegatten: 1. verheiratet (auch Heirat am 28.12.)? 2. beide unbeschränkt? 3. nicht dauernd getrennt (an mindestens einem Tag)? ⇒ Wahlrecht § 26; sonst Einzelveranlagung § 25 mit Grundtarif.",
      "Todesfall: Todesjahr ⇒ Zusammenveranlagung möglich; Folgejahr ⇒ Gnadensplitting § 32a Abs. 6 S. 1 Nr. 1; danach Grundtarif.",
      "§ 46: Fall für Fall die Nrn. 1–7 prüfen; trifft keine zu ⇒ Antrag (Nr. 8).",
      "Fristen: Datum + Wochentag prüfen (§ 108 Abs. 3 AO)."
     ],
     "fallen": [
      "Entfernungspauschale ab 2026: einheitlich 0,38 € ab dem 1. km – die vorhandene Lösung rechnet noch „0,30 €/0,38 € ab dem 21. km“.",
      "Nils (ein Arbeitgeber, StKl I) ist kein Pflichtfall nach Nr. 2 (das betrifft mehrere Arbeitgeber) – Antragsveranlagung Nr. 8.",
      "Frau Wolf (Ehemann 2025 gestorben): 2026 Einzelveranlagung mit Splittingtarif – nicht Grundtarif.",
      "Kinderbetreuung seit VZ 2025: 80 %, max. 4.800 € je Kind (alte Aufgaben: 2/3, 4.000 €).",
      "Fristende 31.07.2027 ist ein Samstag ⇒ Montag 02.08.2027; Beraterfrist 29.02.2028 (Schaltjahr)."
     ],
     "pruefung": "hoch",
     "pruefungText": "Veranlagungsart, Tarif und Erklärungspflicht gehören in jeden Veranlagungsfall; Westfalen-Lippe Sommer 2026: „Veranlagung von Eheleuten“ und „Steuererklärungspflicht“ als eigene Teilaufgaben.",
     "quelle": "Lernregister"
    },
    "Ausfuhrlieferung in ein Drittland (Fall Schneider)": {
     "ueberblick": "Verkauft ein deutscher Unternehmer an einen ausländischen Unternehmer in ein Drittland, ist die Lieferung steuerbar, aber steuerfrei. Die Steuerfreiheit hängt davon ab, dass die Ausfuhr nachweisbar ist. Dafür wird das Prüfschema in drei Schritten angewendet.",
     "achten": [
      "1. Steuerbar? § 1 Abs. 1 Nr. 1 UStG, der Ort nach § 3 Abs. 6 UStG (Beginn der Beförderung).",
      "2. Wohin? Übriges Gemeinschaftsgebiet (EU) oder Drittland (§ 1 Abs. 2a UStG). Norwegen ist Drittland.",
      "3. Steuerfrei? Ausfuhrlieferung nach § 6 UStG, steuerfrei nach § 4 Nr. 1 Buchst. a UStG, mit Nachweis nach § 6 Abs. 4 UStG.",
      "Beim Abholfall durch den Abnehmer den Ausgangsvermerk der Zollbehörde sichern. Ohne ihn trägt Schneider die 19 % USt."
     ],
     "fallen": [
      "Eine selbst geschriebene Aktennotiz ersetzt den Ausfuhrnachweis nicht. Nötig sind Ausgangsvermerk der Zollbehörde und Buchnachweis.",
      "Norwegen gehört zum EWR, aber nicht zur EU. Deshalb ist es Drittland und nicht „übriges Gemeinschaftsgebiet“.",
      "Ohne Nachweis gilt die Lieferung als steuerpflichtig, mit 19 % USt.",
      "Wer trotz Steuerfreiheit USt in der Rechnung ausweist, schuldet sie dem Finanzamt (§ 14c Abs. 1 UStG).",
      "Die Reisegepäck-Regel (§ 6 Abs. 3a UStG) gilt nicht für Unternehmer wie Herrn Harkon."
     ],
     "pruefung": "hoch",
     "pruefungText": "Auslandsumsätze mit Prüfschema, Ort der Lieferung und Nachweis sind typische Klausuraufgaben in LF 6.",
     "quelle": "Unterlagen"
    }
   }
  },
  {
   "id": "lf7",
   "nummer": 7,
   "titel": "Finanzierung: Kredite prüfen und vergleichen",
   "beschreibung": "Kreditvertrag, Kreditprüfung, Sicherheiten, Kontokorrent- und Lieferantenkredit mit Rechenwegen.",
   "farbe": "#c2581f",
   "lernziele": [
    "Ich kann Auszahlung, Disagio und Effektivzins eines Darlehens berechnen.",
    "Ich kann Kreditfähigkeit und Kreditwürdigkeit unterscheiden und Sicherheiten nennen.",
    "Ich kann Kontokorrent- und Lieferantenkredit vergleichen und die Kosten berechnen."
   ],
   "themen": [],
   "paragrafen": [
    {
     "gruppe": "Kreditvertrag, Kosten und Effektivzins",
     "ref": "§ 488 BGB",
     "text": "Im Darlehensvertrag stellt die Bank das Geld zur Verfügung. Du zahlst den vereinbarten Zins und bei Fälligkeit das Darlehen zurück."
    },
    {
     "gruppe": "Kreditvertrag, Kosten und Effektivzins",
     "ref": "§§ 491 ff., § 492 BGB, Art. 247 EGBGB",
     "text": "Bei Verbraucherdarlehen gilt zusätzlich: Der Vertrag braucht Schriftform und bestimmte Pflichtangaben, zum Beispiel den Effektivzins."
    },
    {
     "gruppe": "Kreditvertrag, Kosten und Effektivzins",
     "ref": "Disagio (Damnum)",
     "text": "Das Disagio ist ein Abschlag bei der Auszahlung. Du bekommst weniger Geld, zahlst aber den vollen Nennbetrag zurück. Beispiel: 10.000 € mit 5 % Disagio = 500 €, Auszahlung 9.500 €, Rückzahlung 10.000 €."
    },
    {
     "gruppe": "Kreditvertrag, Kosten und Effektivzins",
     "ref": "Nominalzins und Effektivzins",
     "text": "Der Nominalzins ist der vereinbarte Zins auf den Darlehensbetrag. Der Effektivzins rechnet auch Disagio, Gebühren und die Auszahlungsbedingungen mit ein. Gegenüber Verbrauchern muss er angegeben werden (PAngV, § 492 BGB)."
    },
    {
     "gruppe": "Kreditvertrag, Kosten und Effektivzins",
     "ref": "Rechenweg Effektivzins (Festdarlehen)",
     "text": "Beispiel: 100.000 €, Auszahlung 97 %, 10 Jahre, 7,5 %. Disagio 3.000 € : 10 = 300 € pro Jahr, Zinsen 7.500 €, Kosten pro Jahr 7.800 €. Nach der Formel des Arbeitsblatts: 7.800 × 100 : 100.000 = 7,8 %."
    },
    {
     "gruppe": "Kreditvertrag, Kosten und Effektivzins",
     "ref": "Genauere Näherung",
     "text": "Genauer ist es, auf das Geld zu rechnen, das du wirklich bekommst: 7.800 × 100 : 97.000 = 8,04 %. Kläre mit deiner Lehrkraft, welche Formel in der Klausur gilt."
    },
    {
     "gruppe": "Kreditvertrag, Kosten und Effektivzins",
     "ref": "Rückzahlungsarten (§§ 488–490 BGB)",
     "text": "Beim Fälligkeitsdarlehen zahlst du am Ende alles auf einmal und laufend nur Zinsen. Beim Abzahlungsdarlehen ist die Tilgung gleich, die Rate sinkt. Beim Annuitätendarlehen ist die Rate gleich, der Zinsanteil sinkt und der Tilgungsanteil steigt."
    },
    {
     "gruppe": "Kreditvertrag, Kosten und Effektivzins",
     "ref": "Kredite nach Fristigkeit",
     "text": "Kurzfristige Kredite (Lieferantenkredit, Kontokorrentkredit) finanzieren das Umlaufvermögen. Langfristige Kredite (Darlehen, über 4 Jahre) finanzieren vor allem das Anlagevermögen. Die Grenzen sind je nach Lehrbuch verschieden, nimm die aus deinem Unterricht."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§§ 2, 104 ff. BGB",
     "text": "Kreditfähigkeit heißt: Kann der Vertrag wirksam geschlossen werden? Bei einer natürlichen Person braucht man dafür Geschäftsfähigkeit."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§§ 1643, 1854 BGB",
     "text": "Minderjährige brauchen für eine Kreditaufnahme zusätzlich zur Vertretung durch die Eltern die Genehmigung des Familiengerichts."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 35 GmbHG",
     "text": "Eine juristische Person wie die GmbH handelt durch ihren Geschäftsführer. Als Nachweis dient der Registerauszug."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "Kreditwürdigkeit",
     "text": "Kreditwürdigkeit heißt: Ist mit der Rückzahlung zu rechnen? Geprüft werden die Vergangenheit (Jahresabschluss, BWA, Einkommensteuerbescheid, Vermögen, Kontoführung) und die Zukunft (Finanz- und Liquiditätsplan, Entwicklung)."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 18 KWG, § 505a BGB",
     "text": "Bei hohen Krediten muss der Kreditnehmer seine wirtschaftlichen Verhältnisse offenlegen (§ 18 KWG). Bei Verbraucherdarlehen muss die Bank die Kreditwürdigkeit prüfen (§ 505a BGB)."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§§ 765 ff., § 766 BGB, §§ 349, 350 HGB",
     "text": "Die Bürgschaft ist eine Personalsicherheit und braucht grundsätzlich die Schriftform. Für Kaufleute im Handelsgeschäft ist sie formfrei und selbstschuldnerisch."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 449, §§ 929, 930, §§ 1204 ff., § 1191, § 1113 BGB",
     "text": "Realsicherheiten sind Eigentumsvorbehalt, Sicherungsübereignung, Pfandrecht, Grundschuld und Hypothek. Sie schützen die Bank vor Verlusten, falls du nicht zahlen kannst."
    },
    {
     "gruppe": "Kontokorrentkredit",
     "ref": "§§ 355–357 HGB, § 488 BGB",
     "text": "Beim Kontokorrentkredit darf der Kunde sein Girokonto bis zu einem Höchstbetrag (Kreditlinie) überziehen. Kontokorrent heißt „laufende Rechnung“: Ansprüche werden verrechnet und regelmäßig saldiert."
    },
    {
     "gruppe": "Kontokorrentkredit",
     "ref": "Rückzahlung",
     "text": "Es gibt keine festen Raten. Eingehende Gutschriften verringern den Sollsaldo automatisch, danach kannst du die Linie wieder nutzen. Beispiel: Konto –4.000 €, Kunde überweist 3.000 €, neuer Stand –1.000 €."
    },
    {
     "gruppe": "Kontokorrentkredit",
     "ref": "Kosten",
     "text": "Sollzinsen fallen nur für den genutzten Betrag und Zeitraum an. Dazu kommen Kredit- oder Bereitstellungsprovision, Überziehungsprovision, Umsatzprovision und Gebühren. Zinsen = Kapital × Zinssatz × Tage : (100 × 360)."
    },
    {
     "gruppe": "Kontokorrentkredit",
     "ref": "Zinsbeispiel",
     "text": "5.000 € bei 10 % für 30 Tage: 5.000 × 10 × 30 : 36.000 = 41,67 €. Welche Entgelte erlaubt sind, hängt vom Vertrag und der AGB-Kontrolle ab (§§ 305 ff. BGB)."
    },
    {
     "gruppe": "Kontokorrentkredit",
     "ref": "Vor- und Nachteile",
     "text": "Vorteile: flexibel, schnell verfügbar, meist nicht zweckgebunden, Zinsen nur für den genutzten Betrag. Nachteile: hohe Zinsen, Überziehungsprovision, die Bank kann kündigen, keine feste Tilgung. Er passt für kurze Engpässe, nicht für Anlagevermögen."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "§ 433, § 271 BGB",
     "text": "Beim Lieferantenkredit liefert der Lieferant sofort und räumt dir ein Zahlungsziel ein, zum Beispiel 30 Tage. Du bekommst die Ware also auf Kredit. Zurückgezahlt wird durch Bezahlen der Rechnung."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "Skonto",
     "text": "Die Skontofrist ist der Zeitraum, in dem du mit Abzug zahlen darfst. Skonto muss vereinbart sein. Danach zahlst du den vollen Betrag bis zum Zahlungsziel."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "§ 286 Abs. 3 BGB",
     "text": "Zahlungsverzug tritt spätestens 30 Tage nach Fälligkeit und Zugang der Rechnung ein, bei Verbrauchern nur mit Hinweis. Durch Mahnung oder Kalendertermin kann er früher eintreten."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "§ 449 BGB",
     "text": "Beim Eigentumsvorbehalt gehört dir die Ware erst nach vollständiger Zahlung. Bei Zahlungsverzug kann der Lieferant nach Rücktritt die Ware herausverlangen."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "Kosten des Lieferantenkredits",
     "text": "Die Kosten sind im Preis versteckt: Wer erst am Zahlungsziel zahlt, verzichtet auf den Skonto. Der entgangene Skonto ist der Preis für den Kredit. Beispiel 2 % in 10 Tagen, 30 Tage netto: Du finanzierst nur 30 – 10 = 20 Tage."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "Effektivzins Lieferantenkredit",
     "text": "Überschlag: Skontosatz × 360 : (Zahlungsziel – Skontofrist) = 2 × 360 : 20 = 36 % pro Jahr. Genauer: 2 : 98 × 360 : 20 × 100 = 36,73 %, weil du bei Skontozahlung nur 98 % finanzieren musst."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "Entscheidung",
     "text": "Der Bankkredit kostet 10 %, der Lieferantenkredit rund 36 %. Es lohnt sich, mit Skonto zu zahlen und dafür den Kontokorrentkredit zu nutzen."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "Fall Schoki GmbH",
     "text": "Rechnung 5.000 € netto, 2 % Skonto in 10 Tagen, Kontokorrent 10 %. Zahlung am Tag 10: Skonto 100 €, Zahlung 4.900 €, Zinsen 4.900 × 10 × 20 : 36.000 = 27,22 €. Vorteil: 100 – 27,22 = 72,78 €."
    },
    {
     "gruppe": "Lieferantenkredit und Skonto",
     "ref": "§ 17 Abs. 1 UStG",
     "text": "Kommt Umsatzsteuer dazu (19 %), mindert der Skonto auch die Vorsteuer. Beispiel: Brutto 5.950 €, Skonto brutto 119 €, Zahlung 5.831 €, Zinsen 32,39 €. Die Vorsteuer sinkt um 19 €, der Vorteil beträgt 100 – 32,39 = 67,61 €."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 765 ff. BGB",
     "text": "Bei der Bürgschaft verspricht ein Bürge der Bank, für die Schuld des Kreditnehmers einzustehen, wenn dieser nicht zahlt. Sie ist eine Personalsicherheit: Ein Mensch haftet zusätzlich. Wie viel sie wert ist, hängt davon ab, ob der Bürge selbst zahlen kann."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 766 BGB",
     "text": "Die Bürgschaftserklärung braucht Schriftform; die elektronische Form ist ausgeschlossen. So soll der Bürge vor übereilten Zusagen geschützt werden."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 349, § 350 HGB",
     "text": "Ist der Bürge Kaufmann und bürgt er im Rahmen seines Handelsgeschäfts, braucht die Bürgschaft keine Form. Sie ist dann immer selbstschuldnerisch."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 771, § 773 BGB",
     "text": "Der Ausfallbürge darf die Zahlung verweigern, bis die Bank erfolglos beim Kreditnehmer vollstreckt hat (Einrede der Vorausklage). Der selbstschuldnerische Bürge zahlt sofort, wenn der Kreditnehmer nicht zahlt. Banken verlangen fast immer die selbstschuldnerische Bürgschaft."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 774 BGB",
     "text": "Zahlt der Bürge, geht die Forderung der Bank gegen den Kreditnehmer auf ihn über. Er kann sich das Geld dann vom Kreditnehmer zurückholen."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 767 BGB",
     "text": "Die Bürgschaft hängt von der Hauptschuld ab (Akzessorietät). Ist der Kredit getilgt, erlischt auch die Bürgschaft."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 398 BGB",
     "text": "Bei der Zession tritt der Kreditnehmer eine Forderung an die Bank ab. Die Bank wird neue Gläubigerin, und der Kunde, der zahlen muss, braucht nicht zuzustimmen. Eine Form ist gesetzlich nicht vorgeschrieben; Banken verlangen meist Schriftform."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "Globalzession und Mantelzession",
     "text": "Bei der Globalzession gehen alle gegenwärtigen und künftigen Forderungen gegen eine Kundengruppe sofort auf die Bank über. Bei der Mantelzession reicht der Kunde Listen ein; erst dann gehen die Forderungen über. Die Globalzession ist für die Bank sicherer und einfacher zu verwalten."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 407 BGB",
     "text": "Bei der stillen Zession erfährt der Drittschuldner nichts und zahlt an den Kreditnehmer. Bei der offenen Zession wird er informiert und zahlt nur noch an die Bank. Die meisten Zessionen sind still; offen werden sie oft erst bei Problemen."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 929, § 930 BGB",
     "text": "Bei der Sicherungsübereignung wird die Bank Eigentümerin, der Kreditnehmer bleibt Besitzer. Die Übergabe wird durch ein Besitzkonstitut ersetzt (§ 930 BGB). So kann der Kreditnehmer z. B. einen LKW oder eine Maschine weiter nutzen."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 932 BGB, § 51 Nr. 1 InsO",
     "text": "Gefahr: Verkauft der Kreditnehmer die Sache an einen gutgläubigen Dritten, kann dieser Eigentum erwerben (§ 932 BGB). Schutz für die Bank: Fahrzeugbrief einbehalten, Sache kennzeichnen und Versicherung abtreten lassen. Im Insolvenzfall hat die Bank ein Recht auf abgesonderte Befriedigung (§ 51 Nr. 1 InsO)."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 1205, § 1228 BGB",
     "text": "Beim Lombardkredit werden Wertpapiere verpfändet (Faustpfand). Der Kreditnehmer bleibt Eigentümer, die Bank wird Besitzerin. Zahlt der Kreditnehmer nicht, darf die Bank die Papiere verkaufen."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 1113 BGB, § 1191 BGB",
     "text": "Die Hypothek ist an eine bestimmte Forderung gebunden und sinkt mit der Tilgung. Die Grundschuld hängt nicht an einer Forderung und bleibt in voller Höhe bestehen. Beide werden im Grundbuch, Abteilung III, eingetragen (§ 873 BGB)."
    },
    {
     "gruppe": "Kreditprüfung und Kreditsicherheiten",
     "ref": "§ 879 BGB",
     "text": "Bei der Zwangsversteigerung wird nach dem Rang verteilt, nicht nach der Höhe des Kredits. Beispiel: Bei einem Erlös von 140.000 € bekommen Bank A (80.000 €, Rang 1) und Bank B (50.000 €, Rang 2) voll Geld. Bank C (40.000 €, Rang 3) erhält nur noch 10.000 €; Bank D (Rang 4) geht leer aus."
    }
   ],
   "karten": [
    {
     "vorne": "Was ist ein Disagio?",
     "hinten": "Ein Abschlag bei der Auszahlung: Du bekommst weniger, zahlst aber den vollen Nennbetrag zurück. 10.000 € mit 5 % Disagio: Auszahlung 9.500 €, Rückzahlung 10.000 €."
    },
    {
     "vorne": "Nominalzins oder Effektivzins?",
     "hinten": "Nominalzins: vereinbarter Zins auf den Darlehensbetrag. Effektivzins: rechnet Disagio, Gebühren und Auszahlung ein. Überschlag: (Zinsen + Disagio : Laufzeit) × 100 : Darlehensbetrag (genauer : Auszahlungsbetrag)."
    },
    {
     "vorne": "Die drei Rückzahlungsarten",
     "hinten": "Fälligkeitsdarlehen: laufend Zinsen, am Ende alles. Abzahlungsdarlehen: gleiche Tilgung, sinkende Rate. Annuitätendarlehen: gleiche Rate, Zinsanteil sinkt, Tilgung steigt."
    },
    {
     "vorne": "Kreditfähigkeit und Kreditwürdigkeit",
     "hinten": "Kreditfähigkeit: Kann der Vertrag wirksam geschlossen werden (Geschäftsfähigkeit, bei GmbH Vertretung durch den Geschäftsführer)? Kreditwürdigkeit: Ist mit Rückzahlung zu rechnen (Jahresabschluss, BWA, Liquiditätsplan)?"
    },
    {
     "vorne": "Kreditsicherheiten",
     "hinten": "Personalsicherheit: Bürgschaft (schriftlich, § 766 BGB). Realsicherheiten: Eigentumsvorbehalt, Sicherungsübereignung, Pfandrecht, Grundschuld, Hypothek."
    },
    {
     "vorne": "Kontokorrentkredit",
     "hinten": "Überziehen des Girokontos bis zur Kreditlinie, Gutschriften mindern den Saldo, keine festen Raten. Zinsen = Kapital × Zinssatz × Tage : 36.000. Teuer, aber flexibel; nur für kurze Engpässe."
    },
    {
     "vorne": "Lieferantenkredit: Was kostet er?",
     "hinten": "Der entgangene Skonto. Überschlag: Skontosatz × 360 : (Zahlungsziel − Skontofrist). Bei 2 % in 10 Tagen, 30 Tage netto: 2 × 360 : 20 = 36 % im Jahr."
    },
    {
     "vorne": "Skonto und Vorsteuer",
     "hinten": "Wird mit Skonto gezahlt, sinkt das Entgelt und damit auch die Vorsteuer (§ 17 Abs. 1 UStG). Beispiel: Brutto 5.950 €, Skonto brutto 119 €, die Vorsteuer sinkt um 19 €."
    },
    {
     "vorne": "Was ist eine Zession?",
     "hinten": "Die Abtretung einer Forderung durch Vertrag (§ 398 BGB). Der alte Gläubiger (Zedent) gibt die Forderung an die Bank (Zessionar). Der Kunde, der zahlen muss, heißt Drittschuldner."
    },
    {
     "vorne": "Stille oder offene Zession?",
     "hinten": "Still: Der Drittschuldner erfährt nichts und zahlt weiter an den Kreditnehmer (§ 407 BGB). Offen: Er zahlt nur noch an die Bank. Die meisten Zessionen sind still."
    },
    {
     "vorne": "Wer ist bei der Sicherungsübereignung Eigentümer?",
     "hinten": "Die Bank, treuhänderisch. Der Kreditnehmer bleibt Besitzer und darf den LKW oder die Maschine weiter nutzen (§ 930 BGB, Besitzkonstitut). Beim Lombardkredit ist es umgekehrt."
    },
    {
     "vorne": "Lombardkredit: Was wird verpfändet?",
     "hinten": "Wertpapiere, z. B. Aktien. Der Kreditnehmer bleibt Eigentümer, die Bank wird Besitzerin (Faustpfand, § 1205 BGB). Bei Aktien gibt es meist bis 60 % des Werts als Kredit."
    },
    {
     "vorne": "Was ist die Einrede der Vorausklage?",
     "hinten": "Der Ausfallbürge darf die Zahlung verweigern, bis die Bank erfolglos beim Hauptschuldner vollstreckt hat (§ 771 BGB). Der selbstschuldnerische Bürge hat diese Einrede nicht."
    },
    {
     "vorne": "Grundschuld oder Hypothek: Was bleibt nach der Tilgung?",
     "hinten": "Bei der Grundschuld bleibt das Recht in voller Höhe bestehen und kann für neue Kredite genutzt werden (§ 1192 BGB). Die Hypothek sinkt mit der Tilgung (§ 1113 BGB)."
    }
   ],
   "quiz": [
    {
     "frage": "Ein Darlehen über 20.000 € wird mit 4 % Disagio ausgezahlt. Wie viel bekommst du ausgezahlt?",
     "antworten": [
      "20.000,00 €",
      "20.800,00 €",
      "19.200,00 €",
      "19.600,00 €"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Disagio 4 % von 20.000 € = 800 €. Auszahlung 19.200 €, zurückgezahlt werden trotzdem 20.000 €."
    },
    {
     "frage": "Was rechnet der Effektivzins eines Kredits zusätzlich zum Nominalzins ein?",
     "antworten": [
      "Nur die Tilgung",
      "Die Inflation",
      "Die Steuerersparnis",
      "Disagio, Gebühren und Auszahlungsbedingungen"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Der Effektivzins zeigt die tatsächlichen Kosten und muss Verbrauchern genannt werden (§ 492 BGB, PAngV)."
    },
    {
     "frage": "Festdarlehen 50.000 €, Auszahlung 98 %, Laufzeit 5 Jahre, Nominalzins 6 %. Wie hoch ist der Effektivzins nach der Formel des Arbeitsblatts (bezogen auf den Darlehensbetrag)?",
     "antworten": [
      "6,00 %",
      "7,00 %",
      "6,40 %",
      "8,00 %"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Disagio 1.000 € : 5 = 200 € im Jahr, Zinsen 3.000 €, Kosten 3.200 €. 3.200 × 100 : 50.000 = 6,4 %."
    },
    {
     "frage": "Bei welchem Darlehen bleibt die Rate gleich, während der Zinsanteil sinkt und der Tilgungsanteil steigt?",
     "antworten": [
      "Abzahlungsdarlehen",
      "Fälligkeitsdarlehen",
      "Kontokorrentkredit",
      "Annuitätendarlehen"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Beim Annuitätendarlehen ist die Rate (Annuität) konstant, die Anteile verschieben sich mit der Zeit."
    },
    {
     "frage": "Bei welchem Darlehen ist die Tilgung jedes Jahr gleich und die Rate sinkt?",
     "antworten": [
      "Abzahlungsdarlehen",
      "Annuitätendarlehen",
      "Fälligkeitsdarlehen",
      "Lieferantenkredit"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Gleiche Tilgung, sinkende Zinsen, deshalb sinkende Rate. Beim Fälligkeitsdarlehen wird am Ende alles auf einmal getilgt."
    },
    {
     "frage": "Die Bank fragt: „Kann der Kreditvertrag mit diesem Kunden überhaupt wirksam geschlossen werden?“ Was prüft sie?",
     "antworten": [
      "Die Kreditwürdigkeit",
      "Die Kreditsicherheit",
      "Den Effektivzins",
      "Die Kreditfähigkeit"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Kreditfähigkeit heißt Geschäftsfähigkeit (natürliche Person) bzw. Rechtsfähigkeit und Vertretung (juristische Person), §§ 2, 104 ff. BGB."
    },
    {
     "frage": "Ein 17-Jähriger möchte einen Kredit aufnehmen. Was braucht er?",
     "antworten": [
      "Die Eltern als Vertreter und die Genehmigung des Familiengerichts",
      "Nur die Unterschrift eines Elternteils",
      "Nichts, ab 16 ist man kreditfähig",
      "Eine Bürgschaft der Berufsschule"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Für Kredite Minderjähriger ist zusätzlich die Genehmigung des Familiengerichts nötig, §§ 1643, 1854 BGB."
    },
    {
     "frage": "Welche Form braucht eine Bürgschaft grundsätzlich?",
     "antworten": [
      "Notarielle Beurkundung",
      "Schriftform; für Kaufleute im Handelsgeschäft ist sie formfrei",
      "Keine, sie ist immer formfrei",
      "Eintragung im Grundbuch"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "§ 766 BGB verlangt die Schriftform; Kaufleute bürgen formfrei und selbstschuldnerisch, §§ 349, 350 HGB."
    },
    {
     "frage": "Welche Kreditsicherheit ist eine Personalsicherheit?",
     "antworten": [
      "Grundschuld",
      "Sicherungsübereignung",
      "Bürgschaft",
      "Eigentumsvorbehalt"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Bei der Bürgschaft haftet eine Person. Grundschuld, Sicherungsübereignung und Eigentumsvorbehalt sind Realsicherheiten."
    },
    {
     "frage": "Kontokorrentkredit: 8.000 € für 45 Tage zu 12 % Sollzins. Wie hoch sind die Zinsen?",
     "antworten": [
      "120,00 €",
      "960,00 €",
      "80,00 €",
      "1.200,00 €"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "Zinsen = Kapital × Zinssatz × Tage : 36.000 = 8.000 × 12 × 45 : 36.000 = 120 €."
    },
    {
     "frage": "Lieferant bietet 3 % Skonto bei Zahlung in 14 Tagen, sonst 45 Tage netto. Wie hoch ist der Jahreszins des Lieferantenkredits im Überschlag?",
     "antworten": [
      "34,84 %",
      "24,00 %",
      "77,14 %",
      "3,00 %"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "Kreditzeitraum 45 − 14 = 31 Tage. 3 × 360 : 31 = 34,84 % pro Jahr."
    },
    {
     "frage": "Lieferantenkredit rund 36 % gegen Kontokorrentkredit 10 %. Was ist sinnvoll?",
     "antworten": [
      "Mit Skonto zahlen und notfalls den Kontokorrentkredit nutzen",
      "Immer erst am Zahlungsziel zahlen",
      "Einen langfristigen Bankkredit aufnehmen",
      "Gar nicht zahlen, bis gemahnt wird"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Der entgangene Skonto ist teurer als der Bankzins. Deshalb Skonto ziehen, auch wenn dafür das Konto kurz überzogen wird."
    },
    {
     "frage": "Wann tritt Zahlungsverzug spätestens ein, wenn nichts anderes vereinbart ist?",
     "antworten": [
      "Sofort mit Zugang der Rechnung",
      "30 Tage nach Fälligkeit und Zugang der Rechnung",
      "Nach der dritten Mahnung",
      "Nach 90 Tagen"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "§ 286 Abs. 3 BGB; bei Verbrauchern nur, wenn die Rechnung darauf hinweist. Mahnung oder Kalendertermin können ihn früher auslösen."
    },
    {
     "frage": "Was bedeutet ein Eigentumsvorbehalt bei einer Lieferung auf Ziel?",
     "antworten": [
      "Der Käufer darf die Ware nicht benutzen",
      "Die Ware gehört dem Käufer erst nach vollständiger Zahlung",
      "Der Lieferant muss Skonto gewähren",
      "Die Ware ist sofort Eigentum des Käufers"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "§ 449 BGB: Der Lieferant bleibt bis zur vollständigen Zahlung Eigentümer und kann die Ware nach Rücktritt herausverlangen."
    },
    {
     "frage": "Bei der Zession (Abtretung): Wie heißt der Gläubiger, der seine Forderung abgibt?",
     "antworten": [
      "Zessionar",
      "Drittschuldner",
      "Zedent",
      "Bürge"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Zedent ist der Abgebende (z. B. Firma X). Zessionar ist der neue Gläubiger, hier die Bank (§ 398 BGB)."
    },
    {
     "frage": "Die Bank will, dass der Drittschuldner von der Abtretung nichts erfährt. Welche Zession passt?",
     "antworten": [
      "Offene Zession",
      "Globalzession",
      "Mantelzession",
      "Stille Zession"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Bei der stillen Zession zahlt der Drittschuldner weiter an den Kreditnehmer (§ 407 BGB). Bei der offenen Zession wird er informiert und zahlt an die Bank."
    },
    {
     "frage": "Bei einer Sicherungsübereignung eines LKW: Wer wird Eigentümer, wer bleibt Besitzer?",
     "antworten": [
      "Bank: Eigentümerin, Kreditnehmer: Besitzer",
      "Kreditnehmer: Eigentümer, Bank: Besitzerin",
      "Beide sind Eigentümer",
      "Die Bank wird Besitzerin und Eigentümerin"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Die Bank wird treuhänderisch Eigentümerin, der Kreditnehmer bleibt Besitzer und darf den LKW nutzen (Besitzkonstitut, § 930 BGB)."
    },
    {
     "frage": "Lombardkredit mit Aktien: Bis zu welcher Beleihungsgrenze gibt die Bank meist Kredit?",
     "antworten": [
      "40 %",
      "60 %",
      "80 %",
      "100 %"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Aktien schwanken im Kurs, deshalb gibt es meist 60 % des Werts. Bei festverzinslichen Wertpapieren liegt die Grenze oft bei 80 %."
    },
    {
     "frage": "Ein Bürge soll erst zahlen, wenn die Bank erfolglos beim Kreditnehmer vollstreckt hat. Wie heißt dieses Recht?",
     "antworten": [
      "Schriftformeinrede",
      "Zessionsrecht",
      "Eigentumsvorbehalt",
      "Einrede der Vorausklage"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Die Einrede der Vorausklage (§ 771 BGB) hat der Ausfallbürge. Der selbstschuldnerische Bürge hat sie nicht."
    },
    {
     "frage": "Versteigerungserlös 140.000 €. Bank A (80.000 €, Rang 1), Bank B (50.000 €, Rang 2), Bank C (40.000 €, Rang 3). Wie viel bekommt Bank C?",
     "antworten": [
      "40.000 €",
      "10.000 €",
      "30.000 €",
      "0 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "A bekommt 80.000 € und B 50.000 €. Für C bleiben 10.000 € übrig; der Rest von 30.000 € ist Ausfall (Rangprinzip, § 879 BGB)."
    },
    {
     "frage": "Warum nutzen Unternehmen oft die Sicherungsübereignung statt der Verpfändung?",
     "antworten": [
      "Die Bank muss die Sache lagern und versichern",
      "Die Sache gehört der Bank und darf nicht genutzt werden",
      "Die Sache bleibt im Betrieb und kann weiter genutzt werden",
      "Die Sicherung gilt nur für Grundstücke"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Bei der Verpfändung muss die Sache an die Bank übergeben werden (§ 1205 BGB). Bei der Sicherungsübereignung bleibt sie beim Kreditnehmer, der damit Geld verdienen kann."
    },
    {
     "frage": "Was unterscheidet die Hypothek von der Grundschuld?",
     "antworten": [
      "Die Hypothek ist an eine Forderung gebunden und sinkt mit der Tilgung",
      "Die Grundschuld ist an eine Forderung gebunden und sinkt mit der Tilgung",
      "Die Hypothek bleibt nach der Tilgung in voller Höhe bestehen",
      "Die Grundschuld wird nur im Grundbuch Abteilung I eingetragen"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Die Hypothek ist akzessorisch (§ 1113 BGB) und folgt der Restschuld. Die Grundschuld hängt nicht an einer Forderung und bleibt in voller Höhe bestehen (§ 1192 BGB)."
    }
   ],
   "raetsel": [],
   "themenInfo": {
    "Kreditvertrag, Kosten und Effektivzins": {
     "ueberblick": "Hier lernst du, was in einem Kreditvertrag stehen muss und wie du die echten Kosten ausrechnest. Entscheidend sind Nennbetrag, Auszahlung, Disagio, Nominal- und Effektivzins.",
     "achten": [
      "1. Disagio ausrechnen: Nennbetrag × Prozentsatz.",
      "2. Auszahlung = Nennbetrag – Disagio.",
      "3. Kosten pro Jahr = Zinsen + Disagio : Laufzeit.",
      "4. Effektivzins = Kosten pro Jahr × 100 : Darlehensbetrag (oder genauer : Auszahlungsbetrag)."
     ],
     "fallen": [
      "Das Disagio wird nicht auf 100.000 € aufgeschlagen, sondern abgezogen.",
      "Zurückgezahlt wird immer der volle Nennbetrag.",
      "Welche Effektivzins-Formel gilt, hängt vom Unterricht ab: nachfragen."
     ],
     "pruefung": "mittel",
     "pruefungText": "Aus deinen Unterlagen vom 30.11.2026. Die Prüfungsrelevanz ist noch nicht bewertet.",
     "quelle": "Unterlagen"
    },
    "Kreditprüfung und Kreditsicherheiten": {
     "ueberblick": "Vor der Kreditvergabe prüft die Bank, ob der Vertrag wirksam geschlossen werden kann (Kreditfähigkeit) und ob mit der Rückzahlung zu rechnen ist (Kreditwürdigkeit). Sicherheiten schützen sie vor Verlusten.",
     "achten": [
      "Kreditfähigkeit: natürliche Person (Geschäftsfähigkeit), juristische Person (Rechtsfähigkeit und Vertretung).",
      "Kreditwürdigkeit: materiell und persönlich in der Vergangenheit, dazu die Zukunft.",
      "Sicherheiten ordnen: Personalsicherheit (Bürgschaft) oder Realsicherheit (Pfand, Grundschuld, Hypothek, Eigentumsvorbehalt, Sicherungsübereignung).",
      "Zession: Zedent gibt ab, Zessionar (Bank) erhält, Drittschuldner zahlt.",
      "Sicherungsübereignung: Bank = Eigentümerin, Kreditnehmer = Besitzer. Beim Lombardkredit ist es umgekehrt."
     ],
     "fallen": [
      "Planzahlen gehören zur zukunftsorientierten Analyse.",
      "Die Bürgschaft braucht grundsätzlich Schriftform, außer bei Kaufleuten im Handelsgeschäft.",
      "Eine Bürgschaft wirkt nur so weit wie die Hauptschuld: Ist der Kredit getilgt, erlischt sie (§ 767 BGB).",
      "Bei einer Versteigerung entscheidet der Rang im Grundbuch: Nachrangige Gläubiger bekommen erst den Rest."
     ],
     "pruefung": "hoch",
     "pruefungText": "Die Rangverteilung bei Grundpfandrechten und das Sicherheiten-Schaubild sind typische Rechen- und Klausurthemen.",
     "quelle": "Unterlagen"
    },
    "Kontokorrentkredit": {
     "ueberblick": "Der Kontokorrentkredit ist ein flexibler, kurzfristiger Kredit auf dem Girokonto bis zur Kreditlinie. Du zahlst Zinsen nur auf den genutzten Betrag, dafür sind sie hoch.",
     "achten": [
      "Zinsen = Kapital × Zinssatz × Tage : 36.000 (bei Zinssatz in Prozent).",
      "Kostenarten nennen: Sollzinsen, Kredit- oder Bereitstellungsprovision, Überziehungsprovision, Umsatzprovision, Gebühren."
     ],
     "fallen": [
      "Er ist für kurze Engpässe da, nicht für Anlagevermögen.",
      "Auch ohne Nutzung können Kosten für die Bereitstellung der Linie anfallen."
     ],
     "pruefung": "mittel",
     "pruefungText": "Aus deinen Unterlagen vom 30.11.2026. Die Prüfungsrelevanz ist noch nicht bewertet.",
     "quelle": "Unterlagen"
    },
    "Lieferantenkredit und Skonto": {
     "ueberblick": "Beim Lieferantenkredit lässt der Lieferant dich später zahlen. Der Kredit ist nicht gratis: Wer auf Skonto verzichtet, zahlt dafür einen sehr hohen Zinssatz.",
     "achten": [
      "1. Kreditzeitraum = Zahlungsziel – Skontofrist.",
      "2. Effektivzins = Skontosatz × 360 : Kreditzeitraum.",
      "3. Mit dem Bankzins vergleichen und die günstigere Variante wählen.",
      "4. Bei Umsatzsteuer: Skonto mindert die Vorsteuer (§ 17 Abs. 1 UStG)."
     ],
     "fallen": [
      "Es wird nur für die zusätzliche Zeit gerechnet, nicht für das ganze Zahlungsziel.",
      "Der genaue Wert (36,73 %) weicht vom Überschlag (36 %) ab."
     ],
     "pruefung": "hoch",
     "pruefungText": "Aus deinen Unterlagen vom 30.11.2026. Skonto und Effektivzins sind in Rechenaufgaben sehr beliebt.",
     "quelle": "Unterlagen"
    }
   }
  },
  {
   "id": "lf8",
   "nummer": 8,
   "titel": "Gewinneinkünfte ermitteln",
   "beschreibung": "Einkunftsarten, Gewerbebetrieb, Rechtsformen sowie Geschenke, Bewirtung und Reisekosten.",
   "farbe": "#2f6fd1",
   "lernziele": [
    "Ich kann die sieben Einkunftsarten nennen und zuordnen.",
    "Ich kann die Merkmale eines Gewerbebetriebs prüfen.",
    "Ich weiß, welche Betriebsausgaben nur teilweise abziehbar sind.",
    "Ich kann Geschenke, Bewirtung und Reisekosten richtig behandeln."
   ],
   "themen": [],
   "karten": [
    {
     "vorne": "Die sieben Einkunftsarten",
     "hinten": "Gewinneinkünfte: Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit. Überschusseinkünfte: nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung, sonstige Einkünfte (§ 2 Abs. 1 und 2 EStG)."
    },
    {
     "vorne": "Vom Einkommen zur Steuer: das Rechenschema",
     "hinten": "Summe der Einkünfte − Entlastungsbeträge = Gesamtbetrag der Einkünfte − Verlustabzug, Sonderausgaben, außergewöhnliche Belastungen = Einkommen − Kinderfreibeträge = zu versteuerndes Einkommen (§ 2 Abs. 3 bis 5 EStG)."
    },
    {
     "vorne": "Steuerfrei oder nicht steuerbar?",
     "hinten": "Nicht steuerbar: passt in keine Einkunftsart (z. B. Lottogewinn, Erbschaft). Steuerfrei: gehört zu einer Einkunftsart, ist aber durch § 3 EStG verschont (z. B. Arbeitslosengeld, Trinkgeld)."
    },
    {
     "vorne": "Merkmale eines Gewerbebetriebs",
     "hinten": "Selbständig, nachhaltig, mit Gewinnerzielungsabsicht, Teilnahme am allgemeinen wirtschaftlichen Verkehr; keine Land- und Forstwirtschaft, kein freier Beruf, keine reine Vermögensverwaltung (§ 15 Abs. 2 EStG). Ohne Gewinnabsicht: Liebhaberei."
    },
    {
     "vorne": "Gewerbesteuer berechnen",
     "hinten": "Gewerbeertrag − 24.500 € Freibetrag (Einzelunternehmen, Personengesellschaften) × 3,5 % = Messbetrag × Hebesatz = Gewerbesteuer (§ 11 GewStG). Ermäßigung der ESt: 4-facher Messbetrag, höchstens die gezahlte Gewerbesteuer (§ 35 EStG)."
    },
    {
     "vorne": "Abfärbung und gewerbliche Prägung",
     "hinten": "Hat eine Personengesellschaft auch gewerbliche Umsätze, ist alles gewerblich, außer bis 3 % und 24.500 € im Jahr (§ 15 Abs. 3 Nr. 1 EStG). Eine GmbH & Co. KG ist immer gewerblich (Nr. 2)."
    },
    {
     "vorne": "Wer haftet wie?",
     "hinten": "OHG: alle Gesellschafter unbegrenzt (§ 126 HGB). KG: Kommanditist nur bis zur Haftsumme (§ 171 HGB). GbR: Gesellschafter persönlich (§ 721 BGB). Stiller Gesellschafter: haftet Dritten gegenüber nicht (§ 230 HGB)."
    },
    {
     "vorne": "Geschenke an Geschäftspartner",
     "hinten": "Abziehbar nur bis 50 € netto je Empfänger und Jahr (Freigrenze), einzeln aufgezeichnet (§ 4 Abs. 5 Nr. 1, Abs. 7 EStG). Darüber auch keine Vorsteuer. Pauschalsteuer für den Empfänger: 30 % (§ 37b EStG)."
    },
    {
     "vorne": "Bewirtung von Geschäftsfreunden",
     "hinten": "70 % der angemessenen Kosten sind Betriebsausgabe, 30 % nicht (§ 4 Abs. 5 Nr. 2 EStG). Die Vorsteuer ist voll abziehbar. Nachweis: maschinelle Rechnung, Ort, Tag, Teilnehmer, Anlass, Höhe."
    },
    {
     "vorne": "Verpflegung und Fahrtkosten auf Reisen",
     "hinten": "14 € bei mehr als 8 Stunden sowie An- und Abreisetag, 28 € je vollem Tag. Gestellte Mahlzeit: Frühstück − 5,60 €, Mittag- oder Abendessen − 11,20 € (§ 9 Abs. 4a EStG). Eigenes Auto: 0,30 € je km."
    },
    {
     "vorne": "Betrieb verkaufen: Gewinn und Freibetrag",
     "hinten": "Verkaufspreis − Verkaufskosten − Buchwert = Veräußerungsgewinn (§ 16 Abs. 2 EStG). Freibetrag 45.000 € ab 55 Jahren oder bei Berufsunfähigkeit, einmal im Leben, auf Antrag; er sinkt um den Betrag über 136.000 € (§ 16 Abs. 4 EStG)."
    },
    {
     "vorne": "Freiberufler: Was ist anders?",
     "hinten": "Einkünfte aus selbständiger Arbeit (§ 18 EStG), keine Gewerbesteuer, keine Buchführungspflicht, meist EÜR (§ 4 Abs. 3 EStG). Betriebsausgabenpauschale z. B. hauptberuflich schriftstellerisch 30 %, höchstens 3.600 € im Jahr."
    },
    {
     "vorne": "Grundprinzip der EÜR",
     "hinten": "Gewinn = Betriebseinnahmen minus Betriebsausgaben. Es zählt, wann Geld zufließt oder abfließt (§ 11 EStG), nicht ein Vermögensvergleich. Erfassung in der Anlage EÜR."
    },
    {
     "vorne": "GWG bei der EÜR",
     "hinten": "Anschaffungskosten bis 800 € netto: Sofortabzug im Anschaffungsjahr als Wahlrecht (§ 6 Abs. 2 EStG). Bis 250 € netto ist kein Verzeichnis nötig, darüber ist es Pflicht (§ 6 Abs. 2 Satz 4 EStG)."
    },
    {
     "vorne": "Sammelposten",
     "hinten": "AK von 250 bis 1.000 € netto (§ 6 Abs. 2a EStG). Auflösung über 5 Jahre mit je 1/5 gewinnmindernd. Nicht zusammen mit dem GWG-Sofortabzug für dasselbe Gut."
    },
    {
     "vorne": "Grund und Boden bei der EÜR",
     "hinten": "Nicht abnutzbar, also keine AfA. AK wirken erst bei Verkauf oder Entnahme als BA. Beispiel Schnittki: 12.000 € Kaufpreis + 1.200 € Nebenkosten = 13.200 €."
    },
    {
     "vorne": "Entnahme und Einlage",
     "hinten": "Gewinnneutral, also weder BE noch BA. Sie stehen gesondert in der Anlage EÜR. Geld vom Sparkonto aufs Betriebskonto ist eine Einlage."
    },
    {
     "vorne": "Erhaltene Anzahlung",
     "hinten": "BE im Zuflussjahr, auch wenn die Leistung noch aussteht (§ 11 Abs. 1 EStG). Geleistete Anzahlungen auf Anlagevermögen wirken erst mit der Anschaffung als AK."
    },
    {
     "vorne": "Darlehen bei der EÜR",
     "hinten": "Auszahlung und Tilgung sind keine BE bzw. BA. Zinsen und ein marktübliches Damnum sind BA (Lösung Schnittki, Tz. 1)."
    },
    {
     "vorne": "Grund und Boden bei der EÜR",
     "hinten": "AK (Kaufpreis plus Nebenkosten) wirken erst bei Verkauf oder Entnahme als BA (§ 4 Abs. 3 Satz 4 EStG)."
    },
    {
     "vorne": "Fahrtenbuch-Methode",
     "hinten": "Privatanteil = private km ÷ Gesamtkm. Entnahme = Gesamtkosten × Privatanteil. Beispiel: 18.000 € × 7/30 = 4.200 € (Tz. 6)."
    },
    {
     "vorne": "10-Tage-Regel",
     "hinten": "Regelmäßig wiederkehrende Zahlungen, die zwischen 22.12. und 10.01. fließen, gehören zum wirtschaftlich passenden Jahr (§ 11 Abs. 2 EStG). Beispiel: Zinsen am 05.01. für 2025 sind BA 2025."
    },
    {
     "vorne": "Tausch Leistung gegen Sachwert",
     "hinten": "Zwei Vorgänge: der erhaltene Sachwert ist BE, seine betriebliche Verwendung ist BA. Beispiel Schnittki: je 214 €, der Gewinn bleibt gleich (Tz. 5)."
    },
    {
     "vorne": "Was zählt bei der EÜR (Flach)?",
     "hinten": "Der Geldfluss (§ 11 EStG): BE beim Zufluss, BA beim Abfluss. Forderungen und Verbindlichkeiten zählen nicht."
    },
    {
     "vorne": "Grund und Boden bei der EÜR",
     "hinten": "AK werden nicht beim Kauf, sondern beim Verkauf als BA abgezogen (§ 4 Abs. 3 S. 4 EStG). Beispiel: Kauf 22.000 €, Verkauf 26.000 €, Gewinn 4.000 €."
    },
    {
     "vorne": "Bewirtung und Geschenk: Was ist abziehbar?",
     "hinten": "Bewirtung: nur 70 % der Netto-Kosten. Geschenk an Nicht-Arbeitnehmer: nur bis 50 € netto je Empfänger und Jahr; darüber ganz nicht abziehbar (Freigrenze)."
    },
    {
     "vorne": "Sammelposten für Wirtschaftsgüter von 250 € bis 1.000 €",
     "hinten": "Die Anschaffung wird im Jahr zu 1/5 aufgelöst, egal wann im Jahr (§ 6 Abs. 2a EStG). Beispiel: Drucker 900 € netto ergibt 180 € BA im Jahr."
    },
    {
     "vorne": "Scheck: Wann ist er BE?",
     "hinten": "Mit der Entgegennahme, nicht erst mit der Gutschrift auf dem Konto (H 11 EStH). Gedeckt muss er sein."
    },
    {
     "vorne": "Degressive AfA bei einer Maschine 2025",
     "hinten": "Degressiv 30 %, anteilig nach Monaten. Beispiel: AK 5.820 €, 5 Monate: 727,50 €. Linear wären es 485 €."
    },
    {
     "vorne": "Geldentnahme oder Sachentnahme (Upton)?",
     "hinten": "Geld: gewinnneutral. Sachen: Teilwert plus USt als BE, Restbuchwert als BA (§ 6 Abs. 1 Nr. 4 EStG). Beispiel Laptop: Gewinn + 30,90 €."
    },
    {
     "vorne": "1-%-Regel für den Firmenwagen",
     "hinten": "Ohne Fahrtenbuch und bei über 50 % betrieblicher Nutzung: monatlich 1 % des Bruttolistenpreises, abgerundet auf 100 €. Beispiel: 27.200 € ergeben 272 € pro Monat."
    },
    {
     "vorne": "Entnahme von Waren",
     "hinten": "Mit dem Einkaufspreis (Teilwert), nicht mit dem Verkaufspreis. Beispiel: Einkauf 12,50 € netto, Entnahme 12,50 € plus 2,38 € USt."
    },
    {
     "vorne": "Diebstahl: Was ist BA?",
     "hinten": "Der Restbuchwert von Anlagevermögen (Laptop 300 €) ist BA. Waren sind schon beim Einkauf BA gewesen; Bargeld, das schon BE war, ist im Diebstahl BA."
    },
    {
     "vorne": "Grundstück und § 6c EStG",
     "hinten": "Gewinn aus Grund und Boden kann über eine Rücklage neutralisiert werden, wenn es mindestens 6 Jahre im Betrieb war (§ 6c i. V. m. § 6b EStG). Beispiel: 200.000 € Erlös, 88.000 € AK, Rücklage 112.000 €."
    },
    {
     "vorne": "Factoring: Was ist BE?",
     "hinten": "Nur der tatsächlich überwiesene Betrag. Beispiel: Forderung 3.570 €, Zahlung 3.000 €: BE 3.000 €, der Abschlag ist keine BA."
    },
    {
     "vorne": "Barverkauf mit USt: BE netto oder brutto?",
     "hinten": "Brutto. Der Zufluss ist sofort, daher zählt der volle Bruttobetrag als BE (§ 11 Abs. 1 EStG). Bei einem Zielverkauf ist die BE erst bei Zahlung da."
    },
    {
     "vorne": "Ist die Gewerbesteuer eine BA?",
     "hinten": "Nein. Die Gewerbesteuer ist nach § 4 Abs. 5b EStG nicht abziehbar und mindert den Gewinn nicht."
    },
    {
     "vorne": "Investitionsabzugsbetrag (IAB): Wie hoch?",
     "hinten": "§ 7g Abs. 1 EStG: höchstens 50 % der geplanten Anschaffungskosten. Er mindert den Gewinn wie eine BA, es fließt aber kein Geld."
    },
    {
     "vorne": "USt-Zahllast und Erstattung bei der EÜR?",
     "hinten": "Die Zahllast ist BA bei Zahlung, die gezahlte Vorsteuer ebenfalls (H 9b EStH). Ein erstatteter Vorsteuerüberhang ist BE bei Zufluss."
    },
    {
     "vorne": "Büromöbel für 4.000 € netto: BA?",
     "hinten": "Nein, kein GWG über 800 € netto. Der Kaufpreis ist keine BA, abgesetzt wird nur die AfA über 13 Jahre (§ 4 Abs. 3 S. 3 i. V. m. § 7 EStG)."
    },
    {
     "vorne": "Verkauf eines abnutzbaren Anlagegutes bei der EÜR?",
     "hinten": "Der Verkaufserlös ist BE, der Restbuchwert ist BA (R 4.5 Abs. 3 EStR, § 4 Abs. 3 EStG)."
    }
   ],
   "quiz": [
    {
     "frage": "Wie viele Einkunftsarten kennt das Einkommensteuergesetz?",
     "antworten": [
      "Fünf",
      "Vier",
      "Zehn",
      "Sieben"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit, nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung, sonstige Einkünfte, § 2 Abs. 1 EStG."
    },
    {
     "frage": "Welche Einkunftsart gehört zu den Überschusseinkünften?",
     "antworten": [
      "Gewerbebetrieb",
      "Vermietung und Verpachtung",
      "Selbständige Arbeit",
      "Land- und Forstwirtschaft"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Überschusseinkünfte sind die Einkunftsarten 4 bis 7: Einnahmen minus Werbungskosten, § 2 Abs. 2 Nr. 2 EStG."
    },
    {
     "frage": "Ein Steuerberater betreibt eine eigene Kanzlei. Welche Einkünfte hat er?",
     "antworten": [
      "Gewerbebetrieb mit Gewerbesteuer",
      "Nichtselbständige Arbeit",
      "Selbständige Arbeit, keine Gewerbesteuer",
      "Sonstige Einkünfte"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Steuerberater sind Katalogberufe nach § 18 Abs. 1 Nr. 1 EStG; Freiberufler zahlen keine Gewerbesteuer, § 2 GewStG."
    },
    {
     "frage": "Wie ist ein Lottogewinn einkommensteuerlich einzuordnen?",
     "antworten": [
      "Steuerfrei nach § 3 EStG",
      "Sonstige Einkünfte",
      "Nicht steuerbar",
      "Einkünfte aus Kapitalvermögen"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Er passt in keine der sieben Einkunftsarten und ist deshalb nicht steuerbar, § 2 Abs. 1 EStG. Steuerfrei heißt etwas anderes: Die Einnahme gehört zu einer Einkunftsart, wird aber verschont."
    },
    {
     "frage": "Einzelunternehmer, Gewerbeertrag 64.500 €, Hebesatz der Gemeinde 400 %. Wie hoch ist die Gewerbesteuer?",
     "antworten": [
      "9.030,00 €",
      "1.400,00 €",
      "2.580,00 €",
      "5.600,00 €"
     ],
     "richtig": 3,
     "stufe": 3,
     "erklaerung": "64.500 € − 24.500 € Freibetrag = 40.000 € × 3,5 % = 1.400 € Messbetrag × 400 % = 5.600 €, § 11 GewStG."
    },
    {
     "frage": "Messbetrag 1.400 €, Hebesatz 380 %. Um wie viel ermäßigt sich die Einkommensteuer nach § 35 EStG?",
     "antworten": [
      "5.600,00 €",
      "5.320,00 €",
      "1.400,00 €",
      "0,00 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Das 4-Fache des Messbetrags wären 5.600 €, höchstens aber die tatsächlich gezahlte Gewerbesteuer: 1.400 € × 380 % = 5.320 €."
    },
    {
     "frage": "Ein Kunde bekommt ein Weihnachtsgeschenk für 55 € netto. Was gilt für die Betriebsausgabe?",
     "antworten": [
      "50 € sind abziehbar, 5 € nicht",
      "Alles ist abziehbar",
      "Nichts ist abziehbar, auch keine Vorsteuer",
      "Nur die Vorsteuer ist abziehbar"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Die 50-€-Grenze ist eine Freigrenze: Bei Überschreiten ist das ganze Geschenk nicht abziehbar, § 4 Abs. 5 Satz 1 Nr. 1 EStG, und es gibt keine Vorsteuer, § 15 Abs. 1a UStG."
    },
    {
     "frage": "Geschäftsessen mit einem Mandanten, 300 € netto, alles angemessen und belegt. Wie viel ist Betriebsausgabe?",
     "antworten": [
      "210,00 €",
      "300,00 €",
      "90,00 €",
      "150,00 €"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "70 % der angemessenen Kosten sind abziehbar, § 4 Abs. 5 Satz 1 Nr. 2 EStG. Die Vorsteuer ist trotzdem voll abziehbar, § 15 Abs. 1a Satz 2 UStG."
    },
    {
     "frage": "Dreitägige Geschäftsreise, das Hotel stellt am 2. und 3. Tag das Frühstück. Wie hoch sind die Verpflegungspauschalen insgesamt?",
     "antworten": [
      "56,00 €",
      "50,40 €",
      "44,80 €",
      "39,20 €"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Anreisetag 14 €, voller Tag 28 € − 5,60 € = 22,40 €, Abreisetag 14 € − 5,60 € = 8,40 €, zusammen 44,80 €, § 9 Abs. 4a EStG."
    },
    {
     "frage": "Auf einer Geschäftsreise fährt ein Arbeitnehmer 250 km mit dem eigenen Auto. Was kann er ansetzen?",
     "antworten": [
      "75,00 €",
      "37,50 €",
      "95,00 €",
      "50,00 €"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "0,30 € je gefahrenem Kilometer: 250 km × 0,30 € = 75 €, § 9 Abs. 1 Satz 3 Nr. 4a EStG."
    },
    {
     "frage": "Ein 58-jähriger Unternehmer verkauft seinen Betrieb mit 150.000 € Gewinn und beantragt den Freibetrag. Wie viel muss er versteuern?",
     "antworten": [
      "105.000,00 €",
      "150.000,00 €",
      "119.000,00 €",
      "136.000,00 €"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Freibetrag 45.000 € minus (150.000 € − 136.000 €) = 31.000 €. Steuerpflichtig: 150.000 € − 31.000 € = 119.000 €, § 16 Abs. 4 EStG."
    },
    {
     "frage": "Bis zu welchem Nettopreis darf ein Wirtschaftsgut als geringwertiges Wirtschaftsgut sofort voll abgezogen werden?",
     "antworten": [
      "800 €",
      "250 €",
      "1.000 €",
      "410 €"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Geringwertige Wirtschaftsgüter bis 800 € netto sind sofort Betriebsausgabe, § 6 Abs. 2 EStG."
    },
    {
     "frage": "Ein Kommanditist hat ein Kapitalkonto von 20.000 € und einen Verlustanteil von 35.000 €. Wie viel darf er sofort mit anderen Einkünften verrechnen?",
     "antworten": [
      "35.000,00 €",
      "15.000,00 €",
      "0,00 €",
      "20.000,00 €"
     ],
     "richtig": 3,
     "stufe": 3,
     "erklaerung": "Nur bis zur Höhe seiner Einlage; die übrigen 15.000 € sind verrechenbar mit späteren Gewinnen aus dieser Beteiligung, § 15a EStG."
    },
    {
     "frage": "Was gilt seit 2024 für die Gewinnverteilung in einer OHG ohne Regel im Gesellschaftsvertrag?",
     "antworten": [
      "4 % auf die Einlage, Rest nach Köpfen",
      "Immer zu gleichen Teilen",
      "Der Gewinn bleibt in der Gesellschaft",
      "Nach den vereinbarten Beteiligungsverhältnissen, sonst nach dem Wert der Beiträge"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Die alte Vier-Prozent-Regel ist seit 2024 entfallen, § 709 Abs. 3 BGB, § 120 HGB. Ältere Lehrbücher nennen sie noch."
    },
    {
     "frage": "Ein hauptberuflicher Schriftsteller hat 20.000 € Einnahmen und nutzt die Betriebsausgabenpauschale. Wie hoch ist sein Gewinn?",
     "antworten": [
      "14.000,00 €",
      "20.000,00 €",
      "16.400,00 €",
      "15.000,00 €"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Pauschale 30 % = 6.000 €, aber höchstens 3.600 € im Jahr. Gewinn: 20.000 € − 3.600 € = 16.400 € (BMF-Schreiben vom 06.04.2023)."
    },
    {
     "frage": "Was ist die Lohnsteuer?",
     "antworten": [
      "Eine eigene Steuer neben der Einkommensteuer",
      "Eine Vorauszahlung auf die Einkommensteuer",
      "Eine Steuer, die der Arbeitgeber selbst trägt",
      "Ein Teil der Sozialversicherung"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Der Arbeitgeber behält sie vom Lohn ein; bei der Veranlagung wird sie auf die Einkommensteuer angerechnet, §§ 38, 36 Abs. 2 EStG."
    },
    {
     "frage": "Wann darf ein Einzelunternehmer den Gewinn nach § 4 Abs. 3 EStG per EÜR ermitteln?",
     "antworten": [
      "Immer bei Einzelunternehmen",
      "Nur bei Freiberuflern mit Umsatz unter 800.000 €",
      "Wenn keine Buchführungspflicht besteht und nicht freiwillig Bücher geführt werden",
      "Wenn der Gewinn über 80.000 € liegt"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Voraussetzung ist keine Buchführungspflicht nach § 140 AO oder § 141 AO und keine freiwillige Buchführung (Arbeitsblatt § 4 Abs. 3)."
    },
    {
     "frage": "Nach welchem Prinzip wird bei der EÜR der Zeitpunkt einer Einnahme bestimmt?",
     "antworten": [
      "Das Jahr, in dem das Geld zufließt",
      "Der Zeitraum, für den gezahlt wird",
      "Das Jahr der Rechnungsstellung",
      "Das Jahr des Vertragsabschlusses"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Es gilt das Zuflussprinzip nach § 11 Abs. 1 EStG."
    },
    {
     "frage": "Wie wirkt ein abnutzbares Anlagegut mit 3.000 € netto Anschaffungskosten (z. B. ein Computer) bei der EÜR, wenn es nicht als GWG abgezogen wird?",
     "antworten": [
      "Sofort voll als Betriebsausgabe",
      "Über AfA verteilt über die Nutzungsdauer",
      "Gar nicht, Anlagegüter zählen nie",
      "Nur beim Verkauf als Betriebsausgabe"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Abnutzbares Anlagevermögen wird über AfA verteilt (§ 4 Abs. 3 S. 3 i. V. m. § 7 EStG)."
    },
    {
     "frage": "Ein Wirtschaftsgut kostet 600 € netto. Welche Möglichkeit hat man bei der EÜR?",
     "antworten": [
      "Nur Sammelposten über 5 Jahre, Sofortabzug ist verboten",
      "Nur AfA über 3 Jahre",
      "GWG-Sofortabzug oder Sammelposten (Wahlrecht)",
      "Abzug als Teilwertabschreibung"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Zwischen 250 und 800 € netto kann man sofort abziehen (GWG) oder in den Sammelposten einstellen, nicht beides für dasselbe Gut (§ 6 Abs. 2, 2a EStG)."
    },
    {
     "frage": "Ein Anlagegut mit Restbuchwert brennt ab. Wirkt der Verlust bei der EÜR als Betriebsausgabe?",
     "antworten": [
      "Ja, in voller Höhe des Restbuchwerts",
      "Ja, über AfA",
      "Nur wenn die Versicherung nicht zahlt",
      "Nein, der Restbuchwert wurde nie abgesetzt"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Bei der EÜR wirkt sich der Verlust nicht als BA aus. Eine Versicherungsleistung ist BE im Zuflussjahr."
    },
    {
     "frage": "Eine Kundenrechnung wird nie bezahlt (Forderungsausfall). Mindert das den EÜR-Gewinn?",
     "antworten": [
      "Ja, als Betriebsausgabe",
      "Ja, als Teilwertabschreibung",
      "Nein, die Forderung wurde nie als Einnahme erfasst",
      "Nur bei Insolvenz im selben Jahr"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Uneinbringliche Forderungen aus BE sind nicht absetzbar, weil sie nie im Zufluss erfasst wurden (Arbeitsblatt)."
    },
    {
     "frage": "Eine Anzahlung wird im Jahr 1 erhalten, die Leistung folgt im Jahr 2. Wann ist sie bei der EÜR BE?",
     "antworten": [
      "Im Jahr der Leistung",
      "Nie, bis die Leistung erbracht ist",
      "Im Jahr der Rechnungsstellung",
      "Im Zuflussjahr, auch wenn die Leistung noch aussteht"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Erhaltene Anzahlungen sind BE im Zuflussjahr (§ 11 Abs. 1 EStG)."
    },
    {
     "frage": "Ein Sammelposten über 900 € netto wird aufgelöst. Wie viel mindert den Gewinn pro Jahr?",
     "antworten": [
      "180 €",
      "200 €",
      "225 €",
      "900 €"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "900 € ÷ 5 Jahre = 180 € je Jahr, gleichmäßig nach § 6 Abs. 2a EStG."
    },
    {
     "frage": "Ein Darlehen über 40.000 € wird mit 39.500 € ausgezahlt. Wie wirkt die Auszahlung bei der EÜR (Fall Schnittki)?",
     "antworten": [
      "Sie erhöht die BE um 39.500 €",
      "Sie ist keine BE und wird aus den BE herausgenommen",
      "Sie erhöht die BE um 500 €",
      "Sie mindert die BA um 39.500 €"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Ein Darlehen muss zurückgezahlt werden, es ist nur eine Geldbewegung (Lösung Schnittki, Tz. 1)."
    },
    {
     "frage": "Wie wird ein marktübliches Damnum von 500 € bei der EÜR behandelt?",
     "antworten": [
      "Sofort als Betriebsausgabe",
      "Als Betriebseinnahme",
      "Gar nicht, es ist kein Gewinnfaktor",
      "Auf die Laufzeit verteilt als BA"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Ein marktübliches Damnum ist sofort BA abziehbar (§ 11 Abs. 2 S. 4 EStG)."
    },
    {
     "frage": "Ein Grundstück kostet 12.000 € plus 1.200 € Nebenkosten und wird bar bezahlt. Wann wirken die 13.200 € bei der EÜR als BA?",
     "antworten": [
      "Sofort im Kaufjahr",
      "Verteilt über 5 Jahre",
      "Erst bei Verkauf oder Entnahme",
      "Jährlich als AfA"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Grund und Boden ist nicht abnutzbar, die AK wirken erst beim Verkauf oder bei der Entnahme (Lösung Schnittki, Tz. 2)."
    },
    {
     "frage": "Ein Praxis-Pkw hat Gesamtkosten von 18.000 € und 7.000 von 30.000 km sind privat (Fahrtenbuch). Wie hoch ist die Entnahme für die Ertragsteuer?",
     "antworten": [
      "3.000,00 €",
      "4.200,00 €",
      "6.000,00 €",
      "7.000,00 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "18.000 € × 7/30 = 4.200 € (Lösung Schnittki, Tz. 6)."
    },
    {
     "frage": "Beim selben Praxis-Pkw: Kosten mit Vorsteuerabzug 16.000 €, Privatanteil 7/30. Wie hoch ist die USt auf die Entnahme?",
     "antworten": [
      "709,33 €",
      "1.330,00 €",
      "3.733,33 €",
      "2.400,00 €"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "16.000 € × 7/30 = 3.733,33 €, davon 19 % = 709,33 € (§ 3 Abs. 9a UStG; Lösung Schnittki, Tz. 6)."
    },
    {
     "frage": "Ein Scheck über 6.960 € für das IV. Quartal 2025 wird am 28. Januar 2026 übergeben. In welchem Jahr ist er bei der EÜR BE?",
     "antworten": [
      "2025, weil das Quartal 2025 ist",
      "Es ist gar keine BE",
      "2025 und 2026 je zur Hälfte",
      "2026, weil das Geld im Januar 2026 zufließt"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Es zählt der Zufluss. Die 10-Tage-Regel endet am 10.01.2026 (§ 11 Abs. 1 S. 2 EStG)."
    },
    {
     "frage": "Eine Einlage von 3.400 € vom Sparkonto wurde als BE gebucht (Fall Schnittki). Was ist richtig?",
     "antworten": [
      "Sie bleibt BE",
      "Sie ist eine Betriebsausgabe von 3.400 €",
      "Sie ist keine BE; die Korrektur mindert den Gewinn um 3.400 €",
      "Sie erhöht den Gewinn nicht und muss gar nicht korrigiert werden"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Einlagen sind keine BE (§ 4 Abs. 1 S. 8 EStG). Die falsch erfasste BE wird herausgenommen."
    },
    {
     "frage": "Zinsen von 300 € für 2025 werden am 05.01.2026 gezahlt. In welchem Jahr sind sie bei der EÜR BA?",
     "antworten": [
      "2025, wegen der 10-Tage-Regel",
      "2026, weil der Abfluss im Januar 2026 liegt",
      "Zinsen sind nie BA",
      "Hälfte 2025, Hälfte 2026"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Die Zinsen sind regelmäßig wiederkehrend, fließen innerhalb von 10 Tagen ab und gehören wirtschaftlich zu 2025 (§ 11 Abs. 2 S. 2 EStG)."
    },
    {
     "frage": "Bei der EÜR: Was zählt für die Erfassung von BE und BA?",
     "antworten": [
      "Die Rechnung bzw. die Forderung",
      "Der Zufluss bzw. Abfluss von Geld",
      "Der Zeitpunkt der Lieferung",
      "Der Eintrag im Anlagenverzeichnis"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Bei der EÜR gilt der Geldfluss (§ 11 EStG). Forderungen und Verbindlichkeiten gibt es nicht."
    },
    {
     "frage": "Übung Flach: Ein Scheck über 228 € wird am 30.12.2025 erhalten und am 11.01.2026 gutgeschrieben. In welchem Jahr ist er BE?",
     "antworten": [
      "2026, weil die Gutschrift 2026 ist",
      "2025, wenn die Gutschrift 2025 war",
      "Je zur Hälfte in 2025 und 2026",
      "2025, weil er schon bei Erhalt zufließt"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Ein Scheck fließt mit der Entgegennahme zu (H 11 EStH). Das Gutschriftsdatum ist unerheblich."
    },
    {
     "frage": "Übung Flach, Tz. 2: Ein unbebautes Grundstück wurde für 22.000 € gekauft. Wann wird der Kaufpreis bei der EÜR als BA abgezogen?",
     "antworten": [
      "Sofort im Kaufjahr",
      "Verteilt über die Nutzungsdauer",
      "Erst im Jahr des Verkaufs",
      "Gar nicht"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Grund und Boden ist nicht abnutzbar. Die AK werden erst beim Verkauf als BA abgezogen (§ 4 Abs. 3 S. 4 EStG)."
    },
    {
     "frage": "Übung Flach, Tz. 9: Maschine 6.000 € + USt, 3 % Skonto, Kauf am 01.08.2025, ND 5 Jahre. Wie hoch ist die degressive AfA 2025?",
     "antworten": [
      "727,50 €",
      "485,00 €",
      "1.833,30 €",
      "900,00 €"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "AK 5.820 € (6.000 € minus 3 % Skonto). Degressiv: 5.820 € × 30 % × 5/12 = 727,50 €. Linear wären es 485 €."
    },
    {
     "frage": "Übung Flach, Tz. 10: Wie viel Prozent einer geschäftlichen Bewirtung sind als BA abziehbar?",
     "antworten": [
      "100 %",
      "70 %",
      "50 %",
      "0 %"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Geschäftlich veranlasste Bewirtung ist nur zu 70 % abziehbar (§ 4 Abs. 5 S. 1 Nr. 2 EStG). Die Vorsteuer ist voll abziehbar."
    },
    {
     "frage": "Übung Flach, Tz. 11: Wie hoch ist die Geschenkegrenze je Empfänger und Jahr (netto) für Nicht-Arbeitnehmer?",
     "antworten": [
      "25 €",
      "35 €",
      "50 €",
      "100 €"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Geschenke an Nicht-Arbeitnehmer sind nur bis 50 € netto je Empfänger und Jahr abziehbar (§ 4 Abs. 5 S. 1 Nr. 1 EStG). Wird die Grenze überschritten, entfällt der ganze Abzug."
    },
    {
     "frage": "Übung Flach, Tz. 12: Ein Drucker (900 € netto, kein GWG) soll im Jahr 2025 den niedrigsten Gewinn bringen. Welche Methode wählt man?",
     "antworten": [
      "Sammelposten (§ 6 Abs. 2a EStG)",
      "Lineare AfA über vier Jahre",
      "Degressive AfA mit 30 %",
      "Sofortabzug als GWG"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Der Sammelposten bringt 180 € BA im Jahr (900 : 5). Linear wären im Dezember nur 18,75 € abziehbar."
    },
    {
     "frage": "Übung Flach, Tz. 13: Ein Darlehen wird getilgt. Wie wirkt die Tilgung auf den Gewinn?",
     "antworten": [
      "Sie ist BA und mindert den Gewinn",
      "Sie ist BE und erhöht den Gewinn",
      "Sie ist nur bei den Zinsen BA",
      "Sie ist gewinnneutral, weil keine BA"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Die Tilgung ist eine reine Geldbewegung und keine BA. Die Zinsen dagegen sind BA (§ 4 Abs. 4 EStG)."
    },
    {
     "frage": "Übung Upton: Die Zahlung für den Urlaub mit der betrieblichen Giro-Card. Was ist das bei der EÜR?",
     "antworten": [
      "Eine Betriebsausgabe",
      "Eine Betriebseinnahme",
      "Eine Geldentnahme, die den Gewinn nicht ändert",
      "Eine Privatausgabe mit Vorsteuerabzug"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Die Zahlung ist eine Entnahme von Geld (§ 4 Abs. 1 S. 2 EStG). Der Urlaub ist privat (§ 12 Nr. 1 EStG); die falsch erfasste BA wird gestrichen."
    },
    {
     "frage": "Übung Upton, Tz. 2: Ein Laptop mit Restbuchwert 100 € wird verschenkt, Teilwert 110 € netto. Mit welchem Betrag wird die Entnahme ohne USt als BE angesetzt?",
     "antworten": [
      "100 €",
      "130,90 €",
      "120 €",
      "110 €"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Angesetzt wird der Teilwert (§ 6 Abs. 1 Nr. 4 S. 1 EStG): 130,90 € brutto entsprechen 110 € netto. Der Restbuchwert von 100 € ist BA."
    },
    {
     "frage": "Übung Upton, Tz. 3: Ein Mazda mit Listenpreis 22.900 € netto, private Nutzung im Oktober, ohne Fahrtenbuch. Wie hoch ist die Nutzungsentnahme ohne USt?",
     "antworten": [
      "229,00 €",
      "272,00 €",
      "272,51 €",
      "313,34 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Listenpreis 22.900 € × 1,19 = 27.251 €, abgerundet auf 27.200 €. 1 % davon sind 272 €. Die nachträglich eingebaute Einparkhilfe zählt nicht."
    },
    {
     "frage": "Übung Upton, Tz. 4: Eine Bodylotion wird privat verschenkt. Womit wird die Entnahme angesetzt?",
     "antworten": [
      "Mit dem Einkaufspreis von 12,50 € netto",
      "Mit dem Verkaufspreis von 59,99 € brutto",
      "Mit dem Verkaufspreis netto von 50,41 €",
      "Mit dem Einkaufspreis brutto von 14,88 €"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Entnahmen werden mit dem Einkaufspreis (Teilwert) angesetzt. Die USt von 2,38 € berechnet sich ebenfalls aus 12,50 €."
    },
    {
     "frage": "Übung Upton, Tz. 5: Waren im Wert von 500 € werden bei einem Einbruch gestohlen, der Einkauf war schon BA. Was ist zu tun?",
     "antworten": [
      "Die 500 € sind voll abziehbar",
      "Die 500 € sind BE",
      "Keine zweite BA, die Erfassung um 500 € korrigieren",
      "Nur 70 % der 500 € sind abziehbar"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Waren sind schon beim Einkauf BA (§ 11 Abs. 2 EStG). Ein zweiter Abzug ist nicht möglich. Der Restbuchwert eines Laptops dagegen ist BA."
    },
    {
     "frage": "Übung Upton, Tz. 6: Eine Versicherung zahlt 2.000 € für einen betrieblichen Schaden. Wie wird das bei der EÜR behandelt?",
     "antworten": [
      "Betriebsausgabe",
      "Betriebseinnahme mit 19 % USt",
      "Gar nicht, Schadensersatz ist nie steuerpflichtig",
      "Betriebseinnahme ohne Umsatzsteuer"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Echter Schadensersatz ist BE im Zuflussjahr (§ 11 Abs. 1 EStG). Er ist kein Entgelt und daher ohne USt."
    },
    {
     "frage": "Übung Upton, Tz. 8: Ein Grundstück (2015 für 88.000 € gekauft) wird für 200.000 € verkauft. Welcher Veräußerungsgewinn entsteht ohne § 6c EStG?",
     "antworten": [
      "88.000 €",
      "112.000 €",
      "200.000 €",
      "0 €"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Veräußerungsgewinn = 200.000 € − 88.000 € = 112.000 €. Mit § 6c EStG wird er über eine Rücklage neutralisiert."
    },
    {
     "frage": "Übung Upton, Tz. 9: Eine Forderung über 3.570 € wird für 3.000 € an eine Factoringgesellschaft verkauft. Welche BE ist anzusetzen?",
     "antworten": [
      "3.000 €",
      "3.570 €",
      "570 €",
      "0 €"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Forderungen zählen bei der EÜR nicht. Zugeflossen sind nur 3.000 €. Der Abschlag von 570 € ist weder BE noch BA."
    },
    {
     "frage": "Ein Einzelhändler verkauft Waren bar für 1.190 € brutto inkl. 19 % USt. Wie viel ist BE bei der EÜR?",
     "antworten": [
      "1.000 €, die USt ist nie BE",
      "190 €, nur die USt ist BE",
      "1.190 €, weil die USt bei Barverkäufen brutto mitzählt",
      "1.190 € erst im Folgejahr, wenn die Bank gutschreibt"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "§ 11 Abs. 1 EStG: Der Zufluss zählt. Bei Barverkäufen ist die BE brutto, also 1.190 €. Die 190 € sind die vereinnahmte USt (H 9b EStH)."
    },
    {
     "frage": "Eine Rechnung über 2.380 € brutto wird im Dezember gestellt, der Kunde zahlt erst im Januar des Folgejahres. Wann ist das bei der EÜR BE?",
     "antworten": [
      "Im Dezember, bei Rechnungsstellung",
      "Im Jahr der Zahlung, also im Folgejahr",
      "Nie, weil Forderungen bei der EÜR nicht erfasst werden",
      "Im Dezember, aber nur netto"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "§ 11 Abs. 1 EStG: Die BE zählt im Zuflussjahr. Die Forderung selbst wird bei der EÜR nicht erfasst."
    },
    {
     "frage": "Ein Unternehmer gewährt einem Kunden ein Darlehen. Bei der Auszahlung werden 500 € Damnum einbehalten. Wie wirkt das bei der EÜR des Darlehensgebers?",
     "antworten": [
      "Keine Wirkung, Darlehen sind Geldbewegungen",
      "BA von 500 € bei Einbehalt",
      "Erst bei Tilgung als BE",
      "BE von 500 € bei Einbehalt"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Beim Darlehensgeber ist das einbehaltene Damnum sofort BE. Beim Darlehensnehmer ist es BA (§ 11 Abs. 2 S. 4 EStG)."
    },
    {
     "frage": "Im Jahr 2026 zahlt der Unternehmer eine USt-Nachzahlung für das Vorjahr an das Finanzamt. Wie wirkt die Zahlung bei der EÜR?",
     "antworten": [
      "BE im Jahr der Zahlung",
      "Keine Wirkung, weil Steuern privat sind",
      "BA im Vorjahr, in dem die USt entstand",
      "BA im Jahr der Zahlung"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "§ 11 Abs. 2 EStG: Ausgaben zählen im Abflussjahr. Die Zahlung an das Finanzamt ist BA, auch wenn sie das Vorjahr betrifft."
    },
    {
     "frage": "Ist die Gewerbesteuer bei der EÜR als Betriebsausgabe abziehbar?",
     "antworten": [
      "Ja, voll im Zahlungsjahr",
      "Ja, aber nur zur Hälfte",
      "Nein, nach § 4 Abs. 5b EStG nicht abziehbar",
      "Nein, nur die Vorauszahlung ist abziehbar"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "§ 4 Abs. 5b EStG: Die Gewerbesteuer mindert den Gewinn nicht. Sie ist keine BA."
    },
    {
     "frage": "Ein Unternehmer zahlt eine Geldstrafe. Ist sie eine Betriebsausgabe?",
     "antworten": [
      "Nein, § 12 Nr. 4 EStG verbietet den Abzug",
      "Ja, aber nur im Jahr des Urteils",
      "Ja, wenn sie betrieblich veranlasst ist",
      "Ja, zur Hälfte"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "§ 12 Nr. 4 EStG: Geldstrafen sind nicht abziehbar. Sie mindern den Gewinn nicht."
    },
    {
     "frage": "Ein Unternehmer plant eine Anschaffung für 100.000 € netto und bildet dafür einen Investitionsabzugsbetrag (§ 7g EStG). Wie hoch darf er höchstens sein?",
     "antworten": [
      "10.000 €",
      "100.000 €",
      "25.000 €",
      "50.000 €"
     ],
     "richtig": 3,
     "stufe": 3,
     "erklaerung": "§ 7g Abs. 1 EStG: höchstens 50 % der voraussichtlichen AK. 50 % von 100.000 € sind 50.000 €. Der Abzug mindert den Gewinn, es fließt aber kein Geld."
    }
   ],
   "raetsel": [],
   "paragrafen": [
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 2 Abs. 1 EStG",
     "text": "Es gibt sieben Einkunftsarten: Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit, nichtselbständige Arbeit (Lohn), Kapitalvermögen, Vermietung und sonstige Einkünfte. Was in keine davon passt, ist nicht steuerbar (z. B. ein Lottogewinn)."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 2 Abs. 2 EStG",
     "text": "Bei den ersten drei Einkunftsarten rechnet man den Gewinn aus (Gewinneinkünfte). Bei den anderen vier rechnet man Einnahmen minus Werbungskosten (Überschusseinkünfte)."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 2 Abs. 3 EStG",
     "text": "Alle Einkünfte zusammengezählt ergeben die „Summe der Einkünfte“. Zieht man bestimmte Entlastungsbeträge ab, hat man den „Gesamtbetrag der Einkünfte“."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 2 Abs. 4 und 5 EStG",
     "text": "Vom Gesamtbetrag gehen Sonderausgaben und außergewöhnliche Belastungen ab – das ergibt das Einkommen. Nach Abzug von Kinderfreibeträgen bleibt das „zu versteuernde Einkommen“. Darauf wird die Steuer berechnet."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 3 EStG",
     "text": "Liste der steuerfreien Einnahmen. Wichtig: „steuerfrei“ heißt, die Einnahme gehört eigentlich zu einer Einkunftsart, wird aber verschont. Das ist etwas anderes als „nicht steuerbar“."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 3 Nr. 2 EStG",
     "text": "Arbeitslosengeld ist steuerfrei."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 3 Nr. 51 EStG",
     "text": "Trinkgeld, das Gäste oder Kunden einem Arbeitnehmer freiwillig geben, ist steuerfrei."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 32b EStG",
     "text": "Progressionsvorbehalt: Steuerfreie Leistungen wie Arbeitslosengeld oder Elterngeld werden zwar nicht selbst besteuert, sie erhöhen aber den Steuersatz für das übrige Einkommen."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 8 Abs. 1 EStG",
     "text": "Einnahmen sind alles, was man in Geld oder als Sachwert bekommt (z. B. auch ein Firmenwagen zur privaten Nutzung)."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 19 Abs. 1 EStG",
     "text": "Arbeitslohn gehört zu den Einkünften aus nichtselbständiger Arbeit. Auch deine Ausbildungsvergütung fällt darunter."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 18 Abs. 1 Nr. 1 EStG",
     "text": "Freie Berufe wie Arzt, Rechtsanwalt oder Steuerberater haben Einkünfte aus selbständiger Arbeit – nicht aus Gewerbebetrieb."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 9a EStG",
     "text": "Pauschbeträge: Arbeitnehmer bekommen ohne Nachweis 1.230 € Werbungskosten abgezogen. Bei Renten und Pensionen sind es 102 €."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 20 Abs. 9, § 32d EStG",
     "text": "Bei Zinsen und Dividenden gibt es den Sparer-Pauschbetrag von 1.000 € (Ehepaare 2.000 €). Was darüber liegt, wird meist pauschal mit 25 % besteuert (Abgeltungsteuer)."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 38, § 36 Abs. 2 EStG",
     "text": "Die Lohnsteuer ist keine eigene Steuer. Sie ist eine Vorauszahlung auf die Einkommensteuer, die der Arbeitgeber direkt vom Lohn abzieht. Bei der Steuererklärung wird sie angerechnet."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "Art. 106 GG",
     "text": "Die Einkommensteuer ist eine Gemeinschaftsteuer: Bund und Länder bekommen je 42,5 %, die Gemeinden 15 %."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "Art. 105 Abs. 2, Art. 106 Abs. 3 und 5, Art. 108 Abs. 2 GG",
     "text": "Der Bund macht die Steuergesetze. Die Einkommensteuer ist eine Gemeinschaftsteuer: Bund und Länder bekommen je 42,5 %, die Gemeinden 15 %. Verwaltet wird sie von den Landesfinanzbehörden (Finanzämtern)."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "Art. 80 GG, EStDV, LStDV",
     "text": "Verordnungen wie die EStDV und die LStDV erlässt die Bundesregierung mit Zustimmung des Bundesrates. Sie gelten für alle verbindlich."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "EStR, LStR, EStH, LStH (Art. 108 Abs. 7 GG)",
     "text": "Richtlinien sind Anweisungen an die Finanzverwaltung. Sie binden nur die Behörden, nicht die Gerichte. Bürger können sich aber auf sie berufen, wenn sie günstiger sind."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 1 Abs. 1 EStG",
     "text": "Einkommensteuer zahlen natürliche Personen, also Menschen. Eine GmbH zahlt stattdessen Körperschaftsteuer."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 39 Abs. 2 Nr. 2 AO, § 180 AO",
     "text": "Bei einer Personengesellschaft (z. B. OHG) wird der Gewinn den Gesellschaftern anteilig zugerechnet. Das Finanzamt stellt ihn gesondert und einheitlich fest. Besteuert wird dann bei jedem Gesellschafter."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 2 Abs. 2 Satz 1 Nr. 1 und 2 EStG",
     "text": "Einkünfte sind entweder der Gewinn (Gewinneinkünfte) oder der Überschuss der Einnahmen über die Werbungskosten (Überschusseinkünfte)."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 19 Abs. 2 EStG",
     "text": "Für Versorgungsbezüge (Pensionen) gibt es einen Versorgungsfreibetrag mit Zuschlag."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 24a, § 24b, § 13 Abs. 3 EStG",
     "text": "Von der Summe der Einkünfte gehen noch der Altersentlastungsbetrag, der Entlastungsbetrag für Alleinerziehende und der Freibetrag für Land- und Forstwirte ab. Das Ergebnis ist der Gesamtbetrag der Einkünfte."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 2 Abs. 4, § 10d EStG",
     "text": "Vom Gesamtbetrag der Einkünfte gehen ein Verlustabzug (Verlust aus anderen Jahren), Sonderausgaben und außergewöhnliche Belastungen ab. Das Ergebnis ist das Einkommen."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 2 Abs. 5, § 31, § 32 Abs. 6 EStG",
     "text": "Vom Einkommen gehen die Freibeträge für Kinder ab, aber nur, wenn sie günstiger sind als das Kindergeld. Das Ergebnis ist das zu versteuernde Einkommen."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 32a, § 2 Abs. 6, §§ 35, 35a EStG",
     "text": "Aus dem zu versteuernden Einkommen ergibt der Tarif die tarifliche Einkommensteuer. Abzüglich Steuerermäßigungen ist das die festzusetzende Steuer. Davon werden Lohnsteuer und Vorauszahlungen abgezogen. Übrig bleibt eine Erstattung oder eine Nachzahlung."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 22 Nr. 1 und 2, § 23, § 20 Abs. 2 EStG",
     "text": "Private Verkäufe sind meist nicht steuerbar. Ausnahmen sind private Veräußerungsgeschäfte (§ 23), wesentliche Beteiligungen (§ 17) und Kapitalanlagen (§ 20 Abs. 2)."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 1 Abs. 1 Nr. 1 ErbStG",
     "text": "Eine Erbschaft unterliegt der Erbschaftsteuer, nicht der Einkommensteuer."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 18 Abs. 1 Nr. 1 Satz 1 und 2 EStG",
     "text": "Freiberufler haben Einkünfte aus selbständiger Arbeit. Dazu zählen wissenschaftliche, künstlerische, schriftstellerische, unterrichtende und erzieherische Tätigkeiten. Außerdem gibt es Katalogberufe wie Ärzte, Rechtsanwälte, Architekten, Ingenieure, Steuerberater, Wirtschaftsprüfer, Journalisten und Dolmetscher."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 18 Abs. 1 Nr. 1 Satz 3 und 4 EStG",
     "text": "Ein Freiberufler darf fachlich vorgebildete Mitarbeiter einsetzen. Er muss aber selbst leitend und eigenverantwortlich arbeiten. Eine Vertretung bei Krankheit oder Urlaub schadet nicht."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 18 Abs. 1 Nr. 3, Abs. 2 EStG",
     "text": "Auch Testamentsvollstreckung, Vermögensverwaltung für andere und die Arbeit im Aufsichtsrat sind selbständige Arbeit. Eine einmalige Tätigkeit reicht, sie muss nicht dauerhaft sein."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 18 Abs. 4 Satz 2 EStG",
     "text": "Für Freiberufler-Gesellschaften (z. B. eine GbR) gelten viele Regeln der Gewerbebetriebe entsprechend, etwa die zu Mitunternehmern und Sondervergütungen."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 4 Abs. 3 EStG, § 141 AO",
     "text": "Freiberufler müssen keine Bücher führen. Sie ermitteln den Gewinn meist per Einnahmen-Überschuss-Rechnung. Freiwillig geht auch der Betriebsvermögensvergleich."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 2 Abs. 1 GewStG",
     "text": "Gewerbesteuer zahlen nur Gewerbebetriebe. Freiberufler zahlen keine Gewerbesteuer."
    },
    {
     "gruppe": "Grundbegriffe: Einkünfte und das Rechenschema",
     "ref": "§ 19 Abs. 1 Satz 1 Nr. 1 EStG, § 1 Abs. 2 LStDV",
     "text": "Nichtselbständig arbeitet, wer seine Arbeitskraft schuldet und weisungsgebunden in den Betrieb eingegliedert ist. Entscheidend ist das Gesamtbild der Verhältnisse."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 4 Abs. 4 EStG",
     "text": "Betriebsausgaben sind Kosten, die durch den Betrieb entstehen. Sie mindern den Gewinn."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 9 Abs. 1 EStG",
     "text": "Werbungskosten sind Kosten, die man hat, um Einnahmen zu erzielen und zu behalten – z. B. Fachbücher, Arbeitsmittel oder Zinsen für ein vermietetes Haus."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 12 Nr. 1 EStG",
     "text": "Private Lebenshaltungskosten darf man nicht abziehen – auch nicht, wenn sie dem Beruf nützen. Beispiele: normale Kleidung, Friseur, Essen."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 4 Abs. 1, § 5, § 4 Abs. 3 EStG",
     "text": "Zwei Wege zum Gewinn: 1. Bilanz (Vermögen am Jahresende minus Vermögen am Jahresanfang, plus Entnahmen, minus Einlagen). 2. Einnahmen-Überschuss-Rechnung (Betriebseinnahmen minus Betriebsausgaben) für alle, die keine Bücher führen müssen."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 4 Abs. 5 EStG",
     "text": "Manche Betriebsausgaben darf man gar nicht oder nur teilweise abziehen, z. B. teure Geschenke, 30 % der Bewirtungskosten, Bußgelder und Bestechungsgelder."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 4 Abs. 5b EStG",
     "text": "Die Gewerbesteuer ist keine Betriebsausgabe. Zum Ausgleich wird sie nach § 35 EStG auf die Einkommensteuer angerechnet."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 4 Abs. 4a EStG",
     "text": "Nimmt der Unternehmer mehr Geld aus dem Betrieb, als er an Gewinn und Einlagen hat (Überentnahme), darf er einen Teil seiner Schuldzinsen nicht abziehen."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 6 Abs. 1 Nr. 4 EStG",
     "text": "Nimmt der Unternehmer etwas für sich privat aus dem Betrieb, wird das mit dem aktuellen Wert angesetzt. Für den privat genutzten Firmenwagen gilt die 1-%-Regel (1 % vom Listenpreis pro Monat) oder das Fahrtenbuch."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 6 Abs. 2 EStG",
     "text": "Geringwertige Wirtschaftsgüter: Was höchstens 800 € netto kostet, darf sofort komplett als Betriebsausgabe abgezogen werden."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 7 EStG",
     "text": "Abschreibung (AfA): Teure Anschaffungen werden über ihre Nutzungsdauer verteilt abgezogen – jedes Jahr ein Teil."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 7g EStG",
     "text": "Kleine Betriebe dürfen schon vor einem geplanten Kauf bis zu 50 % der Kosten vom Gewinn abziehen (Investitionsabzugsbetrag). Das spart früher Steuern."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 4 Abs. 3 und Abs. 1 EStG",
     "text": "Bei Gewinneinkünften heißen die Einnahmen Betriebseinnahmen."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 9 Abs. 1 Satz 3 Nr. 1 und 6 EStG",
     "text": "Schuldzinsen, die zu einer Einkunftsart gehören (z. B. für ein vermietetes Haus), sind Werbungskosten. Auch Arbeitsmittel wie Fachliteratur zählen dazu."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 21 EStG",
     "text": "Vermietung und Verpachtung ist eine Überschusseinkunftsart. Deshalb gibt es dort Werbungskosten statt Betriebsausgaben."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 6 Abs. 1 Nr. 4 und 5 EStG",
     "text": "Entnahmen und Einlagen werden mit dem Teilwert angesetzt. Privatnutzung des Firmenwagens: Bei mehr als 50 % betrieblicher Nutzung gilt 1 % des Listenpreises im Monat, alternativ ein Fahrtenbuch."
    },
    {
     "gruppe": "Betriebsausgaben, Werbungskosten und private Kosten",
     "ref": "§ 4 Abs. 5 Satz 1 EStG",
     "text": "Manche Betriebsausgaben darf man nicht oder nur teilweise abziehen. Beispiele: Geschenke über 50 € je Empfänger und Jahr, Bewirtung nur zu 70 %, Gästehäuser, Jagd und Segeljachten, unangemessene Kosten, Geldbußen und Bestechungsgelder."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 2 EStG",
     "text": "Ein Gewerbebetrieb hat vier Merkmale: selbständig, nachhaltig (auf Wiederholung angelegt), mit der Absicht Gewinn zu machen und am Markt für alle erkennbar. Außerdem darf es keine Landwirtschaft und kein freier Beruf sein."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 2 Satz 3 EStG",
     "text": "Wer auf Dauer keinen Gewinn machen will, betreibt nur ein Hobby („Liebhaberei“). Dann gibt es keine Einkünfte – und Verluste zählen steuerlich nicht."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 1 Satz 1 Nr. 1 EStG",
     "text": "Der Gewinn eines Einzelunternehmers gehört zu den Einkünften aus Gewerbebetrieb."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 1 Satz 1 Nr. 2 EStG",
     "text": "Gesellschafter einer OHG oder KG heißen Mitunternehmer. Ihr Gewinnanteil ist Einkunft aus Gewerbebetrieb. Dazu zählt auch, was sie von der Gesellschaft für ihre Arbeit, für ein Darlehen oder für Miete bekommen (Sondervergütungen)."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 3 Nr. 1 EStG",
     "text": "Abfärbung: Macht eine Personengesellschaft auch nur einen kleinen Teil gewerblich, gilt alles als gewerblich. Beispiel: Eine Ärzte-Gemeinschaft verkauft nebenbei Produkte."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 3 Nr. 2 EStG",
     "text": "Eine GmbH & Co. KG ist immer gewerblich – egal, was sie tatsächlich macht („gewerbliche Prägung“)."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15a EStG",
     "text": "Ein Kommanditist darf Verluste nur bis zur Höhe seiner Einlage sofort abziehen. Der Rest wird aufgehoben und mit späteren Gewinnen aus dieser Beteiligung verrechnet."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 20 Abs. 1 Nr. 4 EStG",
     "text": "Ein typischer stiller Gesellschafter gibt nur Geld und hat nichts zu sagen. Sein Gewinnanteil ist Einkunft aus Kapitalvermögen, nicht aus Gewerbebetrieb."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 4a EStG",
     "text": "Das Wirtschaftsjahr ist normalerweise das Kalenderjahr. Nur Betriebe, die im Handelsregister stehen, dürfen ein anderes wählen. Der Gewinn zählt dann für das Kalenderjahr, in dem das Wirtschaftsjahr endet."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 35 EStG",
     "text": "Wer Gewerbesteuer zahlt, bekommt dafür einen Abzug bei der Einkommensteuer: das 4-Fache des Gewerbesteuer-Messbetrags, höchstens aber die tatsächlich gezahlte Gewerbesteuer."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 11 GewStG",
     "text": "Bei der Gewerbesteuer haben Einzelunternehmen und Personengesellschaften einen Freibetrag von 24.500 €. Die Messzahl ist 3,5 %. Gewerbesteuer = Messbetrag × Hebesatz der Gemeinde."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 2 Satz 1 EStG",
     "text": "Ein Gewerbebetrieb ist selbständig, nachhaltig, will Gewinn machen und nimmt am allgemeinen Wirtschaftsverkehr teil. Land- und Forstwirtschaft, freie Berufe und reine Vermögensverwaltung gehören nicht dazu."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 1 Satz 1 Nr. 3 EStG",
     "text": "Auch die persönlich haftenden Gesellschafter einer KGaA haben gewerbliche Einkünfte, soweit ihr Gewinn nicht auf das Grundkapital entfällt."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 2 Abs. 3, § 10d EStG (Gewerbebetrieb)",
     "text": "Alle gewerblichen Einkünfte einer Person bilden zusammen eine Einkunftsart. Ein Verlust aus einer Quelle wird mit Gewinnen aus anderen verrechnet. Bleibt ein Verlust übrig, kommt der Verlustabzug nach § 10d in Betracht."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 3 Nr. 1 EStG, H 15.8 (5) EStH",
     "text": "Die Abfärbung gilt nicht, wenn die gewerblichen Umsätze höchstens 3 % der Gesamtumsätze und höchstens 24.500 € im Jahr betragen. Für Einzelunternehmer gilt sie nicht, dort sind es zwei getrennte Betriebe."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 15 Abs. 4 EStG",
     "text": "Verluste aus gewerblicher Tierzucht, aus Termingeschäften und aus stillen Gesellschaften mit Kapitalgesellschaften darf man nicht mit anderen Einkünften verrechnen. Sie mindern nur Gewinne der gleichen Art in anderen Jahren."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 24 Nr. 2 EStG",
     "text": "Zahlungen nach der Betriebsaufgabe bleiben Einkünfte aus Gewerbebetrieb (nachträgliche Einkünfte)."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 4a Abs. 1 Satz 2 Nr. 2 und 3, Abs. 2 Nr. 2 EStG",
     "text": "Nur im Handelsregister eingetragene Gewerbetreibende dürfen ein abweichendes Wirtschaftsjahr haben. Die Umstellung geht nur im Einvernehmen mit dem Finanzamt. Alle anderen haben das Kalenderjahr. Der Gewinn zählt in dem Jahr, in dem das Wirtschaftsjahr endet."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 8b EStDV",
     "text": "Ein Rumpfwirtschaftsjahr ist kürzer als zwölf Monate, z. B. bei der Umstellung des Wirtschaftsjahres."
    },
    {
     "gruppe": "Gewerbebetrieb",
     "ref": "§ 180 Abs. 1 Satz 1 Nr. 2 Buchst. a AO",
     "text": "Der Gewinn einer Personengesellschaft wird einheitlich und gesondert festgestellt und den Gesellschaftern zugerechnet."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 1, § 2 HGB",
     "text": "Kaufmann ist, wer ein Handelsgewerbe betreibt, das einen kaufmännisch eingerichteten Betrieb braucht. Kleine Gewerbetreibende können sich freiwillig ins Handelsregister eintragen lassen."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 126 HGB",
     "text": "Bei der OHG haften alle Gesellschafter persönlich und unbegrenzt – auch mit ihrem Privatvermögen."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 171 HGB",
     "text": "Bei der KG haftet der Kommanditist nur bis zu seiner eingetragenen Haftsumme. Hat er seine Einlage bezahlt, haftet er nicht weiter."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 230 HGB",
     "text": "Stille Gesellschaft: Jemand beteiligt sich mit Geld an einem Betrieb, tritt aber nach außen nicht auf und haftet Dritten gegenüber nicht."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§§ 705 ff. BGB",
     "text": "Die GbR ist die einfachste Personengesellschaft. Sie entsteht ohne Formalitäten, sobald sich mindestens zwei Personen für einen gemeinsamen Zweck zusammentun."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 721 BGB",
     "text": "In der GbR haften die Gesellschafter persönlich für die Schulden der Gesellschaft."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 709 Abs. 3 BGB, § 120 HGB",
     "text": "Steht im Gesellschaftsvertrag nichts, wird der Gewinn nach den vereinbarten Anteilen verteilt – sonst nach dem Wert der Beiträge, sonst nach Köpfen. Die alte 4-%-Regel gibt es seit 2024 nicht mehr."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "PartGG",
     "text": "Die Partnerschaftsgesellschaft ist nur für freie Berufe (z. B. Steuerberater, Ärzte). Sie entsteht erst mit der Eintragung ins Partnerschaftsregister."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 1a KStG",
     "text": "OHG, KG und Partnerschaft können beantragen, steuerlich wie eine GmbH behandelt zu werden (Option zur Körperschaftsteuer)."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 116, § 124 HGB",
     "text": "Bei der OHG führen die Gesellschafter die Geschäfte und vertreten die Gesellschaft."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 121, § 168 HGB a. F.",
     "text": "Die alte Vier-Prozent-Regel für die Gewinnverteilung ist seit 2024 entfallen. Ältere Lehrbücher nennen sie noch."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 15 Abs. 1 Satz 1 Nr. 2 EStG (Sondervergütungen)",
     "text": "Vergütungen, die ein Gesellschafter für seine Tätigkeit, ein Darlehen oder die Überlassung von Gegenständen von der Gesellschaft bekommt, zählen zu seinem Gewinnanteil. Sie heißen Sondervergütungen."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 166, § 233 HGB",
     "text": "Kommanditisten und stille Gesellschafter haben Kontrollrechte. Sie sind ein Anzeichen dafür, dass jemand als Mitunternehmer mitentscheidet."
    },
    {
     "gruppe": "Rechtsformen und Gewinnverteilung",
     "ref": "§ 715 BGB",
     "text": "Bei der GbR führen alle Gesellschafter gemeinsam die Geschäfte."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 16 Abs. 1 EStG",
     "text": "Auch der Gewinn aus dem Verkauf des ganzen Betriebs gehört zu den Einkünften aus Gewerbebetrieb."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 16 Abs. 2 EStG",
     "text": "Formel: Verkaufspreis − Kosten des Verkaufs − Buchwert des Betriebsvermögens = Veräußerungsgewinn."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 16 Abs. 3 EStG",
     "text": "Die Aufgabe des Betriebs wird wie ein Verkauf behandelt. Was der Unternehmer ins Privatvermögen übernimmt, wird mit dem normalen Marktwert angesetzt."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 16 Abs. 4 EStG",
     "text": "Freibetrag von 45.000 € – nur auf Antrag, nur einmal im Leben und nur, wer mindestens 55 Jahre alt oder dauernd berufsunfähig ist. Liegt der Gewinn über 136.000 €, schmilzt der Freibetrag ab; ab 181.000 € ist er weg."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 34 EStG",
     "text": "Für einmalige große Gewinne (z. B. aus dem Betriebsverkauf) gibt es eine mildere Steuerberechnung: die Fünftelregelung oder auf Antrag einen ermäßigten Steuersatz."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 17 EStG",
     "text": "Wer mit mindestens 1 % an einer GmbH oder AG beteiligt war und seine Anteile aus dem Privatvermögen verkauft, hat Einkünfte aus Gewerbebetrieb."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 14 EStG",
     "text": "Der Gewinn aus dem Verkauf eines land- oder forstwirtschaftlichen Betriebs gehört in das Jahr des Verkaufs."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 16 Abs. 3b EStG",
     "text": "Bei Betriebsunterbrechung oder Verpachtung im Ganzen gilt der Betrieb erst als aufgegeben, wenn der Inhaber das ausdrücklich erklärt oder das Finanzamt davon erfährt. Gibt er die Erklärung innerhalb von drei Monaten nach dem gewählten Zeitpunkt ab, wirkt sie darauf zurück."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "§ 6b EStG",
     "text": "Gewinne aus dem Verkauf z. B. von Grundstücken oder Gebäuden (Mindestbesitzzeit sechs Jahre) kann man auf neue Wirtschaftsgüter übertragen oder in eine Rücklage stellen. Wer § 6b nutzt, kann dafür die Fünftelregelung nach § 34 Abs. 1 EStG nicht nutzen."
    },
    {
     "gruppe": "Betrieb verkaufen oder aufgeben",
     "ref": "Rechenweg § 16 Abs. 1 und 2 EStG, R 7.1 GewStR",
     "text": "Der Veräußerungsgewinn ist der Verkaufspreis minus Verkaufskosten minus Buchwert des Betriebsvermögens. Er unterliegt beim Einzelunternehmer nicht der Gewerbesteuer."
    },
    {
     "gruppe": "Land- und Forstwirtschaft",
     "ref": "§ 13 Abs. 1 EStG",
     "text": "Tierhaltung gehört nur zur Landwirtschaft, wenn genug eigene Fläche da ist. Sind es zu viele Tiere pro Hektar, wird der Überschuss zum Gewerbe."
    },
    {
     "gruppe": "Land- und Forstwirtschaft",
     "ref": "§ 13 Abs. 3 EStG",
     "text": "Landwirte bekommen einen Freibetrag von 900 € (Ehepaare 1.800 €), wenn ihre Summe der Einkünfte nicht über 30.700 € (61.400 €) liegt."
    },
    {
     "gruppe": "Land- und Forstwirtschaft",
     "ref": "§ 4a Abs. 1 Satz 2 Nr. 1 EStG",
     "text": "Das Wirtschaftsjahr der Landwirte geht vom 1. Juli bis 30. Juni. Der Gewinn wird nach Monaten auf die beiden Kalenderjahre aufgeteilt."
    },
    {
     "gruppe": "Land- und Forstwirtschaft",
     "ref": "§ 13 Abs. 1 Nr. 1 EStG",
     "text": "Tierhaltung gehört zur Landwirtschaft, solange sie zur Fläche passt. Die Grenze in Vieheinheiten (VE): erste 20 ha 10 VE, nächste 10 ha 7 VE, nächste 20 ha 6 VE, nächste 50 ha 3 VE, darüber 1,5 VE je Hektar. Wird die Grenze dauerhaft überschritten, wird der Tierzweig gewerblich (§ 241 BewG)."
    },
    {
     "gruppe": "Land- und Forstwirtschaft",
     "ref": "§ 13 Abs. 1 Nr. 2 EStG",
     "text": "Sonstige land- und forstwirtschaftliche Nutzung sind z. B. Imkerei, Fischzucht und Wanderschäferei."
    },
    {
     "gruppe": "Land- und Forstwirtschaft",
     "ref": "§ 4a Abs. 1 Satz 2 Nr. 1 EStG, § 8c EStDV",
     "text": "Das Wirtschaftsjahr der Landwirte läuft vom 1. Juli bis 30. Juni. Abweichend gilt: Futterbau 1.5.–30.4., reine Forstwirtschaft 1.10.–30.9., reiner Weinbau 1.9.–31.8. Gartenbau hat kein Sonder-Wirtschaftsjahr."
    },
    {
     "gruppe": "Land- und Forstwirtschaft",
     "ref": "§ 4a Abs. 2 Nr. 1 EStG",
     "text": "Der Gewinn des Wirtschaftsjahres wird zeitanteilig auf die beiden Kalenderjahre aufgeteilt. Veräußerungsgewinne sind davon ausgenommen."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 4 Abs. 5 Satz 1 Nr. 1 EStG",
     "text": "Geschenke an Kunden und Geschäftspartner sind nur abziehbar, wenn sie pro Person und Jahr zusammen höchstens 50 € netto kosten. Achtung, Freigrenze: Bei 50,01 € ist alles nicht abziehbar."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 4 Abs. 7 EStG",
     "text": "Geschenke müssen einzeln und getrennt aufgezeichnet werden (eigenes Konto, mit Namen des Empfängers). Sonst sind sie nicht abziehbar."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 15 Abs. 1a UStG",
     "text": "Ist das Geschenk nicht abziehbar (über 50 €), gibt es auch keinen Vorsteuerabzug."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 37b EStG",
     "text": "Der Schenker kann die Steuer für den Beschenkten pauschal mit 30 % übernehmen. Dann muss der Empfänger das Geschenk nicht selbst versteuern."
    },
    {
     "gruppe": "Geschenke",
     "ref": "R 19.6 LStR",
     "text": "Kleine Aufmerksamkeiten an eigene Mitarbeiter zu einem persönlichen Anlass (Geburtstag, Hochzeit) sind bis 60 € brutto steuerfrei."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 8 Abs. 2 Satz 11 EStG",
     "text": "Sachbezüge für Arbeitnehmer (z. B. Tankgutschein) sind bis 50 € im Monat steuerfrei."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 19 Abs. 1 Satz 1 Nr. 1a EStG",
     "text": "Betriebsfeiern: Pro Mitarbeiter sind 110 € steuerfrei – für bis zu zwei Feiern im Jahr."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 4 Abs. 5 Satz 1 Nr. 1 EStG (Berechnung)",
     "text": "Für die 50-€-Grenze zählt der Wert ohne abziehbare Vorsteuer. Verpackung und Versand zählen nicht. Geschenke an denselben Empfänger werden zusammengerechnet. Gegenstände, die nur im Betrieb nutzbar sind, sind ausgenommen (R 4.10 Abs. 2–4 EStR)."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 3 Abs. 1b Satz 1 Nr. 3 UStG",
     "text": "Geschenke von Gegenständen mit Vorsteuerabzug über geringem Wert gelten als unentgeltliche Wertabgabe."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 4 Abs. 5 Satz 1 Nr. 10 EStG",
     "text": "Bestechungsgelder sind nie als Betriebsausgabe abziehbar."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 37b Abs. 1 bis 3 EStG",
     "text": "Wer Geschenke oder Sachzuwendungen pauschal versteuert, zahlt 30 % (zuzüglich Soli und Kirchensteuer) auf die Kosten inklusive Umsatzsteuer. Das Wahlrecht gilt einheitlich für alle Zuwendungen eines Jahres, höchstens 10.000 € je Empfänger und Jahr. Der Empfänger muss unterrichtet werden und versteuert nichts. Das gilt auch für Sachzuwendungen an Arbeitnehmer."
    },
    {
     "gruppe": "Geschenke",
     "ref": "§ 40 Abs. 2 Satz 1 Nr. 2 EStG",
     "text": "Den Rest einer Betriebsveranstaltung über dem Freibetrag kann der Arbeitgeber pauschal mit 25 % versteuern."
    },
    {
     "gruppe": "Bewirtung",
     "ref": "§ 4 Abs. 5 Satz 1 Nr. 2 EStG",
     "text": "Geschäftsessen mit Kunden: Nur 70 % der angemessenen Kosten sind Betriebsausgabe. 30 % sind nicht abziehbar."
    },
    {
     "gruppe": "Bewirtung",
     "ref": "§ 15 Abs. 1a Satz 2 UStG",
     "text": "Die Vorsteuer aus dem Geschäftsessen ist trotzdem zu 100 % abziehbar."
    },
    {
     "gruppe": "Bewirtung",
     "ref": "R 4.10 EStR",
     "text": "Zum Nachweis braucht man eine maschinell erstellte Rechnung und Angaben zu Ort, Tag, Teilnehmern, Anlass und Höhe."
    },
    {
     "gruppe": "Bewirtung",
     "ref": "§ 33 UStDV",
     "text": "Kleinbetragsrechnung: Bis 250 € brutto reicht eine vereinfachte Rechnung. Darüber muss der Name des Unternehmers auf der Rechnung stehen."
    },
    {
     "gruppe": "Bewirtung",
     "ref": "§ 12 Abs. 2 Nr. 15 UStG",
     "text": "Seit 2026 gilt für Speisen im Restaurant 7 % Umsatzsteuer. Für Getränke bleiben es 19 %."
    },
    {
     "gruppe": "Bewirtung",
     "ref": "§ 4 Abs. 5 Satz 1 Nr. 7 EStG",
     "text": "Unangemessene Aufwendungen darf man nicht abziehen."
    },
    {
     "gruppe": "Bewirtung",
     "ref": "R 4.10 Abs. 5 bis 9 EStR",
     "text": "Für die Bewirtung muss man Ort, Tag, Teilnehmer, Anlass und Höhe der Kosten nachweisen. Die Rechnung muss maschinell erstellt sein."
    },
    {
     "gruppe": "Reisekosten",
     "ref": "§ 9 Abs. 4a EStG",
     "text": "Für Essen auf Geschäftsreisen gibt es nur Pauschalen: 14 € bei mehr als 8 Stunden Abwesenheit sowie für An- und Abreisetag, 28 € für jeden vollen Tag. Die echten Kosten sind egal."
    },
    {
     "gruppe": "Reisekosten",
     "ref": "§ 9 Abs. 4a Satz 8 EStG",
     "text": "Bekommt man ein Essen gestellt, wird die Pauschale gekürzt: 5,60 € für das Frühstück, je 11,20 € für Mittag- und Abendessen."
    },
    {
     "gruppe": "Reisekosten",
     "ref": "§ 9 Abs. 1 Satz 3 Nr. 4a EStG",
     "text": "Fahrten mit dem privaten Auto auf einer Geschäftsreise: 0,30 € pro gefahrenem Kilometer."
    },
    {
     "gruppe": "Reisekosten",
     "ref": "§ 12 Abs. 2 Nr. 10 und 11 UStG",
     "text": "7 % Umsatzsteuer gelten für Bahnfahrten, Taxi bis 50 km und Hotelübernachtungen. Das Hotelfrühstück hat 19 %."
    },
    {
     "gruppe": "Reisekosten",
     "ref": "§ 34 UStDV",
     "text": "Fahrkarten gelten als Rechnung. Daraus darf Vorsteuer gezogen werden."
    },
    {
     "gruppe": "Reisekosten",
     "ref": "§ 4 Abs. 5 Satz 1 Nr. 5 EStG, R 4.12 EStR",
     "text": "Auch Unternehmer bekommen für Verpflegung auf Reisen nur die Pauschalen: eintägig mehr als 8 Stunden 14 €, mehrtägig An- und Abreisetag je 14 €, voller Tag 28 €."
    },
    {
     "gruppe": "Reisekosten",
     "ref": "§ 15 Abs. 1 UStG, §§ 33, 34 UStDV",
     "text": "Die Vorsteuer aus Reisekosten kann man mit Rechnung, Kleinbetragsrechnung (bis 250 €) oder Fahrausweis abziehen."
    },
    {
     "gruppe": "Reisekosten",
     "ref": "§ 12 Abs. 2 Nr. 10 und 11 UStG (Steuersätze)",
     "text": "7 % gelten für Bahn-Personenverkehr, Taxi bis 50 km und Übernachtungen. Das Frühstück wird mit 19 % besteuert."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "§ 2 Abs. 1 Nr. 3, § 18 EStG",
     "text": "Freiberufler haben Einkünfte aus selbständiger Arbeit. Sie gehören zu den Gewinneinkünften (§ 2 Abs. 2 Nr. 1 EStG)."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "§ 18 Abs. 1 Nr. 1 EStG",
     "text": "Zu den Freiberuflern zählen wissenschaftliche, künstlerische, schriftstellerische, unterrichtende und erzieherische Tätigkeiten sowie Katalogberufe wie Ärzte, Rechtsanwälte, Steuerberater, Architekten und Journalisten."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "§ 2 GewStG, § 141 AO",
     "text": "Freiberufler zahlen keine Gewerbesteuer und dürfen in der Regel eine EÜR machen, unabhängig von Umsatz und Gewinn. Gewerbetreibende zahlen Gewerbesteuer und müssen ab bestimmten Grenzen Bücher führen."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "§ 4 Abs. 3, § 11, § 4 Abs. 4 EStG",
     "text": "Die EÜR ist Betriebseinnahmen minus Betriebsausgaben. Es gilt das Zufluss- und Abflussprinzip. Betriebsausgaben sind Aufwendungen, die durch den Betrieb veranlasst sind. Maßgeblich ist das Kalenderjahr (§ 2 Abs. 7 EStG)."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "BMF-Schreiben vom 06.04.2023",
     "text": "Statt Belege zu sammeln, darfst du Betriebsausgaben pauschal abziehen. Das ist eine Vereinfachungsregel der Finanzverwaltung, kein Gesetz. Hauptberuflich schriftstellerisch oder journalistisch: 30 % der Einnahmen, höchstens 3.600 € pro Jahr."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "Pauschale nebenberuflich",
     "text": "Nebenberuflich wissenschaftlich, künstlerisch oder schriftstellerisch (auch Vorträge, Lehr- und Prüfungstätigkeit): 25 % der Einnahmen, höchstens 900 € pro Jahr für alle Tätigkeiten zusammen. Sie gilt nicht bei § 3 Nr. 26 EStG (Übungsleiterfreibetrag)."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "Beispiele Pauschale",
     "text": "Hauptberuflich, Einnahmen 20.000 €: 30 % = 6.000 €, höchstens 3.600 €, Gewinn 16.400 €. Nebenberuflich, Einnahmen 2.800 €: 25 % = 700 €, Gewinn 2.100 €."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "Wahlrecht Pauschale",
     "text": "Du nimmst entweder die Pauschale oder die tatsächlichen Ausgaben, nie beides zusammen. Am besten wählst du den höheren Betrag. Bei tatsächlichen Ausgaben von 5.000 € setzt du 5.000 € an, weil sie höher sind als 3.600 €."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "Kindertagespflege (§ 18 EStG)",
     "text": "Selbständige Tagespflegepersonen erzielen Einkünfte nach § 18 EStG. Statt der tatsächlichen Ausgaben gilt je Kind eine Pauschale von 400 € im Monat bei 40 Wochenstunden. Bei weniger Stunden wird gekürzt: 400 € × Wochenstunden : 40."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "Beispiel Tagespflege",
     "text": "Ein Kind mit 25 Stunden pro Woche: 400 × 25 : 40 = 250 € im Monat, im Jahr 3.000 €. Freihalteplätze zählen mit 50 € je Platz und Monat. Bei Betreuung im Haushalt der Eltern oder in unentgeltlich überlassenen Räumen gibt es keine Pauschale. Die Pauschale darf nicht höher sein als die Einnahmen."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "§ 18 Abs. 3, § 16 Abs. 2 EStG",
     "text": "Der Gewinn aus dem Verkauf einer freiberuflichen Praxis gehört zu den Einkünften aus selbständiger Arbeit. Berechnung: Veräußerungspreis minus Veräußerungskosten minus Buchwert des Betriebsvermögens. Der Praxiswert (Mandantenstamm, Ruf) steckt im Preis und erhöht den Gewinn."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "R 4.5 Abs. 6 EStR",
     "text": "Wer die EÜR nutzt, muss zum Verkaufszeitpunkt zur Bilanzierung übergehen. Der Übergangsgewinn gehört zum laufenden Gewinn. Beispiel: 200.000 – 5.000 – 45.000 = 150.000 € Veräußerungsgewinn."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "§ 16 Abs. 4 i. V. m. § 18 Abs. 3 EStG",
     "text": "Der Freibetrag beträgt bis zu 45.000 €. Du brauchst dafür das 55. Lebensjahr oder dauernde Berufsunfähigkeit, einen Antrag, und er gilt nur einmal im Leben. Er wird um den Betrag gekürzt, um den der Gewinn 136.000 € übersteigt."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "Beispiele Freibetrag",
     "text": "Gewinn 40.000 €: Freibetrag 40.000 €, steuerpflichtig 0 €. Gewinn 100.000 €: Freibetrag 45.000 €. Gewinn 150.000 €: 45.000 – 14.000 = 31.000 €, steuerpflichtig 119.000 €. Ab 181.000 € gibt es keinen Freibetrag mehr."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "§ 34 Abs. 1, Abs. 2 Nr. 1 EStG",
     "text": "Veräußerungsgewinne sind außerordentliche Einkünfte, weil stille Reserven aus vielen Jahren auf einmal versteuert werden. Die Fünftelregelung mildert die Progression."
    },
    {
     "gruppe": "Selbständige Arbeit: Freiberufler (§ 18 EStG)",
     "ref": "§ 34 Abs. 3 EStG",
     "text": "Auf Antrag gilt ein ermäßigter Steuersatz: ab 55 Jahren oder bei dauernder Berufsunfähigkeit, einmal im Leben, bis 5 Mio. €. Er beträgt 56 % des durchschnittlichen Steuersatzes, mindestens 14 %."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 4 Abs. 3 EStG",
     "text": "Die EÜR ermittelt den Gewinn ohne Betriebsvermögensvergleich: Gewinn = Betriebseinnahmen minus Betriebsausgaben. Sie gilt, wenn keine Buchführungspflicht nach HGB (§ 140 AO) oder § 141 AO besteht und keine freiwillige Buchführung erfolgt. Erfasst wird in der Anlage EÜR."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 11 EStG",
     "text": "Es gilt das Zufluss- und Abflussprinzip: Einnahmen zählen im Jahr des Zuflusses, Ausgaben im Jahr des Abflusses. Ausnahme: Regelmäßig wiederkehrende Zahlungen, die vom 22.12. bis 10.01. fließen, gehören zum wirtschaftlich passenden Jahr (§ 11 Abs. 2 EStG)."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 4 Abs. 3 S. 3 i. V. m. § 7 EStG",
     "text": "Anschaffungskosten abnutzbarer Anlagegüter werden nicht sofort abgezogen, sondern als AfA über die Nutzungsdauer verteilt. Die AfA beginnt zeitanteilig ab Anschaffung. Ein Anlageverzeichnis ist zu führen."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 6 Abs. 2 EStG",
     "text": "Geringwertige Wirtschaftsgüter mit AK bis 800 € netto dürfen im Anschaffungsjahr voll als Betriebsausgabe abgezogen werden. Das ist ein Wahlrecht. Beispiel: Instrumente für 380 € netto sind ein GWG mit Sofortabzug."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 6 Abs. 2a EStG",
     "text": "Wirtschaftsgüter mit AK von 250 € bis 1.000 € netto dürfen in einen Sammelposten. Dieser wird über 5 Jahre mit je 1/5 gewinnmindernd aufgelöst. Sammelposten und GWG-Sofortabzug schließen sich für dasselbe Gut aus."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 6 Abs. 2 Satz 4 und 5 EStG",
     "text": "Wirtschaftsgüter mit AK oder HK bis 250 € netto sind im Anschaffungsjahr sofort Betriebsausgabe, ein Verzeichnis ist nicht nötig. GWG über 250 € bis 800 € müssen in ein laufend geführtes Verzeichnis, wenn sich die Angaben nicht aus der Buchführung ergeben. Das Verzeichnis ist also Pflicht, nur der Sofortabzug ist ein Wahlrecht."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 4 Abs. 3 S. 4 und 5 EStG",
     "text": "Grund und Boden ist nicht abnutzbar und hat keine AfA. Die AK (Kaufpreis plus Nebenkosten) wirken erst bei Verkauf oder Entnahme als BA. Ein Verzeichnis mit Anschaffungstag und AK ist zu führen."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 11 Abs. 1 EStG",
     "text": "Erhaltene Anzahlungen sind BE im Zuflussjahr, auch wenn die Leistung noch aussteht. Geleistete Anzahlungen auf Anlagevermögen werden erst mit der Anschaffung als AK berücksichtigt."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 4 Abs. 3 EStG (Umsatzsteuer)",
     "text": "Bei der EÜR läuft die Umsatzsteuer durch den Gewinn: Vereinnahmte USt ist BE, gezahlte Vorsteuer und USt-Zahlungen an das Finanzamt sind BA, Erstattungen sind BE, jeweils im Zu- oder Abflussjahr (H 9b EStH). Durchlaufende Posten nach § 4 Abs. 3 Satz 2 EStG sind nur fremde Gelder, z. B. verauslagte Gebühren für Mandanten, nicht die Umsatzsteuer. Auf Dauer gleicht sich die USt im Gewinn aus."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 4 Abs. 1 S. 8 EStG; § 4 Abs. 3 EStG",
     "text": "Entnahmen (Geld oder Sachen für private Zwecke) und Einlagen (aus dem Privatvermögen in den Betrieb) sind gewinnneutral. Sie stehen nicht in den BE oder BA, sondern gesondert in der Anlage EÜR. Einlagen von abnutzbarem Anlagevermögen gehen mit dem Teilwert ein, höchstens mit AK bzw. HK (§ 6 Abs. 1 Nr. 5 EStG)."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 4 Abs. 3 EStG (Umlaufvermögen)",
     "text": "Waren, Roh-, Hilfs- und Betriebsstoffe werden nicht bilanziert. Einkäufe sind BA im Abflussjahr, Verkäufe BE im Zuflussjahr. Teilwertabschreibungen gibt es bei der EÜR nicht."
    },
    {
     "gruppe": "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen",
     "ref": "§ 4 Abs. 3 EStG (Verluste und Forderungsausfall)",
     "text": "Verluste von Anlagegütern (z. B. durch Brand) wirken nicht als BA, weil der Restbuchwert nie abgesetzt wurde. Versicherungsleistungen sind BE im Zuflussjahr. Uneinbringliche Forderungen aus BE mindern den Gewinn nicht, weil sie nie erfasst wurden."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 11 EStG; § 4 Abs. 3 EStG (Tz. 1)",
     "text": "Darlehen und Tilgung sind keine Betriebseinnahme und keine Betriebsausgabe, sie sind nur Geldbewegungen. Im Fall Schnittki: Auszahlung 39.500 € aus den BE herausnehmen, Tilgung 4.000 € aus den BA herausnehmen. Zinsen (1.900 €) bleiben BA, und das marktübliche Damnum von 500 € (1,25 %) ist sofort BA (§ 11 Abs. 2 S. 4 EStG)."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 4 Abs. 3 S. 4 und 5 EStG (Tz. 2)",
     "text": "Grund und Boden ist nicht abnutzbar, es gibt keine AfA. Die AK sind erst bei Verkauf oder Entnahme als BA absetzbar, auch wenn sofort gezahlt wurde. Im Fall: 12.000 € Kaufpreis + 1.200 € Nebenkosten = 13.200 € AK, und ein Verzeichnis ist zu führen."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 6 Abs. 2 EStG i. V. m. § 4 Abs. 3 EStG (Tz. 3)",
     "text": "Eine Tasche mit Instrumenten für 380 € netto ist ein GWG, weil die AK über 250 € und unter 800 € liegen. Der Sofortabzug im Anschaffungsjahr ist zulässig. Beim Verlust sind die AK schon als BA abgezogen, deshalb gibt es keinen weiteren Abzug."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 11 Abs. 1 EStG (Tz. 4)",
     "text": "Bei der EÜR zählt der Zufluss, nicht der Zeitraum, für den gezahlt wird. Ein Scheck fließt mit der Übergabe zu, wenn er gedeckt ist. Das Quartalshonorar von 6.960 € kam am 28.01.2026, also ist es BE 2026, weil die 10-Tage-Regel nur bis 10.01. gilt."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 4 Abs. 3 EStG (Tz. 5)",
     "text": "Ein Tausch sind zwei Vorgänge. Die erhaltenen Kartoffeln (214 € inkl. 7 % USt) sind BE, ihr Verbrauch als Futter ist BA. Der Gewinn bleibt gleich, weil sich BE und BA mit je 214 € ausgleichen."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 6 Abs. 1 Nr. 4 S. 3 EStG; § 3 Abs. 9a UStG (Tz. 6)",
     "text": "Bei einem ordnungsgemäßen Fahrtenbuch wird die private Nutzung mit den anteiligen tatsächlichen Kosten angesetzt. Privatanteil 7.000 von 30.000 km = 23,33 %, Entnahme 18.000 € × 7/30 = 4.200 €. Die USt auf die Entnahme beträgt 709,33 € (16.000 € × 7/30 × 19 %, nur Kosten mit Vorsteuer)."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 4 Abs. 1 S. 8 EStG (Tz. 7)",
     "text": "Geld vom Sparkonto auf das Betriebskonto ist eine Einlage. Einlagen sind keine Betriebseinnahme und dürfen den Gewinn nicht erhöhen. Im Fall Schnittki sind also 3.400 € aus den BE herauszunehmen."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 11 Abs. 2 S. 2 i. V. m. Abs. 1 S. 2 EStG (Tz. 8)",
     "text": "Regelmäßig wiederkehrende Ausgaben, die innerhalb von 10 Tagen nach Jahresende abfließen und wirtschaftlich zum alten Jahr gehören, sind BA des alten Jahres. Die Zinsen von 300 € am 05.01.2026 sind nachschüssig für 2025 und daher BA 2025."
    },
    {
     "gruppe": "Übung EÜR: Tierarzt Schnittki",
     "ref": "§ 11 Abs. 2 EStG (Tz. 9)",
     "text": "Bei Umlaufvermögen (z. B. Serum) gibt es bei der EÜR keine Abschreibung. Der Aufwand war bei Bezahlung schon BA (Annahme: bereits bezahlt). Die Vernichtung des abgelaufenen Serums (920 €) ändert den Gewinn deshalb nicht."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "§ 4 Abs. 3, § 11 EStG",
     "text": "Bei der EÜR zählt nur der Geldfluss: Einnahmen zählen beim Zufluss, Ausgaben beim Abfluss. Forderungen und Verbindlichkeiten gibt es nicht. Die USt zählt als BE, wenn sie eingenommen wird, und als BA, wenn sie gezahlt wird."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 1 Scheck, § 11 Abs. 1 EStG",
     "text": "Ein Scheck gilt schon mit dem Erhalt als Geld. Erhält Flach ihn am 30.12.2025, zählt er 2025, auch wenn die Gutschrift erst am 11.01.2026 kommt. Keine Korrektur."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 2 Grundstück, § 4 Abs. 3 S. 4 EStG",
     "text": "Grund und Boden ist nicht abnutzbar. Die Anschaffungskosten (22.000 €) werden erst beim Verkauf als BA abgezogen, nicht beim Kauf. Der Verkauf für 26.000 € ist BE und umsatzsteuerfrei. Korrektur: BA + 22.000 €."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 3 Barverkauf, § 11 Abs. 1 EStG",
     "text": "Barverkauf von Waren für 2.380 € brutto: Davon sind 380 € USt (2.380 : 1,19 × 0,19). Bei der EÜR gehört die vereinnahmte USt zu den BE. Keine Korrektur."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 4 Miete, § 11 Abs. 2 EStG",
     "text": "Die Januarmiete (1.000 € netto, fällig 02.01.2026) wurde am 30.12.2025 überwiesen. Wegen der 10-Tage-Regel gehört sie zu 2026, die Vorsteuer bleibt 2025. Korrektur: BA − 1.000 €."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 5 Geldentnahme, § 4 Abs. 1 S. 2 EStG",
     "text": "Wer 2.000 € vom Firmenkonto abhebt und verschenkt, macht eine Geldentnahme. Geldentnahmen ändern den Gewinn bei der EÜR nicht. Keine Korrektur."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 6 Forderungsausfall, § 11 EStG",
     "text": "Ein Forderungsausfall von 1.785 € brutto ist keine BA. Was nie als Einnahme zugeflossen ist, kann nicht als Verlust abgezogen werden. Korrektur: BA − 1.785 €."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 7 alte Forderung, § 11 Abs. 1 EStG",
     "text": "Geht Geld aus einer früher als uneinbringlich eingestuften Forderung ein, ist es BE im Zuflussjahr. Hier sind es 400 € brutto (darin 63,87 € USt). Korrektur: BE + 400 €."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 8 USt-Zahllast, § 11 Abs. 2 EStG, § 18 UStG",
     "text": "Die Dezember-Zahllast von 3.200 € wurde am 07.01.2026 gezahlt, ist aber fällig am 10.01. und gehört damit noch zu 2025. Die Zahlung ist richtig als BA 2025 erfasst. Bei Dauerfristverlängerung gilt das nicht."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 9 Maschine, § 7 EStG",
     "text": "Abnutzbares Anlagevermögen wird über AfA abgeschrieben. AK = 6.000 € − 3 % Skonto (180 €) = 5.820 €. Degressiv 2025 für 5 Monate: 5.820 € × 30 % × 5/12 = 727,50 € (linear 485 €). Die Vorsteuer von 1.105,80 € ist BA bei Zahlung; Korrektur: BA + 1.833,30 €."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 10 Bewirtung, § 4 Abs. 5 S. 1 Nr. 2 EStG",
     "text": "Geschäftliche Bewirtung ist nur zu 70 % abziehbar. Aus 107,10 € brutto werden 90 € netto; davon sind 63 € BA, die Vorsteuer von 17,10 € voll abziehbar. Korrektur: BA + 80,10 €."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 11 Geschenk, § 4 Abs. 5 S. 1 Nr. 1 EStG",
     "text": "Geschenke an Nicht-Arbeitnehmer sind nur bis 50 € netto je Empfänger und Jahr abziehbar. Der Champagner kostet 70 € netto, also ist nichts abziehbar (Freigrenze). Keine Korrektur."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 12 Drucker, § 6 Abs. 2a EStG",
     "text": "Der Drucker kostet 900 € netto und ist kein GWG. Im Sammelposten werden 900 € : 5 = 180 € BA 2025, unabhängig vom Monat; linear wären es nur 18,75 €. Korrektur: BA + 180 €."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Tz. 13 Darlehen, § 4 Abs. 4 EStG",
     "text": "Die Tilgung von 5.000 € ist keine BA, weil auch die Aufnahme keine BE war. Die Zinsen von 8.000 € sind betrieblich veranlasst und 2025 gezahlt, also BA. Korrektur: BA − 5.000 €."
    },
    {
     "gruppe": "Übung EÜR: Gewerbetreibender Flach",
     "ref": "Ergebnis Übung Flach",
     "text": "Vorläufig stehen BE 125.000 € und BA 97.870 € im Raum. Nach allen Korrekturen sind es BE 125.400 € und BA 114.178,40 €. Der niedrigste zulässige Gewinn 2025 beträgt 11.221,60 €; mit linearer AfA wären es 11.625,35 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "§ 4 Abs. 3 EStG, § 11 EStG",
     "text": "Bei der EÜR zählt nur der Geldfluss, Forderungen gibt es nicht. Im Nachschreibetest sind alle Umsätze mit 19 % USt steuerpflichtig. Die Befreiung nach § 4 Nr. 14 UStG wird deshalb nicht angewendet."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 1 Urlaub, § 12 Nr. 1 EStG",
     "text": "Der Seychellenurlaub (9.800 €) ist privat und keine BA. Die Zahlung mit der Betriebskarte ist eine Geldentnahme ohne Gewinnwirkung. Die falsche BA wird gestrichen: Gewinn + 9.800 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 2 Laptop, § 6 Abs. 1 Nr. 4 EStG",
     "text": "Der Laptop (Restbuchwert 100 €) wird der Tochter geschenkt; das ist eine Sachentnahme. Angesetzt wird der Teilwert: 130,90 € brutto sind 110 € netto, dazu 20,90 € USt als BE. Der Restbuchwert von 100 € ist BA; Gewinn + 30,90 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 3 Kfz-Nutzung, § 6 Abs. 1 Nr. 4 S. 2 EStG",
     "text": "Bei mehr als 50 % betrieblicher Nutzung ohne Fahrtenbuch sind monatlich 1 % des Listenpreises anzusetzen. Listenpreis 22.900 € × 1,19 = 27.251 €, abgerundet 27.200 €; 1 % davon sind 272 € plus 41,34 € USt. Die nachträglich eingebaute Einparkhilfe zählt nicht; Gewinn + 313,34 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 4 Bodylotion, § 6 Abs. 1 Nr. 4 EStG",
     "text": "Eine Warenentnahme wird mit dem Einkaufspreis angesetzt, nicht mit dem Verkaufspreis. Teilwert 12,50 € netto plus 2,38 € USt als BE; der Einkauf war schon BA. Gewinn + 14,88 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 5 Einbruch, § 7 Abs. 1 S. 7 EStG",
     "text": "Gestohlen wurden ein Laptop (Restbuchwert 300 €), Waren (500 €) und Bargeld (400 €). Richtig als BA sind 300 € + 400 € = 700 €; erfasst waren 1.200 €. Waren waren schon beim Einkauf BA. Korrektur: Gewinn + 500 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 6 Versicherung, § 11 Abs. 1 EStG",
     "text": "Die Versicherung zahlt 2.000 € für einen betrieblichen Schaden. Das ist BE im Zuflussjahr 2025, ohne USt, weil Schadensersatz kein Entgelt ist. Bisher nicht erfasst: Gewinn + 2.000 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 7 Mazda, § 4 Abs. 3 S. 3 EStG",
     "text": "Der Mazda wird für 2.000 € bar verkauft. Der Erlös ist BE, der Restbuchwert von 1.800 € ist BA. Der Veräußerungsgewinn beträgt 200 €; wäre 2.000 € netto gemeint, stiege die BE auf 2.380 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 8 Grundstück, § 6c EStG",
     "text": "Das 2015 für 88.000 € gekaufte Grundstück wird 2025 für 200.000 € verkauft; der Gewinn betrüge 112.000 €. Mit § 6c EStG (mindestens 6 Jahre im Betrieb) wird dieser Gewinn über eine Rücklage neutralisiert, die als BA wirkt. Der Gewinn bleibt damit bei 0 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Tz. 9 Factoring, § 11 Abs. 1 EStG",
     "text": "Eine Forderung über 3.570 € wird für 3.000 € an eine Factoringgesellschaft verkauft. Nur die 3.000 € sind BE; der Abschlag von 570 € ist keine BA. Korrektur: Gewinn + 3.570 €."
    },
    {
     "gruppe": "Übung EÜR: Nachschreibetest Upton",
     "ref": "Ergebnis Nachschreibetest Upton",
     "text": "Vorläufig stehen BE 10.000 € und BA 38.444,11 € im Raum (Verlust 28.444,11 €). Nach allen Korrekturen sind es BE 217.459,12 € und BA 229.474,11 €. Ergebnis: Verlust von 12.014,99 €; ohne § 6c EStG wäre der Gewinn 99.985,01 €."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 11 Abs. 1 EStG",
     "text": "Bei der EÜR zählt der Zufluss. Ein Barverkauf mit USt ist brutto BE, also 1.190 € bei 1.190 € Barzahlung. Beim Zielverkauf ist noch keine BE, erst wenn der Kunde zahlt."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 11 Abs. 2 EStG",
     "text": "Bei der BA zählt der Abfluss. Ein Wareneinkauf bar mit Vorsteuer ist sofort BA, brutto. Beim Einkauf auf Ziel ist die BA erst bei Bezahlung da."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 4 Abs. 3 EStG (Darlehen)",
     "text": "Darlehen aufnehmen, gewähren und tilgen sind Geldbewegungen, die keine BE oder BA sind. Das Geld kommt bei der Gewährung zurück, die Tilgung ist nur Rückzahlung von Schulden. Nur Zinsen sind BA."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 11 Abs. 2 S. 4 EStG",
     "text": "Ein marktübliches Damnum ist beim Darlehensnehmer BA, sobald es einbehalten wird. Beim Darlehensgeber ist es BE bei Einbehalt. Beispiel: 500 € Damnum sind für den Nehmer 500 € BA."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 4 Abs. 4 und § 11 Abs. 2 EStG",
     "text": "Laufende Aufwendungen wie Miete, Heizung, Löhne und Versicherungen sind BA, wenn sie bezahlt werden. Gezahlte Zinsen für betriebliche Schulden sind ebenfalls BA bei Zahlung."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 6 Abs. 1 Nr. 4 und § 12 Nr. 3 EStG",
     "text": "Eine Warenentnahme für private Zwecke ist BE mit dem Teilwert plus USt. Es fließt zwar kein Geld, trotzdem ist es eine Einnahme."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 4 Abs. 1 S. 2 und S. 8 EStG",
     "text": "Geldentnahmen und Geldeinlagen sind gewinnneutral. Sie zählen weder zu den BE noch zu den BA."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 6 Abs. 2 EStG",
     "text": "Ein GWG bis 800 € netto darf sofort als BA abgezogen werden. Beispiel: Ein PC für 400 € netto ist ein GWG mit Sofortabzug. Büromöbel für 4.000 € netto sind kein GWG."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 4 Abs. 3 S. 3 i. V. m. § 7 EStG",
     "text": "Bei abnutzbaren Anlagegütern ist der Kaufpreis keine BA, abgesetzt wird nur die AfA. Beispiel: Büromöbel für 4.000 € netto werden über die Nutzungsdauer von 13 Jahren abgeschrieben. Die gezahlte Vorsteuer ist BA."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 4 Abs. 3 S. 4 EStG; R 4.5 Abs. 3 EStR",
     "text": "Beim Verkauf ist der Erlös BE. Bei nicht abnutzbaren Gütern wie Grund und Boden sind die Anschaffungskosten BA, bei abnutzbaren der Restbuchwert."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 7g Abs. 1 EStG",
     "text": "Ein Investitionsabzugsbetrag mindert den Gewinn wie eine BA, es fließt aber kein Geld. Er darf höchstens 50 % der geplanten Anschaffungskosten betragen."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "H 9b EStH",
     "text": "Bei der EÜR ist die USt Teil des Gewinns (Bruttomethode). Vereinnahmte USt ist BE, gezahlte Vorsteuer und die USt-Zahllast sind BA bei Zahlung. Ein erstatteter Vorsteuerüberhang ist BE bei Zufluss."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 4 Abs. 5b EStG",
     "text": "Gewerbesteuer ist nicht abziehbar. Sie mindert den Gewinn also nicht, auch wenn sie gezahlt wird."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 12 Nr. 4 EStG",
     "text": "Geldstrafen sind nicht abziehbar. Sie mindern den Gewinn nicht."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 4 Abs. 3 EStG; H 4.5 Abs. 2 EStH",
     "text": "Forderungsausfälle mindern den Gewinn nicht, weil die Forderung nie BE war. Fällt ein betrieblich gewährtes Darlehen aus, ist der Ausfall BA."
    },
    {
     "gruppe": "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)",
     "ref": "§ 4 Abs. 3 EStG",
     "text": "Verlust von Waren durch Diebstahl, Schwund oder Brand ist keine BA, weil die Ware beim Einkauf schon BA war. Diebstahl von Geld ist dagegen BA, weil das Geld vorher schon BE war."
    }
   ],
   "registerId": "tmo7i73oqoibj79hwtql",
   "registerStand": 1794599390428,
   "themenInfo": {
    "Grundbegriffe: Einkünfte und das Rechenschema": {
     "ueberblick": "Bevor du rechnest, prüfst du drei Stufen. Erstens: Fällt die Einnahme unter eine der sieben Einkunftsarten des § 2 Abs. 1 EStG? Wenn nicht, ist sie nicht steuerbar (Lotto, Erbschaft, Schenkung, privater Verkauf von Gebrauchtem). Zweitens: Ist sie steuerbar, kann § 3 EStG sie befreien, dann ist sie steuerfrei. Drittens: Greift keine Befreiung, ist sie steuerpflichtig.",
     "achten": [
      "1. Frage: Welche Einkunftsart? Keine ⇒ „nicht steuerbar“ und fertig.",
      "2. Frage: Gibt es eine Befreiung in § 3 EStG? Ja ⇒ „steuerfrei“ und die Nummer angeben (z. B. § 3 Nr. 2, Nr. 51).",
      "3. Sonst „steuerpflichtig“. Bei Gewinneinkünften zusätzlich „Betriebseinnahme“, bei Überschusseinkünften „Einnahme (§ 8)“ ankreuzen.",
      "Steuerpflichtig heißt nur „dem Grunde nach“: ob wirklich Steuer anfällt, entscheidet erst der Grundfreibetrag.",
      "Schema auswendig: Einkünfte (7 Arten) → Summe → − AEB, − § 24b, − § 13 Abs. 3 = GdE → − § 10d, − SA, − agB = Einkommen → − Kinderfreibeträge, − Härteausgleich = zvE → Tarif → − Ermäßigungen = festzusetzende ESt → − Lohnsteuer/VZ."
     ],
     "fallen": [
      "Nicht steuerbar und steuerfrei verwechseln: Bei Lotto und Erbschaft gehört KEINE § 3-Nummer in die Tabelle (in deiner Lösung stand bei b) und g) eine „3“).",
      "Arbeitslosengeld ist steuerfrei, wirkt aber über den Progressionsvorbehalt auf den Steuersatz.",
      "Trinkgeld nur steuerfrei, wenn es freiwillig von Dritten kommt; ein Anspruch darauf (z. B. Bedienungszuschlag) ist Arbeitslohn.",
      "Schreibweisen: Bundesrat, Einkommensteuer-Durchführungsverordnung, EStH, Verwaltungsvorschrift, Härteausgleich, zu versteuerndes Einkommen.",
      "Personengesellschaft: nicht „die Gesellschaften“, sondern die einzelnen Gesellschafter werden besteuert."
     ],
     "pruefung": "hoch",
     "pruefungText": "Zuordnungs-Tabellen (nicht steuerbar / steuerfrei / steuerpflichtig mit § 3-Nummer) sind ein Klassiker in Zwischenprüfung und Klassenarbeiten. Punkte gibt es meist für das Kreuz und die Rechtsgrundlage.",
     "quelle": "Lernregister"
    },
    "Betriebsausgaben, Werbungskosten und private Kosten": {
     "ueberblick": "Aufwand bei Gewinneinkünften heißt Betriebsausgabe, bei Überschusseinkünften Werbungskosten. Was zur privaten Lebensführung gehört, ist gar nicht abziehbar, auch wenn es dem Beruf nützt. Entscheidend ist der Veranlassungszusammenhang: betrieblich, beruflich oder privat.",
     "achten": [
      "Erst die Einkunftsart bestimmen: Gewinneinkunft (§§ 13, 15, 18) ⇒ BA; Überschusseinkunft (§§ 19–22) ⇒ WK.",
      "Dann fragen: Ist es auch privat nutzbar? Wenn ja und nicht trennbar ⇒ KPL (§ 12 Nr. 1).",
      "In der Begründung immer den Paragraphen nennen: § 4 Abs. 4, § 9 oder § 12 Nr. 1 EStG."
     ],
     "fallen": [
      "Das Wort „allgemein“: Ein allgemeines Nachschlagewerk ist privat (KPL), nur Fachliteratur ist WK. Hier lag dein Fehler beim Biologielehrer.",
      "Kunst im anerkannten Arbeitszimmer bleibt privat.",
      "Steuerberatung für den Mantelbogen ist privat; nur der Teil für Anlagen zu Einkunftsarten ist BA/WK.",
      "Kontoführungsgebühren: grundsätzlich privat, die Finanzverwaltung erkennt aber ohne Nachweis 16 € im Jahr als WK an. Frag, was eure Lehrkraft erwartet."
     ],
     "pruefung": "hoch",
     "pruefungText": "BA/WK/KPL-Zuordnungen kommen in fast jeder Grundlagen-Klausur vor, oft als „nur eine Möglichkeit“-Tabelle.",
     "quelle": "Lernregister"
    },
    "Gewerbebetrieb": {
     "ueberblick": "Ein Gewerbebetrieb liegt vor, wenn vier positive Merkmale erfüllt sind und keine Ausnahme greift. Wer Einkünfte aus Gewerbebetrieb hat, hängt von der Rechtsform ab: Einzelunternehmer direkt, bei OHG und KG die Gesellschafter als Mitunternehmer. Die Personengesellschaft selbst zahlt Gewerbesteuer, aber keine Einkommensteuer.",
     "achten": [
      "Gewerbe prüfen: vier positive Merkmale nacheinander abhaken, dann die drei Ausschlüsse (L+F, freier Beruf, Vermögensverwaltung).",
      "Bei Rechtsformfragen immer drei Punkte nennen: Haftung, Geschäftsführung/Vertretung, Steuern.",
      "Steuern bei OHG/KG: Gesellschaft ⇒ Gewerbesteuer; Gesellschafter ⇒ Einkommensteuer auf den Anteil (§ 15 Abs. 1 S. 1 Nr. 2 EStG).",
      "1. Liegt ein Gewerbebetrieb vor? Die vier Merkmale des § 15 Abs. 2 S. 1 EStG abhaken, dann die drei Ausschlüsse (Land- und Forstwirtschaft, freier Beruf, andere selbständige Arbeit) und die private Vermögensverwaltung prüfen.",
      "4. Gewinn ermitteln: § 5 i. V. m. § 4 Abs. 1 bei Buchführungspflicht, sonst § 4 Abs. 3. Entnahmen und Einlagen mit dem Teilwert ansetzen (§ 6 Abs. 1 Nr. 4 und 5)."
     ],
     "fallen": [
      "Vermögensverwaltung steht nicht im Gesetzestext, sie ist Rechtsprechung. Schreib als Fundstelle § 15 Abs. 2 EStG.",
      "„EStH § 15 Rz. 2 ff.“ ist keine korrekte Zitierweise; richtig ist R 15.x EStR bzw. H 15.x EStH.",
      "Personengesellschaften zahlen keine Einkommensteuer.",
      "Stiller: typisch = Kapitalvermögen (§ 20), atypisch = Gewerbebetrieb (§ 15). „Inhaber versteuert entsprechend seiner Tätigkeit“ ist zu ungenau.",
      "Eine freiberufliche GbR mit gewerblichem Nebengeschäft kann insgesamt gewerblich werden (Abfärbung)."
     ],
     "pruefung": "hoch",
     "pruefungText": "Rechtsformvergleich (Haftung, Geschäftsführung, Steuern) kommt in WiSo und in der Mandantenberatung, die Merkmale des § 15 Abs. 2 bei Abgrenzungsfällen im Steuerteil.",
     "quelle": "Lernregister"
    },
    "Rechtsformen und Gewinnverteilung": {
     "ueberblick": "Der Gewinn einer OHG oder KG wird den Gesellschaftern zugerechnet und dort versteuert, egal ob er ausgezahlt wird. Verteilt wird nach dem Gesellschaftsvertrag, meist in drei Stufen: Vorab für die Tätigkeit, Zinsen auf das Kapital, Rest nach einem Schlüssel. Ohne Vertrag gilt seit 2024 das Beteiligungsverhältnis.",
     "achten": [
      "1. Steuerlichen Gewinn bestimmen (Gesellschaftsgewinn + Sondervergütungen).",
      "2. Vorab-Tätigkeitsvergütungen abziehen.",
      "3. Zinsen je Kapitalanteil (Kapital × Satz) abziehen.",
      "4. Rest nach Schlüssel: Teile addieren (8 : 2 : 1 = 11), Rest ÷ Teile × Anteil.",
      "5. Je Gesellschafter addieren. Probe: Summe = Gesamtgewinn. Rundungs-Cent beim letzten Gesellschafter ausgleichen."
     ],
     "fallen": [
      "Verhältniszahlen addieren: 4 : 1 sind 5 Teile, nicht 4.",
      "Reihenfolge Vorab ⇒ Zinsen ⇒ Rest; bei „aus dem verbleibenden Restgewinn“ genau lesen.",
      "Ohne Vertrag nicht mehr 4 %, sondern § 120 HGB i. V. m. § 709 Abs. 3 BGB.",
      "Immer die Probe machen; in der Lösungsdatei zu Aufgabe 5 fehlten so 40.000 €.",
      "Ein Gesellschafter-Geschäftsführer der OHG hat keine Einkünfte aus § 19."
     ],
     "pruefung": "hoch",
     "pruefungText": "Kam in Niedersachsen mehrfach vor: Sommer 2025 Steuerwesen (OHG, Kapitalverzinsung und Köpfe), Winter 2025 Rechnungswesen (Korrektur von Gesellschafterzahlungen und Verteilung), Winter 2024/25 (abweichendes Wj).",
     "quelle": "Lernregister"
    },
    "Betrieb verkaufen oder aufgeben": {
     "ueberblick": "Wird der ganze Betrieb verkauft, gehört der Gewinn daraus zu den Einkünften aus Gewerbebetrieb. Er berechnet sich als Preis minus Kosten minus Buchwert des Kapitals. Wer 55 Jahre alt oder dauernd berufsunfähig ist, bekommt einmal im Leben einen Freibetrag.",
     "achten": [
      "Kapital = übertragene Aktiva − übernommene Passiva (Buchwerte).",
      "Gewinn berechnen, dann Alter prüfen, dann Freibetrag: 45.000 − (Gewinn − 136.000), mindestens 0.",
      "Laufenden Gewinn und Entnahmegewinne getrennt dazurechnen."
     ],
     "fallen": [
      "Nicht übernommene Verbindlichkeiten bleiben beim Verkäufer und mindern das übertragene Kapital nicht.",
      "Die 136.000-€-Grenze bezieht sich auf den Veräußerungsgewinn, nicht auf den Preis.",
      "Zurückbehaltener Pkw = Entnahme zum Teilwert (gemeiner Wert) minus Buchwert.",
      "Alter prüfen: mit 45 kein Freibetrag."
     ],
     "pruefung": "mittel",
     "pruefungText": "In den angesehenen Niedersachsen-Aufgabenübersichten nicht aufgefallen; gehört aber zu den Grundlagen der Gewinneinkünfte und steht in den Musterklausuren Einkommensteuer.",
     "quelle": "Lernregister"
    },
    "Land- und Forstwirtschaft": {
     "ueberblick": "Land- und Forstwirte haben ein gesetzlich festgelegtes Wirtschaftsjahr (1.7. bis 30.6.). Der Gewinn wird zeitanteilig auf die beiden Kalenderjahre verteilt. Bei Tierhaltung entscheidet die Fläche, wie viele Vieheinheiten (VE) noch Landwirtschaft sind; wird die Grenze nachhaltig überschritten, wird ein ganzer Tierzweig zum Gewerbebetrieb.",
     "achten": [
      "Wj bestimmen (Regel 1.7.–30.6., sonst § 8c EStDV), dann die Monate je Kalenderjahr zählen.",
      "Gewinn × Monate/12 je Wj, dann je Kalenderjahr addieren. Erst ungerundet addieren, dann runden.",
      "Rumpf-Wj bei Eröffnung: Gewinn × Monate im Jahr / Monate des Rumpf-Wj.",
      "VE-Prüfung: 1. Fläche in VE-Grenze umrechnen (gestaffelt), 2. Tiere in VE umrechnen, 3. vergleichen, 4. bei Überschreitung ganzen Zweig herausnehmen.",
      "§ 13 Abs. 3: erst die Summe der Einkünfte bilden, dann prüfen, ob 30.700 € überschritten sind."
     ],
     "fallen": [
      "Das „Einvernehmen mit dem Finanzamt“ gilt nur für Gewerbetreibende (§ 4a Abs. 1 S. 2 Nr. 2), nicht für L+F.",
      "Ein Wj 1.4.–31.3. gibt es bei L+F nicht.",
      "Rechenfehler: 18.000 + 47.250 = 65.250 €, nicht 62.250 €.",
      "Freibetrag § 13 Abs. 3: bei 30.720 € Summe der Einkünfte schon weg (Grenze 30.700 €).",
      "Bei Verkauf endet das Wj mit dem Verkauf (Rumpf-Wj); euer Blatt rechnet teils vereinfachend mit vollem Wj. Frag die Lehrkraft."
     ],
     "pruefung": "mittel",
     "pruefungText": "Zeitanteilige Gewinnaufteilung beim Wj der L+F und die VE-Prüfung sind beliebte Rechenaufgaben in Klassenarbeiten; in Kammerprüfungen eher selten und dann als Teil eines größeren ESt-Falls.",
     "quelle": "Lernregister"
    },
    "Geschenke": {
     "ueberblick": "Geschenke an Kunden und Geschäftsfreunde sind nur abziehbar, wenn sie je Empfänger und Jahr zusammen höchstens 50 € netto kosten. Es ist eine Freigrenze: schon 1 Cent darüber und alles ist nicht abziehbar, dann gibt es auch keine Vorsteuer. Geschenke müssen auf eigenen Konten mit Empfänger festgehalten werden.",
     "achten": [
      "1. Geschenk? Unentgeltlich, an Nichtarbeitnehmer, keine Gegenleistung, kein Streuartikel.",
      "2. Nur betrieblich nutzbar (Fachbuch für Arzt)? ⇒ voll abziehbar.",
      "3. Netto aller Geschenke an diesen Empfänger im Jahr zusammenrechnen, auch Geld; ohne Verpackung/Versand.",
      "4. ≤ 50 € netto ⇒ Geschenke abzugsfähig + Vorsteuer. > 50 € ⇒ Geschenke nicht abzugsfähig mit Bruttobetrag.",
      "5. Paragraphen dazuschreiben: § 4 Abs. 5 S. 1 Nr. 1 EStG und § 15 Abs. 1a UStG."
     ],
     "fallen": [
      "Freigrenze, kein Freibetrag: bei 50,01 € ist alles weg.",
      "Netto prüfen: 59,50 € brutto bei 19 % sind genau 50 € netto ⇒ abziehbar.",
      "Zusammenrechnen: 28 € Geschenk + 150 € Geld = 178 € ⇒ auch das erste Geschenk wird nicht abziehbar, Vorsteuer korrigieren.",
      "Geldgeschenke haben keine Umsatzsteuer, zählen aber für die 50 €.",
      "Alte Lehrbücher nennen 35 €; seit 2024 gilt 50 €."
     ],
     "pruefung": "hoch",
     "pruefungText": "Zwischenprüfung 2024 Niedersachsen: Vorsteuerabzug bei Geschenken (Lebensmittel 7 % und Wein 19 %); Sommer 2025: USt-Fälle mit Geschenken. Rechtsgrundlage wird fast immer verlangt.",
     "quelle": "Lernregister"
    },
    "Bewirtung": {
     "ueberblick": "Bewirtungen aus geschäftlichem Anlass sind nur zu 70 % als Betriebsausgabe abziehbar, die Vorsteuer aber zu 100 %. Unangemessen hohe Kosten sind gar nicht abziehbar, auch nicht die Vorsteuer darauf. Der Beleg braucht Ort, Tag, Teilnehmer, Anlass und Höhe.",
     "achten": [
      "1. Netto und USt herausrechnen.",
      "2. Angemessen und unangemessen (netto) trennen.",
      "3. Angemessen: 70 % Bewirtungskosten, 30 % nicht abziehbare Bewirtungskosten.",
      "4. Vorsteuer 100 % auf den angemessenen Teil; unangemessen netto + seine USt ⇒ nicht abziehbare Betriebsausgaben.",
      "5. Probe: Soll = Brutto. Gewinnauswirkung nur in Höhe des abziehbaren Teils."
     ],
     "fallen": [
      "Vorsteuer nicht auf 70 % kürzen.",
      "Unangemessenen Teil nicht noch einmal 70/30 aufteilen.",
      "Speisen 7 % (seit 2026), Getränke 19 %: Satz auf der Rechnung nehmen.",
      "Betriebsfeier mit eigenen Mitarbeitern ist keine Geschäftsfreunde-Bewirtung.",
      "Private Kreditkarte ⇒ „an Privateinlage“."
     ],
     "pruefung": "hoch",
     "pruefungText": "Niedersachsen: Zwischenprüfung 2024 (USt aus Bewirtung mit verschiedenen Sätzen), Winter 2025 Rechnungswesen (Bewirtung mit privater Kreditkarte, Gewinnauswirkung), Winter 2025 Steuerwesen (GmbH: Bewirtung hinzurechnen).",
     "quelle": "Lernregister"
    },
    "Reisekosten": {
     "ueberblick": "Fahrt-, Übernachtungs- und Nebenkosten einer Geschäftsreise sind in tatsächlicher Höhe Betriebsausgaben. Verpflegung darf nur mit den Pauschalen abgezogen werden. Vorsteuer gibt es nur aus Belegen, nie aus einer Pauschale.",
     "achten": [
      "1. Abwesenheitsdauer und Kalendertage bestimmen ⇒ Pauschale.",
      "2. Jeden Beleg netto/USt aufteilen (Steuersatz prüfen).",
      "3. Fahrt: betrieblicher Pkw tatsächliche Kosten, Privat-Pkw 0,30 €/km.",
      "4. Essen mit Rechnung: VSt aus der Rechnung, Aufwand nur in Höhe der Pauschale, Rest Privatentnahme.",
      "5. Buchen auf Reisekosten Unternehmer (Fahrt, Übernachtung, Verpflegung)."
     ],
     "fallen": [
      "Kilometerangaben beim betrieblichen Pkw sind Ablenkung.",
      "Genau 8 Std. ergibt 0 €; 07:00–16:00 sind 9 Std. ⇒ 14 €.",
      "Zwei Übernachtungen = drei Tage: 14 + 28 + 14 = 56 €.",
      "Hotel 7 %, Frühstück 19 %; Bahn/Taxi 7 %; Tanken/Parken 19 %.",
      "Keine Vorsteuer aus der Verpflegungspauschale."
     ],
     "pruefung": "hoch",
     "pruefungText": "Winter 2025 Rechnungswesen Niedersachsen: Geschäftsreise zur Messe mit Pkw, Übernachtung, Verpflegung, Nebenkosten – Berechnung, Buchung, Gewinnauswirkung. Entspricht den Aufgaben 10 und 11 deines NABA-Blatts.",
     "quelle": "Lernregister"
    },
    "Selbständige Arbeit: Freiberufler (§ 18 EStG)": {
     "ueberblick": "Freiberufler (Ärzte, Steuerberater, Architekten, Journalisten) haben Einkünfte aus selbständiger Arbeit nach § 18 EStG. Du lernst die EÜR, Pauschalen für Schreiber und Tagesmütter und den Verkauf einer Praxis mit Freibetrag und § 34 EStG.",
     "achten": [
      "1. Prüfen: Katalogberuf oder ähnlicher Beruf nach § 18 Abs. 1 Nr. 1 EStG?",
      "2. Gewinn per EÜR: Betriebseinnahmen minus Betriebsausgaben.",
      "3. Pauschale oder tatsächliche Ausgaben, nie beides.",
      "4. Praxisverkauf: Preis – Kosten – Buchwert, dann Freibetrag (45.000 €, Grenze 136.000 €).",
      "Übungsfragen: 30 % × 9.000 € = 2.700 €; 400 € × 30 : 40 = 300 €; 45.000 – (160.000 – 136.000) = 21.000 €."
     ],
     "fallen": [
      "Die Pauschalen kommen aus einem BMF-Schreiben, nicht aus dem Gesetz.",
      "Der Freibetrag gilt nur auf Antrag und nur einmal im Leben.",
      "Die Kürzung beginnt erst oberhalb von 136.000 € Gewinn.",
      "Nach Vorgaben deiner Lehrkraft klären, wie „Kinder in Heimunterbringung“ gemeint ist."
     ],
     "pruefung": "hoch",
     "pruefungText": "Aus deinen Unterlagen vom 30.11.2026 (Test morgen). Freibetrag und § 34 EStG sind typische Rechenaufgaben.",
     "quelle": "Unterlagen"
    },
    "Gewinnermittlung nach § 4 Abs. 3 EStG (EÜR): Grundlagen": {
     "ueberblick": "Die EÜR zählt nur Geld, das im Jahr fließt: Betriebseinnahmen minus Betriebsausgaben. Anlagegüter werden über AfA verteilt, außer GWG und Kleinstwerte bis 250 € netto. Entnahmen und Einlagen zählen nie als Einnahme oder Ausgabe.",
     "achten": [
      "1. Frage bei jedem Vorfall: Fließt in diesem Jahr Geld (§ 11 EStG)? Nur dann BE oder BA.",
      "2. Anlagegut: bis 250 € netto sofort BA. Bis 800 € netto GWG-Sofortabzug oder Sammelposten (250 bis 1.000 €), nicht beides.",
      "3. Grund und Boden: AK erst bei Verkauf oder Entnahme als BA, Nebenkosten mitrechnen.",
      "4. Darlehen, Tilgung, Einlagen und Entnahmen sind gewinnneutral. Nur Zinsen sind BA.",
      "5. Regelmäßige Zahlungen vom 22.12. bis 10.01. dem wirtschaftlich passenden Jahr zuordnen."
     ],
     "fallen": [
      "Teilwertabschreibungen und Bestandsbewertung gibt es bei der EÜR nicht.",
      "Ein Darlehen ist keine BE, die Tilgung ist keine BA. Nur die Zinsen sind BA.",
      "GWG-Verzeichnis: Ab 250 € ist es Pflicht (§ 6 Abs. 2 Satz 4 EStG), nur der Sofortabzug ist ein Wahlrecht. Das EÜR-Arbeitsblatt ist hier ungenau, die Schnittki-Lösung stimmt.",
      "Umsatzsteuer ist bei der EÜR kein durchlaufender Posten: Vereinnahmte USt ist BE, Vorsteuer und USt-Zahlungen sind BA (H 9b EStH). Das Arbeitsblatt ist hier falsch, die Schnittki-Lösung stimmt.",
      "Ein Forderungsausfall mindert den Gewinn nicht, weil die Forderung nie als Einnahme erfasst wurde."
     ],
     "pruefung": "hoch",
     "pruefungText": "Rechenlastiges Klausurthema: Jeden Vorfall einzeln mit Paragraf und Zu- oder Abflussprinzip begründen.",
     "quelle": "Unterlagen"
    },
    "Übung EÜR: Tierarzt Schnittki": {
     "ueberblick": "Ausgangsgewinn: 401.810 € BE minus 229.100 € BA = 172.710 €. Neun Textziffern werden einzeln geprüft. Der niedrigste mögliche Gewinn für 2025 beträgt 144.159,33 € (BE 357.073,33 €, BA 212.914,00 €).",
     "achten": [
      "1. Erst den Ausgangsgewinn ermitteln: BE 401.810 € minus BA 229.100 € = 172.710 €.",
      "2. Jede Textziffer durch fünf Fragen prüfen: betrieblich? Geld? Zufluss oder Abfluss 2025? Sonderregel für Anlagevermögen? Gewinnneutral?",
      "3. Wahlrechte so ausüben, dass der Gewinn klein wird: Damnum sofort BA (Tz. 1), GWG-Sofortabzug (Tz. 3), Fahrtenbuch statt 1-%-Regel (Tz. 6).",
      "4. Korrekturen in einer Tabelle mit Spalten BE und BA sammeln und am Ende die Summen bilden.",
      "5. Annahmen beachten: Tz. 6 Pkw mit Vorsteuerabzug angeschafft, Tz. 9 Serum bereits bezahlt. Ohne USt-Entnahme als BE ändert sich das Ergebnis um 709,33 €."
     ],
     "fallen": [
      "Darlehen und Tilgung sind keine BE bzw. BA. Nur die Zinsen gehören zur BA.",
      "Bei der EÜR entscheidet der Zahlungsfluss, nicht der Leistungszeitraum (Tz. 4).",
      "Die Entnahme für Privatfahrten: Ertragsteuer mit allen Kosten, USt nur mit den Kosten mit Vorsteuer.",
      "Ein Grundstück wirkt erst beim Verkauf als BA, nicht beim Kauf (Tz. 2).",
      "Die 3.400 € vom Sparkonto sind keine BE, auch wenn sie auf dem Betriebskonto landen (Tz. 7)."
     ],
     "pruefung": "hoch",
     "pruefungText": "Rechenaufgabe mit neun Textziffern: Jede Korrektur muss in der Tabelle stehen, sonst fehlt ein Punkt.",
     "quelle": "Unterlagen"
    },
    "Übung EÜR: Gewerbetreibender Flach": {
     "ueberblick": "Bei der EÜR zählt nur der Zahlungsfluss, nicht Rechnung oder Lieferung. Dieser Übungsfall prüft 13 Textziffern: Jede wird bestätigt oder korrigiert. Am Ende steht der niedrigste zulässige Gewinn 2025.",
     "achten": [
      "Schema pro Textziffer: betrieblich veranlasst? Abzugsverbot? Wann zu- oder abgeflossen? Anlagevermögen? Gewinnneutral?",
      "Anlagevermögen: Zahlung egal, AfA ab Anschaffung; Grund und Boden erst beim Verkauf als BA.",
      "Wahlrechte nennen: degressive AfA und Sammelposten senken den Gewinn; in der Klausur erst die Wahl begründen.",
      "Bei Bewirtung und Geschenken zuerst die Grenzen prüfen: 70 % bzw. 50 € netto (Freigrenze)."
     ],
     "fallen": [
      "Forderungen zählen bei der EÜR nicht: Ein Forderungsausfall ist keine BA.",
      "Die Miete für Januar, am 30.12. bezahlt, gehört wegen der 10-Tage-Regel ins neue Jahr.",
      "Eine Geldentnahme ist gewinnneutral; eine Sachentnahme wird mit dem Teilwert plus USt als BE erfasst."
     ],
     "pruefung": "hoch",
     "pruefungText": "Die Übung mit Lösungsschema und Summentabelle ist eine typische Rechenaufgabe zur EÜR.",
     "quelle": "Unterlagen"
    },
    "Übung EÜR: Nachschreibetest Upton": {
     "ueberblick": "Der Nachschreibetest zeigt, wie private Ausgaben, Entnahmen und Schäden bei der EÜR behandelt werden. Sachentnahmen werden mit dem Teilwert angesetzt, Geldentnahmen sind gewinnneutral. Am Ende steht ein Verlust von 12.014,99 €, nur mit § 6c EStG.",
     "achten": [
      "Erst fragen: privat oder betrieblich? Private Ausgaben sind keine BA.",
      "Sachentnahme: Teilwert plus USt als BE, Restbuchwert als BA.",
      "1-%-Regel: Listenpreis auf volle 100 € abrunden, dann 1 % pro Monat.",
      "Entnahmen von Waren mit dem Einkaufspreis, nicht mit dem Verkaufspreis ansetzen."
     ],
     "fallen": [
      "Die Zahlung mit der Betriebskarte für Privates ist eine Geldentnahme, keine BA.",
      "Waren, die schon beim Einkauf BA waren, können beim Diebstahl nicht noch einmal abgezogen werden.",
      "Der Abschlag beim Factoring ist keine BA; es zählt nur der überwiesene Betrag."
     ],
     "pruefung": "hoch",
     "pruefungText": "Die Entnahmen und die 1-%-Regel sind typische Rechenfragen in der Klausur.",
     "quelle": "Unterlagen"
    },
    "Übung EÜR: Betriebseinnahmen oder Betriebsausgaben? (Fälle im Überblick)": {
     "ueberblick": "Bei jeder Zeile der Abgrenzungstabelle wird zuerst geprüft, ob in diesem Jahr Geld fließt (§ 11 EStG). Die USt wird brutto behandelt, Anlagegüter werden über AfA verteilt.",
     "achten": [
      "1. Zufluss oder Abfluss im Jahr? Ohne Geldfluss keine BE oder BA.",
      "2. Brutto: Umsätze mit USt sind brutto BE, Einkäufe mit Vorsteuer brutto BA.",
      "3. Anlagegut: abnutzbar → AfA; nicht abnutzbar → BA erst bei Verkauf oder Entnahme.",
      "4. Darlehen, Tilgung, Entnahme und Einlage sind nie BE oder BA. Nur Zinsen sind BA."
     ],
     "fallen": [
      "Eine Warenentnahme ist BE (Teilwert plus USt), obwohl kein Geld fließt.",
      "Verluste von Waren durch Diebstahl oder Brand sind keine BA, weil die Ware beim Einkauf schon BA war.",
      "Diebstahl von Geld ist dagegen BA, weil das Geld vorher schon BE war.",
      "Gewerbesteuer und Geldstrafen mindern den Gewinn nicht (§ 4 Abs. 5b, § 12 Nr. 4 EStG).",
      "Ein Kauf auf Ziel ist noch keine BA. Erst die Bezahlung zählt (§ 11 Abs. 2 EStG)."
     ],
     "pruefung": "hoch",
     "pruefungText": "Die Beurteilung jedes Falls als BE oder BA mit Begründung ist ein typischer Klausurteil im EÜR-Thema.",
     "quelle": "Unterlagen"
    }
   }
  },
  {
   "id": "lf10",
   "nummer": 10,
   "titel": "Jahresabschlüsse erstellen und abschließen",
   "beschreibung": "Bilanzierungspflicht, Bewertungsgrundsätze, Anschaffungs- und Herstellungskosten, Teilwert und Zuschreibung sowie zeitliche Abgrenzung.",
   "farbe": "#15803d",
   "lernziele": [
    "Ich kann prüfen, wer einen Jahresabschluss aufstellen muss und was dazugehört.",
    "Ich kann die Grundsätze aus § 252 HGB auf Fälle anwenden.",
    "Ich kann Anschaffungs- und Herstellungskosten berechnen und buchen.",
    "Ich kann eine dauerhafte Wertminderung prüfen und Zuschreibungen berechnen.",
    "Ich kann Rechnungsabgrenzungsposten, sonstige Forderungen und Verbindlichkeiten bilden."
   ],
   "themen": [],
   "karten": [
    {
     "vorne": "Was gehört zum Jahresabschluss eines Einzelunternehmens?",
     "hinten": "Bilanz und Gewinn- und Verlustrechnung (§ 242 Abs. 3 HGB)."
    },
    {
     "vorne": "Was gehört zusätzlich zum Jahresabschluss einer GmbH?",
     "hinten": "Der Anhang (§ 264 Abs. 1 HGB). Mittelgroße und große GmbHs erstellen zusätzlich einen Lagebericht, der aber kein Teil des Jahresabschlusses ist."
    },
    {
     "vorne": "Was ist das Maßgeblichkeitsprinzip?",
     "hinten": "Die Handelsbilanz ist Grundlage der Steuerbilanz (§ 5 Abs. 1 EStG), außer das Steuerrecht schreibt etwas anderes vor."
    },
    {
     "vorne": "Die 6 Grundsätze aus § 252 Abs. 1 HGB?",
     "hinten": "Bilanzidentität, Unternehmensfortführung, Einzelbewertung/Stichtag, Vorsicht (Realisation, Imparität), Periodenabgrenzung, Stetigkeit."
    },
    {
     "vorne": "Realisationsprinzip vs. Imparitätsprinzip?",
     "hinten": "Gewinne erst zeigen, wenn sie verwirklicht sind. Verluste schon zeigen, wenn sie drohen."
    },
    {
     "vorne": "Schema der Anschaffungskosten?",
     "hinten": "Anschaffungspreis + Nebenkosten + nachträgliche AK − Preisminderungen = Anschaffungskosten."
    },
    {
     "vorne": "Gehört die Vorsteuer zu den Anschaffungskosten?",
     "hinten": "Nein, abziehbare Vorsteuer nie (§ 9b Abs. 1 EStG)."
    },
    {
     "vorne": "Was ist ein GWG?",
     "hinten": "Bewegliches, selbstständig nutzbares Anlagegut bis 800 € netto – darf sofort abgeschrieben werden (§ 6 Abs. 2 EStG)."
    },
    {
     "vorne": "Pflichtbestandteile der Herstellungskosten?",
     "hinten": "Material- und Fertigungseinzelkosten, Sondereinzelkosten der Fertigung, angemessene Material- und Fertigungsgemeinkosten."
    },
    {
     "vorne": "Was ist bei den Herstellungskosten verboten?",
     "hinten": "Vertriebskosten, Forschungskosten und ein Gewinnzuschlag."
    },
    {
     "vorne": "Was sind „Anlagen im Bau“?",
     "hinten": "Selbst erstellte Anlagen, die am Stichtag noch nicht fertig sind. Keine AfA, bei Fertigstellung umbuchen."
    },
    {
     "vorne": "Wie prüft man eine dauerhafte Wertminderung?",
     "hinten": "Teilwert < Buchwert nach der halben Restnutzungsdauer → dauerhaft."
    },
    {
     "vorne": "Folge dauerhafter Wertminderung in HB und SB?",
     "hinten": "Handelsbilanz: Pflicht zur außerplanmäßigen Abschreibung. Steuerbilanz: Wahlrecht zur Teilwertabschreibung."
    },
    {
     "vorne": "Was ist eine Zuschreibung?",
     "hinten": "Wertaufholung, wenn der Grund für die Abschreibung wegfällt – höchstens bis zu den fortgeführten Anschaffungskosten. Ertrag."
    },
    {
     "vorne": "ARAP oder PRAP?",
     "hinten": "ARAP: Ausgabe jetzt, Aufwand später. PRAP: Einnahme jetzt, Ertrag später (§ 250 HGB)."
    },
    {
     "vorne": "Sonstige Forderung oder sonstige Verbindlichkeit?",
     "hinten": "Sonstige Forderung: Ertrag jetzt, Geld später. Sonstige Verbindlichkeit: Aufwand jetzt, Zahlung später."
    }
   ],
   "quiz": [
    {
     "frage": "Wer muss keinen Jahresabschluss nach HGB aufstellen?",
     "antworten": [
      "Eine GmbH mit 300.000 € Umsatz",
      "Ein Einzelkaufmann mit 600.000 € Umsatz und 50.000 € Gewinn in zwei Jahren",
      "Eine OHG mit 400.000 € Umsatz",
      "Eine AG"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "§ 241a HGB befreit nur Einzelkaufleute unter 800.000 € Umsatz und 80.000 € Jahresüberschuss."
    },
    {
     "frage": "Was gehört bei einer GmbH zum Jahresabschluss?",
     "antworten": [
      "Bilanz und GuV",
      "Bilanz, GuV und Lagebericht",
      "Bilanz, GuV und Anhang",
      "Nur die Bilanz"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "§ 264 Abs. 1 HGB: Bilanz, GuV und Anhang. Der Lagebericht ist kein Teil des Jahresabschlusses."
    },
    {
     "frage": "Welcher Grundsatz verlangt, dass die Eröffnungsbilanz der Schlussbilanz des Vorjahres entspricht?",
     "antworten": [
      "Stetigkeit",
      "Bilanzidentität",
      "Einzelbewertung",
      "Vorsicht"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "§ 252 Abs. 1 Nr. 1 HGB."
    },
    {
     "frage": "Wein im Lager (AK 8.000 €) ist jetzt 30.000 € wert. Wie wird er bilanziert?",
     "antworten": [
      "30.000 €",
      "19.000 €",
      "8.000 €",
      "Wahlrecht zwischen 8.000 € und 30.000 €"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Anschaffungskostenprinzip und Realisationsprinzip: höchstens 8.000 €."
    },
    {
     "frage": "Welche Kosten gehören zu den Anschaffungskosten eines Pkw?",
     "antworten": [
      "Tankfüllung",
      "Kfz-Versicherung",
      "Zulassung und Überführung",
      "Kfz-Steuer"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Nur Kosten, um den Pkw zu erwerben und betriebsbereit zu machen."
    },
    {
     "frage": "Ein Computer kostet 800 € netto, dazu 20 € Versand, 2 % Skonto auf 800 €. Ist er ein GWG?",
     "antworten": [
      "Ja, Kaufpreis 800 €",
      "Nein, die Anschaffungskosten sind 804 €",
      "Ja, nach Skonto 784 €",
      "Computer sind nie GWG"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "GWG-Grenze 800 € gilt für die gesamten Anschaffungskosten: 800 − 16 + 20 = 804 €."
    },
    {
     "frage": "Wohin gehört der Notar für die Eintragung einer Grundschuld?",
     "antworten": [
      "Anschaffungskosten Grund und Boden",
      "Anschaffungskosten Gebäude",
      "Sofort Aufwand (Finanzierungskosten)",
      "Aktiver Rechnungsabgrenzungsposten"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Kosten der Finanzierung sind keine Anschaffungskosten."
    },
    {
     "frage": "Welche Kosten dürfen nie in die Herstellungskosten?",
     "antworten": [
      "Materialgemeinkosten",
      "Allgemeine Verwaltungskosten",
      "Vertriebskosten",
      "Sondereinzelkosten der Fertigung"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "§ 255 Abs. 2 Satz 4 HGB: Vertriebs- und Forschungskosten sind verboten."
    },
    {
     "frage": "Was ist die Wertobergrenze der Herstellungskosten?",
     "antworten": [
      "Wertuntergrenze + Verwaltungskosten",
      "Wertuntergrenze + Vertriebskosten",
      "Selbstkosten + Gewinn",
      "Nur Einzelkosten"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Die Wahlbestandteile (Verwaltung, soziale Kosten) führen zur Obergrenze."
    },
    {
     "frage": "Mit welcher Buchung wird eine selbst gebaute Maschine aktiviert?",
     "antworten": [
      "Maschinen an Bank",
      "Maschinen an andere aktivierte Eigenleistungen",
      "Materialaufwand an Maschinen",
      "Maschinen an Umsatzerlöse"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Das Ertragskonto gleicht den schon gebuchten Aufwand aus."
    },
    {
     "frage": "Die Steuerbilanz bezieht die Verwaltungskosten nicht ein, die Handelsbilanz schon. Ist das erlaubt?",
     "antworten": [
      "Ja, immer",
      "Nein, das Wahlrecht muss übereinstimmen",
      "Nur bei Kapitalgesellschaften",
      "Nur bei Gebäuden"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "§ 6 Abs. 1 Nr. 1b EStG: Übereinstimmungsvorbehalt."
    },
    {
     "frage": "Wann ist eine Wertminderung beim abnutzbaren Anlagevermögen dauerhaft?",
     "antworten": [
      "Wenn sie mehr als 10 % beträgt",
      "Wenn der Wert mindestens für die halbe Restnutzungsdauer unter dem planmäßigen Restbuchwert liegt",
      "Wenn sie über ein Jahr dauert",
      "Immer"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Prüfung nach dem BMF-Schreiben zur Teilwertabschreibung."
    },
    {
     "frage": "Vorübergehende Wertminderung einer Maschine – was gilt in der Handelsbilanz?",
     "antworten": [
      "Abschreibungspflicht",
      "Abschreibungswahlrecht",
      "Abschreibungsverbot",
      "Zuschreibungspflicht"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "§ 253 Abs. 3 Satz 5 HGB: außerplanmäßig nur bei dauerhafter Wertminderung (Ausnahme Finanzanlagen)."
    },
    {
     "frage": "Bis zu welchem Wert darf nach einer Teilwertabschreibung höchstens zugeschrieben werden?",
     "antworten": [
      "Bis zum Marktwert",
      "Bis zu den ursprünglichen Anschaffungskosten",
      "Bis zu den fortgeführten Anschaffungskosten",
      "Gar nicht"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "§ 253 Abs. 5 HGB, § 6 Abs. 1 Nr. 1 Satz 4 EStG."
    },
    {
     "frage": "Versicherung für Dezember bis Mai im November bezahlt. Was entsteht am 31.12.?",
     "antworten": [
      "Passiver RAP",
      "Aktiver RAP",
      "Sonstige Forderung",
      "Sonstige Verbindlichkeit"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Ausgabe jetzt, Aufwand später = ARAP."
    },
    {
     "frage": "Zinsen für Dezember werden erst im Januar bezahlt. Was bucht der Schuldner am 31.12.?",
     "antworten": [
      "ARAP",
      "PRAP",
      "Sonstige Verbindlichkeit",
      "Sonstige Forderung"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Aufwand jetzt, Zahlung später = sonstige Verbindlichkeit."
    },
    {
     "frage": "Miete für Dezember bis Februar im Dezember erhalten. Was entsteht beim Vermieter?",
     "antworten": [
      "ARAP",
      "PRAP",
      "Sonstige Forderung",
      "Rückstellung"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Einnahme jetzt, Ertrag später = PRAP."
    },
    {
     "frage": "Bis zu welchem Betrag darf steuerlich auf einen Rechnungsabgrenzungsposten verzichtet werden?",
     "antworten": [
      "250 €",
      "800 €",
      "1.000 €",
      "Gar nicht"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "§ 5 Abs. 5 Satz 2 EStG – einheitlich für alle Fälle."
    }
   ],
   "raetsel": [
    {
     "wort": "ANHANG",
     "hinweis": "Teil des Jahresabschlusses einer GmbH, erläutert Bilanz und GuV"
    },
    {
     "wort": "LAGEBERICHT",
     "hinweis": "Beschreibt Geschäftsverlauf, Chancen und Risiken – kein Teil des Jahresabschlusses"
    },
    {
     "wort": "INVENTUR",
     "hinweis": "Bestandsaufnahme zum Abschlussstichtag"
    },
    {
     "wort": "MASSGEBLICHKEIT",
     "hinweis": "Prinzip: Die Handelsbilanz ist Grundlage der Steuerbilanz"
    },
    {
     "wort": "STETIGKEIT",
     "hinweis": "Grundsatz: Bewertungsmethoden werden beibehalten"
    },
    {
     "wort": "IMPARITAET",
     "hinweis": "Prinzip: drohende Verluste zeigen, Gewinne erst bei Verwirklichung"
    },
    {
     "wort": "SKONTO",
     "hinweis": "Nachträgliche Preisminderung bei schneller Zahlung"
    },
    {
     "wort": "NEBENKOSTEN",
     "hinweis": "Fracht, Montage, Zulassung erhöhen die Anschaffungskosten"
    },
    {
     "wort": "VERTRIEBSKOSTEN",
     "hinweis": "Dürfen nie in die Herstellungskosten"
    },
    {
     "wort": "TEILWERT",
     "hinweis": "Steuerlicher Wert, den ein Betriebserwerber für ein einzelnes Wirtschaftsgut zahlen würde"
    },
    {
     "wort": "ZUSCHREIBUNG",
     "hinweis": "Wertaufholung nach Wegfall des Abschreibungsgrundes"
    },
    {
     "wort": "ABGRENZUNG",
     "hinweis": "Zuordnung von Aufwand und Ertrag zum richtigen Geschäftsjahr"
    }
   ],
   "paragrafen": [
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 238 Abs. 1 HGB",
     "text": "Jeder Kaufmann muss Bücher führen. Darin müssen seine Geschäfte und sein Vermögen so stehen, wie es die Grundsätze ordnungsmäßiger Buchführung (GoB) verlangen."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 241a HGB",
     "text": "Ein Einzelkaufmann ist von Buchführung, Inventar und Bilanz befreit, wenn er an zwei Abschlussstichtagen hintereinander höchstens 800.000 € Umsatz und 80.000 € Jahresüberschuss hat. Er darf dann eine Einnahmenüberschussrechnung machen. Für OHG, KG und GmbH gilt die Befreiung nicht."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 240 HGB",
     "text": "Zu Beginn und am Ende jedes Geschäftsjahres wird ein Inventar aufgestellt: ein genaues Verzeichnis aller Vermögensgegenstände und Schulden mit Menge und Wert. Die Bestandsaufnahme dafür heißt Inventur."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 242 HGB",
     "text": "Am Ende jedes Geschäftsjahres stellt der Kaufmann eine Bilanz und eine Gewinn- und Verlustrechnung auf. Beide zusammen sind der Jahresabschluss (bei Einzelunternehmen und Personengesellschaften)."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 243 und § 245 HGB",
     "text": "Der Jahresabschluss muss klar und übersichtlich sein und die GoB einhalten. Er wird in angemessener Zeit aufgestellt und vom Kaufmann (bei Gesellschaften von allen persönlich haftenden Gesellschaftern) mit Datum unterschrieben."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 264 Abs. 1 HGB",
     "text": "Bei Kapitalgesellschaften (GmbH, UG, AG) und bei Personengesellschaften ohne natürliche Person als Vollhafter (z. B. GmbH & Co. KG, § 264a) gehört zum Jahresabschluss zusätzlich der Anhang. Mittelgroße und große Gesellschaften stellen außerdem einen Lagebericht auf – der gehört aber nicht zum Jahresabschluss."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 267 HGB",
     "text": "Kapitalgesellschaften werden in klein, mittelgroß und groß eingeteilt. Entscheidend sind Bilanzsumme, Umsatz und Zahl der Arbeitnehmer. Klein ist, wer an zwei Stichtagen hintereinander zwei von drei Grenzen nicht überschreitet: 7,5 Mio. € Bilanzsumme, 15 Mio. € Umsatz, 50 Arbeitnehmer."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 284 HGB",
     "text": "Der Anhang erklärt die Zahlen von Bilanz und GuV genauer, nennt die angewandten Ansatz- und Bewertungsmethoden und enthält in der Regel den Anlagenspiegel (§ 284 Abs. 3 HGB)."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 289 HGB",
     "text": "Der Lagebericht beschreibt den Geschäftsverlauf und die wirtschaftliche Lage des Unternehmens und die voraussichtliche Entwicklung mit ihren Chancen und Risiken. Er ist eine Ergänzung, kein Teil des Jahresabschlusses."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 140 AO",
     "text": "Wer schon nach anderen Gesetzen (vor allem nach dem HGB) Bücher führen muss, muss das auch für die Steuer tun. Man nennt das abgeleitete Buchführungspflicht."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 141 AO",
     "text": "Gewerbetreibende sowie Land- und Forstwirte, die nicht schon nach HGB buchen müssen, werden buchführungspflichtig, wenn ihr Umsatz über 800.000 € oder ihr Gewinn über 80.000 € im Jahr liegt. Die Pflicht beginnt mit dem Wirtschaftsjahr, nachdem das Finanzamt sie mitgeteilt hat."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 5 Abs. 1 Satz 1 EStG",
     "text": "Maßgeblichkeitsprinzip: In die Steuerbilanz kommt das Betriebsvermögen, das nach den handelsrechtlichen GoB auszuweisen ist. Die Handelsbilanz ist also die Grundlage der Steuerbilanz – außer das Steuerrecht schreibt etwas anderes vor oder ein steuerliches Wahlrecht wird anders ausgeübt."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 60 Abs. 2 EStDV",
     "text": "Weichen Handels- und Steuerbilanz voneinander ab, legt man der Steuererklärung eine Überleitungsrechnung bei oder erstellt eine eigene Steuerbilanz. Stimmen beide überein, spricht man von einer Einheitsbilanz."
    },
    {
     "gruppe": "Grundlagen des Jahresabschlusses",
     "ref": "§ 5b EStG",
     "text": "Bilanz und GuV werden dem Finanzamt elektronisch übermittelt (E-Bilanz)."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 246 Abs. 1 HGB",
     "text": "Vollständigkeitsgebot: In den Jahresabschluss gehören alle Vermögensgegenstände, Schulden, Rechnungsabgrenzungsposten, Aufwendungen und Erträge – egal ob gekauft oder selbst hergestellt."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 246 Abs. 2 HGB",
     "text": "Verrechnungsverbot: Aktivposten dürfen nicht mit Passivposten und Aufwendungen nicht mit Erträgen verrechnet werden. Beispiel: Eine Forderung an einen Kunden wird nicht mit einer Schuld bei ihm „weggerechnet“."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 247 HGB",
     "text": "In der Bilanz werden Anlagevermögen, Umlaufvermögen, Eigenkapital, Schulden und Rechnungsabgrenzungsposten getrennt ausgewiesen. Zum Anlagevermögen gehört nur, was dauerhaft dem Betrieb dienen soll."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 248 Abs. 1 HGB",
     "text": "Ansatzverbot: Kosten für die Gründung, für die Beschaffung von Eigenkapital und für den Abschluss von Versicherungsverträgen dürfen nicht aktiviert werden."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 248 Abs. 2 HGB",
     "text": "Selbst geschaffene immaterielle Vermögensgegenstände des Anlagevermögens (z. B. selbst programmierte Software) dürfen handelsrechtlich aktiviert werden (Wahlrecht). Selbst geschaffene Marken, Drucktitel, Verlagsrechte und Kundenlisten dürfen nie aktiviert werden."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 5 Abs. 2 EStG",
     "text": "Steuerlich dürfen immaterielle Wirtschaftsgüter des Anlagevermögens nur aktiviert werden, wenn sie entgeltlich erworben wurden. Selbst geschaffene bleiben in der Steuerbilanz weg."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "R 4.2 Abs. 1 EStR",
     "text": "Betriebsvermögen: Mehr als 50 % betriebliche Nutzung = notwendiges Betriebsvermögen. 10 bis 50 % = gewillkürtes Betriebsvermögen (darf zugeordnet werden). Unter 10 % = notwendiges Privatvermögen."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 252 Abs. 1 Nr. 1 HGB",
     "text": "Bilanzidentität: Die Werte in der Eröffnungsbilanz müssen genau mit der Schlussbilanz des Vorjahres übereinstimmen."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 252 Abs. 1 Nr. 2 HGB",
     "text": "Unternehmensfortführung (going concern): Man bewertet so, als ob das Unternehmen weiterläuft – nicht mit Zerschlagungs- oder Verkaufswerten, solange keine echten Gründe dagegen sprechen."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 252 Abs. 1 Nr. 3 HGB",
     "text": "Einzelbewertung und Stichtagsprinzip: Jeder Vermögensgegenstand und jede Schuld wird einzeln und mit dem Wert am Abschlussstichtag bewertet. Ausnahmen: Festwert, Gruppenbewertung und Verbrauchsfolgen (§ 240 Abs. 3 und 4, § 256 HGB)."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 252 Abs. 1 Nr. 4 HGB",
     "text": "Vorsichtsprinzip: Alle vorhersehbaren Risiken und Verluste bis zum Stichtag werden berücksichtigt, auch wenn man sie erst bis zur Aufstellung erfährt (Wertaufhellung). Gewinne erst, wenn sie verwirklicht sind (Realisationsprinzip). Verluste schon, wenn sie drohen (Imparitätsprinzip)."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 252 Abs. 1 Nr. 5 HGB",
     "text": "Periodenabgrenzung: Aufwendungen und Erträge gehören in das Jahr, zu dem sie wirtschaftlich gehören – egal, wann bezahlt wird."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 252 Abs. 1 Nr. 6 HGB",
     "text": "Bewertungsstetigkeit: Die Bewertungsmethoden des Vorjahres werden beibehalten. Man darf nicht jedes Jahr so abschreiben, „wie es gerade passt“."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 253 Abs. 1 Satz 1 HGB",
     "text": "Anschaffungskostenprinzip: Vermögensgegenstände werden höchstens mit ihren Anschaffungs- oder Herstellungskosten angesetzt (abzüglich Abschreibungen). Wertsteigerungen darüber hinaus dürfen nicht gezeigt werden."
    },
    {
     "gruppe": "Ansatz- und Bewertungsgrundsätze",
     "ref": "§ 253 Abs. 4 HGB",
     "text": "Umlaufvermögen (z. B. Waren, Wertpapiere zum Verkauf): Ist der Wert am Stichtag niedriger, muss darauf abgeschrieben werden – auch wenn die Wertminderung nur vorübergehend ist (strenges Niederstwertprinzip)."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 255 Abs. 1 HGB",
     "text": "Anschaffungskosten sind alle Ausgaben, um einen Vermögensgegenstand zu erwerben und betriebsbereit zu machen, soweit sie ihm einzeln zugeordnet werden können. Schema: Anschaffungspreis + Anschaffungsnebenkosten + nachträgliche Anschaffungskosten − Anschaffungspreisminderungen."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 6 Abs. 1 Nr. 1 und 2 EStG",
     "text": "Auch in der Steuerbilanz werden Wirtschaftsgüter mit den Anschaffungs- oder Herstellungskosten bewertet. Der Begriff ist derselbe wie im HGB."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 9b Abs. 1 EStG",
     "text": "Vorsteuer, die abgezogen werden darf, gehört nicht zu den Anschaffungskosten. Für Unternehmer mit Vorsteuerabzug rechnet man also immer mit Nettobeträgen."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 17 Abs. 1 UStG",
     "text": "Mindert sich der Preis nachträglich (Skonto, Bonus, Rabatt nach der Rechnung), werden die Anschaffungskosten und die Vorsteuer berichtigt. Ein Rabatt in der Rechnung mindert die Anschaffungskosten sofort."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 255 Abs. 1 HGB (Nebenkosten)",
     "text": "Zu den Anschaffungsnebenkosten gehören z. B. Fracht, Überführung, Transportversicherung, Montage, Fundament, Zulassung, Kennzeichen, Beschriftung; bei Grundstücken Grunderwerbsteuer, Notar für den Kaufvertrag, Grundbucheintrag und Makler."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 255 Abs. 3 HGB",
     "text": "Finanzierungskosten gehören nicht zu den Anschaffungskosten: Zinsen, Notar und Grundbuch für eine Grundschuld (Darlehenssicherung) sind sofort Aufwand. Ebenso laufende Kosten wie Tankfüllung, Kfz-Steuer und Kfz-Versicherung."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 11 GrEStG",
     "text": "Die Grunderwerbsteuer beträgt bundesweit 3,5 % des Kaufpreises, die Länder legen aber eigene Sätze fest (z. B. Niedersachsen und Sachsen-Anhalt 5 %). Sie gehört zu den Anschaffungskosten des Grundstücks."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "R 7.1 und H 6.4 EStR/EStH",
     "text": "Beim bebauten Grundstück werden die Anschaffungskosten (mit allen Nebenkosten) auf Grund und Boden (nicht abnutzbar, keine AfA) und Gebäude (abnutzbar) aufgeteilt. Wird ein wertloses Gebäude in Abbruchabsicht gekauft und abgerissen, gehören Kaufpreis und Abbruchkosten zum Grund und Boden."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 6 Abs. 2 EStG",
     "text": "Geringwertige Wirtschaftsgüter: Bewegliche, selbstständig nutzbare Anlagegüter mit Anschaffungskosten bis 800 € netto dürfen sofort voll abgeschrieben werden. Ab 250 € werden sie in einem Verzeichnis geführt."
    },
    {
     "gruppe": "Anschaffungskosten",
     "ref": "§ 6 Abs. 2a EStG",
     "text": "Sammelposten: Wirtschaftsgüter über 250 € bis 1.000 € netto können stattdessen in einen jährlichen Sammelposten kommen, der über 5 Jahre mit je 20 % aufgelöst wird."
    },
    {
     "gruppe": "Herstellungskosten",
     "ref": "§ 255 Abs. 2 Satz 1 HGB",
     "text": "Herstellungskosten sind alle Aufwendungen für den Verbrauch von Gütern und Diensten, um einen Vermögensgegenstand selbst herzustellen, zu erweitern oder wesentlich zu verbessern."
    },
    {
     "gruppe": "Herstellungskosten",
     "ref": "§ 255 Abs. 2 Satz 2 HGB",
     "text": "Pflicht (Wertuntergrenze): Materialeinzelkosten, Fertigungseinzelkosten und Sondereinzelkosten der Fertigung (z. B. Konstruktionspläne, Modelle) plus angemessene Teile der Material- und Fertigungsgemeinkosten."
    },
    {
     "gruppe": "Herstellungskosten",
     "ref": "§ 255 Abs. 2 Satz 3 HGB",
     "text": "Wahlrecht: angemessene Teile der allgemeinen Verwaltungskosten, der Kosten für soziale Einrichtungen, freiwillige soziale Leistungen und die betriebliche Altersversorgung. Mit ihnen erreicht man die Wertobergrenze."
    },
    {
     "gruppe": "Herstellungskosten",
     "ref": "§ 255 Abs. 2 Satz 4 HGB",
     "text": "Verbot: Forschungskosten und Vertriebskosten dürfen nie in die Herstellungskosten. Ein Gewinnzuschlag gehört ebenfalls nicht hinein – Herstellungskosten sind Kosten, kein Verkaufspreis."
    },
    {
     "gruppe": "Herstellungskosten",
     "ref": "§ 255 Abs. 3 HGB",
     "text": "Zinsen für Fremdkapital gehören grundsätzlich nicht zu den Herstellungskosten. Nur wenn ein Kredit gezielt die Herstellung finanziert, dürfen die Zinsen für den Herstellungszeitraum einbezogen werden."
    },
    {
     "gruppe": "Herstellungskosten",
     "ref": "§ 6 Abs. 1 Nr. 1b EStG",
     "text": "Steuerlich gelten dieselben Pflichtbestandteile. Die Wahlrechte (allgemeine Verwaltung, soziale Kosten) müssen in der Steuerbilanz genauso ausgeübt werden wie in der Handelsbilanz (Übereinstimmungsvorbehalt)."
    },
    {
     "gruppe": "Herstellungskosten",
     "ref": "R 6.3 EStR",
     "text": "Die Richtlinie zählt die Bestandteile der steuerlichen Herstellungskosten im Einzelnen auf. Die steuerliche Untergrenze entspricht der handelsrechtlichen Wertuntergrenze."
    },
    {
     "gruppe": "Herstellungskosten",
     "ref": "§ 247 Abs. 2 HGB (Anlagen im Bau)",
     "text": "Ist eine selbst gebaute Anlage am Bilanzstichtag noch nicht fertig, werden die bisherigen Herstellungskosten als „Anlagen im Bau“ aktiviert. Sie werden noch nicht abgeschrieben. Bei Fertigstellung bucht man sie auf das richtige Anlagekonto um."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 253 Abs. 3 Satz 1 und 2 HGB",
     "text": "Anlagevermögen, das sich abnutzt, wird planmäßig über die Nutzungsdauer abgeschrieben. Anschaffungs- oder Herstellungskosten minus Abschreibung = fortgeführte Anschaffungs- oder Herstellungskosten."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 7 Abs. 1 EStG",
     "text": "Lineare AfA: Anschaffungskosten geteilt durch die betriebsgewöhnliche Nutzungsdauer, jedes Jahr gleich viel. Im Anschaffungsjahr nur monatsgenau ab dem Monat der Anschaffung (Satz 4)."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 7 Abs. 2 EStG",
     "text": "Degressive AfA: Für bewegliche Anlagegüter, die vom 1. Juli 2025 bis Ende 2027 angeschafft werden, darf wieder degressiv abgeschrieben werden: höchstens das Dreifache der linearen AfA und höchstens 30 % vom Restbuchwert."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 253 Abs. 3 Satz 5 HGB",
     "text": "Sinkt der Wert eines Anlagegutes voraussichtlich dauerhaft unter den Buchwert, muss außerplanmäßig auf den niedrigeren Wert abgeschrieben werden (Pflicht). Bei nur vorübergehender Wertminderung ist das beim Sachanlagevermögen verboten."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 253 Abs. 3 Satz 6 HGB",
     "text": "Ausnahme Finanzanlagen (z. B. Beteiligungen): Hier darf man auch bei nur vorübergehender Wertminderung abschreiben (Wahlrecht)."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 6 Abs. 1 Nr. 1 Satz 2 EStG",
     "text": "Steuerlich darf auf den niedrigeren Teilwert nur abgeschrieben werden, wenn die Wertminderung voraussichtlich dauerhaft ist. Es ist ein Wahlrecht – man kann auch beim höheren Buchwert bleiben."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 6 Abs. 1 Nr. 1 Satz 3 EStG",
     "text": "Teilwert ist der Betrag, den ein Käufer des ganzen Betriebs für dieses eine Wirtschaftsgut zahlen würde, wenn er den Betrieb fortführt. Gründe für einen niedrigen Teilwert: Fehlmaßnahme, gesunkene Wiederbeschaffungskosten, geringere Rentabilität."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "BMF-Schreiben zur Teilwertabschreibung",
     "text": "Dauerhaft ist eine Wertminderung beim abnutzbaren Anlagevermögen, wenn der Wert am Stichtag mindestens für die halbe Restnutzungsdauer unter dem planmäßigen Restbuchwert liegt. Man vergleicht also den Teilwert mit dem Buchwert, den das Gut nach der halben Restnutzungsdauer hätte."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 7 Abs. 1 Satz 7 EStG",
     "text": "Absetzung für außergewöhnliche technische oder wirtschaftliche Abnutzung (AfaA): Wird ein Gut z. B. durch einen Unfall oder fehlende Nutzbarkeit außergewöhnlich entwertet, darf zusätzlich zur normalen AfA abgeschrieben werden."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 11c Abs. 2 EStDV",
     "text": "Nach einer Teilwertabschreibung oder AfaA wird die weitere AfA vom neuen, niedrigeren Wert über die Restnutzungsdauer berechnet."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 253 Abs. 5 HGB",
     "text": "Wertaufholungsgebot: Fällt der Grund für eine außerplanmäßige Abschreibung weg, muss wieder zugeschrieben werden – höchstens bis zu den fortgeführten Anschaffungs- oder Herstellungskosten (also dem Wert ohne die außerplanmäßige Abschreibung). Ausnahme: Geschäfts- oder Firmenwert."
    },
    {
     "gruppe": "Abschreibung, Teilwert und Zuschreibung",
     "ref": "§ 6 Abs. 1 Nr. 1 Satz 4 EStG",
     "text": "Auch steuerlich muss zugeschrieben werden, wenn der Teilwert wieder steigt. Obergrenze sind die fortgeführten Anschaffungs- oder Herstellungskosten. Die Zuschreibung ist ein Ertrag."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 252 Abs. 1 Nr. 5 HGB",
     "text": "Aufwendungen und Erträge gehören in das Geschäftsjahr, zu dem sie wirtschaftlich gehören – unabhängig davon, wann das Geld fließt. Dafür gibt es Rechnungsabgrenzungsposten und sonstige Forderungen und Verbindlichkeiten."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 250 Abs. 1 HGB",
     "text": "Aktiver Rechnungsabgrenzungsposten (ARAP): Das Unternehmen hat vor dem Stichtag schon bezahlt, der Aufwand gehört aber (teilweise) in das neue Jahr. Beispiel: Versicherung, Miete, Zinsen, Kfz-Steuer im Voraus bezahlt."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 250 Abs. 2 HGB",
     "text": "Passiver Rechnungsabgrenzungsposten (PRAP): Das Unternehmen hat vor dem Stichtag schon Geld bekommen, der Ertrag gehört aber (teilweise) in das neue Jahr. Beispiel: Miete oder Zinsen im Voraus erhalten."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 5 Abs. 5 Satz 1 EStG",
     "text": "Steuerlich gelten dieselben Regeln: Rechnungsabgrenzungsposten nur für Einnahmen und Ausgaben vor dem Stichtag, die Ertrag oder Aufwand für eine bestimmte Zeit danach sind."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 5 Abs. 5 Satz 2 EStG",
     "text": "Steuerlich darf ein Rechnungsabgrenzungsposten wegfallen, wenn die einzelne Ausgabe oder Einnahme 800 € nicht übersteigt. Das Wahlrecht muss dann einheitlich für alle solchen Fälle ausgeübt werden."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 246 Abs. 1 HGB (sonstige Forderungen)",
     "text": "Sonstige Forderung (sonstiger Vermögensgegenstand): Der Ertrag gehört ins alte Jahr, das Geld kommt erst im neuen Jahr. Beispiel: Dezembermiete oder Dezemberzinsen werden im Januar gezahlt."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 246 Abs. 1 HGB (sonstige Verbindlichkeiten)",
     "text": "Sonstige Verbindlichkeit: Der Aufwand gehört ins alte Jahr, bezahlt wird erst im neuen Jahr. Beispiel: Zinsen, Pacht, Löhne oder Beiträge für das alte Jahr, die erst später fällig sind."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 11 Abs. 1 Satz 5 EStG",
     "text": "Das Zufluss- und Abflussprinzip gilt nur für Einnahmenüberschussrechner. Wer bilanziert, grenzt immer periodengerecht ab."
    },
    {
     "gruppe": "Zeitliche Abgrenzung",
     "ref": "§ 15 Abs. 1 Satz 1 Nr. 1 UStG",
     "text": "Bei Vorauszahlungen darf die Vorsteuer schon abgezogen werden, sobald eine Rechnung vorliegt und bezahlt ist – auch wenn die Leistung erst im neuen Jahr erbracht wird. Die Vorsteuer wird nicht abgegrenzt."
    }
   ],
   "themenInfo": {
    "Grundlagen des Jahresabschlusses": {
     "ueberblick": "Am Ende jedes Geschäftsjahres zieht ein Unternehmen Bilanz. Wer das muss, steht im HGB (Kaufleute) und in der AO (Steuerrecht). Einzelunternehmen und Personengesellschaften erstellen Bilanz und GuV, Kapitalgesellschaften zusätzlich einen Anhang und – ab mittlerer Größe – einen Lagebericht. Aus der Handelsbilanz wird über das Maßgeblichkeitsprinzip die Steuerbilanz abgeleitet; Abweichungen gleicht man mit einer Überleitungsrechnung aus.",
     "achten": [
      "Bilanzierungspflicht prüfen: Kaufmann nach §§ 1–6 HGB? Dann § 238 HGB. Einzelkaufmann unter 800.000 € Umsatz und 80.000 € Gewinn? Dann Befreiung nach § 241a HGB.",
      "Steuerlich: § 140 AO (abgeleitet aus dem HGB) und § 141 AO (eigene Grenzen 800.000 € / 80.000 € für Gewerbetreibende und Land- und Forstwirte).",
      "Bestandteile: Einzelunternehmen und OHG/KG mit natürlicher Person als Vollhafter = Bilanz + GuV. GmbH, AG, GmbH & Co. KG = Bilanz + GuV + Anhang.",
      "Der Lagebericht ist kein Teil des Jahresabschlusses. Kleine Kapitalgesellschaften brauchen keinen.",
      "Steuerlicher Gewinn: Handelsbilanzgewinn + nicht abziehbare Betriebsausgaben (z. B. Geschenke über 50 €, 30 % der Bewirtung) = steuerliches Ergebnis."
     ],
     "fallen": [
      "„Teil des Jahresabschlusses einer Kapitalgesellschaft“ ist der Anhang – nicht der Lagebericht (im Test so abgefragt).",
      "§ 241a HGB gilt nur für Einzelkaufleute, nicht für OHG oder GmbH.",
      "Die Grenzen von § 241a HGB und § 141 AO liegen beide bei 800.000 € Umsatz und 80.000 € Gewinn – ältere Bücher nennen noch 600.000 € / 60.000 €.",
      "Den Anlagenspiegel findet man heute in § 284 Abs. 3 HGB (früher § 268 Abs. 2 HGB)."
     ],
     "pruefung": "hoch",
     "pruefungText": "Zuordnungsfragen (Anhang oder Lagebericht, wer ist buchführungspflichtig?) kommen in Tests und in der Abschlussprüfung im Rechnungswesen regelmäßig vor.",
     "loesungen": [
      {
       "titel": "Test 1: Anhang oder Lagebericht?",
       "aufgabe": "Ordnen Sie zu: a) Teil des Jahresabschlusses, b) Darstellung der wirtschaftlichen Lage, c) Erläuterung der Werte der Bilanz und GuV, d) Teil des Jahresabschlusses einer Kapitalgesellschaft.",
       "loesung": "- a) Anhang\n- b) Lagebericht\n- c) Anhang\n- d) Anhang – der Anhang gehört bei Kapitalgesellschaften zum Jahresabschluss (§ 264 Abs. 1 HGB), der Lagebericht nicht.",
       "hinweis": "In der Mitschrift stand bei d) „Lagebericht“ – das war der Fehler im Test."
      },
      {
       "titel": "Übung 1: Anhang oder Lagebericht?",
       "aufgabe": "Ordnen Sie die sieben Aussagen dem Anhang oder dem Lagebericht zu.",
       "loesung": "- Wirtschaftlichkeitsbericht mit Geschäftsverlauf, Ergebnis und Entwicklung → **Lagebericht** (§ 289 HGB)\n- Werte der Bilanz und GuV werden kommentiert → **Anhang** (§ 284 HGB)\n- Angaben zu Bilanzansatz- und Bewertungswahlrechten → **Anhang**\n- Freiwillige Informationen zur Selbstdarstellung (z. B. Umweltbilanz) → **Lagebericht**\n- Enthält in der Regel den Anlagenspiegel → **Anhang** (§ 284 Abs. 3 HGB)\n- Gehört nicht zum Jahresabschluss → **Lagebericht**\n- Gehört zum Jahresabschluss einer Kapitalgesellschaft → **Anhang**"
      },
      {
       "titel": "Beispiel: steuerliches Ergebnis der Tischlerei",
       "aufgabe": "Handelsrechtlicher Gewinn 2025: 65.400 €. Darin als Aufwand gebucht: nicht abziehbare Geschenke 2.380 € (§ 4 Abs. 5 Nr. 1 EStG) und nicht abziehbare Bewirtungsaufwendungen 500 € (§ 4 Abs. 5 Nr. 2 EStG). Berechnen Sie das steuerliche Ergebnis.",
       "loesung": "- Gewinn laut Handelsbilanz: 65.400 €\n- + nicht abziehbare Geschenke: 2.380 €\n- + nicht abziehbare Bewirtung: 500 €\n- = **steuerlicher Gewinn: 68.280 €**\nDie nicht abziehbaren Betriebsausgaben mindern den Handelsbilanzgewinn, dürfen den steuerlichen Gewinn aber nicht mindern. Deshalb werden sie außerhalb der Bilanz wieder hinzugerechnet."
      }
     ],
     "quelle": "Mitschrift LF 10"
    },
    "Ansatz- und Bewertungsgrundsätze": {
     "ueberblick": "Bevor man rechnet, klärt man zwei Fragen: Darf oder muss etwas überhaupt in die Bilanz (Ansatz: Pflicht, Wahlrecht, Verbot)? Und mit welchem Wert (Bewertung)? Die allgemeinen Bewertungsgrundsätze stehen in § 252 HGB – von der Bilanzidentität bis zur Stetigkeit. Dazu kommen das Anschaffungskostenprinzip als Obergrenze und das Niederstwertprinzip.",
     "achten": [
      "Ansatz: Pflicht (§ 246 Abs. 1), Wahlrecht (§ 248 Abs. 2 selbst geschaffene immaterielle Güter), Verbot (§ 248 Abs. 1 Gründungskosten u. a.).",
      "Die sechs Grundsätze aus § 252 Abs. 1 HGB in der Reihenfolge: 1 Bilanzidentität, 2 Fortführung, 3 Einzelbewertung/Stichtag, 4 Vorsicht (Realisation und Imparität), 5 Periodenabgrenzung, 6 Stetigkeit.",
      "Wertsteigerungen über die Anschaffungskosten hinaus dürfen nie gezeigt werden (§ 253 Abs. 1 HGB).",
      "Wertminderungen im Umlaufvermögen müssen immer gezeigt werden (§ 253 Abs. 4 HGB).",
      "Bei Prüfungsaufgaben immer: richtig/falsch + Grundsatz + Paragraf + kurze Begründung."
     ],
     "fallen": [
      "Realisationsprinzip und Imparitätsprinzip verwechseln: Gewinne erst bei Verkauf, Verluste schon, wenn sie drohen.",
      "Wein mit gesunkenem Wert abzuschreiben ist richtig (Imparität/Niederstwert) – mit gestiegenem Wert hochzuschreiben ist falsch (Anschaffungskostenprinzip).",
      "Liquidationswerte nur, wenn die Fortführung wirklich nicht mehr möglich ist – eine bloße Überlegung der Inhaber reicht nicht.",
      "Selbst geschaffene Software: handelsrechtlich Wahlrecht, steuerlich Verbot (§ 5 Abs. 2 EStG) – das führt zu einer Abweichung zwischen Handels- und Steuerbilanz."
     ],
     "pruefung": "hoch",
     "pruefungText": "Fallaufgaben „Prüfen Sie die Auffassung des Steuerberaters mithilfe von § 252 HGB“ sind ein Klassiker. Punkte gibt es für das Ergebnis, den genannten Grundsatz und die Begründung.",
     "loesungen": [
      {
       "titel": "Übung 2: Die Auffassungen von Steuerberater Schneider (§ 252 HGB)",
       "aufgabe": "a) Neubeginn ohne Rücksicht auf die Vorjahreswerte. b) Alle Vermögensgegenstände zum halben Buchwert, weil die OHG vielleicht 2026 aufgelöst wird. c) Die gesamte Geschäftsausstattung als eine Position mit 20 % abschreiben. d) Wein (AK 10.000 €) nur noch zur Hälfte verkäuflich – Abschreibung um 5.000 €. e) Wein (AK 8.000 €) jetzt 30.000 € wert – Ansatz mit 30.000 €. f) Nur nach Zahlungsvorgängen buchen. g) Abschreibungen jedes Jahr nach eigenem Ermessen.",
       "loesung": "- a) **Falsch.** Bilanzidentität (§ 252 Abs. 1 Nr. 1 HGB): Die Eröffnungsbilanz 2025 muss mit der Schlussbilanz 2024 übereinstimmen.\n- b) **Falsch.** Unternehmensfortführung (Nr. 2): Solange die Auflösung nicht feststeht, wird mit Fortführungswerten bewertet; zudem verstößt der pauschale halbe Wert gegen die Einzelbewertung.\n- c) **Falsch.** Einzelbewertung (Nr. 3): Jeder Gegenstand wird einzeln mit seiner Nutzungsdauer abgeschrieben.\n- d) **Richtig.** Vorsichtsprinzip/Imparitätsprinzip (Nr. 4) und strenges Niederstwertprinzip für Vorräte (§ 253 Abs. 4 HGB): Der drohende Verlust muss schon jetzt gezeigt werden. Ansatz 5.000 €.\n- e) **Falsch.** Realisationsprinzip (Nr. 4) und Anschaffungskostenprinzip (§ 253 Abs. 1 HGB): höchstens 8.000 €. Der Gewinn entsteht erst beim Verkauf.\n- f) **Falsch.** Periodenabgrenzung (Nr. 5): Aufwand und Ertrag gehören in das Jahr, zu dem sie wirtschaftlich gehören.\n- g) **Falsch.** Bewertungsstetigkeit (Nr. 6): Die bisherigen Methoden werden beibehalten.",
       "hinweis": "Bei d) steht in der Mitschrift nur „Vorsichtsprinzip“. Für volle Punkte zusätzlich das Imparitätsprinzip und § 253 Abs. 4 HGB nennen."
      }
     ],
     "quelle": "Mitschrift LF 10"
    },
    "Anschaffungskosten": {
     "ueberblick": "Gekaufte Anlagegüter werden mit ihren Anschaffungskosten aktiviert. Dazu gehört alles, was nötig ist, um das Gut zu erwerben und betriebsbereit zu machen. Abziehbare Vorsteuer gehört nie dazu. Preisminderungen wie Rabatt und Skonto mindern die Anschaffungskosten. Laufende Kosten und Finanzierungskosten sind sofort Aufwand.",
     "achten": [
      "1. Anschaffungspreis (netto).",
      "2. + Anschaffungsnebenkosten: Fracht, Überführung, Montage, Fundament, Zulassung, Kennzeichen, Beschriftung; beim Grundstück Grunderwerbsteuer, Notar für den Kaufvertrag, Grundbuch, Makler.",
      "3. + nachträgliche Anschaffungskosten.",
      "4. − Anschaffungspreisminderungen: Rabatt sofort, Skonto und Bonus nachträglich (Vorsteuer nach § 17 UStG berichtigen).",
      "5. = Anschaffungskosten. Danach prüfen: GWG bis 800 € netto? Sammelposten 250 bis 1.000 €? Beim bebauten Grundstück aufteilen in Grund und Boden und Gebäude."
     ],
     "fallen": [
      "Skonto immer vom Rechnungsbetrag nach Rabatt rechnen.",
      "Tankfüllung, Kfz-Steuer und Kfz-Versicherung sind keine Anschaffungskosten, sondern Kfz-Kosten.",
      "Notar und Grundbuch für eine Grundschuld sind Finanzierungskosten (Aufwand), keine Anschaffungskosten.",
      "Die Zulassungsgebühr hat keine Umsatzsteuer – keine Vorsteuer daraus buchen.",
      "Die Vorsteuer wird beim Grundstück nicht auf Boden und Gebäude „aufgeteilt“ – sie ist ein eigenes Konto. Aufteilen muss man nur die Anschaffungskosten.",
      "GWG-Grenze 800 € gilt für die Anschaffungskosten insgesamt (mit Nebenkosten, nach Skonto). Der Computer im Test kostet 804 € – also kein GWG."
     ],
     "pruefung": "hoch",
     "pruefungText": "Anschaffungskosten mit Buchungssätzen und Gewinn- und Bilanzauswirkung sind fester Bestandteil jeder Abschlussprüfung im Rechnungswesen.",
     "loesungen": [
      {
       "titel": "Test 2: Computer mit Skonto und Zustellung",
       "aufgabe": "Am 01.12.25 wird ein Computer für 800 € + USt auf Ziel gekauft und am 31.12.25 unter Abzug von 2 % Skonto per Bank bezahlt. Für die Zustellung werden am 30.12.25 20 € + USt bar an UPS gezahlt. a) Anschaffungskosten? b) Buchungssätze mit Gewinn- und Bilanzauswirkung.",
       "loesung": "**a) Anschaffungskosten**\n- Anschaffungspreis: 800,00 €\n- + Nebenkosten Zustellung: 20,00 €\n- − Skonto 2 % von 800 €: 16,00 €\n- = **804,00 €** (über 800 € → kein geringwertiges Wirtschaftsgut; möglich ist der Sammelposten oder die Abschreibung über die Nutzungsdauer, für Computer darf 1 Jahr angesetzt werden)\n**b) Buchungen**\n- 01.12.: Betriebs- und Geschäftsausstattung 800,00 € und Vorsteuer 152,00 € an Verbindlichkeiten aLuL 952,00 € – erfolgsneutral, Bilanzverlängerung 952 €\n- 30.12.: Betriebs- und Geschäftsausstattung 20,00 € und Vorsteuer 3,80 € an Kasse 23,80 € – erfolgsneutral, Aktivtausch\n- 31.12.: Verbindlichkeiten aLuL 952,00 € an Bank 932,96 €, Betriebs- und Geschäftsausstattung 16,00 € und Vorsteuer 3,04 € – erfolgsneutral, Bilanzverkürzung 952 €"
      },
      {
       "titel": "Beispiel: unbebautes Grundstück",
       "aufgabe": "Kaufpreis 120.000 €, 5 % Grunderwerbsteuer, Notar 1.200 € + USt, Grundbuch 80 €. Alles per Bank.",
       "loesung": "- Kaufpreis: 120.000 €\n- + Grunderwerbsteuer 5 %: 6.000 €\n- + Notar Kaufvertrag: 1.200 €\n- + Grundbuch: 80 €\n- = **Anschaffungskosten 127.280 €**\nBuchungen: unbebaute Grundstücke 120.000 € an Bank; unbebaute Grundstücke 6.000 € an Bank; unbebaute Grundstücke 1.200 € und Vorsteuer 228 € an Bank 1.428 €; unbebaute Grundstücke 80 € an Bank. Erfolgsneutral, Aktivtausch."
      },
      {
       "titel": "Beispiel: Lkw mit Nebenkosten",
       "aufgabe": "Lkw 180.000 € + USt, Überführung 600 € + USt (Bank), Zulassung 120 € bar, Nummernschilder 90 € + USt bar, Schriftzug 1.500 € + USt (Bank nach Rechnung).",
       "loesung": "- Kaufpreis 180.000 € + Überführung 600 € + Zulassung 120 € + Nummernschilder 90 € + Schriftzug 1.500 €\n- = **Anschaffungskosten 182.310 €**\n- Vorsteuer: 34.200 € + 114 € + 17,10 € + 285 € = 34.616,10 € (die Zulassungsgebühr hat keine Umsatzsteuer)\nBuchungen: Fuhrpark an Bank bzw. Kasse bzw. Verbindlichkeiten, jeweils mit Vorsteuer. Erfolgsneutral."
      },
      {
       "titel": "Beispiel: Maschine mit Rabatt und Skonto",
       "aufgabe": "Maschine 10.000 € + USt auf Ziel, 10 % Treuerabatt, Zahlung mit 3 % Skonto vom Zieleinkaufspreis.",
       "loesung": "- Listenpreis: 10.000 €\n- − Rabatt 10 %: 1.000 €\n- = Zieleinkaufspreis: 9.000 € (+ 1.710 € USt = 10.710 €)\n- − Skonto 3 %: 270 €\n- = **Anschaffungskosten 8.730 €**\nKauf: Maschinen 9.000 € und Vorsteuer 1.710 € an Verbindlichkeiten aLuL 10.710 €.\nZahlung: Verbindlichkeiten aLuL 10.710 € an Bank 10.388,70 €, Maschinen 270 € und Vorsteuer 51,30 €. Erfolgsneutral."
      },
      {
       "titel": "Übung 1: bebautes Grundstück einer GmbH",
       "aufgabe": "Kaufpreis 150.000 €, davon 20 % Grund und Boden. Grunderwerbsteuer 5 %, Makler 4.500 € + USt, Notar 1.250 € + USt, Grundbuch 500 €. Alles per Bank.",
       "loesung": "- Kaufpreis 150.000 € + Grunderwerbsteuer 7.500 € + Makler 4.500 € + Notar 1.250 € + Grundbuch 500 €\n- = **Anschaffungskosten 163.750 €**\n- davon Grund und Boden 20 %: **32.750 €**, Gebäude 80 %: **131.000 €**\n- Vorsteuer: 855 € (Makler) + 237,50 € (Notar) = 1.092,50 €\nBuchung: Grund und Boden 32.750 €, Gebäude 131.000 € und Vorsteuer 1.092,50 € an Bank 164.842,50 €. Erfolgsneutral, Aktivtausch."
      },
      {
       "titel": "Übung 2: Grundstück mit wertlosem Schuppen",
       "aufgabe": "Kaufpreis 300.000 €. Notar Kaufvertrag 2.200 € + USt, Notar Grundschuld 500 € + USt, Grunderwerbsteuer 5 %, Abbruch des Schuppens 5.000 € + USt. Alles per Bank.",
       "loesung": "- Kaufpreis 300.000 € + Notar Kaufvertrag 2.200 € + Grunderwerbsteuer 15.000 € + Abbruch 5.000 €\n- = **Anschaffungskosten Grund und Boden 322.200 €** (Gebäude wertlos und in Abbruchabsicht gekauft)\n- Vorsteuer: 418 € + 950 € = 1.368 €\n- Notar für die Grundschuld: **500 € Aufwand** (Finanzierungskosten) + 95 € Vorsteuer\nBuchungen: Grund und Boden 322.200 € und Vorsteuer 1.368 € an Bank 323.568 € – erfolgsneutral. Nebenkosten des Geldverkehrs 500 € und Vorsteuer 95 € an Bank 595 € – Gewinn −500 €."
      },
      {
       "titel": "Übung 3: Pkw mit Rechnung",
       "aufgabe": "Listenpreis 30.000 €, Anhängerkupplung 800 €, Überführung 300 €, Nummernschilder 40 €, Tankfüllung 50 € (alle netto + 19 % USt), Zulassung 50 € ohne USt. Zahlung per Bank 37.166,10 €.",
       "loesung": "- 30.000 € + 800 € + 300 € + 40 € + 50 € Zulassung\n- = **Anschaffungskosten 31.190 €** (Tankfüllung gehört nicht dazu)\n- Vorsteuer auf die Anschaffungskosten: 5.916,60 €\nBuchungen: Pkw 31.190 € und Vorsteuer 5.916,60 € an Bank 37.106,60 € – erfolgsneutral. Kfz-Kosten 50 € und Vorsteuer 9,50 € an Bank 59,50 € – Gewinn −50 €."
      },
      {
       "titel": "Übung 4: Drehautomat mit Fundament",
       "aufgabe": "Drehautomat 75.000 € + USt, Fracht und Transportversicherung 1.570 € + USt, Fundament 8.000 € + USt, Elektroanschlüsse 3.600 € + USt.",
       "loesung": "- 75.000 € + 1.570 € + 8.000 € + 3.600 €\n- = **Anschaffungskosten 88.170 €** (alles ist nötig, um die Maschine betriebsbereit zu machen)\n- Vorsteuer: 16.752,30 €\nBuchung: Maschinen 88.170 € und Vorsteuer 16.752,30 € an Verbindlichkeiten aLuL 104.922,30 €. Erfolgsneutral, Bilanzverlängerung."
      },
      {
       "titel": "Übung 5: Maschine mit 2 % Skonto",
       "aufgabe": "Maschine 120.000 € netto auf Ziel, Zahlung im Mai mit 2 % Skonto.",
       "loesung": "- 120.000 € − 2 % Skonto 2.400 € = **Anschaffungskosten 117.600 €**\nKauf: Maschinen 120.000 € und Vorsteuer 22.800 € an Verbindlichkeiten aLuL 142.800 €.\nZahlung: Verbindlichkeiten aLuL 142.800 € an Bank 139.944 €, Maschinen 2.400 € und Vorsteuer 456 €. Beides erfolgsneutral."
      }
     ],
     "quelle": "Mitschrift LF 10"
    },
    "Herstellungskosten": {
     "ueberblick": "Stellt ein Unternehmen ein Anlagegut selbst her (Maschine, Gebäude, Parkplatz), wird es mit den Herstellungskosten aktiviert. Pflicht sind Einzelkosten und angemessene Gemeinkosten von Material und Fertigung (Wertuntergrenze). Verwaltungskosten sind ein Wahlrecht (Wertobergrenze). Vertriebskosten, Forschung und Gewinnzuschlag sind verboten. Weil Material und Löhne schon als Aufwand gebucht sind, gleicht das Ertragskonto „andere aktivierte Eigenleistungen“ diesen Aufwand aus.",
     "achten": [
      "1. Materialeinzelkosten + Materialgemeinkosten (Zuschlag auf die Materialeinzelkosten).",
      "2. + Fertigungseinzelkosten (Löhne) + Fertigungsgemeinkosten (Zuschlag auf die Löhne).",
      "3. + Sondereinzelkosten der Fertigung (Konstruktionspläne, Modelle, Architekt) – immer netto.",
      "4. = Wertuntergrenze. Wahlweise + allgemeine Verwaltungskosten = Wertobergrenze.",
      "5. Buchen: Anlagekonto an „andere aktivierte Eigenleistungen“; nicht fertig am Stichtag = „Anlagen im Bau“."
     ],
     "fallen": [
      "Vertriebskosten und Gewinnzuschlag nie einrechnen – auch nicht bei der Wertobergrenze.",
      "„Niedrigster Wert“ = Wertuntergrenze (ohne Verwaltungskosten). „Höchster Wert“ = Wertobergrenze.",
      "Steuerlich müssen die Verwaltungskosten genauso behandelt werden wie in der Handelsbilanz (§ 6 Abs. 1 Nr. 1b EStG).",
      "Wird eine Fremdleistung per Bank bezahlt, steht im Buchungssatz Bank – nicht Verbindlichkeiten. In der Mitschrift stand bei den Übungen 7, 8 und 10 „Verbindlichkeiten aLuL“; dadurch stimmt auch die Bilanzauswirkung nicht.",
      "Außenanlagen (Wege, Parkplätze, Pflanzungen) sind eigene Wirtschaftsgüter mit eigener Nutzungsdauer – nicht Grund und Boden und nicht Gebäude.",
      "Erst addieren, dann runden: In der Mitschrift zu Übung 9 steht 383.466 €, richtig ist 389.466 €."
     ],
     "pruefung": "hoch",
     "pruefungText": "Herstellungskosten-Schemata mit Wertunter- und Wertobergrenze und dem Buchungssatz über „andere aktivierte Eigenleistungen“ sind typische Aufgaben in Klassenarbeiten und in der Abschlussprüfung.",
     "loesungen": [
      {
       "titel": "Test 3: Parkplatz in Eigenleistung",
       "aufgabe": "Zugekauftes Material 2.500 € + USt (auf Ziel), Material aus dem Lager 3.500 €, 60 Stunden zu 18 €, Materialgemeinkosten 20 %, Fertigungsgemeinkosten 60 %. a) Niedrigste handelsrechtliche Herstellungskosten? b) Buchung mit Gewinn- und Bilanzauswirkung.",
       "loesung": "**a)**\n- Materialeinzelkosten: 2.500 € + 3.500 € = 6.000 €\n- + Materialgemeinkosten 20 %: 1.200 €\n- + Fertigungslöhne 60 × 18 €: 1.080 €\n- + Fertigungsgemeinkosten 60 %: 648 €\n- = **Herstellungskosten (Wertuntergrenze) 8.928 €**\n**b)** Außenanlagen 8.928 € und Vorsteuer 475 € an Verbindlichkeiten aLuL 2.975 € und andere aktivierte Eigenleistungen 6.428 €.\nGewinn +6.428 € (der Aufwand für Lagermaterial, Löhne und Gemeinkosten wird ausgeglichen), Bilanzverlängerung 9.403 €."
      },
      {
       "titel": "Beispiel: Spezialmaschine (niedrigster Wert)",
       "aufgabe": "Material 40.000 €, Materialgemeinkosten 25 %, Fertigungslöhne 60.000 €, Fertigungsgemeinkosten 260 %, Konstruktionspläne 10.000 €, Verwaltung 10 %, Vertrieb 6 %.",
       "loesung": "- 40.000 € + 10.000 € + 60.000 € + 156.000 € + 10.000 €\n- = **Wertuntergrenze 276.000 €** (Verwaltung ist Wahlrecht, Vertrieb verboten)\nBuchung: Maschinen 276.000 € an andere aktivierte Eigenleistungen 276.000 €. Gewinn +276.000 €, Bilanzverlängerung (Maschinen und Eigenkapital)."
      },
      {
       "titel": "Beispiel: Werkzeugmaschine – Anlagen im Bau",
       "aufgabe": "Material 40.000 €, Fertigungslöhne 90.000 €, Konstruktion 20.000 €. Zuschläge: Material 20 %, Fertigung 140 %, Verwaltung 10 %, Vertrieb 5 %. Am Stichtag nicht fertig, Wertobergrenze. Später: fertig am 30.03.26, Herstellungskosten insgesamt 400.000 €.",
       "loesung": "- 40.000 € + 8.000 € + 90.000 € + 126.000 € + 20.000 € = 284.000 €\n- + Verwaltung 10 %: 28.400 €\n- = **Wertobergrenze 312.400 €** (Vertrieb nie)\n31.12.25: Anlagen im Bau 312.400 € an andere aktivierte Eigenleistungen 312.400 €. Gewinn +312.400 €.\n30.03.26: Maschinen 400.000 € an Anlagen im Bau 312.400 € und andere aktivierte Eigenleistungen 87.600 €. Gewinn 2026 +87.600 €."
      },
      {
       "titel": "Übung 6: Maschine – Gewinn so niedrig wie möglich",
       "aufgabe": "Material 22.000 €, Materialgemeinkosten 14.000 €, Fertigungslöhne 86.000 €, Fertigungsgemeinkosten 46.000 €, Sondereinzelkosten 4.500 €, Verwaltung 2.000 €.",
       "loesung": "- 22.000 € + 14.000 € + 86.000 € + 46.000 € + 4.500 €\n- = **Wertuntergrenze 172.500 €** (die Verwaltungskosten bleiben weg)\nBuchung: Maschinen 172.500 € an andere aktivierte Eigenleistungen 172.500 €. Gewinn und Bilanzsumme +172.500 €."
      },
      {
       "titel": "Übung 7: Spezialdrehbank mit Ingenieurbüro",
       "aufgabe": "Material 60.000 €, Materialgemeinkosten 6.600 €, Fertigungslöhne 38.500 €, Fertigungsgemeinkosten 64.800 €, Ingenieurbüro 23.800 € inkl. USt (per Bank), Verwaltung 1.240 €, Gewinnzuschlag 15 %, Vertrieb 450 €.",
       "loesung": "- 60.000 € + 6.600 € + 38.500 € + 64.800 € + 20.000 € (Ingenieurbüro netto)\n- = **niedrigster Wert 189.900 €** – in Handels- und Steuerbilanz gleich (Verwaltung Wahlrecht, Gewinn und Vertrieb verboten)\nBuchung: Maschinen 189.900 € und Vorsteuer 3.800 € an andere aktivierte Eigenleistungen 169.900 € und **Bank** 23.800 €.\nGewinn +169.900 €, Bilanzsumme +169.900 €.",
       "hinweis": "Die Mitschrift bucht „Verbindlichkeiten aLuL 23.800 €“ und kommt so auf 193.700 € Bilanzauswirkung. Das Ingenieurbüro wurde aber per Bank bezahlt."
      },
      {
       "titel": "Übung 8: Lackiergerät",
       "aufgabe": "Material 48.000 € + USt (Bank), Fertigungslöhne 84.500 €, Fertigungsgemeinkosten 124.200 €, Verwaltung 2.400 €, Pläne aus dem eigenen Konstruktionsbüro 22.200 €, Materialgemeinkosten 13.700 €. Niedrigste HK?",
       "loesung": "- 48.000 € + 13.700 € + 84.500 € + 124.200 € + 22.200 €\n- = **Wertuntergrenze 292.600 €**\nBuchung: Maschinen 292.600 € und Vorsteuer 9.120 € an andere aktivierte Eigenleistungen 244.600 € und **Bank** 57.120 €.\nGewinn +244.600 €, Bilanzsumme +244.600 €.",
       "hinweis": "Auch hier wurde per Bank bezahlt – in der Mitschrift steht „Verbindlichkeiten“, daher stimmt die Bilanzauswirkung von 301.720 € nicht."
      },
      {
       "titel": "Übung 9: Außenanlagen der Landschaftsgärtnerei",
       "aufgabe": "Material aus dem Lager 68.400 €, Pflanzen 36.000 €, Fertigungslöhne 116.400 €. Zuschläge: Material 10 %, Fertigung 120 %, Verwaltung 5 %. Handelsrechtlich werden die Verwaltungskosten einbezogen. Steuerlicher Wert?",
       "loesung": "- Materialeinzelkosten: 68.400 € + 36.000 € = 104.400 €\n- + Materialgemeinkosten 10 %: 10.440 €\n- + Fertigungslöhne: 116.400 €\n- + Fertigungsgemeinkosten 120 %: 139.680 €\n- = 370.920 €\n- + Verwaltung 5 %: 18.546 €\n- = **389.466 €** – steuerlich genauso wie in der Handelsbilanz (§ 6 Abs. 1 Nr. 1b EStG)\nBuchung: Außenanlagen 389.466 € an andere aktivierte Eigenleistungen 389.466 €. Gewinn und Bilanzsumme +389.466 €.",
       "hinweis": "Mitschrift: 370.920 € + 18.546 € wurde als 383.466 € addiert – richtig sind 389.466 €."
      },
      {
       "titel": "Übung 10: Bürogebäude über zwei Jahre",
       "aufgabe": "2025: Fertigungslöhne 96.800 €, Fertigungsgemeinkosten 140 %, Material 125.000 €, Materialgemeinkosten 15 %, Architekt 30.000 € + USt (Bank). Fertig im September 2026 mit weiteren Fertigungslöhnen 74.000 €, Fertigungsgemeinkosten 43.500 € und Fremdleistungen 198.400 € + USt (Bank).",
       "loesung": "**31.12.25**\n- 125.000 € + 18.750 € + 96.800 € + 135.520 € + 30.000 € = **406.070 €**\n- Anlagen im Bau 406.070 € und Vorsteuer 5.700 € an andere aktivierte Eigenleistungen 376.070 € und Bank 35.700 €\n- Gewinn +376.070 €, Bilanzsumme +376.070 €\n**Fertigstellung 2026**\n- 74.000 € + 43.500 € + 198.400 € = 315.900 € → Herstellungskosten gesamt **721.970 €**\n- Geschäftsbauten 721.970 € und Vorsteuer 37.696 € an Anlagen im Bau 406.070 €, andere aktivierte Eigenleistungen 117.500 € und Bank 236.096 €\n- Gewinn 2026 +117.500 €",
       "hinweis": "Für Profis: Erhält ein Bauunternehmen selbst Bauleistungen, schuldet es oft die Umsatzsteuer nach § 13b UStG. Die Aufgabe rechnet vereinfacht mit Vorsteuer."
      }
     ],
     "quelle": "Mitschrift LF 10"
    },
    "Abschreibung, Teilwert und Zuschreibung": {
     "ueberblick": "Abnutzbare Anlagegüter werden planmäßig abgeschrieben. Sinkt der Wert stärker, prüft man, ob die Wertminderung dauerhaft ist: Liegt der Teilwert unter dem Buchwert, den das Gut nach der halben Restnutzungsdauer hätte? Dann muss man handelsrechtlich außerplanmäßig abschreiben, steuerlich darf man auf den Teilwert gehen. Fällt der Grund später weg, wird zugeschrieben – höchstens bis zu den fortgeführten Anschaffungskosten.",
     "achten": [
      "1. Vorläufiger Buchwert am Stichtag = Anschaffungskosten − bisherige AfA (inklusive AfA des laufenden Jahres).",
      "2. Restnutzungsdauer bestimmen und halbieren.",
      "3. Planmäßiger Restbuchwert nach der halben Restnutzungsdauer berechnen.",
      "4. Vergleich: Teilwert kleiner? → dauerhaft → Handelsbilanz Pflicht, Steuerbilanz Wahlrecht. Teilwert größer? → vorübergehend → keine Abschreibung.",
      "5. Folgejahre: AfA = neuer Buchwert : Restnutzungsdauer. Zuschreibung höchstens bis zum Buchwert ohne außerplanmäßige Abschreibung."
     ],
     "fallen": [
      "Die AfA des laufenden Jahres zuerst buchen, dann die außerplanmäßige Abschreibung vom vorläufigen Buchwert berechnen.",
      "Die Restnutzungsdauer zählt ab dem Stichtag – nicht ab der Anschaffung.",
      "Zuschreibung nicht bis zum Marktwert, wenn dieser über den fortgeführten Anschaffungskosten liegt (Übung 14: Wert 27.000 €, Zuschreibung nur bis 24.000 €).",
      "Vorübergehende Wertminderung beim Sachanlagevermögen: In der Handelsbilanz verboten – anders als im Umlaufvermögen.",
      "Konten: planmäßige AfA und außerplanmäßige Abschreibung getrennt buchen; die Zuschreibung ist ein Ertrag."
     ],
     "pruefung": "hoch",
     "pruefungText": "Teilwertabschreibung mit Prüfung der halben Restnutzungsdauer und spätere Zuschreibung ist eine der häufigsten Rechenaufgaben zum Jahresabschluss.",
     "loesungen": [
      {
       "titel": "Beispiel: Maschine 48.000 € (Teilwert und Zuschreibung)",
       "aufgabe": "AK 48.000 € (Januar 23), Nutzungsdauer 8 Jahre. Im Jahr 24 sinkt der Wert auf 15.000 €. 2026 steigt er wieder auf 19.000 €.",
       "loesung": "**31.12.24**\n- Vorläufiger Buchwert: 48.000 € − 2 × 6.000 € = 36.000 €\n- Restnutzungsdauer 6 Jahre, halb = 3 Jahre → planmäßig 36.000 € − 3 × 6.000 € = 18.000 €\n- 15.000 € < 18.000 € → **dauerhaft**\n- AfA 6.000 € und außerplanmäßige Abschreibung 21.000 € an Maschinen → Buchwert 15.000 €; Gewinn −27.000 €. Handelsbilanz Pflicht, Steuerbilanz Wahlrecht.\n**2025**: AfA 15.000 € : 6 = 2.500 € → Buchwert 12.500 €\n**31.12.26**\n- Buchwert nach AfA: 10.000 €\n- Fortgeführte AK: 48.000 € − 4 × 6.000 € = 24.000 €\n- Zuschreibung auf 19.000 € (unter 24.000 €): **9.000 €** – Maschinen an Erträge aus Zuschreibungen\n- Gewinn 2026: −2.500 € + 9.000 € = +6.500 €"
      },
      {
       "titel": "Übung 11: EDV-Anlage",
       "aufgabe": "AK 21.000 € (Januar 23), Nutzungsdauer 5 Jahre. Im Jahr 25 sinkt der Wert auf a) 2.000 €, b) 7.000 €.",
       "loesung": "- AfA 4.200 € pro Jahr; vorläufiger Buchwert 31.12.25: 21.000 € − 3 × 4.200 € = 8.400 €\n- Restnutzungsdauer 2 Jahre, halb = 1 Jahr → planmäßig 4.200 €\n- **a)** 2.000 € < 4.200 € → dauerhaft. AfA 4.200 € und außerplanmäßige Abschreibung 6.400 € → Buchwert 2.000 €. Gewinn −10.600 € in Handels- und Steuerbilanz.\n- **b)** 7.000 € > 4.200 € → nicht dauerhaft. Nur AfA 4.200 € → Buchwert 4.200 €. Gewinn −4.200 €."
      },
      {
       "titel": "Übung 12: Lkw",
       "aufgabe": "AK 250.000 € (15.01.18), Nutzungsdauer 10 Jahre. Im Jahr 24 sinkt der Wert auf 30.000 €.",
       "loesung": "- AfA 25.000 € pro Jahr; vorläufiger Buchwert 31.12.24: 250.000 € − 7 × 25.000 € = 75.000 €\n- Restnutzungsdauer 3 Jahre, halb = 1,5 Jahre → planmäßig 75.000 € − 37.500 € = 37.500 €\n- 30.000 € < 37.500 € → dauerhaft: AfA 25.000 € und außerplanmäßige Abschreibung 45.000 € → **Buchwert 31.12.24: 30.000 €**, Gewinn −70.000 €\n- 2025: AfA 30.000 € : 3 = 10.000 € → **Buchwert 31.12.25: 20.000 €**, Gewinn −10.000 €"
      },
      {
       "titel": "Übung 13: Maschine 43.000 €",
       "aufgabe": "AK 43.000 € (Januar 22), Nutzungsdauer 10 Jahre. Im Jahr 23 sinkt der Teilwert auf 12.000 €. a) dauerhaft? b) Buchung 31.12.23 c) AfA 2024 d) 2025 steigt der Wert auf 15.000 €.",
       "loesung": "- **a)** Vorläufiger Buchwert 31.12.23: 43.000 € − 2 × 4.300 € = 34.400 €. Restnutzungsdauer 8, halb 4 → planmäßig 17.200 €. 12.000 € < 17.200 € → **dauerhaft**.\n- **b)** AfA 4.300 € und außerplanmäßige Abschreibung 22.400 € → Buchwert 12.000 €. Gewinn −26.700 €.\n- **c)** AfA 2024: 12.000 € : 8 = 1.500 € → Buchwert 10.500 €.\n- **d)** AfA 2025: 1.500 € → 9.000 €. Fortgeführte AK: 43.000 € − 4 × 4.300 € = 25.800 €. Zuschreibung auf 15.000 €: **6.000 €**. Buchwert 31.12.25: 15.000 €. Gewinn 2025: +4.500 €."
      },
      {
       "titel": "Übung 14: Maschine einer GmbH",
       "aufgabe": "AK 64.000 € (Januar 21), Nutzungsdauer 8 Jahre. 2023 sinkt der Wert auf 15.000 €. 2025 fällt der Grund weg, der Wert steigt auf 27.000 €.",
       "loesung": "- 31.12.23: vorläufiger Buchwert 40.000 €; Restnutzungsdauer 5, halb 2,5 → planmäßig 20.000 €; 15.000 € < 20.000 € → dauerhaft. AfA 8.000 € und außerplanmäßige Abschreibung 25.000 € → **Buchwert 15.000 €**, Gewinn −33.000 €.\n- 31.12.24: AfA 15.000 € : 5 = 3.000 € → **Buchwert 12.000 €**, Gewinn −3.000 €.\n- 31.12.25: AfA 3.000 € → 9.000 €. Fortgeführte AK: 64.000 € − 5 × 8.000 € = 24.000 €. Der Wert von 27.000 € liegt darüber → Zuschreibung nur bis 24.000 €: **15.000 €**. **Buchwert 24.000 €**, Gewinn +12.000 €."
      }
     ],
     "quelle": "Mitschrift LF 10"
    },
    "Zeitliche Abgrenzung": {
     "ueberblick": "Wer bilanziert, ordnet Aufwand und Ertrag dem Jahr zu, zu dem sie wirtschaftlich gehören. Fließt das Geld vor dem Stichtag, die Leistung kommt aber danach, bildet man einen Rechnungsabgrenzungsposten (transitorisch: aktiv bei Ausgaben, passiv bei Einnahmen). Fließt das Geld erst nach dem Stichtag, gehört der Vorgang aber ins alte Jahr, bucht man eine sonstige Forderung oder sonstige Verbindlichkeit (antizipativ).",
     "achten": [
      "1. Zeitraum der Leistung bestimmen und den Betrag pro Monat ausrechnen.",
      "2. Welcher Teil gehört ins alte Jahr, welcher ins neue?",
      "3. Geld schon geflossen? Ausgabe → ARAP, Einnahme → PRAP. Geld fließt erst später? Ertrag → sonstige Forderung, Aufwand → sonstige Verbindlichkeit.",
      "4. Buchungssätze für das alte Jahr (Stichtag) und für das neue Jahr (Auflösung oder Zahlung) angeben.",
      "5. Zu jeder Buchung Gewinn- und Bilanzauswirkung nennen."
     ],
     "fallen": [
      "Merksatz: ARAP = „Ausgabe jetzt, Aufwand später“. PRAP = „Einnahme jetzt, Ertrag später“.",
      "Sonstige Forderung/Verbindlichkeit: „Ertrag/Aufwand jetzt, Zahlung später“.",
      "Die Vorsteuer wird nicht abgegrenzt – sie ist mit Rechnung und Zahlung sofort abziehbar.",
      "Steuerlich darf der RAP bei Beträgen bis 800 € wegfallen (§ 5 Abs. 5 Satz 2 EStG) – nur einheitlich für alle Fälle.",
      "Monate sauber zählen: Dezember bis Februar sind 3 Monate, April bis Dezember 9 Monate."
     ],
     "pruefung": "hoch",
     "pruefungText": "Zeitliche Abgrenzung mit Buchungen zum Stichtag und im Folgejahr gehört zu fast jeder Klausur und Abschlussprüfung im Rechnungswesen.",
     "loesungen": [
      {
       "titel": "Beispiele aus dem Skript",
       "aufgabe": "a) Kfz-Versicherung 1.800 € für 2026, bezahlt am 18.12.25. b) Spedition erhält am 30.11.25 Zinsen 5.700 € für ein Vierteljahr im Voraus. c) Miete 1.800 € für 01.11.25–30.04.26, Eingang im Januar 2026. d) Pacht 3.600 € für Oktober 25 bis März 26, Zahlung am 01.04.26.",
       "loesung": "- **a)** 18.12.: Kfz-Versicherung 1.800 € an Bank. 31.12.: **ARAP 1.800 €** an Kfz-Versicherung. Gewinn 2025: 0 €; 2026 Auflösung: Kfz-Versicherung an ARAP, Gewinn −1.800 €.\n- **b)** 1.900 € pro Monat, Dezember gehört zu 2025. 30.11.: Bank an Zinserträge 5.700 €. 31.12.: Zinserträge an **PRAP 3.800 €**. Gewinn 2025 +1.900 €, 2026 +3.800 €.\n- **c)** 300 € pro Monat, November und Dezember = 600 €. 31.12.: **sonstige Vermögensgegenstände 600 €** an Mieterträge. Januar: Bank 1.800 € an sonstige Vermögensgegenstände 600 € und Mieterträge 1.200 €.\n- **d)** 600 € pro Monat, Oktober bis Dezember = 1.800 €. 31.12.: Pachtaufwand an **sonstige Verbindlichkeiten 1.800 €**. 01.04.26: sonstige Verbindlichkeiten 1.800 € und Pachtaufwand 1.800 € an Bank 3.600 €."
      },
      {
       "titel": "Übung 1 und 2: Vorauszahlungen",
       "aufgabe": "1) Zinsen 800 € für Dezember 25 bis März 26, im Dezember im Voraus bezahlt. 2) Versicherung 6.000 € für Dezember bis Mai, bezahlt im November 2025.",
       "loesung": "- **1)** 200 € pro Monat. Dezember: Zinsaufwand 800 € an Bank. 31.12.: **ARAP 600 €** an Zinsaufwand. Gewinn 2025 −200 €, 2026 −600 €.\n- **2)** 1.000 € pro Monat. November: Versicherungen 6.000 € an Bank. 31.12.: **ARAP 5.000 €** an Versicherungen. Gewinn 2025 −1.000 €, 2026 −5.000 €."
      },
      {
       "titel": "Übung 3 und 4: Zinsen aus Darlehen",
       "aufgabe": "3) Darlehen 15.000 € ab 01.08.25 zu 4 %, Zinsen vierteljährlich im Voraus; am 02.11.25 kommt die Zahlung für das zweite Vierteljahr. 4) Darlehen 20.000 € ab 01.08.25 zu 6 %, Zinsen monatlich nachträglich zum Monatsersten.",
       "loesung": "- **3)** 15.000 € × 4 % = 600 € im Jahr = 50 € pro Monat; zweites Vierteljahr = November bis Januar = 150 €. 02.11.: Bank an Zinserträge 150 €. 31.12.: Zinserträge an **PRAP 50 €**. Gewinn 2025 +100 €, 2026 +50 €.\n- **4)** 20.000 € × 6 % : 12 = 100 € pro Monat. Die Dezemberzinsen kommen im Januar: 31.12.: **sonstige Vermögensgegenstände 100 €** an Zinserträge. Januar: Bank an sonstige Vermögensgegenstände 100 €. Gewinn 2025 +100 €, 2026 0 €.",
       "hinweis": "Steuerlich dürfte der PRAP von 50 € wegfallen (§ 5 Abs. 5 Satz 2 EStG), handelsrechtlich nicht."
      },
      {
       "titel": "Übung 5: Zinsen nachträglich",
       "aufgabe": "Darlehen 40.000 €, jährliche Zinsen 1.800 €, nächste Zahlung am 31.03.26.",
       "loesung": "- 1.800 € : 12 = 150 € pro Monat; April bis Dezember 2025 = 9 Monate = 1.350 €\n- 31.12.25: Zinsaufwand an **sonstige Verbindlichkeiten 1.350 €** – Gewinn −1.350 €, Bilanzverlängerung\n- 31.03.26: sonstige Verbindlichkeiten 1.350 € und Zinsaufwand 450 € an Bank 1.800 € – Gewinn 2026 −450 €"
      },
      {
       "titel": "Übung 6: Miete im Voraus bezahlt",
       "aufgabe": "Die Dezember- und Januarmiete von 2.000 € + USt wurde Ende Dezember per Bank bezahlt. Eine ordnungsgemäße Rechnung liegt vor.",
       "loesung": "Annahme: 2.000 € für beide Monate, also 1.000 € pro Monat.\n- Ende Dezember: Mietaufwand 2.000 € und Vorsteuer 380 € an Bank 2.380 €\n- 31.12.: **ARAP 1.000 €** an Mietaufwand – Gewinn 2025 −1.000 €\n- 2026: Mietaufwand an ARAP 1.000 € – Gewinn 2026 −1.000 €\n- Die Vorsteuer bleibt komplett im Dezember (Rechnung und Zahlung liegen vor).",
       "hinweis": "Ist mit 2.000 € die Miete je Monat gemeint, ist der ARAP 2.000 € groß (und die Vorsteuer 760 €). Steuerlich ist der ARAP in beiden Fällen Pflicht, weil der Betrag über 800 € liegt."
      }
     ],
     "quelle": "Mitschrift LF 10"
    }
   }
  },
  {
   "id": "sk",
   "nummer": 90,
   "titel": "Recht und Arbeitsrecht",
   "beschreibung": "Rechtsgrundlagen, Arbeitsvertrag, Arbeitsschutz, Mutterschutz und Kündigung.",
   "farbe": "#b2364f",
   "lernziele": [
    "Ich kann Geschäftsfähigkeit und Formvorschriften erklären.",
    "Ich kenne Arbeitszeit-, Pausen- und Urlaubsregeln.",
    "Ich kann die Schutzfristen im Mutterschutz berechnen.",
    "Ich kenne Kündigungsfristen und den Kündigungsschutz."
   ],
   "themen": [],
   "karten": [
    {
     "vorne": "Was bedeutet „rechtsfähig“, und ab wann ist man es?",
     "hinten": "Man kann Rechte und Pflichten haben. Jeder Mensch ist es ab der vollendeten Geburt (§ 1 BGB), eine GmbH als juristische Person ebenfalls."
    },
    {
     "vorne": "Wie geht das Eigentum auf den Käufer über?",
     "hinten": "Bewegliche Sachen: Einigung und Übergabe (§ 929 BGB). Grundstücke: Auflassung vor dem Notar und Eintragung im Grundbuch (§§ 873, 925 BGB)."
    },
    {
     "vorne": "Die drei Stufen der Geschäftsfähigkeit",
     "hinten": "Unter 7 Jahren geschäftsunfähig (nichtig), 7 bis 17 beschränkt geschäftsfähig (Eltern müssen zustimmen), ab 18 voll geschäftsfähig (§§ 104 bis 106 BGB)."
    },
    {
     "vorne": "Was besagt der Taschengeldparagraph?",
     "hinten": "Zahlt ein Minderjähriger mit seinem Taschengeld sofort, ist der Kauf von Anfang an wirksam (§ 110 BGB)."
    },
    {
     "vorne": "Welche Formvorschriften musst du kennen?",
     "hinten": "Grundstückskauf: Notar (§ 311b). Bürgschaft: schriftlich (§ 766). Mietvertrag über 1 Jahr: soll schriftlich sein, sonst unbefristet (§ 550). Verstoß: nichtig (§ 125 BGB)."
    },
    {
     "vorne": "Anfechtung: Gründe, Fristen, Folge",
     "hinten": "Irrtum: sofort (§§ 119, 121). Täuschung oder Drohung: 1 Jahr (§§ 123, 124). Folge: Das Geschäft ist von Anfang an nichtig (§ 142 BGB)."
    },
    {
     "vorne": "Was verbietet das AGG, und was bekommt, wer diskriminiert wurde?",
     "hinten": "Benachteiligung wegen Herkunft, Geschlecht, Religion, Behinderung, Alter oder sexueller Identität. Es gibt Schadensersatz und Entschädigung, aber keinen Anspruch auf die Stelle (§ 15 AGG)."
    },
    {
     "vorne": "Wie ist der Arbeitsvertrag zu dokumentieren?",
     "hinten": "Er gilt auch mündlich. Die wichtigsten Bedingungen muss der Arbeitgeber schriftlich aushändigen (§ 2 NachwG). Sonst droht ein Bußgeld bis 2.000 € (§ 4 NachwG)."
    },
    {
     "vorne": "Befristung: Wann ist sie zulässig?",
     "hinten": "Mit sachlichem Grund, oder ohne Grund höchstens 2 Jahre mit höchstens drei Verlängerungen. Schriftform nötig. Ist sie ungültig, gilt der Vertrag als unbefristet (§§ 14, 16 TzBfG)."
    },
    {
     "vorne": "Arbeitszeit, Pausen und Ruhezeit",
     "hinten": "8 Stunden täglich (bis 10 Stunden bei Durchschnitt 8). Pause: über 6 Stunden 30 Minuten, über 9 Stunden 45 Minuten. Nach Feierabend 11 Stunden Ruhe (§§ 3 bis 5 ArbZG)."
    },
    {
     "vorne": "Wie viel Urlaub gibt es mindestens?",
     "hinten": "24 Werktage (Montag bis Samstag), das sind 20 Tage bei der 5-Tage-Woche. Voller Anspruch nach 6 Monaten Wartezeit, davor 1/12 je vollem Monat (§§ 3 bis 5 BUrlG)."
    },
    {
     "vorne": "Was gilt bei Krankheit?",
     "hinten": "Lohn bis zu 6 Wochen vom Arbeitgeber, nach 4 Wochen im Betrieb. Sofort krankmelden, Krankschreibung bei mehr als 3 Kalendertagen. Danach Krankengeld (§§ 3, 5 EntgFG, § 44 SGB V)."
    },
    {
     "vorne": "Mutterschutz: Fristen, Verbote und Geld",
     "hinten": "6 Wochen vor und 8 Wochen nach der Geburt (12 bei Früh- oder Mehrlingsgeburt). Kein Nachtdienst, kein Sonntag, nichts Gefährliches. Kündigungsverbot bis 4 Monate nach der Geburt. Mutterschaftsgeld höchstens 13 € am Tag (§§ 3 bis 20 MuSchG)."
    },
    {
     "vorne": "Kündigung: Form, Fristen, Klage",
     "hinten": "Schriftlich mit Unterschrift (§ 623 BGB). Normal 4 Wochen zum 15. oder Monatsende, in der Probezeit 2 Wochen (§ 622). Fristlos nur aus wichtigem Grund binnen 2 Wochen (§ 626). Klagefrist 3 Wochen (§ 4 KSchG)."
    },
    {
     "vorne": "Wann gilt der Kündigungsschutz, und welche Gründe gibt es?",
     "hinten": "Nach mehr als 6 Monaten in Betrieben mit mehr als 10 Arbeitnehmern (§§ 1, 23 KSchG). Gründe: Person (z. B. lange Krankheit), Verhalten (z. B. ständiges Zuspätkommen) oder Betrieb (z. B. Auftragsmangel)."
    },
    {
     "vorne": "Wer zählt zu den Arbeitnehmern (BetrVG)?",
     "hinten": "Arbeiter, Angestellte und Auszubildende (§ 5 Abs. 1). Nicht dazu gehören GmbH-Geschäftsführer, Gesellschafter und leitende Angestellte mit Prokura (§ 5 Abs. 2 und 3)."
    },
    {
     "vorne": "Wahlzeiten: Betriebsrat und JAV",
     "hinten": "BR: alle 4 Jahre, 1. März bis 31. Mai. JAV: alle 2 Jahre, 1. Oktober bis 30. November (§§ 13, 64 BetrVG). Außerhalb ist eine Wahl möglich, z. B. wenn noch kein BR besteht."
    },
    {
     "vorne": "Größe des Betriebsrats",
     "hinten": "5 bis 20 wahlberechtigte AN: 1 Mitglied; 21 bis 50: 3; 51 bis 100: 5; 101 bis 200: 7 (§ 9 BetrVG). Beispiel: 30 AN ergeben 3 Mitglieder."
    },
    {
     "vorne": "Betriebsausschuss und Wirtschaftsausschuss",
     "hinten": "Betriebsausschuss (§ 27): ab 9 BR-Mitgliedern, führt die laufenden Geschäfte. Wirtschaftsausschuss (§ 106): ab mehr als 100 ständig beschäftigten AN, 3 bis 7 Mitglieder."
    },
    {
     "vorne": "Wer wählt die JAV, wer kann gewählt werden?",
     "hinten": "Wählen: Jugendliche unter 18 und Auszubildende unter 25. Gewählt werden: alle Arbeitnehmer unter 25 (§ 61 BetrVG)."
    },
    {
     "vorne": "Mitbestimmung, Zustimmung, Information: Was ist am stärksten?",
     "hinten": "Die Mitbestimmung, z. B. bei Arbeitszeit, Pausen und Urlaub (§ 87): ohne Zustimmung keine Maßnahme. Schwächer sind Zustimmung/Widerspruch, am schwächsten Information und Beratung."
    },
    {
     "vorne": "Betriebsrat und Kündigung",
     "hinten": "Anhörung vor jeder Kündigung (§ 102). Frist: 1 Woche (ordentlich), 3 Tage (außerordentlich). Ohne Anhörung ist die Kündigung unwirksam."
    },
    {
     "vorne": "Betriebsvereinbarung",
     "hinten": "Schriftlicher Vertrag zwischen AG und BR, gilt unmittelbar für alle AN des Betriebs (§ 77). Tarifübliche Löhne dürfen darin nicht geregelt werden."
    },
    {
     "vorne": "Betriebsrat und Streik",
     "hinten": "Der BR darf nicht streiken (§ 74 BetrVG) und muss ernsthaft verhandeln. Streiks sind Sache der Gewerkschaft."
    },
    {
     "vorne": "Kündigungsschutzklage",
     "hinten": "Innerhalb von 3 Wochen nach Zugang der Kündigung beim Arbeitsgericht (§ 4 KSchG). Gewinnt der AN, wird er weiterbeschäftigt."
    },
    {
     "vorne": "Was ist ein Streik?",
     "hinten": "Eine planmäßig durchgeführte Arbeitsniederlegung mehrerer Arbeitnehmer mit tarifpolitischem Ziel. Die Gewerkschaft organisiert ihn; er endet mit der Wiederaufnahme der Arbeit."
    },
    {
     "vorne": "Voraussetzungen für einen rechtmäßigen Streik",
     "hinten": "Gewerkschaft als Träger, ein tariflich regelbares Ziel, keine Friedenspflicht und Verhältnismäßigkeit (letztes Mittel, keine Vernichtung des Gegners)."
    },
    {
     "vorne": "Warnstreik",
     "hinten": "Eine kurze Arbeitsniederlegung (z. B. 30 Minuten), um Druck in den Verhandlungen zu machen. Zulässig nach Ende der Friedenspflicht."
    },
    {
     "vorne": "Aussperrung",
     "hinten": "Reaktion des Arbeitgebers. Nur als Abwehr auf einen Streik, verhältnismäßig und nicht gezielt gegen Gewerkschaftsmitglieder. Danach müssen alle wieder beschäftigt werden; das Arbeitsverhältnis ruht."
    },
    {
     "vorne": "Tarifbindung und Allgemeinverbindlichkeit",
     "hinten": "Gebunden sind nur Mitglieder der Tarifparteien (§ 3 TVG). Allgemeinverbindlich (§ 5 TVG) gilt der Tarif für alle Arbeitnehmer und Arbeitgeber der Branche."
    },
    {
     "vorne": "Tarifvertragsarten",
     "hinten": "Lohn- und Gehaltstarifvertrag: Höhe der Löhne, kurze Laufzeit (ca. 1 Jahr). Manteltarifvertrag: Arbeitszeit, Urlaub, Zuschläge, Kündigung, lange Laufzeit (3 bis 5 Jahre)."
    },
    {
     "vorne": "Aufgaben des Betriebsrats (§ 80 BetrVG)",
     "hinten": "Der Betriebsrat überwacht die Vorschriften zugunsten der Arbeitnehmer, nimmt Beschwerden entgegen und beantragt Maßnahmen beim Arbeitgeber. Er unterstützt schutzbedürftige Beschäftigte und schließt Betriebsvereinbarungen ab."
    },
    {
     "vorne": "Beschluss im Betriebsrat (§ 33 BetrVG)",
     "hinten": "Ein Beschluss braucht die Mehrheit der anwesenden Mitglieder. Der Betriebsrat ist beschlussfähig, wenn mindestens die Hälfte teilnimmt. Bei Stimmengleichheit ist der Antrag abgelehnt."
    },
    {
     "vorne": "Sprechstunde des Betriebsrats (§ 39 BetrVG)",
     "hinten": "Der Betriebsrat darf Sprechstunden während der Arbeitszeit anbieten. Zeit und Ort werden mit dem Arbeitgeber vereinbart. Wer die Sprechstunde besucht, bekommt keinen Lohnabzug."
    },
    {
     "vorne": "Einigungsstelle (§ 76 BetrVG)",
     "hinten": "Gleich viele Beisitzer von Arbeitgeber und Betriebsrat plus ein unparteiischer Vorsitzender. Ihr Spruch ersetzt bei Mitbestimmungsfragen die fehlende Einigung. Vorteil: schnell, ohne Gerichtsverfahren."
    },
    {
     "vorne": "Friedenspflicht",
     "hinten": "Während der Laufzeit eines Tarifvertrags darf keine Seite streiken oder aussperren. Ist die Laufzeit vorbei, sind Arbeitskampfmaßnahmen wieder möglich."
    },
    {
     "vorne": "Einwirkungspflicht",
     "hinten": "Die Tarifparteien müssen ihre Mitglieder dazu anhalten, den Tarifvertrag zu erfüllen. Der Staat greift nicht in Tarifverhandlungen ein (Tarifautonomie)."
    }
   ],
   "quiz": [
    {
     "frage": "Ab wann ist ein Mensch rechtsfähig, kann also Rechte und Pflichten haben?",
     "antworten": [
      "Mit 7 Jahren",
      "Mit Vollendung der Geburt",
      "Mit 18 Jahren",
      "Mit dem Schulabschluss"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Jeder Mensch ist ab der vollendeten Geburt rechtsfähig, § 1 BGB. Geschäftsfähig wird man erst später."
    },
    {
     "frage": "Ab welchem Alter ist man beschränkt geschäftsfähig?",
     "antworten": [
      "Ab 14 Jahren",
      "Ab 7 Jahren",
      "Ab 16 Jahren",
      "Ab 18 Jahren"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Unter 7 Jahren: geschäftsunfähig. Von 7 bis 17 Jahren: beschränkt geschäftsfähig, §§ 104 bis 106 BGB. Ab 18: voll."
    },
    {
     "frage": "Ein 15-Jähriger kauft sich ein Spiel und bezahlt sofort bar vom Taschengeld. Wie ist der Kauf zu beurteilen?",
     "antworten": [
      "Von Anfang an wirksam (Taschengeldparagraph)",
      "Schwebend unwirksam, die Eltern müssen zustimmen",
      "Nichtig, weil er noch nicht volljährig ist",
      "Nur wirksam, wenn der Verkäufer das Alter nicht kannte"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Wer mit Taschengeld sofort bezahlt, schließt einen von Anfang an gültigen Vertrag, § 110 BGB."
    },
    {
     "frage": "Wie muss ein Grundstückskauf beurkundet werden?",
     "antworten": [
      "Schriftlich ohne Notar",
      "Vom Notar",
      "Mündlich reicht",
      "Per E-Mail"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Ohne notarielle Beurkundung ist der Vertrag nichtig, § 311b Abs. 1 BGB. Er wird erst mit der Grundbucheintragung geheilt."
    },
    {
     "frage": "Wann muss man seine Erklärung wegen eines Irrtums (z. B. vertippt) anfechten?",
     "antworten": [
      "Innerhalb eines Jahres",
      "Sofort, nachdem man den Irrtum bemerkt hat",
      "Innerhalb von 3 Wochen",
      "Jederzeit"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Die Irrtumsanfechtung muss unverzüglich erfolgen, § 121 BGB. Bei Täuschung oder Drohung bleibt ein Jahr Zeit, § 124 BGB."
    },
    {
     "frage": "Ein Bewerber wird im Vorstellungsgespräch gefragt, ob er schwanger sei. Darf er lügen?",
     "antworten": [
      "Ja, die Frage ist unzulässig",
      "Nein, dann kann der Arbeitgeber anfechten",
      "Nur schriftlich",
      "Nur wenn er die Stelle unbedingt will"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Bei unzulässigen Fragen darf man lügen, ohne dass der Arbeitgeber anfechten kann. Bei zulässigen Fragen wäre das anders, § 123 BGB."
    },
    {
     "frage": "Wie lange darf ein Arbeitsvertrag ohne sachlichen Grund höchstens befristet werden?",
     "antworten": [
      "1 Jahr",
      "3 Jahre",
      "5 Jahre",
      "2 Jahre"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Ohne Grund höchstens 2 Jahre, mit höchstens drei Verlängerungen, und die Befristung muss schriftlich sein, § 14 TzBfG."
    },
    {
     "frage": "Ein Arbeitnehmer arbeitet 7 Stunden am Tag. Wie lang muss die Pause mindestens sein?",
     "antworten": [
      "30 Minuten",
      "15 Minuten",
      "45 Minuten",
      "60 Minuten"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Bei mehr als 6 Stunden: 30 Minuten, bei mehr als 9 Stunden: 45 Minuten, § 4 ArbZG."
    },
    {
     "frage": "Mira fängt am 1. September an (5-Tage-Woche, 20 Urlaubstage). Wie viel Urlaub hat sie im ersten Jahr?",
     "antworten": [
      "6 Tage",
      "20 Tage",
      "5 Tage",
      "7 Tage"
     ],
     "richtig": 3,
     "stufe": 3,
     "erklaerung": "Wartezeit von 6 Monaten noch nicht erfüllt: Teilurlaub 1/12 je vollem Monat. 4/12 von 20 Tagen = 6,67, aufgerundet 7 Tage, § 5 BUrlG."
    },
    {
     "frage": "Wie lange zahlt der Arbeitgeber bei Krankheit den Lohn weiter?",
     "antworten": [
      "Bis zu 6 Wochen",
      "Bis zu 4 Wochen",
      "Bis zu 3 Monate",
      "Nur 3 Tage"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Entgeltfortzahlung bis zu 6 Wochen, danach zahlt die Krankenkasse Krankengeld, § 3 EntgFG, § 44 SGB V."
    },
    {
     "frage": "Wie lange nach der Geburt darf eine Frau auf keinen Fall arbeiten (Normalfall)?",
     "antworten": [
      "6 Wochen",
      "12 Wochen",
      "4 Monate",
      "8 Wochen"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "8 Wochen nach der Geburt, bei Früh- und Mehrlingsgeburten 12 Wochen, § 3 Abs. 2 MuSchG."
    },
    {
     "frage": "Wer zahlt in den Schutzfristen vor und nach der Geburt?",
     "antworten": [
      "Krankenkasse (Mutterschaftsgeld) und Arbeitgeber (Zuschuss)",
      "Der Arbeitgeber allein",
      "Die Agentur für Arbeit",
      "Niemand"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "Die Krankenkasse zahlt höchstens 13 € am Tag, der Arbeitgeber legt bis zum Nettolohn drauf, §§ 19, 20 MuSchG."
    },
    {
     "frage": "Wie muss eine Kündigung erklärt werden?",
     "antworten": [
      "Per E-Mail",
      "Per WhatsApp",
      "Schriftlich auf Papier mit Unterschrift",
      "Mündlich"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Kündigung und Aufhebungsvertrag brauchen die Schriftform mit eigenhändiger Unterschrift, § 623 BGB."
    },
    {
     "frage": "Wie lange hat man Zeit, gegen eine Kündigung zu klagen?",
     "antworten": [
      "1 Woche",
      "4 Wochen",
      "3 Monate",
      "3 Wochen ab Erhalt"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Die Klagefrist beträgt 3 Wochen ab Zugang der Kündigung, § 4 KSchG. Danach gilt die Kündigung meist als wirksam."
    },
    {
     "frage": "Wann gilt der allgemeine Kündigungsschutz des Kündigungsschutzgesetzes?",
     "antworten": [
      "Ab dem ersten Tag in jedem Betrieb",
      "Nach 2 Jahren im Betrieb",
      "Nach mehr als 6 Monaten im Betrieb mit mehr als 10 Arbeitnehmern",
      "Nur für Betriebe mit Betriebsrat"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Voraussetzungen: länger als 6 Monate im Betrieb und mehr als 10 Arbeitnehmer, §§ 1, 23 KSchG."
    },
    {
     "frage": "Wer muss einer Kündigung eines schwerbehinderten Menschen vorher zustimmen?",
     "antworten": [
      "Das Arbeitsgericht",
      "Das Integrationsamt",
      "Die Krankenkasse",
      "Der Betriebsrat allein"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Die Zustimmung des Integrationsamts ist vor der Kündigung nötig, sobald das Arbeitsverhältnis länger als 6 Monate besteht, § 168 SGB IX."
    },
    {
     "frage": "Nach welcher Zeit wird der Betriebsrat regelmäßig neu gewählt?",
     "antworten": [
      "Alle 4 Jahre",
      "Alle 2 Jahre",
      "Alle 3 Jahre",
      "Jährlich"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Der Betriebsrat wird alle 4 Jahre gewählt (§ 13 BetrVG). Die JAV wird alle 2 Jahre gewählt (§ 64 BetrVG)."
    },
    {
     "frage": "Wie oft wird die Jugend- und Auszubildendenvertretung (JAV) regelmäßig gewählt?",
     "antworten": [
      "Alle 4 Jahre",
      "Alle 3 Jahre",
      "Jedes Jahr",
      "Alle 2 Jahre"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Die JAV wird vom 1. Oktober bis 30. November alle 2 Jahre gewählt (§ 64 BetrVG)."
    },
    {
     "frage": "Wer gehört nicht zu den Arbeitnehmern im Sinne des BetrVG?",
     "antworten": [
      "Leitende Angestellte mit Prokura",
      "Auszubildende",
      "Leiharbeitnehmer, die länger als 3 Monate eingesetzt sind",
      "Angestellte ab 16 Jahren"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Auszubildende sind Arbeitnehmer (§ 5 Abs. 1 BetrVG). Leitende Angestellte mit Prokura zählen nicht (§ 5 Abs. 3 BetrVG)."
    },
    {
     "frage": "Ein Betrieb hat 30 wahlberechtigte Arbeitnehmer. Wie viele Mitglieder hat der Betriebsrat?",
     "antworten": [
      "1",
      "5",
      "3",
      "7"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Bei 21 bis 50 wahlberechtigten Arbeitnehmern hat der Betriebsrat 3 Mitglieder (§ 9 BetrVG)."
    },
    {
     "frage": "Industrie-GmbH: 150 Angestellte, davon 3 Prokuristen. Wie viele sind wahlberechtigt zum Betriebsrat?",
     "antworten": [
      "147",
      "150",
      "132",
      "145"
     ],
     "richtig": 0,
     "stufe": 3,
     "erklaerung": "150 minus 3 Prokuristen (§ 5 Abs. 3 BetrVG) ergibt 147. Wählbar sind davon 132, weil die 15 Jugendlichen unter 18 nicht wählbar sind (§ 8 BetrVG)."
    },
    {
     "frage": "Ab wann gibt es in einem Unternehmen einen Wirtschaftsausschuss?",
     "antworten": [
      "Ab 21 Arbeitnehmern",
      "Ab mehr als 100 ständig beschäftigten Arbeitnehmern",
      "Ab 50 Arbeitnehmern",
      "Ab 9 Betriebsratsmitgliedern"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Der Wirtschaftsausschuss gibt es ab mehr als 100 ständig beschäftigten Arbeitnehmern (§ 106 BetrVG). Die Elektrofix GmbH mit 51 Arbeitnehmern hat deshalb keinen."
    },
    {
     "frage": "Wer darf bei der Wahl zur JAV wählen?",
     "antworten": [
      "Alle Arbeitnehmer ab 16 Jahren",
      "Alle Arbeitnehmer unter 25, auch Angestellte",
      "Jugendliche unter 18 und Auszubildende unter 25",
      "Nur Auszubildende mit bestandener Prüfung"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Wahlberechtigt sind Jugendliche unter 18 und Auszubildende unter 25 (§ 61 Abs. 1 BetrVG). Gewählt werden dürfen alle Arbeitnehmer unter 25 (§ 61 Abs. 2)."
    },
    {
     "frage": "Der Arbeitgeber will einem Beschäftigten kündigen. Was muss er vorher tun?",
     "antworten": [
      "Den Betriebsrat anhören",
      "Die Zustimmung des Betriebsrats einholen",
      "Den Betriebsrat erst nach der Kündigung informieren",
      "Den Betriebsrat um Erlaubnis für die Kündigung bitten"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Der Arbeitgeber muss den Betriebsrat vor jeder Kündigung anhören (§ 102 Abs. 1 BetrVG). Ohne Anhörung ist die Kündigung unwirksam."
    },
    {
     "frage": "Wie viel Zeit hat der Betriebsrat, um einer außerordentlichen Kündigung zu widersprechen?",
     "antworten": [
      "1 Woche",
      "2 Wochen",
      "1 Monat",
      "3 Tage"
     ],
     "richtig": 3,
     "stufe": 1,
     "erklaerung": "Bei einer ordentlichen Kündigung hat der Betriebsrat 1 Woche (§ 102 Abs. 2 BetrVG). Bei einer außerordentlichen Kündigung sind es nur 3 Tage."
    },
    {
     "frage": "Ein Arbeitnehmer hat eine ordentliche Kündigung erhalten. Innerhalb welcher Frist muss er Kündigungsschutzklage erheben?",
     "antworten": [
      "1 Woche nach Zugang",
      "3 Wochen nach Zugang der Kündigung",
      "3 Monate nach Zugang",
      "6 Wochen nach Zugang"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Die Klage muss innerhalb von 3 Wochen nach Zugang erhoben werden (§ 4 KSchG). Der Betriebsrat hat dagegen nur 1 Woche Zeit zum Widerspruch."
    },
    {
     "frage": "Was ist eine Betriebsvereinbarung?",
     "antworten": [
      "Ein schriftlicher Vertrag zwischen Arbeitgeber und Betriebsrat, der für alle Arbeitnehmer im Betrieb gilt",
      "Ein Tarifvertrag zwischen Gewerkschaft und Arbeitgeberverband",
      "Ein Arbeitsvertrag, der nur für Auszubildende gilt",
      "Eine mündliche Absprache zwischen Betriebsrat und Belegschaft"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Die Betriebsvereinbarung ist ein schriftlicher Vertrag (§ 77 BetrVG). Sie gilt unmittelbar und zwingend für alle Arbeitnehmer des Betriebs."
    },
    {
     "frage": "Darf der Betriebsrat zu einem Streik für höhere Löhne aufrufen?",
     "antworten": [
      "Ja, wenn die Belegschaft zustimmt",
      "Ja, wenn der Tarifvertrag abgelaufen ist",
      "Nein, der Betriebsrat muss Arbeitskampfmaßnahmen unterlassen",
      "Ja, aber nur mit Zustimmung des Arbeitgebers"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Der Betriebsrat darf nicht streiken und muss ernsthaft verhandeln (§ 74 BetrVG). Streiks sind Sache der Gewerkschaften."
    },
    {
     "frage": "Der Arbeitgeber kündigt, ohne den Betriebsrat vorher anzuhören. Was ist die Folge?",
     "antworten": [
      "Die Kündigung ist unwirksam",
      "Die Kündigung gilt nach einer Woche als erteilt",
      "Die Kündigung ist wirksam, der Betriebsrat kann nur klagen",
      "Der Arbeitnehmer muss sofort gehen"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Ohne Anhörung ist jede Kündigung unwirksam (§ 102 Abs. 1 S. 3 BetrVG)."
    },
    {
     "frage": "Welche Dachorganisation vertritt die Gewerkschaften in Deutschland?",
     "antworten": [
      "DGB",
      "BDA",
      "Gesamtmetall",
      "ver.di"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Der DGB ist die Dachorganisation der Gewerkschaften. Die BDA vertritt die Arbeitgeberverbände."
    },
    {
     "frage": "Wer ist an einen Tarifvertrag gebunden (§ 3 TVG)?",
     "antworten": [
      "Alle Arbeitnehmer des Betriebs",
      "Alle Arbeitgeber der Branche",
      "Nur die Mitglieder der Tarifvertragsparteien",
      "Alle Arbeitnehmer des Tarifgebiets"
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Gebunden sind nur Mitglieder beider Seiten (§ 3 TVG). Nur bei Allgemeinverbindlichkeit (§ 5 TVG) gilt der Tarifvertrag für alle."
    },
    {
     "frage": "Was regelt ein Manteltarifvertrag?",
     "antworten": [
      "Die Höhe der Löhne und Gehälter je Gruppe",
      "Allgemeine Arbeitsbedingungen wie Arbeitszeit, Urlaub, Zuschläge und Kündigung",
      "Nur die Friedenspflicht während der Laufzeit",
      "Die Arbeitsbedingungen eines einzelnen Betriebs"
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Der Manteltarifvertrag hat eine lange Laufzeit (oft 3 bis 5 Jahre). Die Höhe der Löhne regelt der Lohn- und Gehaltstarifvertrag mit kurzer Laufzeit."
    },
    {
     "frage": "Was bedeutet die Nachwirkung eines Tarifvertrags?",
     "antworten": [
      "Der abgelaufene Tarifvertrag gilt weiter, bis eine neue Abmachung vorliegt",
      "Der Tarifvertrag gilt nur für Gewerkschaftsmitglieder",
      "Die Friedenspflicht endet sofort mit dem Ablauf",
      "Der Arbeitgeber darf den Tarif nach Ablauf frei verlassen"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Nach § 4 Abs. 5 TVG gilt der alte Tarifvertrag weiter, bis eine neue Vereinbarung vorliegt."
    },
    {
     "frage": "Wann ist ein Streik rechtmäßig?",
     "antworten": [
      "Wenn eine Gewerkschaft ihn trägt, ein tariflich regelbares Ziel verfolgt wird und keine Friedenspflicht gilt",
      "Wenn die Belegschaft spontan zustimmt",
      "Wenn er ein politisches Ziel verfolgt, etwa gegen die Energiepolitik",
      "Wenn der Betriebsrat ihn ausruft"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Rechtmäßig ist ein Streik nur mit Gewerkschaft als Träger, tariflichem Ziel, ohne Friedenspflicht und verhältnismäßig. Der Betriebsrat darf nicht streiken (§ 74 BetrVG)."
    },
    {
     "frage": "Ein Unternehmen sperrt 500 Beschäftigte aus, obwohl nur 20 gestreikt haben. Ist das rechtmäßig?",
     "antworten": [
      "Ja, weil das Unternehmen durch den Streik Schaden nimmt",
      "Nein, die Zahl der Ausgesperrten muss etwa der Zahl der Streikenden entsprechen",
      "Ja, wenn die Aussperrung nur einen Tag dauert",
      "Ja, wenn nur Gewerkschaftsmitglieder ausgesperrt werden"
     ],
     "richtig": 1,
     "stufe": 3,
     "erklaerung": "Die Aussperrung muss verhältnismäßig sein: 500 Ausgesperrte bei 20 Streikenden ist unverhältnismäßig. Gewerkschaftsmitglieder dürfen zudem nicht gezielt ausgesperrt werden."
    },
    {
     "frage": "Was ist eine Urabstimmung?",
     "antworten": [
      "Eine Abstimmung der Gewerkschaftsmitglieder über Streik oder das Ende eines Streiks",
      "Eine Abstimmung aller Arbeitnehmer über den Arbeitsvertrag",
      "Eine Abstimmung des Betriebsrats über eine Kündigung",
      "Eine Verhandlung zwischen Gewerkschaft und Arbeitgeber vor Gericht"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Die Gewerkschaftsmitglieder stimmen über den Streik ab (meist mindestens 75 %). Das Gesetz schreibt die Urabstimmung nicht vor; das regelt die Satzung."
    },
    {
     "frage": "Im Betriebsrat stimmen bei einer Abstimmung gleich viele Mitglieder dafür und dagegen. Was gilt?",
     "antworten": [
      "Der Antrag ist angenommen.",
      "Der Antrag ist abgelehnt.",
      "Der Betriebsratsvorsitzende entscheidet allein.",
      "Die Abstimmung wird im Betrieb wiederholt."
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Bei Stimmengleichheit ist ein Antrag im Betriebsrat abgelehnt (§ 33 BetrVG, Skript IV, Kollektives Arbeitsrecht)."
    },
    {
     "frage": "Welche Aufgabe hat der Betriebsrat nach § 80 BetrVG?",
     "antworten": [
      "Er streikt, wenn der Arbeitgeber die Arbeitszeit ändert.",
      "Er wählt die Jugend- und Auszubildendenvertretung.",
      "Er überwacht, dass die Vorschriften zugunsten der Arbeitnehmer eingehalten werden.",
      "Er schließt Tarifverträge mit der Gewerkschaft ab."
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Nach § 80 BetrVG überwacht der Betriebsrat die Schutzvorschriften, nimmt Beschwerden entgegen und beantragt Maßnahmen beim Arbeitgeber (Skript IV, Kap. 1.1)."
    },
    {
     "frage": "Darf der Betriebsrat Sprechstunden für die Beschäftigten während der Arbeitszeit abhalten?",
     "antworten": [
      "Nein, nur außerhalb der Arbeitszeit.",
      "Nein, das ist nur dem Arbeitgeber erlaubt.",
      "Ja, aber die Teilnehmer müssen dafür Urlaub nehmen.",
      "Ja, Zeit und Ort werden mit dem Arbeitgeber vereinbart; wer hingeht, verliert keinen Lohn."
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Nach § 39 BetrVG dürfen Sprechstunden in der Arbeitszeit stattfinden. Für die Teilnahme gibt es keinen Lohnabzug (Skript IV, Kap. 1.1)."
    },
    {
     "frage": "Wie ist die Einigungsstelle zusammengesetzt, wenn Arbeitgeber und Betriebsrat sich nicht einigen?",
     "antworten": [
      "Gleich viele Beisitzer von Arbeitgeber und Betriebsrat sowie ein unparteiischer Vorsitzender, auf den sich beide einigen.",
      "Nur Vertreter des Arbeitgebers und ein Richter.",
      "Drei Vertreter der Gewerkschaft ohne Beisitzer.",
      "Der Betriebsratsvorsitzende allein."
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Nach § 76 BetrVG besteht die Einigungsstelle aus gleich vielen Beisitzern und einem unparteiischen Vorsitzenden. Ihr Spruch ersetzt die Einigung (Skript IV, Kollektives Arbeitsrecht)."
    },
    {
     "frage": "Während ein Tarifvertrag noch gilt: Darf die Gewerkschaft einen Streik für eine höhere Lohnforderung aufrufen?",
     "antworten": [
      "Ja, ein Streik ist jederzeit erlaubt.",
      "Ja, aber nur als Warnstreik ohne Dauer.",
      "Nur wenn der Arbeitgeber vorher ausgesperrt hat.",
      "Nein, die Friedenspflicht verbietet Arbeitskampfmaßnahmen während der Laufzeit."
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Während der Laufzeit eines Tarifvertrags gilt die Friedenspflicht: Es darf kein Streik und keine Aussperrung stattfinden (Skript IV, Arbeitskampf)."
    },
    {
     "frage": "Was bedeutet die Einwirkungspflicht der Tarifvertragsparteien?",
     "antworten": [
      "Der Staat muss Tarifverhandlungen führen.",
      "Die Parteien müssen ihre Mitglieder dazu anhalten, den Tarifvertrag einzuhalten.",
      "Der Arbeitgeber muss alle Gewerkschaftsmitglieder einstellen.",
      "Der Betriebsrat muss den Lohn in der Kanzlei festlegen."
     ],
     "richtig": 1,
     "stufe": 2,
     "erklaerung": "Die Tarifvertragsparteien müssen ihre Mitglieder zur Erfüllung des Tarifvertrags anhalten (Erfüllungs- bzw. Einwirkungspflicht, Skript IV, Kap. 2.2)."
    },
    {
     "frage": "Mit welcher Zustimmung stimmen Gewerkschaftsmitglieder meist für einen Streik (Urabstimmung)?",
     "antworten": [
      "Einfache Mehrheit (mehr als 50 %)",
      "Mindestens 75 %",
      "Mindestens 90 %",
      "Einstimmig (100 %)"
     ],
     "richtig": 1,
     "stufe": 1,
     "erklaerung": "Laut Skript IV ist die Zustimmung zu einem Streik meist mindestens 75 %. Die genauen Regeln stehen in der Satzung der Gewerkschaft (Arbeitskampf, Ablauf eines Streiks)."
    },
    {
     "frage": "Wo werden Tarifverträge öffentlich eingetragen?",
     "antworten": [
      "Im Handelsregister.",
      "Im Grundbuch.",
      "Im öffentlichen Tarifregister beim Bundesarbeitsministerium.",
      "Beim Finanzamt der Kanzlei."
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Nach §§ 6 und 8 TVG wird der Tarifvertrag im öffentlichen Tarifregister eingetragen. Der Arbeitgeber legt ihn im Betrieb aus (Skript IV, Kap. 2.2)."
    }
   ],
   "raetsel": [],
   "paragrafen": [
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 3 Abs. 1 AO",
     "text": "Steuern sind Geldzahlungen an den Staat, für die man keine direkte Gegenleistung bekommt. Der Staat finanziert damit seine Aufgaben."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 1 BGB",
     "text": "Jeder Mensch ist rechtsfähig – ab dem Moment, in dem seine Geburt vollendet ist. Rechtsfähig heißt: Man kann Rechte und Pflichten haben."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 13 Abs. 1 GmbHG",
     "text": "Eine GmbH ist eine juristische Person. Sie hat eigene Rechte und Pflichten – wie ein Mensch, nur eben als Firma."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 73 StBerG",
     "text": "Die Steuerberaterkammer ist eine Körperschaft des öffentlichen Rechts, also eine juristische Person des Staates."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 57 Abs. 3 und 4 StBerG",
     "text": "Steuerberater dürfen nebenbei z. B. lehren, Vorträge halten oder prüfen. Ein eigenes Gewerbe (z. B. ein Laden) ist ihnen grundsätzlich nicht erlaubt."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 90, § 91 BGB",
     "text": "Sachen sind nur Dinge, die man anfassen kann. Vertretbare Sachen sind austauschbar und werden nach Zahl, Maß oder Gewicht gehandelt (z. B. Geld, Mehl, Schrauben)."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 929 BGB",
     "text": "Eigentum an beweglichen Sachen geht über durch Einigung und Übergabe. Hat der Käufer die Sache schon (z. B. vorher geliehen), reicht die Einigung."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 930 BGB",
     "text": "Der Verkäufer darf die Sache auch behalten und z. B. vom neuen Eigentümer mieten. Dann ersetzt diese Abmachung die Übergabe."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 931 BGB",
     "text": "Liegt die Sache gerade bei jemand Drittem, tritt der Verkäufer seinen Anspruch auf Herausgabe an den Käufer ab. Auch das ersetzt die Übergabe."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§ 873, § 925 BGB",
     "text": "Bei Grundstücken geht Eigentum so über: Einigung vor dem Notar (Auflassung) und Eintragung im Grundbuch."
    },
    {
     "gruppe": "Recht, Personen, Sachen und Eigentum",
     "ref": "§§ 187, 188 BGB",
     "text": "Fristen berechnen: Der Tag, an dem etwas passiert, zählt nicht mit. Eine Wochenfrist endet am gleichen Wochentag, eine Monatsfrist am Tag mit der gleichen Zahl."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 104, § 105 BGB",
     "text": "Kinder unter 7 Jahren sind geschäftsunfähig. Was sie erklären, ist rechtlich ungültig (nichtig)."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 106 bis § 108 BGB",
     "text": "Von 7 bis 17 Jahren ist man beschränkt geschäftsfähig. Für Verträge braucht man die Zustimmung der Eltern – außer man hat nur Vorteile (z. B. ein Geschenk). Ohne Zustimmung hängt der Vertrag in der Luft („schwebend unwirksam“), bis die Eltern Ja oder Nein sagen."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 110 BGB",
     "text": "Taschengeldparagraph: Bezahlt ein Minderjähriger etwas sofort mit seinem Taschengeld, ist der Kauf von Anfang an gültig."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 112 BGB",
     "text": "Darf ein Minderjähriger mit Erlaubnis der Eltern und des Familiengerichts ein eigenes Geschäft führen, ist er für alles, was dazugehört, voll geschäftsfähig."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 125 BGB",
     "text": "Schreibt das Gesetz eine bestimmte Form vor (z. B. schriftlich) und wird sie nicht eingehalten, ist das Geschäft nichtig."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 311b Abs. 1 BGB",
     "text": "Ein Grundstückskauf muss vom Notar beurkundet werden. Ohne Notar ist der Vertrag ungültig – er wird aber gültig, sobald der Käufer im Grundbuch steht."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 766 BGB",
     "text": "Eine Bürgschaft muss schriftlich erklärt werden (Ausnahme: Kaufleute)."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 550 BGB",
     "text": "Ein Mietvertrag für länger als ein Jahr soll schriftlich sein. Fehlt die Schriftform, ist er trotzdem gültig – er läuft dann auf unbestimmte Zeit."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 117 BGB",
     "text": "Ein Scheingeschäft, das beide nur zum Schein abschließen, ist nichtig."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 119, § 121 BGB",
     "text": "Wer sich bei seiner Erklärung geirrt hat (z. B. vertippt oder versprochen), kann anfechten. Das muss sofort passieren, nachdem man den Irrtum bemerkt hat."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 123, § 124 BGB",
     "text": "Wer getäuscht oder bedroht wurde, kann anfechten. Dafür hat man ein Jahr Zeit."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 142 BGB",
     "text": "Nach einer wirksamen Anfechtung gilt das Geschäft als von Anfang an ungültig."
    },
    {
     "gruppe": "Rechtsgeschäfte: Wer darf was, Form und Fehler",
     "ref": "§ 10, § 11 BBiG",
     "text": "Der Ausbildungsvertrag wird zwischen Betrieb und Azubi geschlossen. Die wichtigsten Inhalte müssen vor Beginn der Ausbildung festgehalten werden (schriftlich oder elektronisch)."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "§ 611a BGB",
     "text": "Arbeitsvertrag: Der Arbeitnehmer arbeitet nach Anweisung des Arbeitgebers. Dafür zahlt der Arbeitgeber den vereinbarten Lohn."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "Art. 12 GG",
     "text": "Berufsfreiheit: Jeder darf Beruf, Arbeitsplatz und Ausbildungsstätte frei wählen."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "§ 4 Abs. 3 TVG",
     "text": "Günstigkeitsprinzip: Vom Tarifvertrag darf man nur abweichen, wenn es für den Arbeitnehmer besser ist."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "§ 77 BetrVG",
     "text": "Betriebsvereinbarungen zwischen Arbeitgeber und Betriebsrat müssen schriftlich sein und gelten dann verbindlich für alle im Betrieb."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "§ 1, § 7 AGG",
     "text": "Niemand darf im Beruf benachteiligt werden wegen Herkunft, Geschlecht, Religion, Behinderung, Alter oder sexueller Identität."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "§ 8, § 9 AGG",
     "text": "Eine unterschiedliche Behandlung ist ausnahmsweise erlaubt, wenn ein Merkmal für den Job wirklich nötig ist, sowie bei kirchlichen Arbeitgebern."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "§ 15 AGG",
     "text": "Wer diskriminiert wird, kann Schadensersatz und Entschädigung verlangen. Einen Anspruch auf die Stelle gibt es aber nicht."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "§ 670 BGB",
     "text": "Lädt ein Betrieb zum Vorstellungsgespräch ein, muss er die nötigen Kosten (z. B. Fahrtkosten) erstatten – außer er hat das vorher ausdrücklich ausgeschlossen."
    },
    {
     "gruppe": "Bewerbung und Regeln im Arbeitsrecht",
     "ref": "§ 123 BGB (Bewerbung)",
     "text": "Lügt ein Bewerber bei einer erlaubten Frage, kann der Arbeitgeber den Vertrag anfechten. Bei unerlaubten Fragen (z. B. nach einer Schwangerschaft) darf man lügen, ohne dass etwas passiert."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "§ 2 NachwG",
     "text": "Ein Arbeitsvertrag ist auch mündlich gültig. Der Arbeitgeber muss die wichtigsten Punkte aber schriftlich aushändigen: z. B. Beginn, Tätigkeit, Lohn, Arbeitszeit, Urlaub, Kündigungsfristen."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "§ 4 NachwG",
     "text": "Händigt der Arbeitgeber die Vertragsbedingungen nicht schriftlich aus, droht ein Bußgeld bis 2.000 €. Der Arbeitsvertrag bleibt trotzdem gültig."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "§ 14 TzBfG",
     "text": "Ein befristeter Vertrag braucht einen sachlichen Grund – oder er ist ohne Grund höchstens 2 Jahre lang erlaubt (mit höchstens drei Verlängerungen). Die Befristung muss schriftlich sein."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "§ 16 TzBfG",
     "text": "Ist die Befristung ungültig, gilt der Vertrag als unbefristet."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "§ 614 BGB",
     "text": "Der Lohn wird nach der Arbeit gezahlt – bei Monatslohn also am Monatsende."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "§ 106 GewO",
     "text": "Weisungsrecht: Der Arbeitgeber darf festlegen, was, wo und wann gearbeitet wird. Er muss dabei fair bleiben."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "§ 60 HGB",
     "text": "Wettbewerbsverbot: Solange man angestellt ist, darf man dem eigenen Arbeitgeber keine Konkurrenz machen."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "§ 299 StGB",
     "text": "Schmiergeld annehmen ist strafbar. In der Steuerkanzlei gilt zusätzlich eine strenge Schweigepflicht (§ 57, § 62 StBerG, § 203 StGB)."
    },
    {
     "gruppe": "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten",
     "ref": "Art. 5, 6 DSGVO",
     "text": "Datenschutz: Daten von Mitarbeitern (z. B. die private Handynummer) dürfen nur mit Erlaubnis oder gesetzlicher Grundlage weitergegeben werden."
    },
    {
     "gruppe": "Arbeitszeit, Pausen und Urlaub",
     "ref": "§ 3 ArbZG",
     "text": "Die Arbeitszeit beträgt höchstens 8 Stunden pro Werktag. 10 Stunden sind erlaubt, wenn es im Durchschnitt bei 8 bleibt. Pro Woche sind das höchstens 48 Stunden (6 Werktage × 8)."
    },
    {
     "gruppe": "Arbeitszeit, Pausen und Urlaub",
     "ref": "§ 4 ArbZG",
     "text": "Pausen: bei mehr als 6 Stunden Arbeit mindestens 30 Minuten, bei mehr als 9 Stunden 45 Minuten. Man darf sie in Stücke von mindestens 15 Minuten teilen. Länger als 6 Stunden ohne Pause ist verboten."
    },
    {
     "gruppe": "Arbeitszeit, Pausen und Urlaub",
     "ref": "§ 5 ArbZG",
     "text": "Nach Feierabend müssen mindestens 11 Stunden Ruhe liegen, bevor man wieder arbeitet."
    },
    {
     "gruppe": "Arbeitszeit, Pausen und Urlaub",
     "ref": "§ 3 BUrlG",
     "text": "Mindesturlaub: 24 Werktage im Jahr. Werktage sind Montag bis Samstag. Bei einer 5-Tage-Woche sind das 20 Urlaubstage."
    },
    {
     "gruppe": "Arbeitszeit, Pausen und Urlaub",
     "ref": "§ 4 BUrlG",
     "text": "Den vollen Urlaub bekommt man erst, wenn man 6 Monate im Betrieb ist (Wartezeit)."
    },
    {
     "gruppe": "Arbeitszeit, Pausen und Urlaub",
     "ref": "§ 5 BUrlG",
     "text": "In den ersten 6 Monaten gibt es Teilurlaub: für jeden vollen Monat 1/12 des Jahresurlaubs. Halbe Tage und mehr werden aufgerundet."
    },
    {
     "gruppe": "Arbeitszeit, Pausen und Urlaub",
     "ref": "§ 9 BUrlG",
     "text": "Wird man im Urlaub krank und hat ein Attest, zählen diese Tage nicht als Urlaub."
    },
    {
     "gruppe": "Arbeitszeit, Pausen und Urlaub",
     "ref": "§ 13 BUrlG",
     "text": "Vom Urlaubsgesetz darf nur zugunsten des Arbeitnehmers abgewichen werden."
    },
    {
     "gruppe": "Krankheit",
     "ref": "§ 3 EntgFG",
     "text": "Wer krank ist, bekommt bis zu 6 Wochen weiter seinen Lohn vom Arbeitgeber. Das gilt erst, wenn man 4 Wochen im Betrieb ist."
    },
    {
     "gruppe": "Krankheit",
     "ref": "§ 5 EntgFG",
     "text": "Man muss sich sofort krankmelden. Dauert die Krankheit länger als 3 Kalendertage, braucht man spätestens am nächsten Arbeitstag eine Krankschreibung vom Arzt."
    },
    {
     "gruppe": "Krankheit",
     "ref": "§ 44 SGB V",
     "text": "Nach 6 Wochen Krankheit endet die Lohnfortzahlung. Dann zahlt die Krankenkasse Krankengeld."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 1 MuSchG",
     "text": "Das Gesetz schützt alle Frauen, die beschäftigt sind – auch Azubis und Praktikantinnen. Für Selbständige gilt es nicht."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 3 Abs. 1 MuSchG",
     "text": "In den 6 Wochen vor der Geburt muss die Frau nicht arbeiten. Sie darf nur, wenn sie es ausdrücklich will – und kann das jederzeit zurücknehmen."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 3 Abs. 2 MuSchG",
     "text": "In den 8 Wochen nach der Geburt darf sie auf keinen Fall arbeiten. Bei Frühgeburten und Mehrlingen sind es 12 Wochen."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 4 bis § 6 MuSchG",
     "text": "Schwangere dürfen höchstens 8,5 Stunden am Tag arbeiten. Nachtarbeit (20 bis 6 Uhr) sowie Sonn- und Feiertagsarbeit sind grundsätzlich verboten."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 11, § 12 MuSchG",
     "text": "Verboten sind gefährliche Arbeiten, z. B. schwere körperliche Arbeit, Gefahrstoffe, Akkord- und Fließbandarbeit."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 13 MuSchG",
     "text": "Ist der Arbeitsplatz gefährlich, gilt diese Reihenfolge: 1. Arbeitsplatz umgestalten, 2. anderen Arbeitsplatz geben, 3. erst zuletzt ein Beschäftigungsverbot."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 15 MuSchG",
     "text": "Die Frau soll dem Arbeitgeber sagen, dass sie schwanger ist, sobald sie es weiß. Es ist aber keine Pflicht."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 17 MuSchG",
     "text": "Kündigungsverbot: Während der Schwangerschaft und bis 4 Monate nach der Geburt darf der Arbeitgeber nicht kündigen."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 18 MuSchG",
     "text": "Bei einem Beschäftigungsverbot außerhalb der Schutzfristen zahlt der Arbeitgeber den Durchschnittslohn der letzten 3 Monate weiter (Mutterschutzlohn)."
    },
    {
     "gruppe": "Mutterschutz",
     "ref": "§ 19, § 20 MuSchG",
     "text": "Während der Schutzfristen zahlt die Krankenkasse Mutterschaftsgeld (höchstens 13 € pro Tag). Der Arbeitgeber legt den Rest bis zum Nettolohn drauf."
    },
    {
     "gruppe": "Schwerbehinderte Menschen",
     "ref": "§ 2 Abs. 2 SGB IX",
     "text": "Schwerbehindert ist, wer einen Grad der Behinderung von mindestens 50 hat."
    },
    {
     "gruppe": "Schwerbehinderte Menschen",
     "ref": "§ 154 SGB IX",
     "text": "Betriebe mit mindestens 20 Arbeitsplätzen müssen 5 % davon mit schwerbehinderten Menschen besetzen. Sonst zahlen sie eine Ausgleichsabgabe."
    },
    {
     "gruppe": "Schwerbehinderte Menschen",
     "ref": "§ 168 SGB IX",
     "text": "Schwerbehinderten Menschen darf nur gekündigt werden, wenn das Integrationsamt vorher zugestimmt hat. Das gilt, sobald sie länger als 6 Monate im Betrieb sind."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 623 BGB",
     "text": "Kündigung und Aufhebungsvertrag müssen schriftlich auf Papier mit Unterschrift sein. E-Mail, WhatsApp oder mündlich ist ungültig."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 130 BGB",
     "text": "Eine Kündigung wirkt erst, wenn sie beim Empfänger ankommt (z. B. im Briefkasten liegt)."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 622 Abs. 1 BGB",
     "text": "Normale Kündigungsfrist: 4 Wochen zum 15. oder zum Monatsende. Das gilt für beide Seiten."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 622 Abs. 2 BGB",
     "text": "Je länger man im Betrieb ist, desto länger wird die Frist für den Arbeitgeber: nach 2 Jahren 1 Monat, nach 5 Jahren 2 Monate, nach 8 Jahren 3 Monate – bis zu 7 Monate nach 20 Jahren. Immer zum Monatsende."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 622 Abs. 3 BGB",
     "text": "In der Probezeit (höchstens 6 Monate) beträgt die Kündigungsfrist nur 2 Wochen."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 626 BGB",
     "text": "Fristlose Kündigung: nur aus einem wichtigen Grund, wenn Weiterarbeiten unzumutbar ist (z. B. Diebstahl). Sie muss innerhalb von 2 Wochen ausgesprochen werden, nachdem der Grund bekannt wurde."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 102 BetrVG",
     "text": "Gibt es einen Betriebsrat, muss er vor jeder Kündigung angehört werden. Sonst ist die Kündigung ungültig."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 1, § 23 KSchG",
     "text": "Der Kündigungsschutz gilt, wenn man länger als 6 Monate im Betrieb ist und der Betrieb mehr als 10 Arbeitnehmer hat."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 1 Abs. 2 KSchG",
     "text": "Greift der Kündigungsschutz, braucht der Arbeitgeber für die Kündigung einen Grund: in der Person (z. B. lange Krankheit), im Verhalten (z. B. ständiges Zuspätkommen) oder im Betrieb (z. B. Auftragsmangel)."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 1 Abs. 3 KSchG",
     "text": "Bei betriebsbedingten Kündigungen muss der Arbeitgeber sozial auswählen: nach Betriebszugehörigkeit, Alter, Unterhaltspflichten und Schwerbehinderung."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 4 KSchG",
     "text": "Wer gegen die Kündigung klagen will, hat dafür nur 3 Wochen Zeit ab Erhalt der Kündigung."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 22 BBiG",
     "text": "Azubis: In der Probezeit können beide Seiten jederzeit kündigen. Danach kann der Betrieb nur fristlos aus wichtigem Grund kündigen. Der Azubi kann mit 4 Wochen Frist gehen, wenn er die Ausbildung aufgibt oder den Beruf wechselt."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 15 KSchG",
     "text": "Mitglieder des Betriebsrats und der Jugend- und Auszubildendenvertretung sind während ihrer Amtszeit und ein Jahr danach vor normalen Kündigungen geschützt."
    },
    {
     "gruppe": "Kündigung und Kündigungsschutz",
     "ref": "§ 159 SGB III",
     "text": "Wer selbst kündigt oder einen Aufhebungsvertrag unterschreibt, ohne wichtigen Grund, bekommt meist 12 Wochen lang kein Arbeitslosengeld (Sperrzeit)."
    },
    {
     "gruppe": "Zeugnis und Arbeitsgericht",
     "ref": "§ 109 GewO, § 630 BGB",
     "text": "Am Ende hat jeder Anspruch auf ein schriftliches Zeugnis. Das einfache Zeugnis nennt Art und Dauer der Tätigkeit. Auf Wunsch gibt es ein qualifiziertes Zeugnis mit Leistung und Verhalten."
    },
    {
     "gruppe": "Zeugnis und Arbeitsgericht",
     "ref": "§ 109 Abs. 2 GewO",
     "text": "Das Zeugnis muss klar und verständlich sein. Versteckte Botschaften oder Geheimcodes sind verboten."
    },
    {
     "gruppe": "Zeugnis und Arbeitsgericht",
     "ref": "§ 16 BBiG",
     "text": "Auch Azubis bekommen am Ende der Ausbildung ein Zeugnis vom Betrieb."
    },
    {
     "gruppe": "Zeugnis und Arbeitsgericht",
     "ref": "§ 2 ArbGG",
     "text": "Für Streit zwischen Arbeitnehmer und Arbeitgeber ist das Arbeitsgericht zuständig."
    },
    {
     "gruppe": "Zeugnis und Arbeitsgericht",
     "ref": "§ 11 ArbGG",
     "text": "Vor dem Arbeitsgericht (erste Instanz) darf man sich selbst vertreten. Ein Anwalt ist nicht nötig."
    },
    {
     "gruppe": "Zeugnis und Arbeitsgericht",
     "ref": "§ 12a ArbGG",
     "text": "In der ersten Instanz zahlt jeder seinen eigenen Anwalt – auch wer gewinnt."
    },
    {
     "gruppe": "Zeugnis und Arbeitsgericht",
     "ref": "§ 54 ArbGG",
     "text": "Das Verfahren beginnt mit einem Gütetermin. Dort soll möglichst eine Einigung (Vergleich) gefunden werden."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 5 BetrVG",
     "text": "Arbeitnehmer im Sinne des BetrVG sind Arbeiter, Angestellte und Auszubildende. Nicht mit zählen GmbH-Geschäftsführer, Gesellschafter und leitende Angestellte, z. B. mit Prokura. In der Kanzlei sind es 25 Angestellte und 5 Azubis, also 30 Arbeitnehmer; die Prokuristin zählt nicht."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 7, § 8 BetrVG",
     "text": "Wahlberechtigt sind alle Arbeitnehmer ab 16 Jahren. Wählbar ist, wer mindestens 6 Monate im Betrieb ist und wahlberechtigt ist. In der Kanzlei sind 30 wahlberechtigt und 28 wählbar, weil 2 Mitarbeiter erst vor zwei Monaten eingestellt wurden."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 1, § 60 BetrVG",
     "text": "Ein Betriebsrat wird gewählt, wenn mindestens 5 ständige wahlberechtigte Arbeitnehmer da sind, davon 3 wählbar. Eine JAV gibt es, wenn mindestens 5 Arbeitnehmer unter 18 oder Auszubildende unter 25 sind und ein Betriebsrat besteht."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 9, § 62 BetrVG",
     "text": "Der Betriebsrat hat bei 5 bis 20 Wahlberechtigten 1 Mitglied, bei 21 bis 50 3, bei 51 bis 100 5 und bei 101 bis 200 7. Die JAV hat bei 5 bis 20 Berechtigten 1 Mitglied, bei 21 bis 50 3. In der Kanzlei sind es 3 BR-Mitglieder und 1 JAV-Mitglied."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 13, § 64 BetrVG",
     "text": "Der Betriebsrat wird regelmäßig alle 4 Jahre vom 1. März bis 31. Mai gewählt. Die JAV wird alle 2 Jahre vom 1. Oktober bis 30. November gewählt. Außerhalb dieser Zeit ist eine Wahl möglich, z. B. wenn noch kein Betriebsrat besteht."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 14, § 14a BetrVG",
     "text": "Die Wahl ist geheim und unmittelbar. Bei nur einem Wahlvorschlag oder im vereinfachten Verfahren gilt Mehrheitswahl. Das vereinfachte Verfahren gilt für Betriebe mit 5 bis 100 Arbeitnehmern."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 15 BetrVG",
     "text": "Die Zusammensetzung soll möglichst alle Organisationsbereiche und Beschäftigungsarten abbilden. Das Geschlecht in der Minderheit muss mindestens seinem Anteil entsprechend vertreten sein."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 61 BetrVG",
     "text": "Zur JAV wahlberechtigt sind Jugendliche unter 18 und Auszubildende unter 25. Gewählt werden dürfen alle Arbeitnehmer unter 25; Betriebsratsmitglieder dürfen nicht zugleich gewählt werden."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 27, §§ 106 f. BetrVG",
     "text": "Der Betriebsausschuss führt ab 9 BR-Mitgliedern die laufenden Geschäfte. Der Wirtschaftsausschuss gibt es in Unternehmen mit mehr als 100 ständig beschäftigten Arbeitnehmern und hat 3 bis 7 Mitglieder. In der Kanzlei gibt es weder das eine noch das andere."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "Übung Industrie-GmbH und Elektrofix GmbH",
     "text": "Industrie-GmbH: 147 wahlberechtigte Arbeitnehmer, 132 wählbar; BR 7 Mitglieder, JAV 1 Mitglied, Wirtschaftsausschuss ja. Elektrofix GmbH: 51 Arbeitnehmer, 12 JAV-wahlberechtigt; BR 5 Mitglieder, JAV 1 Mitglied, kein Wirtschaftsausschuss."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 87 BetrVG",
     "text": "Beim Mitbestimmungsrecht darf der Arbeitgeber z. B. Arbeitszeit, Pausen und Urlaubsgrundsätze nicht ohne Zustimmung des Betriebsrats einführen. Gibt es keine Einigung, entscheidet die Einigungsstelle (§ 87 Abs. 2). Das ist das stärkste Recht des Betriebsrats."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 99 BetrVG",
     "text": "Bei Einstellung, Eingruppierung, Umgruppierung oder Versetzung kann der Betriebsrat die Zustimmung innerhalb einer Woche schriftlich mit Gründen verweigern. Dann muss der Arbeitgeber das Arbeitsgericht anrufen."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 90, § 92 BetrVG",
     "text": "Beim Informations- und Beratungsrecht muss der Arbeitgeber z. B. bei Bauvorhaben (§ 90) oder der Personalplanung (§ 92) rechtzeitig informieren und beraten. Der Betriebsrat kann einen Bau aber nicht verhindern."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 111, § 112 BetrVG",
     "text": "Bei Betriebsänderungen, z. B. einer Fusion, kann der Betriebsrat Beratung verlangen und einen Sozialplan erzwingen (§ 112). Die Fusion selbst kann er nicht verhindern."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 102 BetrVG",
     "text": "Vor jeder Kündigung muss der Arbeitgeber den Betriebsrat anhören und die Gründe nennen. Ohne Anhörung ist die Kündigung unwirksam (§ 102 Abs. 1). Die Frist beträgt 1 Woche bei ordentlicher und 3 Tage bei außerordentlicher Kündigung."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 102 Abs. 3 und 5 BetrVG",
     "text": "Widerspruchsgründe sind z. B. eine fehlerhafte Sozialauswahl oder eine Weiterbeschäftigung auf einem anderen Arbeitsplatz. Verlangt der Arbeitnehmer das, muss er bis zum Ende des Verfahrens weiterbeschäftigt werden."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 4 KSchG",
     "text": "Der Arbeitnehmer kann innerhalb von 3 Wochen nach Zugang der Kündigung beim Arbeitsgericht Kündigungsschutzklage erheben. Gewinnt er, wird er weiterbeschäftigt."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 77 BetrVG",
     "text": "Die Betriebsvereinbarung ist ein schriftlicher Vertrag zwischen Arbeitgeber und Betriebsrat. Sie gilt unmittelbar und zwingend für alle Arbeitnehmer des Betriebs. Löhne, die üblicherweise im Tarifvertrag stehen, dürfen nicht Gegenstand sein (§ 77 Abs. 3)."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 74 BetrVG",
     "text": "Der Betriebsrat darf nicht streiken. Er muss Arbeitskampfmaßnahmen unterlassen und ernsthaft verhandeln. Streiks organisieren die Gewerkschaften."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§§ 30, 40, 43 BetrVG",
     "text": "Sitzungen finden in der Regel während der Arbeitszeit statt (§ 30). Der Arbeitgeber trägt alle Kosten der Betriebsratsarbeit (§ 40). Die Betriebsversammlung findet einmal im Kalendervierteljahr statt (§ 43)."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Art. 9 Abs. 3 GG, § 2 TVG",
     "text": "Tarifparteien sind Gewerkschaften (z. B. ver.di, IG Metall) sowie Arbeitgeberverbände oder einzelne Arbeitgeber. Die Mitgliedschaft ist freiwillig. Dachverbände sind der DGB für die Gewerkschaften und die BDA für die Arbeitgeberverbände."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "§ 1 TVG",
     "text": "Ein Tarifvertrag ist ein schriftlicher Vertrag zwischen Gewerkschaft und Arbeitgeberverband oder einzelnem Arbeitgeber. Er regelt die Rechte und Pflichten der Parteien und die Arbeitsverhältnisse selbst."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "§ 1 TVG, Funktionen",
     "text": "Tarifverträge haben eine Schutzfunktion (Mindestbedingungen), eine Ordnungsfunktion (einheitliche Bedingungen), eine Friedensfunktion (keine Streiks während der Laufzeit) und eine Verteilungsfunktion."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "§ 3 TVG",
     "text": "Gebunden sind nur Mitglieder: Arbeitnehmer in der Gewerkschaft und Arbeitgeber im Verband oder mit eigenem Vertrag. Viele Arbeitgeber nehmen den Tarifvertrag über eine Klausel im Arbeitsvertrag auch für Nichtmitglieder in Bezug."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "§ 5 TVG",
     "text": "Das Bundesministerium für Arbeit und Soziales kann einen Tarifvertrag für allgemeinverbindlich erklären, wenn das im öffentlichen Interesse geboten ist. Dann gilt er für alle Arbeitnehmer und Arbeitgeber der Branche, auch für Nichtmitglieder."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "§ 4 Abs. 3, § 4 Abs. 5 TVG",
     "text": "Tarifverträge sind Mindestbedingungen (Unabdingbarkeit); abweichen darf man nur zugunsten des Arbeitnehmers (Günstigkeitsprinzip). Ist ein Tarifvertrag abgelaufen, gilt er nach (Nachwirkung), bis eine neue Abmachung vorliegt."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Tarifarten nach Inhalt",
     "text": "Der Lohn- und Gehaltstarifvertrag regelt die Höhe der Löhne, meist mit ca. 1 Jahr Laufzeit. Der Manteltarifvertrag regelt Arbeitszeit, Urlaub, Zuschläge und Kündigung, oft mit 3 bis 5 Jahren Laufzeit."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Streik (Begriff)",
     "text": "Ein Streik ist eine planmäßig durchgeführte Arbeitsniederlegung von mehreren Arbeitnehmern mit tarifpolitischen Zielen. Die Gewerkschaft organisiert ihn; er endet mit der Wiederaufnahme der Arbeit."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Ablauf eines Streiks",
     "text": "Ablauf: Scheitern der Verhandlungen und der Schlichtung, Urabstimmung, Streikbeschluss, Streik, weitere Verhandlungen, Einigung und Urabstimmung über das Ende. Die Urabstimmung schreibt die Satzung der Gewerkschaft vor, nicht das Gesetz."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Rechtmäßiger Streik",
     "text": "Rechtmäßig ist ein Streik nur, wenn eine Gewerkschaft ihn trägt, ein tariflich regelbares Ziel verfolgt, keine Friedenspflicht gilt und er verhältnismäßig ist. Ein wilder Streik ohne Gewerkschaft ist nicht rechtmäßig. Der Betriebsrat darf nicht streiken (§ 74 BetrVG)."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Streikarten",
     "text": "Vollstreik und Schwerpunktstreik sind rechtmäßig; beim Schwerpunktstreik streiken nur bestimmte Abteilungen. Der Generalstreik mit politischen Zielen ist nicht rechtmäßig. Der Sympathiestreik ist grundsätzlich unzulässig, im Einzelfall aber bei Verhältnismäßigkeit erlaubt."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Warnstreik",
     "text": "Ein Warnstreik ist eine kurze Arbeitsniederlegung (z. B. 30 Minuten), um Druck in den Verhandlungen zu machen. Er ist nach Ende der Friedenspflicht zulässig, auch während der Verhandlungen."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Aussperrung",
     "text": "Der Arbeitgeber darf nur als Abwehr auf einen Streik aussperren, und zwar verhältnismäßig. Gewerkschaftsmitglieder dürfen nicht gezielt ausgesperrt werden, und nach dem Ende müssen alle wieder beschäftigt werden. Während der Aussperrung ruht das Arbeitsverhältnis; Gewerkschaftsmitglieder erhalten Streikgeld."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 80, § 70 BetrVG",
     "text": "Der Betriebsrat überwacht, ob Schutzvorschriften zugunsten der Arbeitnehmer eingehalten werden, nimmt Beschwerden an und beantragt Maßnahmen beim Arbeitgeber. Die JAV vertritt die jungen Beschäftigten im Betriebsrat und stellt Anträge für Jugendliche."
    },
    {
     "gruppe": "Betriebsrat und JAV: Wahl und Größe",
     "ref": "§ 33 BetrVG",
     "text": "Der Betriebsrat fasst Beschlüsse mit der Mehrheit der anwesenden Mitglieder. Er ist beschlussfähig, wenn mindestens die Hälfte teilnimmt. Bei Stimmengleichheit ist der Antrag abgelehnt."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 39 BetrVG",
     "text": "Der Betriebsrat darf Sprechstunden während der Arbeitszeit anbieten. Zeit und Ort werden mit dem Arbeitgeber vereinbart. Wer die Sprechstunde besucht, erhält keinen Lohnabzug."
    },
    {
     "gruppe": "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung",
     "ref": "§ 76 BetrVG",
     "text": "Die Einigungsstelle hat gleich viele Beisitzer von Arbeitgeber und Betriebsrat und einen unparteiischen Vorsitzenden, auf den sich beide einigen. Ihr Spruch ersetzt in Mitbestimmungsfragen die Einigung. Das ist schneller als ein Gerichtsverfahren."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Friedenspflicht",
     "text": "Während der Laufzeit eines Tarifvertrags darf keine Seite Streik oder Aussperrung durchführen. Ist die Friedenspflicht vorbei, sind Arbeitskampfmaßnahmen wieder möglich. Ein Warnstreik während der Friedenspflicht ist daher unzulässig."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Erfüllungs- und Einwirkungspflicht",
     "text": "Die Tarifparteien müssen ihre Mitglieder dazu bringen, den Tarifvertrag einzuhalten. Der Staat greift nicht in Tarifverhandlungen ein. Man nennt das Tarifautonomie."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "§§ 6, 8 TVG",
     "text": "Tarifverträge werden in einem öffentlichen Tarifregister eingetragen. Der Arbeitgeber legt den Tarifvertrag im Betrieb aus."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Urabstimmung im Streikablauf",
     "text": "Vor einem Streik stimmen die Mitglieder ab, meist sind mindestens 75 % Zustimmung nötig. Für das Ende eines Streiks reichen meist mindestens 25 %. Die genauen Regeln stehen in der Satzung der Gewerkschaft."
    },
    {
     "gruppe": "Tarifvertrag und Arbeitskampf",
     "ref": "Lohn- und Gehaltsrahmentarifvertrag",
     "text": "Er legt fest, welche Anforderungen für die Einstufung in eine Lohn- oder Gehaltsgruppe erfüllt sein müssen. Die Höhe des Lohns steht im Lohntarifvertrag."
    }
   ],
   "kurz": "Sozialkunde",
   "registerId": "zjxpf2nl7b6a5z8nue61",
   "registerStand": 1794514339782,
   "themenInfo": {
    "Recht, Personen, Sachen und Eigentum": {
     "ueberblick": "Die Rechtsordnung unterscheidet öffentliches Recht (Über- und Unterordnung, z. B. Bürger – Finanzamt) und Privatrecht (Gleichordnung, z. B. Kaufvertrag). Rechtssubjekte sind natürliche Personen und juristische Personen des öffentlichen Rechts (z. B. Steuerberaterkammer) oder des Privatrechts (z. B. GmbH). Sachen sind körperliche Gegenstände; vertretbare Sachen sind nach Maß, Zahl oder Gewicht bestimmbar, nicht vertretbare sind Einzelstücke. Eigentum an beweglichen Sachen wird durch Einigung und Übergabe übertragen; die Übergabe kann entfallen oder durch Abtretung des Herausgabeanspruchs ersetzt werden.",
     "achten": [
      "Rechtssubjekt einordnen: Mensch ⇒ natürliche Person; Kammer, Gemeinde, Finanzamt-Träger ⇒ jur. Person des öffentlichen Rechts; GmbH, AG, eingetragener Verein ⇒ jur. Person des Privatrechts.",
      "Vereinbarkeit mit dem StB-Beruf: Ist es gewerblich (§ 57 Abs. 4 Nr. 1) oder Arbeitnehmertätigkeit (Nr. 2)? Dann unvereinbar; sonst Katalog § 57 Abs. 3 prüfen.",
      "Antwort immer mit Paragraph (z. B. „Einigung nach § 929 S. 2 BGB, Übergabe entfällt“)."
     ],
     "fallen": [
      "Die Vorstandsvorsitzende einer AG ist selbst eine natürliche Person – die AG ist die juristische Person.",
      "Die Gewerbesteuer verwalten Finanzamt (Messbetrag) und Gemeinde (Festsetzung/Erhebung); in Ankreuzaufgaben meist „Landesbehörde“ für den Messbetrag.",
      "Ein Rechtsanwalt mit eigener Kanzlei ist natürliche Person – kein Unternehmen mit eigener Rechtspersönlichkeit."
     ],
     "pruefung": "mittel",
     "pruefungText": "Kurzfragen aus dem BGB-Allgemeinteil und Sachenrecht gehören zum Prüfungsbereich Wirtschafts- und Sozialkunde (10 %, 60 Minuten); in Westfalen-Lippe Sommer 2026 waren Schuld- und Sachenrecht 16 von 100 Punkten. Berufsrecht (Vereinbarkeit, Kammer) kommt eher in der Zwischenprüfung (LF 1).",
     "quelle": "Lernregister"
    },
    "Rechtsgeschäfte: Wer darf was, Form und Fehler": {
     "ueberblick": "Ein Rechtsgeschäft ist wirksam, wenn die Beteiligten geschäftsfähig sind, die vorgeschriebene Form eingehalten ist und kein Nichtigkeitsgrund vorliegt. Kinder unter 7 Jahren sind geschäftsunfähig, ihre Willenserklärungen sind nichtig; Minderjährige von 7 bis 17 sind beschränkt geschäftsfähig und brauchen die Zustimmung der Eltern, außer beim Taschengeldgeschäft. Formverstöße (z. B. mündlicher Grundstückskauf, mündliche Kündigung) und Scheingeschäfte führen zur Nichtigkeit. Irrtümer und Täuschung machen ein Geschäft dagegen nur anfechtbar – es ist bis zur Anfechtung wirksam.",
     "achten": [
      "Wirksamkeit prüfen in Reihenfolge: 1. Geschäftsfähigkeit (§§ 104–113) 2. Form (§ 125 + Spezialnorm) 3. Gesetz/Sitten (§§ 134, 138) 4. Scheingeschäft (§ 117) 5. Anfechtbarkeit (§§ 119, 123).",
      "Ergebnis klar benennen: „nichtig“ (von Anfang an unwirksam), „schwebend unwirksam“ (Genehmigung möglich), „anfechtbar“ (wirksam bis zur Anfechtung).",
      "Vertragsart + Form + Paragraph als Dreiklang angeben: z. B. „Bürgschaftsvertrag – Schriftform – § 766 S. 1 BGB“."
     ],
     "fallen": [
      "Fehler in der Lösung korrigiert: Martha (6 Jahre) kauft einen Lolli vom Taschengeld – das Geschäft ist nichtig (§ 104 Nr. 1, § 105 Abs. 1 BGB), nicht wirksam. Der Taschengeldparagraph § 110 gilt erst ab 7 Jahren.",
      "Berufsausbildungsvertrag: Rechtsgrundlage ist § 10 und § 11 BBiG, nicht § 611 BGB (Dienstvertrag). Der Vertrag selbst ist formfrei, nur der Inhalt ist schriftlich niederzulegen – ein Verstoß macht ihn nicht nichtig.",
      "Mietvertrag über 2 Jahre ohne Schriftform ist nicht nichtig, sondern gilt als unbefristet (§ 550 BGB).",
      "Mündliche Kündigung ist nichtig (§ 623, § 125 BGB) – auch wenn der Chef sie „annimmt“."
     ],
     "pruefung": "hoch",
     "pruefungText": "Geschäftsfähigkeit, Formvorschriften und Wirksamkeit (wirksam/anfechtbar/nichtig) sind Dauerbrenner in WiSo und der Zwischenprüfung (z. B. Westfalen-Lippe 2026: 16-Jährige kauft Nähmaschine für 900 €, Minderjährige betreibt Schneiderei – §§ 107, 110, 112 BGB).",
     "quelle": "Lernregister"
    },
    "Bewerbung und Regeln im Arbeitsrecht": {
     "ueberblick": "Arbeitsrecht ergibt sich aus Grundgesetz, Gesetzen (BGB, BBiG, JArbSchG …), Tarifverträgen, Betriebsvereinbarungen und Einzelarbeitsverträgen. Grundsätzlich geht das ranghöhere Recht vor (Rangprinzip); eine rangniedrigere Regelung gilt aber, wenn sie für den Arbeitnehmer günstiger ist (Günstigkeitsprinzip). Arbeitnehmer ist, wer aufgrund eines privatrechtlichen Vertrags weisungsgebunden und fremdbestimmt gegen Entgelt arbeitet – nicht Beamte, Richter, Soldaten, Vorstände und GmbH-Geschäftsführer. Im Bewerbungsverfahren gelten Offenbarungspflichten, das eingeschränkte Fragerecht des Arbeitgebers (AGG) und die Erstattung der Vorstellungskosten.",
     "achten": [
      "Rangfolge auswendig: Grundgesetz > Gesetze/Verordnungen > Tarifvertrag > Betriebsvereinbarung > Arbeitsvertrag; Ausnahme Günstigkeitsprinzip.",
      "Rechtsfolge einer Lüge: zulässige Frage ⇒ Anfechtung § 123 BGB; unzulässige Frage ⇒ keine Folgen."
     ],
     "fallen": [
      "Fehler in der Mitschrift korrigiert: Die Frage nach einer Schwangerschaft ist grundsätzlich unzulässig – auch bei einem befristeten Arbeitsvertrag (§ 3 Abs. 1 S. 2, § 7 AGG; EuGH). Die Bewerberin darf lügen.",
      "Frage nach Schwerbehinderung vor der Einstellung ist grundsätzlich unzulässig (§ 7 AGG); zulässig sind Fragen nach konkreten gesundheitlichen Anforderungen der Stelle (z. B. Flugtauglichkeit beim Piloten).",
      "HIV-Infektion: Frage grundsätzlich unzulässig (außer bei Ansteckungsgefahr im Beruf); akute AIDS-Erkrankung, die die Arbeitsfähigkeit betrifft, darf erfragt werden.",
      "Vorstands-AG und GmbH-Geschäftsführer sind keine Arbeitnehmer (Organe), auch wenn sie Gehalt beziehen."
     ],
     "pruefung": "mittel",
     "pruefungText": "Rangfolge/Günstigkeitsprinzip, Arbeitnehmerbegriff und zulässige/unzulässige Fragen sind klassische Kurzfragen in WiSo und Zwischenprüfung (LF 1).",
     "quelle": "Lernregister"
    },
    "Arbeitsvertrag: Form, Befristung, Rechte und Pflichten": {
     "ueberblick": "Ein unbefristeter Arbeitsvertrag ist formfrei, auch mündlich wirksam; der Arbeitgeber muss aber die wesentlichen Vertragsbedingungen nach dem Nachweisgesetz schriftlich aushändigen. Ein Verstoß macht den Vertrag nicht unwirksam, ist aber eine Ordnungswidrigkeit. Die Befristung eines Arbeitsvertrags braucht dagegen die Schriftform – fehlt sie, gilt der Vertrag als unbefristet. Aus dem Arbeitsvertrag folgen Hauptpflichten (Arbeit gegen Vergütung) und Nebenpflichten (Treue- und Fürsorgepflicht).",
     "achten": [
      "Formfrage beantworten: unbefristet ⇒ formfrei (NachwG beachten); befristet ⇒ Schriftform § 14 Abs. 4 TzBfG, sonst unbefristet § 16 TzBfG; Kündigung ⇒ Schriftform § 623 BGB.",
      "Pflichtverletzungsfälle: Wer verletzt (AG oder AN)? Welche Pflicht (Haupt-/Nebenpflicht)? Paragraph nennen."
     ],
     "fallen": [
      "Nachweisgesetz: Es droht eine Geldbuße (Ordnungswidrigkeit), keine „Geldstrafe“ – und der Vertrag bleibt wirksam.",
      "Gehalt am Ende des Folgemonats verstößt gegen die Fälligkeit (§ 614 BGB) – Vergütungspflicht verletzt."
     ],
     "pruefung": "mittel",
     "pruefungText": "Formfragen (unbefristet/befristet, NachwG) und Zuordnung von Pflichtverletzungen zu Rechten/Pflichten kommen in WiSo und der Zwischenprüfung vor.",
     "quelle": "Lernregister"
    },
    "Arbeitszeit, Pausen und Urlaub": {
     "ueberblick": "Die Fallsituationen verbinden Bundesurlaubsgesetz, Arbeitszeitgesetz und Entgeltfortzahlungsgesetz. Der gesetzliche Mindesturlaub von 24 Werktagen entspricht bei einer 5-Tage-Woche 20 Arbeitstagen; vertraglich darf mehr vereinbart werden. Vor Ablauf der 6-monatigen Wartezeit gibt es nur Teilurlaub. Bei Krankheit wird das Entgelt bis zu 6 Wochen fortgezahlt; bei derselben Krankheit (Fortsetzungserkrankung) entsteht ein neuer Anspruch nur unter den Fristen des § 3 Abs. 1 S. 2 EntgFG.",
     "achten": [
      "Urlaub: 1. Wartezeit erfüllt? 2. Wenn nicht: Teilurlaub = Jahresurlaub ÷ 12 × volle Monate, aufrunden ab 0,5. 3. Bei Teilzeit: Urlaubstage × Arbeitstage/Woche ÷ 6 (Werktage) bzw. ÷ 5 (Arbeitstage).",
      "Pausen: Arbeitszeit = Anwesenheit − Pausen; danach Pausenstufe nach § 4 ArbZG.",
      "Fortsetzungserkrankung: Monate seit Ende der letzten AU (6-Monats-Grenze) und seit Beginn der ersten AU (12-Monats-Grenze) zählen.",
      "Urlaubsrechnung: gesetzlich 24 Werktage ÷ 6 × Arbeitstage/Woche (5-Tage-Woche ⇒ 20 Arbeitstage).",
      "Teilurlaub: Jahresurlaub ÷ 12 × volle Monate; ab 0,5 Tagen aufrunden (§ 5 Abs. 2 BUrlG)."
     ],
     "fallen": [
      "Zitat korrigiert: Teilurlaub steht in § 5 Abs. 1 Buchst. a BUrlG (in der Datei „§ 5 Abs. 1a“).",
      "Teilurlaub aus vertraglichem Urlaub (23 Tage) ergibt 6 Tage, aus dem gesetzlichen (20 Tage) nur 5 Tage – Aufgabenstellung genau lesen.",
      "Verzicht auf Pausen und früher Gehen ist unzulässig.",
      "Werktage ≠ Arbeitstage: Samstag ist Werktag (§ 3 Abs. 2 BUrlG).",
      "Wartezeit Entgeltfortzahlung 4 Wochen (§ 3 Abs. 3 EntgFG) ≠ Wartezeit Urlaub 6 Monate (§ 4 BUrlG)."
     ],
     "pruefung": "hoch",
     "pruefungText": "Urlaubsberechnung (voller Anspruch, Teilurlaub, Umrechnung auf Arbeitstage) und Entgeltfortzahlung waren in Westfalen-Lippe Sommer 2026 mit 13 bzw. weiteren Punkten der größte Teil des Arbeitsrechts.",
     "quelle": "Lernregister"
    },
    "Krankheit": {
     "ueberblick": "Wer krank ist, meldet sich sofort beim Arbeitgeber. Dauert die Krankheit länger als drei Kalendertage, braucht man spätestens am nächsten Arbeitstag eine ärztliche Bescheinigung. Der Arbeitgeber zahlt bis zu sechs Wochen den Lohn weiter, wenn das Arbeitsverhältnis schon vier Wochen besteht. Danach zahlt die Krankenkasse Krankengeld.",
     "achten": [
      "Die drei Tage sind Kalendertage, nicht Arbeitstage – auch das Wochenende zählt mit.",
      "Lohnfortzahlung gibt es erst nach vier Wochen im Betrieb (Wartezeit).",
      "Wird man im Urlaub krank und hat ein Attest, zählen diese Tage nicht als Urlaub.",
      "Bei derselben Krankheit beginnen die sechs Wochen nur neu, wenn man vorher mindestens sechs Monate deswegen nicht krank war oder seit Beginn der ersten Erkrankung zwölf Monate vergangen sind."
     ],
     "fallen": [
      "Krankmelden und Krankschreibung sind zwei verschiedene Pflichten: Melden sofort, Bescheinigung erst ab dem vierten Kalendertag.",
      "Nach sechs Wochen zahlt nicht mehr der Arbeitgeber, sondern die Krankenkasse – und zwar weniger als den vollen Lohn."
     ],
     "pruefung": "hoch",
     "pruefungText": "Urlaubsberechnung (voller Anspruch, Teilurlaub, Umrechnung auf Arbeitstage) und Entgeltfortzahlung waren in Westfalen-Lippe Sommer 2026 mit 13 bzw. weiteren Punkten der größte Teil des Arbeitsrechts.",
     "quelle": "neu geschrieben"
    },
    "Mutterschutz": {
     "ueberblick": "Das Mutterschutzgesetz schützt Gesundheit und Einkommen schwangerer und stillender Frauen in Beschäftigung (auch Azubis und Praktikantinnen, nicht Selbständige). Die Schutzfrist beginnt 6 Wochen vor dem voraussichtlichen Entbindungstermin und endet 8 Wochen (bei Früh-, Mehrlingsgeburt oder Behinderung des Kindes 12 Wochen) nach der tatsächlichen Geburt; bei vorzeitiger Geburt verlängert sich die Frist danach um die nicht genommenen Tage. Während der Schwangerschaft und bis 4 Monate nach der Entbindung darf der Arbeitgeber nicht kündigen. Finanziell sichern Mutterschaftsgeld der Krankenkasse, Arbeitgeberzuschuss und – bei Beschäftigungsverboten außerhalb der Schutzfristen – Mutterschutzlohn.",
     "achten": [
      "Beginn: voraussichtlicher Entbindungstermin − 42 Tage.",
      "Ende: tatsächliche Geburt + 56 Tage (bzw. 84 Tage) + bei vorzeitiger Geburt die nicht genommenen Tage vor der Geburt.",
      "Kündigung: Schwangerschaft bekannt oder binnen 2 Wochen nach Zugang mitgeteilt? ⇒ Verbot bis 4 Monate nach Entbindung; Ausnahme nur mit Zulassung der Behörde.",
      "Leistungen zuordnen: Schutzfrist ⇒ Mutterschaftsgeld (KK) + AG-Zuschuss; Beschäftigungsverbot außerhalb ⇒ Mutterschutzlohn (AG)."
     ],
     "fallen": [
      "Die Schutzfrist nach der Geburt beträgt dann 12 Wochen – sie wird nicht „um“ 12 Wochen verlängert.",
      "„Mutterschaftslohn“ gibt es nicht: Mutterschutzlohn (AG, außerhalb der Schutzfristen) ≠ Mutterschaftsgeld (Krankenkasse, in den Schutzfristen).",
      "Die Mitteilung der Schwangerschaft ist eine Soll-Vorschrift, keine Pflicht.",
      "Kündigungsverbot ≠ Beschäftigungsverbot ≠ Verlängerung des Vertrags: Befristung, Aufhebungsvertrag und Eigenkündigung bleiben möglich.",
      "Geburt nach dem errechneten Termin verkürzt die Zeit nach der Geburt nicht – sie bleibt 8 Wochen."
     ],
     "pruefung": "mittel",
     "pruefungText": "Mutterschutz und besonderer Kündigungsschutz sind typische WiSo- und Zwischenprüfungsfragen (Schutzfristen berechnen, Kündigungsverbot, Leistungen unterscheiden).",
     "quelle": "Lernregister"
    },
    "Schwerbehinderte Menschen": {
     "ueberblick": "Schwerbehindert ist, wer einen Grad der Behinderung von mindestens 50 hat. Betriebe mit mindestens 20 Arbeitsplätzen müssen 5 % davon mit schwerbehinderten Menschen besetzen, sonst zahlen sie eine Ausgleichsabgabe. Schwerbehinderte Menschen haben einen besonderen Kündigungsschutz: Nach sechs Monaten im Betrieb darf nur noch mit vorheriger Zustimmung des Integrationsamts gekündigt werden.",
     "achten": [
      "Grenze für „schwerbehindert“: Grad der Behinderung 50.",
      "Pflichtquote 5 %, erst ab 20 Arbeitsplätzen im Jahresdurchschnitt.",
      "Ausbildungsplätze zählen bei der Berechnung nicht mit.",
      "Schwerbehinderte Menschen bekommen zusätzlich fünf Arbeitstage Urlaub im Jahr (bei einer Fünf-Tage-Woche)."
     ],
     "fallen": [
      "Die Zustimmung des Integrationsamts muss vor der Kündigung vorliegen, nicht danach.",
      "Der besondere Kündigungsschutz gilt erst, wenn das Arbeitsverhältnis länger als sechs Monate besteht."
     ],
     "pruefung": "mittel",
     "pruefungText": "Arbeitsrecht/Arbeitsschutz ist im Prüfungsbereich WiSo regelmäßig vertreten (Westfalen-Lippe Sommer 2026: Teil „Arbeitsrecht und Soziale Sicherung“ 24 Punkte mit Urlaubsanspruch, Krankheit im Urlaub, Minijob und Entgeltfortzahlung).",
     "quelle": "neu geschrieben"
    },
    "Kündigung und Kündigungsschutz": {
     "ueberblick": "Ein Arbeitsverhältnis endet durch Zeitablauf (Befristung), Aufhebungsvertrag oder Kündigung. Die Kündigung ist eine einseitige, empfangsbedürftige Willenserklärung; unter Anwesenden wird sie mit Übergabe, unter Abwesenden mit Zugang (z. B. Einwurf in den Briefkasten) wirksam und braucht immer die Schriftform. Die ordentliche Kündigung muss die Fristen des § 622 BGB einhalten, die außerordentliche setzt einen wichtigen Grund voraus und muss binnen 2 Wochen erklärt werden. In Betrieben mit mehr als 10 Arbeitnehmern und nach 6 Monaten Beschäftigung muss eine Kündigung durch den Arbeitgeber sozial gerechtfertigt sein; bestimmte Gruppen haben besonderen Kündigungsschutz.",
     "achten": [
      "Fristberechnung: Zugang + Frist (4 Wochen = 28 Tage) ⇒ nächster zulässiger Endtermin (15. oder Monatsende; bei verlängerten Fristen nur Monatsende). Rückwärts: Endtermin − Frist = spätester Zugang.",
      "Sozialpunkte (Beispielschema): Dienstjahre bis 10 je 1 Punkt, danach je 2; Lebensalter 1 Punkt/Jahr (max. 55); Kind 4, verheiratet 8; Schwerbehinderung bis GdB 50 5 Punkte + 1 je weitere 10."
     ],
     "fallen": [
      "Verlängerte Fristen (Abs. 2) gelten nur für die Kündigung durch den Arbeitgeber und nur zum Monatsende.",
      "Besonderer Kündigungsschutz schließt nur die ordentliche Kündigung aus (Schwangere: auch die außerordentliche, außer Behördenzulassung).",
      "Fristlose Kündigung: Ausschlussfrist 2 Wochen ab Kenntnis (§ 626 Abs. 2) – danach nicht mehr möglich."
     ],
     "pruefung": "hoch",
     "pruefungText": "Kündigungsfristen berechnen, Wirksamkeit (Schriftform, Betriebsrat), KSchG-Voraussetzungen und besonderer Kündigungsschutz sind Schwerpunkt im WiSo-Teil Arbeitsrecht (laut Neuordnungs-Information Schwerpunkt „Kündigungsschutz und Vertragsarten“).",
     "quelle": "Lernregister"
    },
    "Zeugnis und Arbeitsgericht": {
     "ueberblick": "Bei Beendigung des Arbeits- oder Ausbildungsverhältnisses hat der Arbeitnehmer Anspruch auf ein schriftliches Zeugnis: einfach (Art und Dauer der Tätigkeit) oder qualifiziert (zusätzlich Leistung und Verhalten). Das Zeugnis muss wohlwollend und wahr sein – deshalb hat sich eine verschlüsselte Zeugnissprache entwickelt. Streitigkeiten aus dem Arbeitsverhältnis entscheiden die Arbeitsgerichte (Arbeitsgericht, Landesarbeitsgericht, Bundesarbeitsgericht in Erfurt) mit Berufsrichtern und ehrenamtlichen Richtern aus Arbeitnehmer- und Arbeitgeberkreisen; am Anfang steht eine Güteverhandlung.",
     "achten": [
      "Aufbau qualifiziertes Zeugnis: Einleitung/Personalien, Tätigkeitsbeschreibung, Leistungsbeurteilung, Führungsbeurteilung, Schlusssatz."
     ],
     "fallen": [
      "Fehlende Teile (z. B. kein Verhalten gegenüber Vorgesetzten, kein Bedauern, kein Dank) sind negative Signale.",
      "Anwaltskosten 1. Instanz trägt jeder selbst (§ 12a ArbGG) – nicht der Verlierer."
     ],
     "pruefung": "gering",
     "pruefungText": "Zeugnisnoten und Instanzenzug werden eher als Kurzfragen in WiSo/Zwischenprüfung gefragt.",
     "quelle": "Lernregister"
    },
    "Betriebsrat und JAV: Wahl und Größe": {
     "ueberblick": "Das BetrVG regelt, wer einen Betriebsrat und eine JAV wählen darf und wie groß das Gremium ist. Die Größe hängt von der Zahl der wahlberechtigten Arbeitnehmer ab. Die Zählregeln (§ 5 BetrVG) sind der häufigste Fehler.",
     "achten": [
      "Zuerst zählen: Auszubildende zählen mit, Prokuristen und GmbH-Geschäftsführer nicht.",
      "Wahlberechtigt zum BR ab 16 Jahren; wählbar ab 18 Jahren und 6 Monaten im Betrieb.",
      "Wahlzeiten: BR alle 4 Jahre (März bis Mai), JAV alle 2 Jahre (Oktober bis November).",
      "Größe: Wahlberechtigte in Stufen zählen (5–20, 21–50, 51–100, 101–200)."
     ],
     "fallen": [
      "Die JAV wird von Jugendlichen unter 18 und Azubis unter 25 gewählt, gewählt werden alle unter 25.",
      "Ein Wirtschaftsausschuss gibt es erst ab mehr als 100 ständig beschäftigten Arbeitnehmern.",
      "Leiharbeitnehmer zählen nach mehr als 3 Monaten Einsatz zur Wahl."
     ],
     "pruefung": "hoch",
     "pruefungText": "Zählaufgaben zu Betriebsrat und JAV mit Rechenweg sind typische Prüfungsfragen.",
     "quelle": "Unterlagen"
    },
    "Betriebsrat: Rechte, Betriebsvereinbarung und Kündigung": {
     "ueberblick": "Der Betriebsrat hat drei Arten von Rechten: Mitbestimmung, Zustimmung oder Widerspruch sowie Information und Beratung. Bei jeder Kündigung ist die Anhörung Pflicht. Der Betriebsrat darf nicht streiken.",
     "achten": [
      "Rechte einordnen: Mitbestimmung (stärkste), Zustimmung/Widerspruch, Information/Beratung (schwächste).",
      "Kündigung: Anhörung vor jeder Kündigung; Frist 1 Woche (ordentlich), 3 Tage (außerordentlich).",
      "Betriebsvereinbarung: schriftlich, gilt für alle Arbeitnehmer, keine tarifüblichen Löhne.",
      "Im Fall: zuerst das Recht nennen, dann die Handlung des Betriebsrats (zustimmen, widersprechen, Einigungsstelle)."
     ],
     "fallen": [
      "Ohne Anhörung ist jede Kündigung unwirksam, auch wenn sie sonst begründet wäre.",
      "Der Betriebsrat darf nicht streiken; Streiks sind Sache der Gewerkschaft."
     ],
     "pruefung": "hoch",
     "pruefungText": "Fallaufgaben, bei denen du Recht und Handlung des Betriebsrats zuordnest, sind typische Klausurfragen.",
     "quelle": "Unterlagen"
    },
    "Tarifvertrag und Arbeitskampf": {
     "ueberblick": "Tarifverträge werden von Gewerkschaften und Arbeitgebern ausgehandelt. Sie gelten grundsätzlich nur für Mitglieder, außer sie werden für allgemeinverbindlich erklärt. Streik und Aussperrung sind die Mittel des Arbeitskampfs und unterliegen strengen Regeln.",
     "achten": [
      "Tarifbindung prüfen: nur Mitglieder auf beiden Seiten (§ 3 TVG).",
      "Tarifarten: Lohntarif kurz (ca. 1 Jahr), Manteltarif lang (3–5 Jahre).",
      "Rechtmäßigkeit prüfen: Gewerkschaft, tarifliches Ziel, keine Friedenspflicht, Verhältnismäßigkeit.",
      "Aussperrung nur als Abwehr, verhältnismäßig, nicht gegen Gewerkschaftsmitglieder gezielt."
     ],
     "fallen": [
      "Ein wilder Streik ohne Gewerkschaft ist nicht rechtmäßig; der Betriebsrat darf nicht streiken.",
      "Die Urabstimmung schreibt das Gesetz nicht vor, sondern die Satzung der Gewerkschaft."
     ],
     "pruefung": "mittel",
     "pruefungText": "Die Streikarten und die Bedingungen für einen rechtmäßigen Streik werden häufig abgefragt.",
     "quelle": "Unterlagen"
    }
   }
  },
  {
   "id": "deu",
   "nummer": 91,
   "kurz": "Deutsch",
   "titel": "Deutsch: Briefe und E-Mails in der Kanzlei",
   "beschreibung": "DIN 5008, Schreibregeln, Pflichtangaben und Mandantenschreiben.",
   "farbe": "#4d7c0f",
   "lernziele": [
    "Ich kann einen Geschäftsbrief und eine E-Mail nach DIN 5008 aufbauen.",
    "Ich kenne die wichtigsten Schreibregeln und Pflichtangaben.",
    "Ich kann einen Termin bestätigen und Mandantenfragen schriftlich beantworten."
   ],
   "themen": [],
   "paragrafen": [
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "DIN 5008 (Ausgabe 2020-03)",
     "text": "Die DIN 5008 regelt Schreibweise und Gestaltung von Geschäftsbriefen. Sie ist kein Gesetz, aber der übliche Standard. Es gibt Form A (kleiner Briefkopf) und Form B (hoher Briefkopf)."
    },
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "Maße Form A und Form B",
     "text": "Briefkopf: Form A 27 mm, Form B 45 mm. Anschriftfeld ab Oberkante: 27 mm bzw. 45 mm. Informationsblock: 32 mm bzw. 50 mm. Falzmarken bei 87 und 192 mm bzw. 105 und 210 mm. Die Lochmarke liegt immer bei 148,5 mm."
    },
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "Ränder und Felder",
     "text": "Linker Rand 25 mm, rechter Rand mindestens 10 mm (üblich 20 mm). Das Anschriftfeld ist 85 × 45 mm groß und beginnt 20 mm vom linken Blattrand. Der Informationsblock beginnt 125 mm vom linken Blattrand. Die Schrift ist gut lesbar, im Text meist 11 bis 12 pt."
    },
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "Aufbau von oben nach unten",
     "text": "Briefkopf, Anschriftfeld (höchstens 6 Zeilen ohne Leerzeile), Informationsblock (Zeichen, Ansprechpartner, Telefon, E-Mail, Datum), Betreff, Anrede mit Komma, Text, „Mit freundlichen Grüßen“ ohne Komma, Firma und Unterschrift, Anlagen- und Verteilvermerk."
    },
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "Betreff und Anrede",
     "text": "Der Betreff steht ohne das Wort „Betreff“ und ohne Schlusspunkt, davor 2 Leerzeilen. Nach der Anrede („Sehr geehrte Frau Muster,“) folgt 1 Leerzeile. Absätze werden durch 1 Leerzeile getrennt."
    },
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "Folgeseiten",
     "text": "Folgeseiten werden nummeriert. Die Grußformel soll nicht allein auf der letzten Seite stehen."
    },
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "E-Mail nach DIN 5008",
     "text": "Eine geschäftliche E-Mail ist wie ein Brief aufgebaut, aber ohne Anschriftfeld und Falzmarken. An = Empfänger, Cc = zur Kenntnis (sichtbar), Bcc = verdeckt. Der Betreff ist kurz, aussagekräftig und wird immer ausgefüllt."
    },
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "E-Mail: Text und Signatur",
     "text": "Der Text steht linksbündig mit kurzen Absätzen und ohne manuelle Silbentrennung. Die Signatur enthält Name, Funktion, Firma, Anschrift, Telefon, E-Mail, Web und Pflichtangaben. Anlagen werden im Text erwähnt, zum Beispiel als PDF."
    },
    {
     "gruppe": "DIN 5008: Geschäftsbrief und E-Mail",
     "ref": "§ 57 StBerG, § 203 StGB",
     "text": "Steuerberater unterliegen der Verschwiegenheit. Vertrauliches sendest du nur verschlüsselt. Bei mehreren Empfängern, die sich nicht kennen, nutzt du Bcc (Datenschutz)."
    },
    {
     "gruppe": "Schreibregeln und Pflichtangaben",
     "ref": "Datum und Uhrzeit",
     "text": "Datum: 2026-11-30, 30.11.2026 oder 30. November 2026. Uhrzeit: 08:30 Uhr oder 8 Uhr."
    },
    {
     "gruppe": "Schreibregeln und Pflichtangaben",
     "ref": "Telefon, Geld, IBAN",
     "text": "Telefon: 0421 123456-12 oder +49 421 123456-12. Geldbetrag: 1.250,00 € oder 1 250,00 EUR. IBAN in Viererblöcken: DE12 3456 7890 1234 5678 90. Postfach in Zweiergruppen von rechts: Postfach 10 12 34."
    },
    {
     "gruppe": "Schreibregeln und Pflichtangaben",
     "ref": "Prozent, Paragraf, Abkürzungen",
     "text": "Prozent mit Leerzeichen: 19 %, aber „eine 19%ige Steuer“. Paragrafen: § 15 Abs. 1 UStG, §§ 4 ff. EStG. Abkürzungen mit Leerzeichen: z. B., d. h., u. a.; „usw.“ ohne."
    },
    {
     "gruppe": "Schreibregeln und Pflichtangaben",
     "ref": "Striche und Satzzeichen",
     "text": "Bindestrich ohne Leerzeichen: USt-Voranmeldung. Gedankenstrich oder „bis“: 8–12 Uhr oder 8 – 12 Uhr. Schrägstrich ohne Leerzeichen: 2025/2026. Nach Satzzeichen folgt ein Leerzeichen, davor keines. Klammern und Anführungszeichen stehen ohne Innenabstand."
    },
    {
     "gruppe": "Schreibregeln und Pflichtangaben",
     "ref": "§ 37a HGB, §§ 125, 177a HGB",
     "text": "Pflichtangaben gelten für Geschäftsbriefe jeder Form, auch für geschäftliche E-Mails. Der e. K. nennt Firma, Rechtsformzusatz, Ort, Registergericht und HR-Nummer. OHG und KG nennen Rechtsform, Sitz, Registergericht und Nummer."
    },
    {
     "gruppe": "Schreibregeln und Pflichtangaben",
     "ref": "§ 35a GmbHG, § 80 AktG",
     "text": "Die GmbH nennt Rechtsform, Sitz, Registergericht, Nummer und alle Geschäftsführer. Die AG nennt zusätzlich den Vorstand mit Vorsitzendem und den Aufsichtsratsvorsitzenden."
    },
    {
     "gruppe": "Schreibregeln und Pflichtangaben",
     "ref": "§ 126 BGB",
     "text": "Eine Unterschrift ist nötig, wo Schriftform gesetzlich verlangt wird. Die Merkliste vor dem Absenden: Anschrift (höchstens 6 Zeilen), Datum, Betreff, Leerzeilen, Unterschrift, Pflichtangaben, Anlagen."
    },
    {
     "gruppe": "Mandantenschreiben: Beispiele",
     "ref": "Terminbestätigung",
     "text": "Eine Terminbestätigung nennt Datum, Uhrzeit und Ort, bestätigt die telefonische Vereinbarung und erinnert an die mitzubringenden Unterlagen. Beispiel: letzter Einkommensteuerbescheid und Kaufvertrag über das Grundstück. Am Ende bittest du um rechtzeitige Absage."
    },
    {
     "gruppe": "Mandantenschreiben: Beispiele",
     "ref": "Beispiel: Absender und Gruß",
     "text": "In der Kanzlei unterschreibst du zum Beispiel mit „i. A. N. Müller, Steuerfachangestellter“ und nennst darunter die Kanzlei mit Anschrift, Telefon und E-Mail. Der Betreff lautet etwa „Bestätigung unseres Gesprächstermins am 28. Oktober 2026“."
    },
    {
     "gruppe": "Mandantenschreiben: Beispiele",
     "ref": "§ 2 Abs. 1, § 20 EStG",
     "text": "Einen Lottogewinn musst du in der Einkommensteuererklärung nicht angeben. Er gehört zu keiner der sieben Einkunftsarten. Zinsen aus angelegtem Geld sind dagegen Einkünfte aus Kapitalvermögen."
    },
    {
     "gruppe": "Mandantenschreiben: Beispiele",
     "ref": "§ 12 Nr. 1 EStG",
     "text": "Die Tilgung eines Bauspardarlehens wirkt sich beim selbst genutzten Haus nicht auf die Einkommensteuer aus: Es sind weder Werbungskosten noch Sonderausgaben. Eine Ausnahme kann bei einem zertifizierten Riester-Darlehen gelten."
    },
    {
     "gruppe": "Mandantenschreiben: Beispiele",
     "ref": "E-Mail an Mandanten",
     "text": "Beantworte die gestellten Fragen der Reihe nach und nummeriert, in einfacher Sprache und mit der Rechtsgrundlage. Alles Weitere bietest du für ein persönliches Gespräch an und schließt freundlich mit der Bitte um Rückmeldung."
    }
   ],
   "karten": [
    {
     "vorne": "Form A und Form B nach DIN 5008",
     "hinten": "Form A: Briefkopf 27 mm, Falzmarken 87 und 192 mm. Form B: Briefkopf 45 mm, Falzmarken 105 und 210 mm. Lochmarke immer 148,5 mm, linker Rand 25 mm."
    },
    {
     "vorne": "Aufbau eines Geschäftsbriefs",
     "hinten": "Briefkopf, Anschriftfeld (höchstens 6 Zeilen), Informationsblock mit Datum, Betreff, Anrede mit Komma, Text, Gruß ohne Komma, Firma und Unterschrift, Anlagen- und Verteilvermerk."
    },
    {
     "vorne": "Betreff, Anrede und Absätze",
     "hinten": "Betreff ohne das Wort „Betreff“ und ohne Punkt, davor 2 Leerzeilen. Nach der Anrede 1 Leerzeile, Absätze durch 1 Leerzeile getrennt."
    },
    {
     "vorne": "An, Cc und Bcc",
     "hinten": "An: Empfänger. Cc: zur Kenntnis, für alle sichtbar. Bcc: verdeckt, z. B. bei Empfängern, die sich nicht kennen. Der Betreff wird immer ausgefüllt."
    },
    {
     "vorne": "Zahlen richtig schreiben",
     "hinten": "Datum 2026-11-30 oder 30.11.2026, Uhrzeit 08:30 Uhr, Betrag 1.250,00 €, IBAN in Viererblöcken, Postfach in Zweiergruppen von rechts, Prozent mit Leerzeichen: 19 %."
    },
    {
     "vorne": "Striche und Abkürzungen",
     "hinten": "Bindestrich ohne Leerzeichen (USt-Voranmeldung), Strich für „bis“: 8–12 Uhr, Schrägstrich ohne Leerzeichen (2025/2026). Abkürzungen mit Leerzeichen: z. B., d. h."
    },
    {
     "vorne": "Pflichtangaben auf Geschäftsbriefen",
     "hinten": "e. K.: Firma, Rechtsformzusatz, Ort, Registergericht, HR-Nummer (§ 37a HGB). GmbH zusätzlich alle Geschäftsführer (§ 35a GmbHG). AG zusätzlich Vorstand und Aufsichtsratsvorsitz (§ 80 AktG). Gilt auch für E-Mails."
    },
    {
     "vorne": "Terminbestätigung an einen Mandanten",
     "hinten": "Datum, Uhrzeit und Ort nennen, die telefonische Vereinbarung bestätigen, an mitzubringende Unterlagen erinnern und um rechtzeitige Absage bitten. Unterschrift z. B. „i. A. M. Mustermann“."
    }
   ],
   "quiz": [
    {
     "frage": "Wie hoch ist der Briefkopf beim Geschäftsbrief nach DIN 5008, Form A?",
     "antworten": [
      "45 mm",
      "32 mm",
      "50 mm",
      "27 mm"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Form A hat einen kleinen Briefkopf von 27 mm, Form B einen hohen von 45 mm."
    },
    {
     "frage": "Wie schreibst du den Betreff in einem Geschäftsbrief nach DIN 5008?",
     "antworten": [
      "Ohne das Wort „Betreff“ und ohne Schlusspunkt",
      "Mit „Betreff:“ davor",
      "In Großbuchstaben mit Punkt",
      "Unterstrichen mit „Betr.“"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Der Betreff steht ohne Leitwort und ohne Punkt; davor stehen zwei Leerzeilen."
    },
    {
     "frage": "Wie steht die Grußformel richtig am Ende eines Briefes?",
     "antworten": [
      "Mit freundlichen Grüßen,",
      "Mit freundlichen Grüßen!",
      "Mit freundlichen Grüßen",
      "mit freundlichen Grüßen."
     ],
     "richtig": 2,
     "stufe": 1,
     "erklaerung": "Die Grußformel steht ohne Komma; nach der Anrede dagegen folgt ein Komma."
    },
    {
     "frage": "Wie viele Zeilen darf das Anschriftfeld höchstens haben?",
     "antworten": [
      "6 Zeilen ohne Leerzeile",
      "4 Zeilen",
      "9 Zeilen",
      "Beliebig viele"
     ],
     "richtig": 0,
     "stufe": 2,
     "erklaerung": "Das Anschriftfeld (85 × 45 mm) hat höchstens 6 Zeilen ohne Leerzeile."
    },
    {
     "frage": "Welche Schreibweise für einen Prozentsatz entspricht DIN 5008?",
     "antworten": [
      "19 %",
      "19%",
      "19 v.H.%",
      "19-%"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Zwischen Zahl und Prozentzeichen steht ein Leerzeichen. Nur bei Ableitungen wie „19%ige“ fällt es weg."
    },
    {
     "frage": "Wie wird eine IBAN nach DIN 5008 geschrieben?",
     "antworten": [
      "DE1234567890123456789 0",
      "DE-12-3456-7890-1234-5678-90",
      "DE12 3456 7890 1234 5678 90",
      "DE 12 34 56 78 90 12 34 56 78 90"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Die IBAN steht in Viererblöcken mit Leerzeichen."
    },
    {
     "frage": "Du schreibst eine E-Mail an mehrere Mandanten, die sich nicht kennen. Wohin gehören ihre Adressen?",
     "antworten": [
      "In das Feld An",
      "In das Feld Cc",
      "In die Betreffzeile",
      "In das Feld Bcc"
     ],
     "richtig": 3,
     "stufe": 2,
     "erklaerung": "Bei Bcc sehen die Empfänger die anderen Adressen nicht. Das schützt die Daten und die Verschwiegenheit (§ 57 StBerG)."
    },
    {
     "frage": "Was muss eine GmbH auf ihren Geschäftsbriefen und geschäftlichen E-Mails angeben?",
     "antworten": [
      "Nur Name und Anschrift",
      "Nur die Steuernummer",
      "Nur den Geschäftsführer mit Unterschrift",
      "Rechtsform, Sitz, Registergericht, Registernummer und alle Geschäftsführer"
     ],
     "richtig": 3,
     "stufe": 3,
     "erklaerung": "Die Pflichtangaben stehen in § 35a GmbHG und gelten auch für E-Mails."
    },
    {
     "frage": "Bei welcher Höhe liegt die Lochmarke auf einem DIN-A4-Geschäftsbrief?",
     "antworten": [
      "105 mm",
      "87 mm",
      "148,5 mm",
      "210 mm"
     ],
     "richtig": 2,
     "stufe": 3,
     "erklaerung": "Die Lochmarke liegt bei Form A und Form B immer bei 148,5 mm; die Falzmarken unterscheiden sich."
    },
    {
     "frage": "Welche Abkürzung ist nach DIN 5008 richtig geschrieben?",
     "antworten": [
      "z. B.",
      "z.B.",
      "zB",
      "z.b."
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Mehrteilige Abkürzungen erhalten ein Leerzeichen: z. B., d. h., u. a."
    },
    {
     "frage": "Ein Mandant schickt dir eine E-Mail mit drei Fragen. Wie antwortest du am besten?",
     "antworten": [
      "Nummeriert, der Reihe nach, einfach und mit Rechtsgrundlage",
      "In einem langen Absatz ohne Gliederung",
      "Nur mit einem Verweis auf das Gesetz",
      "Telefonisch, schriftlich niemals"
     ],
     "richtig": 0,
     "stufe": 1,
     "erklaerung": "Fragen nummeriert beantworten, Rechtsgrundlage nennen und für Weiteres ein Gespräch anbieten."
    },
    {
     "frage": "Wie verschickst du vertrauliche Unterlagen eines Mandanten per E-Mail?",
     "antworten": [
      "Als normale E-Mail mit Cc an den Chef",
      "Gar nicht, nur per Fax",
      "Nur verschlüsselt",
      "Unverschlüsselt, wenn der Betreff „vertraulich“ lautet"
     ],
     "richtig": 2,
     "stufe": 2,
     "erklaerung": "Steuerberater und ihre Mitarbeiter sind zur Verschwiegenheit verpflichtet, § 57 StBerG, § 203 StGB."
    }
   ],
   "raetsel": [],
   "themenInfo": {
    "DIN 5008: Geschäftsbrief und E-Mail": {
     "ueberblick": "Die DIN 5008 sagt, wie Geschäftsbriefe und E-Mails aussehen: Maße, Felder und Aufbau von oben nach unten. Sie ist kein Gesetz, aber der Standard in jeder Kanzlei.",
     "achten": [
      "Form A (Briefkopf 27 mm) und Form B (45 mm) unterscheiden.",
      "Reihenfolge: Briefkopf, Anschrift, Informationsblock, Betreff, Anrede, Text, Gruß, Unterschrift, Anlagen.",
      "Betreff ohne das Wort „Betreff“ und ohne Punkt; nach der Anrede ein Komma."
     ],
     "fallen": [
      "Nach „Mit freundlichen Grüßen“ steht kein Komma.",
      "Bei der E-Mail gibt es kein Anschriftfeld und keine Falzmarken.",
      "Vertrauliches nie unverschlüsselt senden."
     ],
     "pruefung": "hoch",
     "pruefungText": "In Klausuren zu Geschäftsbriefen wird die Gestaltung nach DIN 5008 häufig verlangt.",
     "quelle": "Unterlagen"
    },
    "Schreibregeln und Pflichtangaben": {
     "ueberblick": "Hier geht es um die richtige Schreibweise von Datum, Geld, IBAN, Prozent und Paragrafen und um die gesetzlichen Pflichtangaben auf Geschäftsbriefen.",
     "achten": [
      "Prozent immer mit Leerzeichen: 19 %.",
      "IBAN in Viererblöcken, Postfach in Zweiergruppen von rechts.",
      "Pflichtangaben nach Rechtsform: e. K. (§ 37a HGB), OHG/KG, GmbH (§ 35a GmbHG), AG (§ 80 AktG)."
     ],
     "fallen": [
      "Die Pflichtangaben stammen aus dem Gesetz, nicht aus der DIN.",
      "Auch E-Mails brauchen die Pflichtangaben."
     ],
     "pruefung": "mittel",
     "pruefungText": "Aus deinen Unterlagen vom 30.11.2026. Die Prüfungsrelevanz ist noch nicht bewertet.",
     "quelle": "Unterlagen"
    },
    "Mandantenschreiben: Beispiele": {
     "ueberblick": "Zwei Musterbeispiele aus der Kanzlei: eine Terminbestätigung und eine E-Mail, die Mandantenfragen zu Lottogewinn und Bauspardarlehen beantwortet.",
     "achten": [
      "Termin bestätigen: Datum, Uhrzeit, Ort, mitzubringende Unterlagen, Bitte um Absage.",
      "Fragen nummeriert beantworten und die Rechtsgrundlage nennen.",
      "Höflich schließen und ein Gespräch anbieten."
     ],
     "fallen": [
      "Nicht jede Einnahme ist steuerbar: Ein Lottogewinn gehört zu keiner Einkunftsart.",
      "Die Tilgung eines Darlehens für das selbst genutzte Haus ist steuerlich meist unbeachtlich."
     ],
     "pruefung": "mittel",
     "pruefungText": "Aus deinen Unterlagen vom 30.11.2026. Die Prüfungsrelevanz ist noch nicht bewertet.",
     "quelle": "Unterlagen"
    }
   }
  }
 ]
};
