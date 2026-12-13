const exercises = [
  {
    "id": "FIT-001",
    "name": "Liegestütze",
    "group": "Oberkörper",
    "cue": "Körper gerade halten, Ellenbogen schräg nach hinten führen. Bei Bedarf Hände erhöht aufstützen."
  },
  {
    "id": "FIT-002",
    "name": "Kniebeugen",
    "group": "Beine",
    "cue": "Fersen am Boden lassen, Knie in Fußrichtung führen. Nur kontrolliert tief gehen."
  },
  {
    "id": "FIT-003",
    "name": "Unterarmstütz",
    "group": "Rumpf",
    "cue": "Ruhig atmen, Hüfte nicht absinken lassen."
  },
  {
    "id": "FIT-004",
    "name": "Bird Dog",
    "group": "Rücken",
    "cue": "Becken parallel zum Boden halten, Rücken nicht überstrecken."
  },
  {
    "id": "FIT-005",
    "name": "Beckenheben",
    "group": "Beine & Rücken",
    "cue": "Nicht ins Hohlkreuz drücken, Kopf liegen lassen."
  },
  {
    "id": "FIT-006",
    "name": "Seitstütz",
    "group": "Rumpf",
    "cue": "Ellenbogen unter der Schulter; leichter mit angewinkelten Knien."
  },
  {
    "id": "FIT-007",
    "name": "Ausfallschritt rückwärts",
    "group": "Beine",
    "cue": "Vorderes Knie folgt der Fußrichtung, vordere Ferse bleibt unten."
  },
  {
    "id": "FIT-008",
    "name": "Standwaage",
    "group": "Gleichgewicht",
    "cue": "Becken gerade halten, bei Bedarf abstützen."
  },
  {
    "id": "FIT-009",
    "name": "Wadenheben",
    "group": "Beine",
    "cue": "Nicht federn, bei Bedarf an einer Wand abstützen."
  },
  {
    "id": "FIT-010",
    "name": "Dead Bug",
    "group": "Rumpf",
    "cue": "Rücken ruhig halten, Bewegung verkleinern wenn er sich stark wölbt."
  },
  {
    "id": "FIT-011",
    "name": "Schultertippen",
    "group": "Oberkörper",
    "cue": "Becken ruhig halten, bei Bedarf auf den Knien stützen."
  },
  {
    "id": "FIT-012",
    "name": "Einbeiniges Beckenheben",
    "group": "Beine & Rücken",
    "cue": "Becken waagerecht halten, nicht ins Hohlkreuz drücken."
  },
  {
    "id": "FIT-013",
    "name": "Einbeinstand",
    "group": "Gleichgewicht",
    "cue": "Augen offen, nahe einer stabilen Wand üben."
  },
  {
    "id": "FIT-014",
    "name": "Seitlicher Ausfallschritt",
    "group": "Beine",
    "cue": "Ganzer Fuß bleibt am Boden, Knie folgt Fußrichtung."
  },
  {
    "id": "FIT-015",
    "name": "90/90-Hüftrotation",
    "group": "Beweglichkeit",
    "cue": "Nur schmerzfreien Bewegungsumfang nutzen."
  },
  {
    "id": "FIT-016",
    "name": "Hüftbeugerdehnung",
    "group": "Beweglichkeit",
    "cue": "Kein Hohlkreuz, nicht wippen."
  },
  {
    "id": "FIT-017",
    "name": "Sprunggelenkmobilisation",
    "group": "Beweglichkeit",
    "cue": "Vordere Ferse bleibt am Boden."
  },
  {
    "id": "FIT-018",
    "name": "Adduktorenmobilisation",
    "group": "Beweglichkeit",
    "cue": "Nur im schmerzfreien Bereich bewegen."
  },
  {
    "id": "FIT-019",
    "name": "Brustwirbelsäulenrotation",
    "group": "Beweglichkeit",
    "cue": "Knie zusammenlassen, nicht in die Drehung zwingen."
  },
  {
    "id": "FIT-020",
    "name": "Wadendehnung",
    "group": "Beweglichkeit",
    "cue": "Ruhig atmen, hinteres Knie gestreckt lassen."
  },
  {
    "id": "FIT-021",
    "name": "Dynamisches Beinschwingen",
    "group": "Beweglichkeit",
    "cue": "Klein beginnen, nicht ruckartig schwingen."
  },
  {
    "id": "FIT-022",
    "name": "Hintere Oberschenkel dehnen",
    "group": "Beweglichkeit",
    "cue": "Rücken lang halten, nicht wippen."
  },
  {
    "id": "FIT-023",
    "name": "Vordere Oberschenkel dehnen",
    "group": "Beweglichkeit",
    "cue": "Knie nebeneinander, nicht am Fuß reißen."
  },
  {
    "id": "FIT-024",
    "name": "Ausfallschritt mit Rotation",
    "group": "Beweglichkeit",
    "cue": "Knie stabil halten, nur schmerzfrei drehen."
  },
  {
    "id": "FIT-025",
    "name": "Tandemstand",
    "group": "Gleichgewicht",
    "cue": "Augen offen, nahe einer stabilen Wand."
  },
  {
    "id": "FIT-026",
    "name": "Einbeinstand mit Reichbewegung",
    "group": "Gleichgewicht",
    "cue": "Kleine Reichweite, Standknie in Fußrichtung."
  },
  {
    "id": "FIT-027",
    "name": "Fersen-Zehen-Wechsel",
    "group": "Koordination",
    "cue": "Langsam, bei Bedarf an der Wand abstützen."
  },
  {
    "id": "FIT-028",
    "name": "Kreuzmarsch auf der Stelle",
    "group": "Koordination",
    "cue": "Aufrecht bleiben, ohne Sprung."
  },
  {
    "id": "FIT-029",
    "name": "Vier-Richtungs-Tippen",
    "group": "Koordination",
    "cue": "Standbein leicht beugen, langsam beginnen."
  },
  {
    "id": "FIT-030",
    "name": "Seitwärtsschritt mit Stopp",
    "group": "Koordination",
    "cue": "Freie rutschfeste Fläche, kein Sprint."
  },
  {
    "id": "FIT-031",
    "name": "Kleine einbeinige Kniebeuge",
    "group": "Prävention",
    "cue": "Knie in Fußrichtung führen; bei Bedarf abstützen."
  },
  {
    "id": "FIT-032",
    "name": "Adduktorenheben in Seitenlage",
    "group": "Prävention",
    "cue": "Becken ruhig halten, nicht mit Schwung heben."
  },
  {
    "id": "FIT-033",
    "name": "Fersendruck in Rückenlage",
    "group": "Prävention",
    "cue": "Becken am Boden lassen, ruhig atmen, nicht maximal drücken."
  },
  {
    "id": "FIT-034",
    "name": "Einbeiniges Wadenheben",
    "group": "Prävention",
    "cue": "Nicht federn; bei Bedarf beide Beine nutzen."
  },
  {
    "id": "FIT-035",
    "name": "Landeposition ohne Sprung",
    "group": "Prävention",
    "cue": "Füße bleiben am Boden, Knie folgen der Fußrichtung."
  },
  {
    "id": "FIT-036",
    "name": "Seitliches Beinheben",
    "group": "Prävention",
    "cue": "Becken nicht nach hinten rollen, Fuß nach vorne ausrichten."
  },
  {
    "id": "FIT-037",
    "name": "Wandliegestütze",
    "group": "Oberkörper",
    "cue": "Körper gerade halten, Füße rutschfest, Ellenbogen schräg nach hinten."
  },
  {
    "id": "FIT-038",
    "name": "Knie-Liegestütze",
    "group": "Oberkörper",
    "cue": "Nicht ins Hohlkreuz fallen; nur schmerzfrei bewegen."
  },
  {
    "id": "FIT-039",
    "name": "Schulterblatt-Liegestütze",
    "group": "Oberkörper",
    "cue": "Ellenbogen gestreckt lassen, kleine Bewegung aus den Schulterblättern."
  },
  {
    "id": "FIT-040",
    "name": "W-Heben in Bauchlage",
    "group": "Oberkörper",
    "cue": "Blick zum Boden, Nacken locker, Brustkorb nicht hochreißen."
  },
  {
    "id": "FIT-041",
    "name": "Wall Slides",
    "group": "Oberkörper",
    "cue": "Rippen nicht vorschieben; nur schmerzfrei bewegen, Wandkontakt nicht erzwingen."
  },
  {
    "id": "FIT-042",
    "name": "Bizepscurl mit Eigenwiderstand",
    "group": "Oberkörper",
    "cue": "Leichter Eigenwiderstand, Handgelenk gerade, ruhig atmen."
  },
  {
    "id": "FIT-043",
    "name": "Trizepsstrecken mit Eigenwiderstand",
    "group": "Oberkörper",
    "cue": "Oberarm ruhig halten, nicht maximal drücken."
  },
  {
    "id": "FIT-044",
    "name": "Handflächen-Druck",
    "group": "Oberkörper",
    "cue": "Schultern locker lassen und ruhig atmen."
  },
  {
    "id": "FIT-045",
    "name": "Kleine Strecksprünge",
    "group": "Explosivität",
    "cue": "Nur drei Sprünge pro Satz, keine maximalen Höhen; bei unsicherer Landung stoppen."
  },
  {
    "id": "FIT-046",
    "name": "Sprung mit Landestopp",
    "group": "Explosivität",
    "cue": "Freie rutschfeste Fläche, Knie in Fußrichtung."
  },
  {
    "id": "FIT-047",
    "name": "Seitlicher Minimalsprung",
    "group": "Explosivität",
    "cue": "Richtungen abwechseln, kein Tempo erzwingen."
  },
  {
    "id": "FIT-048",
    "name": "Schnelle Fußwechsel ohne Sprung",
    "group": "Explosivität",
    "cue": "Ohne Sprung, jederzeit kontrolliert stoppen können."
  },
  {
    "id": "FIT-049",
    "name": "Explosives Aufrichten ohne Sprung",
    "group": "Explosivität",
    "cue": "Füße bleiben am Boden, Knie nicht ruckartig durchstrecken."
  },
  {
    "id": "FIT-050",
    "name": "Einbeiniger Landestopp ohne Sprung",
    "group": "Explosivität",
    "cue": "Kein Sprung; bei Bedarf hinteren Fuß zur Hilfe absetzen."
  },
  {
    "id": "FIT-051",
    "name": "Split Squat",
    "group": "Beine",
    "cue": "Vordere Ferse unten, Knie in Fußrichtung; bei Bedarf abstützen."
  },
  {
    "id": "FIT-052",
    "name": "Kniebeuge mit Pause",
    "group": "Beine",
    "cue": "Fersen unten, nur schmerzfreie Tiefe."
  },
  {
    "id": "FIT-053",
    "name": "Hüftknick im Stand",
    "group": "Beine",
    "cue": "Rücken in natürlicher Position halten, Bewegung aus der Hüfte."
  },
  {
    "id": "FIT-054",
    "name": "Beckenheben mit Fersen weiter vorne",
    "group": "Beine",
    "cue": "Bei Krampf stoppen, Fersen näher heranstellen; kein Hohlkreuz."
  },
  {
    "id": "FIT-055",
    "name": "Wadenheben mit gebeugten Knien",
    "group": "Beine",
    "cue": "Kniebeugung beibehalten, nicht federn."
  },
  {
    "id": "FIT-056",
    "name": "Muschel in Seitenlage",
    "group": "Beine",
    "cue": "Becken nicht nach hinten rollen, Füße zusammenlassen."
  },
  {
    "id": "FIT-057",
    "name": "Knieheben mit Eigenwiderstand",
    "group": "Beine",
    "cue": "Nur leichter Druck, ruhig atmen; bei Bedarf abstützen."
  },
  {
    "id": "FIT-058",
    "name": "Beckenheben mit Marschieren",
    "group": "Beine",
    "cue": "Becken waagerecht halten; bei Bedarf normales Beckenheben."
  },
  {
    "id": "FIT-059",
    "name": "Bauchspannung in Rückenlage",
    "group": "Rumpf",
    "cue": "Nicht pressen oder die Luft anhalten."
  },
  {
    "id": "FIT-060",
    "name": "Fersengleiten",
    "group": "Rumpf",
    "cue": "Ferse am Boden, Becken ruhig halten."
  },
  {
    "id": "FIT-061",
    "name": "Kleiner Curl-up",
    "group": "Rumpf",
    "cue": "Nacken locker halten, nicht am Kopf ziehen; ruhig ausatmen."
  },
  {
    "id": "FIT-062",
    "name": "Seitstütz auf Knien",
    "group": "Rumpf",
    "cue": "Schulter, Hüfte und Knie in einer Linie halten; ruhig atmen."
  },
  {
    "id": "FIT-063",
    "name": "Vierfüßler mit Knieentlastung",
    "group": "Rumpf",
    "cue": "Rücken ruhig halten, bei Ermüdung sofort absetzen."
  },
  {
    "id": "FIT-064",
    "name": "Armheben in Bauchlage",
    "group": "Rücken",
    "cue": "Blick zum Boden, Becken am Boden lassen, kein Hohlkreuz."
  },
  {
    "id": "FIT-065",
    "name": "Becken kippen",
    "group": "Rücken",
    "cue": "Kleine schmerzfreie Bewegung, ruhig atmen."
  },
  {
    "id": "FIT-066",
    "name": "Vierfüßler-Rückschieben",
    "group": "Rücken",
    "cue": "Hände am Boden lassen; nur angenehme Bewegungsweite."
  },
  {
    "id": "FIT-067",
    "name": "Schulterkreisen",
    "group": "Beweglichkeit",
    "cue": "Kleine schmerzfreie Kreise, Nacken locker."
  },
  {
    "id": "FIT-068",
    "name": "Armöffnen im Stand",
    "group": "Beweglichkeit",
    "cue": "Schultern locker, Rippen nicht nach vorne schieben."
  },
  {
    "id": "FIT-069",
    "name": "Brustdehnung an der Wand",
    "group": "Beweglichkeit",
    "cue": "Nur leichtes Ziehen in der Brust, kein Schmerz in der Schulter."
  },
  {
    "id": "FIT-070",
    "name": "Trizepsdehnung",
    "group": "Beweglichkeit",
    "cue": "Nicht am Ellenbogen ziehen, Kopf aufrecht halten."
  },
  {
    "id": "FIT-071",
    "name": "Katze-Kuh",
    "group": "Beweglichkeit",
    "cue": "Langsam atmen, keine Endposition erzwingen."
  },
  {
    "id": "FIT-072",
    "name": "Hüftkreisen im Stand",
    "group": "Beweglichkeit",
    "cue": "Füße bleiben stabil, kleine schmerzfreie Kreise."
  },
  {
    "id": "FIT-073",
    "name": "Gesäßdehnung in Rückenlage",
    "group": "Beweglichkeit",
    "cue": "Kein Druck auf das Knie; nur leichtes Ziehen im Gesäß."
  },
  {
    "id": "FIT-074",
    "name": "Fußgelenkkreisen",
    "group": "Beweglichkeit",
    "cue": "Unterschenkel ruhig halten, nur schmerzfrei bewegen."
  },
  {
    "id": "FIT-075",
    "name": "Antrittshaltung mit Wandstütz",
    "group": "Antritt und Schnelligkeit",
    "cue": "Nutze eine stabile Wand und rutschfesten Boden. Halte die Körperlinie gerade und beide Füße am Boden."
  },
  {
    "id": "FIT-076",
    "name": "Startschritt aus Schrittstellung",
    "group": "Antritt und Schnelligkeit",
    "cue": "Kurzer Schritt, kontrolliert zurück. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-077",
    "name": "Drehschritt aus Seitstellung",
    "group": "Antritt und Schnelligkeit",
    "cue": "Setze beim Drehen die Füße um und halte den Schritt klein. Übe auf rutschfestem Boden."
  },
  {
    "id": "FIT-078",
    "name": "Tempowechsel auf der Stelle",
    "group": "Antritt und Schnelligkeit",
    "cue": "Kleine Schritte, Tempo nur moderat steigern. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-079",
    "name": "Reaktionsschritt auf Signal",
    "group": "Antritt und Schnelligkeit",
    "cue": "Nicht auf das Handy schauen; kein maximaler Antritt. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-080",
    "name": "Sprinttechnik mit Wandstütz",
    "group": "Antritt und Schnelligkeit",
    "cue": "Stütze dich an einer stabilen Wand ab. Halte das Becken ruhig und setze den Fuß kontrolliert unter der Hüfte ab. Springe nicht."
  },
  {
    "id": "FIT-081",
    "name": "Schnelle Füße mit Stopp",
    "group": "Antritt und Schnelligkeit",
    "cue": "Tempo über mehrere kleine Schritte senken. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-082",
    "name": "Richtungswechsel im Stand",
    "group": "Antritt und Schnelligkeit",
    "cue": "Füße beim Drehen umsetzen. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-083",
    "name": "A-Marsch",
    "group": "Lauftechnik",
    "cue": "Aufrecht bleiben, Fuß kontrolliert aufsetzen. Nur auf freier, ebener, rutschfester, verkehrsfreier Fläche nach Aufwärmen; bei Sprüngen und schnellen Läufen mit Aufsicht."
  },
  {
    "id": "FIT-084",
    "name": "A-Skipping am Platz",
    "group": "Lauftechnik",
    "cue": "Wärme dich vorher auf, lande weich und bleibe bei kleinen Sprüngen unter Aufsicht. Im Zirkel höchstens drei federnde Kontakte, dann ruhen."
  },
  {
    "id": "FIT-085",
    "name": "Fußgelenkarbeit am Platz",
    "group": "Lauftechnik",
    "cue": "Fersen kontrolliert heben und senken. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-086",
    "name": "Anfersen am Platz",
    "group": "Lauftechnik",
    "cue": "Knie locker unter dem Körper halten. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-087",
    "name": "Kniehebelauf am Platz",
    "group": "Lauftechnik",
    "cue": "Rumpf aufrecht, Knie nur moderat heben. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-088",
    "name": "Armarbeit im Stand",
    "group": "Lauftechnik",
    "cue": "Schultern locker, Arme nicht quer vor den Körper ziehen."
  },
  {
    "id": "FIT-089",
    "name": "Frequenzsteigerung am Platz",
    "group": "Lauftechnik",
    "cue": "Schritte klein halten und Tempo langsam senken. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-090",
    "name": "Seitliche Nachstellschritte",
    "group": "Lauftechnik",
    "cue": "Füße nicht kreuzen. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-091",
    "name": "Sprung aus Pause",
    "group": "Explosivität",
    "cue": "Drei Wiederholungen, dann Pause. Knie in Fußrichtung führen. Nur auf freier, ebener, rutschfester, verkehrsfreier Fläche nach Aufwärmen; bei Sprüngen und schnellen Läufen mit Aufsicht."
  },
  {
    "id": "FIT-092",
    "name": "Sprung mit Armschwung",
    "group": "Explosivität",
    "cue": "Nicht maximal springen; vor dem nächsten Sprung stabil stehen. Nur auf freier, ebener, rutschfester, verkehrsfreier Fläche nach Aufwärmen; bei Sprüngen und schnellen Läufen mit Aufsicht."
  },
  {
    "id": "FIT-093",
    "name": "Linienhüpfen vor und zurück",
    "group": "Explosivität",
    "cue": "Nur drei Zyklen, dann Pause. Leise und weich landen. Nur auf freier, ebener, rutschfester, verkehrsfreier Fläche nach Aufwärmen; bei Sprüngen und schnellen Läufen mit Aufsicht."
  },
  {
    "id": "FIT-094",
    "name": "Linienhüpfen seitlich",
    "group": "Explosivität",
    "cue": "Nur drei Zyklen, dann Pause. Knie in Fußrichtung halten. Nur auf freier, ebener, rutschfester, verkehrsfreier Fläche nach Aufwärmen; bei Sprüngen und schnellen Läufen mit Aufsicht."
  },
  {
    "id": "FIT-095",
    "name": "Schritt und kleiner Sprung",
    "group": "Explosivität",
    "cue": "Erst beide Füße aufsetzen, dann abspringen. Weich landen. Nur auf freier, ebener, rutschfester, verkehrsfreier Fläche nach Aufwärmen; bei Sprüngen und schnellen Läufen mit Aufsicht."
  },
  {
    "id": "FIT-096",
    "name": "Landung aus Zehenstand",
    "group": "Explosivität",
    "cue": "Kein Sprung nötig. Knie in Fußrichtung führen."
  },
  {
    "id": "FIT-097",
    "name": "Gegengleicher Knie-Ellenbogen-Kontakt",
    "group": "Koordination",
    "cue": "Kontakt nicht erzwingen; ruhig und kontrolliert bewegen."
  },
  {
    "id": "FIT-098",
    "name": "Schrittfolge vor-seit-zurück",
    "group": "Koordination",
    "cue": "Gehe langsam und setze nach jeder Richtung beide Füße stabil in der Mitte auf."
  },
  {
    "id": "FIT-099",
    "name": "Überkreuzschritt am Platz",
    "group": "Koordination",
    "cue": "Langsam kreuzen und zurückkehren. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-100",
    "name": "Achter-Schrittfolge am Platz",
    "group": "Koordination",
    "cue": "Kleine Acht langsam gehen, ohne abrupte Drehung. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-101",
    "name": "Armkreisen mit Marschieren",
    "group": "Koordination",
    "cue": "Rhythmus vor Tempo; Schultern locker halten."
  },
  {
    "id": "FIT-102",
    "name": "Wechselseitiges Fersen-Zehen-Tippen",
    "group": "Koordination",
    "cue": "Bei Bedarf Wand nutzen."
  },
  {
    "id": "FIT-103",
    "name": "Enger Wandliegestütz",
    "group": "Oberkörper",
    "cue": "Körper gerade halten; Füße rutschfest aufstellen."
  },
  {
    "id": "FIT-104",
    "name": "Isometrischer Wanddruck",
    "group": "Oberkörper",
    "cue": "Ruhig weiteratmen, nicht maximal drücken."
  },
  {
    "id": "FIT-105",
    "name": "Schulterblatt-Zusammenführen",
    "group": "Oberkörper",
    "cue": "Schultern nicht hochziehen oder ins Hohlkreuz gehen."
  },
  {
    "id": "FIT-106",
    "name": "Außenrotation mit Eigenwiderstand",
    "group": "Oberkörper",
    "cue": "Nur kleiner schmerzfreier Bereich; Ellenbogen am Körper lassen."
  },
  {
    "id": "FIT-107",
    "name": "Handgelenkkreisen",
    "group": "Beweglichkeit",
    "cue": "Keinen Druck ausüben; Unterarme möglichst ruhig halten."
  },
  {
    "id": "FIT-108",
    "name": "Seitneigung im Stand",
    "group": "Beweglichkeit",
    "cue": "Nicht verdrehen; beide Füße belastet lassen."
  },
  {
    "id": "FIT-109",
    "name": "Brustwirbelsäulenrotation im Sitz",
    "group": "Beweglichkeit",
    "cue": "Halte das Becken ruhig und drehe nur so weit, wie es angenehm ist."
  },
  {
    "id": "FIT-110",
    "name": "Hintere Oberschenkel in Rückenlage",
    "group": "Beweglichkeit",
    "cue": "Nicht ziehen; nur bis zu einem leichten Dehngefühl."
  },
  {
    "id": "FIT-111",
    "name": "Fußsohlen zusammen im Sitzen",
    "group": "Beweglichkeit",
    "cue": "Nicht auf die Knie drücken; Abstand der Füße bequem wählen."
  },
  {
    "id": "FIT-112",
    "name": "Schulterflexion im Stand",
    "group": "Beweglichkeit",
    "cue": "Halte die Rippen ruhig und bewege die Arme nur im angenehmen Bereich."
  },
  {
    "id": "FIT-113",
    "name": "Isometrischer Ausfallschritt",
    "group": "Prävention",
    "cue": "Vorderes Knie folgt der Fußrichtung; ruhig atmen."
  },
  {
    "id": "FIT-114",
    "name": "Fußgewölbe aktivieren",
    "group": "Prävention",
    "cue": "Bei Bedarf im Sitzen beginnen; Zehen lang lassen."
  },
  {
    "id": "FIT-115",
    "name": "Einbeiniger Hüftknick mit Wandkontakt",
    "group": "Prävention",
    "cue": "Becken gerade halten; Wand nur als Stütze nutzen."
  },
  {
    "id": "FIT-116",
    "name": "Seitlicher Schritt mit Kniekontrolle",
    "group": "Prävention",
    "cue": "Langsam und stabil; Knie folgt Fußrichtung."
  },
  {
    "id": "FIT-117",
    "name": "Ruhige Bauchatmung",
    "group": "Regeneration",
    "cue": "Atmung nicht anhalten oder erzwingen."
  },
  {
    "id": "FIT-118",
    "name": "Lockeres Ausschütteln",
    "group": "Regeneration",
    "cue": "Bei Bedarf an einer Wand abstützen; Schultern locker lassen."
  },
  {
    "id": "FIT-119",
    "name": "Lockeres Gehen am Platz",
    "group": "Regeneration",
    "cue": "Locker atmen und Arme entspannen. Freie, rutschfeste Fläche von etwa 2 × 2 m; nach Aufwärmen."
  },
  {
    "id": "FIT-120",
    "name": "Kniependeln in Rückenlage",
    "group": "Regeneration",
    "cue": "Nur angenehme Bewegungsweite; Schultern entspannt lassen."
  }
];
