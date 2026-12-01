#!/usr/bin/env python3
"""Quizfragen und Karteikarten für LF 8 (Einkünfte, Gewerbebetrieb, Betriebsausgaben) – wird in js/data.js eingetragen.

Aufruf:  python3 tools/fragen_lf8.py
In jeder Frage steht die RICHTIGE Antwort zuerst; fragen_lib.q() mischt sie fest an eine andere Stelle.
"""
import sys

from fragen_lib import eintragen, eur, q

LF = "lf8"

# --- Rechnungen -------------------------------------------------------------
# Gewerbesteuer: Einzelunternehmer, Gewerbeertrag 64.500 €, Hebesatz 400 %
messbetrag = round((64500 - 24500) * 0.035, 2)
assert messbetrag == 1400.00
gewst = round(messbetrag * 4.00, 2)
assert gewst == 5600.00 and round(64500 * 0.035 * 4, 2) == 9030.00
# § 35 EStG: Messbetrag 1.400 €, Hebesatz 380 % -> gezahlt 5.320 €, Ermäßigung 4-fach = 5.600 €, gedeckelt
gezahlt = round(1400 * 3.80, 2)
assert gezahlt == 5320.00 and min(4 * 1400, gezahlt) == 5320.00
# Bewirtung 300 € netto: 70 % abziehbar
assert round(300 * 0.70, 2) == 210.00 and round(300 * 0.30, 2) == 90.00
# Verpflegung: 3-tägige Reise, Frühstück im Hotel an Tag 2 und 3
verpfl = round(14 + (28 - 5.60) + (14 - 5.60), 2)
assert verpfl == 44.80 and 14 + 28 + 14 == 56 and round(56 - 5.60, 2) == 50.40
# Kilometer 250 km x 0,30 €
assert round(250 * 0.30, 2) == 75.00
# Veräußerungsgewinn 150.000 €, 58 Jahre: Freibetrag 45.000 - (150.000 - 136.000) = 31.000
fb = 45000 - max(0, 150000 - 136000)
assert fb == 31000 and 150000 - fb == 119000
# Freiberufler hauptberuflich Schriftsteller: Einnahmen 20.000 €, Pauschale 30 % höchstens 3.600 €
pausch = min(round(20000 * 0.30, 2), 3600)
assert pausch == 3600 and 20000 - pausch == 16400
# Kommanditist: Kapitalkonto 20.000 €, Verlustanteil 35.000 €
assert min(20000, 35000) == 20000 and 35000 - 20000 == 15000

