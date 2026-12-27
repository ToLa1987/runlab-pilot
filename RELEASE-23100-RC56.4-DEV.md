# Fitness-Lab V2.31.00-RC56.4-DEV – Gruppenübungen
Entwicklungsstand auf Basis RC56.3-DEV. Keine produktive Veröffentlichung.

## Implementiert
- Teilnehmerfilter Allein, Zu zweit, Zu dritt, Zu viert; 12/8/8/8 Übungen, insgesamt 36.
- 16 Gruppenübungen KP-021 bis KP-036 mit Materialbedingungen, Aufbau, Rollen und drei Schritten im bestehenden Akkordeon.
- Gruppenprogramme standardmäßig 10 Minuten Hauptteil inklusive Pausen. Fünf Programme mit festen rotierenden Rollen (KP-022/023/025/027/035) verwenden vorläufig 12 Minuten, damit jede Person dieselbe Einsatzzeit in jeder Rolle erhält. Drei Spieler je vier, vier Spieler je drei Runden pro Rolle. Aufwärmen separat.
- Rollenrotation über A/B/C/D; Spieler legen Buchstaben vor dem Start fest. Zielstationen bei Wahlkommandos als 1/2/3 statt A/B/C eindeutig benannt. Sprachcoach nennt Rollenwechsel und neue Zuordnung.
- Gemeinsame Zeit-/Signalsteuerung, Pause, Abbruch, Wiederaufnahme und Ergebnisdaten mit stabiler exerciseId und tatsächlicher Teilnehmerzahl. Keine automatische Ball-/Leistungsmessung.
- Unveränderte bestehende Einzel- und Partnerprogramme; Version und Offline-Cache auf RC56.4-DEV angepasst.

## Prüfung
358 Testdateien ausgeführt: 276 bestanden, 82 bestehende Nichtbestehen/Timeouts (8 s pro Datei). Vergleich RC56.3-DEV: 275/357 bestanden; keine neuen Fehlschläge.
Neue DOM-Modellprüfung: vier Teilnehmerfilter, alle 16 Gruppenprogramme, Rollenverteilung je Person, Arbeit/Pause, Wiederaufnahme und Ergebnisdaten. Vorherige sechs Solo- und acht Partnerabläufe ebenfalls bestanden.
Realer Smartphone-/Browser-Praxistest weiterhin offen (Chromium nicht verfügbar). Keine Endfreigabe der Bewegungsdarstellungen oder Belastung.

## Nächste Schritte
RC56.5: optionale Wettbewerbsauswertung, Team gegen Zeit/Bestwert, Spieler-/Teamduell mit manueller Eingabe; derzeit nur normales Training mit Zeit-/Signalstatistik. RC56.6: flexible Dauer mit fairer Rollenverteilung. RC56.7: neue Grafiken/Animationen und Sprachcoach-Abnahme; neue Programme derzeit mit Textaufbau ohne Live-Grafik. RC56.8: Integration und Qualitätssicherung. Produktiver Rollout erst nach visueller und fachlicher Freigabe.
