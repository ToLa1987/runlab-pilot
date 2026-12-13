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

## V0.17 – Pocket Mode
Referenzstart aktiviert den schwarzen Berührungsschutz automatisch. Zwei Sekunden halten zum Öffnen. Kein echter Sperrbildschirm: iOS kann GPS und Sprache bei Sperre weiterhin stoppen. Sichtbarkeitsverlust pausiert auch normale Läufe; bewusst fortsetzen. Bei Sicherheitsabfragen wird der Schutz geöffnet. Wake Lock wird bei sichtbarer aktiver App erneut angefordert. Auf iPhone testen; bei fehlender Wachhaltung automatische Sperre vorübergehend manuell deaktivieren und danach zurückstellen. Kein Nachweis geringeren Akkuverbrauchs.

## V0.18
Neue Startseite und getrennte Trainingsansichten. Fitness ist nur Vorschau. Installationsname RunLab bleibt zur Update-Kontinuität erhalten. Keine Änderungen an Speicherkeys oder Trainingsengine. Smartphone-Regressionstest erforderlich.

## V0.19 – Übungsbibliothek
Training → Kraft & Stabilität: sechs lokale Übungsanleitungen mit eigenen schematischen SVG-Posen. Noch keine aktive Fitnessmessung. SVGs sind didaktische Entwürfe, keine anatomisch validierten Illustrationen. Offline nach erfolgreichem Service-Worker-Update. Smartphone- und fachliche Bildprüfung stehen aus.

## V0.20 – Sprachtest
Im geführten Lauf: Sprachablauf testen (30 s). Drei zeitgesteuerte Ansagen und Abschluss, ohne GPS oder Laufhistorie. Abbruch über dieselbe Taste, beim Verlassen der sichtbaren App oder Start des geführten Laufs. Kurze Vorwarnungen unterbrechen keine laufende Ansage; sie können dadurch entfallen. Phasenwechsel haben Vorrang. iOS-Hörbarkeit, Offline-Stimmen und Pocket Mode bleiben praktisch zu prüfen.

## V0.21 Liegestütz-Pilot
Training > Kraft & Stabilität: unter der Bibliothek Testprogramm starten. 2×5, 60 s Pause, zweiter Satz bewusst starten. 900 ms Mindestabstand zwischen akzeptierten Berührungen. Bei Hintergrundwechsel oder Timerlücke Pause, bewusst fortsetzen. Lokale Fitnesshistorie (max. 100) separat, noch keine Cloud/Verlaufsansicht. Berührung ist kein Nachweis korrekter Ausführung. iPhone-Test offen; Bildschirm nicht sperren. Bei Schmerzen abbrechen. 

## V0.22 Kniebeugen-Sensortest
Experimenteller Test mit fünf Wiederholungen, iOS-Sensorfreigabe per Startknopf, Ruhekalibrierung und manueller Alternative. Projektion der linearen Beschleunigung auf die kalibrierte Schwerkraftachse; Vorzeichen und Schwellen müssen am echten Gerät geprüft werden. Keine Tiefen- oder Technikkontrolle. Bei Hintergrundwechsel wird abgebrochen. Ergebnisse lokal, Methode separat gespeichert. Keine Rohsensordaten gespeichert.

## V0.23 – Rumpf und Stabilität
Vier lokale Testprogramme: Plank 20 s, Seitstütz 15 s je Seite mit 20 s Wechselpause, Bird Dog 6 alternierende Bewegungszyklen (4 s / 3 s), Beckenheben 6 Zyklen (3 s / 3 s). Zeitführung ist kein Nachweis der Ausführung. Bei Hintergrundwechsel oder Tick-Lücke über 2 s pausiert der Ablauf. Bewusst fortsetzen. Sprachansagen und Wake Lock sind geräteabhängig. Bestehende schematische Bilder werden verwendet. Keine Cloud-Übertragung. Testdosierungen, keine allgemeine Jugendtrainingsempfehlung.

## Fitness-Lab V0.24
Neuer sichtbarer Name und Manifest. Bestehende Speicher- und Datenbankschlüssel bleiben unverändert. Der Zirkel CIR-001 führt neun Stationen einschließlich Aufwärmen und Erholung. Jede Station benötigt eine Bereitschaftsbestätigung; Zeitstationen enden automatisch, Wiederholungen werden manuell bestätigt (keine Sensorintegration im Zirkel). Hintergrundwechsel pausiert. Lokales Protokoll abgeschlossener Stationen, keine Cloud-Übertragung. Bestehendes Home-Screen-Symbol kann den alten Namen behalten. Gerätetest erforderlich.

