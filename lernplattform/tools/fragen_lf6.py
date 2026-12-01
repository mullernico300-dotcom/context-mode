#!/usr/bin/env python3
"""Quizfragen und Karteikarten für LF 6 (Einkauf über die Grenze, Steuerpflicht) – wird in js/data.js eingetragen.

Aufruf:  python3 tools/fragen_lf6.py
In jeder Frage steht die RICHTIGE Antwort zuerst; fragen_lib.q() mischt sie fest an eine andere Stelle.
"""
import datetime as dt
import sys

from fragen_lib import eintragen, eur, q

LF = "lf6"

# --- Rechnungen -------------------------------------------------------------
ige = round(20000 * 0.19, 2)
assert ige == 3800.00
eust = round((10000 + 400 + 600) * 0.19, 2)
assert eust == 2090.00
assert round(10000 * 0.19, 2) == 1900.00 and round(10400 * 0.19, 2) == 1976.00 and round(10600 * 0.19, 2) == 2014.00
# Abgabefristen Veranlagungszeitraum 2025 (§ 149 Abs. 2 und 3 AO, § 108 Abs. 3 AO)
assert dt.date(2026, 7, 31).weekday() == 4            # Freitag: Frist ohne Berater bleibt 31.07.2026
assert dt.date(2027, 2, 28).weekday() == 6            # Sonntag: Frist mit Berater verschiebt sich
assert dt.date(2027, 3, 1).weekday() == 0             # auf Montag, 01.03.2027

