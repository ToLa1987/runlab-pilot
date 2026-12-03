# Medienintegration V2.09.7
40 vorläufige Bilder, 80 Blanko-Vorlagen, eine vorläufige Pilotanimation FIT-015. Keine endgültige Bildfreigabe.
1. Freigegebene Bilder als fitness/FIT-001.webp usw. ablegen (Original-PNG separat aufbewahren).
2. Bewegungssequenzen als stumme MP4 (H.264 empfohlen) oder WebM unter fitness/animations/FIT-001.mp4 usw. ablegen. Einzelbildfolgen vorab in ein Video umwandeln.
3. IDs der tatsächlich freigegebenen Bilder in media-approval.json unter images eintragen. Animationen explizit mit ID und Pfad eintragen. Der bestehende Pilot ist ein vorläufiger Eintrag, keine Qualitätsfreigabe.
4. node media-release.cjs prüft die Liste ohne Änderungen. node media-release.cjs --apply aktualisiert Bildfreigaben, Videoregister und Offline-Cache-Liste. Nur vorhandene Dateien werden registriert; keine automatische inhaltliche Freigabe.
5. Versionsnummer und Cache-Version erhöhen, Tests an neue Medienbelegung anpassen und ausführen. Smartphone, Offline-Wiedergabe, Speicherbedarf und Bild-/Text-/Bewegungsabgleich prüfen.
Keine Änderung an Trainingsdaten oder Navigation. Bestehende Blankos bleiben als Dateien erhalten. Das Werkzeug ist lokal für die Paketproduktion, kein neues App-Menü. Es prüft Dateinamen und Existenz, nicht Bildinhalt, Codec oder Bewegungsqualität.
