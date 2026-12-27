# Fitness-Lab – RC57.1-DEV: Sprachcoach
27.12.2026 · V2.31.00-RC57.1-DEV

## Ausgangslage und Entscheidung
Referenz ist die vorhandene Vergleichsseite Fitness-Lab_Voice-Test.html (RC55.1). Nutzerfeedback: A (bisherige App-Automatik) und F (Anna ausdrücklich ausgewählt) klangen gleich; B–E waren deutlich flüssiger. B setzte ausschließlich de-DE, Sprechtempo 0,95 und Tonhöhe 1,00, ohne eine konkrete Stimme zuzuweisen. Das wird als Standard übernommen.
- Systemstandard (empfohlen): Browser wählt Stimme; Deutsch (de-DE), standardmäßig Tempo 95 % und Tonhöhe 100 %.
- Automatisch (bevorzugt lokal): bisherige lokale Präferenz als freiwillige Alternative, mit bisheriger Sortierung.
- Manuell ausgewählte deutsche Systemstimmen und vorhandene Tempo-/Tonhöheneinstellungen bleiben erhalten. Nicht verfügbare gespeicherte Stimmen fallen vorübergehend auf Systemstandard zurück; URI bleibt gespeichert. Wechsel zu „Systemstandard“ oder „Standardeinstellungen“ im Profil erforderlich, wenn zuvor Anna explizit gewählt wurde.
- Keine neue kostenpflichtige Schnittstelle, kein externer TTS-Anbieter integriert. Browser-/OS-Stimmen und Offline-Verfügbarkeit hängen vom Gerät ab.

## Änderungen
- voice-preferences.js: zentrale Auswahl des Systemstandards, optional lokale Automatik; explizite Stimme weiterhin möglich.
- fitness-voice.js, pilot-ui.js, app.js, redesign-nav.js: in normalen App-Sprachpfaden erfolgt die Auswahl einmal über den bestehenden SpeechCoordinator; kein vorgelagertes Erzwingen einer Systemstimme. Profil/Hörprobe nutzt denselben Pfad.
- Version und Service-Worker-Cache aktualisiert. Keine Änderung der bestehenden Speicherkeys, globalen Stummschaltung, Audio-Sicherheits- oder Prioritätslogik.
- Tests voice-preferences-test.cjs und voice-quality-22802-test.cjs an die geänderte Standardwahl angepasst; Tests für bisherige lokale Automatik und manuelle Wahl bleiben erhalten.
- Neu rc571-system-voice-test.cjs: konkrete B-Parameter, keine Voice-Abfrage im Standardmodus, zentrale Pfade Fitness/freies und geführtes Laufen/Hörprobe, manuelle Wahl, lokale Automatik, fehlende und wieder verfügbare Stimme, Stummschaltung.

## Regression
372 von 372 automatisierten Testdateien bestanden. Ergebnisse.tsv und Logs im Prüfarchiv. Keine realen akustischen Tests: Browser ausführbare Datei fehlt, keine tatsächliche iPhone-/Safari-Hörprobe. Hörqualität und tatsächliche Auswahl der Stimme durch das Betriebssystem sind nicht verifizierbar. Der neue Standard entspricht technisch Test B, nicht einer Garantie identischer Stimme auf allen Geräten. Die praktische Endabnahme RC57 bleibt offen.

## Smartphone-Hörprobe
Profil > Sprachcoach > Trainerstimme: Systemstandard (empfohlen) wählen; falls alte explizite Stimme gespeichert ist, „Standardeinstellungen“ unter „Erweiterte Einstellungen“ wählen (setzt auch Tempo/Tonhöhe zurück). Alternativ nur Systemstandard wählen, um eigene Reglerwerte zu behalten. Für direkten Vergleich 95 % Tempo, 100 % Tonhöhe. Hörprobe anhören; anschließend Fitness, geführtes Laufen und Reaktion vergleichen. Pause, Fortsetzen, Stummschaltung und Offline-Nutzung prüfen. Bei unbefriedigender Ausgabe zwischen Systemstandard, lokaler Automatik und vorhandenen expliziten Stimmen vergleichen. Kein Installieren von OS-Stimmen durch die App selbst.
