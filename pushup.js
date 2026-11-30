'use strict';
class PushupCounter {
 constructor(){this.set=1;this.reps=0;this.total=0;this.phase='ready';this.last=-Infinity;this.rest=60;}
 start(){if(this.phase==='ready')this.phase='work';}
 hit(now){if(this.phase!=='work'||now-this.last<900)return false;this.last=now;this.reps++;this.total++;if(this.reps===5){this.phase=this.set===2?'done':'rest';}return true;}
 tick(seconds){if(this.phase==='rest'){this.rest=Math.max(0,this.rest-seconds);if(!this.rest)this.phase='next';}}
 next(){if(this.phase==='next'){this.set=2;this.reps=0;this.phase='work';this.last=-Infinity;}}
}
if(typeof module!=='undefined')module.exports=PushupCounter;
