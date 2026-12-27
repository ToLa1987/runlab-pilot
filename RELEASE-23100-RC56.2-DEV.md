# Fitness-Lab V2.31.00-RC56.2-DEV – Erweiterung Einzeltraining
**Entwicklungsversion, nicht produktiv bereitgestellt.** Basis RC55.5; Daten aus RC56.1.

## Implementiert
- Sechs zusätzliche Einzelübungen KP-007 bis KP-012 (insgesamt 12 Einzelübungen).
- Wiederverwendbare Katalog-/Phasensteuerung kickplatz-solo.js, keine externe Bibliothek oder Cloud.
- Bestehendes Kickplatz-Akkordeon und Sicherheits-/Aufwärmdialog; für neue Übungen konkreter Textaufbau, drei Schritte, Materialbedingungen. Keine Material-Vorabfrage.
- Standard 8 Minuten Hauptteil, 40/20 s Bewegungs-/Pausenintervall bzw. bei seitlicher Koordination 30/30 s. Aufwärmen separat. Alle Werte fachlich/praxisbezogen noch zu bestätigen.
- Kompakte Sprachkommandos und passende sichtbare Kurztexte; deterministische sichere Cue-Reihenfolge.
- Bestehende Ergebnisoberfläche, Speicherung in bestehender Historie (neue Datensätze zusätzlich mit exerciseId und players). Keine automatische Treffer- oder Leistungsmessung. Wiederaufnahme mit gespeicherter Phase und ohne doppeltes Signal.
- Ursprüngliche sechs Programme behalten Reihenfolge, Dauer, Kommandos, Medien und historische Speicherstruktur; neue Funktionen greifen nur auf neue Indizes. Versionsmetadaten und Service-Worker-Cache ausdrücklich DEV.

## Noch nicht implementiert
Neue Zeichnungen/Animationen (RC56.7), Mehrspieler- und Wettbewerbsmodus, flexible Hauptteildauer und manuelle Leistungswertung. Neue Übungen deshalb aktuell mit Textaufbau und ohne Live-Grafik.
Kein produktiver Rollout vor visueller und fachlicher Freigabe. Chromium-Datei fehlt im Testsystem, Smartphone-/Browser-Praxistest offen.

## Prüfung
Vergleich RC55.5: 273/355 Testdateien bestanden; RC56.2-DEV: 274/356, keine neuen Fehler (82 Altprüfungen/Timeouts).
Neue DOM-Modellprüfung: sechs neue Übungen, 12 Karten, Phasenübergang, Pause, Wiederaufnahme in Erholungsphase, Ende und Datenformat. Vorhandene RC55.3–55.5 Tests bestanden. Keine echte Messung auf dem Spielfeld.

## Weiter
RC56.3 – neue Partnerübungen und Teilnehmerauswahl auf Basis des Datenmodells. Bestehende RC55.5 bleibt unverändert verfügbar.
