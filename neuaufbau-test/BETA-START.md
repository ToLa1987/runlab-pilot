# Fitness-Lab V0.99.5 – Live-Testkandidat

Stand: 30.11.2026. Keine Freigabe für den regulären Jugendbetrieb. Technischer Release-Kandidat; keine neue Trainingslogik oder SQL-Migration.

## Installation und Aktualisierung
1. Bestehendes Repository und persönliche lokale Daten vor Änderungen sichern. ZIP in einen separaten Ordner entpacken.
2. App-Dateien in das bestehende Repository übernehmen (index.html muss im veröffentlichten Stammverzeichnis liegen). Bestehende cloud-config.js mit öffentlicher Projektkonfiguration sichern und wieder übernehmen, falls bereits eingerichtet. Keine privaten Schlüssel veröffentlichen.
3. Im bestehenden Git-Arbeitsordner `git status`, `git add -A`, `git diff --cached --stat`, `git commit -m "Fitness-Lab V0.99.5 Live-Testkandidat"`, `git push` ausführen. Vor dem Commit Änderungen prüfen. Keine erzwungenen Pushes.
4. Deployment über bestehendes HTTPS-Hosting abwarten. App online öffnen, schließen und erneut öffnen; Versionsanzeige V0.99.5 prüfen. Bei gleicher Origin bleiben lokale Daten normalerweise erhalten. Browserdaten nicht löschen.
5. iPhone: Safari > Teilen > Zum Home-Bildschirm. Android: Browser-Menü > App installieren / Zum Startbildschirm. Lokaler Desktop-Test: `python -m http.server 8000` im App-Ordner, dann http://localhost:8000.

## Cloud (optional, nur Testkonten)
Lokale Fitnessfunktionen benötigen keine Cloud. Neues Supabase-Testprojekt in EU-Region anlegen. Öffentliche Registrierung deaktivieren. Bei einer frischen Datenbank SQL-Dateien in dieser Reihenfolge ausführen: schema.sql, tasks.sql, program-tasks.sql, program-tasks-v058.sql, training-groups.sql, central-plans.sql. Bei bestehender Datenbank nur noch nicht angewandte Migrationen nach Sicherung ausführen. Testkonten manuell anlegen und Rollen/Teams gemäß README V0.8–0.10 zuordnen. Technische Adresse z.B. spieler01@runlab.invalid, zufälliges Passwort mindestens 16 Zeichen ohne Doppelpunkt. Zugangscode spieler01:PASSWORT. cloud-config.js: Projekt-URL und ausschließlich öffentlichen anon/publishable key eintragen. Bei späterer Konfigurationsänderung Cache-Version erhöhen. Keine service_role-Schlüssel. Trainer sehen alle Spieler im Projekt. Keine echten Kinderdaten vor Datenschutz- und Berechtigungsprüfung.

## Freigabekriterien
Alle P0-Tests in BETA-TESTPLAN.tsv auf echten Geräten bzw. Testdatenbank bestehen; Fehler dokumentieren und erneut testen. Fachliche Prüfung der Trainingsprogramme und Bilder sowie Datenschutzprüfung vor Jugendbetrieb. Keine GPS-Hintergrundaufzeichnung versprechen. Sensoren zählen keine korrekte Bewegungsausführung nach. Trainingsabschlüsse sind Eigenmeldungen. Bilder teilweise vorläufig oder fehlend. Manuelle lokale Sicherung verfügbar; keine garantierte Datensicherung bei Geräteverlust. Kostenloser Betrieb hängt von Hosting-/Cloud-Kontingenten ab.

## Weiterentwicklung
V0.81: historische Wochenpläne und eindeutige Zuordnung von Basis-, Zusatz- und Trainertraining. V0.82: konservative Belastungssteuerung. Hardware- und Cloud-Änderungen erst nach praktischer Prüfung. V1.00 erst nach Freigabekriterien.

## V0.85 Trainingsgruppen
Nach schema.sql optional training-groups.sql einmal ausführen. Trainer können Gruppen erstellen, löschen und aktive Spieler mehrfach zuordnen. Fitnessaufgaben und Entwicklungspläne nutzen Gruppen als Empfängerauswahl; Zuweisungen sind Momentaufnahmen, spätere Gruppenänderungen ändern bestehende Aufgaben nicht. Listen nach Änderungen neu laden. Live-Test: zwei Teams, überlappende Gruppen, Zuweisung, Löschung, Spielerzugriff verweigert, Sitzungswechsel. Ohne Migration bleiben bisherige Empfänger verfügbar. Keine Live-Cloud-Prüfung.

### V0.86 – Saisonplanung
Manuelle lokale Saisonphase unter Wochenplan > Trainingstage einstellen. Sechs Phasen; keine automatische Kalenderzuordnung. Nur freie, nicht spielnahe Tage ohne Entwicklungsplan werden angepasst. Sommerpause: dort kein Basisprogramm. Tagesform bleibt vorrangig. Historische Tage bleiben erhalten. Praxistest: Phase wechseln, neu laden, Spieltag und Entwicklungsplan prüfen. Keine SQL-Migration.


## V0.93 – Fokus Training
Academy bleibt ein freiwilliges Nachschlagewerk mit 12 Lernkarten. Quizdaten und Quizbedienung entfernt. Athletikprofil zeigt die Anzahl vergleichbarer Wiederholungsmessungen; keine Abzeichen, Serien oder zusätzlichen Speicherfelder. Praxistest: Lernkarten öffnen, Suche und Filter prüfen, keine Quizbedienung; Athletikprofil mit und ohne Messwerte öffnen.

## V0.99.1
Gezielte Cloud- und CSV-Härtung; offene Datenschutz- und Live-Prüfungen siehe PRIVACY-REVIEW.md.

## V0.99.2
Trainingsprüfung: siehe TRAINING-REVIEW.md. Sprungzirkel CIR-016 freiwillig und beaufsichtigt; Sicherheitsbestätigung vor Zirkelstart. Live prüfen: Übergangszeiten, Pausen, Aufsicht und Belastung.


## V0.99.3
Fünf zusätzliche Technikvarianten-Programme (CIR-012, 042, 053, 076, 077), jeweils Level 2 und 3. 179 Fitnessvarianten + 15 Laufprogramme = 194. Zeiten, Pausen und Übungs-IDs unverändert. Live prüfen: Hinweise verständlich, Balance mit sicherer Abstützmöglichkeit, keine automatische Steigerung.

### V0.99.4 – Bilddarstellung
Vorläufige Bilder bleiben unverändert. Gemeinsame Bildsteuerung für Bibliothek, Core und Zirkel: fehlende oder nicht ladbare Bilder werden ausgeblendet, Textanleitung bleibt sichtbar. Keine wiederholte src-Zuweisung pro Timer-Update. Live prüfen: kleine Displays, Offline-Bilder, Stationswechsel und fehlende Bilder. Keine fachliche Bildfreigabe.

## V0.99.5
Verbindlicher Teststand; keine neue Trainingslogik. Siehe LIVE-START.md. Alle praktischen Prüfungen bleiben offen.
