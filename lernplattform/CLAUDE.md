# Projektnotizen Lernfeld-Trainer

Diese Datei wird bei jeder Sitzung gelesen. Sie hält die Entscheidungen zu Modellen und Kosten fest.

## Modellwahl (verbindlich für den Bau der Planung)

Ein Modell kann Claude nicht selbst wechseln. Der Nutzer stellt es mit `/model` ein. Wenn die aktuelle Sitzung nicht das passende Modell nutzt, weist Claude darauf hin, statt weiterzuarbeiten.

| Aufgabe | Kosten | Modell |
| --- | --- | --- |
| Stundenplan, Tests, Lernzeit, Tagesplan verteilen | 0 | kein Modell, normaler Code |
| Prüfen, ob neue Dateien da sind | 0 | kein Modell |
| Rechenwege und Beträge nachrechnen | 0 | kein Modell, Python-Skript |
| Stimme, Schnitt, Bilder der Videos | 0 | kein Modell, lokal |
| Mitschrift-Foto lesen und Thema zuordnen | mittel | Haiku 5.5 |
| Paragrafen in einfacher Sprache erklären | hoch | Sonnet 5.5 |
| Sprechtexte für Videos formulieren | hoch | Sonnet 5.5 |
| Aufgaben mit Lösung, einfache Fälle | hoch | Sonnet 5.5 |
| Aufgaben zu Steuer, Verjährung, Gesellschaftsrecht | sehr hoch | Opus 5.5 |
| Änderungen am App-Code, klein | hoch | Sonnet 5.5 |
| Änderungen am App-Code, Umbau | sehr hoch | Opus 5.5 |
| Gesamtprüfung eines Testpakets vor Veröffentlichung | sehr hoch | Fable 5.2 |

## Alle Fächer (Nutzerentscheidung 1.12.)

- Prüfungen, Ergänzungen (Quizfragen, Karten, Aufgaben, Nachlesen) und Berichte betreffen immer **alle** Fächer: LF 1 bis 3, LF 5, 6, 7, 8, 10, Sozialkunde, Deutsch und jedes neu hinzukommende Lernfeld, nicht nur einzelne.
- Ausgenommen sind die Seminare und die Steuerfachangestellten-Zeitung. Dafür gibt der Nutzer ausdrücklich Bescheid.

## Kostenregeln

- Tests und Videos entstehen nur für Themen, zu denen ein Test eingetragen wurde.
- Alte Videos bleiben erhalten.
- Der Abendlauf an Schultagen prüft zuerst, ob neue Mitschrift da ist. Ohne neue Dateien endet er sofort.
- Rechnen übernehmen Skripte, nicht das Modell.
- Vor dem Start eines größeren Laufs nennt Claude die geschätzten Tokens und fragt nach.

## Stand (18.11.)

