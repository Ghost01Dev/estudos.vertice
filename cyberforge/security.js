/* Proteções locais, sem telemetria ou leitura da área de transferência. */
const pauseKey='cf-pages-exam-v1',watchKey='cf-guard-v1';
const guardReasons=Object.freeze({
 hidden:'Página oculta ou aplicativo em segundo plano',fullscreen:'Saída da tela cheia',
 leave:'Saída da prova',reload:'Página fechada ou recarregada',focus:'Janela sem foco por mais de 8 segundos',
 invalid:'Não foi possível confirmar a sessão',changed:'Progresso alterado em outra aba',
 clipboard:'Cópia, recorte ou colagem bloqueada',print:'Impressão bloqueada',drag:'Arrastar ou soltar bloqueado',menu:'Menu de contexto bloqueado'
});
let guard=null,interrupted=null,storageConflict=false,storageUnreadable=false;
const isAssessed=t=>!!(t&&(t.final||t.areaId||t.campus));
function guardLog(code,name,stop){
 const item={code,name,stop,date:Date.now()};
 state.guardLog=[item,...(state.guardLog||[])].slice(0,30);
 if(stop)interrupted=item;
 if(!storageConflict&&!storageUnreadable)save();
}
function guardNotice(){
 const rows=state.guardLog||[];
 return `<details class="card guard-history"><summary>Registro de provas protegidas · ${rows.length}</summary>
 <p>As últimas 30 ocorrências ficam neste navegador. Uma interrupção pode ser acidental. Esses registros não comprovam fraude nem identificam o uso de IA.</p>
 ${rows.map(r=>`<p><b>${r.stop?'Tentativa encerrada':'Ação bloqueada'} · ${esc(r.name)}</b><br>${esc(guardReasons[r.code])} · ${new Date(r.date).toLocaleString('pt-BR')}</p>`).join('')||'<p>Nenhuma ocorrência registrada.</p>'}</details>`
}
function restoreGuard(){
 try{
  const name=sessionStorage.getItem(watchKey);
  const last=state.guardLog?.[0];
  if(!name&&!sessionStorage.getItem(pauseKey)&&last?.stop&&['#exam-stop','#exam-run'].includes(location.hash)&&Date.now()-last.date<60000)interrupted=last;
  if(name){sessionStorage.removeItem(watchKey);sessionStorage.removeItem(pauseKey);guardLog('reload',name.slice(0,160),true)}
 }catch{}
}
function releaseGuard(){
 const g=guard;guard=null;
 clearTimeout(g?.timer);
 document.documentElement?.classList.remove('exam-mode','exam-away');
 try{sessionStorage.removeItem(watchKey)}catch{}
 if(g?.full&&document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});
}
function stopGuard(code){
 if(!guard)return;
 const t=guard.t;
 releaseGuard();activeTest=null;keepExam();closeModal();
 guardLog(code,t.name,true);
 if(code!=='reload')go('exam-stop')
}
function interruptedPage(){
 if(!interrupted)return go('exams');
 $('#view').innerHTML=title('Tentativa encerrada',interrupted.name)+`<article class="card pro-question"><h2>${esc(guardReasons[interrupted.code])}</h2>
 <p>A tentativa terminou sem nota. As aulas e aprovações anteriores continuam salvas. Você pode começar outra prova desde o início.</p>
 <div class="actions">${btn('Provas e revisão','exams','','primary')}${btn('Provas de área','area')}${btn('Campus','campus')}</div></article>`
}
function guardOK(t){
 if(!isAssessed(t))return true;
 if(!guard||guard.t!==t||t!==activeTest){if(guard)stopGuard('invalid');else{activeTest=null;keepExam();go('exams')}return false}
 const reason=document.hidden?'hidden':location.hash!=='#exam-run'?'leave':guard.full&&document.fullscreenElement!==document.documentElement?'fullscreen':guard.away&&Date.now()-guard.away>=8000?'focus':null;
 if(reason){stopGuard(reason);return false}
 return !guard.away
}
function guardPrompt(t){
 const root=document.documentElement,full=!!(document.fullscreenEnabled&&root?.requestFullscreen);
 const origin=location.hash;
 openModal('Prova protegida',`<div class="guard-rules"><strong>${esc(t.name)} · ${t.list.length} questões</strong>
 <p>Responda sozinho, sem consultas ou IA. Você precisa de 80% para passar. O gabarito aparece ao final.</p>
 <p><b>${full?'A prova exige tela cheia. Sair dela encerra a tentativa.':'Este navegador não oferece tela cheia. A prova usará o modo de foco.'}</b> Trocar de aba, minimizar, mudar de aplicativo ou recarregar encerra a tentativa sem nota quando o navegador detecta a saída. A perda de foco tem tolerância de 8 segundos.</p>
 <p>Cópia, colagem, arrastar, menu de contexto e impressão ficam bloqueados quando possível. Só o motivo, a prova e a hora da ocorrência ficam registrados localmente. Sem câmera ou microfone. O site não reconhece IA nem monitora outros dispositivos.</p>
 <p id="guard-info" role="alert"></p><div class="actions"><button class="btn primary" id="guard-start">${full?'Entrar em tela cheia e começar':'Aceitar e começar'}</button><button class="btn ghost" data-action="close-modal">Cancelar</button></div></div>`);
 const start=$('#guard-start'),info=$('#guard-info');
 start.onclick=async()=>{
  if(guard||document.hidden||location.hash!==origin||start.disabled)return;
  if(storageConflict||storageUnreadable){info.textContent='Resolva o aviso de armazenamento antes da prova.';return}
  start.disabled=true;
  if(full){
   try{await root.requestFullscreen();if(document.fullscreenElement!==root)throw Error()}
   catch{info.textContent='Permita tela cheia para iniciar a prova. Nenhuma tentativa foi usada.';start.disabled=false;return}
  }
  if(document.hidden||location.hash!==origin||$('#overlay').hidden||start.isConnected===false){
   if(full&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
   start.disabled=false;return
  }
  guard={t,full,away:0};activeTest=t;keepExam();
  try{sessionStorage.setItem(watchKey,t.name)}catch{}
  root?.classList.add('exam-mode');closeModal();go('exam-run')
 }
}
function askToLeave(){
 openModal('Encerrar esta tentativa?','<p>Você precisará recomeçar a prova desde a primeira pergunta. Suas aulas continuam salvas.</p><div class="actions"><button class="btn primary" data-action="close-modal">Continuar prova</button><button class="btn danger" id="exit-now">Encerrar sem nota</button></div>');
 $('#exit-now').onclick=()=>stopGuard('leave')
}
document.addEventListener('visibilitychange',()=>{if(guard&&document.hidden)stopGuard('hidden')});
document.addEventListener('fullscreenchange',()=>{if(guard?.full&&document.fullscreenElement!==document.documentElement)stopGuard('fullscreen')});
window.addEventListener('pagehide',()=>{if(guard){stopGuard('reload');$('#view').innerHTML=''}});
window.addEventListener('pageshow',e=>{if(e.persisted&&interrupted&&location.hash==='#exam-run')go('exam-stop')});
window.addEventListener('blur',()=>{
 if(!guard||guard.away)return;
 guard.away=Date.now();document.documentElement.classList.add('exam-away');
 guard.timer=setTimeout(()=>{if(guard?.away)stopGuard('focus')},8000)
});
window.addEventListener('focus',()=>{
 if(!guard?.away)return;
 if(Date.now()-guard.away>=8000)return stopGuard('focus');
 clearTimeout(guard.timer);guard.away=0;document.documentElement.classList.remove('exam-away')
});
function guardBlock(e,code){
 if(!guard)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(!guard.last||Date.now()-guard.last>700){guard.last=Date.now();guardLog(code,guard.t.name,false);toast(guardReasons[code])}
}
for(const [type,code] of Object.entries({copy:'clipboard',paste:'clipboard',cut:'clipboard',drop:'drag',dragstart:'drag',contextmenu:'menu',beforeprint:'print'}))document.addEventListener(type,e=>guardBlock(e,code),true);
window.addEventListener('beforeprint',e=>guardBlock(e,'print'));
document.addEventListener('keydown',e=>{
 if(!guard||!(e.ctrlKey||e.metaKey))return;
 const key=e.key.toLowerCase();
 if(['c','x','v','insert'].includes(key))guardBlock(e,'clipboard');
 if(['p','s'].includes(key))guardBlock(e,'print');
 if(key==='k'){e.preventDefault();e.stopImmediatePropagation()}
},true);
window.addEventListener('storage',e=>{
 if(e.key!==storeKey&&e.key!==null)return;
 storageConflict=true;
 if(guard)stopGuard('changed');
 storageBanner()
});
function storageBanner(){
 if(!storageConflict&&!storageUnreadable)return;
 let bar=$('#data-warning');
 if(!bar){bar=document.createElement('div');bar.id='data-warning';bar.className='notice';bar.setAttribute('role','alert');$('main').insertBefore(bar,$('#view'))}
 bar.innerHTML=storageConflict?'Outra aba modificou o progresso. A gravação está suspensa para evitar sobrescrever dados. Exporte suas alterações antes de atualizar. <button class="btn ghost" id="refresh-app">Atualizar</button>':
 'Não foi possível validar os dados salvos. Preservamos o original e suspendemos a gravação. Em Configurações, importe um backup válido ou redefina o progresso. <button class="btn ghost" id="raw-backup">Baixar original</button>';
 if(storageConflict)$('#refresh-app').onclick=()=>location.reload();
 else $('#raw-backup').onclick=()=>{try{saveFile('cyberforge-recuperacao.json',localStorage.getItem(storeKey),'application/json')}catch{toast('Armazenamento indisponível.')}}
}
function saveFile(name,value,type='text/plain;charset=utf-8'){
 const url=URL.createObjectURL(new Blob([value],{type})),a=document.createElement('a');
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
function bootLocal(){
 let raw;
 try{raw=localStorage.getItem(storeKey)}catch{return}
 if(!raw)return;
 try{state=readBackup(raw)}catch{storageUnreadable=true}
}
proPages['exam-stop']=interruptedPage;proTitles['exam-stop']='Prova interrompida';

