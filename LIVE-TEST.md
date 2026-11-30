# RunLab V0.16 – erster Gerätetest

Nur erwachsener Tester, keine echten Spielerdaten. Keine Anmeldung erforderlich.

## GitHub Pages
1. Neues separates öffentliches Repository `runlab-pilot` anlegen (keine privaten Daten oder Schlüssel hochladen).
2. ZIP entpacken, Dateien aus dem Ordner direkt in die Repository-Wurzel hochladen, committen.
3. Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. Die dort angezeigte HTTPS-Adresse in Safari öffnen. Teilen > Zum Home-Bildschirm > Hinzufügen.
5. App über das Icon öffnen. Training > Football Performance Run. Geräteprüfung lesen.

## Vor dem Lauf
- Sprachtest hören, Lautstärke prüfen; Umgebung muss hörbar bleiben.
- GPS-Berechtigung erlauben. Bildschirm eingeschaltet lassen; kein Sperren. Erst im Stand bedienen.
- Offline-Test: nach vollständigem Laden und aktivem Cache Flugmodus einschalten, App erneut öffnen und Sprachtest prüfen. Danach Flugmodus ausschalten.
- Zunächst kurzer Test mit Start, Pause, Fortsetzen, Beenden und Protokollexport.

## Draußen
- Freie, übersichtliche Strecke ohne Verkehr wählen. Keine Maximalsprints. Bei Unsicherheit stoppen.
- Referenzübung starten. GPS- und Sprachwechsel beobachten. Bewegungsblock nur auf geeigneter freier Fläche bestätigen; sonst Alternative.
- Bei Bildschirmabschaltung, fehlender Ansage oder GPS-Problemen anhalten. Nicht blind weiterlaufen.
- Nach Abschluss Referenzprotokoll exportieren (keine Koordinaten). Allgemeiner Laufexport enthält dagegen GPS-Koordinaten und soll nicht geteilt werden.

## Rückmeldung
Gerät/iOS-Version, Installation, Sprache, GPS, Wechsel, Pause, Alternative, Abschluss, Export; Fehler mit Abschnitt und Beobachtung notieren. Kein Nachweis korrekter Bewegungsausführung. Keine Freigabe für Kinder vor erfolgreichem Test und fachlicher Prüfung.

### V0.20 Sprachtest
1. Training → Geführter Fußballlauf. Sprachansagen aktivieren, Lautstärke einstellen.
2. Sprachablauf testen (30 s): Ansagen bei 0, 10, 20, 30 Sekunden hören. Kein GPS nötig.
3. Test erneut starten und abbrechen. Danach mit Flugmodus wiederholen (nach erfolgreichem Offline-Laden).
4. Erst danach Referenzlauf draußen testen: Phasenwechsel, GPS-Wartehinweise, Sicherheitsabfrage und Pocket Mode beobachten. Nicht auf die Straße oder in den Verkehr laufen.

V0.23: Unter Training > Kraft & Stabilität jede der vier Übungen öffnen; Bild, Anleitung, Ansagen, Countdown, Pause/Fortsetzen und Abbruch prüfen. Bei Seitstütz Seitenwechsel prüfen. Bildschirm sperren und prüfen, dass die Einheit pausiert. Ergebnis lokal prüfen. Nicht bei Schmerzen trainieren.

V0.24: Zirkel starten, alle Stationen bestätigen, Wiederholungen manuell zählen, Pause/Fortsetzen und Hintergrundwechsel prüfen. Abbruch und Abschluss getrennt testen. Bestehende lokale Daten nach Update prüfen.

V0.25: Fitness-Stimme testen, deaktivieren und erneut testen. Zirkel starten, Technikansage und Umfang prüfen, bei Haltezeit auf einmaligen Fünf-Sekunden-Hinweis achten. Pause/Abbruch prüfen. Offline wiederholen. Keine echten Spielerdaten verwenden.

## V0.26
Lauf und Fitness abschließen, Fitness abbrechen, Fortschritt öffnen, Filter und Export prüfen. Export darf keine GPS-Koordinaten enthalten.

V0.27: Mit zwei Testspielern und einem Trainer SQL-Migration anwenden. Aufgabe einzeln und für Team zuweisen. Prüfen: Spieler A sieht nicht B, anonyme Abfrage verweigert, Spieler kann keine Aufgaben erstellen, abgebrochener Zirkel nicht meldbar, gleicher Abschluss nicht zweimal meldbar, Trainer sieht Abschluss, abgemeldetes Konto leert Ansicht. Keine echten Jugenddaten verwenden.

