# Fitness-Lab V2.31.00-RC56.3-DEV – Partnertraining
Entwicklungsstand auf Basis RC56.2-DEV. Keine produktive Veröffentlichung.

## Implementiert
- Zweispaltige Teilnehmerauswahl „Allein“ und „Zu zweit“; 12 Einzelübungen und 8 Partnerübungen, insgesamt 20.
- Acht Partnerprogramme KP-013 bis KP-020 aus Katalog RC56.1, mit Materialbedingungen, Aufbau, Rollen und drei Schritten im bestehenden Akkordeon.
- Standard 10 Minuten je Partnerprogramm (Arbeits-/Pausenintervalle enthalten); separates Aufwärmen. Bei asymmetrischen Rollen Wechsel pro Runde: A und B haben je fünf Durchgänge. Symmetrische Übungen wechseln bei jedem Pass bzw. parallel; zwei Kontakte wechselt den Fuß rundenweise.
- Gemeinsamer Sprachcoach gibt Arbeitskommandos, Pause und bei asymmetrischen Programmen Rollenwechsel/Zuordnung aus; nur ein Smartphone. Zeit und ausgegebene Signale statt erfundener Leistungswerte.
- Pause, Abbruch, Wiederaufnahme und Ergebnis über bestehende Kickplatz-Oberfläche. Historie enthält stabile exerciseId und players:2. Bestehende 12 Einzelprogramme bleiben verfügbar; Datenmodell und Speicherformat kompatibel.
- Version und Offline-Cache auf RC56.3-DEV aktualisiert.

## Prüfung
357 Testdateien ausgeführt; 275 bestanden, 82 bestehende Nichtbestehen/Timeouts (8 s pro Datei). Vergleich RC56.2-DEV: 274/356 bestanden; keine neuen Fehlschläge.
Neue DOM-Modellprüfung: Auswahl 12/8 Karten, alle acht Partnerprogramme, Phasengrenzen, symmetrische Zeitverteilung bei Rollenwechseln, Pause, Wiederaufnahme und Ergebnisdaten. Sechs Solo-Testfälle und frühere Kickplatz-Prüfungen ebenfalls bestanden.
Realer Smartphone-/Browser-Praxistest weiterhin offen (Chromium nicht verfügbar). Keine Endfreigabe von Trainingsbelastung, Medien oder Wettbewerb.

## Offen
RC56.4: zu dritt und viert. RC56.5: optionale Wettbewerbswertung; bei den betreffenden Partnerübungen ist aktuell nur normales Training mit Zeit-/Signalstatistik verfügbar. RC56.6: flexible Dauer mit fairer Rollenverteilung. RC56.7: neue Grafiken/Animationen und Sprachcoach-Abnahme; neue Programme derzeit mit Textaufbau ohne Live-Grafik.
