# Fitness-Lab V2.04.0 – LIVE TEST 01

Diese Anleitung hat Vorrang vor älteren Installationsanleitungen im Archiv. Keine Veröffentlichung, kein GitHub-Push, keine Cloud-Anmeldung. Nur persönliche Testdaten verwenden.

## Windows
1. ZIP in einen neuen Ordner entpacken. Bestehende Installation nicht überschreiben. Falls vorhanden, alte Trainingsdaten zuvor exportieren.
2. PowerShell im entpackten Ordner öffnen (dort liegt index.html).
3. `py -m http.server 8080 --bind 127.0.0.1` ausführen (Python 3 erforderlich; alternativ `python` statt `py`).
4. Im Browser http://localhost:8080 öffnen. Nicht index.html per Doppelklick öffnen. Serverfenster geöffnet lassen. Zum Beenden Strg+C.
5. Für Offline-Tests zunächst online laden und auf vollständigen Cache warten. localhost erlaubt Service Worker. Bei Versionswechsel alle App-Tabs schließen und neu öffnen. Keine Browserdaten löschen.

## iPhone
Für einen vollständigen PWA-/GPS-/Offline-Test ist eine vertrauenswürdige HTTPS-Adresse erforderlich. Der lokale PC-Server ist absichtlich nur auf dem PC erreichbar. Eine private HTTPS-Testbereitstellung stimmen wir separat ab; GitHub Pages wird nicht automatisch veröffentlicht. HTTP über die LAN-IP reicht nicht für einen vollständigen Test. Daten auf unterschiedlichen Origins/Geräten sind getrennt. Nach Bereitstellung: Safari öffnen, Teilen > Zum Home-Bildschirm, starten, Version prüfen.

## Testablauf
Zuerst Bedienung ohne körperliche Belastung testen. Nur beschwerdefrei trainieren, bei Schmerzen abbrechen. Keine echten Kinderdaten. GPS nur draußen auf sicherer Strecke mit aktivem Bildschirm; keine Hintergrundaufzeichnung voraussetzen.
Die Datei LIVE-TEST-01-Protokoll.tsv enthält offene Prüfpunkte. Bei Datenverlust oder unsicherer Trainingsanweisung Test stoppen. Die 40 vorläufigen Bilder und 80 Blanko-Master sind beabsichtigt; Farblegende ausschließlich in Bildern. Finale Bilder erst nach dem Live-Test.
