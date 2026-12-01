#!/usr/bin/env python3
"""Quizfragen und Karteikarten für Deutsch (Briefe und E-Mails in der Kanzlei, DIN 5008) – wird in js/data.js eingetragen.

Aufruf:  python3 tools/fragen_deu.py
In jeder Frage steht die RICHTIGE Antwort zuerst; fragen_lib.q() mischt sie fest an eine andere Stelle.
"""
import sys

from fragen_lib import eintragen, q

LF = "deu"

QUIZ = [
    q("Wie hoch ist der Briefkopf beim Geschäftsbrief nach DIN 5008, Form A?",
      ["27 mm", "45 mm", "32 mm", "50 mm"], 2,
      "Form A hat einen kleinen Briefkopf von 27 mm, Form B einen hohen von 45 mm."),
    q("Wie schreibst du den Betreff in einem Geschäftsbrief nach DIN 5008?",
      ["Ohne das Wort „Betreff“ und ohne Schlusspunkt", "Mit „Betreff:“ davor", "In Großbuchstaben mit Punkt", "Unterstrichen mit „Betr.“"], 1,
      "Der Betreff steht ohne Leitwort und ohne Punkt; davor stehen zwei Leerzeilen."),
    q("Wie steht die Grußformel richtig am Ende eines Briefes?",
      ["Mit freundlichen Grüßen", "Mit freundlichen Grüßen,", "Mit freundlichen Grüßen!", "mit freundlichen Grüßen."], 1,
      "Die Grußformel steht ohne Komma; nach der Anrede dagegen folgt ein Komma."),
    q("Wie viele Zeilen darf das Anschriftfeld höchstens haben?",
      ["6 Zeilen ohne Leerzeile", "4 Zeilen", "9 Zeilen", "Beliebig viele"], 2,
      "Das Anschriftfeld (85 × 45 mm) hat höchstens 6 Zeilen ohne Leerzeile."),
    q("Welche Schreibweise für einen Prozentsatz entspricht DIN 5008?",
      ["19 %", "19%", "19 v.H.%", "19-%"], 1,
      "Zwischen Zahl und Prozentzeichen steht ein Leerzeichen. Nur bei Ableitungen wie „19%ige“ fällt es weg."),
    q("Wie wird eine IBAN nach DIN 5008 geschrieben?",
      ["DE12 3456 7890 1234 5678 90", "DE1234567890123456789 0", "DE-12-3456-7890-1234-5678-90", "DE 12 34 56 78 90 12 34 56 78 90"], 2,
      "Die IBAN steht in Viererblöcken mit Leerzeichen."),
    q("Du schreibst eine E-Mail an mehrere Mandanten, die sich nicht kennen. Wohin gehören ihre Adressen?",
      ["In das Feld Bcc", "In das Feld An", "In das Feld Cc", "In die Betreffzeile"], 2,
      "Bei Bcc sehen die Empfänger die anderen Adressen nicht. Das schützt die Daten und die Verschwiegenheit (§ 57 StBerG)."),
    q("Was muss eine GmbH auf ihren Geschäftsbriefen und geschäftlichen E-Mails angeben?",
      ["Rechtsform, Sitz, Registergericht, Registernummer und alle Geschäftsführer", "Nur Name und Anschrift",
       "Nur die Steuernummer", "Nur den Geschäftsführer mit Unterschrift"], 3,
      "Die Pflichtangaben stehen in § 35a GmbHG und gelten auch für E-Mails."),
    q("Bei welcher Höhe liegt die Lochmarke auf einem DIN-A4-Geschäftsbrief?",
      ["148,5 mm", "105 mm", "87 mm", "210 mm"], 3,
      "Die Lochmarke liegt bei Form A und Form B immer bei 148,5 mm; die Falzmarken unterscheiden sich."),
    q("Welche Abkürzung ist nach DIN 5008 richtig geschrieben?",
      ["z. B.", "z.B.", "zB", "z.b."], 1,
      "Mehrteilige Abkürzungen erhalten ein Leerzeichen: z. B., d. h., u. a."),
    q("Ein Mandant schickt dir eine E-Mail mit drei Fragen. Wie antwortest du am besten?",
      ["Nummeriert, der Reihe nach, einfach und mit Rechtsgrundlage", "In einem langen Absatz ohne Gliederung",
       "Nur mit einem Verweis auf das Gesetz", "Telefonisch, schriftlich niemals"], 1,
      "Fragen nummeriert beantworten, Rechtsgrundlage nennen und für Weiteres ein Gespräch anbieten."),
    q("Wie verschickst du vertrauliche Unterlagen eines Mandanten per E-Mail?",
      ["Nur verschlüsselt", "Als normale E-Mail mit Cc an den Chef", "Gar nicht, nur per Fax", "Unverschlüsselt, wenn der Betreff „vertraulich“ lautet"], 2,
      "Steuerberater und ihre Mitarbeiter sind zur Verschwiegenheit verpflichtet, § 57 StBerG, § 203 StGB."),
]

KARTEN = [
    ("Form A und Form B nach DIN 5008",
     "Form A: Briefkopf 27 mm, Falzmarken 87 und 192 mm. Form B: Briefkopf 45 mm, Falzmarken 105 und 210 mm. Lochmarke immer 148,5 mm, linker Rand 25 mm."),
    ("Aufbau eines Geschäftsbriefs",
     "Briefkopf, Anschriftfeld (höchstens 6 Zeilen), Informationsblock mit Datum, Betreff, Anrede mit Komma, Text, Gruß ohne Komma, Firma und Unterschrift, Anlagen- und Verteilvermerk."),
    ("Betreff, Anrede und Absätze",
     "Betreff ohne das Wort „Betreff“ und ohne Punkt, davor 2 Leerzeilen. Nach der Anrede 1 Leerzeile, Absätze durch 1 Leerzeile getrennt."),
    ("An, Cc und Bcc",
     "An: Empfänger. Cc: zur Kenntnis, für alle sichtbar. Bcc: verdeckt, z. B. bei Empfängern, die sich nicht kennen. Der Betreff wird immer ausgefüllt."),
    ("Zahlen richtig schreiben",
     "Datum 2026-11-30 oder 30.11.2026, Uhrzeit 08:30 Uhr, Betrag 1.250,00 €, IBAN in Viererblöcken, Postfach in Zweiergruppen von rechts, Prozent mit Leerzeichen: 19 %."),
    ("Striche und Abkürzungen",
     "Bindestrich ohne Leerzeichen (USt-Voranmeldung), Strich für „bis“: 8–12 Uhr, Schrägstrich ohne Leerzeichen (2025/2026). Abkürzungen mit Leerzeichen: z. B., d. h."),
    ("Pflichtangaben auf Geschäftsbriefen",
     "e. K.: Firma, Rechtsformzusatz, Ort, Registergericht, HR-Nummer (§ 37a HGB). GmbH zusätzlich alle Geschäftsführer (§ 35a GmbHG). AG zusätzlich Vorstand und Aufsichtsratsvorsitz (§ 80 AktG). Gilt auch für E-Mails."),
    ("Terminbestätigung an einen Mandanten",
     "Datum, Uhrzeit und Ort nennen, die telefonische Vereinbarung bestätigen, an mitzubringende Unterlagen erinnern und um rechtzeitige Absage bitten. Unterschrift z. B. „i. A. M. Mustermann“."),
]

if __name__ == "__main__":
    sys.exit(eintragen(LF, QUIZ, KARTEN))