## V0.28 Design
Auf iPhone und Android alle Tabs, Traineransicht, 320px Breite, Fokus, Pocket Mode und Offline-Update prüfen.

V0.29: Alle sechs Übungsbilder in Bibliothek und Zirkel öffnen, Lesbarkeit und Bodenkontakte prüfen, offline erneut öffnen. Fachliche Freigabe der Positionen steht aus.

## V0.30 (später testen)
Alle sechs Zirkel auswählen, starten, pausieren, abbrechen und abschließen; Historie auf korrekte Programm-ID prüfen. Offline nach Erstinstallation testen. Cloud weiterhin nur CIR-001.

## V0.31
- Kaltstart: drei Zeilen nacheinander, automatischer Übergang nach 3,2 s.
- Sofortiges Tippen überall: Startseite ohne Auslösen eines darunterliegenden Buttons.
- Escape und Tastaturbedienung; reduzierte Bewegung; Offline-Neustart; interne Navigation ohne erneutes Intro.

## V0.32
Kategorienfilter, Detailansichten, Rücknavigation und Offlinezugriff auf 20 Übungen prüfen. Neue Übungsentwürfe sportfachlich prüfen und illustrieren.

## V0.33 – Mobility
24 Übungen, drei neue zeitgeführte Programme (CIR-007–009), jeweils 600 Sekunden Stationszeit. Bereitschaft und Erklärungen verlängern die Gesamtdauer. Seitenwechsel ausdrücklich benannt. Keine automatische Technikprüfung, neue Bilder fehlen. Vor Einsatz sportfachlich prüfen. Cloud weiterhin nur CIR-001. Live-Test: Auswahl, Seitenwechsel, Pause, Abbruch, Offline, Speicherung und fehlende Bilder prüfen.

## V0.34
Check daily home card, settings persistence, Monday rollover, rest day, opening correct circuit, completion vs abort, offline and midnight behavior. Check actual total duration and exercise suitability before youth use.

## V0.35
CIR-012/013 auswählen, Seitenansagen, Pausen, Abbruch und Historie prüfen. Rutschfeste freie Fläche, Augen offen, stabile Wand bei Bedarf. Keine maximale Geschwindigkeit. Dauer einschließlich manueller Stationswechsel messen. Neue Übungen vor Jugend-Einsatz fachlich prüfen.


## V0.36 – Prävention
FIT-031 bis FIT-036, CIR-014 (600 s Stationszeit, manuelle Bereitschaft je Station). Optional, Wochenplan unverändert. Keine Sprünge, keine Partnerfixierung. Bei Schmerzen abbrechen. Sportfachliche Freigabe und Smartphone-Test ausstehend. Test: alle Stationen, Seitenwechsel, Pause/Abbruch, lokale Historie und Offlinebetrieb prüfen. Neue Übungen ohne eigene Bilder.

## V0.37 – Oberkörper
FIT-037–044 und CIR-015, optional, Wochenplan unverändert. 600 Sekunden Stationszeit. Eigenwiderstand nur leicht, keine Maximalkraft. Stabile Wand erforderlich. Keine automatische Wiederholungszählung oder neuen Bilder. Sportfachliche Prüfung und Gerätetest offen. Test: Seitenwechsel, Sprachführung, Abbruch, Historie und Offlinebetrieb.

V0.38: Verify spoken limits, pauses, safe surface, no automatic jump counting, and optional program selection on device. Sports review pending.

### V0.39 – Beinkraft
FIT-051–058, CIR-018/019: freiwillige Programme mit je 600 Sekunden Stationszeit. Bei Schmerzen stoppen, keine Belastung bis zur Ermüdungsgrenze. Smartphone-Test: Seitenwechsel, Pausen, Sprachansagen, Speicherung und Abbruch prüfen. Neue Bilder und sportfachliche Freigabe offen. Wochenplan unverändert.

## V0.40
FIT-059–066, CIR-020/021: Rumpf und Rücken, je 600 Sekunden Stationszeit. Freiwillig, keine Änderung am Wochenplan. Praktisch prüfen: Hinweise, Seitenwechsel, Pausen, Abbruch, Speicherung, schmerzfreie Ausführung. Bilder und sportfachliche Freigabe offen.

