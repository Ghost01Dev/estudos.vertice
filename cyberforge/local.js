/* Dados do estudante ficam somente no navegador. Não incluir backups no repositório. */
const storeKey='cf-pages-progress-v1';
function localStatus(ok){
 const label=$('[data-sync]');
 if(label)label.textContent=ok?'Progresso local':'Sem armazenamento';
 if(!ok)toast('Falha ao salvar. Exporte seus dados em Configurações antes de sair.');
 return ok
}
function checkStorage(){
 try{localStorage.setItem(storeKey+'-test','1');localStorage.removeItem(storeKey+'-test');return localStatus(true)}
 catch{return localStatus(false)}
}
function scheduleSave(value=state){
 try{localStorage.setItem(storeKey,JSON.stringify(value));return localStatus(true)}
 catch{return localStatus(false)}
}
function settingsPage(){
 $('#view').innerHTML=title('Configurações','Gerencie seus dados de estudo.')+
 '<article class="card"><h2>Progresso neste navegador</h2><p>Aulas, notas, resultados e certificados ficam no dispositivo atual. Se limpar os dados do navegador ou sair da navegação privada, você poderá perder o progresso.</p><p>Para trocar de dispositivo ou trazer seus dados da versão original, escolha <strong>Exportar dados</strong> no site de origem. Depois, importe aqui o arquivo cyberforge-progresso.json. Guarde esse arquivo em local privado.</p><div class="actions"><button class="btn primary" data-action="export-progress">Exportar dados</button><button id="pick-backup" class="btn ghost">Importar progresso</button><input id="backup" type="file" accept=".json,application/json" hidden></div><p id="backup-message" role="status"></p></article>'+
 '<div class="spacer"></div><article class="card"><h2>Ambiente de estudo</h2><p>Os laboratórios são simulações. A correção das provas e a consulta dos certificados são feitas neste navegador.</p><button class="btn danger" data-action="reset-all">Redefinir progresso</button></article>';
 const input=$('#backup'),message=$('#backup-message');
 $('#pick-backup').onclick=()=>input.click();
 input.onchange=async()=>{
  const file=input.files[0];input.value='';if(!file)return;
  try{
   if(file.size>8*1024*1024)throw Error();
   const next=readBackup(await file.text());
   if(route!=='settings')return;
   message.textContent='';
   openModal('Importar progresso?', '<p><strong>'+esc(next.name)+'</strong> · '+(Object.keys(next.academy).length+Object.keys(next.lessons).length)+' aulas concluídas · '+Object.keys(next.certificates).length+' certificados</p><p>A importação substitui os dados deste navegador e encerra a prova em andamento. A versão original não será alterada.</p><div class="actions"><button class="btn ghost" data-action="export-progress">Salvar cópia atual</button><button class="btn" data-action="close-modal">Cancelar</button><button class="btn primary" id="restore-now">Confirmar importação</button></div>');
   $('#restore-now').onclick=()=>{
    if(!scheduleSave(next))return;
    activeTest=null;keepExam();state=next;closeModal();go('academy');toast('Seu progresso foi importado.')
   }
  }catch{message.textContent='Não foi possível ler o arquivo. Escolha uma exportação de progresso do CyberForge em JSON de até 8 MB.'}
 }
}
function readBackup(raw){
 const check=test=>{if(!test)throw Error('Formato de backup inválido')};
 const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const str=(x,n=20000)=>{check(typeof x==='string'&&x.length<=n);return x};
 const num=(x,max=Number.MAX_SAFE_INTEGER)=>{check(Number.isSafeInteger(x)&&x>=0&&x<=max);return x};
 const list=(x,n=10000)=>{check(Array.isArray(x)&&x.length<=n);return x};
 const map=(x,fn)=>{
  check(obj(x));return Object.fromEntries(Object.entries(x).map(([k,v])=>{
   check(/^[\w.:-]{1,160}$/.test(k)&&!Object.hasOwn(Object.prototype,k));return [k,fn(v,k)]
  }))
 };
 const data=JSON.parse(raw,(key,value)=>{check(!['__proto__','prototype','constructor'].includes(key));return value});
 check(obj(data)&&obj(data.academy)&&obj(data.lessons)&&obj(data.solved)&&obj(data.certificates));
 const s=defaultState();
 s.name=displayAlias(str(data.name,150));s.createdAt=num(data.createdAt);
 const flag=x=>{check(typeof x==='boolean'||Number.isSafeInteger(x));return x};
 for(const key of ['academy','lessons'])s[key]=map(data[key],flag);
 s.solved=map(data.solved,x=>({xp:num(x.xp),date:num(x.date)}));
 s.dailyClaims=map(data.dailyClaims||{},x=>({xp:num(x.xp),date:num(x.date)}));
 s.activity=list(data.activity,5000).map(x=>({title:str(x.title),xp:num(x.xp),kind:str(x.kind,80),date:num(x.date)}));
 s.custom=list(data.custom).map(x=>{check(/^custom-[a-zA-Z0-9.-]+$/.test(str(x.id,120)));return {...makeCustom(x),id:x.id}});
 if(data.career){
  const c=data.career,answers=list(c.answers,careerQuestions.length).map(a=>a===null?null:num(a,5));
  s.career={answers,index:Math.min(num(c.index),careerQuestions.length-1),finished:!!c.finished&&answers.length===careerQuestions.length&&answers.every(a=>a>=1)}
 }
 s.operations=map(data.operations||{},(x,id)=>{
  const op=operations.find(o=>o.id===id);check(op);
  const pinned=list(x.pinned).map(v=>{check(op.events.some(e=>e.id===v));return v});
  return {stage:num(x.stage,4),pinned,answers:list(x.answers,2).map(a=>num(a,12)),attempts:num(x.attempts),hints:num(x.hints),notes:str(x.notes),completed:!!x.completed,startedAt:num(x.startedAt),completedAt:num(x.completedAt||0)}
 });
 s.areaResults=map(data.areaResults||{},(r,id)=>{
  const role=areaRole(id);check(role&&obj(r));
  const d=areaDefinition(role,s);check(d.done===d.total);
  const best=num(r.best,AREA_COUNT),last=num(r.last,AREA_COUNT),tries=num(r.tries);
  check(tries>0&&last<=best&&(tries>1||last===best));
  return {tries,best,last,date:num(r.date)}
 });
 const defs=certificateDefinitions();
 s.certificates=map(data.certificates,(x,id)=>{
  const def=defs.find(c=>c.id===id);check(def&&/^CF-([A-F0-9]{6}-){2}[A-F0-9]{6}$/.test(str(x.code,24)));
  let extra={};
  if(def.areaId){
   const d=areaDefinition(areaRole(def.areaId),s);
   check(certificateReady(d)&&x.areaId===d.areaId&&x.right===d.right);
   extra={areaId:d.areaId,right:d.right}
  }
  return {...extra,id,name:str(x.name,90),course:def.name,kind:def.kind,unit:def.unit,total:def.total,minutes:def.minutes,date:num(x.date),code:x.code}
 });
 const p=data.prof||{},out=s.prof={};
 for(const key of ['soc','linux','network'])out[key]=map(p[key]||{},flag);
 out.notes=map(p.notes||{},v=>str(v));out.bio=str(p.bio||'',500);
 const plan=p.roadmap||{};out.roadmap={role:str(plan.role||'',100),pace:num(plan.pace||30,1440)};
 out.interviews=map(p.interviews||{},x=>({step:Math.min(num(x.step),4),notes:list(x.notes,5).map(v=>str(v||'')),rating:list(x.rating,5).map(v=>num(v,3)),finished:!!x.finished}));
 out.attempts=map(p.attempts||{},x=>({right:num(x.right),wrong:num(x.wrong),last:num(x.last),lastRight:!!x.lastRight}));
 out.exams=list(p.exams||[],100).map(x=>{
  const entry={name:str(x.name),final:!!x.final,verified:false,right:num(x.right),score:num(x.score,100),count:num(x.count),date:num(x.date)};
  if(x.areaId){check(areaRole(x.areaId)&&!entry.final&&entry.count===AREA_COUNT&&entry.right<=AREA_COUNT&&entry.score===areaPercent(entry.right));entry.areaId=x.areaId}
  return entry
 });
 out.passed=!!p.passed;
 return s
}

