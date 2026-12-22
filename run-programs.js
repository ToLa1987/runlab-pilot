'use strict';
const RunPrograms=(()=>{
const t=(value,speech)=>({unit:'seconds',value,speech});const m=(value,speech)=>({unit:'meters',value,speech});const rep=(n,a)=>Array.from({length:n},()=>a).flat();const warm={...t(1,'Optionales Aufwärmen vor dem Training'),optionalWarmup:true};
const list=[{id:'RL-P001',name:'Football Performance Run',phases:[warm,...rep(3,[m(200,'200 Meter kontrolliert zügig'),m(100,'100 Meter locker traben')]),t(60,'Locker traben'),{unit:'confirm',speech:'Anhalten und freie, ebene, verkehrsfreie Fläche prüfen'},...rep(2,[{...t(10,'Seitwärts links'),area:true},{...t(10,'Seitwärts rechts'),area:true},{...t(10,'Kontrolliert rückwärts'),area:true},{...t(10,'Kontrolliert wenden'),area:true},{...t(40,'Locker erholen'),area:true}]),...rep(3,[t(15,'Kontrolliert zügig'),t(45,'Locker traben')])]},
{id:'RL-P002',name:'Grundlagenausdauer 20',phases:[warm,t(720,'Locker laufen, Gesprächstempo')]},
{id:'RL-P003',name:'Intervall Foundation 16',phases:[warm,...rep(8,[t(15,'Kontrolliert zügig, kein Maximalsprint'),t(45,'Locker gehen oder traben')])]},
{id:'RL-P004',name:'Fahrtspiel 20',phases:[warm,...rep(4,[t(60,'Etwas zügiger laufen, nicht sprinten'),t(120,'Locker traben')])]},
{id:'RL-P005',name:'Distanzwechsel 600',phases:[warm,...rep(3,[m(100,'100 Meter kontrolliert zügig, nicht sprinten'),m(100,'100 Meter locker gehen oder traben')])]},
{id:'RL-P006',name:'Regeneration 15',skipWarmupPrompt:true,phases:[t(300,'Locker gehen'),t(300,'Sehr locker traben oder gehen'),t(300,'Locker gehen')]},
{id:'RL-P007',name:'Antritt und Beschleunigung',phases:[warm,...rep(6,[t(5,'Kontrolliert beschleunigen, freie Auslaufzone, kein Maximalsprint'),t(55,'Gehen und erholen')])]},
{id:'RL-P008',name:'Lauf-ABC 14',phases:[warm,{unit:'confirm',speech:'Freie ebene verkehrsfreie Fläche prüfen'},...rep(3,[{...t(20,'Kontrollierter Kniehebelauf auf der Stelle'),area:true},{...t(20,'Lockere Fußgelenkarbeit auf der Stelle'),area:true},{...t(80,'Locker gehen'),area:true}])]}];
// Combined outdoor sessions: standing exercises only, safe-area confirmation before each block.
const confirm=()=>({unit:'confirm',speech:'Anhalten. Freie, ebene, rutschfeste und verkehrsfreie Fläche prüfen'});
const a=(seconds,speech,fitnessGroup)=>({...t(seconds,speech),area:true,fitnessExercise:true,fitnessGroup});
const block=(items)=>[confirm(),...items];
const walk=t(60,'Locker gehen und erholen');
const squat=a(30,'Kleine Kniebeugen: Hüfte zurück, Knie folgen Fußrichtung',1);
const balance=a(30,'Einbeinstand, bei Bedarf Fuß absetzen',5);
const calf=a(30,'Beidbeinig Fersen langsam heben und senken',1);
const cross=a(30,'Abwechselnd Hand zum gegenüberliegenden Knie führen',3);
const side=a(30,'Kleine Seitwärtsschritte mit kontrolliertem Stopp',3);
const hinge=a(30,'Hüfte nach hinten schieben, Rücken neutral, langsam aufrichten',1);
const rest={...a(30,'Stehen oder locker auf der Stelle gehen'),fitnessExercise:false};
const strength=[squat,rest,calf,rest,hinge,rest];
const coord=[cross,rest,side,rest,balance,rest];
const core=[a(30,'Aufrecht stehen, Bauch sanft anspannen und ruhig atmen',2),rest,cross,rest,hinge,rest];
const easy=n=>t(n,'Locker laufen oder gehen, Gesprächstempo');
const combos=[
['RL-P009','Football Athletic Run',[warm,easy(420),...block([...strength,...coord])]],
['RL-P010','Running & Core',[warm,easy(480),...block([...core,...core])]],
['RL-P011','Running & Coordination',[warm,easy(360),...block(coord)]],
['RL-P012','Running & Strength',[warm,easy(600),...block([...strength,...strength])]],
['RL-P013','Antritt & Fußarbeit',[warm,...rep(6,[t(5,'Kontrolliert beschleunigen, freie Auslaufzone, kein Maximalsprint'),t(55,'Gehen und erholen; bei Müdigkeit Antritt auslassen')]),...block(coord)]],
['RL-P014','Complete Football Fitness',[warm,easy(600),...block([...strength,...core,...coord])]],
['RL-P015','Active Recovery 20',[warm,easy(360),...block([a(30,'Schultern locker kreisen'),rest,a(30,'Hüfte langsam kreisen'),rest,a(30,'Fersen und Zehen abwechselnd leicht anheben'),rest]),easy(180)]]];
for(const [id,name,phases] of combos)list.push({id,name,phases,...(id==='RL-P015'?{skipWarmupPrompt:true}:{})});
const prep=[warm];
list.push(
{id:'RL-P016',name:'Richtungswechsel',phases:[...prep,...block(rep(6,[a(8,'Kontrolliert zur Markierung, abbremsen, wenden und zurück'),a(52,'Gehen und erholen')]))]},
{id:'RL-P017',name:'Abbremsen und Neustart',phases:[...prep,...block(rep(6,[a(8,'Kurz beschleunigen, mit mehreren kleinen Schritten abbremsen, erneut anlaufen'),a(52,'Gehen und erholen')]))]},
{id:'RL-P018',name:'Akustische Reaktion',phases:[...prep,...block(rep(3,[a(15,'Bereit stehen, Blick auf die freie Fläche, auf das Signal warten'),a(5,'Links: kontrollierter Antritt und Stopp'),a(52,'Gehen und erholen'),a(15,'Bereit stehen, Blick auf die freie Fläche, auf das Signal warten'),a(5,'Rechts: kontrollierter Antritt und Stopp'),a(52,'Gehen und erholen')]))]},
{id:'RL-P019',name:'Wiederholungssprints 10 m',phases:[warm,confirm(),{unit:'confirm',speech:'10 Meter mit zwei Markierungen abmessen; dahinter freie Auslaufzone lassen'},...rep(6,[t(5,'Auf Signal 10 Meter bis zur Markierung sprinten; die Ablaufzeit ist keine Sprintzeitmessung'),t(85,'Zurückgehen und vollständig erholen')])]},
{id:'RL-P020',name:'Wiederholungssprints 20 m',phases:[warm,confirm(),{unit:'confirm',speech:'20 Meter mit zwei Markierungen abmessen; dahinter freie Auslaufzone lassen'},...rep(6,[t(7,'Auf Signal 20 Meter bis zur Markierung sprinten; die Ablaufzeit ist keine Sprintzeitmessung'),t(113,'Zurückgehen und vollständig erholen')])]},
{id:'RL-P021',name:'Wiederholungssprints 30 m',phases:[warm,confirm(),{unit:'confirm',speech:'30 Meter mit zwei Markierungen abmessen; dahinter freie Auslaufzone lassen'},...rep(5,[t(9,'Auf Signal 30 Meter bis zur Markierung sprinten; die Ablaufzeit ist keine Sprintzeitmessung'),t(141,'Zurückgehen und vollständig erholen')])]},
{id:'RL-P022',name:'Wiederholungssprints 40 m',phases:[warm,confirm(),{unit:'confirm',speech:'40 Meter mit zwei Markierungen abmessen; dahinter freie Auslaufzone lassen'},...rep(4,[t(11,'Auf Signal 40 Meter bis zur Markierung sprinten; die Ablaufzeit ist keine Sprintzeitmessung'),t(169,'Zurückgehen und vollständig erholen')])]},
{id:'RL-P023',name:'30-15 IFT',openEnded:true,phases:[warm,confirm(),{unit:'confirm',speech:'40 Meter mit Endlinien A und C sowie Mittellinie B bei 20 Metern markieren. Toleranzzonen von 3 Metern beachten.'},t(1,'30-15 IFT bereit: Start bei 8,0 km/h; Signaltöne geben den Laufrhythmus vor.')]});
return {list,get:id=>list.find(p=>p.id===id)};})();
if(typeof module!=='undefined')module.exports=RunPrograms;
