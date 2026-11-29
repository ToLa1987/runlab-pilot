# RunLab V0.1
Alle Dateien in ein GitHub-Repository oder Cloudflare Pages hochladen und über HTTPS öffnen. Lokal in VS Code z.B. mit `python -m http.server 8000` starten und localhost:8000 öffnen. Auf dem iPhone in Safari über Teilen > Zum Home-Bildschirm installieren. Android: Browser-Menü > App installieren. Test: GPS im Freien erlauben, bekannte Strecke laufen, Bildschirm nicht sperren, Lauf beenden, Testdaten exportieren. GPS-Daten bleiben lokal; Export enthält genaue Standorte und ist vertraulich. Keine Hintergrundaufzeichnung, keine Wiederherstellung nach App-Abbruch, keine zentrale Datenbank. GPS-Filter und Akkuverbrauch müssen auf echten Geräten geprüft werden.

## V0.2
Vier Bereiche, lokale Profilverwaltung, Distanzdiagramm und Gesamtstatistik. Laufentwurf alle drei Sekunden sowie beim Verlassen der Seite lokal gespeichert; Wiederherstellung pausiert, keine Rekonstruktion fehlender GPS-Daten. Alte Läufe bleiben bei gleicher Hosting-Adresse erhalten. GPS und Wiederherstellung auf echten Geräten testen. Keine Hintergrundaufzeichnung.

V0.3: Lokale Streckenskizze ohne Kartenanbieter, GPS-Geschwindigkeitsverlauf, Kilometerzeiten für neue Läufe, Bestleistungen und Pace-Trend. Ältere Läufe bleiben erhalten; Kilometerzeiten benötigen neue Messdaten. Smartphone-Test ausstehend.

## V0.4
Acht Trainingsprofile, einstellbare Zeit-/Distanzziele, Fortschritt und gespeicherter Trainingstyp. Intervall- und Tempowechselprofile sind zunächst manuell, ohne automatische Phasen oder Audio. Vorschläge sind keine individuellen Trainingsverordnungen. Bei Schmerzen oder Unwohlsein abbrechen. GPS-Praxistest weiterhin erforderlich.

## V0.5
Geführte Intervalle und Fußball-Tempowechsel mit einstellbaren Phasen, Countdown, optionalem Signal und deutscher Sprachansage. Zeitplan nutzt aktive Laufzeit; Pause friert ihn ein. Abschluss beendet GPS nicht automatisch. Audio und Wake Lock müssen auf echten Geräten getestet werden. Keine maximale Belastung vorgegeben. HTTPS erforderlich.

## V0.6
Wochen- und Monatsstatistik, Monatskalender, Wochenziel in Minuten, Vergleich nach Trainingsart, freiwillige Belastungsbewertung in Laufdetails und Belastungsdiagramm. Daten bleiben lokal. Keine medizinische Belastungsbewertung.

## V0.7 – lokaler Mannschaftsentwurf
Im Profil Mannschaften und Spieler anlegen, Mehrfachzuordnungen bearbeiten und den Entwurf löschen. Keine echte Authentifizierung oder Synchronisation. Nur Testnamen verwenden. Laufhistorie bleibt separat und unverändert. Nächster Schritt: serverseitige Anmeldung mit individuellen zufälligen Codes, gehashten Zugangsdaten, Rate Limits, Rollenprüfung und mandantenspezifischen Zugriffen. Nur Laufzusammenfassungen synchronisieren, keine GPS-Rohdaten. Vor Einsatz mit Minderjährigen Datenschutz und Einwilligungen klären.

## V0.8 – Cloud-Test
Neues Supabase-Projekt (EU-Region) anlegen, schema.sql im SQL-Editor einmal ausführen. Öffentliche Registrierung deaktivieren. In Authentication > Users Testkonten manuell mit bestätigter technischer Adresse `spieler01@runlab.invalid` und zufälligem Passwort (mindestens 16 Zeichen, ohne Doppelpunkt) anlegen. UUID aus Auth kopieren und im SQL-Editor eintragen: `insert into public.runlab_members(user_id,name,role) values ('UUID','Testspieler','player');` Trainer analog mit role `trainer`. Zugangscode ist `spieler01:PASSWORT`. Keine echten Mailadressen erforderlich; keine Mail-Wiederherstellung. Sperren über active=false; bei Verlust zusätzlich Auth-Sitzungen widerrufen und Passwort ändern. Projekt-URL und öffentlichen Schlüssel in cloud-config.js eintragen, niemals service_role. HTTPS-Hosting. Bei Konfigurationsänderung Cache-Version in sw.js erhöhen. 
Cloud-Übertragung bewusst manuell; nur auf einem persönlichen Gerät mit ausschließlich eigenen Läufen bestätigen. Keine GPS-Punkte oder Belastungsbewertungen werden übertragen. Lokale Mannschaftsentwürfe sind noch unabhängig von Cloud-Teams; Cloud-Teams und Zuordnungen im SQL-Editor verwalten. Trainerrolle sieht alle Spieler des Projekts, daher nur ein Verein pro Projekt. Cloud-Abruf ist eine separate Liste, kein Import in lokale Historie. Keine echten Kinderdaten vor Datenschutzprüfung, Einwilligungs-/Rechtsgrundlagenklärung und Zugriffstests mit zwei Testspielern. Keine Live-Supabase-Instanz getestet. Offline bleiben lokale Funktionen nutzbar, Upload nach Wiederverbindung manuell wiederholen. Abmeldung benötigt Internet; lokale Laufdaten bleiben auf dem Gerät. Keine automatische Synchronisierung oder geräteübergreifende Wiederherstellung in dieser Version.

