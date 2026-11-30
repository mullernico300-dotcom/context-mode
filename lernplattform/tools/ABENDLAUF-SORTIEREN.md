# Abendlauf: nicht zugeordnete Dateien sortieren

Beim Hochladen erkennt die App Lernfeld und Thema kostenlos über Stichworte (`js/erkennen.js`).
Was sie nicht sicher erkennt (Fotos, Scans, PDFs mit nichtssagendem Namen), legt sie im Fach
„Noch nicht zugeordnet“ ab. Diese Dateien sortiert der Abendlauf.

## Welche Dateien

Sammlung `files` der Artefakt-Datenbank, Dokumente mit `sortedBy == "auto-offen"`
(`subjectId` ist `unsortiert`, `topicId` ist `null`). Mit `ArtifactData` `query` und
`where: [["sortedBy", "==", "auto-offen"]]` holen. Gibt es keine, endet der Lauf sofort ohne Modellaufruf.

## Ablauf je Datei

1. Datei lesen: `Artifact` `action: "read"` mit `path` = `assetId` (die Datei wird lokal gespeichert), dann Text, PDF oder Foto lesen.
2. Zuordnen mit **Haiku 5.5** (siehe Modellwahl in `CLAUDE.md`):
   - Fach: eines der Fächer mit `bereich` leer oder `lernfeld` aus der Sammlung `subjects`. **Nie** Seminar oder Zeitung.
   - Thema: ein vorhandenes Thema des Fachs (Sammlung `topics`, `subjectId`). Passt keines, ein neues Thema anlegen.
   - Passt kein Lernfeld sicher, die Datei unverändert lassen und `sortedBy` auf `"abendlauf-unklar"` setzen, damit sie nicht jede Nacht neu geprüft wird.
3. Benennen: `<Thema> – <Kurzbeschreibung>.<Endung>` (sachlich, ohne Namen von Personen). Der alte Name bleibt in `originalName`.
4. Eintragen (Schreibzugriff, mit `if_version` der zuvor gelesenen Datei):
   - `files/<id>`: `update` mit `subjectId`, `topicId`, `name`, `sortedBy: "abendlauf"`, `pruefen: true`.
   - Neues Thema: `topics` `set` mit `subjectId`, `name`, `created`, `auto: true`, `pruefen: true`.
   - Gibt es für das Lernfeld noch kein Fach (z. B. LF 10), eines mit `name: "LF 10"`, `bereich: "lernfeld"`, `color` des Lernfelds anlegen.
5. Die Datei im Speicher (`assetId`) wird **nie** gelöscht oder ersetzt.

Danach läuft die bisherige Arbeit weiter: Lernübersicht ergänzen (siehe `CLAUDE.md`).
Die Besitzerin bzw. der Besitzer sieht in der App „automatisch zugeordnet“ und bestätigt mit ✓ oder löscht die Datei.

## Regeln

- Nur der Besitzer lädt hoch; der Lauf ändert nur Zuordnung und Namen.
- Aus Seminaren und der Zeitung entsteht nichts für Aufgaben, Fragen oder Videos.
- Höchstens 10 Dateien je Lauf. Vor einem größeren Lauf Tokens schätzen und nachfragen.
- Persönliche Angaben (Namen, Adressen) kommen nicht in Dateinamen oder Themen.

## Felder der Dateien (Sammlung `files`)

| Feld | Bedeutung |
| --- | --- |
| `sortedBy` | `manual` (von Hand), `auto` (App, Stichworte), `auto-offen` (wartet), `abendlauf`, `abendlauf-unklar` |
| `pruefen` | `true`, solange die automatische Zuordnung nicht bestätigt wurde |
| `originalName` | Dateiname beim Hochladen |
| `erkannt` | Grund der App-Erkennung (`Lernfeld im Namen`, `Fach im Namen`, `Stichworte`) |
