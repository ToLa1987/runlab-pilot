# Fitness-Lab – RC57.4-DEV: Kickplatz-Ablaufbilder
27.12.2026 · V2.31.00-RC57.4-DEV · Basis RC57.3-DEV

## Umsetzung
- 36 Übungen, jeweils drei individuell erstellte Ablaufbilder (108 insgesamt). Spieler A–D, vorhandene Bälle und Markierungen, Wand und Auslauf nach Übungsbeschreibung. Pass, Dribbling, Laufweg, Gehen und Blick über unterschiedliche Linienformen und Legende unterschieden. Beispielwege bei variablen Kommandos, keine maßstäblichen Spielfelder.
- Vor/Zurück-Tasten und optionaler automatischer Ablauf (1,8 s pro Bild, einmalig); Stoppen möglich, keine Daueranimation. Statisches erstes Bild in der Auswahl und im Live-Training; im Live-Bild explizit als Beispiel beschriftet und kein falsches Live-Kommando vorgetäuscht.
- Erhalten: vollständige Originaltexte, Dauer, Sicherheit, Sprachcoach, Wettbewerb, Trainingsablauf, lokale Speicherung. Keine neuen Trainingsprogramme. Nur Grafik-/Darstellungscode und Styles, sichtbare Version und Cache-Präfix geändert.
- Bildliche Beispiele ergänzen, ersetzen nicht die Übungsanleitung. Insbesondere Stationen, Pass-/Laufrichtungen und konkrete Wege sind schematisch; bei KP-026 ist die Rückkehr zur eigenen Station dargestellt, bei KP-032 ein beispielhafter Weg entlang der Markierungen.
- Noch offen: vollständige Browser-/iPhone-Safari-Kontrolle inkl. Layout bei unterschiedlichen Displaygrößen, Bedienung durch Jugendliche im Feld und sportfachliche Endfreigabe. Chromium-Startdatei vorhanden, ausführbare Browser-Binärdatei fehlt. Kein automatischer Praxistest behauptet.

## Prüfungen
375/375 bestehende und neue automatisierte Testdateien bestanden (374 unveränderte Tests + neuer rc574-kickplatz-frame-test.cjs).
Neuer Test: alle 108 Bilder, Spieler/Ball/Markierungen aus Katalog, Pfadtypen und Koordinaten, eindeutige SVGs, Vor/Zurück, einmaliger Ablauf, kein Trainingsstart/kein Speichereffekt. Alle 108 SVGs mit Sharp tatsächlich grafisch gerendert, sechs Bildtafeln visuell kontrolliert, Überlagerungen/kurze Pfeile/Stabilität der Markierungen nachgebessert. Keine vollständige App-Browseransicht gerendert. Standalone-Vorschau-Skripte syntaktisch überprüft.