QUIZ = [
    q("Ein deutsches Unternehmen kauft Ware bei einem Unternehmer in Frankreich. Wie heißt der Vorgang in Deutschland umsatzsteuerlich?",
      ["Innergemeinschaftlicher Erwerb", "Einfuhr", "Ausfuhrlieferung", "Innergemeinschaftliche Lieferung"], 1,
      "Beim Käufer in Deutschland ist es ein innergemeinschaftlicher Erwerb, § 1 Abs. 1 Nr. 5, § 1a UStG. Für den Verkäufer in Frankreich ist es eine innergemeinschaftliche Lieferung."),
    q("Wer schuldet beim innergemeinschaftlichen Erwerb die Umsatzsteuer?",
      ["Der Käufer (Erwerber)", "Der Verkäufer im anderen EU-Land", "Der Spediteur", "Das Zollamt"], 1,
      "Steuerschuldner ist der Erwerber, § 13a Abs. 1 Nr. 2 UStG."),
    q(f"Innergemeinschaftlicher Erwerb: Ware für 20.000 € netto aus Italien, 19 %. Was ergibt sich für den voll vorsteuerabzugsberechtigten Käufer?",
      [f"{eur(ige)} Erwerbsteuer und {eur(ige)} Vorsteuer, Zahllast 0 €", f"{eur(ige)} Erwerbsteuer ohne Vorsteuerabzug",
       "Nichts, der Erwerb ist steuerfrei", f"{eur(ige)} an den italienischen Verkäufer"], 3,
      "Der Käufer versteuert den Erwerb (19 % von 20.000 € = 3.800 €) und zieht denselben Betrag als Vorsteuer ab, § 15 Abs. 1 Satz 1 Nr. 3 UStG."),
    q("Wie hoch ist die Erwerbsschwelle für „Halbunternehmer“ wie Kleinunternehmer oder Ärzte?",
      ["12.500 € im Jahr", "10.000 € im Jahr", "22.000 € im Jahr", "50.000 € im Jahr"], 2,
      "Unter 12.500 € Einkäufen aus dem EU-Ausland müssen sie keinen Erwerb versteuern, § 1a Abs. 3 UStG."),
    q("Ein Kleinunternehmer gibt beim Einkauf in Österreich seine USt-IdNr. an. Wie lange ist er an diesen Verzicht auf die Erwerbsschwelle gebunden?",
      ["Mindestens zwei Jahre", "Ein Jahr", "Fünf Jahre", "Nur für diesen einen Einkauf"], 3,
      "Mit der Angabe der USt-IdNr. verzichtet er auf die Erwerbsschwelle und ist mindestens zwei Kalenderjahre gebunden, § 1a Abs. 4 UStG."),
    q("Eine Privatperson kauft ein neues Auto in Belgien und bringt es nach Deutschland. Wo zahlt sie die Umsatzsteuer?",
      ["In Deutschland als innergemeinschaftlicher Erwerb", "In Belgien beim Händler", "Gar nicht, Privatleute zahlen keine Erwerbsteuer", "In beiden Ländern"], 2,
      "Bei neuen Fahrzeugen versteuert immer der Käufer in Deutschland, auch eine Privatperson, § 1b UStG."),
    q("Wann entsteht die Steuer beim innergemeinschaftlichen Erwerb?",
      ["Mit der Rechnung, spätestens am Ende des Monats nach dem Erwerb", "Erst, wenn bezahlt wird",
       "Am Ende des Kalenderjahres", "Wenn die Ware beim Zoll angemeldet wird"], 2,
      "Maßgeblich ist die Ausstellung der Rechnung, spätestens der Ablauf des Folgemonats, § 13 Abs. 1 Nr. 6 UStG. Die Zahlung ist egal."),
    q("Wer erhebt die Einfuhrumsatzsteuer, wenn Ware aus China nach Deutschland kommt?",
      ["Der Zoll", "Das Finanzamt des Käufers", "Der chinesische Verkäufer", "Die Bundesagentur für Arbeit"], 1,
      "Die Einfuhrumsatzsteuer erhebt der Zoll; es gelten die Zollvorschriften, § 1 Abs. 1 Nr. 4, § 21 Abs. 2 UStG."),
    q("Einfuhr aus den USA: Zollwert 10.000 €, Zoll 400 €, Transport bis zum ersten Zielort in der EU 600 €, Steuersatz 19 %. Wie hoch ist die Einfuhrumsatzsteuer?",
      [eur(eust), eur(1900), eur(1976), eur(2014)], 3,
      "Bemessung: Zollwert + Zoll + Transport bis zum ersten Bestimmungsort = 11.000 €, davon 19 % = 2.090 €, § 11 Abs. 1 und 3 UStG."),
    q("Lisa wohnt in Hannover und hat Mieteinnahmen aus einer Wohnung in Spanien. Was versteuert sie in Deutschland?",
      ["Ihr Welteinkommen, also auch die spanischen Mieten", "Nur ihre deutschen Einkünfte",
       "Nichts, Auslandseinkünfte sind steuerfrei", "Nur die Mieten, nicht ihren Lohn"], 2,
      "Wer in Deutschland wohnt, ist unbeschränkt steuerpflichtig mit allen Einkünften weltweit, § 1 Abs. 1 EStG. Ein Doppelbesteuerungsabkommen kann das später regeln."),
    q("Ab wann hat jemand in Deutschland in jedem Fall seinen gewöhnlichen Aufenthalt?",
      ["Bei mehr als 6 Monaten am Stück, und zwar vom ersten Tag an", "Ab 3 Monaten", "Erst nach einem vollen Kalenderjahr", "Erst mit der Anmeldung beim Einwohnermeldeamt"], 2,
      "Ein zeitlich zusammenhängender Aufenthalt von mehr als sechs Monaten begründet den gewöhnlichen Aufenthalt von Beginn an, § 9 AO."),
    q("Was versteuert ein beschränkt Steuerpflichtiger in Deutschland?",
      ["Nur seine inländischen Einkünfte", "Sein gesamtes Welteinkommen", "Gar nichts", "Nur Kapitalerträge"], 1,
      "Beschränkt steuerpflichtig ist, wer hier weder Wohnsitz noch gewöhnlichen Aufenthalt hat; er versteuert nur inländische Einkünfte, § 1 Abs. 4, § 49 EStG."),
    q("Ein Ehepaar sagt dem Finanzamt nicht, welche Veranlagung es wählt. Was gilt?",
      ["Zusammenveranlagung", "Einzelveranlagung", "Das Finanzamt wählt die teuerste", "Es gibt keine Veranlagung"], 1,
      "Ohne Wahl wird zusammen veranlagt, § 26 Abs. 2 EStG. Dann gilt der Splittingtarif."),
    q("Steuererklärung 2025 mit Steuerberater: Bis wann muss sie spätestens beim Finanzamt sein?",
      ["Montag, 1. März 2027", "Freitag, 31. Juli 2026", "Sonntag, 28. Februar 2027", "Montag, 31. Dezember 2029"], 3,
      "Mit Berater Ende Februar des übernächsten Jahres, § 149 Abs. 3 AO. Der 28.02.2027 ist ein Sonntag, deshalb gilt der nächste Werktag."),
    q("Ab welchen Nebeneinkünften muss ein Arbeitnehmer eine Steuererklärung abgeben?",
      ["Mehr als 410 €", "Mehr als 820 €", "Mehr als 1.230 €", "Ab dem ersten Euro"], 2,
      "Pflichtveranlagung bei Nebeneinkünften oder Lohnersatzleistungen über 410 €, § 46 Abs. 2 Nr. 1 EStG. Bis 820 € hilft der Härteausgleich."),
]

