V1.00.0 – erster lokaler Integrationsstand, nicht Live-Freigabe. Neuer Heute-Bereich und separate adaptive Speicherung. Alte Funktionen bleiben im Archiv; alte Planung ist auf Heute ausgeblendet, nicht vollständig entfernt. Trainingsparameter sind vorläufig, Zeitbudget nicht automatisch garantiert, Variantenwechsel und Erholungslogik noch nicht vollständig. Keine Cloud-Übertragung der neuen Daten, keine Trainer-Ranglisten, kein Backup der neuen Daten über alte Backup-Funktion. Kein Browser-/iPhone-Test. Nur lokal testen, nicht veröffentlichen.

## V1.00.1
Separate navigation menus for training, progress and profile. Existing components retained; mobility and recovery program filters preselected. Legacy football calendar and manual assignment backend not removed. Browser test blocked by environment policy; syntax checked only. Not a release candidate.

## V1.00.2
All 120 IDs classified; running excluded from adaptive base. Estimated time includes rest and transitions; five provisional variant paths. No enforced rest timer; actual duration may differ. Recent adaptive sessions only, not legacy programs. Unit tests: 120 rules and 28 initial daily plans. Browser and youth-training review pending.

## V1.00.3
Geführter Ablauf: Fortschrittsanzeige, Timer mit Pause/Fortsetzen, Seitenwechsel, automatische Erholungspause und optionale Sprachansagen. Wiederholungen werden selbst gezählt. Browser-/iOS-Tests und Wiederaufnahme nach Neuladen offen.

## V1.00.4
Adaptive Fortschrittsübersicht, Zeitraumfilter, Übungsverlauf und Sitzungsdetails. Vorgaben sind keine gemessenen Bestleistungen. Alte Historie bleibt separat. Browser-/iOS-Test offen.

## V1.00.5
Freiwillige Testempfehlung (mindestens 7 Tage zwischen Standardtests, Wiederholung frühestens nach 28 Tagen), persönliche Bestwerte getrennt nach Variante. Bestehende 11 begrenzte Tests bleiben erhalten; keine neuen Maximaltests, keine Trainerbestätigung oder Cloud-Synchronisation. Browser-/iOS-Test offen.

V1.00.6: Trainer-Auswertung mit Zeitraum, Teamfilter, Einzelmeldungen und Standardtest-Rangliste. Neue SQL-Migration nur vorbereitet, nicht ausgeführt. Alte Aufgabenoberflächen ausgeblendet, Code und alte Cloud-Rechte nicht entfernt. Upload adaptiver Daten, Detailentwicklung, Bestätigung und CSV der neuen Daten fehlen. Bestehende Mitglieder-/Laufrechte sind weiter global für Trainer; vor Einsatz mit echten Daten zwingend einschränken. Trainer müssen Teamzuordnungen erhalten. Keine echten Daten getestet.

V1.00.7: Teamübersicht, lokaler kryptografischer Codegenerator, SQL-Entwurf zur Einschränkung der Kern-Tabellen, Administrator-Anleitung. Keine Live-Migration oder Browserprüfung.

## V1.00.8
Local adaptive draft checkpoints at start and after feedback; resume restarts current exercise, not timer. Completed sessions and manual diagnostic results uploaded on explicit device ownership confirmation, then online/periodic retry; duplicate primary keys ignored. No GPS included. Backup includes completed adaptive sessions and levels, not drafts or credentials. Existing local history remains separate. Cloud migration and multi-account/browser tests still required. Sync sends all records again; no incremental acknowledgement ledger. No cloud restore yet. Storage failure and concurrent tabs require further testing.

## V1.00.10
Mobile hierarchy, primary CTA, compact exercise instructions, explicit run navigation, confirmation before ending an active exercise. Browser/device validation pending.

## V1.00.11
Adaptive planning: recent completed exercise groups affect load selection; extra sessions default to mobility/recovery; jump group limited to three exercises and six repetitions per exercise (timed drills capped at 20 seconds). Progression paths begin at their first variant and advance only after reaching the existing threshold. Repeated gentle mobility is allowed to fill estimated duration. Estimates are not measured duration. Legacy programs and individual exercise prescriptions still need specialist review; no browser/device test performed.

## V1.00.13 – Offline und Datensicherheit
- Browser-Speicherschutz auf ausdrücklichen Wunsch über Storage API; keine Garantie gegen manuelles Löschen.
- Cache-Namen nach App-Scope getrennt, alte scope-fremde Caches werden nicht gelöscht. Alte unqualifizierte Caches bleiben bestehen.
- Exporthinweis nennt persönliche Daten und GPS-Strecken; bestehender JSON-Import bleibt unverändert (Zusammenführen, lokale Daten haben Vorrang).
- Gerätewechsel: Export auf Altgerät, Datei sicher übertragen, Import auf Neugerät. Keine Cloud. Nur abgeschlossene Trainings und unterstützte Einstellungen; laufende Entwürfe nicht exportiert.
- Browser-/iPhone- und tatsächlicher Offline-Test noch offen.

V1.01.0: Local Test, Versionsanzeige und Cache aktualisiert, Testannahmen korrigiert, Praxistestplan LOCAL-TEST-V101.md.
