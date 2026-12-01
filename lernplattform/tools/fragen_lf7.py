#!/usr/bin/env python3
"""Quizfragen und Karteikarten für LF 7 (Finanzierung: Kredite prüfen und vergleichen) – wird in js/data.js eingetragen.

Aufruf:  python3 tools/fragen_lf7.py
In jeder Frage steht die RICHTIGE Antwort zuerst; fragen_lib.q() mischt sie fest an eine andere Stelle.
"""
import sys

from fragen_lib import eintragen, eur, q

LF = "lf7"


def pz(x):
    return f"{x:.2f}".replace(".", ",") + " %"


# --- Rechnungen -------------------------------------------------------------
assert 20000 - 20000 * 0.04 == 19200
eff = (50000 * 0.06 + 50000 * 0.02 / 5) * 100 / 50000
assert round(eff, 2) == 6.40
kk = round(8000 * 12 * 45 / 36000, 2)
assert kk == 120.00 and round(8000 * 12 / 100, 2) == 960.00
lk = round(3 * 360 / (45 - 14), 2)
assert lk == 34.84 and round(3 * 360 / 45, 2) == 24.00 and round(3 * 360 / 14, 2) == 77.14
# Beispiele aus den Unterlagen
assert round(5000 * 10 * 30 / 36000, 2) == 41.67 and round(4900 * 10 * 20 / 36000, 2) == 27.22
assert round(2 * 360 / 20, 2) == 36.00 and round(2 / 98 * 360 / 20 * 100, 2) == 36.73

QUIZ = [
    q("Ein Darlehen über 20.000 € wird mit 4 % Disagio ausgezahlt. Wie viel bekommst du ausgezahlt?",
      [eur(19200), eur(20000), eur(20800), eur(19600)], 2,
      "Disagio 4 % von 20.000 € = 800 €. Auszahlung 19.200 €, zurückgezahlt werden trotzdem 20.000 €."),
    q("Was rechnet der Effektivzins eines Kredits zusätzlich zum Nominalzins ein?",
      ["Disagio, Gebühren und Auszahlungsbedingungen", "Nur die Tilgung", "Die Inflation", "Die Steuerersparnis"], 1,
      "Der Effektivzins zeigt die tatsächlichen Kosten und muss Verbrauchern genannt werden (§ 492 BGB, PAngV)."),
    q("Festdarlehen 50.000 €, Auszahlung 98 %, Laufzeit 5 Jahre, Nominalzins 6 %. Wie hoch ist der Effektivzins nach der Formel des Arbeitsblatts (bezogen auf den Darlehensbetrag)?",
      [pz(eff), pz(6.0), pz(7.0), pz(8.0)], 3,
      "Disagio 1.000 € : 5 = 200 € im Jahr, Zinsen 3.000 €, Kosten 3.200 €. 3.200 × 100 : 50.000 = 6,4 %."),
    q("Bei welchem Darlehen bleibt die Rate gleich, während der Zinsanteil sinkt und der Tilgungsanteil steigt?",
      ["Annuitätendarlehen", "Abzahlungsdarlehen", "Fälligkeitsdarlehen", "Kontokorrentkredit"], 2,
      "Beim Annuitätendarlehen ist die Rate (Annuität) konstant, die Anteile verschieben sich mit der Zeit."),
    q("Bei welchem Darlehen ist die Tilgung jedes Jahr gleich und die Rate sinkt?",
      ["Abzahlungsdarlehen", "Annuitätendarlehen", "Fälligkeitsdarlehen", "Lieferantenkredit"], 2,
      "Gleiche Tilgung, sinkende Zinsen, deshalb sinkende Rate. Beim Fälligkeitsdarlehen wird am Ende alles auf einmal getilgt."),
    q("Die Bank fragt: „Kann der Kreditvertrag mit diesem Kunden überhaupt wirksam geschlossen werden?“ Was prüft sie?",
      ["Die Kreditfähigkeit", "Die Kreditwürdigkeit", "Die Kreditsicherheit", "Den Effektivzins"], 1,
      "Kreditfähigkeit heißt Geschäftsfähigkeit (natürliche Person) bzw. Rechtsfähigkeit und Vertretung (juristische Person), §§ 2, 104 ff. BGB."),
    q("Ein 17-Jähriger möchte einen Kredit aufnehmen. Was braucht er?",
      ["Die Eltern als Vertreter und die Genehmigung des Familiengerichts", "Nur die Unterschrift eines Elternteils",
       "Nichts, ab 16 ist man kreditfähig", "Eine Bürgschaft der Berufsschule"], 2,
      "Für Kredite Minderjähriger ist zusätzlich die Genehmigung des Familiengerichts nötig, §§ 1643, 1854 BGB."),
    q("Welche Form braucht eine Bürgschaft grundsätzlich?",
      ["Schriftform; für Kaufleute im Handelsgeschäft ist sie formfrei", "Notarielle Beurkundung", "Keine, sie ist immer formfrei", "Eintragung im Grundbuch"], 2,
      "§ 766 BGB verlangt die Schriftform; Kaufleute bürgen formfrei und selbstschuldnerisch, §§ 349, 350 HGB."),
    q("Welche Kreditsicherheit ist eine Personalsicherheit?",
      ["Bürgschaft", "Grundschuld", "Sicherungsübereignung", "Eigentumsvorbehalt"], 1,
      "Bei der Bürgschaft haftet eine Person. Grundschuld, Sicherungsübereignung und Eigentumsvorbehalt sind Realsicherheiten."),
    q("Kontokorrentkredit: 8.000 € für 45 Tage zu 12 % Sollzins. Wie hoch sind die Zinsen?",
      [eur(kk), eur(960), eur(80), eur(1200)], 3,
      "Zinsen = Kapital × Zinssatz × Tage : 36.000 = 8.000 × 12 × 45 : 36.000 = 120 €."),
    q("Lieferant bietet 3 % Skonto bei Zahlung in 14 Tagen, sonst 45 Tage netto. Wie hoch ist der Jahreszins des Lieferantenkredits im Überschlag?",
      [pz(lk), pz(24.0), pz(77.14), pz(3.0)], 3,
      "Kreditzeitraum 45 − 14 = 31 Tage. 3 × 360 : 31 = 34,84 % pro Jahr."),
    q("Lieferantenkredit rund 36 % gegen Kontokorrentkredit 10 %. Was ist sinnvoll?",
      ["Mit Skonto zahlen und notfalls den Kontokorrentkredit nutzen", "Immer erst am Zahlungsziel zahlen",
       "Einen langfristigen Bankkredit aufnehmen", "Gar nicht zahlen, bis gemahnt wird"], 1,
      "Der entgangene Skonto ist teurer als der Bankzins. Deshalb Skonto ziehen, auch wenn dafür das Konto kurz überzogen wird."),
    q("Wann tritt Zahlungsverzug spätestens ein, wenn nichts anderes vereinbart ist?",
      ["30 Tage nach Fälligkeit und Zugang der Rechnung", "Sofort mit Zugang der Rechnung", "Nach der dritten Mahnung", "Nach 90 Tagen"], 2,
      "§ 286 Abs. 3 BGB; bei Verbrauchern nur, wenn die Rechnung darauf hinweist. Mahnung oder Kalendertermin können ihn früher auslösen."),
    q("Was bedeutet ein Eigentumsvorbehalt bei einer Lieferung auf Ziel?",
      ["Die Ware gehört dem Käufer erst nach vollständiger Zahlung", "Der Käufer darf die Ware nicht benutzen",
       "Der Lieferant muss Skonto gewähren", "Die Ware ist sofort Eigentum des Käufers"], 1,
      "§ 449 BGB: Der Lieferant bleibt bis zur vollständigen Zahlung Eigentümer und kann die Ware nach Rücktritt herausverlangen."),
]

