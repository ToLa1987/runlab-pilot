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
