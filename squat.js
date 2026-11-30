// Experimental vertical acceleration pattern detector, not a form assessment.
class SquatCounter {
 constructor(){this.reps=0;this.reset()}
 reset(){this.phase=0;this.start=0;this.last=0;this.changed=0}
 feed(a,t){if(!Number.isFinite(a)||!Number.isFinite(t))return false;if(this.last&&(t-this.last>400||t<=this.last))this.reset();this.last=t;if(this.phase&&t-this.start>7000)this.reset();this.last=t;const signs=[-1,1,1,-1];if(!this.phase){if(a<-.65){this.phase=1;this.start=this.changed=t}return false}if(t-this.changed<180)return false;if(this.phase===2&&t-this.changed<350)return false;if(a*signs[this.phase]>.65){this.changed=t;this.phase++;if(this.phase===4){const valid=t-this.start>=1000;this.reset();if(valid){this.reps++;return true}}}return false}
}
if(typeof module!=='undefined')module.exports=SquatCounter;