## V0.41
Auf iPhone/Android alle Modi, Hörbarkeit, Sprachschalter, Pause/Fortsetzen, Hintergrundwechsel, Offline-Cache und lokale Historie prüfen. Freie Fläche und Aufwärmen erforderlich.


## V0.42
FIT-067–074 und CIR-022/023: Beweglichkeit, je 600 Sekunden Stationszeit. Neue Übungen ohne eigene Bilder oder automatische Erkennung. Schmerzfrei, keine erzwungene Dehnung. Smartphone-Test: beide Programme öffnen, Seitenwechsel, Sprache, Abbruch und Speicherung prüfen. Wochenplan unverändert.

V0.43: Stufenwechsel, Tagesprogramm-Aufruf, Sperre während Training, Speicherung der Stufe und Sprachansagen auf Smartphone prüfen.

### V0.44
Vier Wochen über Datumswechsel prüfen, Spieltag verschieben (auch Sonntag/Montag), freie Tage davor/danach, Ruhetag, gespeicherte Einstellungen nach Neustart, Tagesprogramm öffnen und Abschlussanzeige prüfen. Browser-/Smartphone- und sportfachliche Prüfung offen.

## V0.45
Test all eight program selections, audio, pause/resume, GPS loss, safe-area alternative, report ID, offline reload. Adult-supervised pilot; no maximal sprints.

V0.46: Alle sieben Programme im Browser und auf iPhone/Android prüfen; insbesondere Sicherheitsabfrage, Ablehnung und gleich lange Alternative, Ansagen, Unterbrechung, Standphasen und Abschlussprotokoll. Nur mit erwachsener Begleitung und sicherer Fläche testen. Keine Maximalsprints. Stationszeit ohne Bestätigungs-/Pausenzeit.

## V0.47
Test activation, replacement, cancellation, reload, start/end dates, rest and match days, and opening the selected daily circuit on iPhone and Android. Sport-specific review pending.

## V0.48
Auf Smartphone leere Historie, mehrere Wochen, Methodenwechsel, abgebrochene Übungen, fehlende Dauer, Planstart und Planende sowie Offline-Neuladen prüfen.

### V0.49
Check all 14 illustrations in library and applicable circuits, offline after service worker update. Review posture and movement with a qualified coach before player use. Draft illustrations do not replace supervision.

## V0.50 Alpha release gate
Before real player use: test fresh install/update and offline reload on iOS/Android; navigation and concurrent session locks; GPS loss and background pause; audible instructions; circuit completion/abort and persistence; corrupted storage and storage quota; trainer/player access isolation using synthetic accounts; export privacy; review all exercise doses and illustrations with qualified coach. Browser smoke test blocked by environment policy. No release approval for minors yet.

## V0.51
Test timer, early stop, hidden-tab cancellation, manual input bounds, local save/delete, variant separation, busy lock on iOS and Android. Review protocols with youth coach before use.

## V0.52
Fortschritt öffnen, Testwerte speichern und erneut öffnen; Varianten wechseln, Nullwert und fehlende Werte unterscheiden, Testobergrenze prüfen, Offline-Anzeige und Löschen der Testwerte prüfen.

### V0.53
Schwerpunkt wählen, freien Tag prüfen, Mannschaftstag und aktiven Entwicklungsplan prüfen, Tagesform auf Pause/locker ändern, empfohlenes Programm öffnen, nach Abschluss erneute Empfehlung prüfen. Wochenplan bleibt unverändert. Smartphone-Test offen.

## V0.54
Bibliothek: 120 Einträge, Kategorien, Detailansicht und Sicherheitshinweise auf Smartphone prüfen. Neue Übungen noch nicht geführt.

## V0.55
Neue Zirkel auf Smartphone testen: Seitenwechsel, freie Fläche, Ansagen, Pausen, Abbruch, Speicherung und tatsächliche Gesamtdauer. Sportfachliche Freigabe offen.

## V0.56
42 optionale Zirkel CIR-044–085, davon 35 kontrollierte Einheiten (600 s) und 7 beaufsichtigte Außenprogramme (780 s, 300 s Aufwärmen). Außenprogramme erfordern Sicherheitsbestätigung. Keine automatische Aufnahme in den Tagesplan. Manuelle Stationsfreigaben verlängern die Dauer. Sportfachliche Freigabe und Gerätetest offen. Prüfen: Abbruch der Sicherheitsbestätigung, Stationswechsel, lokale Speicherung, keine automatische Tagesplanänderung.

