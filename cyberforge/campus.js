/* Curso livre de dedicação estimada. Os períodos guiam o estudo, sem bloquear por tempo. */
const campusId='campus-cyber',campusTitle='Formação avançada em cibersegurança';
const campusPlan=()=>({start:dayKey(),months:24,notes:{},projects:{},results:{}});
const campusDate=s=>s.split('-').reverse().join('/');
function campusMonth(start,n){
 const date=new Date(start+'T12:00:00Z'),day=date.getUTCDate();
 date.setUTCDate(1);date.setUTCMonth(date.getUTCMonth()+n);
 const last=new Date(date);last.setUTCMonth(last.getUTCMonth()+1,0);
 date.setUTCDate(Math.min(day,last.getUTCDate()));
 return date.toISOString().slice(0,10)
}
function campusTerm(p,index){
 const span=p.months/12,semester=Math.floor(index*span/24),part=(index*span)%24;
 const start=offsetDay(part*7,campusMonth(p.start,semester*6));
 return {semester:semester+1,start,end:offsetDay(span*7-1,start),weeks:span===1?'Semana '+(index+1):'Semanas '+(index*2+1)+'–'+(index*2+2)}
}
const campusCode=(i,j)=>i*12+j+1;
const campusItems=([course,lab,op],s)=>{
 const c=courses.find(x=>x.id===course),l=labs.find(x=>x.id===lab),o=operations.find(x=>x.id===op);
 const items=[];
 if(c){
  const first=c.lessons.find(a=>!s.academy[a.id]);
  items.push({label:c.title,kind:c.lessons.filter(a=>s.academy[a.id]).length+'/'+c.lessons.length+' aulas',done:!first,route:first?'academy-lesson':'course',param:first?.id||course})
 }
 if(l)items.push({label:l.title,kind:'Laboratório',route:'lab',param:lab,done:!!s.solved[lab]});
 if(o)items.push({label:o.title,kind:'Operação',route:'opcase',param:op,done:!!s.operations[op]?.completed});
 return items
};
const campusTextOK=(t,min)=>typeof t==='string'&&t.trim().length>=min;
const campusReportOK=r=>r?.signed===true&&r.fields.length===3&&r.fields.every(t=>campusTextOK(t,80));
function campusProgress(s=state){
 const p=s.campus||campusPlan();
 let count=0,prior=true;
 const blocks=campusBlocks.map((b,i)=>{
  const units=b.units.map((unit,j)=>{
   const id=campusCode(i,j),items=campusItems(unit,s),done=items.every(x=>x.done)&&campusTextOK(p.notes[id],30);
   const label=items[0]?.label||'Síntese dos projetos';
   return {id,items,done,label,prompt:unit[3],kind:'Oficina'}
  });
  const project=campusReportOK(p.projects[i+1]),r=p.results[i+1];
  const eligible=!!s.campus&&prior&&units.every(x=>x.done)&&project,passed=eligible&&r?.best>=16&&r.best<=20;
  prior=passed;
  units.push({id:campusCode(i,10),kind:i===3?'TCC':'Projeto',label:b.project,done:project},{id:campusCode(i,11),kind:'Prova',label:i===3?'Prova de conclusão':'Avaliação da etapa '+(i+1),done:passed});
  const done=units.filter(x=>x.done).length;count+=done;
  return {...b,units,eligible,passed,done,r}
 });
 const units=blocks.flatMap(b=>b.units);
 return {blocks,units,next:units.find(x=>!x.done),count,passed:blocks.filter(b=>b.passed).length}
}
function campusDefinition(s=state){
 const d=campusProgress(s);
 return {id:campusId,name:campusTitle,kind:'Curso livre',icon:'◇',color:'purple',done:d.passed,total:4,unit:'etapas',minutes:192*60,route:'campus',param:'',grade:d.passed===4?Math.round(d.blocks.reduce((n,b)=>n+b.r.best,0)*100/80):null}
}
function campusEdit(){
 const p=state.campus||campusPlan();
 openModal(state.campus?'Ajustar calendário':'Escolha seu ritmo',`<form id="campus-plan" class="form-fields">
 <label>Ritmo de estudo<select name="months"><option value="24" ${p.months===24?'selected':''}>2 anos · 4 semestres · 2 h por semana</option><option value="12" ${p.months===12?'selected':''}>1 ano · 2 semestres · 4 h por semana</option></select></label>
 <label>Data de início<input type="date" name="start" min="2000-01-01" max="2100-12-31" value="${p.start}" required></label>
 <p>Cada semestre tem 24 semanas de estudo e uma pausa para compensar atrasos. Ajustar o ritmo preserva todos os trabalhos e notas.</p>
 <button class="btn primary">${state.campus?'Salvar calendário':'Começar formação'}</button></form>`);
 $('#campus-plan').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target),start=f.get('start'),months=+f.get('months');
  if(!campusValidDate(start)||![12,24].includes(months))return toast('Confira a data e o ritmo.');
  state.campus={...p,start,months};closeModal();const ok=save();campusPage();if(ok)toast('Calendário atualizado.')
 }
}
function campusValidDate(v){
 return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&v>='2000-01-01'&&v<='2100-12-31'&&Number.isFinite(Date.parse(v))&&offsetDay(0,v)===v
}
function campusGrade(b){return b.r?'Melhor nota '+b.r.best*5+'% · Última '+b.r.last*5+'% · Tentativas '+b.r.tries:'Sem prova concluída'}
function campusPage(){
 const p=state.campus||campusPlan(),d=campusProgress(),enrolled=!!state.campus,today=dayKey(),next=d.next;
 const active=d.units.find(u=>{const term=campusTerm(p,u.id-1);return today>=term.start&&today<=term.end});
 const end=campusMonth(p.start,p.months);
 const play=!enrolled?'<button class="btn primary" id="campus-edit">Iniciar formação</button>':next?btn('Continuar · unidade '+next.id,'campus-work',next.id,'primary'):btn('Abrir certificado','certificate',campusId,'primary');
 const plan=enrolled?`${p.months/6} semestres · ${p.months===12?4:2} h por semana · ${campusDate(p.start)} a ${campusDate(end)}`:'1 ano em ritmo intensivo ou 2 anos em ritmo regular';
 const hero=`<section class="campus-hero"><div><div class="eyebrow">CURSO LIVRE &nbsp; / &nbsp; ${enrolled?'MINHA FORMAÇÃO':'MATRÍCULAS ABERTAS'}</div><h2>${campusTitle}</h2><p>${plan}</p>
 <div class="actions">${play}${enrolled?'<button class="btn ghost" id="campus-edit">Ajustar calendário</button>':btn('Ver certificado','certificate',campusId,'ghost')}</div></div>
 <div class="campus-dial"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="52" pathLength="48" stroke-dasharray="${d.count} 48"/></svg><strong>${Math.floor(d.count*100/48)}%</strong><small>${d.count} / 48 unidades</small></div></section>`;
 const overview=`<div class="campus-strip"><div><b>${totalAcademyLessons} aulas</b><span>${courses.length} cursos</span></div><div><b>${labs.length} laboratórios</b><span>${operations.length} operações</span></div><div><b>3 projetos e TCC</b><span>40 oficinas guiadas</span></div><div><b>${d.passed} / 4 aprovações</b><span>80% por prova</span></div></div>`;
 const now=enrolled?`<article class="card campus-now"><div><div class="eyebrow">${!next?'FORMAÇÃO CONCLUÍDA':active?'NESTA SEMANA':today<p.start?'INÍCIO EM '+campusDate(p.start):today>=end?'PERÍODO DE REVISÃO':'PAUSA ENTRE SEMESTRES'}</div><h3>${!next?'Seu certificado está disponível':(active||next).label}</h3><p>${!next?'Média das melhores notas de prova · '+campusDefinition().grade+'%':active?'Unidade '+active.id+' · '+(active.done?'Concluída':'Previsão até '+campusDate(campusTerm(p,active.id-1).end)):'Você pode estudar no seu ritmo.'}</p></div><div class="actions">${next&&active?btn('Ver unidade','campus-work',active.id,'ghost'):''}<button class="btn ghost" id="campus-report">Baixar histórico</button></div></article>`:'';
 const grid=d.blocks.map((b,i)=>{
  const term=campusTerm(p,i*12),first=i===0||campusTerm(p,(i-1)*12).semester!==term.semester;
  const show=next?Math.floor((next.id-1)/12)===i:i===3;
  return `${first?section(term.semester+'º semestre',enrolled?'<span class="campus-muted">'+campusDate(term.start)+' a '+campusDate(offsetDay(167,term.start))+'</span>':''):''}
  <details class="card campus-stage" ${show?'open':''}><summary><span class="campus-n">0${i+1}</span><div><strong>${b.name}</strong><small>${b.passed?'Aprovado · '+b.r.best*5+'%':b.done+' de 12 unidades'} · 48 h estimadas</small></div></summary>
  <p>${b.focus} ${b.r?campusGrade(b):''}</p>
  ${b.units.map(u=>{
    const t=campusTerm(p,u.id-1);
    return `<button class="campus-line ${u.done?'finished':next===u?'current':''}" data-route="campus-work" data-param="${u.id}"><span>${u.done?'✓':String(u.id).padStart(2,'0')}</span><span><small>${u.kind} · ${t.weeks}${enrolled?' · '+campusDate(t.start)+' a '+campusDate(t.end):''}</small><b>${u.label}</b></span><span aria-hidden="true">›</span></button>`
  }).join('')}</details>`
 }).join('');
 $('#view').innerHTML=title('Campus','Calendário, projetos e notas da sua formação.',btn('Provas de área','area','','ghost'))+hero+overview+now+
 '<p class="campus-info">São 192 horas de dedicação estimada, incluindo estudos, prática e projetos de autoavaliação. As aulas já concluídas contam. O calendário é flexível. O certificado de curso livre não equivale a um diploma de graduação.</p>'+
 (!enrolled?'<p class="campus-info">Prévia do plano de 2 anos. No intensivo, você faz duas etapas por semestre.</p>':'')+grid+
 '<p class="campus-info">Progresso salvo neste navegador. Para trocar de aparelho, exporte seus dados em Configurações.</p>';
 $('#campus-edit').onclick=campusEdit;
 if(enrolled)$('#campus-report').onclick=campusExport
}
function campusExport(){
 const p=state.campus,d=campusProgress(),lines=['CYBERFORGE LAB · HISTÓRICO LOCAL',campusTitle,'Curso livre · 192 h de dedicação estimada',state.name,campusDate(p.start)+' · '+p.months+' meses',d.count+' de 48 unidades · '+d.passed+' etapas aprovadas','Registro pessoal, sem validação externa.'];
 for(const [i,b] of d.blocks.entries()){
  lines.push('',b.name,campusGrade(b));
  for(const u of b.units){
   const term=campusTerm(p,u.id-1);
   lines.push('',u.id+' · '+u.label+' · '+(u.done?'Concluída':'Pendente')+' · '+campusDate(term.start)+' a '+campusDate(term.end));
   if(u.prompt)lines.push(u.prompt,p.notes[u.id]||'');
   if(u.id%12===11)lines.push(b.brief,...(p.projects[i+1]?.fields||[]))
  }
 }
 saveFile('CyberForge-historico-e-projetos.txt',lines.join('\n'))
}
function campusWork(){
 const id=Number(params);
 if(!Number.isInteger(id)||id<1||id>48)return go('campus');
 const d=campusProgress(),u=d.units[id-1],i=Math.floor((id-1)/12),b=d.blocks[i],p=state.campus;
 const intro=title(u.label,'Etapa '+(i+1)+' · Unidade '+id+' de 48 · 4 h estimadas',btn('Voltar ao Campus','campus','','ghost'));
 const nav=`<div class="actions">${id>1?btn('Anterior','campus-work',id-1,'ghost'):''}${id<48?btn('Próxima unidade','campus-work',id+1,'ghost'):btn('Ver certificado','certificate',campusId,'ghost')}</div>`;
 const enrollment=p?'':'<p>Inicie a formação para guardar seus trabalhos e liberar as provas.</p>'+btn('Escolher meu ritmo','campus','','primary');
 let body='';
 if(u.items){
  body=u.items.map(x=>`<div class="campus-task"><div><small>${x.kind}</small><h3>${esc(x.label)}</h3></div>${btn(x.done?'✓ Revisar':'Abrir',x.route,x.param,x.done?'ghost':'primary')}</div>`).join('')+
  `<h2>Oficina · decisão e evidência</h2><p>${u.prompt}</p><p>Use dados fictícios. Justifique a decisão e descreva uma evidência que permita revisá-la.</p>`+
  (p?`<label class="campus-field">Sua análise · mínimo de 30 caracteres<textarea id="campus-note" ${b.r?'readonly':''} maxlength="3000" rows="6" placeholder="Minha decisão e como vou conferi-la…">${esc(p.notes[id])}</textarea></label><p id="note-status" role="status">${b.r?'Análise entregue e disponível para consulta.':u.done?'Unidade concluída.':'Conclua as atividades e registre sua análise.'}</p>`:'')
 }else if(id%12===11){
  const r=p?.projects[i+1]||{fields:['','',''],signed:false},locked=b.r!==undefined;
  const fields=i===3?['Diagnóstico das duas filiais e síntese dos projetos','Plano de 30, 60 e 90 dias','Ensaio de recuperação e indicadores']:['Contexto, evidências e risco','Decisões, ações e responsáveis','Critérios de verificação e próximos passos'];
  body=`<div class="eyebrow">${i===3?'TRABALHO DE CONCLUSÃO':'PROJETO APLICADO'}</div><p>${b.brief}</p>
  <p>Use apenas dados fictícios. Cada parte deve ter pelo menos 80 caracteres. A plataforma verifica o preenchimento. A avaliação do conteúdo é sua.</p>`+
  (p?`<form id="project-form">${fields.map((label,k)=>`<label class="campus-field">${label}<textarea data-part="${k}" maxlength="6000" minlength="80" required rows="5" ${locked?'readonly':''}>${esc(r.fields[k])}</textarea></label>`).join('')}
  <h3>Autoavaliação</h3>${b.rubric.map(line=>`<label class="campus-check"><input type="checkbox" required ${r.signed?'checked':''} ${locked?'disabled':''}>${line}</label>`).join('')}
  <p id="project-status" role="status">${locked?'Trabalho entregue. A versão usada na prova fica disponível para consulta.':r.signed?'Trabalho entregue.':'Rascunho salvo automaticamente neste dispositivo.'}</p>${locked?'':'<button class="btn primary">Entregar trabalho</button>'}</form>`:'')
 }else{
  const missing=d.units.find(x=>!x.done&&x.id<id);
  body=`<div class="eyebrow">PROVA PROTEGIDA</div><h2>20 questões · 16 acertos para passar</h2><p>${b.name}. A prova reúne todos os cursos da etapa. O gabarito é liberado ao final.</p><p>${campusGrade(b)}</p>`+
  (b.passed?'<p class="notice success">Etapa concluída com aprovação.</p>':missing?'<p>Conclua as oficinas, os trabalhos e as provas anteriores para liberar esta avaliação.</p>'+btn('Continuar · unidade '+missing.id,'campus-work',missing.id,'primary'):b.eligible?'<button class="btn primary" id="stage-start">Iniciar prova protegida</button>':'')
 }
 $('#view').innerHTML=intro+'<article class="card campus-work">'+body+enrollment+nav+'</article>';
 if(!p)return;
 if(u.items&&!b.r)$('#campus-note').oninput=e=>{
  p.notes[id]=e.target.value;
  $('#note-status').textContent=!save()?'Não foi possível salvar.':campusProgress().units[id-1].done?'✓ Unidade concluída e salva.':!campusTextOK(p.notes[id],30)?'Rascunho salvo. Mínimo de 30 caracteres.':'Análise salva. Finalize as atividades acima.'
 };
 else if(id%12===11&&!b.r){
  const f=$('#project-form'),r=p.projects[i+1]??={fields:['','',''],signed:false};
  f.oninput=e=>{
   if(e.target.dataset.part!==undefined)r.fields[+e.target.dataset.part]=e.target.value;
   r.signed=false;$('#project-status').textContent=save()?'Rascunho salvo. Entregue para concluir.':'Não foi possível salvar.'
  };
  f.onsubmit=e=>{
   e.preventDefault();
   if(!r.fields.every(t=>campusTextOK(t,80)))return toast('Escreva pelo menos 80 caracteres em cada parte.');
   r.signed=true;if(!save()){r.signed=false;return}
   campusWork();toast('Trabalho entregue.')
  }
 }else if(id%12===0&&b.eligible&&!b.passed)$('#stage-start').onclick=()=>campusStart(i+1)
}
function campusCourses(n){return campusBlocks[n-1].units.map(u=>u[0]).filter(Boolean)}
function campusStart(n){
 const b=campusProgress().blocks[n-1];
 if(!b?.eligible||b.passed)return;
 const seed=crypto.getRandomValues(new Uint32Array(1))[0],ids=campusCourses(n);
 const list=[],seen=new Set();
 for(const id of ids){
  const q=bankMix(questionBank.filter(q=>q.course===id),seed+list.length)[0];list.push(q);seen.add(q.lesson)
 }
 for(const q of bankMix(questionBank.filter(q=>ids.includes(q.course)),seed)){
  if(list.length>=20)break;
  if(!seen.has(q.lesson)){list.push(q);seen.add(q.lesson)}
 }
 beginAttempt({name:'Campus · '+b.name,final:false,campus:n,index:0,answers:[],list:orderedAreaChoices(bankMix(list,seed))})
}
function campusFinish(t,right,date){
 const n=t.campus,b=campusProgress().blocks[n-1];
 if(!b?.eligible||b.passed||t.final||t.areaId||t.list.length!==20||new Set(t.list.map(q=>q.lesson)).size!==20||!t.list.every(q=>campusCourses(n).includes(q.course)))return false;
 state.campus.results[n]={best:Math.max(b.r?.best||0,right),last:right,tries:(b.r?.tries||0)+1,date};return true
}
function campusAction(t,right){
 if(!t.campus)return '';
 return right<16?'<p>Revise o gabarito e tente de novo. As oficinas e o trabalho continuam salvos.</p>'+btn('Voltar à avaliação','campus-work',t.campus*12,'primary'):t.campus===4?'<p>Você concluiu as quatro etapas da formação!</p>'+btn('Emitir certificado','certificate',campusId,'primary'):'<p>Etapa concluída com aprovação.</p>'+btn('Próxima etapa','campus-work',t.campus*12+1,'primary')
}
proPages.campus=campusPage;proTitles.campus='Campus';
proPages['campus-work']=campusWork;proTitles['campus-work']='Campus';
cfIcons.campus='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7"/></svg>';

