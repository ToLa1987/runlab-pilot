# Fitness-Lab – RC57.3-DEV: Kickplatz Übungsverständlichkeit
27.12.2026 · V2.31.00-RC57.3-DEV
Ausgangsstand: RC57.2-DEV (373/373).

## Umgesetzt
- Alle 36 Übungen erhalten drei kompakte Handlungsanweisungen. Die bisherigen vollständigen Anleitungen, Materialangaben, Sicherheitstexte (bei Katalogübungen separat hinterlegt) und Trainingsnutzen bleiben im Aufklappbereich „Genaue Anleitung & Hinweise“ vorhanden. Aufbau und Rollen bleiben sichtbar; Trainings- und Ansageinhalte unverändert.
- Materialchips mit eigenständigen Piktogrammen für Ball, Markierungen, Wand und Fläche. Mengen und Wandbedarf der 30 neueren Katalogübungen direkt aus ihren strukturierten Materialdaten. Sechs ältere Übungen anhand bisheriger Materialtexte. Keine zusätzlichen Materialanforderungen eingeführt.
- Die zweite Vorbereitungsseite ist entfallen. Dauerwahl, Wettbewerb und Start direkt in geöffneter Übung. Wertungsregeln bei aktivem Wettbewerb sichtbar. Die Wahl der Dauer schlägt weiterhin ausschließlich gültige Optionen vor.
- Der vollständige Sicherheits-/Aufwärmdialog vor Trainingsstart ist unverändert. Kein automatischer Trainingsstart und keine Änderung von Zeit-, Belastungs-, Ergebnis- oder Speicherlogik. Überschrift und Navigation der Trainingsansicht wechseln erst nach tatsächlichem Start.
- Unveränderte bestehende Übungsgrafiken: neue fachliche Sequenzen und Animationen sind nächstes Paket. Versionsnummer und Cache-Präfix aktualisiert.
- Separate eigenständige HTML-Vorschau mit derselben Auswahl und Vorbereitung, ohne tatsächlichen Start/Datenspeicherung.

## Testnachweis
374/374 automatisierte Testdateien bestanden. 9 bestehende DOM-Modell-Testdateien an die entfallene Navigation angepasst: keine Prüfung des alten „Weiter zum Trainingsablauf“-Buttons/der alten Überschrift mehr, stattdessen Prüfung der direkt integrierten Vorbereitung. Alle nachfolgenden Trainings-, Sicherheits-, Timer-, Wettbewerb-, Speicher- und Wiederaufnahmeassertionen erhalten.
Neuer Test rc573-kickplatz-preparation-test.cjs: 36 Übungen mit Materialchips, vollständigen Originalanweisungen, korrekten strukturierten Mengen, gültiger Dauerwahl, Wettbewerb ein/aus, Sicherheitsdialog und Abbruch ohne Start. Beide Skripte der Vorschau syntaktisch überprüft.
Ausführbare Browser-Binärdatei fehlt weiterhin: keine gerenderte Smartphone-/Safari-Abnahme und keine sportfachliche Endfreigabe. Die Übersicht und vorhandenen Ablaufbilder sind technisch, aber nicht visuell auf einem echten Gerät verifiziert.

## Nächster Schritt
RC57.4: individuelle Bildfolgen/Animationen für die 36 vorhandenen Übungen aus den tatsächlichen Übungsanleitungen entwickeln; Aufbau, Wege, Übergaben, Rollenwechsel und Bewegungsart fachlich abgleichen; keine neuen Trainingsprogramme. Danach übrige App-Bereiche wie Körperfitness, eigenes Training und Laufen/Kombitraining.