## V0.57
Auf Smartphone Stufenwahl, Vorschau, Speicherung der Stufe, Seitenwechsel und unveränderte Pausen prüfen. Außenprogramme bleiben einstufig.

V0.58: With test accounts migrate SQL, assign level 2 to one player and a team; verify another player cannot read or report it, wrong level cannot be selected as local completion, correct level can be reported once, legacy level 1 works, opening the program selects the correct level. Check logout and account changes. Server cannot independently verify local exercise completion.

## V0.59
Mit Testkonten Trainer/Spieler prüfen: Rollen, Filter, vier Status, CSV, Logout während Abruf, leere Ergebnisse, mobile Tabelle. Keine echten Spielerdaten vor Freigabe.

## V0.60 Freigabesperren
- [ ] Zwei Testkonten: A anmelden, Laufdaten abrufen, abmelden, B anmelden; keine Anzeige von A; verspätete Antwort/Refresh prüfen.
- [ ] Trainer abmelden: Export deaktiviert, Tabellen leer; Spieler darf Trainerdaten auch per REST nicht lesen.
- [ ] iOS/Android: 10-Minuten-Programm mit Übergängen stoppen; tatsächliche Dauer, Sprachführung, Unterbrechung und Offline-Neustart prüfen.
- [ ] GPS im Freien gegen bekannte Strecke prüfen; Bildschirm nicht sperren.
- [ ] Update von V0.59: lokale Historie erhalten, neuer Cache aktiv, Offline-Start möglich.
- [ ] SQL-Migration V0.58 mit Testdaten, RLS, Löschkonzept und Datenschutz für Minderjährige prüfen.
- [ ] Sportfachliche Prüfung aller Programme und Illustrationen vor Spielereinsatz.

### V0.61 – Startseite
Auf iPhone und Android alle sechs Schnellzugriffe und Traineraufgaben öffnen; Zielbereich und Navigation prüfen. Bei aktivem Training darf kein Schnellzugriff den Modus wechseln. Tagesempfehlung bei Pause, Spieltag und erledigtem Programm prüfen. Kleine Displays und große Systemschrift prüfen. Kein abgeschlossener Browser-/Gerätetest.

## V0.62
Fitness-Zirkel: getrennte Auswahl und aktive Trainingsansicht, Stationsfortschritt, große Zeitanzeige, nächste Station, Abbruchbestätigung. Manuelle Bereitschaft bleibt erhalten. Auf Smartphone prüfen: Start, Pause, Fortsetzen, Abbruch (auch Abbrechen des Dialogs), Abschluss, erneuter Start, Bildwechsel, kleine Displays. Kein neuer Cloud-Schemawechsel.


### V0.67 – Bildentwürfe
Sechs WebP-Entwürfe FIT-001–006, 1200 × 800, offline. Bibliothek, Zirkel, Core und Kniebeugenansicht verwenden neue Bilder. Acht weitere SVGs unverändert. Sportfachliche Freigabe offen (insbesondere Bird Dog diagonal, Schulterposition bei Stützen, dominante Markierungen). Auf iOS/Android online und nach Offline-Neustart prüfen. Keine SQL-Migration.

V0.68: Bildentwürfe in Bibliothek und Zirkel prüfen, insbesondere FIT-017/020; Offline-Neustart nach Cache-Update; Lesbarkeit auf kleinem Smartphone. Vorläufige Bilder nicht als alleinige Anleitung nutzen.

## V0.69 – Vereinsidentität
Originalwappen TV Kemnat proportional verkleinert, transparent, lokal und offline eingebunden: Startanimation, Kopfzeile, Profil; Wochenplan mit dezenter Textkennung. App-Icon und Übungsbilder unverändert. Smartphone-Test: Wappen, Kontrast, schmale Displays, Intro überspringen und Offline-Start prüfen.

### V0.70
- Heute: Normal/locker/Pause wählen, Titel und geöffnetes Programm vergleichen.
- Wochenplan, Trainingstage, Ziel, Entwicklungsplan und Zusatztraining öffnen; alle sechs Schnellzugriffe prüfen.
- Nach Abschluss zurück zu Heute: kein zusätzliches Basisprogramm anbieten.
- Wappen, Startanimation und Offline-Neustart auf iPhone/Android prüfen.

