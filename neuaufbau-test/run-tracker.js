const RunTracker = (() => {
  function distance(first, next) {
    const radians = Math.PI / 180;
    const dLat = (next.lat - first.lat) * radians;
    const dLon = (next.lon - first.lon) * radians;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(first.lat * radians)
      * Math.cos(next.lat * radians) * Math.sin(dLon / 2) ** 2;
    return 12742000 * Math.asin(Math.sqrt(Math.min(1, a)));
  }

  function create() {
    return {meters:0, points:[], last:null, received:0, speed:null, segment:0, status:'GPS wird gesucht …'};
  }

  function interrupt(track) {
    if (track.last) track.segment++;
    track.last = null;
    track.speed = null;
  }

  function observe(track, fix, now = Date.now()) {
    const {latitude:lat, longitude:lon, accuracy} = fix.coords;
    const time = fix.timestamp;
    if (!Number.isFinite(time) || time <= track.received || now-time > 10000 || time > now) return;
    track.received = time;
    if (!Number.isFinite(lat) || Math.abs(lat)>90 || !Number.isFinite(lon) || Math.abs(lon)>180
      || !Number.isFinite(accuracy) || accuracy<=0 || accuracy>25) {
      interrupt(track);
      track.status='GPS noch zu ungenau';
      return;
    }
    const point = {lat,lon,time,accuracy};
    track.status='GPS aktiv';
    const reported=fix.coords.speed;
    track.speed=Number.isFinite(reported)&&reported>=0&&reported<=12?reported:null;
    if (track.last) {
      const elapsed = (time-track.last.time)/1000;
      const meters = distance(track.last,point);
      if (elapsed>15) interrupt(track);
      else if (meters/elapsed>12 || meters<Math.max(3,Math.max(accuracy,track.last.accuracy)*.45)) return;
      else {track.meters+=meters;track.speed??=meters/elapsed;}
    }
    track.last=point;
    track.points.push({lat,lon,segment:track.segment});
  }

  function route(points) {
    if (!Array.isArray(points)) return '';
    const valid=points.filter(point=>point&&Number.isFinite(point.lat)&&Number.isFinite(point.lon));
    if (valid.length<2) return '';
    const longitudeScale=Math.cos(valid[0].lat*Math.PI/180);
    let left=Infinity, right=-Infinity, top=-Infinity, bottom=Infinity;
    for (const point of valid) {
      left=Math.min(left,point.lon*longitudeScale);
      right=Math.max(right,point.lon*longitudeScale);
      bottom=Math.min(bottom,point.lat);
      top=Math.max(top,point.lat);
    }
    const scale=256/Math.max(right-left,top-bottom,0.000001);
    const xOffset=(280-(right-left)*scale)/2;
    const yOffset=(280-(top-bottom)*scale)/2;
    const path=valid.map((point,index)=>{
      const command=index===0||valid[index-1].segment!==point.segment?'M':'L';
      return command+((point.lon*longitudeScale-left)*scale+xOffset).toFixed(1)+' '+((top-point.lat)*scale+yOffset).toFixed(1);
    }).join(' ');
    return /L/.test(path)?`<svg class="route" viewBox="0 0 280 280" role="img" aria-label="Skizze der aufgezeichneten Laufstrecke"><path d="${path}" fill="none" stroke="#135bb8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`:'';
  }

  return {create,interrupt,observe,route};
})();
