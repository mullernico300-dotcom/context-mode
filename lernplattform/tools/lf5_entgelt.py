#!/usr/bin/env python3
"""LF 5: Thema „Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung“ aus der Lösung zu Lernjob 1 bis 3
(Unterlagen, hochgeladen 04.12.2026) in js/data.js eintragen. Beträge werden unten per assert nachgerechnet.
Aufruf: python3 tools/lf5_entgelt.py   (idempotent: ein zweiter Lauf ändert nichts)"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from fragen_lib import q, eur  # noqa: E402

DATA = Path(__file__).resolve().parent.parent / "js" / "data.js"
G = "Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung"


def r2(x):
    return round(x + 1e-9, 2)


# ---- Rechenkontrollen (Werte aus der Aufgabe, November 2025) ----
# Jessie Mayers: 23 Jahre, kinderlos, Brutto 3.600, LSt 428,75, KiSt 38,58 (9 %, auf Cent abgerundet)
assert int(428.75 * 0.09 * 100) / 100 == 38.58
jm = {"kv": r2(3600 * .0875), "pv": r2(3600 * .024), "rv": r2(3600 * .093), "av": r2(3600 * .013)}
assert jm == {"kv": 315.0, "pv": 86.4, "rv": 334.8, "av": 46.8}
jm_sv = r2(sum(jm.values())); assert jm_sv == 783.0
jm_st = r2(428.75 + 38.58); assert jm_st == 467.33
jm_netto = r2(3600 - jm_st - jm_sv); assert jm_netto == 2349.67
jm_ag = r2(3600 * .0875 + 3600 * .018 + 3600 * .093 + 3600 * .013); assert jm_ag == 761.40
assert r2(jm_sv + jm_ag) == 1544.40
# Marcello Ricoh: StKl III, 2 Kinder (15, 18), Brutto 4.000, LSt 210, keine KiSt
mr = {"kv": r2(4000 * .0875), "pv": r2(4000 * .0155), "rv": r2(4000 * .093), "av": r2(4000 * .013)}
assert mr == {"kv": 350.0, "pv": 62.0, "rv": 372.0, "av": 52.0}
mr_sv = r2(sum(mr.values())); assert mr_sv == 836.0
mr_netto = r2(4000 - 210 - mr_sv); assert mr_netto == 2954.0
mr_ag = r2(4000 * (.0875 + .018 + .093 + .013)); assert mr_ag == 846.0
assert r2(mr_sv + mr_ag) == 1682.0 and r2(jm_ag + mr_ag) == 1607.40

PARAGRAFEN = [
    ("§ 19 EStG, § 2 LStDV", "Arbeitslohn ist alles, was ein Arbeitnehmer für seine Arbeit bekommt: Gehalt, Zulagen und Sachbezüge. Davon gehen Steuern und Sozialversicherung ab."),
    ("§ 14 SGB IV", "Arbeitsentgelt in der Sozialversicherung sind alle laufenden und einmaligen Einnahmen aus der Beschäftigung. Steuerfreie oder beitragsfreie Teile können dazu führen, dass Steuer-Brutto und SV-Brutto verschieden hoch sind."),
    ("§§ 38, 38a, 39b EStG", "Der Arbeitgeber behält die Lohnsteuer vom Lohn ein. Ihre Höhe hängt vom Brutto und der Steuerklasse ab. In Steuerklasse III ist sie wegen des Splittingtarifs deutlich niedriger als in Klasse I."),
    ("§§ 3, 4 SolzG", "Solidaritätszuschlag fällt erst an, wenn die Lohnsteuer über der Freigrenze liegt. Im Monat waren das 2025 1.662,50 € Lohnsteuer in Steuerklasse I und 3.325 € in Steuerklasse III. Normale Gehälter zahlen deshalb meist keinen Soli."),
    ("§ 51a EStG, Kirchensteuergesetz des Landes", "Kirchensteuer zahlen nur Kirchenmitglieder. In Niedersachsen beträgt sie 9 % der Lohnsteuer; der Betrag wird auf volle Cent abgerundet."),
    ("§ 108 GewO", "Der Arbeitnehmer bekommt eine Abrechnung in Textform. Sie zeigt Brutto, die einzelnen Abzüge und den Auszahlungsbetrag."),
    ("§ 249 SGB V, § 58 SGB XI, § 168 SGB VI, § 346 SGB III", "Der Arbeitgeberanteil ist in KV (inkl. halbem Zusatzbeitrag), RV und AV genauso hoch wie der Arbeitnehmeranteil. In der PV zahlt der Arbeitgeber immer 1,8 % (außer in Sachsen): Den Kinderlosenzuschlag trägt nur der Arbeitnehmer, den Kinderabschlag bekommt nur der Arbeitnehmer."),
    ("§ 3 Nr. 62 EStG", "Der gesetzliche Arbeitgeberanteil zur Sozialversicherung ist steuerfrei. Er steht nicht im Brutto, ist aber für den Betrieb zusätzlicher Personalaufwand."),
    ("§ 41a EStG", "Lohn- und Kirchensteuer meldet der Arbeitgeber bis zum 10. des Folgemonats an und führt sie ans Finanzamt ab (bei monatlicher Anmeldung)."),
    ("§ 4 Abs. 4 EStG", "Bruttogehalt und Arbeitgeberanteil sind Betriebsausgaben. Der gesamte Personalaufwand eines Arbeitnehmers ist also Brutto plus Arbeitgeberanteil."),
    ("Verrechnungsmethode (SKR 03 / SKR 04)", "Gebucht wird über Verrechnungskonten: 1. SV-Vorauszahlung: 1759 (3759) an Bank. 2. Gehälter 4120 (6020) an Lohn- und Gehaltsverrechnung 1755 (3790). 3. 1755 an Verbindlichkeiten Lohn- und Kirchensteuer 1741 (3730). 4. 1755 an 1759 (AN-Anteil SV). 5. Gesetzliche soziale Aufwendungen 4130 (6110) an 1759 (AG-Anteil). 6. 1755 an Verbindlichkeiten Lohn und Gehalt 1740 (3720). 7. Netto: 1740 an Bank. 8. Steuern: 1741 an Bank. Am Ende sind 1755, 1759, 1740 und 1741 ausgeglichen."),
]

LOESUNGEN = [
    {"titel": "Lernjob 1 a): Berechnungsschema der Entgeltabrechnung",
     "aufgabe": "Notieren Sie das Berechnungsschema für Entgeltabrechnungen (nur die Begriffe in der richtigen Reihenfolge).",
     "loesung": "- Bruttogehalt / Bruttolohn\n- + sonstige Bezüge (Zulagen, Sachbezüge, VWL-Zuschuss des Arbeitgebers)\n- = steuer- und sozialversicherungspflichtiges Brutto\n- − Lohnsteuer, − Solidaritätszuschlag, − Kirchensteuer\n- − Kranken-, Pflege-, Renten- und Arbeitslosenversicherung (Arbeitnehmeranteile)\n- = Nettoentgelt\n- +/− sonstige Bezüge und Abzüge (VWL-Sparrate, Vorschuss, Sachbezüge)\n- = Auszahlungsbetrag",
     "hinweis": "Bereits erhaltene Sachbezüge stehen im Brutto und werden beim Auszahlungsbetrag wieder abgezogen."},
    {"titel": "Lernjob 1 b): Entgeltabrechnung Jessie Mayers (November 2025)",
     "aufgabe": "Jessie Mayers, 23 Jahre, ledig, keine Kinder. Brutto 3.600 €, Lohnsteuer 428,75 €, Kirchensteuer 38,58 €, Zusatzbeitrag 2,9 %. Erstellen Sie die Entgeltabrechnung.",
     "loesung": f"- Brutto {eur(3600)}\n- − Lohnsteuer {eur(428.75)}, − Soli 0,00 € (unter der Freigrenze), − Kirchensteuer {eur(38.58)} = Steuern {eur(jm_st)}\n- − KV 3.600 € × 8,75 % = {eur(jm['kv'])}\n- − PV 3.600 € × 2,4 % (1,8 % + 0,6 % Kinderlosenzuschlag) = {eur(jm['pv'])}\n- − RV 3.600 € × 9,3 % = {eur(jm['rv'])}\n- − AV 3.600 € × 1,3 % = {eur(jm['av'])}\n- = SV gesamt {eur(jm_sv)}\n- **Netto = Auszahlung {eur(jm_netto)}**",
     "hinweis": "Jessie hat das 23. Lebensjahr vollendet und ist kinderlos, deshalb zahlt sie den PV-Zuschlag. Die Bemessungsgrenzen 2025 (KV/PV 5.512,50 €, RV/AV 8.050 €) sind nicht erreicht."},
    {"titel": "Lernjob 1 b): Entgeltabrechnung Marcello Ricoh (November 2025)",
     "aufgabe": "Marcello Ricoh, 40 Jahre, verheiratet, Steuerklasse III, zwei Kinder (15 und 18). Brutto 4.000 €, Lohnsteuer 210 €, keine Kirchensteuer, Zusatzbeitrag 2,9 %. Erstellen Sie die Entgeltabrechnung.",
     "loesung": f"- Brutto {eur(4000)}\n- − Lohnsteuer {eur(210)}, Soli und Kirchensteuer 0,00 €\n- − KV 4.000 € × 8,75 % = {eur(mr['kv'])}\n- − PV 4.000 € × 1,55 % (1,8 % − 0,25 % für das zweite Kind) = {eur(mr['pv'])}\n- − RV 4.000 € × 9,3 % = {eur(mr['rv'])}\n- − AV 4.000 € × 1,3 % = {eur(mr['av'])}\n- = SV gesamt {eur(mr_sv)}\n- **Netto = Auszahlung {eur(mr_netto)}**",
     "hinweis": "Beide Kinder sind unter 25, also gilt ab dem zweiten Kind der Abschlag von 0,25 Prozentpunkten. Die Lohnsteuer ist trotz höherem Brutto niedriger, weil Klasse III den Splittingtarif berücksichtigt."},
    {"titel": "Lernjob 2: Arbeitgeberanteil zur Sozialversicherung",
     "aufgabe": "Berechnen Sie den Arbeitgeberanteil für Jessie Mayers und Marcello Ricoh und den Arbeitgeberanteil gesamt.",
     "loesung": f"- Mayers: KV {eur(315)} + PV 3.600 € × 1,8 % = {eur(64.8)} + RV {eur(334.8)} + AV {eur(46.8)} = **{eur(jm_ag)}**\n- Ricoh: KV {eur(350)} + PV 4.000 € × 1,8 % = {eur(72)} + RV {eur(372)} + AV {eur(52)} = **{eur(mr_ag)}**\n- Gesamt: {eur(jm_ag)} + {eur(mr_ag)} = **{eur(jm_ag + mr_ag)}**",
     "hinweis": "Der AG-Anteil weicht nur in der PV vom AN-Anteil ab: Zuschlag und Kinderabschlag betreffen allein den Arbeitnehmer. Umlagen (U1, U2, U3) waren nicht gefragt."},
    {"titel": "Lernjob 3: Buchungen Jessie Mayers (Verrechnungsmethode)",
     "aufgabe": "Buchen Sie die Entgeltabrechnung von Jessie Mayers mit der Verrechnungsmethode einschließlich der Zahlungen (SKR 03, in Klammern SKR 04).",
     "loesung": f"- 1. bis 26.11.: Voraussichtliche Beitragsschuld SV 1759 (3759) an Bank 1200 (1800) {eur(jm_sv + jm_ag)}\n- 2. Gehälter 4120 (6020) an Lohn- und Gehaltsverrechnung 1755 (3790) {eur(3600)}\n- 3. 1755 (3790) an Verbindlichkeiten Lohn- und Kirchensteuer 1741 (3730) {eur(jm_st)}\n- 4. 1755 (3790) an 1759 (3759) {eur(jm_sv)} (AN-Anteil)\n- 5. Gesetzliche soziale Aufwendungen 4130 (6110) an 1759 (3759) {eur(jm_ag)} (AG-Anteil)\n- 6. 1755 (3790) an Verbindlichkeiten Lohn und Gehalt 1740 (3720) {eur(jm_netto)}\n- 7. 1740 (3720) an Bank {eur(jm_netto)}\n- 8. bis 10.12.: 1741 (3730) an Bank {eur(jm_st)}",
     "hinweis": f"Für Marcello Ricoh genauso: Vorauszahlung {eur(mr_sv + mr_ag)}, Steuern {eur(210)}, AN-Anteil {eur(mr_sv)}, AG-Anteil {eur(mr_ag)}, Netto {eur(mr_netto)}. Kontrolle: Aufwand = Brutto + AG-Anteil; 1755, 1759, 1740 und 1741 sind am Ende ausgeglichen. Der 26.11.2025 war der drittletzte Bankarbeitstag im November."},
]

INFO = {
    "ueberblick": "Die Entgeltabrechnung führt vom Brutto zum Auszahlungsbetrag: Brutto minus Lohnsteuer, Soli und Kirchensteuer minus Arbeitnehmeranteile zur KV, PV, RV und AV ergibt das Netto; danach kommen sonstige Abzüge wie VWL oder Vorschuss. Den Arbeitgeberanteil zahlt der Betrieb zusätzlich, er ist steuerfrei und Personalaufwand. Gebucht wird meist mit der Verrechnungsmethode über das Konto Lohn- und Gehaltsverrechnung.",
    "achten": [
        "1. Erst die Steuern abziehen (Lohnsteuer, Soli nur über der Freigrenze, Kirchensteuer nur für Mitglieder).",
        "2. SV-Zweige einzeln rechnen und auf Cent runden: KV 7,3 % + halber Zusatzbeitrag, PV nach Alter und Kinderzahl, RV 9,3 %, AV 1,3 %.",
        "3. Beitragsbemessungsgrenzen prüfen, bevor du rechnest.",
        "4. Arbeitgeberanteil getrennt rechnen: in der PV immer 1,8 % (außer Sachsen).",
        "5. Buchen: Vorauszahlung SV (1759 an Bank), Brutto an 1755, Steuern und AN-Anteil aus 1755 heraus, AG-Anteil 4130 an 1759, Netto über 1740 an Bank, Steuern über 1741 an Bank.",
    ],
    "fallen": [
        "Kinderlosenzuschlag und Kinderabschlag gelten nur für den Arbeitnehmer; der AG-Anteil zur PV bleibt 1,8 %.",
        "Der Kinderlosenzuschlag gilt erst nach Vollendung des 23. Lebensjahres; der Kinderabschlag nur für Kinder unter 25 und erst ab dem zweiten Kind.",
        "Der AG-Anteil steht nicht im Brutto und nicht auf der Abrechnung als Abzug – er ist zusätzlicher Aufwand (4130/6110).",
        "Die SV-Beiträge sind schon am drittletzten Bankarbeitstag des laufenden Monats fällig, die Lohnsteuer erst am 10. des Folgemonats.",
        "Die Aufgabe rechnet mit Werten 2025 (BBG KV/PV 5.512,50 €, RV/AV 8.050 €). Für 2026 gelten 5.812,50 € und 8.450 €; die Beitragssätze sind gleich.",
    ],
    "pruefung": "hoch",
    "pruefungText": "Entgeltabrechnung mit Buchung ist ein Standardteil der Abschlussprüfung im Bereich „Finanzbuchhaltungen, Entgeltabrechnungen und Jahresabschlüsse“ (§ 15 StFachAngAusbV): Netto berechnen, AG-Anteil ermitteln und die Buchungssätze bilden.",
    "quelle": "Unterlagen (Lösung Entgeltabrechnung Lernjob 1 bis 3)",
    "loesungen": LOESUNGEN,
}

QUIZ = [
    q("Was kommt im Berechnungsschema direkt nach dem Abzug von Steuern und Sozialversicherung?",
      ["Das Nettoentgelt", "Der Auszahlungsbetrag", "Das sozialversicherungspflichtige Brutto", "Der Arbeitgeberanteil"], 1,
      "Brutto − Steuern − AN-Anteile SV = Nettoentgelt. Erst danach kommen sonstige Abzüge wie VWL oder Vorschuss, dann der Auszahlungsbetrag."),
    q("Jessie (23, kinderlos) verdient 3.600 € brutto. Wie hoch ist ihr Arbeitnehmeranteil zur Pflegeversicherung?",
      [eur(86.4), eur(64.8), eur(55.8), eur(108.0)], 2,
      "1,8 % + 0,6 % Kinderlosenzuschlag = 2,4 %; 3.600 € × 2,4 % = 86,40 €. Den Zuschlag zahlt sie allein (§ 58 Abs. 1 SGB XI)."),
    q("Wie hoch ist der Arbeitgeberanteil zur Pflegeversicherung bei 3.600 € Brutto für eine kinderlose 23-Jährige (nicht in Sachsen)?",
      [eur(64.8), eur(86.4), eur(43.2), eur(75.6)], 2,
      "Der Arbeitgeber zahlt immer 1,8 %: 3.600 € × 1,8 % = 64,80 €. Der Zuschlag von 0,6 % betrifft nur den Arbeitnehmer."),
    q("Marcello hat zwei Kinder (15 und 18). Welcher PV-Satz gilt für seinen Arbeitnehmeranteil?",
      ["1,55 %", "1,8 %", "1,30 %", "2,4 %"], 2,
      "Ab dem zweiten Kind unter 25 sinkt der AN-Anteil um 0,25 Prozentpunkte je Kind: 1,8 % − 0,25 % = 1,55 % (§ 55 Abs. 3 SGB XI)."),
    q("Wie wird der Arbeitgeberanteil zur Sozialversicherung gebucht (SKR 03)?",
      ["Gesetzliche soziale Aufwendungen 4130 an Voraussichtliche Beitragsschuld SV 1759",
       "Gehälter 4120 an Lohn- und Gehaltsverrechnung 1755",
       "Lohn- und Gehaltsverrechnung 1755 an Voraussichtliche Beitragsschuld SV 1759",
       "Voraussichtliche Beitragsschuld SV 1759 an Bank 1200"], 2,
      "Der AG-Anteil ist zusätzlicher Aufwand: 4130 (6110) an 1759 (3759). 1755 an 1759 ist dagegen der Arbeitnehmeranteil."),
    q("Wann muss der Arbeitgeber die SV-Beiträge für November 2025 spätestens zahlen?",
      ["Am 26.11.2025, dem drittletzten Bankarbeitstag", "Am 10.12.2025", "Am 15.12.2025", "Am 30.11.2025"], 2,
      "SV-Beiträge sind am drittletzten Bankarbeitstag des Beschäftigungsmonats fällig (§ 23 Abs. 1 SGB IV). Die Lohnsteuer folgt bis zum 10. des Folgemonats (§ 41a EStG)."),
    q("Ist der gesetzliche Arbeitgeberanteil zur Sozialversicherung beim Arbeitnehmer steuerpflichtig?",
      ["Nein, er ist steuerfrei nach § 3 Nr. 62 EStG", "Ja, er gehört zum Arbeitslohn", "Nur der Anteil zur Rentenversicherung", "Nur über der Beitragsbemessungsgrenze"], 2,
      "Der gesetzliche AG-Anteil ist steuerfrei (§ 3 Nr. 62 EStG). Für den Betrieb ist er trotzdem Betriebsausgabe."),
]

KARTEN = [
    {"vorne": "Berechnungsschema der Entgeltabrechnung?", "hinten": "Brutto (+ sonstige Bezüge) − Lohnsteuer − Soli − Kirchensteuer − AN-Anteile KV, PV, RV, AV = Netto; +/− sonstige Bezüge und Abzüge = Auszahlungsbetrag."},
    {"vorne": "Worin unterscheiden sich AN- und AG-Anteil zur Sozialversicherung?", "hinten": "KV (inkl. halbem Zusatzbeitrag), RV und AV gleich hoch. PV: AG immer 1,8 % (außer Sachsen); Kinderlosenzuschlag zahlt nur der AN, den Kinderabschlag bekommt nur der AN."},
    {"vorne": "Buchungen bei der Verrechnungsmethode (SKR 03)?", "hinten": "1759 an Bank (SV-Vorauszahlung) · 4120 an 1755 (Brutto) · 1755 an 1741 (Steuern) · 1755 an 1759 (AN-Anteil) · 4130 an 1759 (AG-Anteil) · 1755 an 1740 (Netto) · 1740 an Bank · 1741 an Bank."},
    {"vorne": "Wie hoch ist der Personalaufwand für einen Arbeitnehmer?", "hinten": "Bruttogehalt + Arbeitgeberanteil zur Sozialversicherung (beides Betriebsausgaben, § 4 Abs. 4 EStG). Bei Jessie Mayers: 3.600 € + 761,40 € = 4.361,40 €."},
    {"vorne": "Fälligkeit SV-Beiträge und Lohnsteuer?", "hinten": "SV: drittletzter Bankarbeitstag des Beschäftigungsmonats (§ 23 SGB IV). Lohn- und Kirchensteuer: Anmeldung und Zahlung bis zum 10. des Folgemonats (§ 41a EStG)."},
]
assert r2(3600 + jm_ag) == 4361.40


def main():
    s = DATA.read_text(encoding="utf-8")
    kopf_ende = s.index("window.LERN_DATEN = ") + len("window.LERN_DATEN = ")
    d = json.loads(s[kopf_ende:].rstrip()[:-1])
    lf = next(x for x in d["lernfelder"] if x["id"] == "lf5")
    if any(p["gruppe"] == G for p in lf["paragrafen"]):
        print("lf5: Thema schon vorhanden – nichts geändert")
        return
    lf["paragrafen"] += [{"gruppe": G, "ref": r, "text": t} for r, t in PARAGRAFEN]
    lf.setdefault("themenInfo", {})[G] = INFO
    lf["quiz"] += QUIZ
    lf["karten"] += KARTEN
    DATA.write_text(s[:kopf_ende] + json.dumps(d, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    print(f"lf5: {len(PARAGRAFEN)} Paragrafen, {len(LOESUNGEN)} Musterlösungen, {len(QUIZ)} Quizfragen, {len(KARTEN)} Karten eingetragen")


if __name__ == "__main__":
    main()