- Planer gebaut (js/planer.js): Heute, Kalender (Schule/Arbeit je Tag, Woche kopieren), Stundenplan (45/90 Min, Pausen, Tag kopieren), Tests mit Lernplan, Noten mit Schnitt und Sicherung.
- Planer speichern (19.11.): In der Claude-App blieb der Browser-Speicher nicht erhalten. Jetzt: Knopf „💾 Speichern“ im Planer und im Wochenplan, Statuszeile, automatisches Speichern 1,5 s nach jeder Änderung und beim Verlassen. Kalender, Stundenplan, Fächer, Tests und Lernfortschritt liegen zusätzlich im eigenen Konto unter data/users/<id>/planer (nur die Person selbst sieht das, auch der Besitzer nicht); der neuere Stand (Feld `geaendert`) gewinnt. Noten bleiben wie entschieden nur auf dem Gerät. Wer per öffentlichem Link ohne Schreibrecht kommt, speichert nur im Browser.
- Unterlagen gebaut (js/unterlagen.js): Fächer, Themen, Dateien, Lernübersichten in der Artefakt-Datenbank (subjects, topics, files, summaries). Lesen: alle mit Link; schreiben/hochladen: nur Bearbeiter (Regeln write "admin", assets nur für Bearbeiter). Geprüft mit as_level view/interact.
- Lernregister übernommen (Seminare inzwischen als Nachlese-Ordner ergänzt): 6 Fächer, 13 Themen, 15 Dateien, 4 Lernübersichten. Das Lernregister selbst ist noch nicht gelöscht.
- Schulzeiten, Pausen, Fächer und Lehrkräfte stehen in js/schule.js. Die Datei wird nur im Artefakt veröffentlicht und ist per lernplattform/.gitignore vom Repository ausgeschlossen. Vorlage: js/schule.beispiel.js.
- Übersicht neu (18.11.): Startseite mit Wochenplan (Mo–Fr, Stunden des gewählten Tages, Tests, Lernaufgaben), Lernfeld zeigt zuerst Themen-Kacheln, jedes Thema hat eine eigene Seite (#thema-<lf>-<n>) mit Videos, Übungsaufgaben, Paragrafen und Karteikarten zum Thema. Ein Thema = Paragrafen-Gruppe gleichen Namens wie Aufgaben-Thema und Video-Titel. Untere Navigation auf dem Handy, Schriften Inter und Space Grotesk.
- Themen-Texte (18.11.): data.js hat je Lernfeld `themenInfo` (Überblick, Darauf achten, Typische Fallen, Prüfungsrelevanz hoch/mittel/gering mit Begründung). 23 Themen aus den Lernregister-Abschnitten übernommen, „Krankheit“ und „Schwerbehinderte Menschen“ neu geschrieben. Der Sonntagslauf darf `themenInfo` nicht löschen.
- Prüfungssimulator (18.11.): js/pruefung.js, Route #pruefung. Aufgabenbank js/pruefung-fragen.js wird aus tools/pruefung/fragen_zp.py und fragen_ap.py mit `python3 tools/pruefung/bau.py js/pruefung-fragen.js` erzeugt – nur die .py-Dateien ändern. Seit 1.12.: 60 Aufgaben Zwischenprüfung (§ 9: 24, § 10: 36) und 60 Abschlussprüfung (§ 14: 24, § 15: 20, § 17: 16) plus 2 Gesprächssimulationen (§ 16). Neue Aufgaben in tools/pruefung/fragen_zp2.py und fragen_ap2.py (Rechenkontrollen: `python3 tools/pruefung/pruefe_neu.py`). Hinweise je Aufgabe (zwei Stufen: einfach erklärt, dann Lösungsweg ohne Ergebnis) in tools/pruefung/hinweise.py; im Simulator per „💡 Hinweis anzeigen“, gespeichert im Lauf, in der Auswertung als Chip. Voreinstellung „Wie in der echten Prüfung“: je Bereich ein zufälliger Satz mit rund 100 Punkten (= Prüfungszeit). Keine Originalprüfungen übernehmen, nur angelehnt (Quelle je Aufgabe). Zeitlimit = Punkte × Bereichszeit / 100. Notenschlüssel 92/81/67/50/30. Pause-Knopf hält die Uhr an (Restzeit wird gespeichert); wer den Simulator verlässt oder die Seite schließt, unterbricht automatisch. Modus „Einzelne Aufgaben“ (#pruefung-aufgaben): Filter nach Prüfung, Bereich, Suche; eigener Speicherplatz `einzel`, damit eine offene ganze Prüfung erhalten bleibt; beste Punktzahl je Aufgabe in `erledigt`. Antworten, Selbstbewertung und Verlauf nur im localStorage (`lernplattform.pruefung.v1`). Jedes Jahr Rechtsstand prüfen (Pauschbeträge, Minijob-Grenze, Kindergeld).
- Seminare und Zeitung (18.11.): in der Datenbank als subjects mit Feld `bereich` ("seminar" bzw. "zeitung", Zeitung hat die id `zeitung`). Nur zum Nachlesen: keine Lernübersicht, keine Aufgaben, kein Lernfeld-Link. Der Abendlauf darf aus diesen Ordnern nichts erzeugen. Startseite verlinkt #unterlagen-seminare und #unterlagen-zeitung.
- Lernfeld 10 (19.11.): „Jahresabschlüsse erstellen und abschließen“ (lf10, ohne registerId) aus dem Skript und der Mitschrift eines Mitschülers (Lernsituationen 1–3 und ein Test). Inhalte nur in tools/lf10_daten.py pflegen und mit `python3 tools/lf10_daten.py` in js/data.js eintragen (Rechenkontrollen in pruefe()). 6 Themen, 68 Paragrafen, 31 Musterlösungen (themenInfo[...].loesungen, angezeigt als „Aufgaben aus dem Unterricht“ auf der Themenseite), 18 Quizfragen, 16 Karten, 12 Rätselwörter, 27 vertonte Übungsaufgaben. Neue Aufgaben eines Lernfelds vertonen: `NUR=lf10 python3 tools/make_tasks.py <arbeit> <stimme>` – die übrigen Aufgaben bleiben unverändert. Das Skript-PDF enthält Namen und eine Lehrkraft-Adresse, deshalb nicht hochgeladen. Lernsituationen 4–6 (Vorräte/Forderungen, nicht abziehbare BA, BWA) fehlen noch.
- Erklärvideos im NotebookLM-Stil (24.11.): tools/erklaervideo (Remotion 4.0.542, 1920×1080, 30 fps). Drehbuch skripte/<thema>.json → `python3 ton.py` (Piper, satzweise Zeitmarken) → `node render.cjs` (CHROME = Playwright-Headless-Shell). 10 Szenen-Typen, Grafiken erscheinen synchron zum Satz, Untertitel mit Wort-Hervorhebung. Rendern dauert ohne GPU lange (Probevideo 4:46 min ≈ 1 Stunde), kostet aber keine Tokens. Stimme: Piper (thorsten-high) – vom Nutzer im Hörvergleich gegen XTTS-v2 gewählt; XTTS nicht weiter verwenden. Plugins (Remotion, Motion Reel, video-shotcraft) kann nur der Nutzer installieren.
- Automatische Zuordnung beim Hochladen (30.11.): Im Upload-Formular steht „✨ Automatisch erkennen“ vorn. js/erkennen.js ordnet Lernfeld und Thema kostenlos über Stichworte zu (Dateiname, bei .txt/.md/.csv auch Inhalt; Lernfeldnummer im Namen entscheidet sofort). Dateien benennt die App sprechend (Kamera- und Scan-Namen werden zu „<Thema> – <Datum>“). Neue Themen aus Dateinamen sind mit `pruefen` markiert, ebenso jede automatische Zuordnung, bis der Besitzer mit ✓ bestätigt. Unklare Dateien und Fotos landen im Fach „Noch nicht zugeordnet“ (`bereich: "unsortiert"`, nur für Bearbeiter sichtbar) und warten auf den Abendlauf (Haiku): Ablauf und Felder in tools/ABENDLAUF-SORTIEREN.md. Seminare und Zeitung werden nie automatisch gewählt. Entschieden: kein Modellaufruf in der App (kein Recht „sample“, keine Tokens beim Hochladen). Fehlt für ein Lernfeld das Fach (z. B. LF 10), legt die App es an.
- Routine „Unterlagen in Lernfelder einarbeiten“ (täglich 15:15 und 19:15, Europe/Berlin, Modell Standard): liest neue Dateien (`eingearbeitet` fehlt), schreibt Paragrafen, themenInfo (Nachlesen), seit 1.12. auch je neuer oder erweiterter Gruppe 5–8 Quizfragen und 4–6 Karten, veröffentlicht `js/data.js` im Artefakt und setzt `eingearbeitet`. Sie überspringt Seminare, Zeitung, das Fach „Noch nicht zugeordnet“ (`bereich: "unsortiert"`) und Dateien mit `sortedBy` `auto-offen` oder `abendlauf-unklar`. Videos kommen aus der getrennten Routine (Mo, Mi, Fr 4:30). Wichtig: Die Routine ändert `js/data.js` nur im Artefakt, das Repository wird dadurch veraltet. Vor jeder Arbeit an `data.js` zuerst die veröffentlichte Fassung lesen und mit dem Repository abgleichen, nie blind überschreiben. `data.js` darf nach diesem Abgleich ohne Rückfrage veröffentlicht werden (Nutzerentscheidung 1.12.). Für Steuerthemen ist laut Modellwahl oben Opus vorgesehen; das Modell der Routine ist bisher nicht festgelegt.
- Eigene Quizfragen und Karten (1.12.): tools/fragen_lf5.py, fragen_lf6.py, fragen_lf7.py, fragen_lf8.py, fragen_sk.py, fragen_deu.py (gemeinsam: tools/fragen_lib.py; richtige Antwort zuerst schreiben, `q()` mischt die Stelle fest; Beträge per assert; `eintragen()` schreibt nur in leere Listen). Stand 1.12. (Fragen/Karten, eigene plus Routine): LF 2 16/15, LF 5 16/10, LF 6 15/10, LF 7 14/8, LF 8 32/23, LF 10 18/16, Sozialkunde 16/15, Deutsch 12/8, LF 1 und LF 3 je 10/10. Sie ergänzen die automatisch aus Paragrafen gebauten Fragen und Karten (`quizFuer`, `kartenFuer` in js/extras.js). Aufgaben mit Lösung für LF 5 (1.12.): 15 vertonte Aufgaben (5 zu den fünf Zweigen, 10 zu Beitragsberechnung mit Werten 2026 aus js/data.js) in tools/aufgaben_quelle.txt, vertont mit `NUR=lf5 python3 tools/make_tasks.py <arbeit> <stimme>`. Ändern sich Beitragssätze oder Grenzen, auch diese Aufgaben anpassen und neu vertonen. Ausspracheliste in tools/make_videos.py kennt jetzt SGB III bis XI und AAG. LF 5 Entgeltabrechnung (4.12.): Lösung Lernjob 1–3 eingearbeitet mit tools/lf5_entgelt.py (Gruppe „Entgeltabrechnung: Schema, Arbeitgeberanteil und Buchung“, 11 Paragrafen, 5 Musterlösungen, 7 Quizfragen, 5 Karten; Beträge per assert). Erklärvideos iPhone (2.12.): Das iPhone zeigte nur ein schwarzes Bild, weil Remotion `yuvj420p` (voller Farbbereich) schreibt. Alle Videos als `yuv420p` mit `-movflags +faststart` neu hochgeladen (720p, unter 20 MB je Datei); neue Videos vor dem Hochladen genauso umwandeln: `ffmpeg -i in.mp4 -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 22 -c:a aac -b:a 128k -movflags +faststart out.mp4`. Offen: sk-arbeitszeit-urlaub hat keine Quelldatei mehr und läuft noch im alten Format (neu rendern).
- Videoplan (1.12.): Keine Erklärvideos für Deutsch und Sozialkunde (zu klein), keine für Seminare und Zeitung. Am 1.12. selbst gebaut: lf8-euer (EÜR), lf7-lieferantenkredit, lf2-gewinnermittlung. Die Dashboard-Routine (Mo, Mi, Fr 4:30, Opus) arbeitet danach diese Liste ab: lf7 Kreditvertrag/Effektivzins, lf8 Freiberufler (§ 18), lf7 Kontokorrentkredit, lf8 Übung EÜR Schnittki, lf7 Kreditprüfung und Sicherheiten; danach wählt sie selbst (Prüfungsrelevanz hoch, neue Themen). Land- und Forstwirtschaft bewusst nicht. render.cjs kennt `PUBLIC_DIR` (nur Ton des aktuellen Videos einpacken, spart je Lauf rund 350 MB in /tmp). Neue Sitzung: `bash tools/erklaervideo/werkstatt/einrichten.sh`, dann `vorbereiten.sh <id>` und `rendern.sh <id>` (Anleitung in tools/erklaervideo/README.md, Abschnitt Werkstatt).
- Keine Browser-Dialoge (1.12.): `confirm()`, `alert()` und `prompt()` sind in Claude-Artefakten blockiert (confirm liefert sofort „nein“). Rückfragen immer auf der Seite bauen, z. B. `rueckfrage()` in js/pruefung.js oder der „Sicher?“-Knopf in Unterlagen. So war im Prüfungssimulator „Abgeben“ wirkungslos.
- Geplant, noch nicht gebaut: Prüfungsthemen-Liste des Besitzers (nur für ihn lesbar) und Inhalte in der Datenbank statt in festen Dateien, damit der Nachtlauf Aufgaben, Videos, Karten, Quiz und Rätsel für neue Themen und große neue Dateien ergänzen kann, ohne die Seite neu zu veröffentlichen. Tages-Training soll dann auch aus der Datenbank lesen.
- Offen: Abendlauf (Sonnet/medium) mit dem Nutzer abstimmen. Er läuft außerhalb der App und kann die lokalen Stundenpläne nicht lesen, deshalb braucht er die Schulende-Zeiten pro Wochentag vom Nutzer.

## Entscheidungen für die Planung (Stand 17.11.)

- **Dateien hochladen:** nur der Besitzer. Die Schreibrechte setzt das Artefakt auf dem Server durch. Beim Bau prüfen, wie sich das für jemanden mit reinem Link verhält.
- **Stundenplan:** wird von jedem per Handeingabe erstellt (Fächer, Wochentage, Schulwochen). Kein Foto-Auslesen, das spart Tokens und hält Fotos aus dem Dienst heraus. Der Plan bleibt pro Person, nicht sichtbar für andere.
- **Tests und Lernzeiten:** jeder trägt selbst ein, pro Person.
- **Noten:** jeder trägt selbst ein, nur auf dem eigenen Gerät gespeichert, nicht sichtbar für andere. Pro Fach ein Durchschnitt, daraus die Gesamtnote. Export/Import als Sicherung einbauen.
- **Modell:** vor Bau Sonnet oder Opus wählen (siehe Tabelle oben). Bei jedem Wechsel oder Unteragenten vorher Bescheid geben.
- **Bau:** erst mit neuen Tokens und nach Freigabe der Schultage, Startzeit des Abendlaufs und Mitschrift-Upload.

## Automatische Erklärvideos (Nutzerentscheidung 24.11., ersetzt die Test-Regel unten für Erklärvideos)

- Ein geplanter Lauf (im Dashboard des Nutzers) liefert jeden Tag ein Lernvideo ins Dashboard: montags, mittwochs und freitags ein neues Erklärvideo (3–5 Min., NotebookLM-Stil) zu einem Thema ohne Video, das zusätzlich auf der Themenseite der App erscheint (js/erklaervideos.js, videos/erklaer/ nur im Artefakt); an den anderen Tagen ein älteres Video zum Wiederholen. Prompt: tools/erklaervideo/ROUTINE-PROMPT.md.
- Die Startseite der App bekommt keinen eigenen Video-Bereich (Nutzerwunsch); Erklärvideos stehen nur auf den Themenseiten.
- Länge der Erklärvideos (Nutzerwunsch 24.11.): etwa 3:30 Minuten, also ungefähr 3:15 bis 3:45. Passt die Länge nach `ton.py` nicht, Sätze kürzen oder ergänzen und neu vertonen.
- Stil der Erklärvideos (Nutzerentscheidung 25.11.): immer Premium wie das Vorbild `skripte/lf8-gewinnverteilung.json` – Intro, Kapitelkarten, Quiz mit Countdown, Musik und Klänge (`klang.py`), Full HD (`BREITE=1920 python3 eintragen.py …`). Ablauf in tools/erklaervideo/README.md.
- Die Dashboard-Aufgabe „Dashboard Erklärvideos (Mo, Mi, Fr 4:30)“ holt das Werkzeug aus dem Lernfeld-Trainer-Artefakt (Dateien unter tools/erklaervideo/ und tools/make_videos.py). Nach Änderungen am Werkzeug diese Dateien dort neu veröffentlichen.

## Videos bei Tests (verbindlich)

- Wird ein Test eingetragen (z. B. „EStG, Geschenke, in 4 Tagen“), entsteht genau ein Erklärvideo zu diesem Thema: was der Begriff bedeutet und welche Paragrafen beachtet werden müssen.
- Gibt es zum Thema schon ein Video, wird es wiederverwendet. Es entsteht nichts Neues.
- Es entstehen keine Videos für Themen ohne Test.
- Alte Videos bleiben erhalten.

## Länge und Inhalt der Test-Videos (verbindlich)

- Test-Videos dauern 3 bis 5 Minuten. Die 2-Minuten-Grenze gilt nur noch für die Paragrafen-Videos.
- Jedes Test-Video erklärt das Thema mit Beispielaufgaben und zeigt die Lösungen mit Rechenweg und Paragrafen.
- Längere Videos kosten mehr Tokens (Text und Aufgaben), deshalb nur für eingetragene Tests.

## Stundenplan-Eingabe (Ergänzung)

- Der Stundenplan ändert sich nicht. Eingetragen wird er einmal, pro Person, von Hand.
- Schulwochen werden getrennt markiert. Der Plan gilt für alle markierten Schulwochen.
- Ein Knopf „Kopieren“ übernimmt einen Tag oder die ganze Woche in alle markierten Schulwochen, damit nichts doppelt eingetragen werden muss.
- Reine Eingabe ohne KI, also keine Tokens.

## Startzeit des Abendlaufs (entschieden)

- Der Lauf startet eine Minute nach Schulende des jeweiligen Tages, z. B. 14:41 Uhr bei Schulende 14:40 Uhr.
- Die Schulende-Zeit kommt aus dem Stundenplan. Sie kann an jedem Wochentag anders sein.
- An Tagen ohne Schule startet nichts.

## Mitschrift und Lernregister (entschieden)

- Für den Anfang liest der Abendlauf alle Inhalte aus dem Lernregister (Fächer, Themen, Dateien, Lernübersichten).
- Danach lädt der Nutzer die Dateien direkt in den Lernfeld-Trainer hoch. Das Lernregister wird dann nicht mehr gebraucht.
- Vor dem Abschalten des Lernregisters: alle Inhalte in den Lernfeld-Trainer übernehmen und prüfen, dass nichts fehlt.
