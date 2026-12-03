(()=>{const $=id=>document.getElementById(id),status=$('backup-status');const busy=()=>state!=='idle'||window.fitnessBusy?.();window.downloadFitnessBackup=()=>{
  const text=FitnessBackup.exportData(localStorage);
  const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;
  link.download='Fitness-Lab-Sicherung-'+new Date().toISOString().slice(0,10)+'.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  return 'Sicherungsdatei zum Speichern angeboten. Sie enthält persönliche Daten und gegebenenfalls GPS-Strecken. Bitte sicher aufbewahren.';
};
$('backup-export').onclick=()=>{
  try{
    if(busy())throw Error('Training zuerst beenden.');
    status.textContent=window.downloadFitnessBackup();
  }catch(e){status.textContent=e.message;}
};
$('backup-import').onclick=async()=>{try{if(busy())throw Error('Training zuerst beenden.');const file=$('backup-file').files[0];if(!file||file.size>10000000)throw Error('Bitte eine Sicherungsdatei bis 10 MB wählen.');const text=await file.text();const preview=FitnessBackup.preview(text);if(busy())throw Error('Training zuerst beenden.');if(!confirm('Sicherung vom '+new Date(preview.created).toLocaleDateString('de-DE')+' · '+preview.entries+' Einträge. Nur eigene Daten importieren. Bestehende Einträge, Einstellungen und laufende Entwürfe haben Vorrang. Bereits abgeschlossene Einheiten werden nicht erneut geöffnet. App wird neu geladen. Fortfahren?'))return;FitnessBackup.restore(localStorage,text);location.reload();}catch(e){status.textContent=e.message;}};})();
