// Formação por área. A trilha é a mesma do plano de carreira e independe da área selecionada no teste de afinidade.
const AREA_COUNT=20,AREA_MIN=16;
const areaRole=id=>careerRoles.find(r=>r.id===id);
const areaNameFor=role=>role.id==='offense'?'Pentester ético':role.name;
const areaPercent=right=>Math.round(100*right/AREA_COUNT);
const areaCertId=role=>'area-'+role.id;
function areaDefinition(role,student=state){
 const path=targetCourses(role),lessons=path.flatMap(c=>c.lessons);
 const result=student.areaResults?.[role.id],done=lessons.filter(l=>student.academy?.[l.id]).length;
 const passed=done===lessons.length&&Number.isInteger(result?.best)&&result.best>=AREA_MIN&&result.best<=AREA_COUNT;
 return {id:areaCertId(role),areaId:role.id,kind:'Formação por área',name:areaNameFor(role),icon:role.icon,color:role.color,unit:'aulas',
  route:'area',param:role.id,done,total:lessons.length,minutes:lessons.reduce((n,l)=>n+l.minutes,0),passed,right:passed?result.best:null}
}
const areaQuestionSets=new Map();
for(const role of careerRoles){
 const course=courses.find(c=>c.id===role.course);
 const cases=areaCases[role.id].map(([question,answer,b,c,explain],i)=>{
  const lesson=course.lessons[i],id='case-'+role.id+'-'+(i+1);
  const options=bankMix([answer,b,c],bankSeed(id+'-area'));
  const q={id,lesson:lesson.id,area:course.trackId,course:course.id,level:course.level,title:lesson.title,question,answer,explain,
   options,correct:options.indexOf(answer),route:'academy-lesson',param:lesson.id,caseRole:role.id};
  questionById.set(id,q);return q
 });
 areaQuestionSets.set(role.id,cases)
}
// Cada questão cobre uma aula diferente. Redes já faz parte do núcleo comum.
function areaPaper(role,seed=crypto.getRandomValues(new Uint32Array(1))[0]){
 const pick=(xs,suffix)=>bankMix(xs,bankSeed(role.id+'-'+seed+'-'+suffix));
 const cases=pick(areaQuestionSets.get(role.id),'cases').slice(0,6);
 const used=new Set(cases.map(q=>q.lesson)),list=[...cases];
 for(const course of targetCourses(role)){
  const advanced=careerRoads[role.id].includes(course.id);
  const count=course.id===role.course?2:advanced?3+Number(role.course==='networks'&&course.id===careerRoads[role.id][0]):1;
  const lessons=pick(course.lessons.filter(l=>!used.has(l.id)),course.id).slice(0,count);
  for(const l of lessons){
   const kinds=advanced?[1,2,3,4]:[1,2];
   list.push(questionById.get(l.id+'-q'+pick(kinds,l.id)[0]))
  }
 }
 return orderedAreaChoices(pick(list,'paper'))
}
// A posição da alternativa correta varia entre questões e é reproduzida ao retomar a mesma prova.
function orderedAreaChoices(list){
 const seed=bankSeed(list.map(q=>q.id).join('|'));
 const order=bankMix(Array.from({length:list.length},(_,i)=>i%3),seed);
 return list.map((q,i)=>{
  const options=q.options.filter((_,j)=>j!==q.correct);
  if((seed>>>i)&1)options.reverse();
  options.splice(order[i],0,q.answer);
  return {...q,options,correct:order[i]}
 })
}
function validAreaPaper(t){
 const role=areaRole(t.areaId);
 if(!role||t.final||t.list.length!==AREA_COUNT)return false;
 const d=areaDefinition(role);
 if(d.done!==d.total||d.passed)return false;
 const coursesAllowed=targetCourses(role).map(c=>c.id);
 return t.list.every(q=>q&&coursesAllowed.includes(q.course)&&(!q.caseRole||q.caseRole===role.id))&&
  new Set(t.list.map(q=>q.lesson)).size===AREA_COUNT&&t.list.filter(q=>q.caseRole===role.id).length===6&&
  coursesAllowed.every(id=>t.list.some(q=>q.course===id))
}
function recordAreaResult(t,right,date){
 const results=state.areaResults??={},prev=results[t.areaId];
 results[t.areaId]={tries:(prev?.tries||0)+1,last:right,best:Math.max(prev?.best||0,right),date}
}
function attemptOpen(){return activeTest&&activeTest.index<activeTest.list.length}
function beginAttempt(attempt){
 const begin=()=>{if(isAssessed(attempt))return guardPrompt(attempt);activeTest=attempt;keepExam();go('exam-run')};
 if(!attemptOpen())return begin();
 openModal('Substituir a tentativa atual?','<p>Você está na questão '+(activeTest.index+1)+' de '+activeTest.list.length+' de <strong>'+esc(activeTest.name)+'</strong>. Iniciar outra prova encerra essa tentativa sem nota.</p><div class="actions">'+btn('Retomar tentativa','exam-run','','primary')+'<button class="btn ghost" id="replace-attempt">Iniciar outra</button><button class="btn" data-action="close-modal">Cancelar</button></div>');
 $('#replace-attempt').onclick=()=>{closeModal();begin()}
}
function startArea(roleId,practice=false){
 const role=areaRole(roleId);if(!role)return;
 const d=areaDefinition(role),ongoing=attemptOpen();
 if(ongoing&&(practice?activeTest.practiceId:activeTest.areaId)===role.id)return go('exam-run');
 if(!practice){
  if(d.done!==d.total)return toast('Conclua as aulas da formação antes da prova.');
  if(d.passed)return go('certificate',d.id)
 }
 const list=practice?bankMix(areaQuestionSets.get(role.id),Date.now()>>>0).slice(0,5):areaPaper(role);
 const attempt={name:(practice?'Simulado · ':'Prova de área · ')+d.name,final:false,list,index:0,answers:[],...(practice?{practiceId:role.id}:{areaId:role.id})};
 if(!practice&&!validAreaPaper(attempt))return toast('Não foi possível preparar a prova. Atualize a página.');
 beginAttempt(attempt)
}
function areaResultAction(t,right){
 if(t.practiceId)return '<p>Você concluiu o simulado. Essa nota vale apenas para revisão.</p>'+btn('Ver formação e prova','area',t.practiceId,'primary');
 if(!t.areaId)return '';
 const d=areaDefinition(areaRole(t.areaId)),ok=right>=AREA_MIN;
 return (ok?'<p>Você passou na prova de '+esc(d.name)+'! Confirme seu nome para gerar o PDF.</p>':
  '<p>'+(AREA_MIN-right===1?'Faltou 1 acerto':'Faltaram '+(AREA_MIN-right)+' acertos')+' para atingir 80%. Revise o gabarito antes da próxima tentativa.</p>')+
  '<div class="actions">'+(ok?btn(issuedCertificate(d.id)?'Ver certificado':'Emitir certificado de área','certificate',d.id,'primary'):
   '<button class="btn primary" id="retry-area">Refazer a prova</button>')+btn('Ver formação','area',d.areaId,'ghost')+'</div>'
}
function recentArea(){
 try{return areaRole(sessionStorage.getItem('cf-pages-recent-area'))}catch{return null}
}
function areaChoice(){
 return areaRole(params)||recentArea()||((profState().roadmap.role||state.career?.finished)?targetRole():careerRoles[0])
}
function areaCourseNotice(course){
 const direct=careerRoles.find(r=>r.course===course.id);
 const related=careerRoles.filter(r=>targetCourses(r).includes(course));
 const complete=related.filter(r=>{const d=areaDefinition(r);return d.done===d.total&&!d.passed});
 const current=recentArea()||areaRole(profState().roadmap.role);
 const preferred=related.includes(current)?current:direct;
 const roles=new Set([...complete,...(preferred?[preferred]:[])]);
 if(direct&&course.id!=='networks')roles.add(direct);
 if(!roles.size)return '';
 return [...roles].map(role=>{
  const d=areaDefinition(role),ready=d.done===d.total,issued=issuedCertificate(d.id);
  const text=d.passed?'Prova aprovada · '+areaPercent(d.right)+'%':ready?'Prova de área liberada':d.done+' de '+d.total+' aulas da formação';
  const link=d.passed?btn(issued?'Ver certificado de área':'Emitir certificado de área','certificate',d.id,'primary'):btn(ready?'Ir para a prova':'Ver prova de área','area',role.id,ready?'primary':'ghost');
  return '<div class="notice cert-course-notice area-course"><div><strong>'+esc(d.name)+'</strong><br>'+text+'</div>'+link+'</div>'
 }).join('')
}
const areaEmblem='<svg class="area-emblem" aria-hidden="true" viewBox="0 0 200 184" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path opacity=".22" d="M100 4 177 48V136L100 180 23 136V48Z"/><path opacity=".48" stroke-dasharray="3 7" d="M100 14 168 53V131L100 170 32 131V53Z"/><path stroke-width="1.5" fill="#103735" d="M100 26 157 59V125L100 158 43 125V59Z"/><path opacity=".42" d="M100 33 151 62V122L100 151 49 122V62Z"/><path stroke-width="3" d="M100 54Q116 65 129 65V88Q129 116 100 130Q71 116 71 88V65Q86 65 100 54Z"/><path stroke-width="5" d="m86 90 10 10 19-21"/><path d="M10 92H43M157 92H190M100 4V26M100 158V180"/><g fill="currentColor"><circle cx="10" cy="92" r="3"/><circle cx="190" cy="92" r="3"/><circle cx="100" cy="4" r="3"/><circle cx="100" cy="180" r="3"/></g></svg>';
function areaPage(){
 const role=areaChoice(),d=areaDefinition(role),path=targetCourses(role),first=path.find(c=>academyProgress(c)<100);
 try{sessionStorage.setItem('cf-pages-recent-area',role.id)}catch{}
 const issued=issuedCertificate(d.id),result=state.areaResults?.[role.id],ongoing=attemptOpen()&&activeTest.areaId===role.id;
 const pct=Math.floor(d.done/d.total*100),cta=issued?'Ver certificado':d.passed?'Emitir certificado':ongoing?'Retomar prova':result?'Tentar novamente':'Iniciar prova';
 const next=d.passed?btn(cta,'certificate',d.id,'primary'):first?btn(d.done?'Continuar formação':'Começar formação','academy-lesson',nextAcademyLesson(first).id,'primary'):'<button class="btn primary" id="area-start">'+cta+'</button>';
 const status=d.passed?'Aprovação · '+areaPercent(d.right)+'%':ongoing?'Em andamento · questão '+(activeTest.index+1):first?(d.done?'Formação em andamento':'Formação por área'):result?'Nova tentativa disponível':'Prova liberada';
 const summary=result?'<p class="area-last">Última nota <strong>'+areaPercent(result.last)+'%</strong> · Melhor nota <strong>'+areaPercent(result.best)+'%</strong> · Tentativas <strong>'+result.tries+'</strong></p>':'';
 $('#view').innerHTML=title('Provas de área','Escolha uma formação para ver as aulas, a prova e o certificado.',btn('Meus certificados','certificates'))+
  '<div class="area-picker"><label for="area-role">Área de formação</label>'+roleSelect('area-role',role)+'</div>'+
  '<section class="pro-banner area-banner"><div class="area-copy"><div class="eyebrow">'+status+'</div><h2>'+esc(d.name)+'</h2><p>'+esc(role.description)+'</p><div class="meta"><span>'+d.done+' de '+d.total+' aulas</span><strong>'+pct+'%</strong></div><div class="progress"><div style="width:'+pct+'%"></div></div><div class="actions">'+next+'<button class="btn ghost" id="area-mock">'+(attemptOpen()&&activeTest.practiceId===role.id?'Retomar simulado':'Simulado · 5 questões')+'</button></div>'+summary+'</div>'+areaEmblem+'</section>'+
  '<div class="area-steps"><article class="card"><div class="eyebrow">01 · Formação</div><h3>'+path.length+' cursos · '+certificateDuration(d.minutes)+'</h3><p>Conclua os exercícios das '+d.total+' aulas. Uma aula comum a várias áreas conta para todas elas.</p></article>'+
  '<article class="card"><div class="eyebrow">02 · Prova final</div><h3>16 de 20 acertos · 80%</h3><p>Resolva 6 casos e 14 questões da formação. A prova protegida exige permanência na página. Você pode tentar novamente.</p></article>'+
  '<article class="card"><div class="eyebrow">03 · Certificado</div><h3>PDF com nome e nota</h3><p>O certificado de aprovação exige a prova final. O simulado serve apenas para treinar.</p>'+btn(issued?'Abrir PDF e registro':d.passed?'Confirmar nome':'Ver modelo do certificado','certificate',d.id,'ghost')+'</article></div>'+
  section('Cursos da formação')+'<div class="card rows area-path">'+path.map((c,i)=>{
   const done=c.lessons.filter(l=>academyDone(l.id)).length;
   return '<div class="list-row"><span class="area-num '+(done===c.lessons.length?'complete':'')+'">'+(done===c.lessons.length?'✓':String(i+1).padStart(2,'0'))+'</span><div class="rowtext"><strong>'+esc(c.title)+'</strong><small>'+done+'/'+c.lessons.length+' aulas · '+c.level+'</small></div>'+btn(done===c.lessons.length?'Revisar':done?'Continuar':'Estudar','course',c.id,'ghost')+'</div>'
  }).join('')+'</div><p class="area-note">Certificado educacional do CyberForge Lab. A correção e a consulta do código são feitas neste navegador. Exporte os dados em Configurações para levar seu progresso a outro dispositivo.</p>'+btn('Formação avançada no Campus','campus','','ghost');
 $('#area-role').onchange=e=>go('area',e.target.value);
 $('#area-mock').onclick=()=>startArea(role.id,true);
 if(!first&&!d.passed)$('#area-start').onclick=()=>startArea(role.id)
}
proPages.area=areaPage;
proTitles.area='Provas de área';
cfIcons.area='<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2 21 6V11C21 16 17 20 12 22C7 20 3 16 3 11V6Z"/><path d="m8 11 3 3 5-6"/></svg>';