## V0.9 Trainer-Dashboard
Nach Anmeldung als aktiver Trainer erscheint der Trainer-Reiter. Daten aktualisieren lädt Mitglieder, Teams, Zuordnungen und Laufdaten der letzten 100 Tage. Filter: Mannschaft, laufende Kalenderwoche oder letzte 30/90 Kalendertage; Einzelansicht nach Trainingsart; sechs Wochen Trainingszeit unabhängig vom Zeitraumfilter; CSV der gefilterten Läufe. Nur aktive Spieler werden berücksichtigt. Trainer haben gemäß V0.8 Zugriff auf alle Mannschaften im selben Projekt. Keine neuen SQL-Migrationen. Noch keine Aufgabenvergabe, automatische Synchronisierung oder Zielerreichung. Keine GPS-Koordinaten im Export. CSV vertraulich behandeln. Nur Testdaten bis zur Prüfung der echten Datenbank und Berechtigungen.

## V0.10 Trainingsplanung
Nach schema.sql zusätzlich tasks.sql im Supabase SQL Editor einmal ausführen. Trainer laden die Planung, wählen alle Spieler, eine Mannschaft oder einen Spieler, Trainingsart, Mindestdauer und Zeitraum. Bis zu acht wöchentliche Wiederholungen sind möglich. Mannschaftszuordnung wird bei Erstellung aufgelöst. Spieler rufen Aufgaben im Training ab. Erfüllung: ein synchronisierter Lauf gleicher Art mit ausreichender Dauer und Startdatum im Zeitraum (Europe/Berlin); jeder Lauf zählt höchstens einmal, früheste Frist zuerst. Keine GPS-Daten übertragen. Aufgaben können einzeln gelöscht werden. Synchronisierung bleibt manuell; keine automatische Trainingskonfiguration. Nur Testdaten bis zur Prüfung der Datenbankregeln und des Smartphone-Verhaltens.

## V0.11 – Bibliotheksentwurf
12 fertige Ablaufdatensätze mit Sprachtexten, Zeit- oder Distanzabschnitten, Trainingsziel und Umgebung. Im Trainerbereich nach Kategorie filterbar. Noch keine direkte Zuweisung, Ausführung oder Sprachwiedergabe dieser neuen Datensätze; die alte Aufgabenplanung bleibt bestehen. Keine Datenbankmigration. Die Programme sind nicht sportwissenschaftlich validiert; vor Einsatz mit Kindern prüfen. Rückwärts-/Seitwärtsbewegungen ausschließlich auf freien verkehrsfreien Flächen. Keine Maximalsprints. Bei Verkehr oder Beschwerden pausieren/abbrechen. 5-km-Programm nur für entsprechend vorbereitete Spieler. Keine Kilometerwertung in der neuen Bibliothek; alte Statistiken bleiben bis zur Umstellung bestehen.

## V0.12 Pilot
RL-P001 ist lokal im Trainingsbereich startbar. Zeit-/Distanzwechsel, Freiflächenbestätigung, Alternative und Abschluss sind implementiert. Keine neue Cloud-Zuweisung, Sprachführung, Wiederherstellung des Pilotablaufs oder validierte Tempokontrolle. Pilotprotokoll lokal unter runlab-pilot-last; bisheriger Laufverlauf separat. Bei Neuladen Pilot nicht fortsetzbar. Bildschirm offen halten, nur begleiteter Techniktest. Node-Test: node pilot-test.cjs. Keine Browser- oder Smartphone-Abnahme.

## V0.13 Sprache
Pilot-Sprachtest vor dem Start; deutsche Systemstimme (lokal bevorzugt), Signal, Abschnittsansagen, Vorwarnungen bei 5 Sekunden bzw. ungefähr 50 Metern, Pause/Fortsetzung und Abschluss. Keine Garantie für Offline-Stimmen, Lautstärke oder Hintergrundbetrieb. Bildschirm offen halten. Bei Sprachfehler sicher anhalten und Anzeige prüfen. Nur begleiteter Techniktest. Keine neue Cloud-Zuweisung oder Tempokontrolle. Node-Tests prüfen reine Logik, nicht Audiohardware.

## V0.14
GPS-Fixes älter als 10 s oder mit Genauigkeit >20 m werden verworfen. Distanzphasen warten bei unzureichender GPS-Qualität; Zeitphasen laufen weiter. Geglättetes Tempo aus mindestens drei Messwerten (Median). Keine individuellen Sollgeschwindigkeiten oder automatischen Tempokorrekturen ohne Referenzmessung. GPS-Grenzwerte sind vorläufig; Smartphone-Test erforderlich. Bei GPS-Ausfall sicher anhalten, falls nötig pausieren. Kein zuverlässiger Betrieb bei gesperrtem Bildschirm.

## V0.15
Lokales letztes Referenzprotokoll unter Entwicklung mit Abschnittsstatus, Soll/Ist, Dauer, Distanz und JSON-Export. Sicherheitsalternativen separat. Keine GPS-Koordinaten im Referenzprotokoll; allgemeine Laufhistorie unverändert. Kein Nachweis der Bewegungsausführung. Ältere Pilotprotokolle werden nicht migriert; nur das letzte Protokoll wird gespeichert. Keine Cloud-Synchronisierung dieses Protokolls. Smartphone-Test ausstehend.

## V0.16
Geräteprüfung und Installationsanleitung in LIVE-TEST.md. GPS-Basis bei ungültigem Fix zurückgesetzt. Smartphone-Tests offen.