## V0.25 – Fitness-Sprachführung
Gemeinsame Sprachausgabe für Liegestütze, Kniebeugen, Core und Zirkel. Deutsche lokale Stimme bevorzugt, sofern verfügbar. Optionale Fünf-Sekunden-Hinweise werden bei laufender Ansage übersprungen. Zirkel kündigt Technikhinweis und Umfang an. Schalter gilt für Fitness, nicht GPS-Lauftraining. Keine Garantie für Offline-Stimmen oder Hörbarkeit; Anzeige bleibt maßgeblich. Schalter wird beim Neuladen zurückgesetzt. Keine Änderung an gespeicherten Ergebnissen.

## V0.26
Gemeinsame lokale Historie unter Fortschritt, Zeitraum- und Modulfilter, JSON-Zusammenfassung ohne GPS-Punkte. Laufzielstatus unbekannt; letzter Pilotbericht bleibt separat. Keine Rekonstruktion fehlender Zeiten. Bestehende Speichergrenzen unverändert.

## V0.27 – Fitness-Aufgaben (Pilot)
Nach schema.sql und tasks.sql zusätzlich program-tasks.sql einmal im Supabase SQL Editor ausführen. Bestehende Konfiguration beibehalten. Trainer: Fitness-Planung laden, Empfänger und Zeitraum wählen. Spieler: Training > Aufgaben > Fitness-Aufgaben laden, CIR-001 unter Kraft & Stabilität absolvieren, anschließend lokalen Abschluss melden. Nur Startzeit, Dauer, Konto und Aufgaben-ID werden übertragen. Keine GPS-Daten. Abschluss ist eine Eigenangabe, kein Bewegungsnachweis. Ein Abschluss kann serverseitig nur einmal pro Konto verwendet werden. Nur CIR-001 unterstützt; keine automatische Zuordnung beim Start, keine automatische Synchronisation. Trainer sehen alle Spieler dieses Vereinsprojekts. SQL/RLS und echte Anmeldung noch nicht live getestet. Ausschließlich Testkonten bis Datenschutz- und Zugriffstests abgeschlossen sind.

## V0.28
Neue visuelle Gestaltung, Navigationssymbole und App-Icons. Bestehende IDs, Datenbank und Speicherschlüssel unverändert. Browser- und iPhone-Sichtprüfung noch erforderlich.

## V0.29 – Übungsillustrationen
Sechs lokal gespeicherte SVGs überarbeitet: kontrastreiche Phasenfelder, gestreifte Trikots, differenzierte Gliedmaßen und Bodenkontakt. Es handelt sich um schematische Vektorentwürfe, nicht um fachlich validierte anatomische Illustrationen. Keine Änderung an Trainingslogik oder Datenbank. Vor Einsatz mit Jugendlichen fachlich und auf kleinen Displays prüfen.

## V0.30
Sechs lokal ausführbare Zirkelprogramme, zentrale Programmdaten in programs.js. Auswahl unter Kraft & Stabilität. Neue Programme sind Entwürfe, nur CIR-001 ist cloud-zuweisbar. Wiederholungen im Zirkel manuell. Laufbibliothek bleibt separat; gemischte GPS-Zirkel noch nicht unterstützt.

## V0.31 – Startanimation
Drei animierte Leitsätze, automatische Schließung nach 3,2 Sekunden, jederzeit per Klick/Touch oder Escape überspringbar. Bei reduzierter Bewegung statische Anzeige für 1,2 Sekunden. Nur beim Laden der Seite, nicht bei interner Navigation. Offline-Cache erweitert. Keine Änderung an Trainingsdaten. Die Übungsbibliothek folgt in der nächsten Version.

## V0.32
20 Übungen, Kategorienfilter, 14 neue Textentwürfe. Neue Übungen noch ohne Bilder und Trainingssteuerung. Keine Freigabe für unbeaufsichtigtes Jugendtraining. Daily Training bleibt geplant (10–15 Minuten ohne Lauftraining).

## V0.33 – Mobility
24 Übungen, drei neue zeitgeführte Programme (CIR-007–009), jeweils 600 Sekunden Stationszeit. Bereitschaft und Erklärungen verlängern die Gesamtdauer. Seitenwechsel ausdrücklich benannt. Keine automatische Technikprüfung, neue Bilder fehlen. Vor Einsatz sportfachlich prüfen. Cloud weiterhin nur CIR-001. Live-Test: Auswahl, Seitenwechsel, Pause, Abbruch, Offline, Speicherung und fehlende Bilder prüfen.

## V0.34
Local recurring weekly plan; default team Tue/Thu, match Sat. Settings on home. Daily completion matches completed circuit ID and local start date, not a separate assignment. All daily programs 600 seconds of stations; preparation adds time. No cloud synchronization. Rest days supported.

