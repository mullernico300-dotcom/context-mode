// Prüfungssimulator: Aufgabenbank. Erzeugt aus tools/pruefung/*.py – nicht von Hand ändern.
// Rechtsstand 2025/2026. Aufgaben sind angelehnt an Prüfungen der StBK Niedersachsen oder eigene Aufgaben im Prüfungsstil, keine Originalprüfungen.
window.PRUEFUNG_BEREICHE = {
 "zp-ao": {
  "titel": "Arbeitsabläufe organisieren",
  "kurz": "Arbeitsabläufe",
  "pruefung": "zp",
  "minuten": 45,
  "teil": "Zwischenprüfung, § 9"
 },
 "zp-stb": {
  "titel": "Steuererklärungen vorbereiten und Buchhaltungen bearbeiten",
  "kurz": "Steuer & Buchhaltung",
  "pruefung": "zp",
  "minuten": 75,
  "teil": "Zwischenprüfung, § 10"
 },
 "ap-stb": {
  "titel": "Sachverhalte steuerrechtlich beurteilen und in Steuererklärungen bearbeiten",
  "kurz": "Steuerwesen",
  "pruefung": "ap",
  "minuten": 130,
  "teil": "Abschlussprüfung, § 14, Gewicht 35 %"
 },
 "ap-fibu": {
  "titel": "Sachverhalte im Zusammenhang mit Finanzbuchhaltungen, Entgeltabrechnungen und Jahresabschlüssen bearbeiten",
  "kurz": "Rechnungswesen",
  "pruefung": "ap",
  "minuten": 110,
  "teil": "Abschlussprüfung, § 15, Gewicht 30 %"
 },
 "ap-wiso": {
  "titel": "Wirtschafts- und Sozialkunde",
  "kurz": "WiSo",
  "pruefung": "ap",
  "minuten": 60,
  "teil": "Abschlussprüfung, § 17, Gewicht 10 %"
 },
 "ap-ber": {
  "titel": "Mandantinnen- und Mandantenberatung mitgestalten",
  "kurz": "Mandantenberatung",
  "pruefung": "ap",
  "minuten": 30,
  "vorbereitung": 15,
  "teil": "Abschlussprüfung, § 16, Gewicht 25 %, Gesprächssimulation"
 }
};
window.PRUEFUNG_FRAGEN = [
{
"id": "zp-ao-01",
"bereich": "zp-ao",
"thema": "Abgabefristen",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 7,
"sachverhalt": "Jonas Brehm war bis Januar 2025 angestellter Elektroniker. Am 1. Februar 2025 hat er ein eigenes Elektrogeschäft eröffnet. In steuerlichen Angelegenheiten lässt er sich von Ihrer Kanzlei vertreten.",
"aufgabe": "Erläutern Sie, bis zu welchem Zeitpunkt die Einkommensteuererklärung 2025 abgegeben werden muss. Gehen Sie auch darauf ein, welche Frist ohne steuerliche Beratung gelten würde.",
"loesung": "**Ohne Beratung:** Die Erklärung ist spätestens sieben Monate nach Ablauf des Kalenderjahres abzugeben, also bis **31.07.2026** (§ 149 Abs. 2 Satz 1 AO).\n**Mit Beratung durch die Kanzlei:** Die Frist endet am letzten Tag des Monats Februar des zweiten auf das Steuerjahr folgenden Kalenderjahres (§ 149 Abs. 3 AO), also am 28.02.2027.\nDer 28.02.2027 ist ein **Sonntag**. Die Frist endet deshalb erst mit Ablauf des nächsten Werktags, **Montag, 01.03.2027** (§ 108 Abs. 3 AO).\nDas Finanzamt kann die Erklärung im Einzelfall vorab anfordern (§ 149 Abs. 4 AO); dann gilt eine Frist von vier Monaten nach Bekanntgabe der Anforderung.",
"schema": [
[
1,
"Ohne Beratung: 31.07.2026 (§ 149 Abs. 2 AO)"
],
[
2,
"Mit Beratung: letzter Tag im Februar des zweiten Folgejahres (§ 149 Abs. 3 AO)"
],
[
1,
"Datum 28.02.2027 genannt"
],
[
2,
"Sonntag erkannt, Fristende Montag 01.03.2027 (§ 108 Abs. 3 AO)"
],
[
1,
"Vorabanforderung durch das Finanzamt möglich"
]
],
"pruefung": "zp",
"hinweise": [
"Wer sich von einer Kanzlei helfen lässt, bekommt mehr Zeit für die Steuererklärung als jemand, der sie selbst macht.",
"Schau in § 149 Abs. 2 und 3 AO. Prüfe am Ende, auf welchen Wochentag das Fristende fällt (§ 108 Abs. 3 AO)."
]
},
{
"id": "zp-ao-02",
"bereich": "zp-ao",
"thema": "Einkommensteuer-Vorauszahlungen",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 5,
"sachverhalt": "Der Steuerberater teilt Jonas Brehm (Elektrogeschäft seit 01.02.2025) mit, dass er künftig Einkommensteuer-Vorauszahlungen leisten muss.",
"aufgabe": "Nennen Sie die Fälligkeitstermine der Vorauszahlungen und erläutern Sie kurz, wie deren Höhe festgelegt wird.",
"loesung": "Die Vorauszahlungen sind vierteljährlich fällig am **10. März, 10. Juni, 10. September und 10. Dezember** (§ 37 Abs. 1 EStG).\nDas Finanzamt setzt sie durch **Vorauszahlungsbescheid** fest. Grundlage ist die Einkommensteuer, die sich bei der letzten Veranlagung ergeben hat, bzw. bei einem Gründer die voraussichtliche Steuer nach seinen Angaben (§ 37 Abs. 3 EStG).",
"schema": [
[
1,
"10. März"
],
[
1,
"10. Juni"
],
[
1,
"10. September"
],
[
1,
"10. Dezember"
],
[
1,
"Festsetzung durch Vorauszahlungsbescheid nach voraussichtlicher Steuer (§ 37 Abs. 3 EStG)"
]
],
"pruefung": "zp",
"hinweise": [
"Vorauszahlungen sind Abschläge auf die spätere Einkommensteuer – wie Abschläge beim Strom.",
"Die vier Termine stehen in § 37 Abs. 1 EStG, die Festsetzung in § 37 Abs. 3 EStG."
]
},
{
"id": "zp-ao-03",
"bereich": "zp-ao",
"thema": "Dauerfristverlängerung",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 10,
"sachverhalt": "Jonas Brehm muss seine Umsatzsteuer-Voranmeldungen monatlich abgeben. Er möchte ab 2026 eine Dauerfristverlängerung beantragen. Seine Umsatzsteuer-Vorauszahlungen für Februar bis Dezember 2025 (elf Monate) betrugen zusammen 22.000 EUR. Er hat keine Dauerfristverlängerung im Jahr 2025 gehabt.",
"aufgabe": "a) Erläutern Sie, bis wann der Antrag gestellt werden muss.\nb) Erläutern Sie, welche weitere Verpflichtung mit dem Antrag verbunden ist, und berechnen Sie den Betrag.",
"loesung": "**a)** Der Antrag ist bis zu dem Zeitpunkt zu stellen, an dem die erste Voranmeldung des Jahres abzugeben ist, für die die Verlängerung gelten soll (§ 48 Abs. 1 UStDV). Die Voranmeldung Januar 2026 ist am 10.02.2026 fällig, also muss der Antrag bis **10.02.2026** gestellt werden.\n**b)** Monatszahler müssen eine **Sondervorauszahlung** anmelden und entrichten (§ 47 Abs. 1 UStDV). Sie beträgt ein Elftel der Vorauszahlungen des Vorjahres.\nWurde die Tätigkeit nur in einem Teil des Vorjahres ausgeübt, ist die Summe in eine Jahressumme umzurechnen (§ 47 Abs. 2 UStDV):\n- 22.000 EUR : 11 Monate × 12 Monate = 24.000 EUR\n- Sondervorauszahlung: 24.000 EUR : 11 = **2.181,82 EUR**\nSie ist bis 10.02.2026 zu zahlen und wird auf die Vorauszahlung für Dezember 2026 angerechnet (§ 48 Abs. 4 UStDV). Danach verlängern sich Abgabe- und Zahlungsfrist jeweils um einen Monat (§ 46 UStDV).",
"schema": [
[
2,
"Antragsfrist 10.02.2026"
],
[
1,
"Begründung: Termin der Januar-Voranmeldung (§ 48 Abs. 1 UStDV)"
],
[
2,
"Sondervorauszahlung 1/11 der Vorjahresvorauszahlungen (§ 47 Abs. 1 UStDV)"
],
[
2,
"Umrechnung auf das volle Jahr: 24.000 EUR (§ 47 Abs. 2 UStDV)"
],
[
1,
"Ergebnis 2.181,82 EUR"
],
[
1,
"Anrechnung auf die Dezember-Vorauszahlung"
],
[
1,
"Wirkung: Fristen verlängern sich um einen Monat"
]
],
"pruefung": "zp",
"hinweise": [
"Mit der Dauerfristverlängerung gibt man die Voranmeldung einen Monat später ab. Dafür zahlt man einmal im Jahr etwas „vorab“.",
"Antragsfrist: § 48 Abs. 1 UStDV. Höhe: 1/11 der Vorjahreszahlungen (§ 47 UStDV) – war er nicht das ganze Jahr tätig, erst auf zwölf Monate hochrechnen."
]
},
{
"id": "zp-ao-04",
"bereich": "zp-ao",
"thema": "Befugnis zur Hilfeleistung in Steuersachen",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 10,
"sachverhalt": "Die Auszubildende Lea Krüger wird von einem Bekannten gefragt, ob sie ihm kostenlos seine Einkommensteuererklärung erstellt. Außerdem möchte sie die Steuererklärung ihrer Eltern machen – ebenfalls ohne Bezahlung.",
"aufgabe": "a) Erläutern Sie, ob Lea die Steuererklärung für den Bekannten erstellen darf.\nb) Wie ist der Fall bei ihren Eltern zu beurteilen?",
"loesung": "**a)** Hilfeleistung in Steuersachen darf **geschäftsmäßig** nur von dazu befugten Personen ausgeübt werden, z. B. Steuerberatern (§§ 2, 3 StBerG). Das gilt ausdrücklich auch für **unentgeltliche** und nebenberufliche Tätigkeiten (§ 2 Satz 2 StBerG). Geschäftsmäßig handelt, wer selbständig und mit Wiederholungsabsicht tätig wird.\nLea ist nicht befugt. Eine solche Hilfeleistung ist verboten (§ 5 StBerG) und kann als Ordnungswidrigkeit mit Bußgeld geahndet werden (§ 160 StBerG). Sie darf die Erklärung also nicht erstellen.\n**b)** Erlaubt ist die unentgeltliche Hilfeleistung für **Angehörige** im Sinne des § 15 AO (§ 6 Nr. 2 StBerG). Eltern sind Verwandte in gerader Linie und damit Angehörige (§ 15 Abs. 1 Nr. 3 AO). Lea darf die Erklärung ihrer Eltern also kostenlos erstellen.",
"schema": [
[
2,
"Nur befugte Personen dürfen geschäftsmäßig helfen (§§ 2, 3 StBerG)"
],
[
2,
"Auch unentgeltliche Hilfe ist erfasst"
],
[
1,
"Lea ist nicht befugt – verboten (§ 5 StBerG)"
],
[
1,
"Ordnungswidrigkeit / Bußgeld (§ 160 StBerG)"
],
[
2,
"Ausnahme: unentgeltlich für Angehörige (§ 6 Nr. 2 StBerG)"
],
[
2,
"Eltern sind Angehörige (§ 15 AO) – erlaubt"
]
],
"pruefung": "zp",
"hinweise": [
"Steuerberatung für andere dürfen nur dafür zugelassene Personen anbieten – auch wenn es nichts kostet.",
"Prüfe §§ 2, 3, 5 StBerG für den Bekannten und die Ausnahme für Angehörige in § 6 Nr. 2 StBerG mit § 15 AO."
]
},
{
"id": "zp-ao-05",
"bereich": "zp-ao",
"thema": "Verschwiegenheit im Kanzleialltag",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Der Auszubildende Timo nimmt einen Anruf des Mandanten Carsten Kosel entgegen. Kosel berichtet aufgeregt, dass gerade eine unangemeldete Kassen-Nachschau des Finanzamts in seinem Café stattfindet, und will die Steuerberaterin sprechen. Timo läuft in den Besprechungsraum, in dem die Steuerberaterin mit einer anderen Mandantin spricht, und sagt laut: „Herr Kosel hat das Finanzamt im Laden und braucht sofort einen Rückruf!“",
"aufgabe": "a) Erläutern Sie, ob Timo richtig gehandelt hat.\nb) Beschreiben Sie, wie Timo hätte vorgehen sollen.",
"loesung": "**a)** Timo hat nicht richtig gehandelt.\n- Er hat gegen die **Verschwiegenheitspflicht** verstoßen. Sie gilt für die Steuerberaterin (§ 57 Abs. 1 StBerG) und für ihre Mitarbeiter (§ 62 StBerG). Schon die Tatsache, dass jemand Mandant ist, und erst recht eine Nachschau des Finanzamts sind geschützt.\n- Die unbefugte Weitergabe von Mandantengeheimnissen ist strafbar (§ 203 StGB) und verletzt den Datenschutz.\n- Außerdem stört er das Mandantengespräch und wirkt unprofessionell.\n**b)** Timo hätte eine **Gesprächsnotiz** schreiben sollen (Name, Rückrufnummer, Anliegen, Dringlichkeit, Uhrzeit) und sie der Steuerberaterin **diskret** übergeben, z. B. als Zettel ohne Inhalt für Dritte. Bei Eilbedürftigkeit hätte er einen anderen Berufsträger als Vertretung einschalten können. Dem Mandanten sagt er einen schnellen Rückruf zu.",
"schema": [
[
1,
"Nicht richtig gehandelt"
],
[
2,
"Verschwiegenheitspflicht verletzt (§ 57 / § 62 StBerG), auch das Mandatsverhältnis ist geschützt"
],
[
1,
"Strafbarkeit (§ 203 StGB) oder Datenschutz genannt"
],
[
1,
"Störung des laufenden Gesprächs"
],
[
2,
"Diskrete schriftliche Gesprächsnotiz mit Inhalt"
],
[
1,
"Vertretung oder schneller Rückruf organisiert"
]
],
"pruefung": "zp",
"hinweise": [
"Schon die Information, dass jemand Mandant ist, ist ein Geheimnis der Kanzlei.",
"Denk an § 57 und § 62 StBerG und § 203 StGB. Wie gibt man der Chefin eine dringende Nachricht, ohne dass Dritte mithören?"
]
},
{
"id": "zp-ao-06",
"bereich": "zp-ao",
"thema": "Datenschutz beim Datentransport",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 10,
"sachverhalt": "Die Steuerfachangestellte Saskia soll beim Mandanten die Buchführungsdaten des Quartals abholen, weil der Mandant keine elektronische Übermittlung möchte. Den verschlüsselten Kanzlei-USB-Stick hat sie vergessen. Sie speichert die Daten deshalb auf ihrem privaten, unverschlüsselten USB-Stick.",
"aufgabe": "Erläutern Sie, ob diese Vorgehensweise datenschutzrechtlich zu empfehlen ist, und schlagen Sie bessere Lösungen vor.",
"loesung": "Die Vorgehensweise ist **nicht zu empfehlen**.\n- Buchführungsdaten enthalten personenbezogene Daten (z. B. Kunden, Lieferanten, Mitarbeiter). Sie müssen so verarbeitet werden, dass ihre Sicherheit gewährleistet ist – Grundsatz der **Integrität und Vertraulichkeit** (Art. 5 Abs. 1 Buchst. f DSGVO).\n- Die Kanzlei muss geeignete **technische und organisatorische Maßnahmen** treffen, insbesondere Verschlüsselung (Art. 32 DSGVO).\n- Risiken: Verlust oder Diebstahl des Sticks, Schadsoftware vom privaten Gerät, keine Kontrolle über spätere Löschung, Daten verlassen den Verantwortungsbereich der Kanzlei.\n- Zusätzlich ist die Verschwiegenheitspflicht berührt (§ 57 StBerG, § 203 StGB).\n- Geht der Stick verloren, liegt eine Datenpanne vor, die binnen **72 Stunden** der Aufsichtsbehörde zu melden ist (Art. 33 DSGVO).\n**Besser:** den Kanzlei-Stick holen oder einen neuen Termin vereinbaren, die Daten verschlüsselt über ein Kanzleiportal (z. B. DATEV Unternehmen online) übertragen oder ausschließlich verschlüsselte Kanzlei-Hardware nutzen.",
"schema": [
[
1,
"Nicht zu empfehlen"
],
[
2,
"Integrität und Vertraulichkeit (Art. 5 DSGVO)"
],
[
2,
"Technisch-organisatorische Maßnahmen / Verschlüsselung (Art. 32 DSGVO)"
],
[
2,
"Mindestens zwei konkrete Risiken"
],
[
1,
"Meldepflicht bei Verlust binnen 72 Stunden (Art. 33 DSGVO)"
],
[
2,
"Sichere Alternativen genannt"
]
],
"pruefung": "zp",
"hinweise": [
"Buchführungsdaten sind voller Namen und Zahlen von Menschen – sie müssen gut geschützt transportiert werden.",
"Prüfe Art. 5 Abs. 1 Buchst. f und Art. 32 DSGVO. Was passiert, wenn der Stick verloren geht (Art. 33)? Welche sicheren Wege gibt es?"
]
},
{
"id": "zp-ao-07",
"bereich": "zp-ao",
"thema": "Einspruchsfrist berechnen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Der Einkommensteuerbescheid 2024 der Mandantin Petra Lindner trägt das Datum Montag, 2. Februar 2026. Er wurde an diesem Tag mit einfachem Brief zur Post gegeben. Frau Lindner meint, die Einspruchsfrist ende am 2. März 2026.",
"aufgabe": "Berechnen Sie das Ende der Einspruchsfrist und begründen Sie Ihre Lösung mit den gesetzlichen Vorschriften.",
"loesung": "Die Einspruchsfrist beträgt **einen Monat nach Bekanntgabe** des Bescheids (§ 355 Abs. 1 AO).\nEin per Post übermittelter Verwaltungsakt gilt am **vierten Tag nach der Aufgabe zur Post** als bekanntgegeben (§ 122 Abs. 2 Nr. 1 AO, seit 2025 vier statt drei Tage).\n- Aufgabe zur Post: Montag, 02.02.2026\n- Bekanntgabe: **Freitag, 06.02.2026** (Werktag, keine Verschiebung)\nDer Tag der Bekanntgabe wird nicht mitgerechnet (§ 108 Abs. 1 AO i. V. m. § 187 Abs. 1 BGB). Die Frist endet mit Ablauf des Tages im Folgemonat, der dieselbe Zahl trägt (§ 188 Abs. 2 BGB):\n- Fristende: **Freitag, 06.03.2026, 24 Uhr** – ein Werktag, also keine Verschiebung nach § 108 Abs. 3 AO.\nFrau Lindner irrt: Maßgeblich ist nicht das Bescheiddatum, sondern der Tag der Bekanntgabe.",
"schema": [
[
1,
"Einspruchsfrist ein Monat (§ 355 AO)"
],
[
2,
"Bekanntgabe am vierten Tag: 06.02.2026 (§ 122 Abs. 2 AO)"
],
[
1,
"Werktag – keine Verschiebung geprüft"
],
[
1,
"Berechnung nach §§ 187, 188 BGB"
],
[
2,
"Fristende 06.03.2026"
],
[
1,
"Bescheiddatum ist nicht maßgeblich – Mandantin irrt"
]
],
"pruefung": "zp",
"hinweise": [
"Die Frist läuft nicht ab dem Datum auf dem Bescheid, sondern ab dem Tag, an dem er als angekommen gilt.",
"Bekanntgabe: § 122 Abs. 2 Nr. 1 AO (vierter Tag). Dann ein Monat nach § 355 AO, berechnet mit §§ 187, 188 BGB. Wochenende prüfen."
]
},
{
"id": "zp-ao-08",
"bereich": "zp-ao",
"thema": "Fristenkontrolle organisieren",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "In Ihrer Kanzlei ist im letzten Jahr eine Einspruchsfrist versäumt worden. Die Kanzleileitung bittet Sie, Vorschläge für eine sichere Fristenkontrolle zu machen.",
"aufgabe": "Nennen und erläutern Sie drei Maßnahmen, mit denen die Kanzlei sicherstellt, dass keine Fristen versäumt werden.",
"loesung": "Mögliche Maßnahmen (drei genügen):\n- **Zentraler Fristenkalender** (digital): Jede Frist wird sofort beim Posteingang mit Eingangsdatum eingetragen; Bekanntgabetag und Fristende werden berechnet.\n- **Vorfristen** als Wiedervorlage, z. B. eine Woche vor Fristablauf, damit Zeit zum Handeln bleibt.\n- **Vier-Augen-Prinzip:** Eine Frist wird erst gelöscht, wenn die Erledigung (z. B. Einspruch versandt) nachgewiesen ist.\n- **Vertretungsregelung** bei Urlaub oder Krankheit, damit Fristen nicht liegen bleiben.\n- **Postausgangskontrolle** mit Nachweis (z. B. Sendeprotokoll, ELSTER-Übertragungsprotokoll).",
"schema": [
[
2,
"Erste Maßnahme mit Erläuterung"
],
[
2,
"Zweite Maßnahme mit Erläuterung"
],
[
2,
"Dritte Maßnahme mit Erläuterung"
]
],
"pruefung": "zp",
"hinweise": [
"Fristen werden meist nicht vergessen, weil jemand faul ist, sondern weil sie nirgends zuverlässig notiert sind.",
"Denk an Kalender, Vorfristen, Kontrolle vor dem Löschen, Vertretung und Nachweis des Versands."
]
},
{
"id": "zp-ao-09",
"bereich": "zp-ao",
"thema": "Probezeit in der Ausbildung",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Im Ausbildungsvertrag der Auszubildenden Anja Seefeld vom 01.08.2025 ist eine Probezeit von sechs Monaten vereinbart.",
"aufgabe": "Erläutern Sie, ob die vereinbarte Probezeit zulässig ist, und was während der Probezeit für eine Kündigung gilt.",
"loesung": "Die Probezeit muss **mindestens einen Monat und darf höchstens vier Monate** betragen (§ 20 Satz 2 BBiG). Sechs Monate sind **unzulässig**.\nDie Vereinbarung ist insoweit nichtig, weil sie zuungunsten der Auszubildenden vom Gesetz abweicht (§ 25 BBiG). Die Probezeit beträgt höchstens vier Monate und endet am **30.11.2025**.\nWährend der Probezeit kann das Ausbildungsverhältnis von beiden Seiten **jederzeit ohne Einhalten einer Frist** gekündigt werden (§ 22 Abs. 1 BBiG), aber nur **schriftlich** (§ 22 Abs. 3 BBiG).",
"schema": [
[
2,
"Rahmen ein bis vier Monate (§ 20 BBiG)"
],
[
1,
"Sechs Monate unzulässig"
],
[
1,
"Höchstens vier Monate – Ende 30.11.2025"
],
[
2,
"Kündigung jederzeit ohne Frist, schriftlich (§ 22 Abs. 1, 3 BBiG)"
]
],
"pruefung": "zp",
"hinweise": [
"Die Probezeit in der Ausbildung hat feste Grenzen nach unten und oben.",
"Grenzen: § 20 BBiG. Was gilt, wenn der Vertrag schlechter für die Azubine ist (§ 25 BBiG)? Kündigung in der Probezeit: § 22 Abs. 1 und 3 BBiG."
]
},
{
"id": "zp-ao-10",
"bereich": "zp-ao",
"thema": "Fristlose Kündigung in der Ausbildung",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 12,
"sachverhalt": "Steuerberater Michael Schöne erfährt am Sonntag, 02.03.2025, dass seine Auszubildende Anja Seefeld Außenstehenden von der wirtschaftlichen Lage eines Mandanten erzählt hat. Die Probezeit ist abgelaufen. Mit Schreiben vom 21.03.2025 kündigt er ihr fristlos und nennt den Grund.",
"aufgabe": "a) Erläutern Sie, ob ein Grund für eine fristlose Kündigung vorliegt.\nb) Erläutern Sie, ob die Kündigung rechtswirksam ist.",
"loesung": "**a)** Nach der Probezeit kann der Ausbildende nur noch **aus einem wichtigen Grund ohne Kündigungsfrist** kündigen (§ 22 Abs. 2 Nr. 1 BBiG).\nAuszubildende müssen über Betriebs- und Geschäftsgeheimnisse Stillschweigen wahren (§ 13 Satz 2 Nr. 6 BBiG); für Mitarbeiter einer Steuerkanzlei gilt zusätzlich § 62 StBerG. Die Weitergabe von Mandanteninformationen ist ein **schwerer Vertrauensbruch** und grundsätzlich ein wichtiger Grund. Eine vorherige Abmahnung ist bei so schweren Verstößen in der Regel entbehrlich.\n**b)** Die Kündigung muss schriftlich mit Angabe der Gründe erfolgen (§ 22 Abs. 3 BBiG) – das ist erfüllt.\nSie ist aber **unwirksam**, wenn die zugrunde liegenden Tatsachen dem Kündigenden länger als **zwei Wochen** bekannt sind (§ 22 Abs. 4 Satz 1 BBiG). Kenntnis am 02.03.2025 – die Frist endete Mitte März (16.03., wegen des Sonntags spätestens 17.03.2025). Die Kündigung vom 21.03.2025 ist **zu spät** und damit unwirksam.",
"schema": [
[
2,
"Nach der Probezeit nur aus wichtigem Grund (§ 22 Abs. 2 Nr. 1 BBiG)"
],
[
2,
"Verschwiegenheitsverstoß = wichtiger Grund (§ 13 BBiG / § 62 StBerG)"
],
[
1,
"Abmahnung entbehrlich"
],
[
2,
"Zwei-Wochen-Frist (§ 22 Abs. 4 BBiG)"
],
[
2,
"Fristablauf Mitte März – 21.03. zu spät"
],
[
1,
"Kündigung unwirksam"
],
[
2,
"Schriftform mit Gründen (§ 22 Abs. 3 BBiG) geprüft"
]
],
"pruefung": "zp",
"hinweise": [
"Nach der Probezeit kann der Betrieb nur noch aus einem schweren Grund fristlos kündigen – und muss sich dabei beeilen.",
"Wichtiger Grund: § 22 Abs. 2 BBiG mit § 13 BBiG / § 62 StBerG. Zwei-Wochen-Frist: § 22 Abs. 4 BBiG – ab Kenntnis zählen."
]
},
{
"id": "zp-ao-11",
"bereich": "zp-ao",
"thema": "Anrechnung der Berufsschulzeit",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Arbeitsabläufe organisieren (StBK Niedersachsen)",
"punkte": 10,
"sachverhalt": "Die volljährige Auszubildende Jessica Jakob hat laut Ausbildungsvertrag eine Ausbildungszeit von 40 Stunden an fünf Tagen (8 Stunden täglich). Berufsschulunterricht hat sie dienstags von 8:00 bis 13:10 Uhr (sechs Unterrichtsstunden zu je 45 Minuten) und freitags von 8:00 bis 11:20 Uhr (vier Unterrichtsstunden).",
"aufgabe": "Erläutern Sie, wie die Berufsschultage auf die wöchentliche Ausbildungszeit angerechnet werden, und ermitteln Sie, wie viele Stunden Jessica in dieser Woche noch in der Kanzlei arbeiten muss.",
"loesung": "**Dienstag:** Es ist ein Berufsschultag mit **mehr als fünf Unterrichtsstunden** zu je mindestens 45 Minuten. An einem solchen Tag darf Jessica einmal in der Woche **nicht mehr beschäftigt** werden (§ 15 Abs. 1 Satz 2 Nr. 2 BBiG). Er wird mit der **durchschnittlichen täglichen Ausbildungszeit von 8 Stunden** angerechnet (§ 15 Abs. 2 Nr. 2 BBiG).\n**Freitag:** Angerechnet wird die **Unterrichtszeit einschließlich der Pausen** (§ 15 Abs. 2 Nr. 1 BBiG): 8:00 bis 11:20 Uhr = **3 Stunden 20 Minuten**. Danach kann sie in die Kanzlei.\n**Berechnung:**\n- 40 Std. − 8 Std. (Dienstag) − 3 Std. 20 Min. (Freitag) = **28 Std. 40 Min.** Ausbildungszeit in der Kanzlei.",
"schema": [
[
2,
"Dienstag: mehr als fünf Stunden – Beschäftigungsverbot (§ 15 Abs. 1 BBiG)"
],
[
2,
"Dienstag mit 8 Stunden angerechnet (§ 15 Abs. 2 Nr. 2 BBiG)"
],
[
2,
"Freitag: Unterrichtszeit inkl. Pausen = 3 Std. 20 Min. (§ 15 Abs. 2 Nr. 1 BBiG)"
],
[
2,
"Rest des Freitags im Betrieb möglich"
],
[
2,
"Ergebnis 28 Std. 40 Min."
]
],
"pruefung": "zp",
"hinweise": [
"Berufsschule zählt als Ausbildungszeit. Ein langer Schultag zählt wie ein ganzer Arbeitstag.",
"§ 15 Abs. 1 und 2 BBiG: mehr als fünf Stunden à 45 Minuten → Tag mit Durchschnitt anrechnen; kurzer Tag → Unterricht inklusive Pausen."
]
},
{
"id": "zp-ao-12",
"bereich": "zp-ao",
"thema": "Informationsbeschaffung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Ein Mandant fragt nach einer Gesetzesänderung, die er in den Nachrichten gehört hat. Ihre Ausbilderin bittet Sie, sich zuverlässig über den aktuellen Stand zu informieren.",
"aufgabe": "Nennen Sie drei geeignete Informationsquellen und beurteilen Sie jeweils kurz ihre Verlässlichkeit.",
"loesung": "Geeignete Quellen (drei genügen):\n- **Gesetzestexte** (z. B. gesetze-im-internet.de, Bundesgesetzblatt): amtlich und verbindlich, aber ohne Erläuterung.\n- **BMF-Schreiben / Bundessteuerblatt:** Verwaltungsauffassung, bindet die Finanzämter – wichtig für die Praxis.\n- **Fachdatenbanken** (z. B. DATEV LEXinform, NWB, Haufe): aktuell, kommentiert, Quellen nachvollziehbar.\n- **Rundschreiben der Steuerberaterkammer**, Fachzeitschriften: verlässlich, mit Praxishinweisen.\n- Nachrichten und soziale Medien eignen sich nur als Hinweis – Inhalte immer an amtlichen Quellen prüfen.",
"schema": [
[
2,
"Erste Quelle mit Beurteilung"
],
[
2,
"Zweite Quelle mit Beurteilung"
],
[
2,
"Dritte Quelle mit Beurteilung"
]
],
"pruefung": "zp",
"hinweise": [
"Nicht jede Quelle ist gleich zuverlässig – ein Gesetzblatt ist sicherer als ein Forum.",
"Denk an amtliche Quellen (Gesetze, BMF), Fachdatenbanken und Kammern. Bewerte jeweils Aktualität und Verlässlichkeit."
]
},
{
"id": "zp-stb-01",
"bereich": "zp-stb",
"thema": "Bruttoarbeitslohn",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Mia Berger ist das ganze Jahr 2025 angestellt. Ihr Bruttogehalt beträgt 3.400 EUR monatlich, im Dezember erhält sie zusätzlich 1.700 EUR Weihnachtsgeld. Ihr Arbeitgeber zahlt ihr zusätzlich zum ohnehin geschuldeten Lohn monatlich 150 EUR für die Unterbringung ihrer dreijährigen Tochter in einem Kindergarten. Außerdem erhält sie jeden Monat einen Tankgutschein im Wert von 50 EUR.",
"aufgabe": "Ermitteln Sie den steuerpflichtigen Bruttoarbeitslohn 2025. Nichtansätze sind zu begründen.",
"loesung": "- Gehalt: 3.400 EUR × 12 = **40.800 EUR**\n- Weihnachtsgeld: **1.700 EUR**\n- Kindergartenzuschuss: **steuerfrei**, weil er zusätzlich zum ohnehin geschuldeten Lohn für ein nicht schulpflichtiges Kind gezahlt wird (§ 3 Nr. 33 EStG).\n- Tankgutschein: Sachbezug bis **50 EUR im Monat** bleibt außer Ansatz (§ 8 Abs. 2 Satz 11 EStG) – Freigrenze eingehalten.\n**Steuerpflichtiger Bruttoarbeitslohn: 42.500 EUR**",
"schema": [
[
1,
"Gehalt 40.800 EUR"
],
[
1,
"Weihnachtsgeld 1.700 EUR"
],
[
1,
"Kindergartenzuschuss steuerfrei"
],
[
1,
"Begründung § 3 Nr. 33 EStG (zusätzlich, nicht schulpflichtig)"
],
[
1,
"Gutschein: 50-EUR-Freigrenze (§ 8 Abs. 2 Satz 11 EStG)"
],
[
1,
"Ergebnis 42.500 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Zum Arbeitslohn gehört alles, was der Arbeitgeber für die Arbeit zahlt – mit ein paar steuerfreien Ausnahmen.",
"Addiere die laufenden und einmaligen Zahlungen und prüfe jede Sonderleistung gegen § 3 EStG und § 8 EStG."
]
},
{
"id": "zp-stb-02",
"bereich": "zp-stb",
"thema": "Personalrabatt",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 5,
"sachverhalt": "Sandro Santini arbeitet bei einem Modehändler. Am 21.07.2025 kauft er aus dem Sortiment seines Arbeitgebers Lederbekleidung für 1.800 EUR. Im Laden wird diese Ware Kunden für 3.500 EUR angeboten.",
"aufgabe": "Ermitteln Sie den steuerpflichtigen geldwerten Vorteil.",
"loesung": "Für Waren, die der Arbeitgeber nicht überwiegend für seine Arbeitnehmer herstellt oder vertreibt, gilt die **Rabattregelung** (§ 8 Abs. 3 EStG):\n- Endpreis 3.500 EUR × 96 % = 3.360 EUR\n- abzüglich gezahltes Entgelt 1.800 EUR = 1.560 EUR\n- abzüglich Rabattfreibetrag 1.080 EUR\n- **Steuerpflichtiger geldwerter Vorteil: 480 EUR**",
"schema": [
[
1,
"Rabattregelung § 8 Abs. 3 EStG"
],
[
1,
"96 % des Endpreises = 3.360 EUR"
],
[
1,
"Vorteil vor Freibetrag 1.560 EUR"
],
[
1,
"Rabattfreibetrag 1.080 EUR"
],
[
1,
"Ergebnis 480 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Mitarbeiter, die billiger einkaufen, haben einen Vorteil. Ein Teil davon bleibt steuerfrei.",
"§ 8 Abs. 3 EStG: Endpreis minus 4 %, dann den Rabattfreibetrag von 1.080 EUR beachten."
]
},
{
"id": "zp-stb-03",
"bereich": "zp-stb",
"thema": "Entfernungspauschale",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 5,
"sachverhalt": "Sandro Santini fährt 2025 an 210 Tagen mit seinem eigenen Pkw zur 32 km entfernten ersten Tätigkeitsstätte. An acht dieser Tage fuhr er wegen eines Abendtermins zweimal hin und zurück.",
"aufgabe": "Berechnen Sie die Entfernungspauschale 2025.",
"loesung": "Die Entfernungspauschale gilt je Arbeitstag für die **einfache Entfernung**, unabhängig vom Verkehrsmittel (§ 9 Abs. 1 Satz 3 Nr. 4 EStG):\n- erste 20 km × 0,30 EUR = 6,00 EUR\n- ab dem 21. km: 12 km × 0,38 EUR = 4,56 EUR\n- je Tag 10,56 EUR × 210 Tage = **2.217,60 EUR** (aufgerundet 2.218 EUR)\nDie zweite Fahrt an acht Tagen bleibt unberücksichtigt, weil je Arbeitstag nur eine Fahrt angesetzt wird.",
"schema": [
[
1,
"0,30 EUR für die ersten 20 km"
],
[
1,
"0,38 EUR ab dem 21. km"
],
[
1,
"210 Tage × 10,56 EUR = 2.217,60 EUR"
],
[
1,
"Doppelfahrten ohne Ansatz"
],
[
1,
"Rechtsgrundlage § 9 Abs. 1 Satz 3 Nr. 4 EStG"
]
],
"pruefung": "zp",
"hinweise": [
"Für den Weg zur Arbeit gibt es eine Pauschale pro Arbeitstag – egal ob Auto oder Rad.",
"§ 9 Abs. 1 Satz 3 Nr. 4 EStG: Entfernungskilometer × Tage × Satz. Tage, an denen er nicht gefahren ist, zählen nicht."
]
},
{
"id": "zp-stb-04",
"bereich": "zp-stb",
"thema": "Homeoffice-Pauschale",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 4,
"sachverhalt": "Marie Santini arbeitet 2025 an 90 Tagen ausschließlich von zu Hause. An den übrigen 130 Arbeitstagen fährt sie mit dem Fahrrad zu ihrem Büro in der Kanzlei, wo ihr ein fester Arbeitsplatz zur Verfügung steht.",
"aufgabe": "Ermitteln Sie die abziehbare Tagespauschale für das häusliche Arbeiten.",
"loesung": "Für jeden Tag, an dem sie überwiegend zu Hause arbeitet und **nicht** die erste Tätigkeitsstätte aufsucht, gibt es eine **Tagespauschale von 6 EUR**, höchstens **1.260 EUR** im Jahr (§ 9 Abs. 5 i. V. m. § 4 Abs. 5 Satz 1 Nr. 6c EStG).\n- 90 Tage × 6 EUR = **540 EUR**\nAn den 130 Bürotagen gibt es keine Pauschale, weil ihr dort ein Arbeitsplatz zur Verfügung steht; für diese Tage gilt die Entfernungspauschale.",
"schema": [
[
1,
"6 EUR je Homeoffice-Tag"
],
[
1,
"90 × 6 = 540 EUR"
],
[
1,
"Bürotage ohne Pauschale – Arbeitsplatz vorhanden"
],
[
1,
"Höchstbetrag 1.260 EUR / Rechtsgrundlage"
]
],
"pruefung": "zp",
"hinweise": [
"Für Tage, an denen man nur zu Hause arbeitet, gibt es einen festen Betrag pro Tag – mit Höchstgrenze.",
"§ 4 Abs. 5 Satz 1 Nr. 6c EStG: Tagespauschale je Homeoffice-Tag, Jahreshöchstbetrag prüfen."
]
},
{
"id": "zp-stb-05",
"bereich": "zp-stb",
"thema": "Arbeitsmittel",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 5,
"sachverhalt": "Marie Santini kauft am 10.10.2025 einen höhenverstellbaren Schreibtisch für 1.428 EUR (1.200 EUR netto), den sie ausschließlich beruflich nutzt (Nutzungsdauer 13 Jahre). Außerdem kauft sie ein Fachbuch für 45 EUR.",
"aufgabe": "Ermitteln Sie die Werbungskosten für diese Arbeitsmittel 2025.",
"loesung": "Arbeitnehmer dürfen Arbeitsmittel sofort abziehen, wenn die Anschaffungskosten **ohne Umsatzsteuer 800 EUR** nicht übersteigen (§ 9 Abs. 1 Satz 3 Nr. 7 i. V. m. § 6 Abs. 2 EStG) – brutto also bis 952 EUR.\n- Schreibtisch: 1.200 EUR netto > 800 EUR → **Abschreibung** über 13 Jahre, monatsgenau ab Oktober (§ 7 Abs. 1 Satz 4 EStG): 1.428 EUR : 13 × 3/12 = **27,46 EUR**\n- Fachbuch: **45 EUR** sofort\n- **Werbungskosten: 72,46 EUR**",
"schema": [
[
1,
"Grenze 800 EUR netto / 952 EUR brutto"
],
[
1,
"Schreibtisch muss abgeschrieben werden"
],
[
1,
"Zeitanteilig 3/12 = 27,46 EUR"
],
[
1,
"Fachbuch 45 EUR sofort"
],
[
1,
"Summe 72,46 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Teure Arbeitsmittel werden über die Nutzungsdauer verteilt, günstige sofort abgezogen.",
"Grenze für den Sofortabzug ist der Nettobetrag (§ 9 Abs. 1 Satz 3 Nr. 6 und 7 EStG, § 6 Abs. 2 EStG). Darüber: AfA ab dem Monat der Anschaffung."
]
},
{
"id": "zp-stb-06",
"bereich": "zp-stb",
"thema": "Reisekosten bei Fortbildung",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Marie Santini fährt vom 12.02. bis 16.02.2025 mit ihrem eigenen Pkw zu einer 275 km entfernten Fortbildung nach Nürnberg. Die Seminargebühr trägt ihr Arbeitgeber, sonst erstattet er nichts. Für vier Übernachtungen ohne Frühstück zahlt sie 320 EUR.",
"aufgabe": "Ermitteln Sie die abziehbaren Werbungskosten für diese Reise.",
"loesung": "- **Fahrtkosten:** 275 km × 2 × 0,30 EUR = **165,00 EUR** (je gefahrenem Kilometer, § 9 Abs. 1 Satz 3 Nr. 4a EStG)\n- **Verpflegungsmehraufwand** (§ 9 Abs. 4a EStG):\n  - Anreisetag 12.02.: 14 EUR\n  - drei volle Tage (13.–15.02.): 3 × 28 EUR = 84 EUR\n  - Abreisetag 16.02.: 14 EUR\n  - zusammen **112,00 EUR**\n- **Übernachtung:** tatsächliche Kosten **320,00 EUR**\n- **Werbungskosten: 597,00 EUR**",
"schema": [
[
1,
"Fahrt mit 0,30 EUR je gefahrenem km"
],
[
1,
"Fahrtkosten 165 EUR"
],
[
1,
"An- und Abreisetag je 14 EUR"
],
[
1,
"Volle Tage 3 × 28 EUR"
],
[
1,
"Übernachtung 320 EUR"
],
[
1,
"Summe 597 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Bei einer Fortbildungsreise zählen Fahrt, Übernachtung und Verpflegungspauschalen.",
"Fahrt: 0,30 EUR je gefahrenem km. Verpflegung: 14/28/14 EUR, Kürzungen für gestelltes Essen. Was der Arbeitgeber zahlt, zählt nicht."
]
},
{
"id": "zp-stb-07",
"bereich": "zp-stb",
"thema": "Arbeitnehmer-Pauschbetrag",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 3,
"sachverhalt": "Thomas Lehmann hat 2025 einen Bruttoarbeitslohn von 36.000 EUR. Er kann Werbungskosten von 980 EUR nachweisen.",
"aufgabe": "Ermitteln Sie seine Einkünfte aus nichtselbständiger Arbeit.",
"loesung": "Ohne Nachweis wird ein **Arbeitnehmer-Pauschbetrag von 1.230 EUR** abgezogen (§ 9a Satz 1 Nr. 1 Buchst. a EStG). Die nachgewiesenen 980 EUR sind niedriger, also wird der Pauschbetrag angesetzt.\n- 36.000 EUR − 1.230 EUR = **34.770 EUR**",
"schema": [
[
1,
"Pauschbetrag 1.230 EUR"
],
[
1,
"Vergleich: Pauschbetrag höher"
],
[
1,
"Einkünfte 34.770 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Ohne Belege bekommt jeder Arbeitnehmer einen Mindestabzug.",
"§ 9a Satz 1 Nr. 1 Buchst. a EStG: Pauschbetrag mit den nachgewiesenen Werbungskosten vergleichen – der höhere Betrag zählt."
]
},
{
"id": "zp-stb-08",
"bereich": "zp-stb",
"thema": "Arbeitslosengeld",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 4,
"sachverhalt": "Sandro Santini war vom 01.01. bis 28.02.2025 arbeitslos und erhielt Arbeitslosengeld von insgesamt 4.050 EUR.",
"aufgabe": "Erläutern Sie die steuerliche Behandlung des Arbeitslosengeldes.",
"loesung": "- Arbeitslosengeld ist **steuerfrei** (§ 3 Nr. 2 Buchst. a EStG) und gehört nicht zu den Einkünften.\n- Es unterliegt aber dem **Progressionsvorbehalt** (§ 32b EStG): Es erhöht den Steuersatz für das übrige Einkommen.\n- Weil die Lohnersatzleistung mehr als 410 EUR beträgt, besteht eine **Pflicht zur Abgabe** der Einkommensteuererklärung (§ 46 Abs. 2 Nr. 1 EStG).",
"schema": [
[
1,
"Steuerfrei (§ 3 Nr. 2 EStG)"
],
[
1,
"Nicht in den Einkünften"
],
[
1,
"Progressionsvorbehalt (§ 32b EStG)"
],
[
1,
"Pflichtveranlagung, da mehr als 410 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Arbeitslosengeld ist steuerfrei, macht aber den Steuersatz auf das übrige Einkommen höher.",
"§ 3 Nr. 2 EStG und Progressionsvorbehalt § 32b EStG."
]
},
{
"id": "zp-stb-09",
"bereich": "zp-stb",
"thema": "Kinderbetreuungskosten",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 5,
"sachverhalt": "Mia Berger zahlt 2025 für den Kindergartenplatz ihrer dreijährigen Tochter monatlich 350 EUR. Darin sind 40 EUR Essensgeld enthalten. Ihr Arbeitgeber zahlt ihr monatlich einen steuerfreien Zuschuss von 150 EUR für die Betreuung.",
"aufgabe": "Ermitteln Sie die abziehbaren Sonderausgaben für Kinderbetreuung.",
"loesung": "Abziehbar sind ab 2025 **80 % der Betreuungskosten, höchstens 4.800 EUR** je Kind unter 14 Jahren (§ 10 Abs. 1 Nr. 5 EStG).\n- Essensgeld ist Verpflegung und **nicht** begünstigt: 350 − 40 = 310 EUR\n- Der steuerfreie Arbeitgeberzuschuss mindert die eigenen Kosten: 310 − 150 = 160 EUR\n- 160 EUR × 12 = 1.920 EUR\n- davon 80 % = **1.536 EUR** (Höchstbetrag nicht überschritten)",
"schema": [
[
1,
"Essensgeld nicht begünstigt"
],
[
1,
"Steuerfreier Zuschuss mindert die Kosten"
],
[
1,
"Jahreskosten 1.920 EUR"
],
[
1,
"80 % = 1.536 EUR"
],
[
1,
"Höchstbetrag 4.800 EUR / Kind unter 14 (§ 10 Abs. 1 Nr. 5 EStG)"
]
],
"pruefung": "zp",
"hinweise": [
"Kinderbetreuung kann man teilweise als Sonderausgabe abziehen – Essen gehört nicht dazu.",
"§ 10 Abs. 1 Nr. 5 EStG: Kosten ohne Verpflegung, minus steuerfreie Arbeitgeberzuschüsse, davon seit 2025 80 %, Höchstbetrag je Kind beachten."
]
},
{
"id": "zp-stb-10",
"bereich": "zp-stb",
"thema": "Inzahlungnahme beim Verkauf",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 7,
"sachverhalt": "Jana Merian betreibt ein Fahrradgeschäft (Regelbesteuerung, vereinbarte Entgelte). Am 24.07.2025 verkauft sie im Laden ein Rennrad für 2.380 EUR brutto an den Privatkunden Paul Klein. Er gibt sein altes Fahrrad für 150 EUR in Zahlung und zahlt den Rest bar.",
"aufgabe": "Beurteilen Sie den Vorgang umsatzsteuerlich und bilden Sie den Buchungssatz zum 24.07.2025.",
"loesung": "- Lieferung des Rennrads: steuerbar und steuerpflichtig im Inland (§ 1 Abs. 1 Nr. 1, § 3 Abs. 1 und 6 UStG).\n- Weil Herr Klein mit einem Gegenstand und Geld bezahlt, liegt ein **Tausch mit Baraufgabe** vor (§ 3 Abs. 12 Satz 2 UStG).\n- Bemessungsgrundlage ist der Wert der Gegenleistung (§ 10 Abs. 2 Satz 2 UStG): 150 EUR + 2.230 EUR = 2.380 EUR brutto → **2.000 EUR netto**, Umsatzsteuer **380 EUR**.\n- Aus dem Kauf des Altrads vom Privatmann gibt es **keine Vorsteuer**.\n**Buchung:**\n- Kasse 2.230,00 EUR und Wareneingang (Gebrauchtrad) 150,00 EUR\n- an Umsatzerlöse 19 % 2.000,00 EUR und Umsatzsteuer 19 % 380,00 EUR",
"schema": [
[
1,
"Lieferung steuerbar und steuerpflichtig"
],
[
1,
"Tausch mit Baraufgabe (§ 3 Abs. 12 UStG)"
],
[
1,
"Bemessungsgrundlage 2.000 EUR"
],
[
1,
"Umsatzsteuer 380 EUR"
],
[
1,
"Keine Vorsteuer aus der Inzahlungnahme"
],
[
2,
"Vollständiger Buchungssatz"
]
],
"pruefung": "zp",
"hinweise": [
"Gibt der Kunde etwas in Zahlung, ist das ein Teil des Preises – es zählt also mit.",
"Tausch mit Baraufgabe: Bemessungsgrundlage ist alles, was der Kunde gibt, ohne USt (§ 10 Abs. 2 Satz 2 UStG). Dann buchen."
]
},
{
"id": "zp-stb-11",
"bereich": "zp-stb",
"thema": "Vermietung und Option",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 10,
"sachverhalt": "Jana Merian vermietet ein Geschäftshaus. Sie hat, soweit möglich, auf die Steuerbefreiung verzichtet.\na) Erdgeschoss an einen Lebensmittelmarkt: Der Mieter überweist monatlich 3.570 EUR.\nb) Obergeschoss an eine Zahnarztpraxis: Der Mieter überweist monatlich 2.400 EUR.",
"aufgabe": "Beurteilen Sie beide Vermietungen umsatzsteuerlich (steuerbar, steuerfrei/steuerpflichtig, Umsatzsteuer) und begründen Sie, ob eine Option möglich ist.",
"loesung": "Grundstücksvermietungen sind sonstige Leistungen am Ort des Grundstücks (§ 3a Abs. 3 Nr. 1 UStG), also im Inland steuerbar, und grundsätzlich **steuerfrei** (§ 4 Nr. 12 Buchst. a UStG).\n**a) Lebensmittelmarkt:** Ein Verzicht auf die Steuerbefreiung ist möglich, wenn an einen Unternehmer für dessen Unternehmen vermietet wird (§ 9 Abs. 1 UStG) und der Mieter das Objekt für **steuerpflichtige Umsätze** nutzt (§ 9 Abs. 2 UStG). Beides ist erfüllt → **steuerpflichtig**:\n- 3.570 EUR : 1,19 = **3.000 EUR** Bemessungsgrundlage, **570 EUR** Umsatzsteuer monatlich\n**b) Zahnarztpraxis:** Der Zahnarzt erbringt **steuerfreie** Heilbehandlungen (§ 4 Nr. 14 UStG). Eine Option ist deshalb **ausgeschlossen** (§ 9 Abs. 2 UStG) → **steuerfrei**, 2.400 EUR ohne Umsatzsteuer. Vorsteuern, die auf diesen Teil entfallen, sind nicht abziehbar (§ 15 Abs. 2 Nr. 1 UStG).",
"schema": [
[
1,
"Sonstige Leistung, Ort am Grundstück, steuerbar"
],
[
1,
"Grundsätzlich steuerfrei (§ 4 Nr. 12a UStG)"
],
[
2,
"a) Option möglich (§ 9 Abs. 1 und 2 UStG)"
],
[
2,
"a) 3.000 EUR / 570 EUR"
],
[
1,
"b) steuerfrei"
],
[
2,
"b) Option ausgeschlossen – Mieter hat steuerfreie Umsätze (§ 4 Nr. 14 UStG)"
],
[
1,
"b) keine Umsatzsteuer / kein Vorsteuerabzug"
]
],
"pruefung": "zp",
"hinweise": [
"Vermietung ist meist steuerfrei. Man kann freiwillig steuerpflichtig werden – aber nur bei bestimmten Mietern.",
"§ 4 Nr. 12 und § 9 Abs. 1 und 2 UStG: Option nur bei Vermietung an Unternehmer, die selbst keine schädlichen steuerfreien Umsätze haben."
]
},
{
"id": "zp-stb-12",
"bereich": "zp-stb",
"thema": "Mahngebühren",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 4,
"sachverhalt": "Jana Merian stellt einem säumigen Kunden Mahngebühren von 70 EUR in Rechnung.",
"aufgabe": "Beurteilen Sie die Mahngebühren umsatzsteuerlich und buchen Sie den Vorgang.",
"loesung": "Mahngebühren sind **Schadensersatz**. Ihnen steht keine Leistung gegenüber, es fehlt also an einem Leistungsaustausch. Sie sind **nicht steuerbar** (Abschn. 1.3 UStAE).\n**Buchung:** Forderungen aus Lieferungen und Leistungen 70 EUR an sonstige betriebliche Erträge (Mahngebühren) 70 EUR – ohne Umsatzsteuer.",
"schema": [
[
1,
"Nicht steuerbar"
],
[
2,
"Begründung: Schadensersatz, kein Leistungsaustausch"
],
[
1,
"Buchung ohne Umsatzsteuer"
]
],
"pruefung": "zp",
"hinweise": [
"Mahngebühren sind kein Preis für eine Leistung, sondern ein Ausgleich für den Ärger.",
"Echter Schadensersatz ist nicht steuerbar (kein Leistungsaustausch). Dann ohne USt buchen."
]
},
{
"id": "zp-stb-13",
"bereich": "zp-stb",
"thema": "Innergemeinschaftlicher Erwerb",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Jana Merian kauft am 18.08.2025 Fahrradschlösser für 1.000 EUR bei einem Großhändler in den Niederlanden. Beide verwenden ihre USt-IdNr. Die Ware wird nach Kassel geliefert.",
"aufgabe": "Beurteilen Sie den Vorgang umsatzsteuerlich und buchen Sie ihn.",
"loesung": "- **Innergemeinschaftlicher Erwerb** (§ 1 Abs. 1 Nr. 5, § 1a UStG): Ware gelangt aus einem EU-Staat in einen anderen, beide sind Unternehmer.\n- Ort: dort, wo die Beförderung endet – **Inland** (§ 3d Satz 1 UStG) → steuerbar und steuerpflichtig.\n- Bemessungsgrundlage **1.000 EUR** (§ 10 Abs. 1 UStG), Erwerbsteuer **190 EUR**. Die Steuer schuldet die Erwerberin (§ 13a Abs. 1 Nr. 2 UStG).\n- Gleichzeitig ist sie als **Vorsteuer** abziehbar (§ 15 Abs. 1 Satz 1 Nr. 3 UStG).\n**Buchung:** Wareneingang i. g. Erwerb 1.000 EUR und Vorsteuer aus i. g. Erwerb 190 EUR an Verbindlichkeiten 1.000 EUR und Umsatzsteuer aus i. g. Erwerb 190 EUR.",
"schema": [
[
1,
"Innergemeinschaftlicher Erwerb"
],
[
1,
"Ort im Inland (§ 3d UStG)"
],
[
1,
"Bemessungsgrundlage 1.000 EUR, Steuer 190 EUR"
],
[
1,
"Erwerberin schuldet die Steuer"
],
[
1,
"Vorsteuerabzug 190 EUR"
],
[
1,
"Buchungssatz"
]
],
"pruefung": "zp",
"hinweise": [
"Beim Einkauf in einem anderen EU-Land zahlt der Käufer die Umsatzsteuer selbst – und zieht sie gleich wieder ab.",
"§ 1 Abs. 1 Nr. 5, § 1a, § 13a Abs. 1 Nr. 2 UStG und § 15 Abs. 1 Nr. 3 UStG. Buchung mit Erwerbsteuer und Vorsteuer."
]
},
{
"id": "zp-stb-14",
"bereich": "zp-stb",
"thema": "Wareneinkauf auf Ziel",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 3,
"sachverhalt": "Jana Merian kauft am 03.07.2025 Fahrradsitze für 1.130,50 EUR brutto auf Ziel.",
"aufgabe": "Buchen Sie den Vorgang.",
"loesung": "- Nettobetrag: 1.130,50 EUR : 1,19 = **950,00 EUR**\n- Vorsteuer: **180,50 EUR**\n**Buchung:** Wareneingang 19 % 950,00 EUR und Vorsteuer 19 % 180,50 EUR an Verbindlichkeiten aus Lieferungen und Leistungen 1.130,50 EUR.",
"schema": [
[
1,
"Wareneingang 950 EUR"
],
[
1,
"Vorsteuer 180,50 EUR"
],
[
1,
"an Verbindlichkeiten 1.130,50 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Bruttobetrag in Netto und Steuer aufteilen, dann Soll an Haben.",
"Netto = Brutto : 1,19. Wareneingang und Vorsteuer im Soll, Verbindlichkeiten im Haben."
]
},
{
"id": "zp-stb-15",
"bereich": "zp-stb",
"thema": "Zahlung mit Skonto",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 5,
"sachverhalt": "Jana Merian bezahlt eine Lieferantenrechnung über 2.380 EUR brutto (Waren) innerhalb der Skontofrist per Banküberweisung unter Abzug von 2 % Skonto.",
"aufgabe": "Berechnen Sie den Zahlbetrag und buchen Sie die Zahlung.",
"loesung": "- Skonto: 2.380 EUR × 2 % = 47,60 EUR brutto → **40,00 EUR netto** und **7,60 EUR Vorsteuer**\n- Zahlbetrag: 2.380,00 − 47,60 = **2.332,40 EUR**\n- Durch den Skonto mindert sich das Entgelt; die Vorsteuer ist zu berichtigen (§ 17 Abs. 1 UStG).\n**Buchung:** Verbindlichkeiten 2.380,00 EUR an Bank 2.332,40 EUR, erhaltene Skonti 19 % 40,00 EUR und Vorsteuer 19 % 7,60 EUR.",
"schema": [
[
1,
"Zahlbetrag 2.332,40 EUR"
],
[
1,
"Skonto 47,60 EUR brutto"
],
[
1,
"Aufteilung 40,00 / 7,60 EUR"
],
[
1,
"Vorsteuerberichtigung (§ 17 UStG)"
],
[
1,
"Buchungssatz"
]
],
"pruefung": "zp",
"hinweise": [
"Skonto mindert den Preis – und damit auch die Vorsteuer.",
"Skonto vom Bruttobetrag rechnen, in Netto und Vorsteuer aufteilen (§ 17 UStG), dann Verbindlichkeit an Bank, Skonto und Vorsteuer."
]
},
{
"id": "zp-stb-16",
"bereich": "zp-stb",
"thema": "Entnahme von Waren",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Jana Merian entnimmt am 24.04.2025 einen Fahrradanhänger aus dem Warenbestand, um ihn ihrem Bruder zu schenken. Verkaufspreis im Laden: 499 EUR. Einkaufspreis zum Zeitpunkt der Entnahme: 238 EUR inklusive 19 % Umsatzsteuer. Beim Einkauf hatte sie den Vorsteuerabzug.",
"aufgabe": "Beurteilen Sie den Vorgang umsatzsteuerlich und buchen Sie ihn.",
"loesung": "- Die Entnahme für private Zwecke ist eine **unentgeltliche Wertabgabe**, die einer Lieferung gegen Entgelt gleichgestellt ist (§ 3 Abs. 1b Satz 1 Nr. 1 UStG), weil beim Kauf ein Vorsteuerabzug bestand.\n- Bemessungsgrundlage ist der **Einkaufspreis zum Zeitpunkt der Entnahme**, nicht der Verkaufspreis (§ 10 Abs. 4 Satz 1 Nr. 1 UStG): 238 EUR : 1,19 = **200 EUR**, Umsatzsteuer **38 EUR**.\n**Buchung:** Privatentnahmen 238 EUR an unentgeltliche Wertabgaben (Entnahme von Gegenständen) 19 % 200 EUR und Umsatzsteuer 19 % 38 EUR.",
"schema": [
[
1,
"Unentgeltliche Wertabgabe (§ 3 Abs. 1b UStG)"
],
[
1,
"Voraussetzung: Vorsteuerabzug beim Kauf"
],
[
1,
"Bemessungsgrundlage Einkaufspreis 200 EUR"
],
[
1,
"Umsatzsteuer 38 EUR"
],
[
2,
"Buchungssatz"
]
],
"pruefung": "zp",
"hinweise": [
"Was ein Händler privat aus dem Laden nimmt, wird wie ein Verkauf an sich selbst behandelt.",
"§ 3 Abs. 1b UStG; Bemessung ist der Einkaufspreis zum Zeitpunkt der Entnahme, nicht der Ladenpreis (§ 10 Abs. 4 UStG)."
]
},
{
"id": "zp-stb-17",
"bereich": "zp-stb",
"thema": "Wareneinsatz, Rohgewinn, Reingewinn",
"quelle": "angelehnt an: Zwischenprüfung März 2026, Steuererklärungen vorbereiten und Buchhaltungen bearbeiten (StBK Niedersachsen)",
"punkte": 11,
"sachverhalt": "Aus der Buchführung der Selim Textilhandel e. K. für März 2026:\n- Warenanfangsbestand 18.000 EUR, Wareneinkäufe 80.000 EUR, erhaltene Boni und Skonti 2.000 EUR, Warenendbestand 21.000 EUR\n- Umsatzerlöse 250.000 EUR, gewährte Boni und Skonti 3.000 EUR\n- Personalaufwand 55.000 EUR, Abschreibungen 2.500 EUR, übrige Aufwendungen 19.500 EUR",
"aufgabe": "Ermitteln Sie nachvollziehbar für März 2026: a) den Wareneinsatz, b) den Rohgewinn, c) den Reingewinn.",
"loesung": "**a) Wareneinsatz:**\n- 18.000 + 80.000 − 2.000 − 21.000 = **75.000 EUR**\n**b) Rohgewinn:**\n- Nettoumsatz: 250.000 − 3.000 = 247.000 EUR\n- Rohgewinn: 247.000 − 75.000 = **172.000 EUR**\n**c) Reingewinn:**\n- Aufwendungen: 55.000 + 2.500 + 19.500 = 77.000 EUR\n- Reingewinn: 172.000 − 77.000 = **95.000 EUR**",
"schema": [
[
1,
"Anfangsbestand + Einkäufe"
],
[
1,
"− erhaltene Boni/Skonti"
],
[
1,
"− Endbestand"
],
[
1,
"Wareneinsatz 75.000 EUR"
],
[
1,
"Nettoumsatz 247.000 EUR"
],
[
1,
"Formel Rohgewinn"
],
[
1,
"Rohgewinn 172.000 EUR"
],
[
2,
"Summe der Aufwendungen 77.000 EUR"
],
[
2,
"Reingewinn 95.000 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Erst ausrechnen, was die verkaufte Ware gekostet hat, dann was nach allen Kosten übrig bleibt.",
"Wareneinsatz = Anfangsbestand + Einkauf − Nachlässe − Endbestand. Rohgewinn = Nettoumsatz − Wareneinsatz. Reingewinn = Rohgewinn − übrige Kosten."
]
},
{
"id": "zp-stb-18",
"bereich": "zp-stb",
"thema": "Kennzahlen auswerten",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 5,
"sachverhalt": "Für die Selim Textilhandel e. K. gilt für März 2026: Wareneinsatz 75.000 EUR, Nettoumsatz 247.000 EUR, Rohgewinn 172.000 EUR.",
"aufgabe": "Berechnen Sie den Rohgewinnaufschlagsatz und die Handelsspanne und erläutern Sie kurz den Unterschied.",
"loesung": "- **Rohgewinnaufschlagsatz** = Rohgewinn : Wareneinsatz × 100 = 172.000 : 75.000 × 100 = **229,33 %**\n- **Handelsspanne** = Rohgewinn : Nettoumsatz × 100 = 172.000 : 247.000 × 100 = **69,64 %**\nDer Aufschlagsatz bezieht sich auf den Einkaufswert (wie viel wird aufgeschlagen), die Handelsspanne auf den Verkaufserlös (welcher Anteil des Umsatzes bleibt als Rohgewinn).",
"schema": [
[
1,
"Formel Aufschlagsatz"
],
[
1,
"229,33 %"
],
[
1,
"Formel Handelsspanne"
],
[
1,
"69,64 %"
],
[
1,
"Unterschied erklärt"
]
],
"pruefung": "zp",
"hinweise": [
"Beide Kennzahlen setzen denselben Rohgewinn ins Verhältnis – nur zu einer anderen Größe.",
"Aufschlagsatz: Rohgewinn bezogen auf den Wareneinsatz. Handelsspanne: Rohgewinn bezogen auf den Nettoumsatz."
]
},
{
"id": "zp-ao-13",
"bereich": "zp-ao",
"thema": "Wiedereinsetzung in den vorigen Stand",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Mandant Kai Wendt erhielt seinen Einkommensteuerbescheid 2024 am 12.01.2026 (Bekanntgabe). Er lag vom 10.02. bis 20.03.2026 nach einem Unfall im Krankenhaus und konnte niemanden beauftragen. Am 23.03.2026 bringt er den Bescheid in die Kanzlei und möchte Einspruch einlegen.",
"aufgabe": "Erläutern Sie, ob noch Einspruch eingelegt werden kann und was dafür zu tun ist.",
"loesung": "Die Einspruchsfrist beträgt einen Monat nach Bekanntgabe (§ 355 Abs. 1 AO) und endete mit Ablauf des **12.02.2026**. Sie ist **versäumt**.\nMöglich ist aber die **Wiedereinsetzung in den vorigen Stand** (§ 110 AO), weil Herr Wendt **ohne Verschulden** verhindert war: Ein Krankenhausaufenthalt nach einem Unfall, bei dem er auch niemanden beauftragen konnte, ist ein unverschuldetes Hindernis.\n- Der Antrag ist **innerhalb eines Monats nach Wegfall des Hindernisses** zu stellen (§ 110 Abs. 2 Satz 1 AO). Das Hindernis entfiel am 20.03.2026, die Frist endet am **20.04.2026**.\n- Die Gründe sind glaubhaft zu machen, z. B. mit der Bescheinigung des Krankenhauses (§ 110 Abs. 2 Satz 2 AO).\n- Innerhalb der Antragsfrist ist die versäumte Handlung **nachzuholen**, also der Einspruch einzulegen (§ 110 Abs. 2 Satz 3 AO).\nNach einem Jahr seit Ende der versäumten Frist ist keine Wiedereinsetzung mehr möglich (§ 110 Abs. 3 AO) – das ist hier unproblematisch.",
"schema": [
[
1,
"Einspruchsfrist am 12.02.2026 abgelaufen"
],
[
2,
"Wiedereinsetzung, kein Verschulden (§ 110 Abs. 1 AO)"
],
[
2,
"Antrag binnen eines Monats nach Wegfall: bis 20.04.2026"
],
[
1,
"Glaubhaftmachung"
],
[
1,
"Einspruch nachholen"
],
[
1,
"Jahresfrist erwähnt"
]
],
"pruefung": "zp",
"hinweise": [
"Wer eine Frist ohne eigene Schuld verpasst, bekommt unter Umständen eine zweite Chance.",
"Prüfe § 110 AO: Verschulden, Antragsfrist ab Wegfall des Hindernisses, Glaubhaftmachung und Nachholen des Einspruchs."
]
},
{
"id": "zp-ao-14",
"bereich": "zp-ao",
"thema": "Aufbewahrungsfristen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Mandantin Ines Raabe räumt ihr Archiv auf. Sie fragt, wie lange sie folgende Unterlagen aufbewahren muss:\n1. Eingangsrechnung vom 15.09.2025 (Buchungsbeleg)\n2. Jahresabschluss 2025, aufgestellt im Mai 2026\n3. Angebot an einen Kunden vom 02.03.2025 (Geschäftsbrief)",
"aufgabe": "Nennen Sie jeweils die Aufbewahrungsfrist und das Datum, bis zu dem aufzubewahren ist. Erläutern Sie, wann die Frist beginnt.",
"loesung": "Die Frist **beginnt mit dem Schluss des Kalenderjahres**, in dem die Unterlage entstanden ist bzw. die letzte Eintragung gemacht wurde (§ 147 Abs. 4 AO, § 257 Abs. 5 HGB).\n1. **Buchungsbelege: 8 Jahre** (§ 147 Abs. 3 AO, § 257 Abs. 4 HGB, seit 2025). Beginn 31.12.2025 → aufbewahren bis **31.12.2033**.\n2. **Jahresabschlüsse: 10 Jahre.** Maßgeblich ist das Jahr der Aufstellung 2026. Beginn 31.12.2026 → bis **31.12.2036**.\n3. **Empfangene und abgesandte Handels- oder Geschäftsbriefe: 6 Jahre.** Beginn 31.12.2025 → bis **31.12.2031**.\nDie Frist läuft nicht ab, solange die Unterlagen für eine noch nicht verjährte Steuerfestsetzung bedeutsam sind (§ 147 Abs. 3 Satz 5 AO).",
"schema": [
[
1,
"Fristbeginn Ende des Kalenderjahres (§ 147 Abs. 4 AO)"
],
[
2,
"Rechnung: 8 Jahre, bis 31.12.2033"
],
[
2,
"Jahresabschluss: 10 Jahre ab Aufstellungsjahr, bis 31.12.2036"
],
[
2,
"Geschäftsbrief: 6 Jahre, bis 31.12.2031"
],
[
1,
"Ablaufhemmung bei offener Festsetzung"
]
],
"pruefung": "zp",
"hinweise": [
"Nicht alle Unterlagen müssen gleich lange aufbewahrt werden. Die Frist startet immer am Jahresende.",
"§ 147 Abs. 3 und 4 AO: Belege 8 Jahre, Bücher und Abschlüsse 10 Jahre, Geschäftsbriefe 6 Jahre. Beim Abschluss zählt das Jahr der Aufstellung."
]
},
{
"id": "zp-ao-15",
"bereich": "zp-ao",
"thema": "Festsetzungsfrist mit Anlaufhemmung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Mandant Frank Ohlsen hat seine Einkommensteuererklärung 2021 erst am 14.08.2023 abgegeben. Er war zur Abgabe verpflichtet. Er meint, das Finanzamt könne den Steuerbescheid 2021 nach Ablauf des Jahres 2025 nicht mehr ändern.",
"aufgabe": "Berechnen Sie das Ende der Festsetzungsfrist für die Einkommensteuer 2021 und nehmen Sie zu seiner Aussage Stellung.",
"loesung": "Die Festsetzungsfrist für die Einkommensteuer beträgt **vier Jahre** (§ 169 Abs. 2 Satz 1 Nr. 2 AO).\nSie beginnt grundsätzlich mit Ablauf des Jahres, in dem die Steuer entstanden ist (§ 170 Abs. 1 AO), hier also mit Ablauf 2021.\nBesteht aber eine **Pflicht zur Abgabe einer Steuererklärung**, beginnt die Frist erst mit Ablauf des Jahres, in dem die Erklärung abgegeben wird, spätestens mit Ablauf des dritten Folgejahres (**Anlaufhemmung**, § 170 Abs. 2 Satz 1 Nr. 1 AO).\n- Abgabe am 14.08.2023 → Fristbeginn mit Ablauf des **31.12.2023**\n- Ende: vier Jahre später, **31.12.2027**\nHerr Ohlsen irrt: Das Finanzamt kann den Bescheid 2021 bis Ende 2027 erlassen und ändern.",
"schema": [
[
1,
"Vier Jahre (§ 169 AO)"
],
[
1,
"Grundsatz: Beginn mit Ablauf des Entstehungsjahres"
],
[
2,
"Anlaufhemmung bei Erklärungspflicht (§ 170 Abs. 2 AO)"
],
[
2,
"Beginn 31.12.2023, Ende 31.12.2027"
],
[
2,
"Mandant irrt, Änderung bis Ende 2027 möglich"
]
],
"pruefung": "zp",
"hinweise": [
"Das Finanzamt hat nur eine begrenzte Zeit, um Steuern festzusetzen – aber die Uhr startet manchmal später.",
"§ 169 Abs. 2 AO (vier Jahre) und § 170 Abs. 2 Nr. 1 AO: Beginn erst mit Ablauf des Jahres der Abgabe."
]
},
{
"id": "zp-ao-16",
"bereich": "zp-ao",
"thema": "Jugendarbeitsschutz in der Ausbildung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Auszubildende Mia Sander ist 17 Jahre alt (Geburtstag 05.05.2009). Sie arbeitet in der Kanzlei von 8:00 bis 16:30 Uhr und soll eine Mittagspause von 30 Minuten machen. Dienstags hat sie Berufsschule von 8:00 bis 13:15 Uhr (sechs Unterrichtsstunden zu 45 Minuten). Danach soll sie noch in die Kanzlei kommen.",
"aufgabe": "Prüfen Sie die Arbeitszeit, die Pausenregelung und den Dienstag nach dem Jugendarbeitsschutzgesetz. Nennen Sie außerdem ihren Mindesturlaub 2026.",
"loesung": "Mia ist **jugendlich** (unter 18 Jahre), es gilt das JArbSchG.\n- **Arbeitszeit:** höchstens 8 Stunden täglich und 40 Stunden wöchentlich (§ 8 Abs. 1 JArbSchG). 8:00 bis 16:30 Uhr mit 30 Minuten Pause sind 8 Stunden – zulässig.\n- **Pausen:** Bei mehr als sechs Stunden Arbeit sind **60 Minuten** Ruhepause zu gewähren (§ 11 Abs. 1 Nr. 2 JArbSchG). 30 Minuten reichen **nicht**.\n- **Dienstag:** Einmal in der Woche dürfen Jugendliche an einem Berufsschultag mit **mehr als fünf Unterrichtsstunden** von mindestens je 45 Minuten **nicht beschäftigt** werden (§ 9 Abs. 1 Satz 2 Nr. 2 JArbSchG). Der Tag wird mit acht Stunden angerechnet (§ 9 Abs. 2 Nr. 1 JArbSchG). Sie darf danach **nicht** mehr in die Kanzlei.\n- **Urlaub 2026:** Mia ist zu Beginn des Kalenderjahres noch nicht 18 Jahre alt, daher mindestens **25 Werktage** (§ 19 Abs. 2 Nr. 3 JArbSchG).",
"schema": [
[
1,
"JArbSchG anwendbar"
],
[
1,
"Arbeitszeit 8 Stunden zulässig (§ 8)"
],
[
2,
"Pause 60 Minuten nötig (§ 11)"
],
[
2,
"Dienstag: keine Beschäftigung mehr (§ 9)"
],
[
2,
"Urlaub 25 Werktage (§ 19)"
]
],
"pruefung": "zp",
"hinweise": [
"Für Azubis unter 18 gilt ein strengeres Gesetz als für Erwachsene.",
"Prüfe im JArbSchG § 8 (Arbeitszeit), § 11 (Pausen), § 9 (Berufsschule) und § 19 (Urlaub nach Alter zu Jahresbeginn)."
]
},
{
"id": "zp-ao-17",
"bereich": "zp-ao",
"thema": "Ausbildungsnachweis",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Der Auszubildende Leon führt seinen Ausbildungsnachweis nur unregelmäßig und will ihn kurz vor der Abschlussprüfung „nachschreiben“. Er meint, das sei seine Privatsache und müsse zu Hause erledigt werden.",
"aufgabe": "Erläutern Sie die Pflichten rund um den Ausbildungsnachweis und die Folgen für die Zulassung zur Abschlussprüfung.",
"loesung": "- Auszubildende müssen einen **schriftlichen oder elektronischen Ausbildungsnachweis** führen (§ 13 Satz 2 Nr. 7 BBiG). Er ist **regelmäßig** zu führen, nicht erst am Ende.\n- Der Ausbildende muss dazu **anhalten**, ihn **regelmäßig durchsehen** und das Führen **während der Ausbildungszeit** ermöglichen (§ 14 Abs. 2 BBiG). Es ist also keine Privatsache und nicht in der Freizeit zu erledigen.\n- Zur Abschlussprüfung wird nur zugelassen, wer den Ausbildungsnachweis geführt hat (§ 43 Abs. 1 Nr. 2 BBiG). Fehlt er, droht die **Nichtzulassung**.",
"schema": [
[
2,
"Pflicht zum regelmäßigen Führen (§ 13 BBiG)"
],
[
2,
"Ausbildender: anhalten, durchsehen, während der Ausbildungszeit (§ 14 Abs. 2 BBiG)"
],
[
2,
"Zulassungsvoraussetzung (§ 43 Abs. 1 Nr. 2 BBiG)"
]
],
"pruefung": "zp",
"hinweise": [
"Der Ausbildungsnachweis ist das „Tagebuch“ der Ausbildung – und er gehört zur Arbeitszeit.",
"Schau in § 13 Satz 2 Nr. 7, § 14 Abs. 2 und § 43 Abs. 1 Nr. 2 BBiG."
]
},
{
"id": "zp-ao-18",
"bereich": "zp-ao",
"thema": "Auskunftsanspruch nach der DSGVO",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Ein ehemaliger Mandant, Herr Bergemann, schreibt per E-Mail: „Teilen Sie mir mit, welche Daten Sie über mich gespeichert haben, und löschen Sie danach alles.“ Das Mandat endete im März 2025.",
"aufgabe": "Erläutern Sie, wie die Kanzlei mit der Auskunftsanfrage und dem Löschwunsch umgehen muss.",
"loesung": "**Auskunft:** Herr Bergemann hat ein Recht auf Auskunft über seine personenbezogenen Daten (Art. 15 DSGVO).\n- Vorher die **Identität prüfen**, damit keine Daten an Unbefugte gehen.\n- Antwort **unverzüglich, spätestens innerhalb eines Monats** (Art. 12 Abs. 3 DSGVO), grundsätzlich **unentgeltlich** (Art. 12 Abs. 5 DSGVO).\n- Inhalt: welche Daten, Zwecke, Empfänger, Speicherdauer, Herkunft, auf Wunsch eine Kopie (Art. 15 Abs. 1 und 3 DSGVO).\n**Löschung:** Grundsätzlich besteht ein Recht auf Löschung (Art. 17 DSGVO). Es gilt aber nicht, soweit **gesetzliche Aufbewahrungspflichten** bestehen (Art. 17 Abs. 3 Buchst. b DSGVO), z. B. § 147 AO, § 257 HGB und die Handakten-Aufbewahrung nach § 66 StBerG. Diese Daten werden **gesperrt** (Verarbeitung eingeschränkt) und nach Fristablauf gelöscht; nicht mehr benötigte Daten sind sofort zu löschen. Das teilt die Kanzlei ihm mit.",
"schema": [
[
1,
"Auskunftsrecht Art. 15 DSGVO"
],
[
1,
"Identität prüfen"
],
[
2,
"Frist ein Monat, unentgeltlich (Art. 12)"
],
[
1,
"Inhalt der Auskunft"
],
[
2,
"Löschung nur, soweit keine Aufbewahrungspflicht (Art. 17 Abs. 3)"
],
[
1,
"Sperren und spätere Löschung, Mitteilung an den Mandanten"
]
],
"pruefung": "zp",
"hinweise": [
"Jeder darf wissen, welche Daten über ihn gespeichert sind. Löschen geht aber nicht, wenn das Gesetz Aufbewahrung verlangt.",
"Auskunft: Art. 15 und Art. 12 DSGVO (Frist, Kosten). Löschung: Art. 17, besonders Abs. 3 Buchst. b, mit § 147 AO und § 66 StBerG."
]
},
{
"id": "zp-ao-19",
"bereich": "zp-ao",
"thema": "Posteingang bearbeiten",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Sie sind diese Woche für den Posteingang der Kanzlei zuständig. Heute kommen unter anderem drei Steuerbescheide, eine Prüfungsanordnung des Finanzamts und mehrere Belegordner von Mandanten an.",
"aufgabe": "Beschreiben Sie die Arbeitsschritte bei der Bearbeitung des Posteingangs.",
"loesung": "- Post öffnen (nicht als „persönlich“ gekennzeichnete Post) und mit **Eingangsstempel** bzw. Eingangsdatum versehen.\n- Fristauslösende Schreiben (Bescheide, Prüfungsanordnung) erkennen, Bekanntgabetag und **Fristen sofort im Fristenkalender** eintragen, Vorfristen setzen.\n- Schriftstücke **scannen** und im Dokumentenmanagement der richtigen Mandantenakte zuordnen.\n- An die **zuständigen Bearbeiter verteilen**, Eiliges (z. B. Prüfungsanordnung) sofort vorlegen.\n- Belegordner im **Belegeingangsbuch** erfassen und sicher aufbewahren (Verschwiegenheit, Datenschutz).",
"schema": [
[
1,
"Öffnen und Eingangsstempel"
],
[
2,
"Fristen erkennen und eintragen"
],
[
1,
"Scannen und Zuordnung"
],
[
1,
"Verteilung, Eiliges sofort"
],
[
1,
"Belege erfassen und sicher aufbewahren"
]
],
"pruefung": "zp",
"hinweise": [
"Beim Posteingang geht es vor allem darum, dass keine Frist untergeht.",
"Denk in Schritten: öffnen und stempeln, Fristen eintragen, scannen und zuordnen, verteilen, Belege sicher erfassen."
]
},
{
"id": "zp-ao-20",
"bereich": "zp-ao",
"thema": "Steuerbescheid prüfen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Der Einkommensteuerbescheid 2025 der Mandantin Olga Feld weicht von der eingereichten Erklärung ab: Die Werbungskosten wurden um 640 EUR gekürzt. Der Bescheid ergeht „unter dem Vorbehalt der Nachprüfung“ und ist hinsichtlich einer Rechtsfrage „vorläufig“.",
"aufgabe": "Beschreiben Sie, wie Sie den Bescheid prüfen, und erläutern Sie die Bedeutung von Vorbehalt der Nachprüfung und Vorläufigkeit.",
"loesung": "**Prüfung:** Bescheid mit der eingereichten Erklärung vergleichen (Einkünfte, Abzüge, festgesetzte Steuer, Vorauszahlungen), die **Erläuterungen** des Finanzamts lesen, Abweichungen bewerten und die Frist notieren.\n- Die Kürzung um 640 EUR ist zu prüfen. Ist sie unberechtigt, wird **Einspruch** eingelegt (§ 347 AO), Frist ein Monat (§ 355 AO).\n**Vorbehalt der Nachprüfung (§ 164 AO):** Der Bescheid kann, solange der Vorbehalt wirkt, **jederzeit insgesamt** geändert werden – zugunsten und zuungunsten. Die Mandantin kann auch ohne Einspruchsfrist eine Änderung beantragen (§ 164 Abs. 2 AO). Der Vorbehalt entfällt mit Ablauf der Festsetzungsfrist.\n**Vorläufigkeit (§ 165 AO):** Der Bescheid kann **nur in dem vorläufigen Punkt** geändert werden, z. B. wenn eine anhängige Rechtsfrage entschieden ist.",
"schema": [
[
2,
"Vergleich mit der Erklärung, Erläuterungen"
],
[
1,
"Einspruch bei unberechtigter Kürzung, Frist"
],
[
3,
"Vorbehalt: jederzeit insgesamt änderbar, Antrag möglich (§ 164 AO)"
],
[
2,
"Vorläufig: nur im vorläufigen Punkt (§ 165 AO)"
]
],
"pruefung": "zp",
"hinweise": [
"Ein Bescheid kann „offen“ gehalten werden – ganz oder nur in einem Punkt.",
"Vergleich mit der Erklärung, dann Einspruch (§§ 347, 355 AO). Unterschied § 164 AO (ganz änderbar) und § 165 AO (nur der vorläufige Punkt)."
]
},
{
"id": "zp-ao-21",
"bereich": "zp-ao",
"thema": "Nachzahlungszinsen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Der Einkommensteuerbescheid 2023 des Mandanten Rüdiger Kahl wurde am 20.06.2026 bekanntgegeben. Er führt zu einer Nachzahlung von 10.000 EUR.",
"aufgabe": "Ermitteln Sie, ob und in welcher Höhe Zinsen nach § 233a AO festgesetzt werden.",
"loesung": "Nachzahlungen werden verzinst. Der Zinslauf beginnt **15 Monate nach Ablauf des Kalenderjahres**, in dem die Steuer entstanden ist (§ 233a Abs. 2 Satz 1 AO):\n- Steuer entstanden 2023 → Ablauf 31.12.2023 + 15 Monate → Zinslauf ab **01.04.2025**.\n- Der Zinslauf endet mit **Bekanntgabe** der Festsetzung am 20.06.2026 (§ 233a Abs. 2 Satz 3 AO).\n- Verzinst werden nur **volle Monate** (§ 238 Abs. 1 Satz 2 AO): 01.04.2025 bis 31.05.2026 = **14 volle Monate**; der Juni 2026 ist kein voller Monat.\n- Zinssatz **0,15 % pro Monat** (§ 233a Abs. 3 Satz 3 i. V. m. § 238 Abs. 1a AO): 14 × 0,15 % = 2,1 %.\n- Der zu verzinsende Betrag wird auf volle 50 EUR abgerundet (§ 238 Abs. 2 AO): 10.000 EUR.\n- Zinsen: 10.000 EUR × 2,1 % = **210 EUR**.",
"schema": [
[
2,
"Zinslauf ab 01.04.2025 (15 Monate)"
],
[
1,
"Ende mit Bekanntgabe 20.06.2026"
],
[
2,
"14 volle Monate"
],
[
1,
"0,15 % je Monat"
],
[
2,
"Zinsen 210 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Wer lange auf seinen Bescheid wartet und dann nachzahlt, zahlt Zinsen – aber erst nach einer Schonfrist.",
"§ 233a Abs. 2 AO: Beginn 15 Monate nach Jahresende, Ende mit Bekanntgabe. Nur volle Monate, 0,15 % je Monat, Betrag auf 50 EUR abrunden."
]
},
{
"id": "zp-ao-22",
"bereich": "zp-ao",
"thema": "Stundung von Steuern",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 7,
"sachverhalt": "Mandantin Heike Grote soll 6.000 EUR Einkommensteuer nachzahlen. Wegen eines vorübergehenden Auftragseinbruchs kann sie die Summe erst in vier Monaten zahlen. Danach ist ihre Lage wieder sicher.",
"aufgabe": "Erläutern Sie, wie die Mandantin vorgehen kann, und berechnen Sie die Zinsen, wenn das Finanzamt für vier volle Monate stundet.",
"loesung": "Die Kanzlei stellt für sie einen **Antrag auf Stundung** (§ 222 AO).\n- Voraussetzung: Die Einziehung bei Fälligkeit wäre eine **erhebliche Härte**, und der Anspruch erscheint durch die Stundung **nicht gefährdet**. Beides ist hier begründbar (vorübergehender Engpass, danach sichere Lage).\n- Die Stundung soll in der Regel nur auf Antrag und gegen Sicherheitsleistung gewährt werden; der Antrag ist **vor Fälligkeit** zu stellen und zu begründen.\n- Für die Dauer der Stundung werden **Stundungszinsen** erhoben (§ 234 AO), **0,5 % pro vollen Monat** (§ 238 Abs. 1 AO).\n- Zinsen: 6.000 EUR × 0,5 % × 4 = **120 EUR**.\nVorteil gegenüber Nichtzahlung: Es entstehen keine Säumniszuschläge (1 % pro angefangenen Monat, § 240 AO).",
"schema": [
[
1,
"Antrag auf Stundung (§ 222 AO)"
],
[
2,
"Erhebliche Härte und keine Gefährdung"
],
[
1,
"Antrag vor Fälligkeit, begründet"
],
[
1,
"Stundungszinsen 0,5 % je Monat (§§ 234, 238 AO)"
],
[
2,
"Zinsen 120 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Wer gerade nicht zahlen kann, kann um Aufschub bitten – das kostet aber Zinsen.",
"Stundung: § 222 AO (Voraussetzungen). Zinsen: § 234 mit § 238 AO, 0,5 % je vollen Monat."
]
},
{
"id": "zp-ao-23",
"bereich": "zp-ao",
"thema": "Dauerakte und Jahresakte",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Für den neuen Mandanten Tom Brunner, Inhaber eines Malerbetriebs, legen Sie die Akten an. Folgende Unterlagen liegen vor: Gewerbeanmeldung, Mietvertrag für die Werkstatt, Einkommensteuerbescheid 2025, Kreditvertrag über zehn Jahre, Belege für die Umsatzsteuer-Voranmeldung Januar 2026, Vollmacht.",
"aufgabe": "Erläutern Sie den Unterschied zwischen Dauerakte und Jahresakte und ordnen Sie die Unterlagen zu.",
"loesung": "- **Dauerakte:** Unterlagen, die über **mehrere Jahre** von Bedeutung sind. Dazu gehören Gewerbeanmeldung, Mietvertrag, Kreditvertrag und Vollmacht.\n- **Jahresakte (bzw. Steuerakte eines Jahres):** Unterlagen, die nur **ein Veranlagungs- oder Voranmeldungsjahr** betreffen. Dazu gehören der Einkommensteuerbescheid 2025 und die Belege für die Voranmeldung Januar 2026.\nVorteil: Dauerhafte Informationen müssen nicht jedes Jahr neu gesucht werden; die Jahresakten bleiben übersichtlich.",
"schema": [
[
2,
"Unterschied erklärt"
],
[
2,
"Dauerakte: Gewerbeanmeldung, Mietvertrag, Kreditvertrag, Vollmacht"
],
[
2,
"Jahresakte: Bescheid 2025, Belege Januar 2026"
]
],
"pruefung": "zp",
"hinweise": [
"Manche Unterlagen braucht man jedes Jahr wieder, andere nur für ein bestimmtes Jahr.",
"Frag bei jeder Unterlage: Gilt sie über mehrere Jahre (Dauerakte) oder betrifft sie nur ein Jahr (Jahresakte)?"
]
},
{
"id": "zp-ao-24",
"bereich": "zp-ao",
"thema": "Unterlagen für die Einkommensteuererklärung anfordern",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Das Ehepaar Lisa und Marc Stein (beide Arbeitnehmer, ein Kind, Mietwohnung, Riester-Vertrag) wird erstmals von der Kanzlei betreut. Sie sollen eine Checkliste für die Einkommensteuererklärung 2025 erstellen.",
"aufgabe": "Nennen Sie sechs Unterlagen, die Sie beim Ehepaar anfordern, und begründen Sie jeweils kurz.",
"loesung": "Mögliche Unterlagen (sechs genügen):\n- **Lohnsteuerbescheinigungen** beider Ehegatten – Arbeitslohn und einbehaltene Steuern.\n- **Nachweise zu Werbungskosten** (Fahrtstrecke, Arbeitsmittel, Fortbildung).\n- **Letzter Steuerbescheid** – Vergleich und Verlustvorträge.\n- **Steuer-Identifikationsnummer des Kindes**, Nachweise zu Kinderbetreuungskosten (§ 10 Abs. 1 Nr. 5 EStG).\n- **Riester-Bescheinigung** bzw. Einwilligung zur Datenübermittlung – Sonderausgabenabzug (§ 10a EStG).\n- **Nebenkostenabrechnung der Mietwohnung** – haushaltsnahe Dienstleistungen (§ 35a EStG).\n- **Spenden- und Versicherungsnachweise** – Sonderausgaben.\n- **Bankverbindung** für die Erstattung und die Vollmacht für die Kanzlei.",
"schema": [
[
1,
"Unterlage 1 mit Begründung"
],
[
1,
"Unterlage 2 mit Begründung"
],
[
1,
"Unterlage 3 mit Begründung"
],
[
1,
"Unterlage 4 mit Begründung"
],
[
1,
"Unterlage 5 mit Begründung"
],
[
1,
"Unterlage 6 mit Begründung"
]
],
"pruefung": "zp",
"hinweise": [
"Geh die Steuererklärung gedanklich von oben nach unten durch: Einnahmen, Ausgaben, Kinder, Wohnen, Vorsorge.",
"Für jede Zeile der Erklärung: Welche Bescheinigung belegt das? Lohnsteuerbescheinigung, Belege für Werbungskosten, Riester, § 35a, Kinder."
]
},
{
"id": "zp-stb-19",
"bereich": "zp-stb",
"thema": "Steuerbarkeit von Umsätzen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Der Fahrradhändler Paul Iske (Hannover) hat folgende Vorgänge:\n1. Verkauf eines E-Bikes an eine Kundin in Hannover für 2.380 EUR.\n2. Ein Kunde beschädigt eine Schaufensterscheibe; die Haftpflichtversicherung zahlt 1.200 EUR Schadensersatz.\n3. Verkauf eines Rennrads an einen Kunden in Zürich (Schweiz); das Rad wird dorthin versandt.",
"aufgabe": "Prüfen Sie, ob die Vorgänge umsatzsteuerbar und steuerpflichtig sind.",
"loesung": "Steuerbar sind Lieferungen und sonstige Leistungen, die ein **Unternehmer im Inland gegen Entgelt im Rahmen seines Unternehmens** ausführt (§ 1 Abs. 1 Nr. 1 UStG).\n1. **Steuerbar und steuerpflichtig:** Lieferung im Inland gegen Entgelt; 19 %: Entgelt 2.000 EUR, Umsatzsteuer 380 EUR.\n2. **Nicht steuerbar:** Echter Schadensersatz ist **kein Entgelt** für eine Leistung (kein Leistungsaustausch).\n3. **Steuerbar, aber steuerfrei:** Die Lieferung beginnt in Hannover, Ort ist das Inland (§ 3 Abs. 6 UStG). Als **Ausfuhrlieferung** in ein Drittland ist sie steuerfrei (§ 4 Nr. 1 Buchst. a, § 6 UStG), mit Ausfuhrnachweis.",
"schema": [
[
1,
"Tatbestandsmerkmale § 1 UStG"
],
[
2,
"Fall 1 steuerbar und steuerpflichtig, 380 EUR"
],
[
1,
"Fall 2 nicht steuerbar, kein Leistungsaustausch"
],
[
2,
"Fall 3 steuerbar, steuerfreie Ausfuhrlieferung"
]
],
"pruefung": "zp",
"hinweise": [
"Steuerbar heißt: Das Umsatzsteuergesetz ist überhaupt zuständig. Steuerfrei heißt: Es ist zuständig, verschont den Umsatz aber.",
"Prüfe § 1 Abs. 1 Nr. 1 UStG (Unternehmer, Inland, Entgelt). Schadensersatz ist kein Entgelt. Ausfuhr: § 4 Nr. 1 Buchst. a, § 6 UStG."
]
},
{
"id": "zp-stb-20",
"bereich": "zp-stb",
"thema": "Steuersätze",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Gastwirtin Julia Hoff betreibt ein Restaurant mit Hotel. Im Januar 2026 erbringt sie: Abendessen im Restaurant, Getränke zum Essen, Übernachtungen, Frühstück für Hotelgäste. Außerdem verkauft sie Kochbücher an der Rezeption.",
"aufgabe": "Ordnen Sie den Umsätzen den richtigen Steuersatz zu und begründen Sie kurz.",
"loesung": "- **Speisen im Restaurant: 7 %** – seit 01.01.2026 gilt der ermäßigte Satz für Restaurant- und Verpflegungsdienstleistungen dauerhaft (§ 12 Abs. 2 Nr. 15 UStG), **ausgenommen Getränke**.\n- **Getränke: 19 %** (§ 12 Abs. 1 UStG).\n- **Übernachtungen: 7 %** (§ 12 Abs. 2 Nr. 11 Satz 1 UStG).\n- **Frühstück für Hotelgäste:** Als Verpflegungsleistung im Rahmen der Restaurant- und Verpflegungsdienstleistung **7 %** (§ 12 Abs. 2 Nr. 15 UStG); Getränke zum Frühstück 19 %. Es gehört nicht zur Übernachtung (§ 12 Abs. 2 Nr. 11 Satz 2 UStG).\n- **Kochbücher: 7 %** (§ 12 Abs. 2 Nr. 1 UStG i. V. m. Anlage 2).",
"schema": [
[
1,
"Speisen 7 %"
],
[
1,
"Getränke 19 %"
],
[
1,
"Übernachtung 7 %"
],
[
2,
"Frühstück 7 %, Getränke 19 %, nicht Teil der Übernachtung"
],
[
1,
"Bücher 7 %"
]
],
"pruefung": "zp",
"hinweise": [
"Grundsatz sind 19 %. Für einige Dinge des täglichen Bedarfs gibt es 7 %.",
"Schau in § 12 Abs. 2 UStG: Nr. 1 (Bücher), Nr. 11 (Übernachtung), Nr. 15 (Speisen in der Gastronomie seit 2026, ohne Getränke)."
]
},
{
"id": "zp-stb-21",
"bereich": "zp-stb",
"thema": "Pflichtangaben einer Rechnung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Mandantin Sabine Witt legt eine Eingangsrechnung über 4.760 EUR brutto vor. Sie enthält: Name und Anschrift von Lieferant und Mandantin, Rechnungsnummer, Rechnungsdatum, Menge und Art der Ware, Nettobetrag, Steuersatz und Steuerbetrag. Es fehlen die Steuernummer bzw. USt-IdNr. des Lieferanten und das Lieferdatum.",
"aufgabe": "Nennen Sie die Pflichtangaben einer Rechnung nach § 14 Abs. 4 UStG und erläutern Sie, welche Folgen die fehlenden Angaben für die Mandantin haben.",
"loesung": "**Pflichtangaben (§ 14 Abs. 4 UStG):**\n- vollständiger Name und Anschrift des leistenden Unternehmers und des Leistungsempfängers\n- Steuernummer oder USt-IdNr. des leistenden Unternehmers\n- Ausstellungsdatum\n- fortlaufende Rechnungsnummer\n- Menge und Art der Lieferung bzw. Umfang und Art der Leistung\n- Zeitpunkt der Lieferung oder Leistung\n- nach Steuersätzen aufgeschlüsseltes Entgelt und jede im Voraus vereinbarte Minderung\n- Steuersatz und Steuerbetrag (oder Hinweis auf eine Steuerbefreiung)\n**Folge:** Der Vorsteuerabzug setzt eine **ordnungsgemäße Rechnung** voraus (§ 15 Abs. 1 Satz 1 Nr. 1 Satz 2 UStG). Steuernummer und Lieferdatum fehlen, deshalb sollte die Mandantin den Vorsteuerabzug (760 EUR) erst geltend machen, wenn eine **berichtigte Rechnung** vorliegt (§ 31 Abs. 5 UStDV). Die Berichtigung wirkt in der Regel auf den ursprünglichen Zeitpunkt zurück.",
"schema": [
[
4,
"Pflichtangaben vollständig (je zwei Angaben ein Punkt)"
],
[
2,
"Vorsteuerabzug erfordert ordnungsgemäße Rechnung"
],
[
2,
"Rechnungsberichtigung anfordern, Rückwirkung"
]
],
"pruefung": "zp",
"hinweise": [
"Ohne ordentliche Rechnung keine Vorsteuer – die Rechnung ist die Eintrittskarte.",
"Liste § 14 Abs. 4 UStG durchgehen. Folge für § 15 UStG und Rechnungsberichtigung nach § 31 Abs. 5 UStDV."
]
},
{
"id": "zp-stb-22",
"bereich": "zp-stb",
"thema": "Kleinbetragsrechnung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 5,
"sachverhalt": "Ein Mandant legt eine Tankquittung über 89,25 EUR brutto vor. Darauf stehen Name und Anschrift der Tankstelle, das Datum, „Super E10, 50 Liter“ und „Bruttobetrag inkl. 19 % USt 89,25 EUR“. Ein Name des Mandanten steht nicht darauf.",
"aufgabe": "Prüfen Sie, ob der Mandant aus dieser Quittung die Vorsteuer abziehen kann, und berechnen Sie die Vorsteuer.",
"loesung": "Bei Rechnungen bis **250 EUR brutto** genügt eine **Kleinbetragsrechnung** (§ 33 UStDV). Sie braucht nur:\n- Name und Anschrift des leistenden Unternehmers\n- Ausstellungsdatum\n- Menge und Art der Lieferung\n- Entgelt und Steuerbetrag in einer Summe (Bruttobetrag) und den Steuersatz\nDer Name des Leistungsempfängers ist **nicht erforderlich**. Die Quittung erfüllt die Anforderungen, der Vorsteuerabzug ist möglich.\n- Vorsteuer: 89,25 EUR : 119 × 19 = **14,25 EUR**.",
"schema": [
[
1,
"Grenze 250 EUR brutto (§ 33 UStDV)"
],
[
2,
"Erforderliche Angaben genannt"
],
[
1,
"Empfängername nicht nötig, Abzug möglich"
],
[
1,
"Vorsteuer 14,25 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Für kleine Beträge gibt es eine vereinfachte Rechnung mit weniger Angaben.",
"§ 33 UStDV: Grenze 250 EUR brutto; welche Angaben müssen drauf? Vorsteuer aus dem Brutto: × 19 : 119."
]
},
{
"id": "zp-stb-23",
"bereich": "zp-stb",
"thema": "Voraussetzungen des Vorsteuerabzugs",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Der selbständige Architekt Ole Brandt kauft einen Laptop für 1.785 EUR brutto (ordnungsgemäße Rechnung). Er nutzt ihn zu 70 % für sein Büro und zu 30 % privat. Außerdem kauft er einen Fernseher für sein Wohnzimmer für 952 EUR brutto auf Rechnung seines Büros.",
"aufgabe": "Erläutern Sie die Voraussetzungen des Vorsteuerabzugs und ermitteln Sie die abziehbare Vorsteuer.",
"loesung": "Voraussetzungen (§ 15 Abs. 1 Satz 1 Nr. 1 UStG): Der Leistungsempfänger ist **Unternehmer**, die Leistung wird **für sein Unternehmen** ausgeführt, es liegt eine **ordnungsgemäße Rechnung** mit gesondert ausgewiesener Steuer vor.\n- **Laptop:** Ein Gegenstand, der zu mindestens 10 % unternehmerisch genutzt wird, kann vollständig dem Unternehmen zugeordnet werden (§ 15 Abs. 1 Satz 2 UStG). Bei voller Zuordnung ist die **gesamte Vorsteuer** abziehbar: 1.785 : 119 × 19 = **285 EUR**. Die private Nutzung wird dann als unentgeltliche Wertabgabe versteuert (§ 3 Abs. 9a Nr. 1 UStG).\n- **Fernseher:** Er wird ausschließlich privat genutzt und nicht für das Unternehmen bezogen – **kein Vorsteuerabzug**, auch wenn die Rechnung auf das Büro lautet.\n- Abziehbare Vorsteuer: **285 EUR**.",
"schema": [
[
2,
"Voraussetzungen des § 15 UStG"
],
[
2,
"Laptop: Zuordnung zum Unternehmen, 285 EUR, Privatanteil als Wertabgabe"
],
[
2,
"Fernseher: kein Abzug"
]
],
"pruefung": "zp",
"hinweise": [
"Vorsteuer gibt es nur für Dinge, die man für das Unternehmen kauft.",
"§ 15 Abs. 1 UStG. Gemischte Nutzung: Zuordnung zum Unternehmen ab 10 % möglich, private Nutzung dann als Wertabgabe (§ 3 Abs. 9a UStG)."
]
},
{
"id": "zp-stb-24",
"bereich": "zp-stb",
"thema": "Umsatzsteuer-Zahllast",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Für Februar 2026 weist die Buchführung der Iske Fahrräder e. K. aus: Umsatzsteuer 19.000 EUR, Vorsteuer 12.500 EUR. Die Zahllast wird am 10.03.2026 per Bank überwiesen.",
"aufgabe": "Ermitteln Sie die Zahllast und bilden Sie die Buchungssätze für die Verrechnung und die Zahlung.",
"loesung": "- **Zahllast** = Umsatzsteuer − Vorsteuer = 19.000 − 12.500 = **6.500 EUR** (§ 18 Abs. 1 UStG, Voranmeldung bis 10.03.2026).\n**Buchungen:**\n1. Verrechnung: Umsatzsteuer 12.500 EUR an Vorsteuer 12.500 EUR.\n2. Zahlung: Umsatzsteuer 6.500 EUR an Bank 6.500 EUR.\nIn der Bilanz würde eine nicht gezahlte Zahllast als sonstige Verbindlichkeit ausgewiesen.",
"schema": [
[
2,
"Zahllast 6.500 EUR"
],
[
2,
"Verrechnung USt an VSt 12.500 EUR"
],
[
2,
"Zahlung USt an Bank 6.500 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Was man an Umsatzsteuer eingenommen hat, minus was man an Vorsteuer bezahlt hat, geht ans Finanzamt.",
"Zahllast = USt − VSt. Erst die Vorsteuer auf das USt-Konto umbuchen, dann den Rest an die Bank."
]
},
{
"id": "zp-stb-25",
"bereich": "zp-stb",
"thema": "Erhaltene Anzahlung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Iske Fahrräder e. K. (Sollversteuerung) erhält am 20.02.2026 von einem Kunden eine Anzahlung von 2.380 EUR auf ein Lastenrad, das erst im April geliefert wird. Eine Anzahlungsrechnung mit Steuerausweis wurde erteilt.",
"aufgabe": "Erläutern Sie, wann die Umsatzsteuer entsteht, und buchen Sie den Zahlungseingang.",
"loesung": "Bei der Sollversteuerung entsteht die Steuer grundsätzlich mit Ablauf des Voranmeldungszeitraums der Leistung. Wird das Entgelt **vor** der Leistung vereinnahmt, entsteht die Steuer bereits mit Ablauf des Voranmeldungszeitraums der **Vereinnahmung** (§ 13 Abs. 1 Nr. 1 Buchst. a Satz 4 UStG) – hier mit Ablauf Februar 2026.\n- Nettoanzahlung: 2.380 : 1,19 = **2.000 EUR**, Umsatzsteuer **380 EUR**.\n**Buchung:** Bank 2.380 EUR an erhaltene Anzahlungen auf Bestellungen 2.000 EUR und Umsatzsteuer 380 EUR.",
"schema": [
[
2,
"Steuer entsteht mit Vereinnahmung (Mindest-Ist)"
],
[
1,
"Februar 2026"
],
[
1,
"2.000 EUR / 380 EUR"
],
[
2,
"Buchungssatz"
]
],
"pruefung": "zp",
"hinweise": [
"Kommt Geld schon vor der Lieferung, entsteht die Steuer schon mit dem Geld.",
"§ 13 Abs. 1 Nr. 1 Buchst. a Satz 4 UStG. Brutto aufteilen und auf ein Konto für erhaltene Anzahlungen buchen."
]
},
{
"id": "zp-stb-26",
"bereich": "zp-stb",
"thema": "Rücksendung an den Lieferanten",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 4,
"sachverhalt": "Die Iske Fahrräder e. K. sendet beschädigte Fahrradhelme an den Lieferanten zurück. Der Lieferant schreibt 595 EUR brutto gut. Die Rechnung war noch nicht bezahlt.",
"aufgabe": "Buchen Sie die Rücksendung.",
"loesung": "Durch die Rücksendung ändert sich die Bemessungsgrundlage; die Vorsteuer ist zu berichtigen (§ 17 Abs. 1 UStG).\n- Netto: 595 : 1,19 = **500 EUR**, Vorsteuer **95 EUR**.\n**Buchung:** Verbindlichkeiten aus Lieferungen und Leistungen 595 EUR an Wareneingang 500 EUR und Vorsteuer 95 EUR.",
"schema": [
[
1,
"Vorsteuerberichtigung (§ 17 UStG)"
],
[
1,
"500 EUR / 95 EUR"
],
[
2,
"Buchungssatz"
]
],
"pruefung": "zp",
"hinweise": [
"Eine Rücksendung macht den Einkauf teilweise rückgängig – auch die Vorsteuer.",
"§ 17 Abs. 1 UStG. Gutschrift in Netto und Vorsteuer aufteilen und den Einkauf „umgekehrt“ buchen."
]
},
{
"id": "zp-stb-27",
"bereich": "zp-stb",
"thema": "Lieferantenbonus",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 5,
"sachverhalt": "Ein Lieferant gewährt der Iske Fahrräder e. K. zum Jahresende einen Bonus von 3 % auf den Jahresumsatz von 50.000 EUR netto. Der Bonus wird per Bank überwiesen.",
"aufgabe": "Berechnen Sie den Bonus und buchen Sie den Zahlungseingang.",
"loesung": "- Bonus netto: 50.000 × 3 % = **1.500 EUR**\n- Vorsteuerberichtigung: 1.500 × 19 % = **285 EUR** (§ 17 Abs. 1 UStG)\n- Zahlungseingang: **1.785 EUR**\n**Buchung:** Bank 1.785 EUR an erhaltene Boni 1.500 EUR und Vorsteuer 285 EUR.",
"schema": [
[
1,
"Bonus 1.500 EUR"
],
[
1,
"Vorsteuerkorrektur 285 EUR"
],
[
1,
"Zahlbetrag 1.785 EUR"
],
[
2,
"Buchungssatz"
]
],
"pruefung": "zp",
"hinweise": [
"Ein Bonus ist ein nachträglicher Preisnachlass.",
"Bonus vom Nettoumsatz rechnen, Vorsteuer anteilig berichtigen (§ 17 UStG), Zahlungseingang buchen."
]
},
{
"id": "zp-stb-28",
"bereich": "zp-stb",
"thema": "Gehaltsabrechnung buchen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Gehaltsabrechnung Januar 2026 einer Angestellten (25 Jahre, kinderlos, keine Kirchensteuer): Bruttogehalt 3.000 EUR, Lohnsteuer laut Tabelle 300 EUR, kein Solidaritätszuschlag. Sozialversicherung Arbeitnehmeranteil: KV 7,3 % + 1,45 % Zusatzbeitrag, PV 2,4 %, RV 9,3 %, AV 1,3 %. Arbeitgeberanteil: KV 7,3 % + 1,45 %, PV 1,8 %, RV 9,3 %, AV 1,3 %.",
"aufgabe": "Berechnen Sie den Auszahlungsbetrag und bilden Sie die Buchungssätze für die Gehaltsabrechnung und den Arbeitgeberanteil.",
"loesung": "- Arbeitnehmeranteil SV: 3.000 × 21,75 % = **652,50 EUR**\n- Auszahlung: 3.000 − 300 − 652,50 = **2.047,50 EUR**\n- Arbeitgeberanteil SV: 3.000 × 21,15 % = **634,50 EUR** (den Kinderlosenzuschlag von 0,6 % trägt der Arbeitnehmer allein)\n**Buchungen:**\n1. Gehälter 3.000,00 EUR an Verbindlichkeiten aus Lohn und Gehalt 2.047,50 EUR, Verbindlichkeiten aus Lohn- und Kirchensteuer 300,00 EUR und Verbindlichkeiten im Rahmen der sozialen Sicherheit 652,50 EUR.\n2. Gesetzliche soziale Aufwendungen 634,50 EUR an Verbindlichkeiten im Rahmen der sozialen Sicherheit 634,50 EUR.",
"schema": [
[
1,
"AN-Anteil 652,50 EUR"
],
[
1,
"Auszahlung 2.047,50 EUR"
],
[
2,
"AG-Anteil 634,50 EUR, Zuschlag nur AN"
],
[
2,
"Buchung Gehalt"
],
[
2,
"Buchung AG-Anteil"
]
],
"pruefung": "zp",
"hinweise": [
"Der Arbeitnehmer bekommt sein Netto. Lohnsteuer und Sozialversicherung leitet der Arbeitgeber weiter – und zahlt selbst einen Anteil dazu.",
"Prozentsätze addieren (Kinderlosenzuschlag nur Arbeitnehmer). Zwei Buchungen: das Gehalt und den Arbeitgeberanteil."
]
},
{
"id": "zp-stb-29",
"bereich": "zp-stb",
"thema": "Anlagenkauf und Abschreibung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Kanzlei Lorenz & Partner kauft am 10.04.2026 einen Schreibtisch für 2.400 EUR netto zuzüglich 100 EUR netto Lieferkosten, jeweils zuzüglich 19 % USt, auf Ziel. Die betriebsgewöhnliche Nutzungsdauer beträgt 13 Jahre. Es wird linear abgeschrieben.",
"aufgabe": "Ermitteln Sie die Anschaffungskosten und die Abschreibung 2026 und buchen Sie Kauf und Abschreibung.",
"loesung": "- **Anschaffungskosten** (§ 255 Abs. 1 HGB): Kaufpreis 2.400 + Lieferkosten 100 = **2.500 EUR**; die Vorsteuer gehört nicht dazu (§ 9b EStG).\n- **Abschreibung:** 2.500 : 13 Jahre = 192,31 EUR pro Jahr. Im Anschaffungsjahr zeitanteilig ab dem Monat der Anschaffung (§ 7 Abs. 1 Satz 4 EStG): April bis Dezember = 9 Monate → 2.500 : 13 × 9/12 = **144,23 EUR**.\n**Buchungen:**\n1. Kauf: Betriebs- und Geschäftsausstattung 2.500,00 EUR und Vorsteuer 475,00 EUR an Verbindlichkeiten aus Lieferungen und Leistungen 2.975,00 EUR.\n2. Abschreibung 31.12.2026: Abschreibungen auf Sachanlagen 144,23 EUR an Betriebs- und Geschäftsausstattung 144,23 EUR.",
"schema": [
[
2,
"AK 2.500 EUR, Vorsteuer nicht enthalten"
],
[
2,
"AfA zeitanteilig 9 Monate: 144,23 EUR"
],
[
2,
"Buchung Kauf"
],
[
2,
"Buchung AfA"
]
],
"pruefung": "zp",
"hinweise": [
"Anschaffungskosten sind alles, was man zahlt, um den Gegenstand nutzen zu können – ohne Vorsteuer.",
"§ 255 Abs. 1 HGB. AfA linear, im ersten Jahr nur ab dem Monat der Anschaffung (§ 7 Abs. 1 Satz 4 EStG)."
]
},
{
"id": "zp-stb-30",
"bereich": "zp-stb",
"thema": "Geringwertiges Wirtschaftsgut",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 5,
"sachverhalt": "Die Kanzlei kauft am 05.03.2026 einen Bürostuhl für 690 EUR netto zuzüglich 19 % USt und bezahlt per Bank.",
"aufgabe": "Beurteilen Sie den Vorgang steuerlich und buchen Sie den Kauf.",
"loesung": "- Der Stuhl ist ein **abnutzbares, bewegliches, selbständig nutzbares** Wirtschaftsgut des Anlagevermögens mit Anschaffungskosten **bis 800 EUR netto**. Er kann als **geringwertiges Wirtschaftsgut** im Jahr der Anschaffung sofort voll abgesetzt werden (§ 6 Abs. 2 EStG).\n- Da die Anschaffungskosten 250 EUR übersteigen, ist er in einem besonderen Verzeichnis zu erfassen, sofern sich die Angaben nicht aus der Buchführung ergeben (§ 6 Abs. 2 Satz 4 und 5 EStG) – ein eigenes GWG-Konto genügt.\n**Buchung:** Geringwertige Wirtschaftsgüter 690,00 EUR und Vorsteuer 131,10 EUR an Bank 821,10 EUR. Zum Jahresende wird er voll abgeschrieben.",
"schema": [
[
2,
"GWG bis 800 EUR, Sofortabzug (§ 6 Abs. 2 EStG)"
],
[
1,
"Verzeichnis über 250 EUR"
],
[
2,
"Buchungssatz mit 131,10 EUR Vorsteuer"
]
],
"pruefung": "zp",
"hinweise": [
"Günstige Anlagegüter dürfen sofort ganz als Aufwand gebucht werden.",
"§ 6 Abs. 2 EStG: Grenze netto, und ab welchem Betrag ist ein Verzeichnis nötig?"
]
},
{
"id": "zp-stb-31",
"bereich": "zp-stb",
"thema": "Private Kfz-Nutzung nach der 1-%-Regelung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Der Einzelunternehmer Gerd Lahn nutzt seinen betrieblichen Pkw (Benziner, zu 70 % betrieblich genutzt) auch privat. Der Bruttolistenpreis betrug bei Erstzulassung 41.270 EUR. Ein Fahrtenbuch führt er nicht. Beim Kauf hatte er den vollen Vorsteuerabzug.",
"aufgabe": "Ermitteln Sie die monatliche Entnahme und die Umsatzsteuer und buchen Sie die Privatnutzung für einen Monat.",
"loesung": "- Ertragsteuerlich: **1 % des auf volle 100 EUR abgerundeten Bruttolistenpreises** pro Monat (§ 6 Abs. 1 Nr. 4 Satz 2 EStG; Abrundung R 8.1 Abs. 9 LStR entsprechend): 41.200 × 1 % = **412,00 EUR**.\n- Umsatzsteuer: Die Privatnutzung ist eine unentgeltliche Wertabgabe (§ 3 Abs. 9a Nr. 1 UStG). Aus Vereinfachungsgründen werden vom 1-%-Wert **20 % für nicht mit Vorsteuer belastete Kosten** abgezogen: 412,00 × 80 % = **329,60 EUR** Bemessungsgrundlage, USt 19 % = **62,62 EUR**.\n- Restbetrag ohne USt: 412,00 − 329,60 = 82,40 EUR.\n**Buchung (monatlich):** Privatentnahmen 474,62 EUR an unentgeltliche Wertabgaben Kfz-Nutzung 19 % USt 329,60 EUR, unentgeltliche Wertabgaben Kfz-Nutzung ohne USt 82,40 EUR und Umsatzsteuer 62,62 EUR.",
"schema": [
[
1,
"1-%-Regel, Abrundung auf 41.200 EUR"
],
[
1,
"412 EUR je Monat"
],
[
2,
"USt-Bemessung 80 %: 329,60 EUR"
],
[
1,
"USt 62,62 EUR"
],
[
3,
"Buchungssatz mit 474,62 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Wer einen Firmenwagen privat nutzt, versteuert dafür jeden Monat einen pauschalen Betrag.",
"1 % vom abgerundeten Bruttolistenpreis. Für die Umsatzsteuer davon 80 % als Bemessungsgrundlage. Buchung auf mehrere Konten aufteilen."
]
},
{
"id": "zp-stb-32",
"bereich": "zp-stb",
"thema": "Spenden und Kirchensteuer als Sonderausgaben",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Mandant Jens Kolb hat 2025 an einen gemeinnützigen Sportverein 300 EUR gespendet (Überweisung, Kontoauszug liegt vor) und 420 EUR Kirchensteuer gezahlt. Im Jahr 2025 wurden ihm außerdem 60 EUR Kirchensteuer für 2023 erstattet.",
"aufgabe": "Ermitteln Sie die abziehbaren Sonderausgaben und gehen Sie auf den Nachweis der Spende ein.",
"loesung": "- **Kirchensteuer** ist Sonderausgabe im Jahr der Zahlung (§ 10 Abs. 1 Nr. 4, § 11 Abs. 2 EStG). Erstattungen werden im Erstattungsjahr mit den gezahlten Beträgen verrechnet: 420 − 60 = **360 EUR**.\n- **Spende:** Zuwendungen an gemeinnützige Körperschaften sind Sonderausgaben (§ 10b Abs. 1 EStG), höchstens 20 % des Gesamtbetrags der Einkünfte. Bis **300 EUR** genügt als Nachweis der **Kontoauszug** zusammen mit dem vom Verein hergestellten Beleg (vereinfachter Zuwendungsnachweis, § 50 Abs. 4 EStDV). Abziehbar: **300 EUR**.\n- Sonderausgaben insgesamt: **660 EUR**.",
"schema": [
[
2,
"Kirchensteuer 360 EUR nach Verrechnung der Erstattung"
],
[
1,
"Spende als Sonderausgabe (§ 10b EStG)"
],
[
2,
"Vereinfachter Nachweis bis 300 EUR"
],
[
1,
"Summe 660 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Kirchensteuer und Spenden kann man als Sonderausgaben abziehen – Erstattungen werden gegengerechnet.",
"§ 10 Abs. 1 Nr. 4 und § 10b EStG. Nachweis kleiner Spenden: § 50 Abs. 4 EStDV."
]
},
{
"id": "zp-stb-33",
"bereich": "zp-stb",
"thema": "Kranken- und Pflegeversicherungsbeiträge",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Arbeitnehmerin Nora Pahl hat 2025 laut Lohnsteuerbescheinigung folgende Arbeitnehmerbeiträge gezahlt: gesetzliche Krankenversicherung 2.100 EUR (einschließlich Zusatzbeitrag), Pflegeversicherung 540 EUR. Sie hat Anspruch auf Krankengeld.",
"aufgabe": "Ermitteln Sie die als Basisvorsorge abziehbaren Kranken- und Pflegeversicherungsbeiträge.",
"loesung": "Beiträge zur **Basis-Kranken- und Pflegeversicherung** sind unbeschränkt als Sonderausgaben abziehbar (§ 10 Abs. 1 Nr. 3 Buchst. a und b, Abs. 4 Satz 4 EStG).\n- Besteht ein **Anspruch auf Krankengeld**, wird der Krankenversicherungsbeitrag um **4 %** gekürzt, weil dieser Teil nicht der Basisabsicherung dient (§ 10 Abs. 1 Nr. 3 Buchst. a Satz 4 EStG): 2.100 × 96 % = **2.016 EUR**.\n- Pflegeversicherung voll: **540 EUR**.\n- Abziehbar insgesamt: **2.556 EUR**.",
"schema": [
[
1,
"Basisabsicherung unbeschränkt abziehbar"
],
[
2,
"Kürzung um 4 % wegen Krankengeld: 2.016 EUR"
],
[
1,
"Pflegeversicherung 540 EUR"
],
[
2,
"Summe 2.556 EUR"
]
],
"pruefung": "zp",
"hinweise": [
"Beiträge für die Grundabsicherung bei Krankheit und Pflege zählen voll – Extras nicht.",
"§ 10 Abs. 1 Nr. 3 EStG: Mit Anspruch auf Krankengeld wird der Krankenkassenbeitrag pauschal gekürzt."
]
},
{
"id": "zp-stb-34",
"bereich": "zp-stb",
"thema": "Fahrten zur Berufsschule",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Auszubildende Pia Rehm fuhr 2025 an 40 Tagen mit dem eigenen Pkw zur Berufsschule (einfache Strecke 20 km). Ihr Ausbildungsbetrieb ist ihre erste Tätigkeitsstätte. Der Betrieb hat ihr die Fahrten nicht erstattet.",
"aufgabe": "Erläutern Sie, wie die Fahrten zur Berufsschule steuerlich zu behandeln sind, und berechnen Sie die Werbungskosten.",
"loesung": "Die Ausbildung findet in einem **Ausbildungsdienstverhältnis** statt; die Ausbildungsvergütung ist Arbeitslohn. Erste Tätigkeitsstätte ist der **Ausbildungsbetrieb**. Die Berufsschule ist daher **keine erste Tätigkeitsstätte** (§ 9 Abs. 4 EStG); die Fahrten dorthin sind **Dienstreisen** und werden nach Reisekostengrundsätzen behandelt.\n- Abzug **0,30 EUR je gefahrenem Kilometer** (§ 9 Abs. 1 Satz 3 Nr. 4a EStG), also für Hin- und Rückweg.\n- Werbungskosten: 40 Tage × 20 km × 2 × 0,30 EUR = **480 EUR**.\nSie werden zusammen mit den übrigen Werbungskosten nur wirksam, soweit sie den Arbeitnehmer-Pauschbetrag (1.230 EUR) übersteigen.",
"schema": [
[
2,
"Berufsschule keine erste Tätigkeitsstätte, Reisekosten"
],
[
1,
"0,30 EUR je gefahrenem km"
],
[
2,
"480 EUR"
],
[
1,
"Pauschbetrag beachtet"
]
],
"pruefung": "zp",
"hinweise": [
"Der Weg zur Berufsschule ist für Azubis keine normale Fahrt zur Arbeit, sondern eine Dienstreise.",
"§ 9 Abs. 4 EStG (erste Tätigkeitsstätte) und § 9 Abs. 1 Satz 3 Nr. 4a EStG: gefahrene km × 0,30 EUR, also hin und zurück."
]
},
{
"id": "zp-stb-35",
"bereich": "zp-stb",
"thema": "Eigenkapital und Bilanzgleichung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Inventur der Brandt GmbH zum 31.12.2025 ergibt: Anlagevermögen 120.000 EUR, Umlaufvermögen 60.000 EUR, Darlehensverbindlichkeiten 80.000 EUR, Verbindlichkeiten aus Lieferungen und Leistungen 30.000 EUR.",
"aufgabe": "Erläutern Sie den Unterschied zwischen Inventur, Inventar und Bilanz und ermitteln Sie das Eigenkapital.",
"loesung": "- **Inventur:** die körperliche Bestandsaufnahme (zählen, messen, wiegen) aller Vermögensteile und Schulden (§ 240 HGB).\n- **Inventar:** das ausführliche **Bestandsverzeichnis** in Staffelform als Ergebnis der Inventur.\n- **Bilanz:** die **kurz gefasste Gegenüberstellung** von Vermögen (Aktiva) und Kapital (Passiva) in Kontenform (§ 242, § 266 HGB).\n**Eigenkapital:** Vermögen 120.000 + 60.000 = 180.000 EUR; Schulden 80.000 + 30.000 = 110.000 EUR.\n- Eigenkapital = Vermögen − Schulden = **70.000 EUR**.\nBilanzgleichung: Aktiva 180.000 EUR = Passiva (70.000 + 110.000) EUR.",
"schema": [
[
1,
"Inventur"
],
[
1,
"Inventar"
],
[
1,
"Bilanz"
],
[
2,
"Eigenkapital 70.000 EUR"
],
[
1,
"Bilanzgleichung"
]
],
"pruefung": "zp",
"hinweise": [
"Inventur ist das Zählen, Inventar die Liste, Bilanz die Kurzfassung.",
"Eigenkapital = Vermögen − Schulden. Prüfe zum Schluss: Aktiva = Passiva."
]
},
{
"id": "zp-stb-36",
"bereich": "zp-stb",
"thema": "Privatentnahme und Privateinlage",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 4,
"sachverhalt": "Der Einzelunternehmer Gerd Lahn bezahlt die Kfz-Steuer für seinen privaten Pkw (240 EUR) vom betrieblichen Bankkonto. Außerdem überweist er 5.000 EUR von seinem privaten Sparkonto auf das betriebliche Bankkonto.",
"aufgabe": "Buchen Sie beide Vorgänge und erläutern Sie kurz, wie sie sich auf den Gewinn auswirken.",
"loesung": "- Die private Kfz-Steuer ist **keine Betriebsausgabe**, sondern eine **Privatentnahme** (§ 4 Abs. 1 Satz 2 EStG).\n**Buchung:** Privatentnahmen 240 EUR an Bank 240 EUR.\n- Die Überweisung vom Sparkonto ist eine **Privateinlage** (§ 4 Abs. 1 Satz 8 EStG).\n**Buchung:** Bank 5.000 EUR an Privateinlagen 5.000 EUR.\nBeide Vorgänge sind **erfolgsneutral**; sie verändern das Eigenkapital, aber nicht den Gewinn.",
"schema": [
[
1,
"Kfz-Steuer privat: Entnahme"
],
[
1,
"Buchung Entnahme"
],
[
1,
"Buchung Einlage"
],
[
1,
"Erfolgsneutral"
]
],
"pruefung": "zp",
"hinweise": [
"Private Ausgaben vom Geschäftskonto sind Entnahmen, privates Geld auf das Geschäftskonto ist eine Einlage.",
"§ 4 Abs. 1 Satz 2 und 8 EStG. Beide Buchungen ändern das Eigenkapital, nicht den Gewinn."
]
},
{
"id": "ap-stb-01",
"bereich": "ap-stb",
"thema": "Einkünfte aus Kapitalvermögen",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Die ledige Hanna Vogt (keine Kirchensteuerpflicht) erhielt 2025 von ihrer Bank eine Dividendengutschrift von 1.104,38 EUR. Einen Freistellungsauftrag hat sie nicht erteilt. Weitere Kapitalerträge hatte sie nicht. Ihr persönlicher Steuersatz liegt über 25 %.",
"aufgabe": "a) Ermitteln Sie die Bruttodividende, die einbehaltene Kapitalertragsteuer und den Solidaritätszuschlag.\nb) Erläutern Sie, wie Frau Vogt zu viel gezahlte Steuer zurückerhalten kann, und berechnen Sie den Betrag.",
"loesung": "**a)** Die Bank hat 25 % Kapitalertragsteuer (§ 43a Abs. 1 Nr. 1 EStG) und 5,5 % Solidaritätszuschlag darauf einbehalten. Netto sind das 73,625 % des Bruttobetrags:\n- Bruttodividende: 1.104,38 : 0,73625 = **1.500,00 EUR**\n- Kapitalertragsteuer 25 %: **375,00 EUR**\n- Solidaritätszuschlag 5,5 % von 375 EUR: **20,62 EUR**\n**b)** Jedem Steuerpflichtigen steht ein **Sparer-Pauschbetrag von 1.000 EUR** zu (§ 20 Abs. 9 EStG). Ohne Freistellungsauftrag (§ 44a EStG) konnte die Bank ihn nicht berücksichtigen.\nFrau Vogt beantragt in der Einkommensteuererklärung (Anlage KAP) die Überprüfung des Steuereinbehalts (§ 32d Abs. 4 EStG):\n- steuerpflichtig: 1.500 − 1.000 = 500 EUR\n- Steuer darauf: 125 EUR KapESt + 6,87 EUR Soli\n- Erstattung: 375,00 − 125,00 = **250,00 EUR** KapESt und 20,62 − 6,87 = **13,75 EUR** Soli\nEine Günstigerprüfung (§ 32d Abs. 6 EStG) lohnt nicht, weil ihr persönlicher Steuersatz über 25 % liegt.",
"schema": [
[
1,
"Rechenweg über 73,625 %"
],
[
1,
"Brutto 1.500 EUR"
],
[
1,
"KapESt 375 EUR"
],
[
1,
"Soli 20,62 EUR"
],
[
1,
"Sparer-Pauschbetrag 1.000 EUR (§ 20 Abs. 9 EStG)"
],
[
1,
"Antrag in der Erklärung (§ 32d Abs. 4 EStG)"
],
[
1,
"Erstattung 250 EUR + 13,75 EUR"
],
[
1,
"Günstigerprüfung (§ 32d Abs. 6) geprüft"
]
],
"pruefung": "ap",
"hinweise": [
"Bei Dividenden behält die Bank die Steuer gleich ein. Ohne Freistellungsauftrag zahlt man zunächst zu viel.",
"Von der Gutschrift auf das Brutto zurückrechnen (KapESt 25 % + Soli 5,5 % davon). Erstattung über § 32d Abs. 4 EStG mit dem Sparer-Pauschbetrag."
]
},
{
"id": "ap-stb-02",
"bereich": "ap-stb",
"thema": "Haushaltsnahe Aufwendungen (§ 35a EStG)",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Familie Kern hat 2025 in ihrem selbst bewohnten Einfamilienhaus folgende Aufwendungen:\n1. Badsanierung: Rechnung über Arbeitslohn 3.000 EUR, Fahrtkosten 150 EUR und Material 4.000 EUR (alle Beträge brutto), per Überweisung bezahlt.\n2. Gartenpflege durch einen selbständigen Gärtner: 600 EUR, gegen Quittung bar bezahlt.\n3. Eine Haushaltshilfe auf Minijob-Basis (Haushaltsscheckverfahren): Lohn und Abgaben zusammen 2.900 EUR.",
"aufgabe": "Ermitteln Sie die Steuerermäßigung nach § 35a EStG. Begründen Sie Nichtansätze.",
"loesung": "**1. Handwerkerleistung** (§ 35a Abs. 3 EStG): 20 % der **Arbeitskosten einschließlich Fahrtkosten**, höchstens 1.200 EUR. Materialkosten sind nicht begünstigt.\n- 3.150 EUR × 20 % = **630 EUR**\n**2. Gärtner:** Gartenpflege wäre eine haushaltsnahe Dienstleistung (§ 35a Abs. 2 EStG). Voraussetzung ist aber eine Rechnung und die **Zahlung auf das Konto** des Leistenden (§ 35a Abs. 5 Satz 3 EStG). Bei Barzahlung gibt es **keine Ermäßigung**.\n**3. Minijob im Haushalt** (§ 35a Abs. 1 EStG): 20 %, höchstens **510 EUR**.\n- 2.900 EUR × 20 % = 580 EUR → begrenzt auf **510 EUR**\n**Steuerermäßigung insgesamt: 1.140 EUR** – sie wird direkt von der Einkommensteuer abgezogen.",
"schema": [
[
1,
"Nur Arbeits- und Fahrtkosten, kein Material"
],
[
1,
"630 EUR"
],
[
1,
"Höchstbetrag 1.200 EUR genannt"
],
[
2,
"Gärtner: Barzahlung schädlich (§ 35a Abs. 5 EStG)"
],
[
2,
"Minijob 20 %, höchstens 510 EUR"
],
[
1,
"Gesamt 1.140 EUR, Abzug von der Steuer"
]
],
"pruefung": "ap",
"hinweise": [
"Für Handwerker und Dienstleister im eigenen Haushalt gibt es einen Abzug direkt von der Steuer – aber nur für den Arbeitslohn.",
"§ 35a EStG: Arbeits-, Fahrt- und Maschinenkosten zählen, Material nicht. Prozentsatz und Höchstbetrag je Absatz beachten. Barzahlung ist schädlich."
]
},
{
"id": "ap-stb-03",
"bereich": "ap-stb",
"thema": "Gewerbliche oder freiberufliche Einkünfte",
"quelle": "angelehnt an: Musterprüfung Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Vier Mandanten haben sich 2025 selbständig gemacht:\na) Dr. Lena Thiel eröffnet eine Zahnarztpraxis.\nb) Marco Rühl betreibt einen Friseursalon mit zwei Angestellten.\nc) Dipl.-Ing. Kai Brandt führt ein Ingenieurbüro und beschäftigt drei angestellte Ingenieure. Er leitet alle Aufträge selbst und prüft jedes Ergebnis.\nd) Sabine Holz übersetzt als Übersetzerin Verträge aus dem Englischen.",
"aufgabe": "Ordnen Sie die Einkünfte zu und erläutern Sie zwei steuerliche Folgen der Zuordnung.",
"loesung": "- **a)** Zahnärztin: Katalogberuf → **selbständige Arbeit** (§ 18 Abs. 1 Nr. 1 EStG).\n- **b)** Friseur: kein freier Beruf, selbständige nachhaltige Betätigung mit Gewinnabsicht → **Gewerbebetrieb** (§ 15 Abs. 2 EStG).\n- **c)** Ingenieur: Katalogberuf. Fachlich vorgebildete Mitarbeiter sind unschädlich, solange er **leitend und eigenverantwortlich** tätig bleibt (§ 18 Abs. 1 Nr. 1 Satz 3 EStG) → **selbständige Arbeit**.\n- **d)** Übersetzerin: Katalogberuf → **selbständige Arbeit**.\n**Folgen:**\n- Nur Gewerbebetriebe unterliegen der **Gewerbesteuer** (§ 2 GewStG) und müssen ein Gewerbe anmelden (§ 14 GewO).\n- Die **Buchführungspflicht** nach § 141 AO trifft nur Gewerbetreibende (und Land- und Forstwirte). Freiberufler dürfen den Gewinn immer durch **Einnahmenüberschussrechnung** ermitteln (§ 4 Abs. 3 EStG).",
"schema": [
[
1,
"a) § 18"
],
[
1,
"b) § 15"
],
[
2,
"c) § 18 – leitend und eigenverantwortlich"
],
[
1,
"d) § 18"
],
[
2,
"Folge Gewerbesteuer / Gewerbeanmeldung"
],
[
1,
"Folge Buchführungspflicht / EÜR"
]
],
"pruefung": "ap",
"hinweise": [
"Freie Berufe haben Einkünfte nach § 18 EStG, alle anderen Selbständigen meist aus Gewerbebetrieb.",
"Prüfe den Katalog in § 18 Abs. 1 Nr. 1 EStG. Folgen: Gewerbesteuer und Buchführungspflicht."
]
},
{
"id": "ap-stb-04",
"bereich": "ap-stb",
"thema": "Einnahmenüberschussrechnung",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Die Übersetzerin Sabine Holz ermittelt ihren Gewinn nach § 4 Abs. 3 EStG und versteuert ihre Umsätze regulär. Für 2025 sind noch zu beurteilen:\n1. Rechnung vom 15.12.2025 über 1.190 EUR (inkl. 190 EUR USt), Zahlungseingang am 05.01.2026.\n2. Die Büromiete für Januar 2026 (600 EUR, fällig am 01.01.2026) überwies sie bereits am 29.12.2025.\n3. Am 15.11.2025 kaufte und bezahlte sie einen Laptop für 1.190 EUR (inkl. 190 EUR USt).",
"aufgabe": "Erläutern Sie die Auswirkungen der Vorgänge auf den Gewinn 2025.",
"loesung": "Bei der EÜR gilt das **Zufluss- und Abflussprinzip** (§ 11 EStG).\n**1.** Zufluss erst am 05.01.2026 (§ 11 Abs. 1 Satz 1 EStG) → **keine Betriebseinnahme 2025**, sondern 2026 (1.190 EUR inkl. USt).\n**2.** Miete ist eine **regelmäßig wiederkehrende Ausgabe**. Sie wurde kurze Zeit vor Beginn des Jahres gezahlt, zu dem sie wirtschaftlich gehört, und ist auch innerhalb dieses Zeitraums fällig (10-Tage-Regel, § 11 Abs. 2 Satz 2 EStG) → **Betriebsausgabe 2026**, nicht 2025.\n**3.** Der Laptop ist ein abnutzbares Wirtschaftsgut des Anlagevermögens. Für Computerhardware darf eine **Nutzungsdauer von einem Jahr** angenommen werden (BMF-Schreiben vom 22.02.2022). Er wird 2025 vollständig abgeschrieben → **Betriebsausgabe 1.000 EUR**.\nDie gezahlte **Vorsteuer von 190 EUR** ist im Zahlungsjahr ebenfalls **Betriebsausgabe** 2025.\n**Gewinnauswirkung 2025: − 1.190 EUR**",
"schema": [
[
1,
"Zufluss-/Abflussprinzip § 11 EStG"
],
[
1,
"1. Einnahme erst 2026"
],
[
2,
"2. regelmäßig wiederkehrend, 10-Tage-Regel → 2026"
],
[
2,
"3. AfA mit 1 Jahr Nutzungsdauer: 1.000 EUR"
],
[
1,
"3. Vorsteuer 190 EUR als BA"
],
[
1,
"Summe − 1.190 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Bei der EÜR zählt fast nur, wann das Geld fließt.",
"§ 11 EStG mit der 10-Tage-Regel. Anlagegüter über AfA, Umsatzsteuer läuft bei der EÜR durch den Gewinn."
]
},
{
"id": "ap-stb-05",
"bereich": "ap-stb",
"thema": "Geschenke und Bewirtung",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Der Großhändler Ole Brandt (Regelbesteuerung) hat 2025:\n1. zehn Geschäftsfreunden zu Weihnachten je ein Weinpräsent für 45 EUR netto zzgl. 8,55 EUR USt geschenkt,\n2. einem Großkunden eine Kamera für 120 EUR netto zzgl. 22,80 EUR USt geschenkt,\n3. Geschäftsfreunde im Restaurant bewirtet: 300 EUR netto zzgl. 57 EUR USt, dazu 20 EUR Trinkgeld. Ein ordnungsgemäßer Bewirtungsbeleg liegt vor.",
"aufgabe": "Ermitteln Sie jeweils die abziehbaren Betriebsausgaben und die abziehbare Vorsteuer.",
"loesung": "**1.** Geschenke an Geschäftsfreunde sind nur abziehbar, wenn die Kosten je Empfänger und Jahr **50 EUR netto** nicht übersteigen (§ 4 Abs. 5 Satz 1 Nr. 1 EStG). 45 EUR liegen darunter → **BA 450 EUR**, **Vorsteuer 85,50 EUR** abziehbar.\n**2.** 120 EUR > 50 EUR → **keine Betriebsausgabe** (nicht abziehbar, Gewinn außerhalb der Bilanz erhöhen). Die **Vorsteuer** ist ebenfalls **nicht abziehbar** (§ 15 Abs. 1a UStG).\n**3.** Bewirtungskosten sind zu **70 %** abziehbar (§ 4 Abs. 5 Satz 1 Nr. 2 EStG); das Trinkgeld gehört dazu:\n- 320 EUR × 70 % = **224 EUR** BA; 96 EUR nicht abziehbar\n- Die **Vorsteuer von 57 EUR** ist **voll** abziehbar (§ 15 Abs. 1a Satz 2 UStG).\nVoraussetzung: Beleg mit Ort, Tag, Teilnehmern, Anlass und Höhe; maschinell erstellte Rechnung der Gaststätte.\nHinweis 2026: Speisen in der Gastronomie unterliegen seit 01.01.2026 dauerhaft 7 % USt, Getränke weiter 19 %.",
"schema": [
[
1,
"50-EUR-Grenze netto je Empfänger"
],
[
1,
"1. BA 450 EUR"
],
[
1,
"1. Vorsteuer 85,50 EUR"
],
[
1,
"2. nicht abziehbar"
],
[
1,
"2. Vorsteuer nicht abziehbar (§ 15 Abs. 1a UStG)"
],
[
1,
"3. 70 % von 320 EUR = 224 EUR"
],
[
1,
"3. Vorsteuer 57 EUR voll"
],
[
1,
"3. Formvorschriften des Bewirtungsbelegs"
]
],
"pruefung": "ap",
"hinweise": [
"Geschenke an Geschäftsfreunde sind nur bis zu einer Grenze abziehbar, Bewirtungen nur zum Teil.",
"Geschenke: 50-EUR-Freigrenze netto je Empfänger (§ 4 Abs. 5 Nr. 1 EStG). Bewirtung: 70 % (Nr. 2), Vorsteuer aber voll (§ 15 Abs. 1a UStG)."
]
},
{
"id": "ap-stb-06",
"bereich": "ap-stb",
"thema": "Reisekosten eines Unternehmers",
"quelle": "angelehnt an: Musterprüfung Steuerwesen (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Ole Brandt reist von Montag, 8:00 Uhr, bis Mittwoch, 19:00 Uhr, zu einer Messe in Leipzig. Das Hotel berechnet für zwei Nächte je 120 EUR netto „Übernachtung inkl. Frühstück“ als Gesamtbetrag. Die Fahrtkosten sind bereits gebucht.",
"aufgabe": "Ermitteln Sie die abziehbaren Betriebsausgaben für Verpflegung und Übernachtung (ertragsteuerlich, Nettobeträge).",
"loesung": "**Verpflegungsmehraufwand** (§ 4 Abs. 5 Satz 1 Nr. 5 i. V. m. § 9 Abs. 4a EStG):\n- Anreisetag Montag: 14 EUR\n- Dienstag (24 Std. abwesend): 28 EUR\n- Abreisetag Mittwoch: 14 EUR\n- zusammen **56 EUR**\n**Übernachtung:** Das Frühstück ist Verpflegung und mit den Pauschalen abgegolten. Ist es nicht gesondert ausgewiesen, wird es mit **20 % der Tagespauschale von 28 EUR = 5,60 EUR** je Frühstück herausgerechnet:\n- 240 EUR − 2 × 5,60 EUR = **228,80 EUR**\n**Betriebsausgaben insgesamt: 284,80 EUR**",
"schema": [
[
1,
"An- und Abreisetag je 14 EUR"
],
[
1,
"Voller Tag 28 EUR"
],
[
1,
"Summe 56 EUR"
],
[
1,
"Frühstück herausrechnen: 5,60 EUR je Frühstück"
],
[
1,
"Übernachtung 228,80 EUR"
],
[
1,
"Gesamt 284,80 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Für Essen auf Reisen gibt es nur Pauschalen. Frühstück im Hotel kürzt die Pauschale.",
"Verpflegung: 14 EUR An- und Abreisetag, 28 EUR voller Tag, Frühstück − 5,60 EUR. Übernachtung netto ohne Frühstück."
]
},
{
"id": "ap-stb-07",
"bereich": "ap-stb",
"thema": "Ort der sonstigen Leistung und Reverse Charge",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Die Werbeagentur Lux GmbH in Hannover (Regelbesteuerung) hat im Mai 2026 folgende Vorgänge:\na) Ein Unternehmensberater aus Wien berät die GmbH für 5.000 EUR. Er rechnet ohne Umsatzsteuer ab.\nb) Die GmbH entwirft für ein Unternehmen in Lyon (mit französischer USt-IdNr.) eine Werbekampagne für 3.000 EUR.",
"aufgabe": "Beurteilen Sie beide Leistungen umsatzsteuerlich und nennen Sie die Pflichten der Lux GmbH.",
"loesung": "Beide Vorgänge sind **sonstige Leistungen zwischen Unternehmern** (§ 3 Abs. 9 UStG). Ort ist dort, wo der **Empfänger** sein Unternehmen betreibt (§ 3a Abs. 2 UStG).\n**a)** Ort: Hannover → **steuerbar und steuerpflichtig** im Inland. Weil der Berater im Ausland ansässig ist, schuldet die **Lux GmbH die Steuer** (§ 13b Abs. 1, Abs. 5 Satz 1 UStG):\n- 5.000 EUR × 19 % = **950 EUR**, entsteht mit Ablauf des Monats der Leistung (Mai 2026)\n- gleichzeitig **Vorsteuerabzug 950 EUR** (§ 15 Abs. 1 Satz 1 Nr. 4 UStG) → im Ergebnis keine Belastung\n**b)** Ort: Lyon → in Deutschland **nicht steuerbar**. Der französische Kunde schuldet die Steuer in Frankreich.\n- Rechnung ohne deutsche USt mit Hinweis „Steuerschuldnerschaft des Leistungsempfängers“ und beiden USt-IdNrn. (§ 14a Abs. 1 UStG)\n- Meldung in der **Zusammenfassenden Meldung** (§ 18a UStG) und in der Voranmeldung",
"schema": [
[
1,
"B2B-Grundregel § 3a Abs. 2 UStG"
],
[
1,
"a) Ort Inland, steuerpflichtig"
],
[
1,
"a) Lux GmbH schuldet die Steuer (§ 13b UStG)"
],
[
1,
"a) 950 EUR und Vorsteuerabzug"
],
[
1,
"b) nicht steuerbar in Deutschland"
],
[
1,
"b) Rechnung mit Reverse-Charge-Hinweis"
],
[
1,
"b) Zusammenfassende Meldung"
],
[
1,
"Entstehung mit Ablauf des Leistungsmonats"
]
],
"pruefung": "ap",
"hinweise": [
"Bei Leistungen zwischen Unternehmern zählt meist der Ort des Kunden.",
"§ 3a Abs. 2 UStG. Kommt der Leistende aus dem Ausland, schuldet der Kunde die Steuer (§ 13b Abs. 1 und 5 UStG)."
]
},
{
"id": "ap-stb-08",
"bereich": "ap-stb",
"thema": "Kleinunternehmerregelung ab 2025",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Thomas Bell betreibt seit Jahren einen Hausmeisterservice. Sein Gesamtumsatz betrug 2024 23.500 EUR und 2025 31.000 EUR. Auf die Kleinunternehmerregelung hat er nie verzichtet.",
"aufgabe": "Erläutern Sie, wie Herr Bell 2025 und 2026 umsatzsteuerlich zu behandeln ist, und nennen Sie die Folgen.",
"loesung": "Seit 2025 gilt (§ 19 Abs. 1 UStG): Ein im Inland ansässiger Unternehmer ist Kleinunternehmer, wenn der Gesamtumsatz im **Vorjahr 25.000 EUR** nicht überschritten hat und im **laufenden Jahr 100.000 EUR** nicht überschreitet.\n**2025:** Vorjahr 23.500 EUR ≤ 25.000 EUR, laufendes Jahr 31.000 EUR ≤ 100.000 EUR → **Kleinunternehmer**. Seine Umsätze sind **steuerfrei** (§ 19 Abs. 1 UStG).\n- Rechnungen ohne Steuerausweis, mit Hinweis auf die Steuerbefreiung für Kleinunternehmer\n- **kein Vorsteuerabzug** (§ 15 Abs. 2 UStG)\n**2026:** Vorjahr 31.000 EUR > 25.000 EUR → **Regelbesteuerung** ab 01.01.2026: Umsatzsteuer ausweisen, Voranmeldungen abgeben, Vorsteuerabzug.\nHinweis: Wird die 100.000-EUR-Grenze im laufenden Jahr überschritten, endet die Regelung sofort mit dem Umsatz, der die Grenze übersteigt. Ein Verzicht (Option) bindet fünf Jahre (§ 19 Abs. 3 UStG).",
"schema": [
[
2,
"Grenzen 25.000 / 100.000 EUR (§ 19 UStG)"
],
[
1,
"2025 Kleinunternehmer"
],
[
1,
"Umsätze steuerfrei, Rechnungshinweis"
],
[
1,
"Kein Vorsteuerabzug"
],
[
2,
"2026 Regelbesteuerung, Begründung Vorjahr"
],
[
1,
"Sofortiges Ende bei 100.000 EUR oder Option 5 Jahre"
]
],
"pruefung": "ap",
"hinweise": [
"Kleine Unternehmer müssen keine Umsatzsteuer berechnen – solange sie unter den Grenzen bleiben.",
"§ 19 UStG seit 2025: Vorjahresgrenze und laufende Jahresgrenze getrennt prüfen. Was passiert beim Überschreiten im laufenden Jahr?"
]
},
{
"id": "ap-stb-09",
"bereich": "ap-stb",
"thema": "Einspruch",
"quelle": "angelehnt an: Musterprüfung Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Mandant Jens Ortmann erhält seinen Einkommensteuerbescheid 2024 mit einer Nachzahlung von 2.400 EUR. Das Finanzamt hat Fahrtkosten von 1.800 EUR nicht anerkannt, die er aber belegen kann.",
"aufgabe": "Erläutern Sie, wie Herr Ortmann gegen den Bescheid vorgehen kann (Form, Frist, Begründung) und was mit der Nachzahlung geschieht.",
"loesung": "- **Rechtsbehelf:** Einspruch (§ 347 AO).\n- **Form:** schriftlich oder elektronisch (z. B. über ELSTER), der Einspruchsführer muss erkennbar sein (§ 357 Abs. 1 AO). Eine falsche Bezeichnung schadet nicht.\n- **Frist:** ein Monat nach Bekanntgabe (§ 355 Abs. 1 AO); Bekanntgabe am vierten Tag nach Aufgabe zur Post (§ 122 Abs. 2 AO).\n- **Begründung:** gesetzlich nicht vorgeschrieben, aber sinnvoll (§ 357 Abs. 3 AO): Belege der Fahrtkosten beifügen.\n- **Zahlung:** Der Einspruch hemmt die Vollziehung nicht (§ 361 Abs. 1 AO). Herr Ortmann kann **Aussetzung der Vollziehung** für den strittigen Teil beantragen (§ 361 Abs. 2 AO).\n- **Verböserung:** Das Finanzamt prüft den ganzen Fall neu und kann den Bescheid auch verschlechtern, muss aber vorher darauf hinweisen (§ 367 Abs. 2 AO). Dann kann der Einspruch zurückgenommen werden.\n- Alternative innerhalb der Einspruchsfrist: schlichter Änderungsantrag (§ 172 Abs. 1 Satz 1 Nr. 2a AO).",
"schema": [
[
1,
"Einspruch § 347 AO"
],
[
1,
"Form § 357 AO"
],
[
1,
"Frist ein Monat ab Bekanntgabe"
],
[
1,
"Begründung sinnvoll, nicht Pflicht"
],
[
2,
"Keine aufschiebende Wirkung, AdV beantragen (§ 361 AO)"
],
[
1,
"Verböserung mit Hinweis (§ 367 Abs. 2 AO)"
],
[
1,
"Alternative schlichter Änderungsantrag"
]
],
"pruefung": "ap",
"hinweise": [
"Gegen einen falschen Bescheid hilft der Einspruch – das Bezahlen wird dadurch aber nicht automatisch gestoppt.",
"Form und Frist: §§ 357, 355 AO. Zahlung: Aussetzung der Vollziehung beantragen (§ 361 AO)."
]
},
{
"id": "ap-stb-10",
"bereich": "ap-stb",
"thema": "Säumniszuschlag",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Eine Einkommensteuer-Abschlusszahlung von 2.375 EUR war am Donnerstag, 16.04.2026, fällig. Der Mandant überweist den Betrag; er wird dem Finanzamt am Freitag, 22.05.2026, gutgeschrieben.",
"aufgabe": "Berechnen Sie den Säumniszuschlag und erläutern Sie die Rechtsgrundlagen.",
"loesung": "- Wird eine Steuer nicht bis zum Ablauf des Fälligkeitstags entrichtet, entsteht für **jeden angefangenen Monat** ein Säumniszuschlag von **1 %** des auf **50 EUR abgerundeten** Rückstands (§ 240 Abs. 1 AO).\n- Bei Überweisung ist der Tag der **Gutschrift** maßgeblich (§ 224 Abs. 2 Nr. 2 AO).\n- Die **Schonfrist von drei Tagen** (§ 240 Abs. 3 AO) ist überschritten, deshalb wird ab dem Fälligkeitstag gerechnet.\n- Säumnis: 1. Monat 17.04.–16.05.2026, 2. Monat ab 17.05.2026 → **2 angefangene Monate**\n- 2.350 EUR × 1 % × 2 = **47 EUR**",
"schema": [
[
1,
"1 % je angefangenen Monat (§ 240 AO)"
],
[
1,
"Abrundung auf 2.350 EUR"
],
[
1,
"Tag der Gutschrift maßgeblich"
],
[
1,
"Schonfrist überschritten"
],
[
1,
"2 Monate"
],
[
1,
"47 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Wer zu spät zahlt, zahlt jeden angefangenen Monat 1 % Strafe – nach einer kurzen Schonfrist bei Überweisung.",
"§ 240 AO: Schonfrist drei Tage, Betrag auf 50 EUR abrunden, angefangene Monate zählen."
]
},
{
"id": "ap-stb-11",
"bereich": "ap-stb",
"thema": "Verspätungszuschlag",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die nicht beratene Mandantin Rita Funk musste ihre Einkommensteuererklärung 2024 bis Donnerstag, 31.07.2025, abgeben. Sie reicht sie ohne Fristverlängerung erst am Montag, 20.10.2025, ein. Festgesetzte Einkommensteuer: 6.400 EUR, einbehaltene Lohnsteuer: 5.600 EUR.",
"aufgabe": "Erläutern Sie, ob ein Verspätungszuschlag festgesetzt werden muss oder kann, und berechnen Sie ihn.",
"loesung": "- Die Erklärung wurde **nicht binnen 14 Monaten** nach Ablauf des Jahres verspätet abgegeben, sondern früher → **kein Pflichtzuschlag** nach § 152 Abs. 2 AO.\n- Das Finanzamt **kann** nach pflichtgemäßem Ermessen einen Zuschlag festsetzen (§ 152 Abs. 1 AO), außer die Verspätung ist entschuldbar.\n- Verspätung: 01.08.–20.10.2025 → **3 angefangene Monate**\n- Höhe (§ 152 Abs. 5 AO): 0,25 % der festgesetzten Steuer abzüglich Steuerabzugsbeträge je Monat, mindestens **10 EUR je Monat**:\n  - 6.400 − 5.600 = 800 EUR × 0,25 % = 2 EUR je Monat → Mindestbetrag greift\n  - 10 EUR × 3 = **30 EUR**",
"schema": [
[
1,
"Kein Pflichtzuschlag – 14 Monate nicht überschritten"
],
[
1,
"Ermessenszuschlag § 152 Abs. 1 AO"
],
[
1,
"3 angefangene Monate"
],
[
1,
"Bemessung 0,25 % von 800 EUR"
],
[
1,
"Mindestens 10 EUR je Monat"
],
[
1,
"30 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Wer die Steuererklärung zu spät abgibt, muss manchmal einen Zuschlag zahlen.",
"Prüfe zuerst, ob ein Muss-Fall nach § 152 Abs. 2 AO vorliegt (Abgabe erst nach 14 Monaten) oder nur ein Kann-Fall nach Abs. 1. Berechnung nach § 152 Abs. 5 AO."
]
},
{
"id": "ap-stb-12",
"bereich": "ap-stb",
"thema": "Kindergeld oder Kinderfreibeträge",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Steuerwesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Die Eheleute Kurz werden für 2025 zusammen veranlagt. Ihr Sohn ist 8 Jahre alt; sie erhielten 2025 Kindergeld von 255 EUR monatlich. Das zu versteuernde Einkommen ohne Freibeträge für Kinder beträgt 90.000 EUR.\nEinkommensteuer laut Splittingtarif 2025: bei 90.000 EUR = 17.922 EUR, bei 80.400 EUR = 14.768 EUR.",
"aufgabe": "Führen Sie die Günstigerprüfung durch und ermitteln Sie die festzusetzende Einkommensteuer.",
"loesung": "Das Finanzamt prüft von Amts wegen, ob das Kindergeld oder die Freibeträge günstiger sind (§ 31 EStG).\n- **Freibeträge 2025 für zusammenveranlagte Eltern:** Kinderfreibetrag 6.672 EUR + Freibetrag für Betreuung, Erziehung oder Ausbildung 2.928 EUR = **9.600 EUR** (§ 32 Abs. 6 EStG)\n- Steuer ohne Freibeträge: 17.922 EUR\n- Steuer mit Freibeträgen (zvE 80.400 EUR): 14.768 EUR\n- **Steuerersparnis: 3.154 EUR**\n- **Kindergeld:** 255 EUR × 12 = **3.060 EUR**\nDie Ersparnis ist höher als das Kindergeld → **Freibeträge sind günstiger**. Das Kindergeld wird der Steuer hinzugerechnet (§ 31 Satz 4 EStG, § 2 Abs. 6 EStG):\n- 14.768 EUR + 3.060 EUR = **17.828 EUR** festzusetzende Einkommensteuer (94 EUR weniger als ohne Freibeträge)",
"schema": [
[
1,
"Günstigerprüfung § 31 EStG"
],
[
2,
"Freibeträge 9.600 EUR (6.672 + 2.928)"
],
[
1,
"Ersparnis 3.154 EUR"
],
[
1,
"Kindergeld 3.060 EUR"
],
[
1,
"Freibeträge günstiger"
],
[
2,
"Hinzurechnung Kindergeld: 17.828 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Das Finanzamt prüft selbst, ob Kindergeld oder Kinderfreibeträge günstiger sind.",
"Steuer mit und ohne Freibeträge vergleichen; ist der Steuervorteil größer als das Kindergeld, wird das Kindergeld wieder hinzugerechnet (§ 31 EStG)."
]
},
{
"id": "ap-fibu-01",
"bereich": "ap-fibu",
"thema": "Inzahlungnahme eines Anlageguts",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Rechnungswesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Der Bauunternehmer Erik Saal (Regelbesteuerung, Bilanzierung) kauft am 05.08.2025 einen neuen Firmen-Pkw. Sein alter Firmenwagen (Buchwert am 05.08.2025: 6.000 EUR; Abschreibung bis zu diesem Tag bereits gebucht) wird vom Autohaus für 8.000 EUR zzgl. 1.520 EUR USt in Zahlung genommen und mit dem Kaufpreis verrechnet.",
"aufgabe": "Buchen Sie den Verkauf und den Abgang des alten Pkw.",
"loesung": "Die Inzahlungnahme ist ein **Tausch mit Baraufgabe**: Herr Saal liefert seinen alten Pkw an das Autohaus. Diese Lieferung ist steuerbar und steuerpflichtig (§ 1 Abs. 1 Nr. 1, § 3 Abs. 12 UStG).\n**Verkauf (Verrechnung mit der Kaufpreisschuld):**\n- Verbindlichkeiten aus Lieferungen und Leistungen 9.520 EUR\n- an Erlöse aus Anlagenverkäufen 19 % 8.000 EUR und Umsatzsteuer 19 % 1.520 EUR\n**Abgang zum Buchwert:**\n- Anlagenabgänge (Restbuchwert bei Buchgewinn) 6.000 EUR an Pkw 6.000 EUR\n**Ergebnis:** Buchgewinn 8.000 − 6.000 = **2.000 EUR**",
"schema": [
[
1,
"Tausch mit Baraufgabe / steuerpflichtige Lieferung"
],
[
2,
"Buchung des Verkaufs mit USt 1.520 EUR"
],
[
1,
"Verrechnung mit der Verbindlichkeit"
],
[
2,
"Abgang des Buchwerts 6.000 EUR"
],
[
2,
"Buchgewinn 2.000 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Bei einer Inzahlungnahme verkauft der Unternehmer sein altes Auto und kauft gleichzeitig ein neues.",
"Den Verkauf des alten Wagens wie einen normalen Anlagenverkauf mit USt buchen, den Buchwert ausbuchen und den Kauf getrennt erfassen."
]
},
{
"id": "ap-fibu-02",
"bereich": "ap-fibu",
"thema": "Anschaffungskosten und Abschreibung",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Rechnungswesen (StBK Niedersachsen)",
"punkte": 10,
"sachverhalt": "Rechnung des Autohauses vom 05.08.2025 für den neuen Pkw von Erik Saal (betriebliche Nutzung 100 %):\n- Listenpreis 50.000 EUR netto, abzüglich 4 % Rabatt\n- Überführung 800 EUR netto\n- Tankfüllung 90 EUR netto\n- zzgl. 19 % USt\nZusätzlich zahlte er 250 EUR Zulassungsgebühr (ohne USt) und 1.200 EUR Kfz-Versicherung für ein Jahr. Nutzungsdauer: 6 Jahre. Herr Saal wünscht die lineare Abschreibung.",
"aufgabe": "Ermitteln Sie die Anschaffungskosten, die Abschreibung 2025 und den Bilanzansatz zum 31.12.2025.",
"loesung": "**Anschaffungskosten** (§ 255 Abs. 1 HGB, § 6 Abs. 1 Nr. 1 EStG): Kaufpreis abzüglich Preisminderungen zuzüglich Nebenkosten, die anfallen, um den Pkw betriebsbereit zu machen.\n- Listenpreis 50.000 EUR − 4 % Rabatt (2.000 EUR) = 48.000 EUR\n- + Überführung 800 EUR\n- + Zulassung 250 EUR\n- = **49.050 EUR**\nNicht dazu: Tankfüllung (laufende Betriebskosten), Versicherung (laufende Kosten, anteilig aktiver Rechnungsabgrenzungsposten), Vorsteuer (abziehbar, § 9b EStG).\n**Abschreibung 2025** (§ 7 Abs. 1 EStG, zeitanteilig ab August = 5 Monate):\n- 49.050 EUR : 6 Jahre = 8.175 EUR × 5/12 = **3.406,25 EUR**\n**Bilanzansatz 31.12.2025:** 49.050 − 3.406,25 = **45.643,75 EUR**\nHinweis: Für Anschaffungen ab dem 01.07.2025 wäre auch die degressive Abschreibung mit 30 % möglich (§ 7 Abs. 2 EStG).",
"schema": [
[
1,
"Rabatt abgezogen"
],
[
1,
"Überführung als Nebenkosten"
],
[
1,
"Zulassung als Nebenkosten"
],
[
1,
"Tankfüllung nicht AK"
],
[
1,
"Versicherung nicht AK"
],
[
1,
"AK 49.050 EUR"
],
[
1,
"Zeitanteilig 5/12"
],
[
2,
"AfA 3.406,25 EUR"
],
[
1,
"Bilanzansatz 45.643,75 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Zu den Anschaffungskosten gehören Nebenkosten, Rabatte mindern sie – die Zulassung zählt dazu, die Versicherung nicht.",
"§ 255 Abs. 1 HGB. Dann AfA zeitanteilig ab dem Anschaffungsmonat und Bilanzansatz = AK − AfA."
]
},
{
"id": "ap-fibu-03",
"bereich": "ap-fibu",
"thema": "Aktive Rechnungsabgrenzung",
"quelle": "angelehnt an: Musterprüfung Rechnungswesen (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Erik Saal überweist am 01.10.2025 die Kfz-Versicherung für den Zeitraum 01.10.2025 bis 30.09.2026 über 1.200 EUR. Gebucht wurde: Versicherungen an Bank 1.200 EUR.",
"aufgabe": "Erläutern Sie die notwendige Abschlussbuchung zum 31.12.2025 und bilden Sie den Buchungssatz.",
"loesung": "Ausgaben vor dem Abschlussstichtag, die Aufwand für eine **bestimmte Zeit danach** darstellen, sind als **aktiver Rechnungsabgrenzungsposten** auszuweisen (§ 250 Abs. 1 HGB, § 5 Abs. 5 Satz 1 Nr. 1 EStG).\n- Aufwand 2025: Oktober bis Dezember = 3/12 = 300 EUR\n- Aufwand 2026: Januar bis September = 9/12 = **900 EUR**\n**Buchung zum 31.12.2025:** Aktive Rechnungsabgrenzung 900 EUR an Versicherungen 900 EUR.\nIm Jahr 2026 wird der Posten aufgelöst: Versicherungen an Aktive Rechnungsabgrenzung 900 EUR.",
"schema": [
[
1,
"Rechtsgrundlage § 250 HGB / § 5 Abs. 5 EStG"
],
[
1,
"Bestimmte Zeit nach dem Stichtag"
],
[
1,
"Aufteilung 3/12 zu 9/12"
],
[
2,
"Buchungssatz ARAP 900 EUR"
],
[
1,
"Auflösung 2026"
]
],
"pruefung": "ap",
"hinweise": [
"Wer im Voraus für das nächste Jahr bezahlt, darf nicht alles im alten Jahr als Aufwand zeigen.",
"§ 250 Abs. 1 HGB: den Teil für das neue Jahr monatsgenau ausrechnen und aktiv abgrenzen."
]
},
{
"id": "ap-fibu-04",
"bereich": "ap-fibu",
"thema": "Sonstige Forderung",
"quelle": "angelehnt an: Musterprüfung Rechnungswesen (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Erik Saal vermietet eine Lagerhalle an einen Unternehmer und hat wirksam auf die Steuerbefreiung verzichtet. Die Miete für Dezember 2025 (2.000 EUR zzgl. 380 EUR USt) ist erst am 08.01.2026 auf seinem Konto eingegangen. Er versteuert nach vereinbarten Entgelten.",
"aufgabe": "Erläutern Sie die Behandlung zum 31.12.2025 und buchen Sie den Vorgang.",
"loesung": "Der **Ertrag** gehört wirtschaftlich in das Jahr 2025, die Zahlung erfolgt erst 2026 → **sonstige Forderung** (antizipativer Posten, § 252 Abs. 1 Nr. 5 HGB – periodengerechte Abgrenzung).\nDie **Umsatzsteuer** entsteht bei der Sollbesteuerung mit Ablauf des Voranmeldungszeitraums, in dem die Leistung ausgeführt wurde (§ 13 Abs. 1 Nr. 1 Buchst. a UStG) → Dezember 2025.\n**Buchung zum 31.12.2025:** Sonstige Vermögensgegenstände 2.380 EUR an Mieterträge 2.000 EUR und Umsatzsteuer 19 % 380 EUR.\n**Zahlung 2026:** Bank an Sonstige Vermögensgegenstände 2.380 EUR.",
"schema": [
[
2,
"Ertrag 2025, Zahlung 2026 → sonstige Forderung"
],
[
1,
"USt entsteht im Dezember 2025"
],
[
2,
"Buchungssatz 31.12."
],
[
1,
"Buchung 2026"
]
],
"pruefung": "ap",
"hinweise": [
"Ertrag aus dem alten Jahr, Geld kommt erst im neuen Jahr: das ist eine Forderung.",
"Sonstige Forderung zum Stichtag buchen; Umsatzsteuer entsteht mit der Leistung."
]
},
{
"id": "ap-fibu-05",
"bereich": "ap-fibu",
"thema": "Rückstellungen",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Rechnungswesen (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Für den Jahresabschluss 2025 der Saal Bau e. K. ist noch zu berücksichtigen:\na) Die Kosten für die Erstellung des Jahresabschlusses 2025 werden voraussichtlich 2.800 EUR netto betragen.\nb) Eine im Herbst 2025 unterlassene Reparatur am Lagerdach (5.000 EUR netto) wird im Februar 2026 nachgeholt.",
"aufgabe": "Erläutern Sie, ob und in welcher Höhe Rückstellungen zu bilden sind, und buchen Sie.",
"loesung": "Rückstellungen sind für **ungewisse Verbindlichkeiten** und bestimmte Aufwendungen zu bilden (§ 249 HGB); sie gelten über § 5 Abs. 1 EStG auch steuerlich.\n**a)** Die Pflicht zur Aufstellung des Abschlusses besteht öffentlich-rechtlich (§ 242 HGB) → Rückstellung für ungewisse Verbindlichkeiten, Ansatz **ohne Vorsteuer** (Erfüllungsbetrag, § 253 Abs. 1 Satz 2 HGB): **2.800 EUR**.\n- Buchung: Abschluss- und Prüfungskosten an sonstige Rückstellungen 2.800 EUR\n**b)** Unterlassene Instandhaltung, die **innerhalb von drei Monaten** nachgeholt wird → **Pflichtrückstellung** (§ 249 Abs. 1 Satz 2 Nr. 1 HGB), auch steuerlich: **5.000 EUR**.\n- Buchung: Instandhaltung betrieblicher Räume an sonstige Rückstellungen 5.000 EUR",
"schema": [
[
1,
"Rechtsgrundlage § 249 HGB"
],
[
1,
"a) Rückstellung 2.800 EUR netto"
],
[
1,
"a) Buchung"
],
[
2,
"b) Nachholung in drei Monaten → Pflicht"
],
[
1,
"b) Buchung 5.000 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Für Kosten, die sicher kommen, deren genaue Höhe aber noch offen ist, bildet man Rückstellungen.",
"§ 249 Abs. 1 HGB: Gibt es eine Verpflichtung gegenüber Dritten oder eine Pflicht kraft Gesetz? Steuerliche Einschränkungen prüfen."
]
},
{
"id": "ap-fibu-06",
"bereich": "ap-fibu",
"thema": "Lohnabrechnung",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Rechnungswesen (StBK Niedersachsen)",
"punkte": 10,
"sachverhalt": "Die Angestellte Sarah Lenz (Steuerklasse I, ein Kind, evangelisch, Niedersachsen) erhält im März 2026 ein Bruttogehalt von 3.200 EUR. Lohnsteuer laut Tabelle: 380,00 EUR, Solidaritätszuschlag: 0,00 EUR.\nRechnen Sie mit folgenden Arbeitnehmeranteilen: Krankenversicherung 8,75 % (inkl. halber Zusatzbeitrag), Rentenversicherung 9,3 %, Arbeitslosenversicherung 1,3 %, Pflegeversicherung 1,8 %. Der Arbeitgeberanteil ist genauso hoch (Umlagen bleiben unberücksichtigt). Das Gehalt wird am 31.03.2026 überwiesen.",
"aufgabe": "Erstellen Sie die Gehaltsabrechnung und bilden Sie die Buchungssätze.",
"loesung": "**Abrechnung:**\n- Bruttogehalt 3.200,00 EUR\n- − Lohnsteuer 380,00 EUR\n- − Kirchensteuer 9 % (Niedersachsen) von 380 EUR: 34,20 EUR\n- − Solidaritätszuschlag 0,00 EUR\n- − Krankenversicherung 8,75 %: 280,00 EUR\n- − Rentenversicherung 9,3 %: 297,60 EUR\n- − Arbeitslosenversicherung 1,3 %: 41,60 EUR\n- − Pflegeversicherung 1,8 %: 57,60 EUR (kein Kinderlosenzuschlag, sie hat ein Kind)\n- = **Auszahlung 2.109,00 EUR**\nSozialversicherung Arbeitnehmeranteil zusammen: **676,80 EUR**\n**Buchungen:**\n- Gehälter 3.200,00 EUR an Bank 2.109,00 EUR, Verbindlichkeiten Lohn- und Kirchensteuer 414,20 EUR, Verbindlichkeiten soziale Sicherheit 676,80 EUR\n- Gesetzliche soziale Aufwendungen 676,80 EUR an Verbindlichkeiten soziale Sicherheit 676,80 EUR\nDie Beiträge (1.353,60 EUR) sind am drittletzten Bankarbeitstag des Monats an die Krankenkasse fällig, die Lohnsteuer-Anmeldung bis zum 10. des Folgemonats.",
"schema": [
[
1,
"Kirchensteuer 34,20 EUR"
],
[
2,
"Sozialversicherungsbeiträge einzeln richtig"
],
[
1,
"Kein Kinderlosenzuschlag erkannt"
],
[
1,
"Auszahlung 2.109,00 EUR"
],
[
2,
"Buchung Gehalt"
],
[
2,
"Buchung Arbeitgeberanteil"
],
[
1,
"Fälligkeiten genannt"
]
],
"pruefung": "ap",
"hinweise": [
"Mit einem Kind entfällt der Zuschlag für Kinderlose in der Pflegeversicherung; dazu kommt die Kirchensteuer.",
"Sozialversicherung mit den Sätzen 2026, Kirchensteuer 9 % der Lohnsteuer (Niedersachsen), Solidaritätszuschlag prüfen. Zwei Buchungen: Gehalt und Arbeitgeberanteil."
]
},
{
"id": "ap-fibu-07",
"bereich": "ap-fibu",
"thema": "Minijob 2026",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Rechnungswesen (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Erik Saal stellt ab 01.01.2026 eine Aushilfe für Büroarbeiten ein. Lohn: 550 EUR im Monat. Die Aushilfe ist gesetzlich krankenversichert, hat keine weitere Beschäftigung und keinen Befreiungsantrag zur Rentenversicherung gestellt.",
"aufgabe": "Erläutern Sie, ob ein Minijob vorliegt, und ermitteln Sie die Abgaben für Arbeitgeber und Aushilfe (ohne Umlagen).",
"loesung": "Die **Geringfügigkeitsgrenze** ist an den Mindestlohn gekoppelt: 2026 gilt 13,90 EUR × 130 : 3 = **603 EUR** im Monat (§ 8 Abs. 1a SGB IV). 550 EUR liegen darunter → **Minijob**.\n**Arbeitgeber** (Pauschalabgaben an die Minijob-Zentrale):\n- Krankenversicherung 13 %: 71,50 EUR\n- Rentenversicherung 15 %: 82,50 EUR\n- Pauschsteuer 2 % (§ 40a Abs. 2 EStG): 11,00 EUR\n- zusammen **165,00 EUR**\n**Aushilfe:** Rentenversicherung 3,6 % = **19,80 EUR** Eigenanteil, weil sie keinen Befreiungsantrag gestellt hat. Auszahlung 530,20 EUR.",
"schema": [
[
2,
"Grenze 2026: 603 EUR"
],
[
1,
"KV 13 % / RV 15 %"
],
[
1,
"Pauschsteuer 2 %"
],
[
1,
"AG gesamt 165 EUR"
],
[
1,
"AN-Anteil RV 3,6 % = 19,80 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Ein Minijob ist eine Beschäftigung bis zu einer festen Monatsgrenze – mit Pauschalabgaben des Arbeitgebers.",
"Minijob-Grenze 2026 prüfen, dann Pauschalbeiträge (KV, RV, Steuer) und den Rentenversicherungsanteil der Aushilfe ohne Befreiung."
]
},
{
"id": "ap-fibu-08",
"bereich": "ap-fibu",
"thema": "Bewertung im Umlaufvermögen",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Rechnungswesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Im Umlaufvermögen der Saal Bau e. K. befinden sich zum 31.12.2025:\na) Aktien, gekauft für 10.000 EUR. Börsenkurs am 31.12.2025: 8.500 EUR. Bis zur Bilanzaufstellung im März 2026 steigt der Kurs wieder auf 9.800 EUR.\nb) Baumaterial mit Anschaffungskosten von 4.000 EUR. Durch einen Wasserschaden ist es dauerhaft nur noch 2.500 EUR wert.",
"aufgabe": "Erläutern Sie die Bewertung in Handels- und Steuerbilanz.",
"loesung": "**Handelsbilanz:** Für das Umlaufvermögen gilt das **strenge Niederstwertprinzip** (§ 253 Abs. 4 HGB): Ist der Wert am Stichtag niedriger, muss abgeschrieben werden.\n- a) **8.500 EUR** (Abschreibung 1.500 EUR)\n- b) **2.500 EUR** (Abschreibung 1.500 EUR)\n**Steuerbilanz:** Eine Teilwertabschreibung ist nur bei **voraussichtlich dauernder Wertminderung** zulässig und dann ein Wahlrecht (§ 6 Abs. 1 Nr. 2 Satz 2 EStG).\n- a) Börsennotierte Aktien: dauernd nur, soweit der Kurs am Stichtag die Bagatellgrenze von 5 % unterschreitet; werterhellende Kursentwicklungen danach bleiben unberücksichtigt (BMF-Schreiben zur Teilwertabschreibung). Der Kursverlust (15 %) übersteigt 5 % → Teilwert **8.500 EUR** zulässig.\n- b) Dauernde Wertminderung → Teilwert **2.500 EUR** zulässig.\nBeide Wahlrechte können unabhängig von der Handelsbilanz ausgeübt werden (§ 5 Abs. 1 Satz 1 2. Halbsatz EStG).",
"schema": [
[
2,
"Strenges Niederstwertprinzip § 253 Abs. 4 HGB"
],
[
1,
"HB a) 8.500 / b) 2.500 EUR"
],
[
2,
"Steuer: nur bei dauernder Wertminderung, Wahlrecht"
],
[
1,
"a) Bagatellgrenze 5 %, Stichtagskurs maßgeblich"
],
[
1,
"b) Teilwert 2.500 EUR"
],
[
1,
"Eigenständige Ausübung in der Steuerbilanz"
]
],
"pruefung": "ap",
"hinweise": [
"Im Umlaufvermögen wird immer auf den niedrigeren Wert abgeschrieben, steuerlich nur bei dauerhafter Minderung.",
"§ 253 Abs. 4 HGB (strenges Niederstwertprinzip) und § 6 Abs. 1 Nr. 2 Satz 2 EStG. Wertaufhellende Erkenntnisse beachten."
]
},
{
"id": "ap-fibu-09",
"bereich": "ap-fibu",
"thema": "Einzelwertberichtigung",
"quelle": "angelehnt an: Musterprüfung Rechnungswesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Ein Kunde der Saal Bau e. K. schuldet seit Oktober 2025 11.900 EUR (10.000 EUR netto + 1.900 EUR USt). Er ist in Zahlungsschwierigkeiten; ein Insolvenzverfahren ist nicht eröffnet. Am Bilanzstichtag rechnet Herr Saal mit einem Ausfall von 40 %.",
"aufgabe": "Erläutern Sie die Behandlung zum 31.12.2025 und bilden Sie die Buchungssätze.",
"loesung": "- Die Forderung ist **zweifelhaft**, sie wird umgebucht: Zweifelhafte Forderungen an Forderungen aus Lieferungen und Leistungen 11.900 EUR.\n- Forderungen sind mit dem **niedrigeren beizulegenden Wert** anzusetzen (§ 253 Abs. 4 HGB). Wertberichtigt wird nur der **Nettobetrag**, weil die Umsatzsteuer erst bei tatsächlicher **Uneinbringlichkeit** berichtigt wird (§ 17 Abs. 2 Nr. 1 UStG):\n  - 10.000 EUR × 40 % = **4.000 EUR**\n- Buchung: Einstellung in die Einzelwertberichtigung 4.000 EUR an Einzelwertberichtigung zu Forderungen 4.000 EUR\n- Bilanzausweis: 11.900 − 4.000 = **7.900 EUR**\n- Steuerlich zulässig, weil die Wertminderung voraussichtlich dauernd ist (§ 6 Abs. 1 Nr. 2 Satz 2 EStG).",
"schema": [
[
1,
"Umbuchung auf zweifelhafte Forderungen"
],
[
1,
"Niederstwert § 253 Abs. 4 HGB"
],
[
2,
"Nur Nettobetrag, USt erst bei Uneinbringlichkeit"
],
[
1,
"EWB 4.000 EUR"
],
[
2,
"Buchungssatz EWB"
],
[
1,
"Bilanzwert 7.900 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Ist ein Kunde in Schwierigkeiten, wird die Forderung im Wert gemindert – die Umsatzsteuer erst beim echten Ausfall.",
"Erst in „zweifelhafte Forderungen“ umbuchen, dann den Nettobetrag wertberichtigen. Die USt wird erst bei tatsächlicher Uneinbringlichkeit berichtigt (§ 17 Abs. 2 Nr. 1 UStG)."
]
},
{
"id": "ap-fibu-10",
"bereich": "ap-fibu",
"thema": "Bilanzkennzahlen",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Rechnungswesen (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Aus der Bilanz der Saal Bau e. K. zum 31.12.2025 (in EUR):\n- Anlagevermögen 300.000, Vorräte 80.000, Forderungen 60.000, liquide Mittel 20.000\n- Eigenkapital 180.000, langfristige Verbindlichkeiten 170.000, kurzfristige Verbindlichkeiten 110.000",
"aufgabe": "Berechnen Sie die Eigenkapitalquote, die Anlagendeckung I und die Liquidität 2. Grades und beurteilen Sie die Ergebnisse kurz.",
"loesung": "Bilanzsumme: 300.000 + 80.000 + 60.000 + 20.000 = **460.000 EUR**\n- **Eigenkapitalquote** = Eigenkapital : Gesamtkapital × 100 = 180.000 : 460.000 × 100 = **39,13 %** → solide, liegt über dem Durchschnitt kleiner Betriebe.\n- **Anlagendeckung I** = Eigenkapital : Anlagevermögen × 100 = 180.000 : 300.000 × 100 = **60 %** → das Anlagevermögen ist nur zu 60 % mit Eigenkapital finanziert; mit dem langfristigen Fremdkapital (Anlagendeckung II = 116,67 %) ist die **goldene Bilanzregel** aber erfüllt.\n- **Liquidität 2. Grades** = (liquide Mittel + Forderungen) : kurzfristige Verbindlichkeiten × 100 = 80.000 : 110.000 × 100 = **72,73 %** → unter dem Richtwert von 100 %. Kurzfristige Schulden sind nicht voll gedeckt; die Zahlungsfähigkeit sollte beobachtet werden.",
"schema": [
[
1,
"Bilanzsumme 460.000 EUR"
],
[
1,
"EK-Quote 39,13 %"
],
[
1,
"Beurteilung EK-Quote"
],
[
1,
"Anlagendeckung I 60 %"
],
[
1,
"Beurteilung mit langfristigem Kapital"
],
[
1,
"Liquidität 2. Grades 72,73 %"
],
[
2,
"Beurteilung: unter 100 %"
]
],
"pruefung": "ap",
"hinweise": [
"Kennzahlen setzen zwei Bilanzposten ins Verhältnis und zeigen, wie solide ein Unternehmen ist.",
"Eigenkapitalquote = EK : Gesamtkapital, Anlagendeckung I = EK : Anlagevermögen, Liquidität 2. Grades = (liquide Mittel + Forderungen) : kurzfristige Schulden."
]
},
{
"id": "ap-wiso-01",
"bereich": "ap-wiso",
"thema": "Geschäftsfähigkeit",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Wirtschafts- und Sozialkunde (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Der 17-jährige Auszubildende Leon kauft ohne Wissen seiner Eltern:\na) ein Smartphone für 600 EUR, zahlbar in 12 Monatsraten,\nb) einen Kinogutschein für 25 EUR, den er mit seinem Taschengeld bar bezahlt.",
"aufgabe": "Beurteilen Sie die Wirksamkeit beider Verträge.",
"loesung": "Leon ist **beschränkt geschäftsfähig** (§ 106 BGB). Verträge, die ihm nicht lediglich einen rechtlichen Vorteil bringen, brauchen die **Einwilligung** der gesetzlichen Vertreter (§ 107 BGB).\n**a)** Ohne Einwilligung ist der Vertrag **schwebend unwirksam** (§ 108 Abs. 1 BGB). Er wird wirksam, wenn die Eltern ihn **genehmigen**; verweigern sie die Genehmigung, ist er von Anfang an unwirksam. Der **Taschengeldparagraf** greift nicht, weil Leon die Leistung nicht vollständig bewirkt hat (Ratenzahlung). Fordert der Händler die Eltern zur Erklärung auf, gilt das Schweigen nach zwei Wochen als Verweigerung (§ 108 Abs. 2 BGB).\n**b)** Der Vertrag ist **von Anfang an wirksam** (§ 110 BGB): Leon hat die Leistung vollständig mit Mitteln bewirkt, die ihm zur freien Verfügung überlassen wurden.",
"schema": [
[
1,
"Beschränkt geschäftsfähig § 106 BGB"
],
[
1,
"Einwilligung erforderlich § 107 BGB"
],
[
2,
"a) schwebend unwirksam, Genehmigung (§ 108 BGB)"
],
[
1,
"a) § 110 greift nicht wegen Raten"
],
[
1,
"a) Aufforderung: Schweigen = Verweigerung"
],
[
2,
"b) wirksam nach § 110 BGB"
]
],
"pruefung": "ap",
"hinweise": [
"Minderjährige brauchen für Verträge die Zustimmung der Eltern – außer sie zahlen mit ihrem Taschengeld sofort.",
"§§ 106, 107, 108 und 110 BGB. Raten sind kein „Bewirken mit eigenen Mitteln“."
]
},
{
"id": "ap-wiso-02",
"bereich": "ap-wiso",
"thema": "Vertragsarten",
"quelle": "angelehnt an: Musterprüfung Wirtschafts- und Sozialkunde (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "In der Kanzlei fallen folgende Vorgänge an:\na) Die Kanzlei lässt sich von einem Schreiner einen Aktenschrank nach Maß anfertigen.\nb) Die Kanzlei stellt eine neue Steuerfachangestellte ein.\nc) Ein Mandant überlässt der Kanzlei kostenlos für eine Woche einen Beamer.\nd) Die Kanzlei nimmt bei ihrer Bank 30.000 EUR für neue Hardware auf.",
"aufgabe": "Bestimmen Sie die Vertragsart und nennen Sie jeweils die Hauptpflichten.",
"loesung": "- **a) Werkvertrag** (§ 631 BGB): Der Schreiner schuldet einen **Erfolg**, das fertige mangelfreie Werk; die Kanzlei schuldet die Vergütung und muss das Werk abnehmen (§ 640 BGB). (Wird ein beweglicher Gegenstand hergestellt und geliefert, wendet man nach § 650 BGB Kaufrecht an – beide Antworten sind vertretbar, wenn sie begründet sind.)\n- **b) Arbeitsvertrag** (§ 611a BGB): Die Angestellte leistet **weisungsgebundene Arbeit**, der Arbeitgeber zahlt das Gehalt.\n- **c) Leihvertrag** (§ 598 BGB): **unentgeltliche** Gebrauchsüberlassung; die Kanzlei muss den Beamer zurückgeben (§ 604 BGB).\n- **d) Darlehensvertrag** (§ 488 BGB): Die Bank stellt das Geld zur Verfügung; die Kanzlei zahlt Zinsen und zahlt das Darlehen zurück.",
"schema": [
[
2,
"a) Werkvertrag / Werklieferung mit Begründung"
],
[
2,
"b) Arbeitsvertrag"
],
[
2,
"c) Leihe, unentgeltlich"
],
[
2,
"d) Darlehen, Zins und Rückzahlung"
]
],
"pruefung": "ap",
"hinweise": [
"Jeder Vertragstyp hat eigene Hauptpflichten für beide Seiten.",
"Ordne zu: Werkvertrag, Arbeitsvertrag, Mietvertrag, Kaufvertrag oder Dienstvertrag – und nenne Leistung und Gegenleistung."
]
},
{
"id": "ap-wiso-03",
"bereich": "ap-wiso",
"thema": "Kaufmannseigenschaft und Firma",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Wirtschafts- und Sozialkunde (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Nina Petersen eröffnet in Hannover einen Onlinehandel für Sportartikel. Sie erwartet schon im ersten Jahr 900.000 EUR Umsatz, beschäftigt sechs Mitarbeiter und braucht eine umfangreiche Lager- und Buchhaltungsorganisation. Sie möchte unter „Sporty Hannover“ auftreten.",
"aufgabe": "Erläutern Sie, ob Frau Petersen Kauffrau ist, welche Folgen sich daraus ergeben und wie die Firma lauten muss.",
"loesung": "Sie betreibt ein **Handelsgewerbe**, das nach Art und Umfang einen **in kaufmännischer Weise eingerichteten Geschäftsbetrieb** erfordert (Umsatz, Mitarbeiter, Organisation). Sie ist daher **Istkauffrau** (§ 1 HGB) – kraft Gesetzes, die Eintragung ins Handelsregister wirkt nur deklaratorisch.\n**Folgen:**\n- Pflicht zur Eintragung ins Handelsregister (§ 29 HGB)\n- Buchführungs- und Bilanzierungspflicht (§§ 238, 242 HGB)\n- Prokura kann erteilt werden (§ 48 HGB); strengere Regeln, z. B. unverzügliche Rügepflicht beim Handelskauf (§ 377 HGB)\n**Firma:** Der Name, unter dem sie ihre Geschäfte betreibt (§ 17 HGB). Eine Fantasiefirma ist zulässig, muss aber Kennzeichnungs- und Unterscheidungskraft haben (§ 18 HGB) und einen **Rechtsformzusatz** enthalten (§ 19 Abs. 1 Nr. 1 HGB): z. B. „**Sporty Hannover e. K.**“ oder „e. Kfr.“",
"schema": [
[
2,
"Istkauffrau § 1 HGB mit Begründung"
],
[
1,
"Eintragung deklaratorisch"
],
[
2,
"Zwei Folgen (Handelsregister, Buchführung, Prokura, § 377)"
],
[
1,
"Firmenbegriff § 17 HGB"
],
[
2,
"Rechtsformzusatz e. K. (§ 19 HGB)"
]
],
"pruefung": "ap",
"hinweise": [
"Wer ein Handelsgewerbe betreibt, das kaufmännisch eingerichtet sein muss, ist automatisch Kaufmann.",
"§ 1 HGB, Handelsregistereintragung und Firma mit Rechtsformzusatz „e. K.“ (§ 19 HGB). Folgen: Buchführung, HGB-Regeln."
]
},
{
"id": "ap-wiso-04",
"bereich": "ap-wiso",
"thema": "Gründung einer GmbH",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Wirtschafts- und Sozialkunde (StBK Niedersachsen)",
"punkte": 10,
"sachverhalt": "Die Mandanten Ali Demir und Jana Ross wollen zusammen eine IT-Firma als GmbH gründen. Sie haben zusammen 20.000 EUR Eigenkapital und fragen, was zu beachten ist.",
"aufgabe": "Erläutern Sie die wesentlichen Schritte der Gründung und Regeln zu Stammkapital, Einzahlung und Haftung.",
"loesung": "- **Gesellschaftsvertrag** in **notarieller Form** (§ 2 GmbHG), Inhalt u. a. Firma, Sitz, Gegenstand, Stammkapital, Geschäftsanteile (§ 3 GmbHG).\n- **Stammkapital** mindestens **25.000 EUR** (§ 5 Abs. 1 GmbHG). Mit 20.000 EUR reicht das nicht für eine reguläre GmbH; möglich wäre eine **Unternehmergesellschaft (haftungsbeschränkt)** ab 1 EUR, die 25 % ihres Gewinns zurücklegen muss (§ 5a GmbHG).\n- **Einzahlung vor Anmeldung:** auf jeden Geschäftsanteil mindestens ein Viertel, insgesamt mindestens **12.500 EUR** (§ 7 Abs. 2 GmbHG). Die Mandanten könnten also mit 12.500 EUR Einzahlung eine GmbH mit 25.000 EUR Stammkapital gründen, schulden den Rest aber der Gesellschaft.\n- **Bestellung eines Geschäftsführers** (§ 6 GmbHG) und **Anmeldung zum Handelsregister** durch die Geschäftsführer über den Notar (§§ 7, 8 GmbHG).\n- **Haftung:** Vor der Eintragung besteht die GmbH als solche nicht; wer in ihrem Namen handelt, haftet **persönlich** (§ 11 Abs. 2 GmbHG). Ab Eintragung haftet nur das **Gesellschaftsvermögen** (§ 13 Abs. 2 GmbHG).\n- Weitere Schritte: Gewerbeanmeldung, Anzeige beim Finanzamt (§ 137 AO, Fragebogen zur steuerlichen Erfassung).",
"schema": [
[
1,
"Notarieller Gesellschaftsvertrag"
],
[
2,
"Stammkapital 25.000 EUR – 20.000 reichen nicht"
],
[
1,
"Alternative UG (haftungsbeschränkt)"
],
[
2,
"Mindesteinzahlung 12.500 EUR / ein Viertel"
],
[
1,
"Geschäftsführer und Handelsregister"
],
[
2,
"Handelndenhaftung vor Eintragung, danach nur GmbH-Vermögen"
],
[
1,
"Gewerbe / Finanzamt"
]
],
"pruefung": "ap",
"hinweise": [
"Eine GmbH entsteht erst mit der Eintragung im Handelsregister.",
"Notarieller Vertrag, Stammkapital mindestens 25.000 EUR, Einzahlung vor Anmeldung (§ 7 GmbHG), Haftung vor und nach Eintragung."
]
},
{
"id": "ap-wiso-05",
"bereich": "ap-wiso",
"thema": "Urlaubsanspruch bei Eintritt",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Wirtschafts- und Sozialkunde (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Kim Arnold beginnt am 01.04.2026 als Steuerfachangestellte in einer Kanzlei (5-Tage-Woche). Im Arbeitsvertrag ist nur der gesetzliche Urlaub vereinbart. Sie möchte im Juli zwei Wochen Urlaub nehmen.",
"aufgabe": "Ermitteln Sie ihren Urlaubsanspruch für 2026 und erläutern Sie, ob sie im Juli Urlaub nehmen kann.",
"loesung": "- Der gesetzliche Urlaub beträgt **24 Werktage** bei einer 6-Tage-Woche (§ 3 Abs. 1 BUrlG). Bei einer 5-Tage-Woche sind das 24 : 6 × 5 = **20 Arbeitstage**.\n- Der volle Anspruch entsteht erstmals nach einer **Wartezeit von sechs Monaten** (§ 4 BUrlG). Kim erfüllt sie am **30.09.2026** und erwirbt dann den **vollen Jahresurlaub von 20 Arbeitstagen** (kein Teilurlaub, weil sie die Wartezeit noch im Kalenderjahr erfüllt, § 5 Abs. 1 Buchst. a BUrlG).\n- **Juli:** Die Wartezeit ist noch nicht erfüllt, ein Anspruch besteht noch nicht. Der Arbeitgeber **kann** ihr aber freiwillig Urlaub vorab gewähren.",
"schema": [
[
1,
"24 Werktage § 3 BUrlG"
],
[
1,
"Umrechnung 20 Arbeitstage"
],
[
1,
"Wartezeit sechs Monate § 4 BUrlG"
],
[
2,
"Voller Anspruch 20 Tage ab 30.09."
],
[
1,
"Juli: kein Anspruch, nur freiwillig"
]
],
"pruefung": "ap",
"hinweise": [
"Den vollen Urlaub gibt es erst nach sechs Monaten – vorher anteilig.",
"§§ 3, 4, 5 BUrlG: Wartezeit prüfen, dann Werktage auf die 5-Tage-Woche umrechnen."
]
},
{
"id": "ap-wiso-06",
"bereich": "ap-wiso",
"thema": "Krankheit im Urlaub",
"quelle": "angelehnt an: Musterprüfung Wirtschafts- und Sozialkunde (StBK Niedersachsen)",
"punkte": 6,
"sachverhalt": "Kim Arnold erkrankt während ihres zweiwöchigen Urlaubs im Oktober für vier Tage. Sie geht am zweiten Krankheitstag zum Arzt und meldet sich sofort bei der Kanzlei.",
"aufgabe": "Erläutern Sie, was mit den Urlaubstagen geschieht und welche Pflichten Kim hat.",
"loesung": "- Erkrankt ein Arbeitnehmer während des Urlaubs, werden die durch **ärztliches Zeugnis** nachgewiesenen Tage der Arbeitsunfähigkeit **nicht auf den Urlaub angerechnet** (§ 9 BUrlG). Kim erhält die vier Tage zurück; eine eigenmächtige Verlängerung des Urlaubs ist aber nicht erlaubt.\n- **Anzeigepflicht:** Sie muss die Arbeitsunfähigkeit und die voraussichtliche Dauer **unverzüglich** mitteilen (§ 5 Abs. 1 Satz 1 EntgFG) – erfüllt.\n- **Nachweis:** Dauert die Arbeitsunfähigkeit länger als drei Kalendertage, muss sie am folgenden Arbeitstag ärztlich festgestellt sein (§ 5 Abs. 1 Satz 2 EntgFG). Die Krankenkasse stellt dem Arbeitgeber die **elektronische AU** zum Abruf bereit (§ 5 Abs. 1a EntgFG).\n- Für die Krankheitstage erhält sie **Entgeltfortzahlung** bis zu sechs Wochen (§ 3 EntgFG).",
"schema": [
[
2,
"Keine Anrechnung mit Attest § 9 BUrlG"
],
[
1,
"Unverzügliche Anzeige"
],
[
1,
"Nachweis ab dem 4. Tag / eAU"
],
[
1,
"Keine eigenmächtige Verlängerung"
],
[
1,
"Entgeltfortzahlung § 3 EntgFG"
]
],
"pruefung": "ap",
"hinweise": [
"Wer im Urlaub krank wird und das nachweist, verliert diese Urlaubstage nicht.",
"§ 9 BUrlG und die Melde- und Nachweispflichten aus § 5 EntgFG."
]
},
{
"id": "ap-wiso-07",
"bereich": "ap-wiso",
"thema": "Urlaub im Minijob",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 4,
"sachverhalt": "Die Aushilfe Ella arbeitet auf Minijob-Basis an zwei festen Tagen pro Woche in der Kanzlei. Ihr Chef meint, Minijobber hätten keinen Anspruch auf Urlaub.",
"aufgabe": "Nehmen Sie Stellung und berechnen Sie den gesetzlichen Urlaubsanspruch.",
"loesung": "Der Chef irrt: Minijobber sind **Arbeitnehmer** und haben denselben Urlaubsanspruch wie Vollzeitkräfte (§ 1 BUrlG; Gleichbehandlung von Teilzeitkräften, § 4 TzBfG).\n- Berechnung nach Arbeitstagen: 24 Werktage : 6 × 2 Arbeitstage = **8 Urlaubstage** im Jahr\n- Während des Urlaubs wird der Lohn weitergezahlt (§ 11 BUrlG).",
"schema": [
[
1,
"Chef irrt – auch Minijobber haben Anspruch"
],
[
1,
"Rechtsgrundlage BUrlG / TzBfG"
],
[
1,
"8 Urlaubstage"
],
[
1,
"Urlaubsentgelt wird gezahlt"
]
],
"pruefung": "ap",
"hinweise": [
"Auch Minijobber haben Anspruch auf Urlaub – anteilig nach ihren Arbeitstagen.",
"§ 3 BUrlG: 24 Werktage bei sechs Tagen, auf die tatsächlichen Arbeitstage pro Woche umrechnen."
]
},
{
"id": "ap-wiso-08",
"bereich": "ap-wiso",
"thema": "Darlehensarten",
"quelle": "angelehnt an: Abschlussprüfung Sommer 2026, Wirtschafts- und Sozialkunde (StBK Niedersachsen)",
"punkte": 8,
"sachverhalt": "Ein Mandant benötigt für eine Maschine ein Darlehen von 60.000 EUR für 5 Jahre, Zinssatz 5 % pro Jahr. Die Bank bietet ein Fälligkeitsdarlehen, ein Abzahlungsdarlehen (Ratentilgung) und ein Annuitätendarlehen an.",
"aufgabe": "Erläutern Sie die drei Darlehensarten und berechnen Sie für das Fälligkeits- und das Abzahlungsdarlehen die Belastung im ersten Jahr.",
"loesung": "- **Fälligkeitsdarlehen:** Während der Laufzeit nur Zinsen, die Tilgung erfolgt in einer Summe am Ende.\n  - 1. Jahr: Zinsen 60.000 × 5 % = **3.000 EUR**, Tilgung 0 EUR → Belastung **3.000 EUR**; im 5. Jahr 63.000 EUR\n- **Abzahlungsdarlehen:** gleich hohe Tilgung, sinkende Zinsen, dadurch sinkende Belastung.\n  - Tilgung 60.000 : 5 = 12.000 EUR\n  - 1. Jahr: 12.000 + 3.000 Zinsen = **15.000 EUR**\n- **Annuitätendarlehen:** gleichbleibende Rate (Annuität) aus Zins und Tilgung; der Zinsanteil sinkt, der Tilgungsanteil steigt. Gut planbar.\n- Gesamtzinsen sind beim Fälligkeitsdarlehen am höchsten, weil die volle Schuld bis zum Ende verzinst wird.",
"schema": [
[
1,
"Fälligkeitsdarlehen erklärt"
],
[
1,
"Zinsen 3.000 EUR"
],
[
1,
"Abzahlungsdarlehen erklärt"
],
[
1,
"Tilgung 12.000 EUR"
],
[
1,
"Belastung 15.000 EUR"
],
[
2,
"Annuitätendarlehen erklärt"
],
[
1,
"Vergleich der Gesamtzinsen"
]
],
"pruefung": "ap",
"hinweise": [
"Die drei Darlehensarten unterscheiden sich darin, wie getilgt wird.",
"Fälligkeitsdarlehen: nur Zinsen bis zum Ende. Abzahlungsdarlehen: gleiche Tilgung plus Zinsen. Annuität: gleiche Rate."
]
},
{
"id": "ap-ber-01",
"bereich": "ap-ber",
"thema": "Nebengewerbe und Kleinunternehmer",
"quelle": "eigene Aufgabe nach der Prüfungsform Gesprächssimulation (§ 16 StFachAngAusbV)",
"punkte": 100,
"gespraech": true,
"sachverhalt": "Ihre Mandantin Laura Wendt (28) ist angestellte Erzieherin. Seit März 2026 verkauft sie nebenbei selbst genähte Kinderkleidung über einen Onlineshop. Sie erwartet 2026 etwa 12.000 EUR Umsatz und 4.000 EUR Kosten (Stoffe, Nähmaschine 900 EUR netto, Versand). Sie hat davon noch niemandem erzählt und kommt mit folgenden Fragen in die Kanzlei:\n- Muss ich das irgendwo anmelden?\n- Muss ich Umsatzsteuer berechnen?\n- Was passiert mit der Einkommensteuer, ich bin doch schon angestellt?\n- Was muss ich aufbewahren?",
"aufgabe": "Bereiten Sie sich 15 Minuten vor und führen Sie das Beratungsgespräch (höchstens 30 Minuten). Sprechen Sie Ihre Antworten laut oder notieren Sie Stichpunkte.",
"loesung": "**Erwartungshorizont (Fachinhalt):**\n- **Anmeldungen:** Gewerbeanmeldung bei der Gemeinde (§ 14 GewO), das Finanzamt erhält eine Mitteilung; zusätzlich Fragebogen zur steuerlichen Erfassung über ELSTER binnen eines Monats (§ 138 AO). Arbeitgeber informieren, wenn der Arbeitsvertrag eine Nebentätigkeit anzeigepflichtig macht.\n- **Umsatzsteuer:** Kleinunternehmerin (§ 19 UStG): Vorjahr 0 EUR, laufendes Jahr voraussichtlich unter 25.000 EUR → Umsätze steuerfrei, keine USt in Rechnungen, Hinweis auf § 19 UStG, kein Vorsteuerabzug. Option zur Regelbesteuerung bindet fünf Jahre – lohnt sich bei Endkunden meist nicht.\n- **Einkommensteuer:** Einkünfte aus Gewerbebetrieb (§ 15 EStG), Gewinn per Einnahmenüberschussrechnung (§ 4 Abs. 3 EStG, Anlage EÜR): ca. 12.000 − 4.000 = 8.000 EUR (Nähmaschine über 800 EUR → Abschreibung, nicht sofort). Pflicht zur Abgabe einer Erklärung, weil die Nebeneinkünfte 410 EUR übersteigen (§ 46 Abs. 2 Nr. 1 EStG). Der Gewinn wird mit dem Gehalt zusammengerechnet; mit Nachzahlung und Vorauszahlungen rechnen – Rücklage bilden.\n- **Gewerbesteuer:** Freibetrag 24.500 EUR (§ 11 Abs. 1 GewStG) → keine Gewerbesteuer.\n- **Aufbewahrung:** Belege, Rechnungen und Aufzeichnungen 8 Jahre (Buchungsbelege) bzw. 10 Jahre (Bücher, Abschlüsse) (§ 147 AO); Einnahmen und Ausgaben laufend aufzeichnen.\n**Erwartungshorizont (Gesprächsführung):** freundliche Begrüßung, Anliegen klären, Fachbegriffe erklären, aktiv zuhören, Nachfragen ermöglichen, am Ende zusammenfassen und nächste Schritte vereinbaren (z. B. Kanzlei übernimmt Fragebogen, Mandantin sammelt Belege).",
"schema": [
[
10,
"Gesprächseröffnung: Begrüßung, Anliegen erfragt, Gesprächsziel genannt"
],
[
15,
"Anmeldung Gewerbe und Finanzamt richtig erklärt"
],
[
15,
"Kleinunternehmerregelung mit Grenzen und Folgen"
],
[
15,
"Einkommensteuer: Einkünfte aus Gewerbebetrieb, EÜR, Pflichtveranlagung, Vorauszahlungen"
],
[
5,
"Gewerbesteuer-Freibetrag"
],
[
10,
"Aufbewahrungsfristen und Aufzeichnungen"
],
[
15,
"Verständliche Sprache, Fachbegriffe erklärt, auf Fragen eingegangen"
],
[
15,
"Zusammenfassung und vereinbarte nächste Schritte"
]
],
"pruefung": "ap"
},
{
"id": "ap-ber-02",
"bereich": "ap-ber",
"thema": "Haushaltshilfe auf Minijob-Basis",
"quelle": "eigene Aufgabe nach der Prüfungsform Gesprächssimulation (§ 16 StFachAngAusbV)",
"punkte": 100,
"gespraech": true,
"sachverhalt": "Das Ehepaar Böhm (beide berufstätig, zwei Kinder) möchte ab Januar 2026 eine Haushaltshilfe für Putzen und Bügeln beschäftigen, 8 Stunden pro Woche zu 15 EUR. Bisher bezahlen sie eine Nachbarin bar „ohne Papiere“. Sie fragen:\n- Dürfen wir das so weitermachen?\n- Was kostet uns eine legale Anstellung?\n- Können wir das von der Steuer absetzen?\n- Was ist, wenn die Hilfe krank wird oder Urlaub braucht?",
"aufgabe": "Bereiten Sie sich 15 Minuten vor und führen Sie das Beratungsgespräch (höchstens 30 Minuten). Sprechen Sie Ihre Antworten laut oder notieren Sie Stichpunkte.",
"loesung": "**Erwartungshorizont (Fachinhalt):**\n- **Bisherige Praxis:** Schwarzarbeit ist eine Ordnungswidrigkeit (Schwarzarbeitsbekämpfungsgesetz); Beiträge und Steuern können nachgefordert werden, kein Unfallversicherungsschutz für die Hilfe. Empfehlung: sofort anmelden.\n- **Minijob prüfen:** 8 Std. × 15 EUR × 4,33 Wochen ≈ **520 EUR** im Monat ≤ Geringfügigkeitsgrenze 2026 von **603 EUR** → Minijob im Privathaushalt.\n- **Haushaltsscheckverfahren** über die Minijob-Zentrale: Anmeldung mit Haushaltsscheck, Abgaben werden halbjährlich vom Konto eingezogen.\n- **Kosten:** Arbeitgeber-Abgaben im Privathaushalt ca. 15 % (KV 5 %, RV 5 %, Pauschsteuer 2 %, Unfallversicherung 1,6 %, Umlagen) – deutlich günstiger als im gewerblichen Bereich. Die Hilfe zahlt 13,6 % RV, wenn sie sich nicht befreien lässt.\n- **Steuer:** 20 % der Aufwendungen, höchstens **510 EUR** im Jahr direkt von der Steuer (§ 35a Abs. 1 EStG). Bei ca. 6.240 EUR Lohn + Abgaben ist der Höchstbetrag erreicht. Barzahlung des Lohns schadet hier nicht: Die Pflicht zur Zahlung aufs Konto gilt nur für Dienstleistungen und Handwerker (§ 35a Abs. 5 Satz 3 EStG).\n- **Arbeitsrecht:** Die Hilfe ist Arbeitnehmerin: Anspruch auf Mindestlohn (2026: 13,90 EUR), Urlaub (bei zwei Arbeitstagen pro Woche 8 Tage), Entgeltfortzahlung bei Krankheit bis zu sechs Wochen; die Umlage U1 erstattet einen Teil.\n**Erwartungshorizont (Gesprächsführung):** Vertrauen schaffen, ohne zu belehren auf die Risiken hinweisen, Zahlen verständlich darstellen, nächste Schritte vereinbaren (Haushaltsscheck ausfüllen, Arbeitsvertrag aufsetzen).",
"schema": [
[
10,
"Gesprächseröffnung und Klärung des Anliegens"
],
[
10,
"Risiken der Schwarzarbeit sachlich erklärt"
],
[
15,
"Minijob-Grenze 2026 geprüft und Haushaltsscheckverfahren erklärt"
],
[
10,
"Kosten für Arbeitgeber und Hilfe"
],
[
15,
"Steuerermäßigung 20 %, höchstens 510 EUR"
],
[
10,
"Arbeitsrechte: Urlaub, Krankheit, Mindestlohn"
],
[
15,
"Verständlichkeit und Mandantenorientierung"
],
[
15,
"Zusammenfassung und nächste Schritte"
]
],
"pruefung": "ap"
},
{
"id": "ap-stb-13",
"bereich": "ap-stb",
"thema": "Verlustrücktrag und Verlustvortrag",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Der ledige Einzelunternehmer Sven Ahrens erzielt 2025 einen Verlust aus Gewerbebetrieb von 30.000 EUR; andere Einkünfte hat er 2025 nicht. Sein Gesamtbetrag der Einkünfte betrug 2024 20.000 EUR und 2023 40.000 EUR.",
"aufgabe": "Erläutern Sie, wie der Verlust steuerlich berücksichtigt wird, und ermitteln Sie die Beträge des Verlustrücktrags. Gehen Sie auch auf das Wahlrecht des Steuerpflichtigen ein.",
"loesung": "Ein Verlust, der im Entstehungsjahr nicht ausgeglichen werden kann, ist **zurückzutragen** – zuerst in den **unmittelbar vorangegangenen** Veranlagungszeitraum, dann in den **zweiten** vorangegangenen (§ 10d Abs. 1 Satz 1 EStG, zweijähriger Rücktrag seit 2024).\n- Rücktrag nach **2024**: 20.000 EUR (bis der Gesamtbetrag der Einkünfte 0 ist)\n- verbleiben 10.000 EUR → Rücktrag nach **2023**: 10.000 EUR\nDie bereits ergangenen Bescheide 2024 und 2023 werden geändert (§ 10d Abs. 1 Satz 3 EStG).\n**Wahlrecht:** Auf Antrag kann ganz oder teilweise auf den Rücktrag **verzichtet** werden (§ 10d Abs. 1 Satz 5 EStG). Dann wird der Verlust **vorgetragen** und mit künftigen Einkünften verrechnet (§ 10d Abs. 2 EStG). Das lohnt sich, wenn sonst Einkommen im Bereich des Grundfreibetrags „verbraucht“ würde oder künftig ein höherer Steuersatz zu erwarten ist.\nDer verbleibende Verlustvortrag wird gesondert festgestellt (§ 10d Abs. 4 EStG).",
"schema": [
[
2,
"Rücktrag zwei Jahre, Reihenfolge zuerst Vorjahr"
],
[
2,
"2024: 20.000 EUR"
],
[
2,
"2023: 10.000 EUR"
],
[
1,
"Änderung der Bescheide"
],
[
2,
"Wahlrecht Verzicht, dann Vortrag"
],
[
1,
"Gesonderte Feststellung"
]
],
"pruefung": "ap",
"hinweise": [
"Ein Verlust kann mit Gewinnen aus anderen Jahren verrechnet werden – erst rückwärts, dann vorwärts.",
"§ 10d Abs. 1 EStG: zwei Jahre Rücktrag, Reihenfolge, Wahlrecht zum Verzicht. Rest geht in den Vortrag (Abs. 2)."
]
},
{
"id": "ap-stb-14",
"bereich": "ap-stb",
"thema": "Außergewöhnliche Belastungen und zumutbare Belastung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Die ledige, kinderlose Mandantin Gisela Moor hatte 2025 Krankheitskosten (Zahnersatz, ärztlich verordnet) von 3.000 EUR, die keine Versicherung erstattet hat. Ihr Gesamtbetrag der Einkünfte beträgt 40.000 EUR.",
"aufgabe": "Ermitteln Sie den abziehbaren Betrag der außergewöhnlichen Belastungen. Zeigen Sie die Berechnung der zumutbaren Belastung.",
"loesung": "Krankheitskosten sind **außergewöhnliche Belastungen allgemeiner Art** (§ 33 EStG). Abziehbar ist nur der Teil, der die **zumutbare Belastung** übersteigt (§ 33 Abs. 3 EStG).\nZumutbare Belastung für Ledige ohne Kinder – **stufenweise** berechnet (BFH-Rechtsprechung seit 2017):\n- bis 15.340 EUR: 5 % → 15.340 × 5 % = 767,00 EUR\n- 15.340 bis 51.130 EUR: 6 % → (40.000 − 15.340) × 6 % = 24.660 × 6 % = 1.479,60 EUR\n- zumutbare Belastung: **2.246,60 EUR**\nAbziehbar: 3.000,00 − 2.246,60 = **753,40 EUR**.\nNachweis der Zwangsläufigkeit: ärztliche Verordnung (§ 64 EStDV).",
"schema": [
[
2,
"§ 33 EStG, nur über der zumutbaren Belastung"
],
[
1,
"Stufenweise Berechnung"
],
[
2,
"767,00 EUR und 1.479,60 EUR"
],
[
2,
"Zumutbare Belastung 2.246,60 EUR"
],
[
2,
"Abziehbar 753,40 EUR"
],
[
1,
"Nachweis Verordnung"
]
],
"pruefung": "ap",
"hinweise": [
"Krankheitskosten zählen nur, soweit sie mehr sind als das, was man selbst tragen soll.",
"§ 33 Abs. 3 EStG: zumutbare Belastung stufenweise berechnen – erste Stufe mit 5 %, nur der darüber liegende Teil mit 6 %."
]
},
{
"id": "ap-stb-15",
"bereich": "ap-stb",
"thema": "Einkünfte aus Vermietung mit Gebäude-AfA",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 12,
"sachverhalt": "Mandant Udo Pries kauft eine Eigentumswohnung (Baujahr 1995) und vermietet sie ab 01.07.2025 für 1.000 EUR Kaltmiete im Monat. Übergang von Nutzen und Lasten: 01.07.2025. Kaufpreis 300.000 EUR, davon entfallen 60.000 EUR auf den Grund und Boden. Erwerbsnebenkosten (Notar, Grunderwerbsteuer, Grundbuch) 6 % des Kaufpreises. Schuldzinsen 2025: 3.000 EUR.",
"aufgabe": "Ermitteln Sie die Einkünfte aus Vermietung und Verpachtung 2025.",
"loesung": "**Anschaffungskosten des Gebäudes:** Der Grund und Boden ist nicht abnutzbar; die Nebenkosten werden anteilig zugeordnet.\n- Gebäudeanteil am Kaufpreis: 300.000 − 60.000 = 240.000 EUR\n- anteilige Nebenkosten: 240.000 × 6 % = 14.400 EUR\n- AK Gebäude: **254.400 EUR**\n**AfA:** Fertigstellung nach 1924 und vor 2023 → **2 % linear** (§ 7 Abs. 4 Satz 1 Nr. 2 Buchst. a EStG), zeitanteilig ab Juli (§ 7 Abs. 1 Satz 4 EStG):\n- 254.400 × 2 % × 6/12 = **2.544 EUR**\n**Einkünfte (§ 21 Abs. 1 Nr. 1 EStG):**\n- Mieteinnahmen 6 × 1.000 = 6.000 EUR\n- − Schuldzinsen 3.000 EUR (Werbungskosten, § 9 Abs. 1 Satz 3 Nr. 1 EStG)\n- − AfA 2.544 EUR (§ 9 Abs. 1 Satz 3 Nr. 7 EStG)\n- = **456 EUR**",
"schema": [
[
1,
"Grund und Boden nicht abnutzbar"
],
[
2,
"Nebenkosten anteilig, AK Gebäude 254.400 EUR"
],
[
2,
"AfA-Satz 2 %"
],
[
2,
"Zeitanteilig: 2.544 EUR"
],
[
1,
"Mieteinnahmen 6.000 EUR"
],
[
1,
"Schuldzinsen als Werbungskosten"
],
[
3,
"Einkünfte 456 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Bei einer vermieteten Wohnung wird nur das Gebäude abgeschrieben, nicht das Grundstück.",
"AK Gebäude = Gebäudeanteil + anteilige Nebenkosten. AfA-Satz nach Baujahr (§ 7 Abs. 4 EStG), zeitanteilig. Einnahmen minus Werbungskosten."
]
},
{
"id": "ap-stb-16",
"bereich": "ap-stb",
"thema": "Privates Veräußerungsgeschäft mit einer Immobilie",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Mandantin Rita Hoss hat im März 2019 eine Eigentumswohnung für 200.000 EUR (Gebäudeanteil und Grund und Boden zusammen) gekauft und seitdem vermietet. Bis zum Verkauf hat sie insgesamt 20.000 EUR AfA als Werbungskosten abgezogen. Im September 2025 verkauft sie die Wohnung für 260.000 EUR; die Maklerkosten trägt sie mit 5.000 EUR.",
"aufgabe": "Prüfen Sie, ob ein steuerpflichtiges privates Veräußerungsgeschäft vorliegt, und ermitteln Sie gegebenenfalls den Gewinn.",
"loesung": "Ein privates Veräußerungsgeschäft liegt vor, wenn zwischen Anschaffung und Veräußerung eines Grundstücks **nicht mehr als zehn Jahre** liegen (§ 23 Abs. 1 Satz 1 Nr. 1 EStG). März 2019 bis September 2025 – **innerhalb der Frist**.\nDie Ausnahme für **eigene Wohnzwecke** greift nicht, weil die Wohnung vermietet war.\n**Gewinn (§ 23 Abs. 3 EStG):**\n- Veräußerungspreis 260.000 EUR\n- − Anschaffungskosten 200.000 EUR, **gemindert um die abgezogene AfA** 20.000 EUR = 180.000 EUR (§ 23 Abs. 3 Satz 4 EStG)\n- − Werbungskosten (Makler) 5.000 EUR\n- = **75.000 EUR** sonstige Einkünfte (§ 22 Nr. 2 EStG)\nDie Freigrenze von 1.000 EUR (§ 23 Abs. 3 Satz 5 EStG) ist überschritten, der Gewinn ist voll steuerpflichtig.",
"schema": [
[
2,
"Zehnjahresfrist erfüllt"
],
[
1,
"Keine Eigennutzung"
],
[
2,
"AK um AfA gemindert: 180.000 EUR"
],
[
1,
"Maklerkosten abziehbar"
],
[
2,
"Gewinn 75.000 EUR"
],
[
1,
"Freigrenze 1.000 EUR überschritten"
],
[
1,
"Sonstige Einkünfte § 22 Nr. 2 EStG"
]
],
"pruefung": "ap",
"hinweise": [
"Wer eine Immobilie innerhalb von zehn Jahren wieder verkauft, muss den Gewinn versteuern – außer bei Eigennutzung.",
"§ 23 EStG: Frist prüfen, AK um die abgezogene AfA mindern, Verkaufskosten abziehen, Freigrenze beachten."
]
},
{
"id": "ap-stb-17",
"bereich": "ap-stb",
"thema": "Besteuerung der Altersrente",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Der Mandant Werner Glaß bezieht seit 01.07.2025 eine Altersrente aus der gesetzlichen Rentenversicherung von 1.500 EUR monatlich (keine Rentenerhöhung bis Ende 2026). Weitere Einkünfte hat er nicht.",
"aufgabe": "Ermitteln Sie den steuerpflichtigen Teil der Rente für 2025 und den steuerfreien Rentenfreibetrag, der ab 2026 gilt. Ermitteln Sie die Einkünfte 2026.",
"loesung": "Renten aus der gesetzlichen Rentenversicherung werden mit dem **Besteuerungsanteil** des Jahres des Rentenbeginns besteuert (§ 22 Nr. 1 Satz 3 Buchst. a Doppelbuchst. aa EStG). Für einen Rentenbeginn **2025** beträgt er **83,5 %** (seit 2023 steigt der Anteil jährlich um 0,5 Prozentpunkte).\n**2025:** Jahresrente 6 × 1.500 = 9.000 EUR, steuerpflichtig 9.000 × 83,5 % = **7.515 EUR**.\n**Rentenfreibetrag:** Der steuerfreie Teil wird auf Basis des **ersten vollen Rentenjahres (2026)** festgeschrieben und gilt dann für die gesamte Laufzeit:\n- 18.000 × 16,5 % = **2.970 EUR**\n**2026:** 18.000 − 2.970 = 15.030 EUR, abzüglich Werbungskosten-Pauschbetrag 102 EUR (§ 9a Satz 1 Nr. 3 EStG) = **14.928 EUR**.\nSpätere Rentenerhöhungen sind voll steuerpflichtig.",
"schema": [
[
2,
"Besteuerungsanteil 83,5 % für Beginn 2025"
],
[
2,
"2025: 7.515 EUR"
],
[
2,
"Freibetrag festgeschrieben nach erstem vollen Jahr: 2.970 EUR"
],
[
1,
"Pauschbetrag 102 EUR"
],
[
2,
"Einkünfte 2026: 14.928 EUR"
],
[
1,
"Erhöhungen voll steuerpflichtig"
]
],
"pruefung": "ap",
"hinweise": [
"Der steuerfreie Teil der Rente wird einmal als fester Euro-Betrag festgelegt.",
"Besteuerungsanteil nach dem Jahr des Rentenbeginns (§ 22 Nr. 1 Satz 3 EStG). Freibetrag nach dem ersten vollen Rentenjahr. Pauschbetrag 102 EUR."
]
},
{
"id": "ap-stb-18",
"bereich": "ap-stb",
"thema": "Gewerbesteuer und Steuerermäßigung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Der Einzelunternehmer Bernd Reich hat 2025 einen Gewinn aus Gewerbebetrieb von 80.000 EUR. Darin sind Schuldzinsen für ein betriebliches Darlehen von 30.000 EUR als Betriebsausgabe enthalten. Weitere Hinzurechnungen oder Kürzungen gibt es nicht. Hebesatz der Gemeinde: 450 %.",
"aufgabe": "Ermitteln Sie die Gewerbesteuer 2025 und die Steuerermäßigung nach § 35 EStG.",
"loesung": "**Hinzurechnung (§ 8 Nr. 1 GewStG):** Entgelte für Schulden werden zu 25 % hinzugerechnet, soweit die Summe aller Finanzierungsanteile den Freibetrag von **200.000 EUR** übersteigt. 30.000 EUR liegen darunter – **keine Hinzurechnung**.\n**Gewerbeertrag:** 80.000 EUR, abgerundet auf volle 100 EUR (§ 11 Abs. 1 Satz 3 GewStG).\n- − Freibetrag Einzelunternehmen 24.500 EUR (§ 11 Abs. 1 Satz 3 Nr. 1 GewStG) = 55.500 EUR\n- × Steuermesszahl 3,5 % = **Messbetrag 1.942,50 EUR**\n- × Hebesatz 450 % = **Gewerbesteuer 8.741,25 EUR**\n**§ 35 EStG:** Ermäßigung um das **Vierfache des Messbetrags**, höchstens die tatsächlich zu zahlende Gewerbesteuer:\n- 4 × 1.942,50 = 7.770,00 EUR < 8.741,25 EUR → Ermäßigung **7.770,00 EUR** (höchstens bis zur tariflichen ESt auf die gewerblichen Einkünfte).\nDie Gewerbesteuer selbst ist **keine Betriebsausgabe** (§ 4 Abs. 5b EStG); der Gewinn von 80.000 EUR wird dadurch nicht gemindert.",
"schema": [
[
2,
"Keine Hinzurechnung (Freibetrag 200.000 EUR)"
],
[
1,
"Freibetrag 24.500 EUR"
],
[
2,
"Messbetrag 1.942,50 EUR"
],
[
2,
"Gewerbesteuer 8.741,25 EUR"
],
[
2,
"Ermäßigung 7.770 EUR, Höchstbetrag geprüft"
],
[
1,
"Gewerbesteuer keine Betriebsausgabe erwähnt"
]
],
"pruefung": "ap",
"hinweise": [
"Die Gewerbesteuer wird in Stufen gerechnet: Ertrag, Freibetrag, Messbetrag, Hebesatz.",
"Hinzurechnung § 8 Nr. 1 GewStG (Freibetrag 200.000 EUR) prüfen, dann § 11 GewStG. § 35 EStG: Vierfaches des Messbetrags, höchstens die gezahlte Steuer."
]
},
{
"id": "ap-stb-19",
"bereich": "ap-stb",
"thema": "Steuerschuldnerschaft bei Bauleistungen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Der Bauunternehmer Kurt Sander (erbringt selbst nachhaltig Bauleistungen) beauftragt den Fliesenleger Emre Kaya mit Arbeiten auf einer Kundenbaustelle in Hildesheim. Kaya berechnet 20.000 EUR netto.",
"aufgabe": "Erläutern Sie, wer die Umsatzsteuer schuldet, wie die Rechnung aussehen muss und welche Folgen sich für Sander ergeben.",
"loesung": "Fliesenarbeiten sind **Bauleistungen** (§ 13b Abs. 2 Nr. 4 UStG). Erbringt der Leistungsempfänger **selbst nachhaltig Bauleistungen**, schuldet **er** die Steuer (§ 13b Abs. 5 Satz 2 UStG) – **Reverse Charge**.\n- **Rechnung Kaya:** nur Nettobetrag **ohne Umsatzsteuer** und mit dem Hinweis **„Steuerschuldnerschaft des Leistungsempfängers“** (§ 14a Abs. 5 UStG).\n- **Sander** schuldet 20.000 × 19 % = **3.800 EUR** Umsatzsteuer und meldet sie in seiner Voranmeldung an.\n- Gleichzeitig darf er sie als **Vorsteuer** abziehen (§ 15 Abs. 1 Satz 1 Nr. 4 UStG) – im Ergebnis keine Belastung.\n- Weist Kaya fälschlich Steuer aus, schuldet er diese zusätzlich (§ 14c UStG).",
"schema": [
[
1,
"Bauleistung"
],
[
2,
"Leistungsempfänger schuldet (§ 13b Abs. 5 UStG)"
],
[
2,
"Rechnung ohne USt mit Hinweis (§ 14a Abs. 5)"
],
[
1,
"USt 3.800 EUR"
],
[
1,
"Vorsteuerabzug § 15 Abs. 1 Nr. 4"
],
[
1,
"Folge bei falschem Ausweis § 14c"
]
],
"pruefung": "ap",
"hinweise": [
"Bei Bauleistungen unter Bauunternehmern zahlt der Auftraggeber die Umsatzsteuer.",
"§ 13b Abs. 2 Nr. 4 und Abs. 5 Satz 2 UStG, Rechnungshinweis § 14a Abs. 5 UStG, Vorsteuer § 15 Abs. 1 Nr. 4 UStG."
]
},
{
"id": "ap-stb-20",
"bereich": "ap-stb",
"thema": "Innergemeinschaftliche Lieferung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Möbeltischlerei Hagen GmbH (Celle) liefert Büromöbel für 15.000 EUR an ein Unternehmen in Graz (Österreich). Der Kunde hat seine österreichische USt-IdNr. angegeben; die Möbel werden mit einer Spedition nach Graz gebracht.",
"aufgabe": "Beurteilen Sie den Umsatz und nennen Sie die Pflichten der Hagen GmbH.",
"loesung": "Ort der Lieferung ist Celle, wo die Beförderung beginnt (§ 3 Abs. 6 UStG); der Umsatz ist **steuerbar**.\nEr ist als **innergemeinschaftliche Lieferung steuerfrei** (§ 4 Nr. 1 Buchst. b, § 6a UStG), weil\n- der Gegenstand vom Inland in ein anderes EU-Land gelangt,\n- der Abnehmer ein Unternehmer ist, der für sein Unternehmen erwirbt und den Erwerb in Österreich versteuert,\n- der Abnehmer eine **gültige ausländische USt-IdNr.** verwendet hat (§ 6a Abs. 1 Nr. 4 UStG).\n**Pflichten:**\n- Rechnung mit beiden USt-IdNrn und dem Hinweis auf die Steuerbefreiung (§ 14a Abs. 3 UStG)\n- **Belegnachweis**, z. B. Gelangensbestätigung (§ 17b UStDV)\n- Meldung in der **Zusammenfassenden Meldung** (§ 18a UStG), ohne sie entfällt die Steuerfreiheit (§ 4 Nr. 1 Buchst. b UStG)\n- Angabe in der Umsatzsteuer-Voranmeldung",
"schema": [
[
1,
"Steuerbar, Ort Celle"
],
[
2,
"Steuerfrei als ig. Lieferung mit Voraussetzungen"
],
[
1,
"USt-IdNr. des Abnehmers"
],
[
1,
"Rechnungshinweis"
],
[
1,
"Gelangensbestätigung"
],
[
2,
"Zusammenfassende Meldung als Voraussetzung"
]
],
"pruefung": "ap",
"hinweise": [
"Lieferungen an Unternehmer in anderen EU-Ländern sind steuerfrei – wenn alles nachgewiesen ist.",
"§ 4 Nr. 1 Buchst. b, § 6a UStG: USt-IdNr., Gelangensbestätigung, Rechnungshinweis und Zusammenfassende Meldung (§ 18a UStG)."
]
},
{
"id": "ap-stb-21",
"bereich": "ap-stb",
"thema": "Änderung wegen neuer Tatsachen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Der Einkommensteuerbescheid 2024 von Mandantin Petra Jung ist seit März 2026 bestandskräftig (kein Vorbehalt der Nachprüfung). Im Juni 2026 findet sie Belege über Fortbildungskosten von 900 EUR, die sie bei der Erklärung vergessen hatte. Fall b: Das Finanzamt erfährt im Juni 2026, dass Frau Jung 2024 Mieteinnahmen von 2.000 EUR nicht erklärt hat.",
"aufgabe": "Erläutern Sie, ob die Bescheide in beiden Fällen geändert werden können.",
"loesung": "Bestandskräftige Bescheide können wegen **neuer Tatsachen** geändert werden (§ 173 AO). Neu ist eine Tatsache, die dem Finanzamt bei Erlass des Bescheids nicht bekannt war.\n**a) Zugunsten (§ 173 Abs. 1 Nr. 2 AO):** Die Fortbildungskosten sind eine neue Tatsache, die zu einer niedrigeren Steuer führt. Änderung nur, wenn die Mandantin **kein grobes Verschulden** am nachträglichen Bekanntwerden trifft. Wer Belege schlicht vergisst und in der Erklärung nicht angibt, handelt in der Regel **grob fahrlässig** – eine Änderung ist dann **nicht möglich**.\n**b) Zuungunsten (§ 173 Abs. 1 Nr. 1 AO):** Die Mieteinnahmen führen zu einer höheren Steuer. Die Änderung ist **unabhängig vom Verschulden** zulässig, solange die Festsetzungsfrist läuft.\n(Steht eine Tatsache in Zusammenhang mit einer steuererhöhenden Tatsache, ist das Verschulden unbeachtlich, § 173 Abs. 1 Nr. 2 Satz 2 AO.)",
"schema": [
[
1,
"Neue Tatsache, § 173 AO"
],
[
2,
"a) Änderung zugunsten nur ohne grobes Verschulden"
],
[
1,
"a) Vergessen = grob fahrlässig, keine Änderung"
],
[
2,
"b) Änderung zuungunsten ohne Verschuldensprüfung"
],
[
1,
"Festsetzungsfrist"
],
[
1,
"Ausnahme Zusammenhang § 173 Abs. 1 Nr. 2 Satz 2"
]
],
"pruefung": "ap",
"hinweise": [
"Ein bestandskräftiger Bescheid kann bei neuen Tatsachen geändert werden – zugunsten aber nur, wenn man nicht grob nachlässig war.",
"§ 173 Abs. 1 Nr. 1 und Nr. 2 AO vergleichen: Wann spielt das Verschulden eine Rolle?"
]
},
{
"id": "ap-stb-22",
"bereich": "ap-stb",
"thema": "Entlastungsbetrag für Alleinerziehende",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Mandantin Anna Roth ist geschieden und lebt 2025 mit ihren beiden Kindern (8 und 11 Jahre) allein in einer Wohnung. Sie erhält für beide Kinder Kindergeld. Zum 01.09.2025 zieht ihr neuer Lebensgefährte bei ihr ein.",
"aufgabe": "Prüfen Sie, ob und in welcher Höhe ihr 2025 der Entlastungsbetrag für Alleinerziehende zusteht.",
"loesung": "Der Entlastungsbetrag (§ 24b EStG) steht Alleinstehenden zu, zu deren Haushalt mindestens ein Kind gehört, für das sie Kindergeld oder Kinderfreibeträge erhalten.\n- Höhe: **4.260 EUR** für das erste Kind, zuzüglich **240 EUR** für jedes weitere Kind (§ 24b Abs. 2 EStG) → 4.500 EUR jährlich.\n- **Alleinstehend** ist nur, wer **keine Haushaltsgemeinschaft mit einer anderen volljährigen Person** bildet (§ 24b Abs. 3 EStG). Mit dem Einzug des Lebensgefährten zum 01.09. entfällt die Voraussetzung.\n- Der Betrag mindert sich für jeden vollen Kalendermonat, in dem die Voraussetzungen nicht vorliegen, um ein Zwölftel (§ 24b Abs. 4 EStG): Januar bis August = 8 Monate.\n- Entlastungsbetrag 2025: 4.500 × 8/12 = **3.000 EUR**.",
"schema": [
[
1,
"Voraussetzungen § 24b EStG"
],
[
1,
"4.260 + 240 = 4.500 EUR"
],
[
2,
"Haushaltsgemeinschaft ab September schädlich"
],
[
2,
"Zwölftelung: 3.000 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Alleinerziehende bekommen einen Entlastungsbetrag – aber nur, solange kein anderer Erwachsener mit im Haushalt lebt.",
"§ 24b EStG: Grundbetrag plus Erhöhung je weiterem Kind. Für jeden vollen Monat ohne Voraussetzungen ein Zwölftel kürzen."
]
},
{
"id": "ap-stb-23",
"bereich": "ap-stb",
"thema": "Besteuerung einer GmbH",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Kaya Bau GmbH hat 2025 ein zu versteuerndes Einkommen von 100.000 EUR. Der Gesellschafter Emre Kaya (100 % Anteile, im Privatvermögen) erhält 2026 eine Ausschüttung von 50.000 EUR.",
"aufgabe": "Ermitteln Sie die Körperschaftsteuer und den Solidaritätszuschlag der GmbH und erläutern Sie, wie die Ausschüttung beim Gesellschafter besteuert wird.",
"loesung": "Die GmbH ist **körperschaftsteuerpflichtig** (§ 1 Abs. 1 Nr. 1 KStG).\n- Körperschaftsteuer: 100.000 × **15 %** (§ 23 Abs. 1 KStG) = **15.000 EUR**\n- Solidaritätszuschlag: 15.000 × 5,5 % = **825 EUR** (für Körperschaften gibt es keine Freigrenze)\n- Zusätzlich fällt Gewerbesteuer an (Gewerbebetrieb kraft Rechtsform, § 2 Abs. 2 GewStG).\n**Ausschüttung:** Die Dividende ist beim Gesellschafter **Einkunft aus Kapitalvermögen** (§ 20 Abs. 1 Nr. 1 EStG). Die GmbH behält **25 % Kapitalertragsteuer** zuzüglich Soli (und ggf. Kirchensteuer) ein; damit ist die Steuer grundsätzlich abgegolten (**Abgeltungsteuer**, § 32d Abs. 1, § 43 Abs. 5 EStG). Auf Antrag kann bei einer Beteiligung von mindestens 25 % das Teileinkünfteverfahren gewählt werden (§ 32d Abs. 2 Nr. 3 EStG).",
"schema": [
[
1,
"KSt-Pflicht"
],
[
2,
"KSt 15.000 EUR"
],
[
1,
"Soli 825 EUR"
],
[
1,
"Gewerbesteuer kraft Rechtsform"
],
[
2,
"Ausschüttung: Kapitalvermögen, Abgeltungsteuer 25 %"
],
[
1,
"Option Teileinkünfteverfahren"
]
],
"pruefung": "ap",
"hinweise": [
"Eine GmbH zahlt Körperschaftsteuer. Was sie ausschüttet, versteuert der Gesellschafter noch einmal.",
"KSt 15 % (§ 23 KStG) plus Soli. Dividende: § 20 Abs. 1 Nr. 1 EStG mit Abgeltungsteuer, Option nach § 32d Abs. 2 Nr. 3 EStG."
]
},
{
"id": "ap-stb-24",
"bereich": "ap-stb",
"thema": "Ist-Versteuerung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Physiotherapeutin Lena Busch (umsatzsteuerpflichtige Wellness-Kurse, Vorjahresumsatz 120.000 EUR) stellt im Dezember 2025 Rechnungen über 11.900 EUR brutto. Die Kunden zahlen im Januar 2026.",
"aufgabe": "Erläutern Sie, ob sie die Umsatzsteuer nach vereinnahmten Entgelten berechnen darf, und wann die Steuer für die Dezember-Rechnungen entsteht.",
"loesung": "Grundsatz ist die **Sollversteuerung** nach vereinbarten Entgelten (§ 16 Abs. 1 UStG): Die Steuer entsteht mit Ablauf des Voranmeldungszeitraums der Leistung (§ 13 Abs. 1 Nr. 1 Buchst. a UStG).\nAuf Antrag kann das Finanzamt die **Istversteuerung** nach vereinnahmten Entgelten gestatten (§ 20 UStG), u. a. wenn der Gesamtumsatz im Vorjahr **nicht mehr als 800.000 EUR** betrug (§ 20 Satz 1 Nr. 1 UStG) oder bei Freiberuflern. Mit 120.000 EUR ist das erfüllt.\nBei Istversteuerung entsteht die Steuer mit Ablauf des Voranmeldungszeitraums der **Vereinnahmung** (§ 13 Abs. 1 Nr. 1 Buchst. b UStG):\n- Zahlung im Januar 2026 → Steuer entsteht im **Januar 2026**: 11.900 : 1,19 × 0,19 = **1.900 EUR**.\nVorteil: Sie muss die Steuer nicht vorfinanzieren.",
"schema": [
[
1,
"Grundsatz Sollversteuerung"
],
[
2,
"Istversteuerung auf Antrag, Grenze 800.000 EUR"
],
[
2,
"Entstehung bei Vereinnahmung: Januar 2026, 1.900 EUR"
],
[
1,
"Liquiditätsvorteil"
]
],
"pruefung": "ap",
"hinweise": [
"Normalerweise entsteht die Umsatzsteuer schon mit der Rechnung. Kleinere Unternehmen dürfen erst bei Zahlung abrechnen.",
"§ 20 UStG (Grenze im Vorjahr) und § 13 Abs. 1 Nr. 1 Buchst. b UStG: Monat der Vereinnahmung."
]
},
{
"id": "ap-fibu-11",
"bereich": "ap-fibu",
"thema": "Verkauf eines Anlageguts mit Gewinn",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Hagen GmbH verkauft am 30.06.2026 einen Lieferwagen für 11.900 EUR brutto gegen Banküberweisung. Der Buchwert nach Abschreibung bis zum Verkaufstag beträgt 8.000 EUR.",
"aufgabe": "Ermitteln Sie den Erfolg aus dem Verkauf und bilden Sie die Buchungssätze.",
"loesung": "- Nettoerlös: 11.900 : 1,19 = **10.000 EUR**, Umsatzsteuer **1.900 EUR** (steuerbare Lieferung im Rahmen des Unternehmens)\n- Erfolg: 10.000 − 8.000 = **Gewinn 2.000 EUR**\n**Buchungen:**\n1. Bank 11.900 EUR an Erlöse aus Verkäufen von Sachanlagevermögen 10.000 EUR und Umsatzsteuer 1.900 EUR.\n2. Anlagenabgänge (Restbuchwert bei Buchgewinn) 8.000 EUR an Fuhrpark 8.000 EUR.\nVorher ist die zeitanteilige Abschreibung bis zum Verkaufsmonat zu buchen (hier im Buchwert bereits enthalten).",
"schema": [
[
1,
"Nettoerlös 10.000 EUR"
],
[
1,
"USt 1.900 EUR"
],
[
2,
"Gewinn 2.000 EUR"
],
[
2,
"Buchung Erlös"
],
[
2,
"Buchung Buchwertabgang"
]
],
"pruefung": "ap",
"hinweise": [
"Verkauft man ein Anlagegut über Buchwert, entsteht ein Gewinn – unter Buchwert ein Verlust.",
"Netto-Erlös mit USt buchen und den Buchwert ausbuchen. Erfolg = Netto-Erlös − Buchwert."
]
},
{
"id": "ap-fibu-12",
"bereich": "ap-fibu",
"thema": "Darlehen mit Disagio",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Die Hagen GmbH nimmt am 01.07.2026 ein Darlehen über 100.000 EUR auf, Laufzeit acht Jahre, Tilgung in einer Summe am Ende. Die Bank zahlt 96 % aus.",
"aufgabe": "Erläutern Sie die Behandlung des Disagios in Handels- und Steuerbilanz und bilden Sie die Buchungssätze zur Auszahlung und zum 31.12.2026.",
"loesung": "Das Darlehen ist mit dem **Erfüllungsbetrag** von 100.000 EUR zu passivieren (§ 253 Abs. 1 Satz 2 HGB). Das **Disagio** von 4.000 EUR ist vorausbezahlter Zins.\n- **Handelsbilanz:** Wahlrecht, es als aktiven Rechnungsabgrenzungsposten anzusetzen (§ 250 Abs. 3 HGB).\n- **Steuerbilanz:** **Pflicht** zur Aktivierung als RAP (§ 5 Abs. 5 Satz 1 Nr. 1 EStG), Verteilung auf die Laufzeit.\n- Auflösung linear: 4.000 : 8 = 500 EUR pro Jahr; 2026 zeitanteilig 6 Monate = **250 EUR**; RAP am 31.12.2026: **3.750 EUR**.\n**Buchungen:**\n1. 01.07.2026: Bank 96.000 EUR und aktive Rechnungsabgrenzung 4.000 EUR an Verbindlichkeiten gegenüber Kreditinstituten 100.000 EUR.\n2. 31.12.2026: Zinsaufwand 250 EUR an aktive Rechnungsabgrenzung 250 EUR.",
"schema": [
[
1,
"Passivierung mit 100.000 EUR"
],
[
2,
"HB Wahlrecht, StB Pflicht"
],
[
2,
"Auflösung 250 EUR, RAP 3.750 EUR"
],
[
3,
"Buchung Auszahlung"
],
[
2,
"Buchung Auflösung"
]
],
"pruefung": "ap",
"hinweise": [
"Ein Disagio ist vorausbezahlter Zins: Man bekommt weniger ausgezahlt, muss aber alles zurückzahlen.",
"§ 250 Abs. 3 HGB (Wahlrecht) und § 5 Abs. 5 EStG (Pflicht). Disagio linear auf die Laufzeit verteilen, im ersten Jahr zeitanteilig."
]
},
{
"id": "ap-fibu-13",
"bereich": "ap-fibu",
"thema": "Pauschalwertberichtigung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Forderungen aus Lieferungen und Leistungen der Hagen GmbH betragen am 31.12.2026 238.000 EUR brutto (19 % USt; keine einzelwertberichtigten Forderungen). Das allgemeine Ausfallrisiko wird mit 1 % angenommen. Die Pauschalwertberichtigung aus dem Vorjahr beträgt 1.500 EUR.",
"aufgabe": "Ermitteln Sie die Pauschalwertberichtigung zum 31.12.2026 und buchen Sie die Anpassung.",
"loesung": "Für das **allgemeine Ausfallrisiko** wird eine Pauschalwertberichtigung gebildet (Niederstwertprinzip, § 253 Abs. 4 HGB). Grundlage ist der **Nettobetrag**, denn die Umsatzsteuer wird erst beim tatsächlichen Ausfall berichtigt (§ 17 Abs. 2 Nr. 1 UStG).\n- Nettoforderungen: 238.000 : 1,19 = 200.000 EUR\n- PWB: 200.000 × 1 % = **2.000 EUR**\n- Vorhanden: 1.500 EUR → **Zuführung 500 EUR**\n**Buchung:** Einstellungen in die Pauschalwertberichtigung zu Forderungen 500 EUR an Pauschalwertberichtigung zu Forderungen 500 EUR.",
"schema": [
[
1,
"Allgemeines Ausfallrisiko"
],
[
2,
"Nettobasis, USt erst bei Ausfall"
],
[
2,
"PWB 2.000 EUR"
],
[
1,
"Zuführung 500 EUR"
],
[
2,
"Buchungssatz"
]
],
"pruefung": "ap",
"hinweise": [
"Für das allgemeine Risiko, dass irgendein Kunde nicht zahlt, wird pauschal vorgesorgt.",
"Basis sind die Nettoforderungen. Neue Pauschalwertberichtigung mit dem Bestand vergleichen und nur die Differenz buchen."
]
},
{
"id": "ap-fibu-14",
"bereich": "ap-fibu",
"thema": "Gewerbesteuerrückstellung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die voraussichtliche Gewerbesteuer der Reich GmbH für 2026 beträgt 8.741,25 EUR. Gezahlt wurden Vorauszahlungen von 6.000 EUR (gebucht als Gewerbesteuer-Aufwand).",
"aufgabe": "Erläutern Sie, warum eine Rückstellung zu bilden ist, ermitteln Sie ihre Höhe und buchen Sie sie. Gehen Sie auf die steuerliche Behandlung der Gewerbesteuer ein.",
"loesung": "Die Gewerbesteuer 2026 ist dem Grunde nach entstanden, der Höhe nach aber noch ungewiss (Bescheid fehlt). Dafür ist eine **Rückstellung für ungewisse Verbindlichkeiten** zu bilden (§ 249 Abs. 1 Satz 1 HGB).\n- Rückstellung: 8.741,25 − 6.000,00 = **2.741,25 EUR**\n**Buchung:** Gewerbesteuer 2.741,25 EUR an Steuerrückstellungen 2.741,25 EUR.\n**Steuerlich:** Die Gewerbesteuer ist **keine Betriebsausgabe** (§ 4 Abs. 5b EStG). Rückstellung und Aufwand bleiben in der Bilanz, der Aufwand wird aber außerhalb der Bilanz wieder **hinzugerechnet**.",
"schema": [
[
2,
"Rückstellung für ungewisse Verbindlichkeiten (§ 249 HGB)"
],
[
2,
"Höhe 2.741,25 EUR"
],
[
2,
"Buchungssatz"
],
[
2,
"Keine Betriebsausgabe, außerbilanzielle Hinzurechnung"
]
],
"pruefung": "ap",
"hinweise": [
"Die Gewerbesteuer des Jahres ist schon entstanden, aber noch nicht genau bekannt – dafür gibt es eine Rückstellung.",
"Rückstellung = erwartete Steuer − Vorauszahlungen. Steuerlich ist die Gewerbesteuer keine Betriebsausgabe (§ 4 Abs. 5b EStG)."
]
},
{
"id": "ap-fibu-15",
"bereich": "ap-fibu",
"thema": "Sachbezug Tankgutschein",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Hagen GmbH gibt ihren Mitarbeitern zusätzlich zum Arbeitslohn monatlich einen Tankgutschein. Variante a: Wert 50 EUR. Variante b: Wert 60 EUR. Weitere Sachbezüge gibt es nicht.",
"aufgabe": "Beurteilen Sie beide Varianten lohnsteuerlich.",
"loesung": "Sachbezüge bleiben steuerfrei, wenn die sich ergebenden Vorteile insgesamt **50 EUR im Kalendermonat** nicht übersteigen (§ 8 Abs. 2 Satz 11 EStG). Gutscheine für Kraftstoff sind Sachbezug, wenn sie nur zum Bezug von Waren berechtigen und zusätzlich zum ohnehin geschuldeten Arbeitslohn gewährt werden (§ 8 Abs. 1 Satz 3, Abs. 4 EStG).\n- **a) 50 EUR:** Die Grenze wird nicht überschritten – **steuer- und sozialversicherungsfrei**.\n- **b) 60 EUR:** Die 50 EUR sind eine **Freigrenze**, kein Freibetrag. Wird sie überschritten, ist der **gesamte** Betrag von 60 EUR steuer- und beitragspflichtig.",
"schema": [
[
2,
"50-EUR-Grenze, Sachbezug zusätzlich"
],
[
1,
"a) steuerfrei"
],
[
2,
"b) Freigrenze überschritten"
],
[
1,
"b) ganze 60 EUR steuerpflichtig"
]
],
"pruefung": "ap",
"hinweise": [
"Kleine Sachgeschenke an Mitarbeiter sind steuerfrei – aber Achtung bei einem Euro zu viel.",
"§ 8 Abs. 2 Satz 11 EStG: Ist die 50-EUR-Grenze ein Freibetrag oder eine Freigrenze?"
]
},
{
"id": "ap-fibu-16",
"bereich": "ap-fibu",
"thema": "Gewinnverteilung in der OHG",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Gesellschafter der Lahn & Pries OHG haben im Gesellschaftsvertrag vereinbart: Lahn erhält für die Geschäftsführung vorab 36.000 EUR, der Rest wird im Verhältnis der Kapitalanteile verteilt (Lahn 60 %, Pries 40 %). Der Gewinn 2026 beträgt 156.000 EUR (Tätigkeitsvergütung noch nicht abgezogen).",
"aufgabe": "Verteilen Sie den Gewinn und erläutern Sie, was ohne vertragliche Regelung gälte.",
"loesung": "- Vorabvergütung Lahn: 36.000 EUR\n- Restgewinn: 156.000 − 36.000 = 120.000 EUR\n- Lahn 60 %: 72.000 EUR, Pries 40 %: **48.000 EUR**\n- Gewinnanteil Lahn gesamt: 36.000 + 72.000 = **108.000 EUR**\nSteuerlich gehört die Vorabvergütung als **Sondervergütung** zum gewerblichen Gewinnanteil des Mitunternehmers (§ 15 Abs. 1 Satz 1 Nr. 2 EStG).\n**Ohne Regelung:** Seit dem MoPeG (2024) wird der Gewinn nach den **vereinbarten Beteiligungsverhältnissen** verteilt, hilfsweise nach dem Verhältnis der vereinbarten Werte der Beiträge (§ 120 HGB i. V. m. § 709 Abs. 3 BGB). Die frühere 4-%-Vorabverzinsung gibt es nicht mehr.",
"schema": [
[
1,
"Vorab 36.000 EUR"
],
[
1,
"Restgewinn 120.000 EUR"
],
[
3,
"Lahn 108.000 EUR, Pries 48.000 EUR"
],
[
1,
"Sondervergütung § 15 EStG"
],
[
2,
"Gesetzliche Regelung seit 2024"
]
],
"pruefung": "ap",
"hinweise": [
"Erst bekommt der Geschäftsführer seine Vorabvergütung, dann wird der Rest verteilt.",
"Vertrag geht vor. Restgewinn nach Kapitalanteilen aufteilen. Ohne Vertrag: § 120 HGB mit § 709 Abs. 3 BGB seit 2024."
]
},
{
"id": "ap-fibu-17",
"bereich": "ap-fibu",
"thema": "Bewertung von Vorräten mit dem Durchschnitt",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Für einen Artikel der Hagen GmbH liegen 2026 vor: Anfangsbestand 100 Stück zu 10 EUR, Zugang März 200 Stück zu 12 EUR, Zugang August 100 Stück zu 13 EUR. Endbestand laut Inventur am 31.12.2026: 150 Stück. Der Wiederbeschaffungspreis am Bilanzstichtag beträgt 11 EUR je Stück; die Wertminderung ist dauerhaft.",
"aufgabe": "Bewerten Sie den Endbestand nach dem gewogenen Durchschnitt und unter Beachtung des Niederstwertprinzips.",
"loesung": "**Gewogener Durchschnitt** (Durchschnittsbewertung, § 240 Abs. 4 HGB, R 6.8 Abs. 3 EStR):\n- 100 × 10 = 1.000 EUR\n- 200 × 12 = 2.400 EUR\n- 100 × 13 = 1.300 EUR\n- Summe: 400 Stück, 4.700 EUR → Durchschnitt **11,75 EUR**\n- Endbestand zu AK: 150 × 11,75 = **1.762,50 EUR**\n**Niederstwertprinzip:** Im Umlaufvermögen ist auf den niedrigeren Stichtagswert abzuschreiben (**strenges Niederstwertprinzip**, § 253 Abs. 4 HGB): 150 × 11 = **1.650,00 EUR**. Steuerlich darf bei dauernder Wertminderung der niedrigere Teilwert angesetzt werden (§ 6 Abs. 1 Nr. 2 Satz 2 EStG).\n- Bilanzansatz: **1.650,00 EUR**, Abschreibung 112,50 EUR.",
"schema": [
[
2,
"Durchschnitt 11,75 EUR"
],
[
2,
"AK-Wert 1.762,50 EUR"
],
[
2,
"Strenges Niederstwertprinzip"
],
[
2,
"Ansatz 1.650 EUR"
],
[
1,
"Steuerlich Teilwert bei Dauerhaftigkeit"
],
[
1,
"Abschreibung 112,50 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Beim Durchschnittspreis werden alle Einkäufe mit ihrer Menge gewichtet.",
"Summe aller Werte : Summe aller Stück = Durchschnitt. Endbestand bewerten und mit dem Stichtagswert vergleichen (§ 253 Abs. 4 HGB)."
]
},
{
"id": "ap-fibu-18",
"bereich": "ap-fibu",
"thema": "Darlehensrate buchen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 5,
"sachverhalt": "Die Hagen GmbH zahlt die monatliche Annuität für ein Bankdarlehen von 1.200 EUR per Lastschrift. Laut Tilgungsplan entfallen 300 EUR auf Zinsen.",
"aufgabe": "Buchen Sie die Rate und erläutern Sie, welcher Teil erfolgswirksam ist.",
"loesung": "- Zinsanteil: **300 EUR** (Aufwand)\n- Tilgungsanteil: 1.200 − 300 = **900 EUR** (mindert die Schuld, erfolgsneutral)\n**Buchung:** Verbindlichkeiten gegenüber Kreditinstituten 900 EUR und Zinsaufwand 300 EUR an Bank 1.200 EUR.\nBei der Annuität bleibt die Rate gleich; der Zinsanteil sinkt, der Tilgungsanteil steigt.",
"schema": [
[
1,
"Tilgung 900 EUR"
],
[
1,
"Nur Zinsen erfolgswirksam"
],
[
2,
"Buchungssatz"
],
[
1,
"Annuität erklärt"
]
],
"pruefung": "ap",
"hinweise": [
"Eine Kreditrate besteht aus Zins und Tilgung – nur der Zins ist Aufwand.",
"Rate aufteilen: Tilgung mindert die Verbindlichkeit, Zins ist Aufwand."
]
},
{
"id": "ap-fibu-19",
"bereich": "ap-fibu",
"thema": "Cashflow ermitteln",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Aus dem Jahresabschluss 2026 der Hagen GmbH: Jahresüberschuss 50.000 EUR, Abschreibungen 20.000 EUR, Erhöhung der langfristigen Rückstellungen 5.000 EUR.",
"aufgabe": "Ermitteln Sie den Cashflow nach der indirekten Methode und erläutern Sie seine Aussage.",
"loesung": "**Cashflow (vereinfacht, indirekt):**\n- Jahresüberschuss 50.000 EUR\n- + Abschreibungen 20.000 EUR (Aufwand ohne Auszahlung)\n- + Erhöhung langfristiger Rückstellungen 5.000 EUR (Aufwand ohne Auszahlung)\n- = **Cashflow 75.000 EUR**\nDer Cashflow zeigt die **Innenfinanzierungskraft**: Diese Mittel hat das Unternehmen aus eigener Kraft erwirtschaftet und kann sie für Investitionen, Tilgung oder Ausschüttungen verwenden.",
"schema": [
[
1,
"Jahresüberschuss als Ausgangsgröße"
],
[
1,
"+ Abschreibungen"
],
[
1,
"+ Rückstellungserhöhung"
],
[
2,
"Cashflow 75.000 EUR"
],
[
1,
"Aussage Innenfinanzierung"
]
],
"pruefung": "ap",
"hinweise": [
"Der Cashflow zeigt, wie viel Geld wirklich hereingekommen ist – nicht nur der Gewinn auf dem Papier.",
"Ausgangspunkt Jahresüberschuss, dann Aufwand ohne Auszahlung (Abschreibungen, Rückstellungserhöhung) wieder hinzurechnen."
]
},
{
"id": "ap-fibu-20",
"bereich": "ap-fibu",
"thema": "Passive Rechnungsabgrenzung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Die Hagen GmbH vermietet eine Lagerhalle. Der Mieter überweist am 01.11.2026 die Miete für November 2026 bis April 2027 im Voraus: 3.000 EUR (umsatzsteuerfrei). Gebucht wurde: Bank an Mieterträge 3.000 EUR.",
"aufgabe": "Bilden Sie die Abgrenzungsbuchung zum 31.12.2026 und begründen Sie sie.",
"loesung": "Einnahmen vor dem Bilanzstichtag, die Ertrag für eine bestimmte Zeit **nach** dem Stichtag darstellen, sind als **passiver Rechnungsabgrenzungsposten** auszuweisen (§ 250 Abs. 2 HGB, § 5 Abs. 5 Satz 1 Nr. 2 EStG).\n- Miete pro Monat: 3.000 : 6 = 500 EUR\n- Ertrag 2026 (November, Dezember): 1.000 EUR\n- Ertrag 2027 (Januar bis April): **2.000 EUR**\n**Buchung 31.12.2026:** Mieterträge 2.000 EUR an passive Rechnungsabgrenzung 2.000 EUR.",
"schema": [
[
2,
"PRAP, § 250 Abs. 2 HGB"
],
[
2,
"Abgrenzung 2.000 EUR"
],
[
2,
"Buchungssatz"
]
],
"pruefung": "ap",
"hinweise": [
"Geld für das nächste Jahr schon bekommen: Der Ertrag gehört noch nicht ins alte Jahr.",
"§ 250 Abs. 2 HGB: Monate nach dem Stichtag ausrechnen und passiv abgrenzen."
]
},
{
"id": "ap-wiso-09",
"bereich": "ap-wiso",
"thema": "Mangelhafte Lieferung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Die Kanzlei Lorenz & Partner kauft bei einem Bürofachhändler (beide Kaufleute) einen Laserdrucker. Bei Lieferung am 03.03.2026 wird der Karton sofort geöffnet; der Drucker zieht kein Papier ein. Die Kanzlei meldet den Mangel am 04.03.2026.",
"aufgabe": "Erläutern Sie die Rechte der Kanzlei und deren Reihenfolge. Gehen Sie auf die Rügepflicht ein.",
"loesung": "Der Drucker ist **mangelhaft**, weil er sich nicht für die gewöhnliche Verwendung eignet (§ 434 Abs. 1 und 3 BGB).\n**Rügepflicht:** Beim beiderseitigen Handelskauf muss der Käufer die Ware **unverzüglich untersuchen und Mängel unverzüglich anzeigen** (§ 377 HGB). Die Meldung am Tag nach der Lieferung ist rechtzeitig.\n**Rechte (§ 437 BGB):**\n1. Vorrangig **Nacherfüllung** (§ 439 BGB): nach Wahl des Käufers Beseitigung des Mangels oder Lieferung eines neuen Druckers.\n2. Scheitert die Nacherfüllung oder ist eine Frist erfolglos abgelaufen: **Rücktritt** (§§ 323, 440 BGB) oder **Minderung** (§ 441 BGB).\n3. Zusätzlich **Schadensersatz**, wenn den Verkäufer ein Verschulden trifft (§§ 280, 281 BGB), oder Ersatz vergeblicher Aufwendungen (§ 284 BGB).\nVerjährung der Mängelansprüche: zwei Jahre ab Ablieferung (§ 438 Abs. 1 Nr. 3 BGB).",
"schema": [
[
1,
"Sachmangel"
],
[
2,
"Rügepflicht § 377 HGB erfüllt"
],
[
2,
"Vorrang Nacherfüllung, Wahl des Käufers"
],
[
2,
"Rücktritt oder Minderung"
],
[
2,
"Schadensersatz bei Verschulden"
],
[
1,
"Verjährung zwei Jahre"
]
],
"pruefung": "ap",
"hinweise": [
"Ist die Ware kaputt, darf der Verkäufer zuerst nachbessern – unter Kaufleuten muss der Käufer aber schnell melden.",
"§ 434 und § 437 BGB in der Reihenfolge; § 439 Nacherfüllung; § 377 HGB Rügepflicht; Verjährung § 438 BGB."
]
},
{
"id": "ap-wiso-10",
"bereich": "ap-wiso",
"thema": "Zahlungsverzug und Verzugszinsen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 10,
"sachverhalt": "Die Hagen GmbH hat einem Unternehmer Möbel für 10.000 EUR geliefert. Die Rechnung war laut Vertrag am 15.04.2026 fällig. Der Kunde zahlt erst am 14.06.2026, also 60 Tage nach Eintritt des Verzugs. Basiszinssatz laut Sachverhalt: 1,27 %.",
"aufgabe": "Erläutern Sie, ab wann der Kunde in Verzug ist, und berechnen Sie die Verzugszinsen und die Pauschale.",
"loesung": "**Verzug** tritt ohne Mahnung ein, wenn für die Leistung eine Zeit nach dem Kalender bestimmt ist (§ 286 Abs. 2 Nr. 1 BGB). Der Zahlungstermin 15.04.2026 war vertraglich vereinbart, der Kunde ist ab dem **16.04.2026** in Verzug. (Ohne Termin: spätestens 30 Tage nach Fälligkeit und Zugang der Rechnung, § 286 Abs. 3 BGB.)\n**Verzugszinsen:** Bei Rechtsgeschäften ohne Verbraucher **9 Prozentpunkte über dem Basiszinssatz** (§ 288 Abs. 2 BGB): 1,27 % + 9 % = 10,27 %.\n- 10.000 EUR × 10,27 % × 60/365 = **168,82 EUR**\n**Verzugspauschale:** zusätzlich **40 EUR** (§ 288 Abs. 5 BGB), die auf einen weiteren Schadensersatz für Rechtsverfolgungskosten angerechnet wird.",
"schema": [
[
2,
"Verzug ohne Mahnung, Kalendertermin"
],
[
1,
"Alternative 30-Tage-Regel"
],
[
2,
"Zinssatz 10,27 %"
],
[
3,
"Zinsen 168,82 EUR"
],
[
2,
"Pauschale 40 EUR"
]
],
"pruefung": "ap",
"hinweise": [
"Wer zu spät zahlt, schuldet Zinsen – unter Unternehmern deutlich mehr als bei Verbrauchern.",
"Verzugsbeginn: § 286 Abs. 2 Nr. 1 BGB. Zinssatz § 288 Abs. 2 BGB (Basiszinssatz + 9), Tageszinsen, Pauschale § 288 Abs. 5 BGB."
]
},
{
"id": "ap-wiso-11",
"bereich": "ap-wiso",
"thema": "Verjährung von Forderungen",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Kanzlei hat einem Mandanten am 15.05.2023 eine Rechnung über 2.400 EUR für die Steuererklärung 2022 gestellt; der Anspruch ist entstanden und dem Mandanten bekannt. Der Mandant zahlt nicht. Im November 2026 möchte die Kanzlei die Forderung durchsetzen.",
"aufgabe": "Ermitteln Sie, wann die Forderung verjährt, und erläutern Sie, wie die Kanzlei die Verjährung verhindern kann.",
"loesung": "Es gilt die **regelmäßige Verjährungsfrist von drei Jahren** (§ 195 BGB). Sie **beginnt mit dem Schluss des Jahres**, in dem der Anspruch entstanden ist und der Gläubiger davon Kenntnis hat (§ 199 Abs. 1 BGB).\n- Beginn: 31.12.2023, Ende: **31.12.2026**\nDie Kanzlei muss noch 2026 handeln. Eine einfache Mahnung genügt nicht.\n**Hemmung** z. B. durch Zustellung eines **gerichtlichen Mahnbescheids** oder Erhebung einer **Klage** (§ 204 Abs. 1 Nr. 1 und 3 BGB). Erkennt der Mandant die Forderung an (z. B. durch Abschlagszahlung oder Ratenbitte), beginnt die Verjährung **neu** (§ 212 Abs. 1 Nr. 1 BGB).",
"schema": [
[
1,
"Drei Jahre § 195 BGB"
],
[
2,
"Beginn Jahresende 2023 (§ 199 BGB)"
],
[
1,
"Ende 31.12.2026"
],
[
1,
"Mahnung reicht nicht"
],
[
2,
"Hemmung durch Mahnbescheid oder Klage"
],
[
1,
"Neubeginn durch Anerkenntnis"
]
],
"pruefung": "ap",
"hinweise": [
"Forderungen verjähren nach drei Jahren – gezählt ab dem Jahresende.",
"§§ 195, 199 BGB für Beginn und Ende; Hemmung § 204 BGB; Neubeginn § 212 BGB."
]
},
{
"id": "ap-wiso-12",
"bereich": "ap-wiso",
"thema": "Betriebsrat und Jugendvertretung",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "In der Steuerkanzlei arbeiten 18 Beschäftigte, darunter 6 Auszubildende unter 25 Jahren. Die Beschäftigten möchten einen Betriebsrat wählen. Die Kanzleileitung plant außerdem, die Arbeitszeiten neu zu regeln und einer Mitarbeiterin zu kündigen.",
"aufgabe": "Erläutern Sie, ob ein Betriebsrat und eine Jugend- und Auszubildendenvertretung gewählt werden können, und welche Rechte der Betriebsrat bei den geplanten Maßnahmen hat.",
"loesung": "- **Betriebsrat:** in Betrieben mit in der Regel mindestens **fünf ständigen wahlberechtigten Arbeitnehmern**, von denen drei wählbar sind (§ 1 Abs. 1 BetrVG) – möglich.\n- **Jugend- und Auszubildendenvertretung:** in Betrieben mit mindestens **fünf Arbeitnehmern unter 18 Jahren oder Auszubildenden unter 25 Jahren** (§ 60 Abs. 1 BetrVG) – mit sechs Auszubildenden unter 25 möglich; Voraussetzung ist ein bestehender Betriebsrat.\n- **Arbeitszeit:** Der Betriebsrat hat ein **Mitbestimmungsrecht** bei Beginn und Ende der täglichen Arbeitszeit (§ 87 Abs. 1 Nr. 2 BetrVG); ohne Einigung entscheidet die Einigungsstelle.\n- **Kündigung:** Der Betriebsrat ist **vor jeder Kündigung anzuhören** (§ 102 Abs. 1 BetrVG). Ohne Anhörung ist die Kündigung **unwirksam**.",
"schema": [
[
2,
"Betriebsrat ab fünf AN"
],
[
2,
"JAV ab fünf Jugendlichen/Azubis unter 25"
],
[
2,
"Mitbestimmung Arbeitszeit § 87"
],
[
2,
"Anhörung vor Kündigung § 102, sonst unwirksam"
]
],
"pruefung": "ap",
"hinweise": [
"Ein Betriebsrat ist schon in kleinen Betrieben möglich und hat bei wichtigen Entscheidungen mitzureden.",
"§ 1 BetrVG (Mindestzahl), § 60 BetrVG (JAV), § 87 Abs. 1 Nr. 2 (Arbeitszeit) und § 102 BetrVG (Kündigung)."
]
},
{
"id": "ap-wiso-13",
"bereich": "ap-wiso",
"thema": "Tarifvertrag",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Die Gewerkschaft und der Arbeitgeberverband einer Branche verhandeln einen neuen Tarifvertrag. Ein Arbeitnehmer fragt, ob der Tarifvertrag für ihn gilt und ob sein Arbeitgeber weniger zahlen darf, als der Tarifvertrag vorsieht.",
"aufgabe": "Erläutern Sie Tarifautonomie, Arten von Tarifverträgen, Tarifbindung und das Günstigkeitsprinzip.",
"loesung": "- **Tarifautonomie:** Gewerkschaften und Arbeitgeber(verbände) regeln Arbeitsbedingungen **ohne staatliche Einmischung** (Art. 9 Abs. 3 GG, Tarifvertragsgesetz).\n- **Arten:** Manteltarifvertrag (allgemeine Bedingungen wie Arbeitszeit, Urlaub, Kündigungsfristen, längere Laufzeit) und Lohn- und Gehaltstarifvertrag (Entgelte, kürzere Laufzeit).\n- **Tarifbindung:** Er gilt unmittelbar für Mitglieder der Tarifparteien (§ 3 Abs. 1, § 4 Abs. 1 TVG); für alle, wenn er für **allgemeinverbindlich** erklärt wurde (§ 5 TVG), oder wenn der Arbeitsvertrag auf ihn verweist.\n- **Günstigkeitsprinzip:** Abweichungen sind nur zugunsten des Arbeitnehmers zulässig (§ 4 Abs. 3 TVG). Bei Tarifbindung darf der Arbeitgeber **nicht weniger** zahlen.\n- Während der Laufzeit gilt die **Friedenspflicht** (keine Streiks um geregelte Punkte).",
"schema": [
[
2,
"Tarifautonomie Art. 9 GG"
],
[
1,
"Mantel- und Entgelttarifvertrag"
],
[
2,
"Tarifbindung, Allgemeinverbindlichkeit"
],
[
2,
"Günstigkeitsprinzip"
],
[
1,
"Friedenspflicht"
]
],
"pruefung": "ap",
"hinweise": [
"Tarifverträge handeln Gewerkschaften und Arbeitgeber ohne den Staat aus.",
"Art. 9 Abs. 3 GG, Arten von Tarifverträgen, Tarifbindung (§§ 3, 4, 5 TVG), Günstigkeitsprinzip (§ 4 Abs. 3 TVG), Friedenspflicht."
]
},
{
"id": "ap-wiso-14",
"bereich": "ap-wiso",
"thema": "Insolvenz einer GmbH",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Der Geschäftsführer der Bau Nord GmbH stellt am 02.03.2026 fest, dass die GmbH ihre fälligen Rechnungen dauerhaft nicht mehr bezahlen kann. Die Löhne für Februar sind noch offen.",
"aufgabe": "Nennen Sie die Insolvenzgründe, erläutern Sie die Pflichten des Geschäftsführers und die Absicherung der Arbeitnehmer.",
"loesung": "**Insolvenzgründe:** **Zahlungsunfähigkeit** (§ 17 InsO), **drohende Zahlungsunfähigkeit** (§ 18 InsO, nur Antragsrecht) und bei juristischen Personen **Überschuldung** (§ 19 InsO).\n**Pflicht des Geschäftsführers:** Er muss **ohne schuldhaftes Zögern**, spätestens **drei Wochen** nach Eintritt der Zahlungsunfähigkeit (bei Überschuldung sechs Wochen) den **Insolvenzantrag** stellen (§ 15a Abs. 1 InsO). Bei Verstoß drohen Strafbarkeit (§ 15a Abs. 4 InsO) und persönliche Haftung für Zahlungen nach Insolvenzreife (§ 15b InsO).\n**Arbeitnehmer:** Sie erhalten **Insolvenzgeld** von der Agentur für Arbeit für die **letzten drei Monate** vor dem Insolvenzereignis in Höhe des Nettoentgelts (§§ 165, 167 SGB III). Der Antrag ist binnen zwei Monaten nach dem Insolvenzereignis zu stellen (§ 324 Abs. 3 SGB III).",
"schema": [
[
2,
"Insolvenzgründe"
],
[
2,
"Antragspflicht drei Wochen (§ 15a InsO)"
],
[
1,
"Folgen bei Verstoß"
],
[
2,
"Insolvenzgeld drei Monate"
],
[
1,
"Antragsfrist zwei Monate"
]
],
"pruefung": "ap",
"hinweise": [
"Kann eine GmbH ihre Rechnungen nicht mehr bezahlen, muss der Geschäftsführer schnell Insolvenz anmelden.",
"Gründe §§ 17 bis 19 InsO, Antragspflicht § 15a InsO, Absicherung der Arbeitnehmer über das Insolvenzgeld (§§ 165 ff. SGB III)."
]
},
{
"id": "ap-wiso-15",
"bereich": "ap-wiso",
"thema": "Haftung nach Rechtsform",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 8,
"sachverhalt": "Drei Gründer überlegen, in welcher Rechtsform sie einen Onlinehandel betreiben: als Einzelunternehmen (e. K.), als OHG, als KG (ein Gründer als Komplementär, zwei als Kommanditisten mit je 10.000 EUR Einlage) oder als GmbH mit 30.000 EUR Stammkapital.",
"aufgabe": "Vergleichen Sie die Haftung in den vier Rechtsformen.",
"loesung": "- **e. K.:** Der Inhaber haftet **unbeschränkt** mit seinem gesamten Betriebs- und Privatvermögen.\n- **OHG:** Alle Gesellschafter haften **unbeschränkt, unmittelbar und gesamtschuldnerisch** auch mit dem Privatvermögen (§ 126 HGB).\n- **KG:** Der **Komplementär** haftet unbeschränkt; die **Kommanditisten** haften nur bis zur Höhe ihrer im Handelsregister eingetragenen **Haftsumme** (§ 171 Abs. 1 HGB) – nach Einzahlung der Einlage von je 10.000 EUR nicht mehr persönlich.\n- **GmbH:** Für Verbindlichkeiten haftet nur das **Gesellschaftsvermögen** (§ 13 Abs. 2 GmbHG). Die Gesellschafter riskieren nur ihre Einlage; das Mindeststammkapital beträgt 25.000 EUR (§ 5 Abs. 1 GmbHG), hier 30.000 EUR.",
"schema": [
[
2,
"e. K. unbeschränkt"
],
[
2,
"OHG unbeschränkt, gesamtschuldnerisch"
],
[
2,
"KG Komplementär/Kommanditist"
],
[
2,
"GmbH Gesellschaftsvermögen, Mindestkapital"
]
],
"pruefung": "ap",
"hinweise": [
"Je nach Rechtsform haften die Inhaber mit ihrem Privatvermögen oder nur mit der Einlage.",
"Vergleiche e. K., OHG (§ 126 HGB), KG (§ 171 HGB, Komplementär und Kommanditist) und GmbH (§ 13 GmbHG)."
]
},
{
"id": "ap-wiso-16",
"bereich": "ap-wiso",
"thema": "Arbeitslosengeld",
"quelle": "eigene Aufgabe im Stil der Kammerprüfung",
"punkte": 6,
"sachverhalt": "Der 30-jährige Steuerfachangestellte Jan Keller (kinderlos) war fünf Jahre versicherungspflichtig beschäftigt. Sein Arbeitgeber kündigt ihm betriebsbedingt zum 31.03.2026.",
"aufgabe": "Erläutern Sie die Voraussetzungen und die Höhe des Arbeitslosengeldes und was Herr Keller sofort tun muss.",
"loesung": "**Voraussetzungen** (§ 137 SGB III): arbeitslos, bei der Agentur für Arbeit **arbeitslos gemeldet** und **Anwartschaftszeit erfüllt** – mindestens **12 Monate** versicherungspflichtige Beschäftigung in den letzten **30 Monaten** (§§ 142, 143 SGB III). Erfüllt.\n**Höhe:** **60 %** des pauschalierten Nettoentgelts; mit mindestens einem Kind 67 % (§ 149 SGB III) – Herr Keller erhält 60 %.\n**Dauer:** bei 30 Jahren und mindestens 24 Monaten Versicherungszeit **12 Monate** (§ 147 SGB III).\n**Sofort tun:** sich spätestens **drei Monate vor Ende** des Arbeitsverhältnisses bzw. **innerhalb von drei Tagen** nach Kenntnis der Kündigung **arbeitssuchend melden** (§ 38 Abs. 1 SGB III). Sonst droht eine Sperrzeit von einer Woche (§ 159 Abs. 1 Nr. 7, Abs. 6 SGB III).",
"schema": [
[
2,
"Voraussetzungen, Anwartschaft 12 von 30 Monaten"
],
[
1,
"60 %"
],
[
1,
"Dauer 12 Monate"
],
[
2,
"Arbeitssuchend melden, Frist, Sperrzeit"
]
],
"pruefung": "ap",
"hinweise": [
"Arbeitslosengeld gibt es nur, wenn man vorher lange genug versichert war und sich rechtzeitig meldet.",
"Anwartschaft §§ 137, 142, 143 SGB III, Höhe § 149, Dauer § 147, Meldepflicht § 38 SGB III und Sperrzeit § 159."
]
}
];