## V0.71
Check weekly calendar on iPhone/Android: date rollover, current day highlight, rest day, completed planned program, alternative program, narrow screen and offline reload.

V0.72: Test combined filters, empty results, reset, level selection, daily/assigned program opening after filtering, exercise search and offline reload on iPhone/Android. Verify no training can start from an empty result.

### V0.73
Fitnesszirkel starten, Bereitschaft, Wiederholungen, Countdown, Pause/Fortsetzen und Abbruch prüfen. Auf kleinem iPhone und Android sicherstellen, dass alle Tasten durch Scrollen erreichbar sind, auch im Querformat. App wechseln: automatische Pause prüfen. Nach Abschluss Navigation und lokale Speicherung prüfen.

## V0.74
Fitnesszirkel abschließen und abbrechen; Wappen, Stationszahlen, Zeit, freiwillige RPE, lokale Speicherung und Rückkehr prüfen. Smartphone-Test offen.

## V0.75
Auf Smartphone Fortschritt öffnen, leere Daten prüfen, Zirkel mit RPE abschließen, Wochenübersicht und RPE-Anzeige prüfen. Planwechsel und Ruhetag prüfen.

## V0.76
Mit Testkonten prüfen: Empfängeranzahl bei Mannschaft und Einzelspieler, Abbruch der Bestätigung, erfolgreiche Zuweisung, Logout und Auswertung.

## V0.77
Profil öffnen, beide Sprachoptionen ändern, neu laden und Übereinstimmung mit Trainingsansicht prüfen. Wochenplan- und Ziel-Verknüpfungen prüfen. Gerätehinweise sind keine Berechtigungsprüfung.

### V0.78 – Designprüfung
Auf iPhone und Android bei schmaler und breiter Ansicht prüfen: Wappen und Titel, Navigation, lange Programmnamen, Formularfelder, Wochenkalender, Trainer-Tabellen, Trainingsmodus und Abschluss. Auch große Systemschrift und Querformat testen. Keine Überlagerungen oder abgeschnittenen Bedienelemente akzeptieren.

## V0.79 – Freigabegates
- Lauf starten, unterbrechen, neu laden, wiederherstellen, fortsetzen und speichern. Mit Testdaten Speicherfehler simulieren: pausierter Lauf muss erhalten bleiben; erneut speichern.
- Offline nach erfolgreicher Erstinstallation neu starten; Update von V0.78 prüfen, lokale Historie und Einstellungen erhalten.
- iPhone/Android: GPS, Wachhaltung, Sprachansagen, Sensorberechtigungen, Unterbrechungen, Fitnesszirkel und Abschluss.
- Supabase ausschließlich mit Testkonten: Trainerzuweisung, Spielerabschluss, fremde Datenzugriffe verweigert, Logout, keine GPS-Koordinaten übertragen.
- Bildbibliothek: fehlende und provisorische Bilder vor breiter Freigabe prüfen.

## V0.80
Zentraler Testplan: BETA-TESTPLAN.tsv. Alle Einträge zunächst offen; automatisierte Tests ersetzen keine Geräte- oder Cloud-Freigabe.

## V0.81
Prüfen: Basisprogramm öffnen und abschließen, Alternative abschließen, Zusatzprogramm wählen, Traineraufgabe öffnen, Plan nach Tageswechsel ändern. Herkunft und Wochenübersicht kontrollieren. Kein Browser-Praxistest erfolgt.

V0.82: Empfehlung nach RPE 9 am Vortag, nach Beintraining und bei fehlender RPE prüfen. Keine medizinische Freigabe.

V0.83: Open exercise details and verify movement focus; after a completed leg/hip program on the previous day, check a free-day leg recommendation changes to mobility. Verify a mobility-only session does not trigger the leg rule. Check offline after update. Review tags with a qualified coach.

V0.84: test trainer assignment, player isolation, deletion, overlap, logout, reload, protected match days.

## V0.85 Trainingsgruppen
Nach schema.sql optional training-groups.sql einmal ausführen. Trainer können Gruppen erstellen, löschen und aktive Spieler mehrfach zuordnen. Fitnessaufgaben und Entwicklungspläne nutzen Gruppen als Empfängerauswahl; Zuweisungen sind Momentaufnahmen, spätere Gruppenänderungen ändern bestehende Aufgaben nicht. Listen nach Änderungen neu laden. Live-Test: zwei Teams, überlappende Gruppen, Zuweisung, Löschung, Spielerzugriff verweigert, Sitzungswechsel. Ohne Migration bleiben bisherige Empfänger verfügbar. Keine Live-Cloud-Prüfung.

