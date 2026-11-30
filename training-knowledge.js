'use strict';
const TrainingKnowledge=(()=>{
const topics={
'Oberkörper':['Arme und Schultergürtel übertragen Kräfte und helfen, den Körper zu stabilisieren.','Beim Abschirmen des Balls und bei der Armarbeit im Lauf brauchst du einen kontrollierten Oberkörper.'],
'Beine':['Muskeln erzeugen Kraft, die über Füße und Gelenke auf den Boden übertragen wird.','Beim Antritt, Abbremsen und Absprung ist kontrollierte Beinkraft wichtig.'],
'Rumpf':['Die Rumpfmuskulatur kontrolliert die Stellung von Brustkorb und Becken.','Beim Schuss und Richtungswechsel hilft sie, Bewegungen von Armen und Beinen zu koordinieren.'],
'Rücken':['Rücken- und Bauchmuskeln arbeiten zusammen, um die Wirbelsäule zu kontrollieren.','Eine kontrollierte Körperhaltung unterstützt Laufbewegungen und Ballaktionen.'],
'Beine & Rücken':['Hüfte, Beine und Rumpf arbeiten bei der Kraftübertragung zusammen.','Die Hüftstreckung spielt beim Beschleunigen eine wichtige Rolle.'],
'Gleichgewicht':['Dein Gehirn verbindet Informationen aus Augen, Innenohr und Körper, um den Stand zu kontrollieren.','Beim Passen und Schießen stehst du häufig kurz auf einem Bein.'],
'Beweglichkeit':['Gelenke und umliegendes Gewebe ermöglichen Bewegung in einem bestimmten Umfang.','Ein gut kontrollierter Bewegungsumfang kann unterschiedliche Ball- und Laufbewegungen erleichtern.'],
'Koordination':['Das Nervensystem stimmt Zeitpunkt und Richtung von Bewegungen aufeinander ab.','Bei schnellen Fußfolgen und Ballaktionen müssen mehrere Körperteile zusammenarbeiten.'],
'Prävention':['Kontrollierte Kraft und Bewegung können zur Vorbereitung auf sportliche Belastungen beitragen.','Regelmäßiges, angemessenes Training kann Risiken senken, verhindert Verletzungen aber nicht sicher.'],
'Explosivität':['Bei schnellen Bewegungen muss Kraft in kurzer Zeit entwickelt werden. Auch die Landung verlangt Kontrolle.','Das ist bei kurzen Antritten und Sprüngen wichtig; maximale Sprunghöhen sind hier nicht das Ziel.'],
'Antritt und Schnelligkeit':['Beim Beschleunigen erzeugst du mit jedem Bodenkontakt einen Impuls.','Die ersten Schritte können helfen, einen freien Raum zu erreichen.'],
'Lauftechnik':['Arme, Beine und Rumpf stimmen ihre Bewegungen beim Laufen aufeinander ab.','Kontrollierte Laufbewegungen sind eine Grundlage für wechselnde Geschwindigkeiten im Spiel.'],
'Regeneration':['Erholung gibt dem Körper Zeit, sich von Belastungen zu erholen und anzupassen.','Pausen gehören zum Training; lockere Bewegung ist freiwillig und ersetzt keinen Schlaf.']};
function lesson(e){if(!Array.isArray(e)||!topics[e[2]])return null;const [wissen,verstehen]=topics[e[2]];return [['Wissen',wissen],['Erkennen',e[3]],['Verstehen',verstehen],['Handeln',e[5]]];}
return {lesson};})();
if(typeof module!=='undefined')module.exports=TrainingKnowledge;