QUIZ = [
    q("Wie viele Einkunftsarten kennt das Einkommensteuergesetz?",
      ["Sieben", "Fünf", "Vier", "Zehn"], 1,
      "Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit, nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung, sonstige Einkünfte, § 2 Abs. 1 EStG."),
    q("Welche Einkunftsart gehört zu den Überschusseinkünften?",
      ["Vermietung und Verpachtung", "Gewerbebetrieb", "Selbständige Arbeit", "Land- und Forstwirtschaft"], 1,
      "Überschusseinkünfte sind die Einkunftsarten 4 bis 7: Einnahmen minus Werbungskosten, § 2 Abs. 2 Nr. 2 EStG."),
    q("Ein Steuerberater betreibt eine eigene Kanzlei. Welche Einkünfte hat er?",
      ["Selbständige Arbeit, keine Gewerbesteuer", "Gewerbebetrieb mit Gewerbesteuer", "Nichtselbständige Arbeit", "Sonstige Einkünfte"], 2,
      "Steuerberater sind Katalogberufe nach § 18 Abs. 1 Nr. 1 EStG; Freiberufler zahlen keine Gewerbesteuer, § 2 GewStG."),
    q("Wie ist ein Lottogewinn einkommensteuerlich einzuordnen?",
      ["Nicht steuerbar", "Steuerfrei nach § 3 EStG", "Sonstige Einkünfte", "Einkünfte aus Kapitalvermögen"], 2,
      "Er passt in keine der sieben Einkunftsarten und ist deshalb nicht steuerbar, § 2 Abs. 1 EStG. Steuerfrei heißt etwas anderes: Die Einnahme gehört zu einer Einkunftsart, wird aber verschont."),
    q("Einzelunternehmer, Gewerbeertrag 64.500 €, Hebesatz der Gemeinde 400 %. Wie hoch ist die Gewerbesteuer?",
      [eur(gewst), eur(9030), eur(messbetrag), eur(2580)], 3,
      "64.500 € − 24.500 € Freibetrag = 40.000 € × 3,5 % = 1.400 € Messbetrag × 400 % = 5.600 €, § 11 GewStG."),
    q("Messbetrag 1.400 €, Hebesatz 380 %. Um wie viel ermäßigt sich die Einkommensteuer nach § 35 EStG?",
      [eur(gezahlt), eur(5600), eur(1400), "0,00 €"], 3,
      "Das 4-Fache des Messbetrags wären 5.600 €, höchstens aber die tatsächlich gezahlte Gewerbesteuer: 1.400 € × 380 % = 5.320 €."),
    q("Ein Kunde bekommt ein Weihnachtsgeschenk für 55 € netto. Was gilt für die Betriebsausgabe?",
      ["Nichts ist abziehbar, auch keine Vorsteuer", "50 € sind abziehbar, 5 € nicht", "Alles ist abziehbar", "Nur die Vorsteuer ist abziehbar"], 2,
      "Die 50-€-Grenze ist eine Freigrenze: Bei Überschreiten ist das ganze Geschenk nicht abziehbar, § 4 Abs. 5 Satz 1 Nr. 1 EStG, und es gibt keine Vorsteuer, § 15 Abs. 1a UStG."),
    q("Geschäftsessen mit einem Mandanten, 300 € netto, alles angemessen und belegt. Wie viel ist Betriebsausgabe?",
      [eur(210), eur(300), eur(90), eur(150)], 1,
      "70 % der angemessenen Kosten sind abziehbar, § 4 Abs. 5 Satz 1 Nr. 2 EStG. Die Vorsteuer ist trotzdem voll abziehbar, § 15 Abs. 1a Satz 2 UStG."),
    q("Dreitägige Geschäftsreise, das Hotel stellt am 2. und 3. Tag das Frühstück. Wie hoch sind die Verpflegungspauschalen insgesamt?",
      [eur(verpfl), eur(56), eur(50.40), eur(39.20)], 3,
      "Anreisetag 14 €, voller Tag 28 € − 5,60 € = 22,40 €, Abreisetag 14 € − 5,60 € = 8,40 €, zusammen 44,80 €, § 9 Abs. 4a EStG."),
    q("Auf einer Geschäftsreise fährt ein Arbeitnehmer 250 km mit dem eigenen Auto. Was kann er ansetzen?",
      [eur(75), eur(37.50), eur(95), eur(50)], 2,
      "0,30 € je gefahrenem Kilometer: 250 km × 0,30 € = 75 €, § 9 Abs. 1 Satz 3 Nr. 4a EStG."),
    q("Ein 58-jähriger Unternehmer verkauft seinen Betrieb mit 150.000 € Gewinn und beantragt den Freibetrag. Wie viel muss er versteuern?",
      [eur(119000), eur(105000), eur(150000), eur(136000)], 3,
      "Freibetrag 45.000 € minus (150.000 € − 136.000 €) = 31.000 €. Steuerpflichtig: 150.000 € − 31.000 € = 119.000 €, § 16 Abs. 4 EStG."),
    q("Bis zu welchem Nettopreis darf ein Wirtschaftsgut als geringwertiges Wirtschaftsgut sofort voll abgezogen werden?",
      ["800 €", "250 €", "1.000 €", "410 €"], 2,
      "Geringwertige Wirtschaftsgüter bis 800 € netto sind sofort Betriebsausgabe, § 6 Abs. 2 EStG."),
    q("Ein Kommanditist hat ein Kapitalkonto von 20.000 € und einen Verlustanteil von 35.000 €. Wie viel darf er sofort mit anderen Einkünften verrechnen?",
      [eur(20000), eur(35000), eur(15000), "0,00 €"], 3,
      "Nur bis zur Höhe seiner Einlage; die übrigen 15.000 € sind verrechenbar mit späteren Gewinnen aus dieser Beteiligung, § 15a EStG."),
    q("Was gilt seit 2024 für die Gewinnverteilung in einer OHG ohne Regel im Gesellschaftsvertrag?",
      ["Nach den vereinbarten Beteiligungsverhältnissen, sonst nach dem Wert der Beiträge", "4 % auf die Einlage, Rest nach Köpfen",
       "Immer zu gleichen Teilen", "Der Gewinn bleibt in der Gesellschaft"], 2,
      "Die alte Vier-Prozent-Regel ist seit 2024 entfallen, § 709 Abs. 3 BGB, § 120 HGB. Ältere Lehrbücher nennen sie noch."),
    q("Ein hauptberuflicher Schriftsteller hat 20.000 € Einnahmen und nutzt die Betriebsausgabenpauschale. Wie hoch ist sein Gewinn?",
      [eur(16400), eur(14000), eur(20000), eur(15000)], 3,
      "Pauschale 30 % = 6.000 €, aber höchstens 3.600 € im Jahr. Gewinn: 20.000 € − 3.600 € = 16.400 € (BMF-Schreiben vom 06.04.2023)."),
    q("Was ist die Lohnsteuer?",
      ["Eine Vorauszahlung auf die Einkommensteuer", "Eine eigene Steuer neben der Einkommensteuer",
       "Eine Steuer, die der Arbeitgeber selbst trägt", "Ein Teil der Sozialversicherung"], 1,
      "Der Arbeitgeber behält sie vom Lohn ein; bei der Veranlagung wird sie auf die Einkommensteuer angerechnet, §§ 38, 36 Abs. 2 EStG."),
]