KARTEN = [
    ("Was ist ein Disagio?",
     "Ein Abschlag bei der Auszahlung: Du bekommst weniger, zahlst aber den vollen Nennbetrag zurück. 10.000 € mit 5 % Disagio: Auszahlung 9.500 €, Rückzahlung 10.000 €."),
    ("Nominalzins oder Effektivzins?",
     "Nominalzins: vereinbarter Zins auf den Darlehensbetrag. Effektivzins: rechnet Disagio, Gebühren und Auszahlung ein. Überschlag: (Zinsen + Disagio : Laufzeit) × 100 : Darlehensbetrag (genauer : Auszahlungsbetrag)."),
    ("Die drei Rückzahlungsarten",
     "Fälligkeitsdarlehen: laufend Zinsen, am Ende alles. Abzahlungsdarlehen: gleiche Tilgung, sinkende Rate. Annuitätendarlehen: gleiche Rate, Zinsanteil sinkt, Tilgung steigt."),
    ("Kreditfähigkeit und Kreditwürdigkeit",
     "Kreditfähigkeit: Kann der Vertrag wirksam geschlossen werden (Geschäftsfähigkeit, bei GmbH Vertretung durch den Geschäftsführer)? Kreditwürdigkeit: Ist mit Rückzahlung zu rechnen (Jahresabschluss, BWA, Liquiditätsplan)?"),
    ("Kreditsicherheiten",
     "Personalsicherheit: Bürgschaft (schriftlich, § 766 BGB). Realsicherheiten: Eigentumsvorbehalt, Sicherungsübereignung, Pfandrecht, Grundschuld, Hypothek."),
    ("Kontokorrentkredit",
     "Überziehen des Girokontos bis zur Kreditlinie, Gutschriften mindern den Saldo, keine festen Raten. Zinsen = Kapital × Zinssatz × Tage : 36.000. Teuer, aber flexibel; nur für kurze Engpässe."),
    ("Lieferantenkredit: Was kostet er?",
     "Der entgangene Skonto. Überschlag: Skontosatz × 360 : (Zahlungsziel − Skontofrist). Bei 2 % in 10 Tagen, 30 Tage netto: 2 × 360 : 20 = 36 % im Jahr."),
    ("Skonto und Vorsteuer",
     "Wird mit Skonto gezahlt, sinkt das Entgelt und damit auch die Vorsteuer (§ 17 Abs. 1 UStG). Beispiel: Brutto 5.950 €, Skonto brutto 119 €, die Vorsteuer sinkt um 19 €."),
]

if __name__ == "__main__":
    sys.exit(eintragen(LF, QUIZ, KARTEN))