## V0.35
Sechs neue Gleichgewichts- und Koordinationsübungen FIT-025–030; CIR-012 und CIR-013 mit je 600 Sekunden Stationszeit. Lokal als freiwillige Programme auswählbar, bestehender Wochenplan unverändert. Keine automatische Bewegungskontrolle; neue Bilder und sportfachliche Prüfung offen.


## V0.36 – Prävention
FIT-031 bis FIT-036, CIR-014 (600 s Stationszeit, manuelle Bereitschaft je Station). Optional, Wochenplan unverändert. Keine Sprünge, keine Partnerfixierung. Bei Schmerzen abbrechen. Sportfachliche Freigabe und Smartphone-Test ausstehend. Test: alle Stationen, Seitenwechsel, Pause/Abbruch, lokale Historie und Offlinebetrieb prüfen. Neue Übungen ohne eigene Bilder.

## V0.37 – Oberkörper
FIT-037–044 und CIR-015, optional, Wochenplan unverändert. 600 Sekunden Stationszeit. Eigenwiderstand nur leicht, keine Maximalkraft. Stabile Wand erforderlich. Keine automatische Wiederholungszählung oder neuen Bilder. Sportfachliche Prüfung und Gerätetest offen. Test: Seitenwechsel, Sprachführung, Abbruch, Historie und Offlinebetrieb.

V0.38: Six explosiveness exercises FIT-045–050; optional CIR-016/017, 600 seconds each. Jump training only on a safe surface after supervised technique introduction. Daily plan unchanged.

### V0.39 – Beinkraft
FIT-051–058, CIR-018/019: freiwillige Programme mit je 600 Sekunden Stationszeit. Bei Schmerzen stoppen, keine Belastung bis zur Ermüdungsgrenze. Smartphone-Test: Seitenwechsel, Pausen, Sprachansagen, Speicherung und Abbruch prüfen. Neue Bilder und sportfachliche Freigabe offen. Wochenplan unverändert.

## V0.40
FIT-059–066, CIR-020/021: Rumpf und Rücken, je 600 Sekunden Stationszeit. Freiwillig, keine Änderung am Wochenplan. Praktisch prüfen: Hinweise, Seitenwechsel, Pausen, Abbruch, Speicherung, schmerzfreie Ausführung. Bilder und sportfachliche Freigabe offen.

## V0.41
Reaktionstraining: vier Kommandomodi, drei Signalabstände, 60 Sekunden, lokale Speicherung, Pause bei Hintergrundwechsel. Keine Reaktionszeitmessung. Start/Stopp alterniert mit zufälligem Abstand.


## V0.42
FIT-067–074 und CIR-022/023: Beweglichkeit, je 600 Sekunden Stationszeit. Neue Übungen ohne eigene Bilder oder automatische Erkennung. Schmerzfrei, keine erzwungene Dehnung. Smartphone-Test: beide Programme öffnen, Seitenwechsel, Sprache, Abbruch und Speicherung prüfen. Wochenplan unverändert.

V0.43: Fünf zeitbasierte Kraftprogramme mit drei Stufen; nur explizit freigegebene Stationen +5/+10 s, Ausgleich durch letzte Erholungsphase (mindestens 60 s). Alle Pausen und Seitenwechsel bleiben. Stufe lokal im Rohdatensatz. Keine automatische Progression.

### V0.44 – Wochenrotation
Vier kalenderbasierte Wochen (Anker Montag 30.11.2026), lokale Wochentagseinstellungen bleiben erhalten. Freie Tage rotieren zwischen Kraft, Rumpf und Prävention/Koordination. Freie Tage unmittelbar vor/nach einem regelmäßig eingestellten Spieltag werden zu Vorbereitung/Regeneration; bei Konflikt hat Vorbereitung Vorrang. Mannschaftstage rotieren leichte Mobility-Einheiten. Ruhetage bleiben frei. Keine automatische Erkennung tatsächlicher Spieltermine, keine individuelle Belastungsdiagnostik. Stationszeit 600 Sekunden, Bedienzeit zusätzlich. Bei Müdigkeit Basisprogramm auslassen. Bei Änderung der Einstellungen kann sich die Zuordnung bereits vergangener Tage ändern. Keine neue Cloud-Funktion.

## V0.45
Eight selectable guided running programs share the pilot engine. Latest report identifies program; ordinary run history remains unchanged. Distance phases wait for GPS; screen must remain unlocked. No cloud assignment or automatic intensity verification.

