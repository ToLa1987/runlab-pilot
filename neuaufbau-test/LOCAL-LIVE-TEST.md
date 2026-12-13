# Fitness-Lab V1.01.0 – Local Test
Nur persönliche Testversion, keine Freigabe für die Mannschaft. Keine Cloud-Konfiguration nötig.

## Installation
1. Bestehende Trainingsdaten in Profil > Daten & Hilfe exportieren.
2. ZIP entpacken und Inhalte in das bestehende Repository runlab-pilot kopieren (nicht den .git-Ordner löschen). GitHub Pages muss weiterhin denselben Pfad verwenden.
3. In PowerShell im Repository: `git add -A`, `git status`, `git commit -m "Fitness-Lab V1.01.0 Local Test"`, `git push`.
4. Nach erfolgreichem Pages-Deployment Safari öffnen. Alle App-Fenster schließen und erneut öffnen, damit der neue Service Worker aktiv wird. Versionsanzeige kontrollieren. Safari: Teilen > Zum Home-Bildschirm.

## Praxistest
- Startanimation antippen; vier Hauptmenüs öffnen.
- Tagestraining starten; Timer, Sprachansage, alle vier Bewertungen prüfen; Training abschließen und Verlauf prüfen.
- Zusatztraining starten, App schließen, wieder öffnen und fortsetzen.
- Profil > Daten & Hilfe: Offline-Dateien prüfen; nach vollständigem Cache Flugmodus aktivieren und App erneut öffnen.
- Sicherung exportieren; Import zunächst nur mit Testdaten prüfen.
- GPS im Freien mit Berechtigung und aktivem Bildschirm testen; keine Hintergrundaufzeichnung voraussetzen.
- Fehlende Bilder sind erwartbar; 19 vorläufige Zuordnungen, keine final freigegebene Bibliothek.

## Grenzen
Keine echte Geräteprüfung in der Entwicklungsumgebung. Öffentliche GitHub Pages sind nicht zugangsgeschützt. Keine Weitergabe an die Mannschaft vor Datenschutz- und sportfachlicher Prüfung. Alte Quellmodule bleiben teilweise erhalten; Cloud-Anmeldung und Cloud-Übertragung werden nicht geladen.
