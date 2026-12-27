# Fitness-Lab – RC57.2-DEV: Kickplatz Designpilot
27.12.2026 · V2.31.00-RC57.2-DEV
Ausgangsstand: RC57.1-DEV (372/372).

## Änderungen
- Alle 36 bestehenden Kickplatz-Angebote (12 allein, jeweils 8 für zwei, drei und vier Personen) erhalten visuelle Auswahlkarten in einem zweispaltigen Raster. Titel, Schwerpunkt und Standarddauer; Materialdetails nicht mehr in der geschlossenen Karte.
- Thumbnails folgen den bereits vorhandenen Übungsdiagrammen. Kleine Beschriftungen/Legende werden im Thumbnail ausgeblendet, Spielerbuchstaben bleiben. Die vollständige Grafik mit bisheriger Legende erscheint in der aufgeklappten Karte. Keine animierten Thumbnails.
- Geöffnete Karte nimmt die volle Breite ein. Material, Aufbau/Rollen, vorhandene drei Handlungsschritte als nummerierte visuelle Blöcke und die weitere Vorbereitung bleiben zugänglich. Die bestehenden Animationssteuerungen (30 neuere Übungen) bleiben optional.
- Statischer Übungsaufbau im aktiven Hauptteil auch bei den 30 neueren Übungen sichtbar. Bei Aufwärmen, Pause, Erholungspause der neueren Übungen und Verlängerungsentscheidung ausgeblendet. Keine dynamische Änderung der Anweisungen oder Rollen.
- Layout ausschließlich im Kickplatz-Modul angepasst. Die übrigen App-Designs bleiben unverändert. Trainingslogik, Warm-up, Start-/Sicherheitsdialog, Dauerwahl, Wettbewerb, Ergebnisse, Sprachcoach und Datenkeys nicht verändert.
- HTML-Versionsstand und Cache-Präfix aktualisiert.
- Zusätzlich eigenständige HTML-Designvorschau mit derselben Katalog-/Bildkartenlogik, ohne Trainingsstart oder Datenspeicherung. Vorschau dient nur zur Designentscheidung, nicht zur App-Nutzung.

## Tests
373/373 automatisierte Testdateien bestanden. Neuer Test: rc572-kickplatz-visual-test.cjs prüft alle 36 Karten (Titel, SVG, Material, Fokus, Dauer, 3 Schritte, auf/zu, Teilnehmerfilter), keine verschachtelte Animation in Thumbnail, Live-Grafik bei Hauptteil und ausgeblendet bei Aufwärmen/Pause/Intervallpause. Bestehende 372 Testdateien unverändert und bestanden. Node-Syntaxprüfung der beiden Vorschau-Skripte bestanden.
Ergebnisse.tsv enthält jede Testdatei, logs/ die Ausgaben. Die tatsächliche Darstellung in Safari/Chromium ist noch nicht geprüft, da die Browser-Binärdatei weiterhin fehlt. Die Diagramme sind vorhandene schematische Skizzen, nicht erneut sportfachlich validiert; Bewegungsablauf und individuelle Bildsequenzen sind das folgende Arbeitspaket. Keine Freigabe der endgültigen visuellen Gestaltung.

## Ziel der nächsten Stufe RC57.3
Mit der Nutzer-Rückmeldung zur Kartenanordnung die doppelte Vorbereitung reduzieren, Materialien stärker mit Symbolen darstellen, Aufbauschritte und die drei Handlungsschritte bei Bedarf sprachlich kürzen (sicherheitsrelevante Informationen erhalten). Anschließend RC57.4: individuelle Bildfolgen/Animationen auf fachliche Richtigkeit prüfen und überarbeiten. Kein automatischer Trainingsstart aus der Designvorschau.
