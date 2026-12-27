# Fitness-Lab – RC57-DEV: technische Vorabnahme
27.12.2026 · V2.31.00-RC57-DEV

## Ergebnis
- Eingang: RC56.8.9-DEV, 369/369 automatisierte Testdateien bestanden.
- Ausgang: RC57-DEV, 371/371 automatisierte Testdateien bestanden (jede Testdatei kann mehrere Einzelassertionen enthalten).
- Zwei neue unabhängige Testdateien: rc57-shell-coherence-test.cjs und rc57-update-ui-lifecycle-test.cjs.
- Alle 120 MP4-Übungsvideos mit FFmpeg vollständig dekodiert (Video-Stream, -xerror; keine Dekodierungsfehler). Bildprüfung des Ausgangsstands: 120 WebP-Dateien lesbar, 1500 × 1500. Inhalt/Anatomie nicht visuell freigegeben.
- 368 vorgeladene Service-Worker-Asset-URLs, inklusive 120 Bildern und 120 Videos; bestehende Offline-Vollständigkeitsprüfung bestanden.

## Fehlerkorrektur: einheitlicher Versionsstand bei PWA-Updates
Bisher lieferte der aktive Service Worker bei Navigation online bevorzugt neues HTML und ersetzte dabei sein zwischengespeichertes HTML. Die zugehörigen JS- und CSS-Assets blieben aus seiner aktuell installierten Cache-Version. Das konnte bei einer Veröffentlichung eine Mischung verschiedener Versionen erzeugen. Korrektur: aktiver Worker liefert das installierte HTML bevorzugt aus eigenem Cache, bis über den bestehenden Updateablauf gewechselt wird. Bei fehlendem HTML wird ein Netzwerkersatz nur mit passender Versionskennung akzeptiert. Eine während der Veröffentlichung abweichende oder fehlende HTML-Version wird auch beim Installieren erkannt; nur der neue, nicht vollständig installierte Cache wird dann entfernt. Alte Version bleibt im simulierten Fall intakt. Die Prüfung kontrolliert die Versionskennung der HTML-Datei; sie garantiert nicht, dass bei fehlerhafter dateiweiser Veröffentlichung sämtliche Skripte passend ausgeliefert wurden.

Der bestehende Updateablauf bleibt bestehen (kein Neustart bei laufendem Training, auch pausiert; keine Aktivierung bei mehreren Ansichten). Neues RC57-Cache-Präfix und Versionsanzeige. Kein Änderung an Nutzer-Datenspeicherschlüsseln, keine automatische Datenlöschung oder neue Funktion. Hinweis: Der Übergang von einer älteren installierten Version muss auf dem echten iPhone separat geprüft werden; der ältere Worker enthält naturgemäß noch nicht die neue Korrektur.

## Testnachweise
- rc57-shell-coherence-test.cjs: Installationsablehnung bei abweichender Versionskennung, erfolgreiche Wiederholung, Navigation mit und ohne URL-Parameter, Offline-Fallback, Wiederherstellung fehlenden HTMLs mit übereinstimmender Version, keine Übernahme fremder Version.
- rc57-update-ui-lifecycle-test.cjs: tatsächlicher Update-UI-Quellcode mit kontrollierten Browserabhängigkeiten; blockierte Aktivierung bei pausierter Sitzung/aktiver Fitness/offenem Dialog/unsichtbarer Seite; Ablehnung und Timeout entsperren Bedienung; akzeptierte Aktivierung und Controllerwechsel führen zum Neustart nur bei freiem Zustand. Testdaten im LocalStorage-Modell bleiben bytegleich.
- Bestehende Tests für Installation, Offline-Status, Update-Scope und Datenerhalt wurden auf realistische Cache-HTML-Responses umgestellt; alle übrigen Prüfaussagen erhalten.
- Sechs Kickplatz-Testdateien akzeptieren jetzt höhere Release-Nummern ohne zwingend vorhandenen Unterversionsblock. Die eigentlichen Szenarien laufen unverändert.
- Vollständige Ergebnisliste und Logdateien des finalen Laufs sind beigefügt. video-decode.tsv enthält jeden der 120 Dekodierungsprozesse.
- Node v24.24.0, 8 parallele unabhängige Node-Prozesse, maximal 90 Sekunden je Testdatei.

## Offene praktische Prüfungen / Freigabe
Chromium ließ sich weiterhin nicht starten (ausführbare Datei fehlt). Kein echter Browser-Screenshot, keine reale iPhone-/Safari-/PWA-Visualisierung, kein realer GPS- oder Sprachcoach-Feldtest. Deshalb bleiben reale Darstellung, Navigation, Datenerhalt bei Update auf demselben Origin, Hintergrundverhalten und sportfachliche Freigabe offen. Die Liste RC57_Praxistest.md enthält priorisierte Schritte. Alle bisherigen sportfachlichen Einschränkungen bleiben unverändert. Technische Probeversion für Smartphone-Abnahme, keine produktive öffentliche Freigabe. Keine neuen Funktionen.

## Reproduktion
run.py im Verzeichnis mit App-Ordner base/ ausführen, z. B. python run.py regression.
Dateiaenderungen.tsv vergleicht den ausgelieferten App-Stand mit dem letzten RC56.8.9-DEV-ZIP.