### V0.46 – Kombinierte Outdoor-Programme
RL-P009–015 ergänzen sieben zeitgesteuerte Lauf-/Fitnessprogramme (20–30 Minuten reine Phasenzeit). Vor jedem Bewegungsblock anhalten und sichere Fläche bestätigen; andernfalls gleich lange lockere Vorwärtsbewegung. Nur stehende Übungen, keine Bodenübungen oder maximalen Sprints. Antritt & Fußarbeit enthält feste Kommandos, keine zufällige Reaktion. Freiwillig, täglicher Plan unverändert. GPS-Distanz während Standübungen kann Messrauschen enthalten. Protokoll weiterhin nur letzter geführter Lauf im Detail. Keine sportfachliche oder Gerätefreigabe.

## V0.47
Ten local development plans replace eligible free-day daily programs, with lighter every fourth week. Calendar-based, no automatic intensity escalation, no cloud assignment. Existing schedule protections remain.

## V0.48
Lokales Dashboard: acht Kalenderwochen, getrennte Fitness-/Laufaktivität, bekannte Minuten, Übungszählungen getrennt nach Methode, kalendarischer Planfortschritt. Keine Leistungsdiagnostik, keine Rangliste. Historische Speichergrenzen unverändert.

### V0.49
Eight additional offline schematic exercise illustrations (FIT-007,008,009,013,014,067,068,070). Fourteen illustrated exercises total. These are draft joint-coordinate diagrams, not professionally validated anatomy; 60 exercises remain without illustrations. Existing library and circuit image lookup uses the same asset field.

## V0.50 Alpha
Static integration audit: unique HTML IDs, referenced assets and offline cache entries checked. Free-run start now rejects concurrent fitness sessions; invalid/non-array run history is filtered on startup; week-goal read is guarded. Privacy text distinguishes local GPS routes, user export and optional cloud summaries. No schema changes. Chromium localhost smoke test attempted but blocked by administrator policy; no browser, device, cloud or sports-science approval claimed.

## V0.51
Seven capped voluntary manual comparison tests; separate local history, no cloud, no validated diagnostic norms. Not integrated into daily completion or charts yet.

## V0.52
Lokales Leistungsprofil: sieben Testreihen, getrennte Varianten, Erst-/Letztwert und Differenz, letzte zwölf Messungen als Balken. Keine Normwerte oder Cloud-Übertragung.

### V0.53 – Lokale Trainingsempfehlungen
Frei gewählter Schwerpunkt und Tagesform auf der Startseite. An freien Tagen ohne aktiven Entwicklungsplan oder Spielanpassung wird ein zuletzt seltener absolviertes Schwerpunktprogramm vorgeschlagen (7 Tage). Tagesform kann eine lockere Einheit oder Pause empfehlen; keine medizinische Bewertung. Wochenplan bleibt unverändert; alternative Programme werden nicht rückwirkend als Planerfüllung markiert. Bereits absolviertes Fitnessprogramm am selben Tag unterdrückt weitere Basisempfehlung. Keine Auswertung von Testwerten zur automatischen Belastungssteigerung, keine Cloud oder KI. Tagesform wird nicht dauerhaft gespeichert. 

## V0.54
46 neue Bibliotheksentwürfe FIT-075 bis FIT-120. Keine neuen geführten Programme oder Bilder. Schnelle Läufe und Sprünge nur optional auf geeigneter Fläche. Sportfachliche Prüfung offen.

## V0.55
20 zusätzliche geführte 10-Minuten-Zirkel (CIR-024–043), ohne Lauf- oder Sprungstationen. 600 Sekunden Stationszeit plus manuelle Übergänge. Keine neue Cloud-Zuweisung.

## V0.56
42 optionale Zirkel CIR-044–085, davon 35 kontrollierte Einheiten (600 s) und 7 beaufsichtigte Außenprogramme (780 s, 300 s Aufwärmen). Außenprogramme erfordern Sicherheitsbestätigung. Keine automatische Aufnahme in den Tagesplan. Manuelle Stationsfreigaben verlängern die Dauer. Sportfachliche Freigabe und Gerätetest offen. Prüfen: Abbruch der Sicherheitsbestätigung, Stationswechsel, lokale Speicherung, keine automatische Tagesplanänderung.

## V0.57
31 Fitnessprogramme mit drei Stufen, 147 Fitnessvarianten plus 15 Laufprogramme. Nur ausgewählte Kraftstationen +5/+10 s; Abschlussphase entsprechend kürzer (mindestens 60 s). Pausen, Aufwärmen und Seitenwechsel unverändert. Keine automatische Steigerung. Sportfachliche Freigabe offen.

