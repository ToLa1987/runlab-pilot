# Fitness-Lab V0.99.5 – gemeinsamer Live-Test

## 0. Vorbereitung am PC
- Nur Testdaten verwenden. Bestehende App-Daten im Profil sichern, sofern die Sicherungsfunktion bereits installiert ist. Alte App-Daten nicht löschen.
- Im bestehenden Repository `git status` und `git remote -v` prüfen. Bei ungesicherten Änderungen zunächst stoppen.
- ZIP separat entpacken. App-Dateien in das bestehende Repository kopieren, `.git` und die bestehende `cloud-config.js` erhalten. Keine privaten Schlüssel eintragen. Keine pauschale Löschung des Repositorys.
- `git add -A`, `git diff --cached --stat`, `git status` prüfen. Erst dann `git commit -m "Fitness-Lab V0.99.5 Live-Test"` und `git push`.
- HTTPS-Deployment abwarten. Alle alten App-Fenster schließen, online erneut öffnen. Version V0.99.5 prüfen. Bei alter Version nicht Browserdaten löschen.

## 1. Erster Test (iPhone, ohne Cloud)
1. App öffnen, Intro beobachten; erneut öffnen und Intro antippen.
2. Startseite, Training, Fortschritt, Profil öffnen. Keine Anmeldung erforderlich.
3. Tagestraining vorbereiten, Sicherheitsbestätigung lesen. Nur beschwerdefrei und in sicherer Umgebung trainieren. Für reine Bedienprüfung Timer ohne körperliche Belastung testen und Testeinträge kennzeichnen.
4. Erste Station starten, pausieren, fortsetzen. App kurz verlassen: Pause prüfen. Training abbrechen; danach separat einen vollständigen Testdurchlauf durchführen.
5. Fortschritt prüfen: genau ein Abschluss für den vollständigen Durchlauf; Abbruch nicht als Abschluss zählen. Tatsächliche Gesamtdauer notieren.
6. Ergebnis melden: Gerät/iOS, sichtbare Version, Schritt, erwartet/tatsächlich, ggf. Screenshot ohne persönliche Daten.

## 2. Weitere Testblöcke
- Offline nach vollständigem Online-Laden, Sprachansagen, Bilder, Wiederholungszähler, Sicherung und Wiederherstellung auf Testgerät.
- GPS auf bekannter sicherer Strecke, begleitet, Bildschirm aktiv; keine Hintergrundaufzeichnung voraussetzen.
- Android separat testen.
- Cloud zuletzt mit künstlichen Konten und Testprojekt; Rollen, Kontowechsel, Aufgaben, Datenminimierung prüfen. Keine echten Kinderdaten.
- Fachliche und datenschutzrechtliche Freigabe separat vor regulärem Jugendbetrieb.

## Fehlerprotokoll
`BT-ID | Gerät/OS | Version | Schritte | Soll | Ist | reproduzierbar | Schweregrad`.
P0-Fehler (Datenverlust, unzulässiger Zugriff, gefährliche Anweisung, nicht kontrollierbarer Trainingsablauf): Test stoppen, beheben und erneut prüfen. Alle 26 Prüfpunkte in BETA-TESTPLAN.tsv sind zunächst offen. V1.00 erst nach Freigabe.
