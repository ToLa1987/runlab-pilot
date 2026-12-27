# Fitness-Lab – RC56.8.5 bis RC56.8.9

Stand: 27.12.2026 · V2.31.00-RC56.8.9-DEV

## Ergebnis
369 von 369 automatisierten Testdateien mit Exitcode 0 (100 %). Ausgangsstand RC56.8.4: 366/368. Beide offenen Dateien vollständig ausgeführt; ein zusätzlicher Regressionstest hinzugefügt. Jede Datei kann mehrere Einzelassertionen beinhalten; die Zahlen zählen Dateien, nicht getrennte Prüffälle.

| Paket | Ergebnis |
|---|---|
| RC56.8.5 | Wiederaufnahme-/Speichertest und Wochenplan-/Progressionstest an aktuelle Oberfläche und rotierende Auswahl angepasst; frühere Prüfszenarien beibehalten. Beide bestanden. |
| RC56.8.6 | Manueller Trainingsstart: vorhandene adaptive Erholungshinweise in bestehenden Sicherheitsdialog übergeben; Tagesform sehr erschöpft analog. Abbrechen verhindert Start; keine automatische Dosissteigerung. Zeitbudget als maximale Dauer gekennzeichnet. |
| RC56.8.7 | Quellcode-/Medienprüfung: 120 JavaScript-Dateien Syntax OK, 120 WebP-Dateien lesbar (1500 × 1500), 120 MP4 mit gültigem Videostream. HTML: 351 IDs, keine doppelten IDs, 113 lokale Ressourcenreferenzen ohne fehlende Datei. Keine echte gerenderte visuelle Abnahme. |
| RC56.8.8 | Vorhandene Bedienungs-/Layout-/DOM-Modelltests bestanden. Browserstart technisch blockiert; Ausweichzugriff ebenfalls erfolglos. Reale Geräte-/Browserprüfungen bleiben offen. |
| RC56.8.9 | Vollständiger automatisierter Endlauf über 369 Testdateien bestanden; Gesamtstand erstellt. |

## Änderungen
- program-filter.js: manuelle Auswahl beibehalten, bei abweichender Erholungs-/Belastungsempfehlung sichtbaren Warnhinweis erzeugen.
- program-filter-ui.js, circuit-ui.js: Warnhinweis über bestehenden Sicherheitsdialog führen, doppelte native Bestätigung entfernen.
- adaptive-ui.js: bei sehr erschöpfter Tagesform Hinweis auf Erholung und bestehender Sicherheitsdialog vor explizitem Weitergehen.
- index.html: maximale Dauer klar benannt und DEV-Versionsstand aktualisiert; sw.js: Cache-Version angepasst.
- adaptive-resume-test.cjs: aktuelle Aufwärmwahl, Startbedienung und Wiederaufnahmezustände; Legacy-Snapshot-Test erhalten.
- clean-plan-test.cjs: deterministische Rotation, gültige tatsächliche IDs; Dosis-, Progressions- und Seitenwechselprüfungen erhalten.
- extra-flow-22441-test.cjs und kickplatz-group-rc564-test.cjs: aktuelle Dialogführung und Versionsassertion.
- rc5689-manual-recovery-test.cjs: neuer Test für sichere Weiterleitung, Abbruch, Bestätigung und reguläre Auswahl.

## Grenzen / Restpunkte
Realer Browser nicht ausführbar (Chromium-Binärdatei fehlt); lokaler Ausweichzugriff konnte die Testseite nicht erreichen. Deshalb keine Browser-Screenshots, keine tatsächlichen GPS-/TTS-/PWA-Feldtests. Medienprüfung bestätigt Dateiformat und technische Lesbarkeit bzw. Stream, nicht die anatomische oder visuelle Qualität jeder Bewegung. Keine sportmedizinische oder sportfachliche Endfreigabe. Die manuelle Auswahl bleibt grundsätzlich erlaubt und wird bei Erholungsbedarf durch den bestehenden Sicherheitsdialog begleitet. Kürzere Schnelligkeits-/Präventionspläne wurden nicht künstlich verlängert. Keine neuen Funktionen, keine öffentliche Bereitstellung. RC57 bleibt bis zur praktischen Nachprüfung offen.

## Reproduzierbarkeit
Node v24.24.0, alle im App-Wurzelverzeichnis vorhandenen *test.cjs (369), parallel in getrennten Node-Prozessen, je maximal 90 Sekunden. Ergebnisse.tsv und logs/ enthalten den letzten Lauf; audit.json enthält die Einzelprüfungen von HTML, JS und Medien. run.py und audit.py sind die verwendeten Prüfscripte (aus dem Arbeitsordner, der base/ enthält, starten). Die nach dem letzten Test hinzugefügte Release-Notiz ist reine Dokumentation.