## V0.58
Trainer can assign 78 indoor fitness circuits with supported levels to existing audiences. Run `program-tasks-v058.sql` once after the original `program-tasks.sql` before using this version. Existing tasks default to level 1. Reports match program, level and Berlin date; self-reported, not verified performance. No automatic assignment on login, no recurring plans or running assignment expansion. Use test accounts only until live RLS and privacy review. Outdoor circuits excluded. Existing clients must be updated.

## V0.59
Trainer-Aufgabenauswertung: Filter nach aktueller Mannschaft, Spieler und überlappendem Aufgabenzeitraum, Status und Kategorien, CSV. Keine neue SQL-Migration; V0.58 erforderlich. Nur Eigenmeldungen, keine GPS- oder Testwerte. CSV enthält personenbezogene Daten, geschützt speichern. Keine historischen Mannschaftszuordnungen.

## V0.60 – Beta-Kandidat (keine Freigabe)
Cloud-Laufansicht wird bei Kontowechsel/Abmeldung geleert; verspätete Antworten werden verworfen. Ein verspäteter Token-Refresh darf eine geänderte Sitzung nicht wiederherstellen. Trainerexport wird beim Leeren der Auswertung deaktiviert. Cache-Version aktualisiert. Keine neue SQL-Migration. 25 vorhandene Testdateien und JS-Syntaxprüfung bestanden. Chromium-Dateitest lief in ein Timeout; keine Browserfreigabe. Lokale Daten bleiben auf dem Gerät, auch nach Logout: nur persönliche Geräte verwenden. Keine echten Jugenddaten vor Berechtigungs- und Datenschutzprüfung.

### V0.61
Startseite mit direktem Zugang zu Traineraufgaben, Fitnessprogrammen, Übungsbibliothek, Reaktion, Leistungstests und Laufmodi. Tagesempfehlung und Sicherheitsabfrage bleiben unverändert. Traineraufgaben werden weiterhin manuell nach Anmeldung geladen. Keine SQL-Migration.

## V0.62
Fitness-Zirkel: getrennte Auswahl und aktive Trainingsansicht, Stationsfortschritt, große Zeitanzeige, nächste Station, Abbruchbestätigung. Manuelle Bereitschaft bleibt erhalten. Auf Smartphone prüfen: Start, Pause, Fortsetzen, Abbruch (auch Abbrechen des Dialogs), Abschluss, erneuter Start, Bildwechsel, kleine Displays. Kein neuer Cloud-Schemawechsel.


### V0.67 – Bildentwürfe
Sechs WebP-Entwürfe FIT-001–006, 1200 × 800, offline. Bibliothek, Zirkel, Core und Kniebeugenansicht verwenden neue Bilder. Acht weitere SVGs unverändert. Sportfachliche Freigabe offen (insbesondere Bird Dog diagonal, Schulterposition bei Stützen, dominante Markierungen). Auf iOS/Android online und nach Offline-Neustart prüfen. Keine SQL-Migration.

### V0.68 – Kombinierte Bildentwürfe
14 quadratische Bildentwürfe FIT-001–012, 017, 020 mit Muskelgrafik; 5 weitere SVG-Übungen bleiben bebildert (19 insgesamt). Vorläufige Illustrationen, teilweise Restlogos und vereinfachte Muskelzuordnung; keine fachliche Freigabe. FIT-018/019/022 nicht integriert, da die dargestellten Varianten von der Anleitung abweichen. Native Einzelauflösung 627 × 627, auf 1024 × 1024 skaliert. Keine neue SQL-Migration. Navigation unverändert.

## V0.69 – Vereinsidentität
Originalwappen TV Kemnat proportional verkleinert, transparent, lokal und offline eingebunden: Startanimation, Kopfzeile, Profil; Wochenplan mit dezenter Textkennung. App-Icon und Übungsbilder unverändert. Smartphone-Test: Wappen, Kontrast, schmale Displays, Intro überspringen und Offline-Start prüfen.

### V0.70 – Fokus Heute
Startseite priorisiert das Basisprogramm. Angezeigter Titel entspricht der tatsächlich empfohlenen Einheit; Trainingsziel, Wochenplan-Einstellungen, freiwilliges Zusatztraining und Laufstatistik sind einklappbar. Bestehende Daten, Vereinswappen und Trainingsmodule bleiben unverändert. Stationszeit ist nicht gleich Gesamtzeit. Smartphone-Test offen.

## V0.71
Visual weekly calendar with local dates, today highlight, planned-program completion and rest status. Alternative programs do not count as completion of the original plan. No historical plan snapshots.

