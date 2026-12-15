/* Shared result presentation; persistence remains owned by each training flow. */
(function(global){
  function header(add,parent,title){
    parent.classList?.add('shared-result-surface');
    const mark=add('img','',parent);mark.className='result-crest';mark.src='tvk-wappen.png';mark.alt='';
    const heading=add('h2',title,parent);heading.tabIndex=-1;
    add('p','Ergebnis gespeichert.',parent);return heading;
  }
  function metrics(add,parent,rows){
    const grid=add("section","",parent);grid.className="shared-result-metrics daily-result-metrics run-result-values";
    for(const [label,value] of rows){const cell=add("div","",grid);add("strong",value,cell);add("span",label,cell);}
    return grid;
  }
  function action(add,parent,handler){const button=add("button","Zur Startseite",parent);button.type="button";button.className="shared-result-action local-primary";button.onclick=handler;return button;}
  function celebrate(add,parent,onReveal){
    if(global.matchMedia?.('(prefers-reduced-motion: reduce)').matches){onReveal();return;}
    const host=global.document?.body && parent.tagName!=='DIALOG' && !parent.closest?.('dialog[open]') ? global.document.body : parent;
    const overlay=add('div','',host);overlay.className='daily-celebration';overlay.setAttribute('role','status');overlay.setAttribute('aria-label','Ergebnis wird angezeigt');
    const emblem=add('img','',overlay);emblem.src='tvk-wappen.png';emblem.alt='';
    let finished=false;const reveal=()=>{if(finished)return;finished=true;overlay.remove();onReveal();};
    emblem.addEventListener('animationend',reveal,{once:true});setTimeout(reveal,1580);
  }
  function measurement(title,rows){
    const dialog=document.createElement('dialog');dialog.className='shared-measurement-result';
    const add=(tag,text,parent)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;};
    const heading=header(add,dialog,title);metrics(add,dialog,rows);
    const close=()=>{dialog.close();dialog.remove();document.querySelector('[data-tab=home]')?.click();window.scrollTo?.(0,0);};
    action(add,dialog,close);dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
    document.body.append(dialog);dialog.showModal();celebrate(add,dialog,()=>heading.focus());
  }
  global.FitnessResultUI={header,metrics,action,celebrate,measurement};
})(globalThis);
