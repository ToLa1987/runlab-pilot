# RC60.9 DEV – Korrekturpaket auf Basis RC59.6
- Spielauswahl: native Radiofelder mit vollständiger anklickbarer Fläche, synchronisiert mit bestehendem Select; sinnvoller Umbruch Mannschaftstraining. Ursache des ursprünglichen Touchfehlers nicht im Browser reproduziert.
- Eigene Trainings: Übungsname und Dosis getrennt; Übungsdetail nutzt dieselbe Dialogfunktion wie Körperfitness. Zirkel-Liveansicht erhält Medienwechsel je Übung; bei Pause Video pausiert. Keine neuen Medien.
- Sprintserien 10/20/30/40 m: Livekarte und Kartenstatus auch im Taschenmodus ausgeblendet; keine Laufkarte im Sprint-Ergebnis. GPS-Aufzeichnung und Trainingssteuerung unverändert.
- Kickplatz: drei Handlungsschritte aufklappbar, ausführliche Hinweise erhalten.
- Gemeinsame CSS-Regeln für Dosiszeilen, Startbuttons, Dialoge und Ergebniskennzahlen; keine vollständige Migration sämtlicher Übergangs- und Ergebnisbildschirme auf gemeinsame Komponenten.
- Automatisiert: 381 Testdateien erfolgreich, darunter neuer statischer RC60-Test. Ein bestehender Quelltextvertrag (shared-image-view-test) auf neuen Bildknoten angepasst; ursprüngliche Bildzustandsprüfungen erhalten. 240 Medien unverändert. Browseraufruf lokal blockiert (ERR_BLOCKED_BY_ADMINISTRATOR), kein echter Touch-/Layout-/iPhone-Test. Vollständige visuelle Endabnahme offen.
