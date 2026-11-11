function createPermissionNotice({dialog,window,shell,microphone,isBusy,onNotice}){
 let shown='',pending=false;
 return async function check(native,shortcutsEnabled){
  if(isBusy()||pending)return;
  const mic=microphone();
  const missing=[];
  if(mic!=='granted')missing.push('Microfone');
  if(shortcutsEnabled&&!native.accessibility)missing.push('Acessibilidade');
  if(shortcutsEnabled&&!native.fn)missing.push('Monitoração de Entrada');
  if(!missing.length){shown='';return;}
  const key=missing.join(', ');onNotice('Permissões pendentes: '+key+'. Abra Preferências para liberar o ditado.');
  if(shown===key)return;
  shown=key;pending=true;
  try{
   const result=await dialog.showMessageBox(window,{type:'warning',title:'Libere o LumeFlow para ditar',message:'O LumeFlow precisa de autorização do macOS.',detail:'Pendências: '+key+'.\n\nUma atualização de desenvolvimento pode invalidar a autorização anterior, mesmo com a chave ligada. Em Acessibilidade, remova LumeFlow com −, adicione novamente com + e autorize. Em Monitoração de Entrada, autorize e escolha Encerrar e Reabrir. Seu histórico não será removido.',buttons:['Abrir ajustes','Depois'],defaultId:0,cancelId:1});
   if(result.response===0){const pane=missing.includes('Acessibilidade')?'Privacy_Accessibility':missing.includes('Monitoração de Entrada')?'Privacy_ListenEvent':'Privacy_Microphone';await shell.openExternal('x-apple.systempreferences:com.apple.preference.security?'+pane);}
  }finally{pending=false;}
 };
}
module.exports={createPermissionNotice};