### V0.72
Fitness program filters for category, name/ID, timed station duration and available level; exercise search. Running programs retain their separate selector. Timed durations exclude manual readiness and transitions; repetition-based durations are unknown. Daily and assigned programs reset filters before opening. Browser/device interaction remains to be tested.

### V0.73 – Trainingsfokus
Aktive Fitnesszirkel verwenden dieselben Bedienelemente in einer bildschirmfüllenden, scrollbaren Ansicht. Navigation ausgeblendet, große Zähler und Tasten, vorhandene Bilder und Sprachführung. Nach Abschluss oder Abbruch normale Ansicht. Kein natives Browser-Vollbild; GPS und Einzeltests unverändert. Smartphone-Test offen.

## V0.74
Fitnessabschluss mit Originalwappen, Stationsübersicht, aktiver Stationszeit (inkl. Erholungsstationen), Trainingsbereich und freiwilliger lokal gespeicherter RPE 1–10. Keine Cloud-Übertragung. Abbruch getrennt.

## V0.75
Lokale Wochenübersicht: aktive Tage, passende Basisprogramme bis heute, abgeschlossene Fitnessabläufe und aufgezeichnete Läufe. Letzte 12 freiwillige Zirkel-RPE-Angaben. Keine historische Plansicherung oder eindeutige Zusatztraining-Zuordnung.

## V0.76
Trainer-Cockpit: Aufgaben zuerst, Auswertung und ältere Bereiche einklappbar. Empfängervorschau und Bestätigung vor Zuweisung. Keine neue SQL-Migration. Gruppen weiterhin über bestehende Mannschaftszuordnung.

## V0.77
Profil bündelt Trainingsalltag, lokale Sprachoptionen, Datenschutz und Gerätehinweise. Cloud und lokale Mannschaftsentwürfe einklappbar. Keine SQL-Migration.

### V0.78 – Design-Finalisierung
Gemeinsame Designvariablen, konsistente Karten und Eingabefelder, sichtbarer Tastaturfokus, aktive Navigation, lesbare Zahlen, kompakte Darstellung bis 380 px und Safe-Area-Abstände. Keine Änderung der Trainingslogik oder Datenbank. Visuelle Prüfung auf realen Geräten bleibt erforderlich.

## V0.79 – Releaseprüfung
32 automatisierte Testdateien und Syntaxprüfung aller JS-Dateien bestanden. Zusätzliche Prüfung aller Fitnessprogramm-Übungsreferenzen, Manifest-Icon-Abmessungen und leerer Cloud-Auslieferungskonfiguration. Ungültige Laufentwürfe werden nicht wiederhergestellt; bei fehlgeschlagener Lauf-Endspeicherung bleibt die Einheit pausiert und kann erneut gespeichert werden. Kein neues SQL. Browser-/Geräte- und echte Cloud-Tests bleiben Freigabebedingung. 19 von 120 Übungen besitzen derzeit Bilder (teilweise schematisch/provisorisch).

## V0.80 – Beta-Kandidat 1
Funktionsstand V0.79 unverändert; aktuelle Installation und Freigabegates in BETA-START.md und BETA-TESTPLAN.tsv. Keine neue SQL-Migration. Praxistests offen.

## V0.81
Lokale Herkunftszuordnung für Fitnesszirkel (BASIC, EXTRA, COACH), GPS RUN und unbekannte Altdaten. Wochenplan-Snapshots ab erster Anzeige; vergangene nicht erfasste Tage bleiben rekonstruiert. Keine Cloud-Migration. Einzelübungen und Diagnostik noch nicht separat klassifiziert.

## V0.82
Konservative lokale Empfehlungen: RPE 8–10 innerhalb 24 Stunden führt zur Erholungsempfehlung; ausgewählte Bein-/Sprungprogramme innerhalb 36 Stunden führen bei erneutem Beinfokus an freien Tagen zu Mobilität. Keine validierte Belastungsmessung, keine Sperre freiwilliger Programme, keine vollständige Muskelgruppen- oder Laufbelastungsauswertung.

### V0.83
120 exercises have broad movement-focus tags; program profiles derive from station IDs. The existing 36-hour leg/hip precaution now recognizes all 85 fitness programs and tagged individual exercises rather than five hardcoded programs. Tags are qualitative, not muscle activation or measured load; mobility is not counted as leg strength. No cloud migration. Running, team load and actual intensity are not inferred. Smartphone and sport-specific review pending.

## V0.84
Optional central-plans.sql after schema.sql. Trainer assigns plans, player explicitly loads them; latest active start wins. Session-only cache; reload required after restart. No live Supabase test.

