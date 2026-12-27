# Fitness-Lab V2.31.00-RC58.6-DEV
Basis: RC58.1-DEV, 27.12.2026. Zusammenführung RC58.2–RC58.6.

## RC58.2 – Startseite und Navigation
- Bei Weiterleitung vom selbst gewählten Fitnessmix in einen passenden vorbereiteten Zirkel führt Zurück zur ursprünglichen Mixansicht (Auswahl und Dauer bleiben im aktuellen DOM erhalten). Keine neue Datenablage.
- Beim Eintritt in die Programmwahl und nach Abschluss werden temporäre Vorschau-/Rücksprungzustände zurückgesetzt. Normale Vorschau klappt die Auswahl ein und stellt sie bei Zurück oder nicht mehr passendem Programm wieder her. Laufende Trainings bleiben von Navigationsänderungen ausgeschlossen.
- Explizite Typen für dynamische Menü-/Zurück-/Trainingsbuttons. Standardtabstruktur unverändert.

## RC58.3 – Trainings- und Ergebnisansichten
- Lauf-/Kombi-/Fußballergebnis: Kennzahlengitter wächst mit der tatsächlichen Anzahl der Kennzahlen statt fest auf vier Plätze begrenzt zu bleiben. Zwei Spalten bleiben bestehen; zusätzliche Zeilen können wachsen. Lange Beschriftungen dürfen umbrechen.
- Einheitliche Zeitangabe für echte Minuten:Sekunden-Zähler (min:s); Distanz-, Tempo-, Geschwindigkeits- und andere Einheiten sowie numerische Resultate bleiben erhalten.
- Statusmeldungen im gemeinsamen Ergebnisheader als Status gekennzeichnet; dekorative Kennzahlen-Icons für Screenreader ausgeblendet. Keine Änderung an Ergebnisberechnung, Speicherung oder Feedback.

## RC58.4 – Text und Bedienung
- Sechs Startseiten-Untertexte kürzer und handlungsorientierter. Ziele, Menüs und Verzweigungen bleiben bestehen. Namens- und Kartenbuttons dürfen umbrechen; sichtbare Tastaturfokusmarkierung.
- Bestehende ausführliche Anleitungen, Sicherheits-, Datenschutz- und Ergebnisinformationen bleiben erhalten.

## RC58.5 – Sprachcoach
- Hörprobe unterscheidet stummgeschalteten Coach, fehlende Sprachschnittstelle und abgelehnte Sprachausgabe von einem angenommenen Start.
- Status zur verfügbaren deutschen Stimmzahl bzw. fehlenden gespeicherten Stimme ist direkt sichtbar (nicht hinter erweiterten Optionen). Beim Verlassen der Einstellungen wird eine noch laufende Hörprobe im Leerlauf gestoppt.
- Systemstandard B bleibt unverändert: de-DE, .95, pitch 1; vorhandene Benutzerwahl und lokale Stimmpräferenz bleiben erhalten. Keine kostenpflichtige TTS, keine neue Stimme und keine Zusage, dass iOS eine andere Stimme bereitstellt. Keine Änderung der eigentlichen Trainingsansagen.

## RC58.6 – Gesamtstand
Versions- und Cache-Kennung aktualisiert. Automatisierte Regression und statischer Quellcodecheck; tatsächliche Smartphone-/Browserdarstellung und akustische Stimmqualität sind weiterhin offen.
