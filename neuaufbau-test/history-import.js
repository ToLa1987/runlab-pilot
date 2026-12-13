const HistoryImport = (() => {
  const maxBytes = 10_000_000;
  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const number = value => Number.isFinite(value) && value >= 0;
  const date = value => {
    if (typeof value !== 'string') return NaN;
    return Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value+'T12:00:00' : value);
  };

  function parse(text) {
    if (typeof text!=='string' || text.length>maxBytes) throw Error('Die Sicherung ist zu groß.');
    let envelope;
    try { envelope=JSON.parse(text); } catch { throw Error('Die Datei enthält keine lesbare Datensicherung.'); }
    if(object(envelope)&&envelope.format==='Fitness-Lab Neuaufbau'&&envelope.version===1){
      if(!Array.isArray(envelope.entries))throw Error('Ungültiger Trainingsverlauf.');
      return envelope.entries.map(entry=>{
        if(!object(entry)||!['run','combo','training','exercise','reaction','circuit'].includes(entry.kind)
          ||!Number.isFinite(entry.date)||!Number.isFinite(new Date(entry.date).getTime())
          ||(entry.duration!==null&&!number(entry.duration))
          ||(['run','combo'].includes(entry.kind)&&!number(entry.meters))
          ||(entry.count!==undefined&&!number(entry.count))||(entry.total!==undefined&&!number(entry.total))
          ||(entry.runningSeconds!==undefined&&!number(entry.runningSeconds))
          ||(entry.points!==undefined&&!Array.isArray(entry.points)))throw Error('Ein Ergebnis ist ungültig.');
        const record={kind:entry.kind,date:entry.date,duration:entry.duration,saved:true};
        for(const key of ['count','total','meters','runningSeconds'])if(number(entry[key]))record[key]=entry[key];
        if(typeof entry.programComplete==='boolean')record.programComplete=entry.programComplete;
        if(entry.points)record.points=entry.points.map(cleanPoint);
        if(object(entry.groups)) record.groups=Object.fromEntries(Object.entries(entry.groups).filter(([key,value])=>['Oberkörper','Beine','Rumpf','Gleichgewicht','Beweglichkeit','Koordination'].includes(key)&&number(value)));
        if(typeof entry.importId==='string'&&entry.importId.length<=1000)record.importId=entry.importId;
        if(typeof entry.id==='string'&&entry.id.length<=100)record.id=entry.id;
        return record;
      });
    }
    if (!object(envelope)||envelope.format!=='Fitness-Lab'||envelope.version!==1||!object(envelope.data)) {
      throw Error('Bitte eine Fitness-Lab-Datensicherung auswählen.');
    }
    const read = (key, fallback) => {
      if (!Object.hasOwn(envelope.data,key)) return fallback;
      if (typeof envelope.data[key]!=='string') throw Error('Ungültiger Trainingsverlauf.');
      try { return JSON.parse(envelope.data[key]); } catch { throw Error('Ungültiger Trainingsverlauf.'); }
    };
    const runs=read('runlab-history',[]);
    const circuits=read('athletilab-fitness-history',[]);
    const adaptive=read('fitnesslab-adaptive-v1',{sessions:[]});
    if (!Array.isArray(runs)||!Array.isArray(circuits)||!object(adaptive)||!Array.isArray(adaptive.sessions)) {
      throw Error('Ungültiger Trainingsverlauf.');
    }
    const entries=[];
    for(const entry of runs) {
      if(!object(entry)||!Number.isFinite(date(entry.started))||!number(entry.seconds)
        ||!number(entry.meters)||!Array.isArray(entry.points)) throw Error('Ein gespeicherter Lauf ist ungültig.');
      const points=entry.points.map(cleanPoint);
      const time=date(entry.started);
      entries.push({importId:'legacy-run:'+time,kind:'run',date:time,duration:Math.floor(entry.seconds),
        meters:entry.meters,runningSeconds:entry.seconds,points,saved:true,
        programComplete:typeof entry.guided?.completed==='boolean'?entry.guided.completed:undefined});
    }
    for(const entry of circuits) {
      if(!object(entry)||!Number.isFinite(date(entry.started))||!(/^(FIT|CIR|RX)-\d{3}$/).test(entry.id)
        ||!['completed','aborted'].includes(entry.status)) throw Error('Eine gespeicherte Einheit ist ungültig.');
      const time=date(entry.started);
      const kind=entry.id.startsWith('FIT-')?'exercise':entry.id.startsWith('RX-')?'reaction':'circuit';
      entries.push({importId:'legacy-fitness:'+entry.id+':'+time,kind,date:time,
        duration:number(entry.seconds)?Math.floor(entry.seconds):null,saved:true,programComplete:entry.status==='completed'});
    }
    for(const entry of adaptive.sessions) {
      if(!object(entry)||!Number.isFinite(date(entry.date))||!number(entry.seconds)||!number(entry.done)
        ||!number(entry.total)||entry.done>entry.total) throw Error('Ein gespeichertes Körperfitness-Training ist ungültig.');
      const time=date(entry.date);
      const identity=typeof entry.id==='string'&&entry.id?entry.id:JSON.stringify([time,entry.kind,entry.group,entry.done,entry.total,entry.seconds,entry.answers??[]]);
      entries.push({importId:'legacy-adaptive:'+identity,kind:entry.kind==='single'?'exercise':'training',
        date:time,duration:Math.floor(entry.seconds),count:entry.done,total:entry.total,saved:true,
        programComplete:entry.finishedPlan===undefined?undefined:entry.finishedPlan===true});
    }
    return entries;
  }

  function cleanPoint(point) {
    if(!object(point)||!Number.isFinite(point.lat)||Math.abs(point.lat)>90
      ||!Number.isFinite(point.lon)||Math.abs(point.lon)>180)throw Error('Eine GPS-Strecke ist ungültig.');
    return {lat:point.lat,lon:point.lon,segment:number(point.segment)?point.segment:0};
  }

  function identity(entry) {
    if(entry.importId)return entry.importId;
    if(entry.id)return 'new:'+entry.id;
    return 'new:'+JSON.stringify([entry.date,entry.kind,entry.duration,entry.count??null,entry.meters??null]);
  }

  function exportText(history) {
    const text=JSON.stringify({format:'Fitness-Lab Neuaufbau',version:1,entries:history});
    if(new TextEncoder().encode(text).length>maxBytes)throw Error('Die Sicherung überschreitet 10 MB.');
    return text;
  }

  function merge(history, incoming) {
    const seen=new Set(history.map(identity));
    const additions=incoming.filter(entry=>{
      const key=identity(entry);
      if(seen.has(key))return false;
      seen.add(key);
      return true;
    });
    return {added:additions.length,history:[...history,...additions].sort((a,b)=>b.date-a.date)};
  }

  return {parse,merge,exportText,maxBytes};
})();
