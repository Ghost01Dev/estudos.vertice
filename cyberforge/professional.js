/* CyberForge Professional: browser-local learning and simulations. */
const allStudyLessons=()=>[...courses.flatMap(c=>c.lessons.map(l=>({...l,courseId:c.id,courseName:c.title,area:c.trackId,level:c.level,route:'academy-lesson'}))),...tracks.map(t=>({id:'quick-'+t.id,title:t.title,body:t.lesson,question:t.question,answer:t.options[t.correct],options:t.options,correct:t.correct,courseId:'quick',courseName:'Trilhas rápidas',area:t.id,level:t.level,route:'lesson',param:t.id}))];
const bankMix=(items,seed)=>{let arr=items.slice(),n=seed||1;for(let i=arr.length-1;i>0;i--){n=(Math.imul(n,1664525)+1013904223)>>>0;let j=n%(i+1);[arr[i],arr[j]]=[arr[j],arr[i]]}return arr};
const bankSeed=s=>[...s].reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,42);
function buildQuestionBank(){
 const lessons=allStudyLessons(),qs=[];
 for(let i=0;i<lessons.length;i++){
  const l=lessons[i],pool=lessons.filter(x=>x.courseId===l.courseId&&x.id!==l.id),a=pool[5%pool.length],b=pool[11%pool.length]===a?pool[0]:pool[11%pool.length];
  const add=(type,question,answer,distractors,explain)=>{let options=bankMix([answer,...distractors].filter((v,j,ar)=>ar.indexOf(v)===j),bankSeed(l.id+type));if(options.length<3)return;qs.push({id:l.id+'-q'+type,lesson:l.id,area:l.area,course:l.courseId,level:l.level,title:l.title,question,answer,options,correct:options.indexOf(answer),explain,route:l.route,param:l.param||l.id})};
  add(1,l.question,l.answer,l.options.filter((x,j)=>j!==l.correct),l.body);
  add(2,'Qual conceito corresponde à descrição? “'+(l.concept||l.body)+'”',l.title,[a.title,b.title],l.body);
  if(l.application){
   add(3,'Qual aplicação é coerente com '+l.title+'?',l.application,[a.application||a.question,b.application||b.question],l.concept+' '+l.application);
   add(4,'Em qual microunidade você estudaria esta atividade? “'+l.application+'”',l.title,[a.title,b.title],l.concept);
  }else{
   add(3,'Qual material explica corretamente o tema '+l.title+'?',l.body,[a.body,b.body],l.body);
   add(4,'Qual cenário corresponde à resposta “'+l.answer+'”?',l.question,[a.question,b.question],l.body);
  }
 }
 const used=new Set();for(const q of qs){if(used.has(q.question))q.question='Na trilha '+(courses.find(c=>c.id===q.course)?.title||'de prática')+', '+q.question.charAt(0).toLowerCase()+q.question.slice(1);used.add(q.question)}return qs;
}
const questionBank=buildQuestionBank(),questionById=new Map(questionBank.map(q=>[q.id,q]));
function profState(){state.prof=state.prof&&typeof state.prof==='object'?state.prof:{};let p=state.prof;for(let k of ['attempts','network','linux','interviews','soc','roadmap'])if(!p[k]||typeof p[k]!=='object'||Array.isArray(p[k]))p[k]={};if(!Array.isArray(p.exams))p.exams=[];return p}
function registerLessonMiss(id){let q=questionById.get(id+'-q1');if(q){answerStats(q,false);save()}}
function answerStats(q,right){let p=profState(),a=p.attempts[q.id]||{right:0,wrong:0,last:0,lastRight:false};a[right?'right':'wrong']++;a.last=Date.now();a.lastRight=right;p.attempts[q.id]=a}
const wrongQueue=()=>{const attempts=profState().attempts;return [...questionById.values()].filter(q=>{let a=attempts[q.id];return a&&a.wrong>0&&!a.lastRight}).sort((a,b)=>attempts[a.id].last-attempts[b.id].last)};
const testAreas=()=>['all',...tracks.map(t=>t.id)];
const areaName=id=>id==='all'?'Todas as áreas':track(id).title;
let activeTest=null;
function restoreExam(){
 try{
  const t=JSON.parse(sessionStorage.getItem('cf-pages-exam-v1'));
  if(isAssessed(t)||interrupted){sessionStorage.removeItem(pauseKey);return}
  if(!t||typeof t.name!=='string'||t.name.length>160||!Array.isArray(t.ids)||t.ids.length>50||new Set(t.ids).size!==t.ids.length||!t.ids.length||!t.ids.every(id=>questionById.has(id))||
   !Number.isInteger(t.index)||t.index<0||t.index>=t.ids.length||!Array.isArray(t.answers)||
   t.answers.length<t.index||t.answers.length>t.index+1)return;
  t.list=t.ids.map(id=>questionById.get(id));
  if(!t.answers.every((a,i)=>Number.isInteger(a)&&a>=0&&a<t.list[i].options.length))return;
  
  if(t.practiceId&&(!areaRole(t.practiceId)||t.final))return;
  activeTest={name:t.name,final:false,list:t.list,index:t.index,answers:t.answers,practiceId:t.practiceId}
 }catch{}
}
function keepExam(){
 try{if(!activeTest||isAssessed(activeTest)||activeTest.index>=activeTest.list.length)sessionStorage.removeItem('cf-pages-exam-v1');else{const {list,...rest}=activeTest;sessionStorage.setItem('cf-pages-exam-v1',JSON.stringify({...rest,ids:list.map(q=>q.id)}))}}catch{}
}
function startFinal(){startQuiz(questionBank,30,'Prova integradora',true)}
function examSummary(){let p=profState(),a=Object.values(p.attempts),total=a.reduce((n,x)=>n+x.right+x.wrong,0),right=a.reduce((n,x)=>n+x.right,0);return {unique:a.length,total,right,pending:wrongQueue().length,rate:total?Math.round(right/total*100):0,passed:!!p.passed||p.exams.some(x=>x.final&&!x.areaId&&x.score>=80)}}
function examsPage(){
 const m=examSummary(),p=profState();
 $('#view').innerHTML=title('Centro de provas e revisão','Banco de '+questionById.size.toLocaleString('pt-BR')+' questões vinculadas às aulas. Pratique com correção comentada e acompanhe seus erros.')+
 '<div class="notice cert-course-notice area-course area-link"><div><strong>Provas de área</strong><br>Pentester ético, SOC e mais seis formações com certificado de aprovação.</div>'+btn('Escolher área','area','','primary')+'</div>'+
 (activeTest&&activeTest.index<activeTest.list.length?'<div class="notice cert-course-notice">Você tem uma avaliação em andamento. Começar outra encerra a tentativa atual.'+btn('Retomar avaliação','exam-run','','primary')+'</div>':'')+
 '<div class="pro-banner"><div><div class="eyebrow">PLANO DE ESTUDOS</div><h2>Transforme erros em domínio.</h2><p>Escolha uma área, faça uma prova ou revise o que ainda precisa de atenção.</p><div class="actions"><button id="review-start" class="btn primary" '+(!m.pending?'disabled':'')+'>Revisar '+m.pending+(m.pending===1?' erro':' erros')+'</button><button id="final-start" class="btn ghost">Prova integradora · 30 questões</button></div></div><div class="pro-bignum"><strong>'+m.rate+'%</strong><span>Taxa de acertos</span></div></div>'+
 '<div class="stats">'+[['Questões respondidas',m.unique],['Tentativas',m.total],['Erros a revisar',m.pending],['Provas concluídas',p.exams.length]].map(([label,val])=>'<div class="stat"><div><small>'+label+'</small><strong>'+val+'</strong></div></div>').join('')+'</div>'+
 '<div class="split"><article class="card"><h2>Montar simulado</h2><form class="form-fields" id="quiz-config"><label>Área<select name="area">'+testAreas().map(x=>'<option value="'+x+'">'+esc(areaName(x))+'</option>').join('')+'</select></label><label>Nível<select name="level"><option value="all">Todos</option><option>Iniciante</option><option>Intermediário</option><option>Avançado</option></select></label><label>Questões<select name="count"><option>10</option><option>20</option><option>30</option><option>50</option></select></label><button class="btn primary">Começar simulado</button></form><p>As questões aparecem em ordem aleatória e têm explicações após cada resposta. A prova integradora é protegida e exige 24 acertos em 30 questões. Sair da página encerra a tentativa. Os simulados podem ser pausados.</p></article><article class="card"><h2>Revisão inteligente</h2><p>Se você errar, a pergunta entra na fila de revisão. Uma resposta correta a retira da fila, mas o histórico fica preservado.</p>'+ (m.pending?wrongQueue().slice(0,5).map(q=>'<div class="pro-queue"><strong>'+esc(q.title)+'</strong><span>'+profState().attempts[q.id].wrong+' erro(s)</span></div>').join(''):'<div class="notice success">Nenhuma pergunta pendente. Continue praticando!</div>')+btn('Explorar aulas','academy','','ghost')+'</article></div>'+
 guardNotice()+section('Histórico de provas e simulados')+'<div class="card rows">'+(p.exams.length?p.exams.slice(0,12).map(x=>'<div class="list-row"><div class="category-icon '+(x.score>=80?'':'gold')+'">'+(x.score>=80?'✓':'▤')+'</div><div class="rowtext"><strong>'+esc(x.name)+'</strong><small>'+new Date(x.date).toLocaleDateString('pt-BR')+' · '+x.right+'/'+x.count+' acertos</small></div><strong>'+x.score+'%</strong></div>').join(''):empty('Sem provas concluídas','Comece um simulado para registrar seu desempenho.'))+'</div>';
 $('#quiz-config').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),area=f.get('area'),level=f.get('level');let items=questionBank.filter(q=>(area==='all'||q.area===area)&&(level==='all'||q.level===level));startQuiz(items,Number(f.get('count')),areaName(area),false)};
 $('#review-start').onclick=()=>startQuiz(wrongQueue(),Math.min(30,m.pending),'Revisão de erros',false);
 $('#final-start').onclick=startFinal;
}
function startQuiz(items,count,name,final){
 if(!items.length)return toast('Não existem questões para esta seleção.');
 let list=bankMix(items,Date.now()>>>0).slice(0,count);if(count>items.length)toast('Há '+items.length+' questões disponíveis com esses filtros.');
 if(final){const seed=crypto.getRandomValues(new Uint32Array(1))[0];list=tracks.flatMap((t,i)=>bankMix(items.filter(q=>q.area===t.id),(seed+i)>>>0).slice(0,5));list=orderedAreaChoices(bankMix(list,seed))}
 beginAttempt({name,final,list,index:0,answers:[],shown:false});
}
function examRunPage(){
 const t=activeTest;if(!t){go('exams');return}
 if(t.index>=t.list.length){examResultPage();return}
 const assessed=isAssessed(t),areaId=t.areaId||t.practiceId;
 if(assessed&&!guardOK(t))return;
 const q=t.list[t.index],current=t.answers[t.index],isDone=current!==undefined;
 $('#view').innerHTML=title(t.name,'Questão '+(t.index+1)+' de '+t.list.length,assessed?'<button class="btn ghost" id="leave-assessment">Encerrar tentativa</button>':areaId?btn('Pausar','area',areaId):btn('Pausar simulado','exams'))+
 (assessed?'<p class="exam-guide">● Prova protegida · Mantenha esta tela aberta. Meta de '+(t.final?'24 de 30':'16 de 20')+' acertos. A resposta confirmada é definitiva.</p>':areaId&&t.index===0?'<p class="exam-guide">Este simulado é só para treinar. Confira a explicação após cada resposta.</p>':'')+
 '<div class="progress"><div style="width:'+Math.round(t.index/t.list.length*100)+'%"></div></div><div class="spacer"></div><article class="card pro-question"><div class="card-top"><span class="badge">'+esc(areaId?(q.caseRole?'Estudo de caso':'Conhecimentos da área'):areaName(q.area))+'</span>'+badge(q.level)+'</div><p class="pro-question-topic">'+esc(courses.find(c=>c.id===q.course)?.title||'Trilha rápida')+'</p><h2>'+esc(q.question)+'</h2><form id="quiz-answer">'+q.options.map((o,j)=>'<label class="option '+(isDone&&j===current?'selected':'')+'"><input required type="radio" name="answer" value="'+j+'" '+(current===j?'checked':'')+' '+(isDone?'disabled':'')+'>'+esc(o)+'</label>').join('')+
 (isDone?(!assessed?'<div class="notice '+(current===q.correct?'success':'error')+'">'+(current===q.correct?'✓ Correto.':'Resposta correta: '+esc(q.answer))+'<p>'+esc(q.explain)+'</p></div>':'<div class="notice">Resposta registrada.</div>')+'<div class="actions"><button type="button" id="quiz-next" class="btn primary">'+(t.index+1===t.list.length?'Finalizar prova':'Próxima questão')+'</button>'+(!assessed?btn('Estudar conceito',q.route,q.param,'ghost'):'')+'</div>':'<button class="btn primary">Confirmar resposta</button>')+'</form></article>';
 if(assessed)$('#leave-assessment').onclick=askToLeave;
 $('#quiz-answer').onsubmit=e=>{e.preventDefault();if(isDone||activeTest!==t||t.list[t.index]!==q||!guardOK(t))return;let f=new FormData(e.target);if(f.get('answer')===null)return;let a=Number(f.get('answer'));if(!Number.isInteger(a)||a<0||a>=q.options.length)return;t.answers[t.index]=a;keepExam();if(!assessed){answerStats(q,a===q.correct);save()}examRunPage();$('#quiz-next')?.focus?.({preventScroll:true})};
 if(isDone)$('#quiz-next').onclick=async e=>{
   if(activeTest!==t||t.index>=t.list.length||t.list[t.index]!==q||!guardOK(t))return;
   e.currentTarget.disabled=true;
   if(t.index+1===t.list.length){
    let right=t.list.filter((x,i)=>t.answers[i]===x.correct).length;
    const date=Date.now();
    if(assessed&&(t.answers.length!==t.list.length||!t.list.every((q,i)=>Number.isInteger(t.answers[i])&&t.answers[i]>=0&&t.answers[i]<q.options.length)||t.final&&t.list.length!==30))return stopGuard('invalid');
    if(t.campus&&!campusFinish(t,right,date))return stopGuard('invalid');
    if(t.areaId){
     if(!validAreaPaper(t)||t.answers.length!==AREA_COUNT)return stopGuard('invalid');
     recordAreaResult(t,right,date)
    }
    if(assessed){
     releaseGuard();
     if(t.final&&!t.areaId&&right>=24)profState().passed=true;
     t.list.forEach((item,i)=>answerStats(item,t.answers[i]===item.correct))
    }
    const score=Math.round(right/t.list.length*100);
    profState().exams.unshift({name:t.name,final:t.final,areaId:t.areaId,verified:false,right,score,count:t.list.length,date});
    profState().exams=profState().exams.slice(0,100);save()
   }
   t.index++;keepExam();if(route==='exam-run'&&activeTest===t){examRunPage();window.scrollTo(0,0)}
 };
}
function examResultPage(){
 const t=activeTest;if(!t){go('exams');return}
 const right=t.list.filter((q,i)=>t.answers[i]===q.correct).length,score=Math.round(100*right/t.list.length);
 $('#view').innerHTML=title('Resultado da prova',t.name,t.campus?btn('Voltar ao Campus','campus'):(t.areaId||t.practiceId)?btn('Voltar à área','area',t.areaId||t.practiceId):btn('Centro de provas','exams'))+
 '<div class="pro-banner"><div><div class="eyebrow">'+(t.areaId?(score>=80?'APROVAÇÃO NA ÁREA':'ABAIXO DA NOTA MÍNIMA'):score>=80?'META ATINGIDA':'CONTINUE EVOLUINDO')+'</div><h2>'+right+' de '+t.list.length+' acertos</h2>'+(campusAction(t,right)||areaResultAction(t,right)||'<p>'+(score>=80?'Bom trabalho! Continue consolidando os conceitos.':'Revise as explicações e faça uma nova prova.')+'</p>'+(t.final&&score>=80?btn('Emitir certificado da prova','certificate','exam-integrated','primary'):btn('Revisar meus erros','exams','','primary')))+'</div><div class="pro-bignum"><strong>'+score+'%</strong><span>Nota final</span></div></div>'+
 section('Gabarito comentado')+'<div class="pro-results">'+t.list.map((q,i)=>'<details class="card"><summary><span class="badge '+(t.answers[i]===q.correct?'done':'advanced')+'">'+(t.answers[i]===q.correct?'✓ Acerto':'× Erro')+'</span> '+esc(q.question)+'</summary><p><strong>Sua resposta:</strong> '+esc(q.options[t.answers[i]])+'</p><p><strong>Correta:</strong> '+esc(q.answer)+'</p><p>'+esc(q.explain)+'</p>'+btn('Revisar aula',q.route,q.param,'ghost')+'</details>').join('')+'</div>';
 if(t.areaId&&right<AREA_MIN)$('#retry-area').onclick=()=>startArea(t.areaId);
}
const netNodes=[
 {id:'pc',icon:'▣',name:'Estação de trabalho',zone:'USUÁRIOS',ip:'10.10.10.12',desc:'Origina conexões de trabalho. Acesso administrativo restrito.'},
 {id:'guest',icon:'▣',name:'Visitante',zone:'VISITANTES',ip:'10.10.20.15',desc:'Tem acesso apenas ao serviço de internet de treinamento.'},
 {id:'switch',icon:'⌗',name:'Switch gerenciável',zone:'ACESSO',ip:'10.10.99.2',desc:'Separa os segmentos lógicos de usuários e visitantes.'},
 {id:'fw',icon:'⬡',name:'Firewall / gateway',zone:'CONTROLE',ip:'10.10.99.1',desc:'Aplica políticas explícitas; o restante é negado por padrão.'},
 {id:'web',icon:'▥',name:'Servidor Web',zone:'DMZ',ip:'10.10.30.20',desc:'Aplicação HTTPS fictícia, publicada para a rede de usuários.'},
 {id:'db',icon:'▥',name:'Banco de dados',zone:'DADOS',ip:'10.10.40.22',desc:'Recurso interno. Recebe tráfego apenas do serviço web autorizado.'},
 {id:'wan',icon:'◇',name:'Internet simulada',zone:'EXTERNO',ip:'192.0.2.10',desc:'Destino de documentação; nenhuma conexão externa é realizada.'}
];
const netScenarios=[
 {id:'n1',name:'Separar visitantes',goal:'Permitir ao visitante HTTPS para o destino externo simulado e bloquear acesso ao banco.',tests:[['guest','wan',443,true],['guest','db',5432,false],['pc','web',443,true]]},
 {id:'n2',name:'Banco protegido',goal:'Permitir ao servidor web acesso ao banco e negar acesso direto da estação de trabalho.',tests:[['web','db',5432,true],['pc','db',5432,false],['pc','web',443,true]]},
 {id:'n3',name:'Administração isolada',goal:'Impedir o acesso de visitantes e usuários à interface de gerenciamento. Preserve o acesso à aplicação e à internet simulada.',tests:[['guest','fw',443,false],['pc','fw',443,false],['pc','web',443,true],['guest','wan',443,true]]}
];
const netRules=[['pc','web',443,'Estação → servidor web (HTTPS)'],['guest','wan',443,'Visitante → internet simulada (HTTPS)'],['web','db',5432,'Servidor web → banco (serviço interno)'],['guest','db',5432,'Visitante → banco'],['pc','db',5432,'Estação → banco'],['guest','fw',443,'Visitante → gateway administrativo'],['pc','fw',443,'Estação → gateway administrativo']];
let netSelection='fw',netScenario=0,netConfig=[true,false,false,false,false,false,false],netFeedback=null;
function evaluateNet(src,dst,port){let idx=netRules.findIndex(x=>x[0]===src&&x[1]===dst&&x[2]===Number(port));return idx>=0&&netConfig[idx]}
function networkPage(){
 let n=netNodes.find(x=>x.id===netSelection),s=netScenarios[netScenario],p=profState();
 $('#view').innerHTML=title('Simulador de redes','Explore os equipamentos, configure políticas e teste conexões dentro de uma topologia isolada.')+
 '<div class="pro-banner"><div><div class="eyebrow">LABORATÓRIO VISUAL</div><h2>'+esc(s.name)+'</h2><p>'+esc(s.goal)+'</p></div><div class="pro-bignum"><strong>'+Object.keys(p.network).filter(k=>p.network[k]).length+'/3</strong><span>Missões validadas</span></div></div>'+
 '<div class="net-layout"><div><div class="card"><div class="card-top"><h2>Topologia interativa</h2><span class="badge done">Isolado</span></div><div class="net-map"><div class="net-node-row">'+[netNodes[0],netNodes[1]].map(nodeBtn).join('')+'</div><div class="net-connect">│　　│</div><div class="net-node-row">'+nodeBtn(netNodes[2])+'</div><div class="net-connect">│</div><div class="net-node-row">'+nodeBtn(netNodes[3])+'</div><div class="net-connect">│　　│　　│</div><div class="net-node-row">'+[netNodes[4],netNodes[5],netNodes[6]].map(nodeBtn).join('')+'</div></div><p class="notice">Topologia lógica: os segmentos se comunicam através das políticas do gateway.</p></div><div class="spacer"></div><div class="card"><h3>'+esc(n.icon+' '+n.name)+'</h3><div class="meta"><span>'+esc(n.zone)+'</span><strong class="mono">'+esc(n.ip)+'</strong></div><p>'+esc(n.desc)+'</p></div></div><div><article class="card"><h3>Missão de rede</h3><label>Selecionar cenário<select id="net-scenario" class="field">'+netScenarios.map((x,i)=>'<option value="'+i+'" '+(i===netScenario?'selected':'')+'>'+esc(x.name)+(p.network[x.id]?' ✓':'')+'</option>').join('')+'</select></label><h3>Políticas de firewall</h3><div class="notice">Todo fluxo não listado é negado.</div>'+netRules.map((r,i)=>'<label class="net-rule"><input type="checkbox" data-net-rule="'+i+'" '+(netConfig[i]?'checked':'')+'><span>'+esc(r[3])+'</span><small>'+ (netConfig[i]?'Permitir':'Negar')+'</small></label>').join('')+'<button id="net-check" class="btn primary">Validar políticas</button><div id="net-feedback">'+(netFeedback||'')+'</div></article><div class="spacer"></div><div class="card"><h3>Testador de fluxo</h3><form id="net-test" class="form-fields"><label>Origem<select name="src">'+netNodes.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join('')+'</select></label><label>Destino<select name="dst">'+netNodes.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join('')+'</select></label><label>Serviço<select name="port"><option value="443">HTTPS (443)</option><option value="5432">Banco (5432)</option><option value="53">DNS (53)</option></select></label><button class="btn ghost">Simular conexão</button></form><div id="flow-result"></div></div></div></div>';
 document.querySelectorAll('[data-net-node]').forEach(x=>x.onclick=()=>{netSelection=x.dataset.netNode;networkPage()});
 document.querySelectorAll('[data-net-rule]').forEach(x=>x.onchange=()=>{netConfig[+x.dataset.netRule]=x.checked;netFeedback=null;networkPage()});
 $('#net-scenario').onchange=e=>{netScenario=+e.target.value;netConfig=[[true,false,false,false,false,false,false],[true,true,false,false,true,false,false],[true,true,true,false,false,true,true]][netScenario];netFeedback=null;networkPage()};
 $('#net-check').onclick=()=>{let out=s.tests.map(([a,b,c,expected])=>[a,b,c,expected,!!evaluateNet(a,b,c)]);let ok=out.every(x=>x[3]===x[4]);netFeedback='<div class="notice '+(ok?'success':'error')+'">'+(ok?'✓ Missão concluída!':'Revise as políticas.')+'<ul>'+out.map(([a,b,c,expected,actual])=>'<li>'+esc(netNodes.find(n=>n.id===a).name)+' → '+esc(netNodes.find(n=>n.id===b).name)+' · '+(actual?'permitido':'negado')+' '+(expected===actual?'✓':'× esperado: '+(expected?'permitido':'negado'))+'</li>').join('')+'</ul></div>';if(ok){p.network[s.id]=true;save()}networkPage()};
 $('#net-test').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),ok=evaluateNet(f.get('src'),f.get('dst'),f.get('port'));$('#flow-result').innerHTML='<div class="notice '+(ok?'success':'error')+'">'+(ok?'✓ Fluxo permitido pelas políticas.':'× Fluxo bloqueado pela política padrão.')+'</div>'};
}
function nodeBtn(n){return '<button class="net-node '+(n.id===netSelection?'active':'')+'" data-net-node="'+n.id+'"><span>'+n.icon+'</span><strong>'+esc(n.name)+'</strong><small>'+esc(n.ip)+'</small></button>'}
const linuxMissions=[
 {id:'l1',title:'Reconhecimento de arquivos',desc:'Descubra onde está e, em seguida, liste o conteúdo do diretório atual.',tasks:[['pwd','Exibir o diretório atual'],['ls','Listar arquivos']]},
 {id:'l2',title:'Leitura de política',desc:'Navegue à pasta de treino e leia a política.',tasks:[['cd docs','Abrir a pasta docs'],['cat politica.txt','Ler o arquivo de política']]},
 {id:'l3',title:'Triagem de logs',desc:'Identifique linhas com erro e conte os registros do arquivo.',tasks:[['grep ERROR eventos.log','Filtrar eventos ERROR'],['wc -l eventos.log','Contar os registros']]},
 {id:'l4',title:'Inventário do sistema',desc:'Use comandos de consulta para reconhecer identidade e processos.',tasks:[['id','Identificar a conta'],['ps','Listar processos'],['df -h','Consultar volumes']]},
 {id:'l5',title:'Integridade e metadados',desc:'Consulte o hash sintético e atributos de um arquivo.',tasks:[['sha256sum politica.txt','Obter o resumo do arquivo'],['stat politica.txt','Consultar metadados do arquivo']]},
 {id:'l6',title:'Leitura orientada de evidências',desc:'Consulte o primeiro e o último registro de eventos.',tasks:[['head -n 2 eventos.log','Ler o início'],['tail -n 2 eventos.log','Ler o fim']]}
];
let linuxId=0,linuxPath='~',linuxOutput=[],linuxChecks={};
const linuxLogs='08:00 INFO portal iniciado\n08:08 INFO autenticação aprovada\n08:15 ERROR dependência indisponível\n08:16 INFO tentativa programada\n08:17 INFO dependência recuperada';
const linuxPolicy='POLÍTICA DE TREINO\nAcesso somente autorizado.\nRegistros devem ser preservados.\nNão execute testes contra sistemas reais.';
function shellOutput(cmd){let v=cmd.trim(),parts=v.split(/\s+/),op=parts[0],arg=parts.slice(1).join(' ');switch(op){
 case 'help':return 'Comandos permitidos: pwd, ls, cd docs, cd .., cat politica.txt, cat eventos.log, grep ERROR eventos.log, wc -l eventos.log, id, ps, df -h, stat politica.txt, sha256sum politica.txt, head -n 2 eventos.log, tail -n 2 eventos.log, clear.';
 case 'pwd':return linuxPath==='~'?'/home/analista':'/home/analista/docs';
 case 'ls':return linuxPath==='~'?'docs/  politica.txt  eventos.log':'politica.txt  eventos.log';
 case 'cd':if(['docs','~/docs','/home/analista/docs'].includes(arg)){linuxPath='docs';return ''}if(['..','~',''].includes(arg)){linuxPath='~';return ''}return 'Diretório não encontrado';
 case 'cat':return arg==='politica.txt'?linuxPolicy:arg==='eventos.log'?linuxLogs:'Arquivo não encontrado';
 case 'grep':return arg==='ERROR eventos.log'?linuxLogs.split('\n').filter(x=>x.includes('ERROR')).join('\n'):'Use grep ERROR eventos.log neste exercício.';
 case 'wc':return arg==='-l eventos.log'?'5 eventos.log':'Use wc -l eventos.log';
 case 'id':return 'uid=1000(analista) gid=1000(analista) groups=1000(analista),1200(treino)';
 case 'ps':return 'PID  CMD\n  1  init\n 42  portal-lab\n 91  journal-demo';
 case 'df':return 'Filesys         Size  Used  Avail  Use%\nvolume-lab       20G    6G    14G   30%';
 case 'stat':return arg==='politica.txt'?'Arquivo: politica.txt\nModo: 0640\nUsuário: analista\nTamanho: 112 bytes (demonstração)':'Arquivo não encontrado';
 case 'sha256sum':return arg==='politica.txt'?'c1548bb6cb17bfe7dc02d26d144ddb22bf11eebe9db5359bc7f34ece428a3104  politica.txt (hash de exemplo)':'Arquivo não encontrado';
 case 'head':return arg==='eventos.log'?linuxLogs:arg==='-n 2 eventos.log'?linuxLogs.split('\n').slice(0,2).join('\n'):'Arquivo não encontrado';
 case 'tail':return arg==='eventos.log'?linuxLogs:arg==='-n 2 eventos.log'?linuxLogs.split('\n').slice(-2).join('\n'):'Arquivo não encontrado';
 case 'clear':linuxOutput=[];return '';
 default:return 'Comando indisponível. Digite help. Este terminal não executa programas reais.';
 }}
