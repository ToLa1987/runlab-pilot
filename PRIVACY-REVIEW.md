# V0.99.1 – gezielte Datenschutzprüfung
- Cloud-Anfragen: nur konfigurierte HTTPS-Supabase-Adresse, keine Redirects, kein HTTP-Cache, kein Referrer. Tabellenliste begrenzt; Sitzungswechsel während Abruf/Paginierung verwirft Ergebnisse.
- Trainer-Laufexport: Schutz gegen führende Tabulatoren, Zeilenumbrüche und Formeln analog Fitness-CSV.
- schema.sql: RLS erlaubt aktiven Trainern projektweit Zugriff, nicht nur auf eigene Mannschaft. Mannschaftsfilter ist keine Zugriffsschranke. Vor Pilotbetrieb organisatorisch klären oder RLS erweitern.
- GPS-Routen bleiben lokal beim Lauf-Upload; unverschlüsselte lokale Backups können GPS enthalten. Auth-Tokens liegen im lokalen Browserspeicher. Gemeinsame Geräte vermeiden.
- Vor echten Minderjährigendaten: Rechtsgrundlage, Informationspflichten, Löschfristen, Verantwortlichkeit, Auftragsverarbeitung und reale RLS-Negativtests klären. Keine rechtliche Freigabe.
- Keine neue SQL-Migration. Keine vollständige Penetrationsprüfung; Tests nutzen simulierte Requests.