KARTEN = [
    ("Die sieben Einkunftsarten",
     "Gewinneinkünfte: Land- und Forstwirtschaft, Gewerbebetrieb, selbständige Arbeit. Überschusseinkünfte: nichtselbständige Arbeit, Kapitalvermögen, Vermietung und Verpachtung, sonstige Einkünfte (§ 2 Abs. 1 und 2 EStG)."),
    ("Vom Einkommen zur Steuer: das Rechenschema",
     "Summe der Einkünfte − Entlastungsbeträge = Gesamtbetrag der Einkünfte − Verlustabzug, Sonderausgaben, außergewöhnliche Belastungen = Einkommen − Kinderfreibeträge = zu versteuerndes Einkommen (§ 2 Abs. 3 bis 5 EStG)."),
    ("Steuerfrei oder nicht steuerbar?",
     "Nicht steuerbar: passt in keine Einkunftsart (z. B. Lottogewinn, Erbschaft). Steuerfrei: gehört zu einer Einkunftsart, ist aber durch § 3 EStG verschont (z. B. Arbeitslosengeld, Trinkgeld)."),
    ("Merkmale eines Gewerbebetriebs",
     "Selbständig, nachhaltig, mit Gewinnerzielungsabsicht, Teilnahme am allgemeinen wirtschaftlichen Verkehr; keine Land- und Forstwirtschaft, kein freier Beruf, keine reine Vermögensverwaltung (§ 15 Abs. 2 EStG). Ohne Gewinnabsicht: Liebhaberei."),
    ("Gewerbesteuer berechnen",
     "Gewerbeertrag − 24.500 € Freibetrag (Einzelunternehmen, Personengesellschaften) × 3,5 % = Messbetrag × Hebesatz = Gewerbesteuer (§ 11 GewStG). Ermäßigung der ESt: 4-facher Messbetrag, höchstens die gezahlte Gewerbesteuer (§ 35 EStG)."),
    ("Abfärbung und gewerbliche Prägung",
     "Hat eine Personengesellschaft auch gewerbliche Umsätze, ist alles gewerblich, außer bis 3 % und 24.500 € im Jahr (§ 15 Abs. 3 Nr. 1 EStG). Eine GmbH & Co. KG ist immer gewerblich (Nr. 2)."),
    ("Wer haftet wie?",
     "OHG: alle Gesellschafter unbegrenzt (§ 126 HGB). KG: Kommanditist nur bis zur Haftsumme (§ 171 HGB). GbR: Gesellschafter persönlich (§ 721 BGB). Stiller Gesellschafter: haftet Dritten gegenüber nicht (§ 230 HGB)."),
    ("Geschenke an Geschäftspartner",
     "Abziehbar nur bis 50 € netto je Empfänger und Jahr (Freigrenze), einzeln aufgezeichnet (§ 4 Abs. 5 Nr. 1, Abs. 7 EStG). Darüber auch keine Vorsteuer. Pauschalsteuer für den Empfänger: 30 % (§ 37b EStG)."),
    ("Bewirtung von Geschäftsfreunden",
     "70 % der angemessenen Kosten sind Betriebsausgabe, 30 % nicht (§ 4 Abs. 5 Nr. 2 EStG). Die Vorsteuer ist voll abziehbar. Nachweis: maschinelle Rechnung, Ort, Tag, Teilnehmer, Anlass, Höhe."),
    ("Verpflegung und Fahrtkosten auf Reisen",
     "14 € bei mehr als 8 Stunden sowie An- und Abreisetag, 28 € je vollem Tag. Gestellte Mahlzeit: Frühstück − 5,60 €, Mittag- oder Abendessen − 11,20 € (§ 9 Abs. 4a EStG). Eigenes Auto: 0,30 € je km."),
    ("Betrieb verkaufen: Gewinn und Freibetrag",
     "Verkaufspreis − Verkaufskosten − Buchwert = Veräußerungsgewinn (§ 16 Abs. 2 EStG). Freibetrag 45.000 € ab 55 Jahren oder bei Berufsunfähigkeit, einmal im Leben, auf Antrag; er sinkt um den Betrag über 136.000 € (§ 16 Abs. 4 EStG)."),
    ("Freiberufler: Was ist anders?",
     "Einkünfte aus selbständiger Arbeit (§ 18 EStG), keine Gewerbesteuer, keine Buchführungspflicht, meist EÜR (§ 4 Abs. 3 EStG). Betriebsausgabenpauschale z. B. hauptberuflich schriftstellerisch 30 %, höchstens 3.600 € im Jahr."),
]

if __name__ == "__main__":
    sys.exit(eintragen(LF, QUIZ, KARTEN))
