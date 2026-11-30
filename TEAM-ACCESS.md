# V1.00.7 – Administrator-Pilot
Nicht veröffentlichen oder mit echten Jugenddaten nutzen, bevor alle Alt-Policies geprüft und Mehrkontentests bestanden sind.
1. Supabase: öffentliche Registrierung deaktivieren. Schema und adaptive-cloud.sql installieren, dann team-access.sql. Keine Service-Role-Schlüssel in GitHub oder Browser.
2. Lokal `node access-code.mjs` ausführen. Pro Person neuer Code. In Auth Users einen Benutzer mit ausgegebener synthetischer E-Mail und Passwort anlegen und administrativ bestätigen. Keine echte Spieler-E-Mail erforderlich.
3. In runlab_members die Auth-UUID, Anzeigename und Rolle eintragen. In runlab_teams Mannschaft anlegen. In runlab_assignments UUID und Team-ID verbinden. Mehrere Trainer durch mehrere Zuordnungen. Code vertraulich übergeben, nicht in Repository speichern.
4. Entzug: Zuordnung entfernen oder Mitglied active=false setzen; bei verlorenem Gerät Auth-Sitzungen widerrufen und Passwort ändern. Bereits lokal gespeicherte Daten werden dadurch nicht gelöscht.
5. App nutzt bestehende Code-Anmeldung und gespeicherte Refresh-Sitzung. Kein garantierter dauerhafter Login (Browser-Speicher kann gelöscht werden). Kein automatischer Upload adaptiver Daten in dieser Version.
6. Test mit zwei Teams, zwei Trainern und Spielern: fremde Mitglieder, Zuordnungen, Läufe und adaptive Daten dürfen nicht lesbar sein. Alte Aufgaben-/Gruppen-/Plan-Tabellen separat prüfen oder deaktivieren. SQL nicht live getestet. Trainerverwaltung in App nur lesend; Anlage/Entzug durch Administrator. Kosten nicht verifiziert.
