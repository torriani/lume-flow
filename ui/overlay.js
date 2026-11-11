const stopButton=document.getElementById('stop');
const cancelButton=document.getElementById('cancel');
stopButton.onclick=()=>window.lume.call('overlay-stop');
cancelButton.onclick=()=>window.lume.call('overlay-cancel');
window.lume.onState(s=>{
 const warning=document.getElementById('capture-warning');
 warning.textContent=s.captureWarning||'';warning.hidden=!s.captureWarning;
 document.body.dataset.warning=String(!!s.captureWarning);
 const recording=['starting','recording'].includes(s.status);
 for(const button of [stopButton,cancelButton]){button.hidden=!s.locked||!recording;button.disabled=!recording;}
 document.body.dataset.state=s.status;document.body.dataset.locked=String(!!s.locked);
 document.querySelector('.pill').setAttribute('aria-label',s.status==='starting'?'Iniciando gravação':s.status==='recording'?'Gravando':'Transcrevendo');
 const shape=[.55,.75,.9,.8,1,.85,.7,.9,.65,.5];
 document.querySelectorAll('#wave i').forEach((b,i)=>b.style.height=(3+Math.min(17,Math.sqrt(Math.max(0,s.level||0))*120)*shape[i])+'px');
});
