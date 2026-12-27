# Fitness-Lab V2.31.00-RC58.1-DEV
Basis: RC57.9-DEV · 27.12.2026.

RC58.1 – erste Korrekturen der visuellen Endabnahme (Quellcode- und automatisierte Interaktionsprüfung).
- Live-Mediensteuerung: zwei gleichwertige Spalten statt konkurrierender Drei-Spalten-Regeln; Umbruch und Fokusmarkierung.
- Live-Anleitung: gezielte Farbkontraste für drei Kurzschritte sowie Sicherheits-/Technikhinweise auch innerhalb der dunklen Trainingsansicht.
- Animationsstart: bei fehlgeschlagener Wiedergabe zeigt der Hinweis auf die tatsächlich erreichbare Animations-Schaltfläche. Veraltete asynchrone Fehlermeldungen nach Medienwechsel werden verworfen. Fallback für beschädigtes Bild, Video oder beide Medien; Anleitung bleibt verfügbar. Keine Änderung der Bild-/Videodateien.
- Version und Service-Worker-Cache konsistent. Bestehende Trainings-, Sicherheits-, Sprach-, Ergebnis- und Speicherlogik unverändert.

Keine vollständige visuelle Freigabe: lokale Chromium-Installation ohne ausführbare Browserdatei; separater Cloudbrowser erreicht den lokalen Testserver nicht. Reale Darstellung, iPhone, GPS und subjektive Sprachqualität bleiben offen.
