# Fitness-Lab V2.31.00-RC26 – geführte Läufe
Basis: Fitness-Lab V2.31.00-RC25. Datum: 18.12.2026.

## Umsetzung
- Einheitliche Programmkarten mit ruhiger Umrandung, Dauer, Nutzen und kompakter Belastungsempfehlung. Empfehlungen und Auswahlregeln bleiben unverändert.
- Trainingsvorschau: Uhr vor Dauer; Symbole für Aufwärmen, Hauptteil, Abschluss; Chevron statt Plus/Minus; kompaktere aufgeklappte Abschnitte. Nur eine Zurück-Schaltfläche und „Weiter“ zur GPS-Vorschau. Von dort führt Zurück zur Trainingsvorschau.
- Geführter Lauf und Kombitraining: Programmtitel vor kompakter Live-Phasenkarte mit Abschnitt, laufender Zeit/Distanz, Bewegungsanweisung, nächstem Abschnitt und Fortschrittsbalken. Balken zeigt Abschnittsfortschritt (gleich gewichtete Abschnitte, aktuelle Phase anteilig), nicht verstrichene Gesamtzeit.
- Pocket-Modus: dieselben Phaseninformationen live gespiegelt, zusätzlich zu bestehenden 2×2-Kennzahlen und monochromer Karte; bestehende Entsperrung durch 3 Sekunden Halten bleibt unverändert. Freier Lauf erhält keine Phasenkarte.
- Bei vorzeitig beendetem geführten Lauf unter 60 Sekunden entfällt die allgemeine Motivationszeile im Ergebnis. Speicherung, Abschlussstatus und Sprachausgabe bleiben unverändert.
- Sichtbare Version und Service-Worker-Cache auf RC26 aktualisiert.

## Versionsgrenze
Keine Änderungen an RunPrograms, Pilot.Engine, Trainingsdauer, Stufenlogik, GPS-Erfassung, Trainingsdatenschema, Verlauf, Sicherheitshinweisen oder SmartCoach-Berechnungen. Lediglich UI/Navigation sowie die oben beschriebenen Ausgabefelder wurden angepasst.

## Prüfung
- Alle 337 vorhandenen CJS-Testdateien auf RC25 und RC26 ausgeführt: jeweils 317 erfolgreich, dieselben 20 vorhandenen Fehler; keine zusätzlichen fehlschlagenden Testdateien.
- Zwei Navigationstests wurden an den bewusst geänderten Rückweg angepasst und um Prüfung des Rückwegs zur Vorschau ergänzt.
- Erweiterte GPS-Lifecycle-Prüfung: Phasenname und Fortschritt nach Wiederherstellung; erfolgreich.
- Neuer Test guided-display-rc26-test.cjs: Vorschau, Live-Phasenstruktur, Pocket-Spiegelung für Zeit- und Distanzphasen, Ausblendung beim freien Lauf, kurze Abbrüche; erfolgreich.
- Syntaxprüfung der geänderten JavaScript-Dateien und HTML-ID-Eindeutigkeit: erfolgreich.
- Browser-Praxistest nicht möglich: installiertes Chromium-Startskript verweist auf fehlende Browser-Binärdatei. Daher noch keine visuelle Abnahme, kein echtes Smartphone-/Safari-/GPS-Experiment.

## Bereits in RC25 fehlschlagende Testdateien
- alpha-test.cjs
- circuit-lifecycle-test.cjs
- evaluation-22323-test.cjs
- evaluation-22424-test.cjs
- evaluation-22433-test.cjs
- evaluation-2801-test.cjs
- gps-preview-22355-test.cjs
- header-version-23004-test.cjs
- live-controls-22985-test.cjs
- live-icons-22983-test.cjs
- live-route-lifecycle-test.cjs
- navigation-22351-test.cjs
- rc-test.cjs
- reaction-resume-23009-test.cjs
- reaction-start-22999-test.cjs
- release-2500-test.cjs
- restored-run-startup-test.cjs
- run-menu-22440-test.cjs
- usability-21814-test.cjs
- voice-finish-224261-test.cjs
