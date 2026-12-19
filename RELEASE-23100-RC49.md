# Fitness-Lab V2.31.00-RC49 – GPS-/Fußballdatenanalyse

RC49 ist ein Validierungsstand ohne neue Nutzerkennzahlen. Die vorhandene Smartphone-GPS-Datenbasis wurde darauf geprüft, welche Fußball-Laufmetriken in RC50 konservativ berechnet werden können.

## Für RC50 freigegeben
- Distanz in Geschwindigkeitszonen aus qualitätsgeprüften, lückenlosen Segmenten.
- HSR-Distanz mit transparenter App-Schwelle 19,8 km/h.
- Sprintdistanz mit transparenter App-Schwelle >25,2 km/h.
- Anzahl zusammenhängender HSR-/Sprint-Ereignisse nur mit Mindestdauer/-distanz und Hysterese gegen GPS-Flattern.
- Längster zusammenhängender Sprint nur aus denselben qualitätsgeprüften Segmenten.
- Qualitäts-/Abdeckungsangabe; keine Hochrechnung fehlender GPS-Abschnitte.

## Nicht freigegeben
- Beschleunigungen und Bremsungen aus Smartphone-GPS.
- Richtungswechsel/Agility aus GPS.
- Exakte 10/20/30/40-m-Sprintzeiten aus GPS.
- Ballkontakte, Schüsse oder taktische Aktionen.
- Kennzahlen aus geschätzten Punkten oder über GPS-Lücken hinweg.

## Verbindliche RC50-Filter
- Nur nicht geschätzte Punkte desselben Segments.
- Beide Endpunkte mit gemeldeter Genauigkeit <=10 m.
- Positive, plausible aktive und reale Zeitdifferenz; keine Pausen/Lücken.
- Segmentgeschwindigkeit maximal 43,2 km/h entsprechend bestehendem Plausibilitätslimit.
- Hochgeschwindigkeitsereignisse müssen über mehrere Messpunkte/ausreichende Zeit bzw. Distanz bestätigt werden; Einzelspitzen zählen nicht.
- Ergebnisse werden als GPS-Schätzungen bezeichnet.

## Schwellen
Die App verwendet für Vergleichbarkeit zunächst absolute Auswertungszonen: HSR ab 19,8 km/h, Sprint über 25,2 km/h. Diese Grenzen sind in der Fußballliteratur verbreitet, aber nicht universell und insbesondere keine altersbezogene Norm für 13–16-Jährige. Eine spätere Individualisierung darf nur auf belastbaren persönlichen Daten beruhen.