### V0.86 – Saisonplanung
Manuelle lokale Saisonphase unter Wochenplan > Trainingstage einstellen. Sechs Phasen; keine automatische Kalenderzuordnung. Nur freie, nicht spielnahe Tage ohne Entwicklungsplan werden angepasst. Sommerpause: dort kein Basisprogramm. Tagesform bleibt vorrangig. Historische Tage bleiben erhalten. Praxistest: Phase wechseln, neu laden, Spieltag und Entwicklungsplan prüfen. Keine SQL-Migration.

V0.87: Neue vier Tests mit erwachsener Begleitung prüfen: Vorbereitung, Abbruch, Obergrenzen, manuelle Eingabe, getrennte Varianten und Seiten, Anzeige im Athletikprofil, Offline-Speicherung. Keine Maximalversuche.

V0.88: Profil mit leeren Daten, beiden Testvarianten und abgeschlossenen/abgebrochenen Einheiten prüfen. Smartphone-Test offen.

V0.89: Neue Techniklevel auswählen, Vorschau und Sprachansage prüfen, gleiche Stationszeiten und Pausen bestätigen. Bei Beschwerden abbrechen.

V0.90: Erholungscheck auf Smartphone prüfen: leer, mittel, stark, manuelle Pause, Tageswechsel, Löschen, Offline-Neustart. Keine Übertragung der Angaben.

## V0.91
Übungsbibliothek öffnen, Übungen verschiedener Kategorien wählen, Trainingswissen auf- und zuklappen; offline nach vollständigem Cache prüfen. Inhalte sportfachlich prüfen.

## V0.92
Academy auf Startseite öffnen, Suche und Themenfilter prüfen, richtige/falsche Antworten testen, offline erneut öffnen. Keine Speicherung der Antworten erwarten.


## V0.93 – Fokus Training
Academy bleibt ein freiwilliges Nachschlagewerk mit 12 Lernkarten. Quizdaten und Quizbedienung entfernt. Athletikprofil zeigt die Anzahl vergleichbarer Wiederholungsmessungen; keine Abzeichen, Serien oder zusätzlichen Speicherfelder. Praxistest: Lernkarten öffnen, Suche und Filter prüfen, keine Quizbedienung; Athletikprofil mit und ohne Messwerte öffnen.


## V0.94 – Trainerübersicht
Alphabetische Aufgabenübersicht je aktivem Spieler, einschließlich Spieler ohne Aufgaben. Bestehende Mannschafts-, Spieler- und Zeitraumfilter gelten. Zeitraum bedeutet Überschneidung der Aufgabenlaufzeit, nicht Meldedatum. Keine neuen personenbezogenen Daten oder SQL-Migration. Praxistest: Trainer laden, Filter wechseln, Null-Aufgaben prüfen, abmelden und kontrollieren, dass die Übersicht geleert ist.

V0.95: Auf iOS/Android Export, Dateiablage, Import auf frischem Gerät, erneuten Import, fehlerhafte Datei, Speichergrenze und Cloud-Sperre prüfen.

## V0.96 Offline-Praxistest
Online vollständig laden, alle Fenster schließen, erneut öffnen, Offline-Dateiprüfung im Profil ausführen. Flugmodus aktivieren, App neu öffnen, Fitnessprogramm starten und speichern, Bilder prüfen. Update während Training bereitstellen: keine erzwungene Aktivierung; nach Speichern alle Fenster schließen und erneut öffnen. Historie prüfen. GPS und lokale Stimme separat testen.

V0.97: Bildbestand im Profil prüfen (19/120). Übungsbibliothek und geführte Station mit und ohne Bild testen. Nach freigegebenem Bildimport Offline-Cache und neue Zuordnung prüfen; keine automatische fachliche Freigabe.

V0.98: Auf iPhone und Android prüfen: Heute → Tagestraining vorbereiten → richtige Übungsauswahl auf Level 1 → Sicherheitsbestätigung → Start. Pause muss die Tagesaktion ausblenden; Erholungscheck muss weiterhin Empfehlungen aktualisieren. Traineraufgaben, Wochenplaneinstellungen und Profil-Verweise prüfen. Trainingsnavigation während aktiver Einheit gesperrt. Kleine Bildschirmbreiten prüfen.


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