## V0.85 Trainingsgruppen
Nach schema.sql optional training-groups.sql einmal ausführen. Trainer können Gruppen erstellen, löschen und aktive Spieler mehrfach zuordnen. Fitnessaufgaben und Entwicklungspläne nutzen Gruppen als Empfängerauswahl; Zuweisungen sind Momentaufnahmen, spätere Gruppenänderungen ändern bestehende Aufgaben nicht. Listen nach Änderungen neu laden. Live-Test: zwei Teams, überlappende Gruppen, Zuweisung, Löschung, Spielerzugriff verweigert, Sitzungswechsel. Ohne Migration bleiben bisherige Empfänger verfügbar. Keine Live-Cloud-Prüfung.

### V0.86 – Saisonplanung
Manuelle lokale Saisonphase unter Wochenplan > Trainingstage einstellen. Sechs Phasen; keine automatische Kalenderzuordnung. Nur freie, nicht spielnahe Tage ohne Entwicklungsplan werden angepasst. Sommerpause: dort kein Basisprogramm. Tagesform bleibt vorrangig. Historische Tage bleiben erhalten. Praxistest: Phase wechseln, neu laden, Spieltag und Entwicklungsplan prüfen. Keine SQL-Migration.

### V0.87 – Diagnostik
Vier zusätzliche lokale, begrenzte Beobachtungstests: Wadenheben links/rechts (max. 12 in 30 s), Kreuzkoordination (max. 20 in 30 s), Beckenheben halten (max. 30 s). Bestehendes Speicherformat und Profil bleiben kompatibel. Keine Normwerte, keine automatische Messung. Varianten nur bei gleicher Durchführung vergleichen. Sprint-Lab-Anbindung, Beweglichkeits- und Sprungmessung bleiben offen; keine GPS-Sprintzeit als Ersatz. Sportfachliche Prüfung erforderlich.

## V0.88
Persönliches Athletikprofil: Messabdeckung nach fünf Bereichen, wiederholte vergleichbare Tests, lokale Trainingsschwerpunkte der letzten 28 Tage. Keine Leistungsnoten oder gemessene Muskelbelastung.

## V0.89 – Technikvarianten
Elf weitere Fitnessprogramme mit Level 2/3: gleichmäßige langsame Ausführung bzw. kurze Stabilisierung nach vollständiger Bewegung. Alle Zeiten, Übungs-IDs und Pausen unverändert. 169 Fitnessvarianten plus 15 Laufprogramme = 184. Bestehende 31 zeitbasierte Level unverändert. Keine automatische Steigerung; sportfachliche und Smartphone-Prüfung offen.

## V0.90
Freiwilliger lokaler Tagescheck: Schlaf, Müdigkeit, Muskelkater, Mannschaftstraining, Spiel und Wohlbefinden. Nur aktueller Tag; alte Angaben werden beim nächsten Öffnen entfernt. Keine Cloud-Übertragung. Konservative qualitative Regeln, nicht validiert. Manuelle Pause hat Vorrang.

## V0.91
Freiwilliges Trainingswissen in allen 120 Übungsdetails: 13 Kategorie-Grundlagen, vorhandene Nutzen- und Ausführungshinweise. Neu formulierte Entwürfe, keine Übernahme aus dem Buch; sportfachliche Prüfung offen. Offline gecacht. Keine Cloud-Daten oder Trainingszeitänderung.

## V0.92 Academy
12 freiwillige Lernkarten mit Suche, Themenfilter und je einer Quizfrage. Keine Speicherung der Antworten. Offline-Cache erweitert. Neu formulierte Inhalte, keine Buchübernahme; fachliche Prüfung offen. Schlaforientierung: AASM-Konsens 2016, doi:10.5664/jcsm.5866 (nicht erneut recherchiert).


## V0.93 – Fokus Training
Academy bleibt ein freiwilliges Nachschlagewerk mit 12 Lernkarten. Quizdaten und Quizbedienung entfernt. Athletikprofil zeigt die Anzahl vergleichbarer Wiederholungsmessungen; keine Abzeichen, Serien oder zusätzlichen Speicherfelder. Praxistest: Lernkarten öffnen, Suche und Filter prüfen, keine Quizbedienung; Athletikprofil mit und ohne Messwerte öffnen.


## V0.94 – Trainerübersicht
Alphabetische Aufgabenübersicht je aktivem Spieler, einschließlich Spieler ohne Aufgaben. Bestehende Mannschafts-, Spieler- und Zeitraumfilter gelten. Zeitraum bedeutet Überschneidung der Aufgabenlaufzeit, nicht Meldedatum. Keine neuen personenbezogenen Daten oder SQL-Migration. Praxistest: Trainer laden, Filter wechseln, Null-Aufgaben prüfen, abmelden und kontrollieren, dass die Übersicht geleert ist.