KARTEN = [
    ("Innergemeinschaftlicher Erwerb: Welche Voraussetzungen gelten?",
     "Ware gelangt von einem EU-Land in ein anderes, der Käufer ist Unternehmer und kauft für sein Unternehmen, der Verkäufer ist Unternehmer und kein Kleinunternehmer (§ 1a Abs. 1 UStG)."),
    ("Was ist ein „Verbringen“?",
     "Ein Unternehmer bringt eigene Ware aus einem anderen EU-Land dauerhaft nach Deutschland, z. B. ins eigene Lager. Das gilt als Erwerb, obwohl nichts gekauft wurde (§ 1a Abs. 2 UStG). Bemessung: Einkaufspreis plus Nebenkosten (§ 10 Abs. 4 UStG)."),
    ("Erwerbsschwelle und Verzicht",
     "Halbunternehmer (z. B. Kleinunternehmer, Ärzte) versteuern Erwerbe erst ab 12.500 € im Jahr. Wer die USt-IdNr. verwendet, verzichtet und ist zwei Jahre gebunden (§ 1a Abs. 3 und 4 UStG)."),
    ("Wo wird der innergemeinschaftliche Erwerb versteuert?",
     "Dort, wo die Ware am Ende ankommt (§ 3d Satz 1 UStG). Wer die USt-IdNr. eines anderen Landes verwendet, versteuert zusätzlich dort, bis er die Besteuerung im Ankunftsland nachweist (§ 3d Satz 2 UStG)."),
    ("Entstehung, Schuldner und Vorsteuer beim Erwerb",
     "Entsteht mit der Rechnung, spätestens Ende des Folgemonats (§ 13 Abs. 1 Nr. 6). Schuldner ist der Erwerber (§ 13a). Er zieht die Erwerbsteuer meist gleich wieder als Vorsteuer ab (§ 15 Abs. 1 Nr. 3 UStG)."),
    ("Einfuhrumsatzsteuer: Wer, wie viel, wie zurück?",
     "Der Zoll erhebt sie bei Ware aus Drittländern. Bemessung: Zollwert + Zoll + Transport bis zum ersten Zielort in der EU (§ 11 UStG). Unternehmer ziehen sie als Vorsteuer ab (§ 15 Abs. 1 Nr. 2 UStG)."),
    ("Unbeschränkt oder beschränkt steuerpflichtig?",
     "Unbeschränkt: Wohnsitz oder gewöhnlicher Aufenthalt in Deutschland, Welteinkommen wird versteuert (§ 1 Abs. 1 EStG). Beschränkt: kein Wohnsitz, nur inländische Einkünfte (§ 1 Abs. 4, § 49 EStG), viele Vergünstigungen fehlen (§ 50 EStG)."),
    ("Wohnsitz und gewöhnlicher Aufenthalt",
     "Wohnsitz: eine Wohnung, die man behalten und nutzen will, auch ein Zimmer bei den Eltern (§ 8 AO). Gewöhnlicher Aufenthalt: nicht nur vorübergehend, bei mehr als 6 Monaten immer, vom ersten Tag an (§ 9 AO)."),
    ("Zusammen- oder Einzelveranlagung?",
     "Wahlrecht für Ehepaare, die in Deutschland wohnen und nicht dauernd getrennt leben (§ 26 EStG). Zusammen: Splittingtarif, lohnt bei sehr unterschiedlichem Einkommen. Ohne Wahl gilt die Zusammenveranlagung."),
    ("Abgabepflicht und Fristen",
     "Pflicht z. B. bei mehr als 410 € Nebeneinkünften oder Lohnersatz, Steuerklasse VI, III/V (§ 46 EStG). Frist ohne Berater 31. Juli des Folgejahres, mit Berater Ende Februar des übernächsten Jahres (§ 149 AO). Freiwillig: vier Jahre Zeit."),
]

if __name__ == "__main__":
    sys.exit(eintragen(LF, QUIZ, KARTEN))