function lookupCredential(){
 $('#view').innerHTML=title('Conferir certificado','Consulte os certificados salvos neste navegador.',btn('Meus certificados','certificates'))+'<div class="card pro-question"><form class="form-fields" id="verify-form"><label>Código do certificado<input id="verify-code" required maxlength="28" placeholder="CF-XXXXXX-XXXXXX-XXXXXX"></label><button class="btn primary">Conferir código</button></form><div id="verify-result" role="status"></div></div>';
 const run=()=>{const code=$('#verify-code').value.trim().toUpperCase(),out=$('#verify-result');out.textContent='Consultando…';
 if(!/^CF-([0-9A-F]{6}-){2}[0-9A-F]{6}$/.test(code)){out.textContent='Confira o formato do código.';return}
 const local=Object.values(state.certificates||{}).find(x=>x.code===code);
 out.innerHTML=local?'<div class="notice success"><strong>Registro local encontrado</strong><h3>'+esc(local.course)+'</h3>'+esc(local.name)+' · '+esc(certificateDate(local.date))+(local.areaId?'<p>Prova de área · '+local.right+' de 20 acertos · '+areaPercent(local.right)+'%</p>':'')+'<p>Certificado de estudo sem validação pública.</p></div>':'<div class="notice">Código não encontrado. Se o certificado foi emitido em outro dispositivo, importe seus dados em Configurações.</div>'};
 $('#verify-form').onsubmit=e=>{e.preventDefault();run()};if(params){$('#verify-code').value=params;run()}
}