## V0.95
Lokale JSON-Sicherung ausgewählter persönlicher Daten inklusive GPS. Import nur ohne Cloud-Bindung; bestehende Einträge/Einstellungen gewinnen. Keine Tokens, Tagesform, Entwürfe oder Trainerdaten. Formatprüfung, Deduplizierung, bestmögliche Rücknahme bei Speicherfehlern. Unverschlüsselt; privat aufbewahren.

## V0.96
Offline-Dateiprüfung im Profil; Updates warten auf das Schließen alter App-Fenster. Nur explizite App-Dateien werden aus dem Cache bedient. Kein automatischer Reload. Browser kann Cache löschen; GPS und Stimmen bleiben geräteabhängig.

## V0.97 – Bildintegration
19 Übungen mit vorhandenen Darstellungen (14 WebP-Entwürfe, 5 SVG). Keine neue fachliche Freigabe. Profil zeigt den zugeordneten Bestand. Import nur nach visueller Freigabe gemäß Masterstandard V4: in einer Arbeitskopie `python integrate-images.py PFAD --approved freigaben.txt` (Python mit Pillow). Freigabeliste enthält eine FIT-ID pro Zeile. Erwartet exakt 1024×1024, statisches WebP, maximal 500 KB je Datei. Import aktualisiert Zuordnung und Cache-Liste sowie Cache-Version. Danach alle `*test.cjs` mit Node ausführen. Originale separat behalten; Arbeitskopie erst nach Prüfung veröffentlichen. Bei Fehlern Arbeitskopie verwerfen. Technische Prüfung ersetzt keine Prüfung von Anatomie, Text oder Bewegung. Vorhandene Entwurfskennzeichnung bleibt bis zur Gesamtfreigabe bestehen.

### V0.98 – Bedienbarkeit
Fitness ist der Standard-Trainingsbereich (außer bei wiederhergestelltem Lauf). Tagestraining-Aktion vor optionalem Erholungscheck; Sicherheitsauswahl bleibt sichtbar. Profilbereiche standardmäßig geschlossen. Trainingsziel und Laufstatistik nach den primären Angeboten. Keine neue Trainingslogik, kein Quiz, keine Migration. Stationszeit schließt manuelle Übergänge nicht ein.


## V0.99 Release-Kandidat
46 automatisierte Node-Testdateien und Syntaxprüfung aller JS-Dateien bestanden. Backup-Import prüft jetzt die individuellen Testgrenzen und unbekannte Test-IDs; Kontobindung wird nach asynchronem Dateilesen erneut geprüft. BETA-TESTPLAN.tsv enthält 23 offene Praxistests. Keine neue SQL-Migration. Keine Freigabe für Jugendbetrieb ohne Geräte-, Cloud-, Datenschutz- und Fachprüfung. 101 Übungen ohne Illustration; vorhandene Bilder teilweise Entwürfe. Keine vollständige Sicherheitsprüfung.

## V0.99.1
Gezielte Cloud- und CSV-Härtung; offene Datenschutz- und Live-Prüfungen siehe PRIVACY-REVIEW.md.

## V0.99.2
Trainingsprüfung: siehe TRAINING-REVIEW.md. Sprungzirkel CIR-016 freiwillig und beaufsichtigt; Sicherheitsbestätigung vor Zirkelstart. Live prüfen: Übergangszeiten, Pausen, Aufsicht und Belastung.


## V0.99.3
Fünf zusätzliche Technikvarianten-Programme (CIR-012, 042, 053, 076, 077), jeweils Level 2 und 3. 179 Fitnessvarianten + 15 Laufprogramme = 194. Zeiten, Pausen und Übungs-IDs unverändert. Live prüfen: Hinweise verständlich, Balance mit sicherer Abstützmöglichkeit, keine automatische Steigerung.

### V0.99.4 – Bilddarstellung
Vorläufige Bilder bleiben unverändert. Gemeinsame Bildsteuerung für Bibliothek, Core und Zirkel: fehlende oder nicht ladbare Bilder werden ausgeblendet, Textanleitung bleibt sichtbar. Keine wiederholte src-Zuweisung pro Timer-Update. Live prüfen: kleine Displays, Offline-Bilder, Stationswechsel und fehlende Bilder. Keine fachliche Bildfreigabe.

## V0.99.5 – Live-Testkandidat
Keine neue Trainingslogik oder SQL-Migration. Einstieg über LIVE-START.md; 26 offene Prüfpunkte in BETA-TESTPLAN.tsv. Keine Freigabe für echte Jugenddaten.