function linuxPage(){
 let m=linuxMissions[linuxId],p=profState();if(!linuxOutput.length)linuxOutput=[{out:'CyberForge Linux • ambiente simulado\nDigite help para listar os comandos disponíveis.'}];
 $('#view').innerHTML=title('Linux guiado','Terminal de aprendizagem com exercícios e verificação de tarefas, sem conexão com redes reais.')+
 '<div class="net-layout"><div class="card"><div class="card-top"><h2>Terminal Linux</h2><span class="badge done">Simulado</span></div><div class="pro-terminal" id="linux-output" role="log">'+linuxOutput.map(x=>x.cmd?'<div class="prompt">analista@forge:'+esc(x.path)+'$ '+esc(x.cmd)+'</div>':'<div>'+esc(x.out)+'</div>').join('')+'</div><form id="linux-form" class="terminal-input"><span class="mono">analista@forge:'+esc(linuxPath)+'$</span><input id="linux-cmd" autocomplete="off" aria-label="Comando simulado" placeholder="Digite um comando"><button class="btn primary">Executar</button></form><div class="actions"><button id="linux-clear" class="btn ghost">Limpar console</button><button id="linux-help" class="btn ghost">Comandos</button></div></div><article class="card"><h3>Missões progressivas</h3><select id="linux-mission" class="field" aria-label="Selecionar missão">'+linuxMissions.map((x,i)=>'<option value="'+i+'" '+(i===linuxId?'selected':'')+'>'+esc(x.title)+(p.linux[x.id]?' ✓':'')+'</option>').join('')+'</select><p>'+esc(m.desc)+'</p>'+m.tasks.map(([cmd,desc])=>'<div class="pro-queue"><span>'+ (linuxChecks[cmd]?'✓':'○')+' '+esc(desc)+'</span><code>'+esc(cmd)+'</code></div>').join('')+'<button id="linux-check" class="btn primary" '+(!m.tasks.every(x=>linuxChecks[x[0]])?'disabled':'')+'>Validar missão</button><div class="notice">Concluídas: '+Object.keys(p.linux).filter(k=>p.linux[k]).length+'/'+linuxMissions.length+'. Os resultados e hashes são ilustrativos.</div></article></div>';
 $('#linux-output').scrollTop=$('#linux-output').scrollHeight;
 const run=cmd=>{cmd=cmd.trim().replace(/\s+/g,' ');if(!cmd)return;linuxOutput.push({cmd,path:linuxPath});let out=shellOutput(cmd);if(out)linuxOutput.push({out});const target=m.tasks.find(x=>!linuxChecks[x[0]]);if(target?.[0]===cmd)linuxChecks[cmd]=true;else if(m.tasks.some(x=>x[0]===cmd)&&!linuxChecks[cmd])linuxOutput.push({out:'Complete a etapa anterior para registrar esta tarefa.'});linuxOutput=linuxOutput.slice(-60);linuxPage();$('#linux-cmd').focus()};
 $('#linux-form').onsubmit=e=>{e.preventDefault();run($('#linux-cmd').value)};
 $('#linux-clear').onclick=()=>{linuxOutput=[];linuxPage()};
 $('#linux-help').onclick=()=>run('help');
 $('#linux-mission').onchange=e=>{linuxId=+e.target.value;linuxChecks={};linuxPath='~';linuxPage()};
 $('#linux-check').onclick=()=>{p.linux[m.id]=true;save();toast('Missão Linux validada!');if(linuxId<linuxMissions.length-1){linuxId++;linuxChecks={};linuxPath='~'}linuxPage()};
}
