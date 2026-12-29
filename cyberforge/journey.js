let monitorTimer=null,radarFrame=0;
const proTitles={soc:'Monitor SOC',network:'Simulador de redes',linux:'Linux guiado',mentor:'Tutor de estudos',roadmap:'Plano de carreira',interview:'Entrevistas',portfolio:'Portfólio',exams:'Provas e revisão','exam-run':'Simulado',verify:'Conferir certificado'};
/* Os títulos são marcos de estudo. A pontuação continua valendo 250 XP por nível. */
const cyberTitles=[
 [1,'White Hat'],[2,'Bug Hunter'],[3,'Analista SOC'],[4,'Blue Teamer'],
 [5,'Threat Hunter'],[6,'Perito Digital'],[7,'Purple Teamer'],
 [8,'Defensor de Redes'],[11,'Cloud Defender'],[14,'Engenheiro de Detecção'],
 [17,'Arquiteto de Segurança'],[20,'Cyber Guardian'],[25,'Cyber Elite'],
 [30,'Mestre da Defesa'],[35,'Kernel Master'],[40,'Root Master'],
 [45,'Mestre CyberForge'],[50,'Grão-Mestre CyberForge'],[60,'Lenda CyberForge']
];
function titleIndex(lv){
 let i=cyberTitles.length-1;
 while(i>0&&lv<cyberTitles[i][0])i--;
 return i
}
function rankTitle(lv=level()){
 const i=titleIndex(lv),[first,name]=cyberTitles[i],end=cyberTitles[i+1]?.[0];
 if(end===first+1)return name;
 const grade=lv-first+1;
 return name+' '+(['','I','II','III','IV','V','VI','VII','VIII','IX','X'][grade]||grade)
}
function rankPanel(profile=false){
 const xp=points(),lv=level(),idx=titleIndex(lv),step=xp%xpPerLevel;
 const tiers=cyberTitles.map(([start,name],i)=>{
  const last=cyberTitles[i+1]?.[0]-1;
  const range=!Number.isFinite(last)?start+'+':last===start?start:start+'–'+last;
  return '<li'+(i===idx?' aria-current="step"':'')+'><span>Nv. '+range+'</span><strong>'+name+'</strong><small>'+(i===idx?'Atual':i<idx?'✓ Obtido':((start-1)*xpPerLevel).toLocaleString('pt-BR')+' XP')+'</small></li>'
 }).join('');
 return '<section class="card cyber-rank"><div class="rank-heading"><div class="rank-symbol">'+cfIcons.soc+'</div><div><div class="eyebrow">'+(profile?esc(state.name)+' · ':'')+'Nível '+lv+'</div><h2>'+rankTitle(lv)+'</h2></div><span class="rank-total">'+xp.toLocaleString('pt-BR')+' XP</span></div>'+
 '<div class="progress" role="progressbar" aria-label="XP para subir de nível" aria-valuemin="0" aria-valuemax="'+xpPerLevel+'" aria-valuenow="'+step+'"><div style="width:'+step/xpPerLevel*100+'%"></div></div>'+
 '<div class="rank-next"><span>Próximo título · <strong>'+rankTitle(lv+1)+'</strong></span><span>Faltam '+(xpPerLevel-step)+' XP</span></div>'+
 '<details><summary>Ver todos os títulos</summary><p>Cada nível vale '+xpPerLevel+' XP. Os números ao lado dos títulos indicam seu avanço na mesma faixa. O XP acumulado permanece quando a temporada muda.</p><ol>'+tiers+'</ol></details></section>'
}
function proAwards(){let p=profState();return [['☑','Avaliação integradora','Acerte 80% na prova integradora',examSummary().passed],['⌗','Arquiteto de redes','Conclua as três missões de rede',netScenarios.every(x=>p.network[x.id])],['>_','Operador Linux','Conclua as seis missões no terminal guiado',linuxMissions.every(x=>p.linux[x.id])],['◉','Plantão completo','Classifique todos os alertas do monitor SOC',socAlerts.every(x=>p.soc[x.id])],['◎','Em preparação','Conclua uma entrevista com autoavaliação',Object.values(p.interviews).some(x=>x.finished)]]}
function seasonPanel(){
 const now=dayKey().slice(0,7),month=new Date(now+'-15T12:00:00Z').toLocaleString('pt-BR',{month:'long',year:'numeric'}),earned=state.activity.filter(a=>dayKey(a.date).startsWith(now)).reduce((s,a)=>s+Number(a.xp||0),0);
 const goals=[150,450,900,1500],next=goals.find(x=>x>earned);
 return '<div class="pro-banner"><div><div class="eyebrow">Temporada de '+month+'</div><h2>Medalhas do mês</h2><p>'+earned+' XP nesta temporada · '+(next?'Faltam '+(next-earned)+' XP para a próxima medalha.':'Todas as medalhas do mês conquistadas.')+'</p><div class="award-goals">'+goals.map(g=>'<span class="badge '+(earned>=g?'done':'neutral')+'">'+(earned>=g?'✓ ':'')+g+' XP</span>').join('')+'</div></div><div class="pro-bignum"><strong>'+goals.filter(g=>earned>=g).length+'/4</strong><span>Medalhas mensais</span></div></div>'
}
function renderHome(){
 let r=routineRecommendations(),done=academyCount()+Object.keys(state.lessons).length,p=profState();
 const open=socAlerts.filter(a=>!p.soc[a.id]).length;
 $('#view').innerHTML='<div class="home-head"><h1>Olá, '+esc(state.name)+'!</h1><span>'+new Date().toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'})+'</span></div>'+
 '<div class="mission-hero"><div class="mission-copy"><div class="mission-label"><i></i> MONITOR SOC <span>/</span> SIMULAÇÃO</div><h2>Assuma o <em>plantão.</em></h2><p>'+(open?'Você tem '+open+(open===1?' alerta para analisar.':' alertas para analisar.')+' Confira os registros, defina a prioridade e encaminhe cada caso.':'Seu plantão está completo. Consulte as decisões ou pratique em uma nova rodada.')+'</p><div class="actions">'+btn('Abrir monitor SOC','soc','','primary')+btn('Explorar academia','academy','','ghost')+'</div></div><div class="radar-wrap"><canvas id="radar" width="960" height="650" aria-hidden="true"></canvas></div></div>'+
 '<div class="home-metrics">'+[['Aulas concluídas',done,' / '+(totalAcademyLessons+tracks.length),'academy'],['Operações',operationCount(),' / '+operations.length,'operations'],['Acertos em provas',examSummary().rate,'%', 'exams'],['Sequência',dayStreak(),dayStreak()===1?' dia':' dias','routine']].map(([label,val,tail,to])=>'<button data-route="'+to+'"><span>'+label+'</span><strong>'+val+'<small>'+tail+'</small></strong></button>').join('')+'</div>'+
 section('Continue estudando',btn('Ver meu plano','roadmap','','ghost'))+
 '<div class="study-pair"><article class="card continue-card"><div class="card-top">'+courseIcon(r.course)+'<span class="muted">'+academyProgress(r.course)+'% concluído</span></div><h3>'+esc(r.course.title)+'</h3><p>'+esc(r.lesson.title)+' · '+r.lesson.minutes+' min</p><div class="progress"><div style="width:'+academyProgress(r.course)+'%"></div></div>'+btn(done?'Continuar aula':'Iniciar aula','academy-lesson',r.lesson.id,'primary')+'</article><article class="card daily-home"><div class="card-top"><h3>Missões de hoje</h3>'+btn('Minha rotina','routine','','ghost')+'</div>'+dailyChecklist().map(x=>'<button data-route="'+x.route+'" data-param="'+esc(x.param||'')+'"><b>'+(x.done?'✓':'○')+'</b><span>'+esc(x.title)+'</span><small>'+(x.done?'Concluída':'Praticar')+'</small></button>').join('')+'</article></div>'+
 section('Laboratórios de prática')+'<div class="cards">'+[['network','⌗','Redes e firewall','Configure permissões e valide os fluxos entre sete equipamentos.'],['linux','>_','Linux guiado','Pratique em seis missões de terminal com comandos locais simulados.'],['labs','⚑','Desafios CTF','Resolva desafios de investigação, redes e segurança web.']].map(([id,icon,name,desc])=>'<article class="card">'+ '<div class="category-icon">'+icon+'</div><h3>'+name+'</h3><p>'+desc+'</p>'+btn('Abrir laboratório',id,'','ghost')+'</article>').join('')+'</div>'+careerBanner()+section('Atividade recente')+'<div class="card">'+activity()+'</div>';
 drawRadar()
}
function drawRadar(){
 const canvas=$('#radar');if(!canvas)return;
 const ctx=canvas.getContext('2d'),tau=Math.PI*2;
 const points=[[.43,1.1],[.72,2.1],[.87,3.9],[.56,4.75],[.7,5.9],[.24,3.5],[.52,2.72],[.95,.43]];
 const arc=(r,start,end,col,width=1)=>{ctx.beginPath();ctx.arc(0,0,r,start,end);ctx.lineWidth=width;ctx.strokeStyle=col;ctx.stroke()};
 function ray(r1,r2,a,c,w=1){ctx.beginPath();ctx.moveTo(Math.cos(a)*r1,Math.sin(a)*r1);ctx.lineTo(Math.cos(a)*r2,Math.sin(a)*r2);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
 const quiet=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let last=-100;
 function paint(t){
  if(!canvas.isConnected)return;
  if(!quiet)radarFrame=requestAnimationFrame(paint);if(t-last<48)return;last=t;
  const angle=-.65+(quiet?0:t*.00042)%tau;
  ctx.setTransform(2,0,0,2,480,325);ctx.clearRect(-240,-163,480,326);
  const glow=ctx.createRadialGradient(0,0,10,0,0,175);glow.addColorStop(0,'#1a566751');glow.addColorStop(.8,'#10465640');glow.addColorStop(1,'#22405700');ctx.fillStyle=glow;ctx.fillRect(-230,-163,460,326);
  for(let r=30;r<=180;r+=30)arc(r,0,tau,r==150?'#61dcca80':'#41b8b344',.8);
  for(let j=0;j<12;j++)ray(0,150,j*tau/12,'#6feac345',.6);
  for(let j=0;j<120;j++)ray(j%5?144:139,149,j*tau/120,j%5?'#66c8c282':'#9eedda',.8);
  for(let j=0;j<4;j++)arc(156,j*Math.PI/2+.12,j*Math.PI/2+1.18,'#67edcd85',2);
  for(let j=0;j<90;j++)ray(0,139,angle-j*.012,'rgba(75,232,186,'+(.16*(1-j/90))+')',2);
  ray(0,148,angle,'#84ffcd',1.5);
  points.forEach(([r,a],i)=>{
   const x=143*r*Math.cos(a),y=143*r*Math.sin(a),done=profState().soc[socAlerts[i].id],color=done?'#6598a9':i===0||i===2?'#ff957d':'#68ffd3';
   ctx.save();ctx.translate(x,y);ctx.shadowColor=color;ctx.shadowBlur=14;ctx.fillStyle=color;
   ctx.beginPath();ctx.arc(0,0,done?2:3.3,0,tau);ctx.fill();ctx.shadowBlur=0;arc(7,0,tau,color+'65');arc(11,0,tau,color+'34');
   if(i===0||i===2||i===4){let side=x>0?1:-1;ctx.beginPath();ctx.moveTo(side*10,-3);ctx.lineTo(side*23,-15);ctx.lineTo(side*45,-15);ctx.strokeStyle=color+'90';ctx.stroke();ctx.font='11px monospace';ctx.textAlign=side===1?'left':'right';ctx.fillText(socAlerts[i].id,side*25,-20)}
   ctx.restore()
  });
 }
 paint(0)
}
const socAlerts=[
 ['A-01','Identidade','Método de acesso alterado','A pessoa confirma que não cadastrou o novo fator. Uma sessão incomum apareceu logo em seguida.','Escalar','A mudança negada pelo titular e a sessão exigem contenção autorizada e preservação de registros.',0],
 ['A-02','Tráfego','Volume acima do padrão','A janela de manutenção, o destino, o horário e o volume coincidem com o backup aprovado.','Encerrar','A ocorrência está explicada. Registre a relação com a manutenção e mantenha o monitoramento.',7],
 ['A-03','Endpoint','Arquivos indisponíveis','Há alerta do agente de proteção e alterações não reconhecidas nos arquivos do setor. A equipe já confirmou o impacto.','Escalar','O impacto confirmado exige acionar a resposta e preservar a evidência disponível.',6],
 ['A-04','E-mail','Pedido de atualização','Chegou um relato de mensagem suspeita. Ainda faltam cabeçalhos, identificação do canal e confirmação do remetente.','Investigar','Faltam dados para confirmar uma fraude ou encerrar. Obtenha a mensagem por um canal de análise.',1],
 ['A-05','Nuvem','Política de armazenamento','Uma pasta de relatórios que deveria ser privada passou a aceitar leitura pública. A mudança foi confirmada e não tem aprovação.','Escalar','A exposição confirmada deve ser tratada pelo responsável, preservando o histórico.',3],
 ['A-06','Rede','Bloqueio observado','Um pacote foi bloqueado. A origem não está identificada e não há sinal de impacto ou repetição.','Investigar','Confirme a origem, o motivo do bloqueio e o contexto antes de encerrar.',5],
 ['A-07','Auditoria','Cópia de evidência','O registro inicial não contém o identificador da mídia. A equipe ainda vai consultar o termo de coleta.','Investigar','Resolva a lacuna documental antes de confiar na cópia para análise.',4],
 ['A-08','Aplicação','Acesso recusado','Um teste autorizado de controle de acesso retornou 403 conforme o roteiro. Identidade e horário foram confirmados com a equipe.','Encerrar','O controle respondeu conforme esperado. Documente o resultado do teste.',2]
].map(([id,area,name,details,action,reason,op])=>({id,area,name,details,action,reason,op}));
let socSelected='',socRunning=false;
function socPage(){
 const p=profState(),events=socAlerts,done=events.filter(x=>p.soc[x.id]).length;
 const selected=events.find(x=>x.id===socSelected)||events.find(x=>!p.soc[x.id])||events[0];socSelected=selected.id;
 $('#view').innerHTML=title('Monitor SOC','Plantão de triagem com oito alertas fictícios. Use o contexto para escolher uma resposta.',btn('Operações','operations'))+
 '<div class="soc-toolbar"><span class="mono">'+done+' / '+events.length+' classificados</span><span id="monitor-clock"></span><button class="btn ghost" id="soc-stream">'+(socRunning?'Pausar reprodução':'Reproduzir eventos')+'</button></div><div class="soc-ticker" id="soc-feed" aria-live="polite"></div>'+
 '<div class="net-layout"><div class="card rows">'+events.map(a=>'<button class="soc-item '+(a===selected?'chosen':'')+'" data-alert="'+a.id+'"><span class="mono">'+a.id+'</span><div><strong>'+esc(a.name)+'</strong><small>'+esc(a.area)+'</small></div><span class="badge '+(p.soc[a.id]?'done':'neutral')+'">'+(p.soc[a.id]?'✓ '+a.action:'Pendente')+'</span></button>').join('')+'</div><div class="card case-inspect"><div class="eyebrow">'+selected.id+' · '+selected.area+'</div><h2>'+esc(selected.name)+'</h2><p>'+esc(selected.details)+'</p><div id="soc-action">'+(p.soc[selected.id]?'<div class="notice success">'+esc(selected.reason)+'</div>':'<h3>Qual é a sua decisão?</h3><div class="actions">'+['Investigar','Escalar','Encerrar'].map(a=>'<button class="btn ghost" data-triage="'+a+'">'+a+'</button>').join('')+'</div><div id="triage-msg" role="status"></div>')+'</div><div class="actions">'+btn('Abrir caso relacionado','opcase',operations[selected.op].id,'ghost')+(done<8&&p.soc[selected.id]?'<button id="next-alert" class="btn primary">Próximo alerta</button>':'')+'</div><p class="muted">Investigue quando faltarem dados. Escale incidentes confirmados ou urgentes. Encerre com justificativa quando a atividade estiver explicada.</p></div></div>';
 const feed=operations.flatMap(o=>o.events.map(e=>({...e,op:o.id}))).sort((a,b)=>a.time.localeCompare(b.time));
 const show=()=>{const e=feed[monitorStep%feed.length];$('#soc-feed').innerHTML=opSeverity(e.severity)+'<span class="mono">'+esc(e.time+' · '+e.source)+'</span><span>'+esc(e.summary)+'</span>'+btn('Inspecionar','opcase',e.op,'ghost');$('#monitor-clock').textContent='Reprodução '+(monitorStep%feed.length+1)+' de '+feed.length};
 clearInterval(monitorTimer);show();if(socRunning)monitorTimer=setInterval(()=>{monitorStep++;show()},3600);
 $('#soc-stream').onclick=()=>{socRunning=!socRunning;socPage()};
 document.querySelectorAll('[data-alert]').forEach(b=>b.onclick=()=>{socSelected=b.dataset.alert;socPage()});
 document.querySelectorAll('[data-triage]').forEach(b=>b.onclick=()=>{
   if(b.dataset.triage!==selected.action){$('#triage-msg').innerHTML='<div class="notice error">Reavalie a decisão. '+esc(selected.reason)+'</div>';return}
   p.soc[selected.id]=Date.now();save();socPage()
 });
 if($('#next-alert'))$('#next-alert').onclick=()=>{socSelected='';socPage()}
}
let monitorStep=0;

const careerRoads={
 offense:['pro-vulnerability','pro-secure-dev','pro-professional'],
 soc:['pro-soc-analysis','pro-incident','pro-threat-intel'],
 appsec:['pro-web-security','pro-api','pro-secure-dev'],
 dfir:['pro-forensic','pro-windows','pro-incident'],
 eng:['pro-cloud-sec','pro-containers','pro-resilience'],
 grc:['pro-data-security','pro-grc-advanced','pro-resilience'],
 identity:['pro-identity-advanced','pro-crypto-advanced','pro-data-security'],
 network:['pro-network-ip','pro-network-design','pro-mobile-iot']
};
function recommendedRole(){return state.career?.finished?careerScores(state.career.answers)[0]:careerRoles[1]}
function targetRole(){return careerRoles.find(r=>r.id===profState().roadmap.role)||recommendedRole()}
function targetCourses(role=targetRole()){return [...new Set(['start','systems','networks',role.course,...careerRoads[role.id]])].map(k=>courses.find(c=>c.id===k)).filter(Boolean)}
function roleSelect(id,role){return '<select class="field" aria-label="Área de carreira" id="'+id+'">'+careerRoles.map(r=>'<option value="'+r.id+'" '+(role.id===r.id?'selected':'')+'>'+esc(r.name)+'</option>').join('')+'</select>'}
function roadmapPage(){
 const role=targetRole(),path=targetCourses(),plan=profState().roadmap,remaining=path.flatMap(c=>c.lessons).filter(l=>!academyDone(l.id)),minutes=remaining.reduce((n,l)=>n+l.minutes,0),pace=plan.pace||30;
 const first=path.find(c=>academyProgress(c)<100);
 $('#view').innerHTML=title('Plano de carreira','Ajuste sua meta e avance nas competências da área escolhida.',btn(state.career?.finished?'Ver meu teste':'Fazer teste de carreira','career'))+
 '<div class="pro-banner"><div><div class="eyebrow">'+(plan.role?'Sua escolha':state.career?.finished?'Afinidade do teste':'Sugestão inicial')+'</div><h2>'+esc(role.name)+'</h2><p>'+esc(role.description)+'</p><div class="actions">'+(first?btn('Continuar formação','academy-lesson',nextAcademyLesson(first).id,'primary'):btn('Prova de área','area',role.id,'primary'))+btn('Treinar entrevista','interview',role.id,'ghost')+'</div></div><div class="pro-bignum"><strong>'+Math.ceil(minutes/pace)+'</strong><span>dias estimados de aulas</span></div></div>'+
 '<div class="path-select"><label>Área de interesse'+roleSelect('road-role',role)+'</label><label>Tempo diário<select id="road-pace" class="field">'+[15,30,45,60,90,120].map(n=>'<option value="'+n+'" '+(n===pace?'selected':'')+'>'+n+' min</option>').join('')+'</select></label><button class="btn ghost" id="road-reset">Usar recomendação</button></div>'+
 '<div class="notice cert-course-notice area-course"><div><strong>Certificado de área · '+esc(areaNameFor(role))+'</strong><br>Conclua a formação e acerte pelo menos 16 das 20 questões.</div>'+btn('Ver prova de área','area',role.id,'ghost')+'</div>'+section('Sequência sugerida')+'<div class="card rows">'+path.map(c=>'<div class="list-row">'+courseIcon(c)+'<div class="rowtext"><strong>'+esc(c.title)+'</strong><small>'+c.lessons.filter(l=>academyDone(l.id)).length+' de '+c.lessons.length+' aulas · '+c.level+'</small><div class="progress"><div style="width:'+academyProgress(c)+'%"></div></div></div>'+btn(academyProgress(c)===100?'Rever':'Estudar','course',c.id,'ghost')+'</div>').join('')+'</div>'+section('Próximas entregas')+'<div class="actions">'+btn('Investigar um caso','operations','','primary')+btn('Ver prova da formação','area',role.id,'ghost')+btn('Montar portfólio','portfolio','','ghost')+'</div>';
 $('#road-role').onchange=e=>{plan.role=e.target.value;save();roadmapPage()};
 $('#road-pace').onchange=e=>{plan.pace=+e.target.value;save();roadmapPage()};
 $('#road-reset').onclick=()=>{delete plan.role;save();roadmapPage()}
}
const interviewData={
 offense:['Você recebeu um pedido de avaliação sem limites definidos. Como começaria?','Peça autorização escrita, detalhe o escopo e estabeleça critérios de interrupção.'],
 soc:['Um alerta de acesso fora de horário chega durante uma manutenção. Como você decide a prioridade?','Verifique a janela, a identidade e o impacto. Compare registros independentes antes de encerrar ou escalar.'],
 appsec:['Que verificações protegem pedidos de clientes em uma API?','Explique autenticação, verificação de autorização do objeto no servidor e testes de regressão.'],
 dfir:['Como explicaria a confiabilidade de uma cópia de evidência a um gestor?','Descreva preservação do original, registro da coleta, comparação de integridade e cadeia de custódia.'],
 eng:['Como você planeja uma mudança em um serviço crítico?','Mapeie dependências, teste em homologação, defina critérios de retorno e acompanhe o serviço após a mudança.'],
 grc:['Como você comunica um risco residual a um diretor?','Descreva o efeito para o negócio, os controles já usados e as opções com um responsável por aceitar ou tratar o risco.'],
 identity:['Uma pessoa mudou de setor e ainda vê documentos antigos. O que faria?','Revise grupos, remova concessões desnecessárias com autorização e valide os acessos do novo cargo.'],
 network:['Como separar os visitantes da rede administrativa?','Defina segmentos separados, política de negação por padrão, exceções documentadas e validação de fluxos.']
};
let interviewRole='';
function interviewPage(){
 const role=careerRoles.find(r=>r.id===(params||interviewRole))||targetRole(),p=profState();
 const prompts=[interviewData[role.id],['Conte sobre uma investigação ou um laboratório de estudo que você concluiu.','Apresente a situação simulada, sua responsabilidade, a ação e o resultado. Indique as evidências usadas.'],['Uma automação sugere uma conclusão, mas faltam registros. Como você explica a incerteza?','Diferencie fatos de hipóteses, apresente as lacunas e proponha a próxima verificação.'],['Como você explicaria um problema técnico para um cliente sem experiência na área?','Relacione o impacto ao cotidiano do cliente. Explique a ação proposta em linguagem simples e confirme o entendimento.'],['Qual habilidade você precisa desenvolver nos próximos meses?','Mostre um exemplo, uma meta mensurável e uma atividade prática para acompanhá-la.']];
 const x=p.interviews[role.id]??={step:0,notes:[],rating:[],finished:false},i=x.step,score=x.rating.reduce((a,b)=>a+Number(b),0);
 $('#view').innerHTML=title('Entrevista simulada','Responda em suas palavras, compare com o roteiro e faça sua autoavaliação.',btn('Plano de carreira','roadmap'))+
 '<div class="filters">'+roleSelect('job-role',role)+'</div><div class="card pro-question">'+(x.finished?'<div class="eyebrow">AUTOAVALIAÇÃO</div><h2>'+score+' / 15 pontos</h2><p>Revise os argumentos que ainda precisam de evidências.</p>'+prompts.map(([q,guide],j)=>'<details><summary>'+esc(q)+' · '+x.rating[j]+'/3</summary><p>'+esc(x.notes[j])+'</p><p>'+esc(guide)+'</p></details>').join('')+'<div class="actions"><button class="btn primary" id="interview-repeat">Nova tentativa</button>'+btn('Ver portfólio','portfolio','','ghost')+'</div>':
 '<div class="eyebrow">Pergunta '+(i+1)+' de '+prompts.length+'</div><h2>'+esc(prompts[i][0])+'</h2><form class="form-fields" id="job-form"><label>Sua resposta<textarea maxlength="1800" rows="6" required placeholder="Use um exemplo e explique a decisão…">'+esc(x.notes[i]||'')+'</textarea></label><button class="btn primary">Comparar com o roteiro</button></form><div id="job-guide" hidden><div class="notice">'+esc(prompts[i][1])+'</div><p>Quanto da resposta você cobriu?</p><div class="actions">'+['Preciso rever','Em parte','Com segurança'].map((t,j)=>'<button class="btn ghost" data-rating="'+(j+1)+'">'+t+'</button>').join('')+'</div></div>')+'</div>';
 $('#job-role').onchange=e=>{interviewRole=e.target.value;go('interview',interviewRole)};
 if(x.finished){$('#interview-repeat').onclick=()=>{delete p.interviews[role.id];save();interviewPage()};return}
 $('#job-form textarea').oninput=e=>{x.notes[i]=e.target.value;$('#job-guide').hidden=true;save()};
 $('#job-form').onsubmit=e=>{e.preventDefault();if(!x.notes[i]?.trim())return toast('Escreva sua resposta.');$('#job-guide').hidden=false};
 document.querySelectorAll('[data-rating]').forEach(b=>b.onclick=()=>{x.rating[i]=+b.dataset.rating;x.step++;x.finished=x.step===prompts.length;save();interviewPage()})
}
function portfolioPage(){
 const completed=operations.filter(o=>operationDone(o.id)),issued=Object.values(state.certificates),role=targetRole(),p=profState(),coursesFinished=courses.filter(c=>academyProgress(c)===100);
 const net=netScenarios.filter(x=>p.network[x.id]),lin=linuxMissions.filter(x=>p.linux[x.id]);
 const body='<div class="portfolio-head"><div class="eyebrow">CYBERFORGE LAB · PORTFÓLIO DE ESTUDOS</div><h2>'+esc(state.name)+'</h2><p>Área de interesse · '+esc(role.name)+'</p><p>'+esc(p.bio||'')+'</p></div><h3>Projetos em ambiente simulado</h3>'+
 completed.map(o=>'<article class="work"><strong>'+esc(o.title)+'</strong><p>'+esc(o.brief)+'</p><p><b>Conclusão</b> · '+esc(o.diagnosis.options[o.diagnosis.correct])+'</p><p><b>Resposta</b> · '+esc(o.response.options[o.response.correct])+'</p><small>'+esc(o.required.join(' · '))+' · '+operationScore(state.operations[o.id])+'% de eficiência no exercício</small><div class="actions no-export">'+btn('Relatório completo','opcase',o.id,'ghost')+'</div></article>').join('')+
 [...net,...lin].map(x=>'<article class="work"><strong>'+esc(x.name||x.title)+'</strong><p>'+esc(x.goal||x.desc)+'</p></article>').join('')+
 (!completed.length&&!net.length&&!lin.length?'<p>Complete missões de redes, Linux ou operações para registrar projetos aqui.</p><div class="no-export">'+btn('Escolher um projeto','operations','','primary')+'</div>':'')+
 '<h3>Formação</h3><p>'+academyCount()+' aulas da academia e '+labs.filter(x=>solved(x.id)).length+' desafios CTF concluídos.</p>'+coursesFinished.map(c=>'<p>✓ '+esc(c.title)+'</p>').join('')+(issued.length?'<h3>Certificados de conclusão</h3>'+issued.map(c=>'<article class="work"><b>'+esc(c.course)+'</b><p>'+esc(certificateDate(c.date))+(c.areaId?' · Prova de área · '+areaPercent(c.right)+'%':'')+' · '+esc(c.code)+'</p></article>').join(''):'');
 $('#view').innerHTML=title('Meu portfólio','Organize o que você já fez em simulações. As notas privadas e respostas de entrevista ficam de fora.',btn('Editar nome','profile'))+
 '<div class="card pro-question"><form class="form-fields" id="bio"><label>Apresentação<textarea rows="3" maxlength="500" placeholder="Conte o que você está aprendendo…">'+esc(p.bio||'')+'</textarea></label><div class="actions"><button class="btn ghost">Salvar apresentação</button><button type="button" id="download-work" class="btn primary">Baixar portfólio em HTML</button></div></form></div><article class="card portfolio-body">'+body+'</article>';
 const update=()=>{p.bio=$('#bio textarea').value.trim();save();portfolioPage()};
 $('#bio').onsubmit=e=>{e.preventDefault();update();toast('Apresentação salva.')};
 $('#download-work').onclick=()=>{
  update();const copy=$('.portfolio-body').cloneNode(true);copy.querySelectorAll('.no-export').forEach(e=>e.remove());
  const file='<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src &apos;none&apos;; style-src &apos;unsafe-inline&apos;; base-uri &apos;none&apos;; form-action &apos;none&apos;"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Portfólio de '+esc(state.name)+'</title><style>body{max-width:850px;margin:auto;padding:5vw 7vw;font:16px/1.6 system-ui;color:#152e45}.portfolio-head{padding:28px;background:#122939;color:white;border-bottom:5px solid #10be95}.eyebrow{font-size:13px;letter-spacing:2px}h2{font-size:36px;margin:.5em 0}h3{margin-top:32px;color:#04715d}.work{break-inside:avoid;border-bottom:1px solid #a9bfcd;padding:16px 0}p{overflow-wrap:anywhere}</style><body>'+copy.innerHTML+'</body></html>';
  const url=URL.createObjectURL(new Blob([file],{type:'text/html;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='Portfolio-CyberForge.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)
 }
}
function normalized(value){return String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function searchEverything(){
 openModal('Buscar na plataforma','<input type="search" id="global-search" class="field" aria-label="Pesquisar na plataforma" placeholder="Busque aulas, laboratórios ou ferramentas…"><div id="matches" class="global-list"></div>');
 const items=[...navGroups.flatMap(([group,links])=>links.map(([to,i,title])=>({title,group,to}))),...careerRoles.map(r=>({title:'Prova · '+areaNameFor(r),group:'Certificado de área',to:'area',id:r.id})),...courses.map(c=>({title:c.title,group:'Curso',to:'course',id:c.id})),...allStudyLessons().map(l=>({title:l.title,group:l.courseName,to:l.route,id:l.param||l.id})),...allLabs().map(l=>({title:l.title,group:'CTF',to:'lab',id:l.id})),...operations.map(o=>({title:o.title,group:'Operação',to:'opcase',id:o.id}))];
 const render=()=>{const query=normalized($('#global-search').value),results=items.filter(r=>normalized(r.title+' '+r.group).includes(query)).slice(0,20);
 $('#matches').innerHTML=results.map((r,i)=>'<button data-result="'+i+'"><strong>'+esc(r.title)+'</strong><small>'+esc(r.group)+'</small></button>').join('')||'<p>Nenhum resultado.</p>';
 $('#matches').querySelectorAll('button').forEach(b=>b.onclick=()=>{const r=results[b.dataset.result];closeModal();go(r.to,r.id||'')})};
 $('#global-search').oninput=render;render();$('#global-search').focus()
}
// Local nearest-neighbor retrieval over weighted terms from lessons.
let mentorModel,mentorQuery='';
function words(s){return normalized(s).replace(/[^a-z0-9]+/g,' ').split(' ').filter(w=>w.length>1&&!['dos','das','uma','que','por','isso','como','funciona','qual','quais','para','entre','com','sobre','em','de','da','do','no','na','um','me','sou','quero','explique','entender','estudar'].includes(w))}
function makeModel(){
 const data=allStudyLessons(),df=new Map();
 const entries=data.map(l=>{
  const counts=new Map();for(const w of [...words(l.title+' '+l.title+' '+l.title),...words(l.concept||l.body),...words(l.application||l.question)])counts.set(w,(counts.get(w)||0)+1);
  for(const w of counts.keys())df.set(w,(df.get(w)||0)+1);return {l,counts}
 });
 const idf=w=>1+Math.log((entries.length+1)/((df.get(w)||0)+1));
 for(const e of entries){e.norm=0;for(const [w,n] of e.counts){const val=(1+Math.log(n))*idf(w);e.counts.set(w,val);e.norm+=val*val}e.norm=Math.sqrt(e.norm)}
 return query=>{let tokens=[...new Set(words(query))];return entries.map(({l,counts,norm})=>({l,score:tokens.reduce((s,w)=>s+(counts.get(w)||0)*idf(w),0)/norm+(tokens.length&&tokens.join(' ')===normalized(l.title)?10:0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(x=>x.l)}
}
function mentorPage(){
 const missing=wrongQueue(),attempts=profState().attempts;
 const weakness=l=>{const samples=questionBank.filter(q=>q.lesson===l.lesson).map(q=>attempts[q.id]).filter(Boolean);
 const [wrong,total]=samples.reduce(([n,m],v)=>[n+v.wrong,m+v.wrong+v.right],[0,0]);return (wrong+1)/(total+2)};
 const weak=missing.slice(0,100).map(q=>[q,weakness(q)]).sort((a,b)=>b[1]-a[1])[0]?.[0],rec=routineRecommendations().lesson;
 $('#view').innerHTML=title('Tutor de estudos','O tutor usa similaridade de texto para localizar explicações do catálogo e recomendar exercícios de acordo com seus erros.')+
 '<article class="card pro-question"><form id="ask-tutor" class="form-fields"><label>O que você quer entender?<input type="search" maxlength="240" required id="ask-topic" value="'+esc(mentorQuery)+'" placeholder="Ex. Como funciona o DNS?"></label><div class="actions"><button class="btn primary">Consultar tutor</button>'+['MFA','Firewall','Resposta a incidentes'].map(s=>'<button class="btn ghost" type="button" data-topic="'+s+'">'+s+'</button>').join('')+'</div></form><div id="tutor-response" aria-live="polite"></div></article>'+
 section('Sugestão para agora')+'<article class="card"><h3>'+esc(weak?.title||rec.title)+'</h3><p>'+(weak?'Esse tópico aparece na sua fila de erros. Revise a explicação e tente responder outra vez.':'Continue pela próxima aula disponível da sua trilha.')+'</p><div class="actions">'+btn('Estudar agora',weak?.route||'academy-lesson',weak?.param||rec.id,'primary')+btn('Ver meus erros','exams','','ghost')+'</div></article>';
 const answer=q=>{mentorQuery=q;$('#ask-topic').value=q;mentorModel??=makeModel();const results=mentorModel(q);
 $('#tutor-response').innerHTML=results.map((l,i)=>'<div class="tutor-block"><small>'+esc(l.courseName)+'</small><h3>'+esc(l.title)+'</h3><p>'+esc(l.concept||l.body)+'</p>'+(l.application?'<p><b>Para praticar</b> · '+esc(l.application)+'</p>':'')+'<div class="actions">'+btn('Abrir aula',l.route,l.param||l.id,'ghost')+'<button class="btn primary" data-drill="'+i+'">Treinar conceito</button></div></div>').join('')||'<p>Não encontrei uma aula relacionada. Experimente um termo mais específico.</p>';
 document.querySelectorAll('[data-drill]').forEach(b=>b.onclick=()=>{const l=results[+b.dataset.drill];startQuiz(questionBank.filter(q=>q.lesson===l.id),4,l.title,false)})};
 $('#ask-tutor').onsubmit=e=>{e.preventDefault();answer($('#ask-topic').value)};
 document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>answer(b.dataset.topic));if(mentorQuery)answer(mentorQuery)
}
function verifyPage(){lookupCredential()}
const proPages={exams:examsPage,'exam-run':examRunPage,soc:socPage,network:networkPage,linux:linuxPage,roadmap:roadmapPage,interview:interviewPage,portfolio:portfolioPage,mentor:mentorPage,verify:verifyPage};

const workshopExamples={
 'pro-digital':['Você vai trocar de celular. Uma conta ainda depende do aparelho antigo e o e-mail secundário está desatualizado.','Antes de apagar o aparelho, atualize e confirme o canal de recuperação. Confira o acesso pelo novo dispositivo. Anote o resultado sem registrar códigos ou senhas.'],
 'pro-os-core':['No inventário de uma estação, uma aplicação iniciou quatro processos auxiliares. Um deles está em espera.','Compare a função e o processo pai com uma execução normal. Esperar por um recurso é compatível com funcionamento normal. Só a quantidade de processos não explica a situação.'],
 'pro-linux-admin':['O painel mostra que o volume de logs atingiu 92% de ocupação. Há três serviços instalados.','Separe volume, pasta e arquivo. A ocupação geral identifica onde procurar, enquanto tamanho e datas ajudam a explicar o crescimento. Preserve os registros cobertos pela política de retenção.'],
 'pro-windows':['A equipe relata que um programa parou de abrir após uma atualização. O computador continua funcionando.','Compare o horário da mudança com os registros de aplicação e sistema. Identifique se a falha se limita ao programa antes de cogitar uma reversão.'],
 'pro-network-ip':['Uma estação consegue se comunicar com outra máquina da mesma rede, mas um serviço de outra sub-rede está indisponível.','Diferencie comunicação local de roteada. Confira o diagrama, o gateway previsto e a disponibilidade do destino com os responsáveis. O sintoma por si só não aponta a causa.'],
 'pro-network-design':['Uma escola quer permitir que os visitantes usem a internet sem alcançar a secretaria.','Registre origem, destino e serviço em uma matriz. Permita o fluxo necessário e confirme que um acesso à rede administrativa continua bloqueado. Teste também se a secretaria segue funcionando.'],
 'pro-dns-http':['O nome de um serviço mudou de endereço há cinco minutos. Um cliente ainda encontra o destino antigo, outro já encontra o novo.','Examine os registros consultados e o tempo de cache de cada resposta. Uma resolução válida pode permanecer em cache por algum tempo. Separe esse efeito de um erro HTTP no servidor.'],
 'pro-web-security':['Um portal deixa de mostrar o botão de aprovação para visitantes. O time pergunta se essa mudança resolve a autorização.','A interface ajuda na navegação. A decisão de aceitar ou recusar uma operação deve ocorrer no servidor, de acordo com a permissão e o recurso. Registre verificações de acesso permitido e negado.'],
 'pro-api':['A API de uma cooperativa gera relatórios por filial. O usuário só deve receber dados da própria unidade.','A identidade precisa ser validada e a autorização deve delimitar a filial. Confira também os campos da resposta, os registros de auditoria e os limites de volume.'],
 'pro-identity-advanced':['Mariana trocou o setor de compras pelo de suporte e ainda consegue aprovar pedidos.','Compare as funções anterior e atual. O novo grupo pode ter sido atribuído corretamente enquanto o antigo permaneceu ativo. Confirme a retirada da permissão com o responsável.'],
 'pro-crypto-advanced':['A empresa envia um arquivo assinado. Uma equipe precisa verificar quem o enviou, outra precisa manter o conteúdo confidencial.','A assinatura permite conferir autoria e integridade conforme a chave confiável. Para sigilo, é necessário proteger o conteúdo em trânsito e no armazenamento. Defina as duas verificações separadamente.'],
 'pro-data-security':['Uma equipe de atendimento recebe uma planilha completa para conferir apenas o status de pedidos.','Identifique os campos necessários à tarefa. Remova identificadores dispensáveis, limite o acesso ao grupo de atendimento e estabeleça um prazo para a cópia de trabalho.'],
 'pro-cloud-sec':['Uma nova instância foi criada com a configuração certa, mas o armazenamento anexo ficou sem proprietário identificado.','Relacione o inventário aos registros de criação e às permissões efetivas. A responsabilidade por configurar o acesso depende do modelo contratado. Atribua um responsável antes de concluir a revisão.'],
 'pro-containers':['Dois ambientes mostram a mesma etiqueta de versão, porém o comportamento do aplicativo diverge.','Compare os identificadores de conteúdo e a configuração de execução. Etiquetas podem apontar para conteúdos distintos ao longo do tempo. Registre também a origem do artefato.'],
 'pro-vulnerability':['Um inventário lista duas falhas de mesma severidade. Uma afeta um sistema com dados de clientes e outra um ambiente de demonstração isolado.','Compare exposição, impacto, controles e dependências para definir prioridade. Documente o prazo e a verificação esperada para cada caso.'],
 'pro-soc-analysis':['Uma rotina de cópia aprovada disparou um alerta de transferência incomum.','Cruze identidade, horário e destino com o chamado de manutenção. Registre as evidências antes de encerrar o caso. Uma exceção ampla pode ocultar desvios futuros.'],
 'pro-incident':['O portal voltou a responder após uma interrupção, mas não há confirmação de que os pedidos foram preservados.','Antes de declarar recuperação, compare a integridade dos dados e valide as funções essenciais. Mantenha acompanhamento e comunique as incertezas pendentes.'],
 'pro-forensic':['Dois sistemas mostram registros às 12h UTC e às 9h UTC−3 na mesma data.','Os horários representam o mesmo instante. Preserve os valores originais e acrescente uma coluna normalizada antes de montar a linha do tempo. Ainda é necessário verificar o sincronismo dos relógios.'],
 'pro-threat-intel':['Um boletim descreve um endereço de infraestrutura compartilhada observado há três meses.','Verifique a data, a confiança da fonte e o contexto dos registros locais. Endereços compartilhados podem estar associados a vários serviços. Documente o grau de incerteza.'],
 'pro-secure-dev':['Um sistema corrigiu um erro de acesso entre departamentos. A próxima versão muda a forma de consultar documentos.','Inclua na revisão dois cenários de regressão. Um funcionário autorizado continua vendo os documentos necessários, enquanto outro departamento recebe uma recusa.'],
 'pro-resilience':['A empresa tolera duas horas sem o sistema, mas pode perder no máximo quinze minutos de registros.','As duas horas definem o objetivo de recuperação do serviço. Os quinze minutos definem a janela de perda de dados. Verifique as cópias e faça um ensaio de restauração que meça os dois resultados.'],
 'pro-grc-advanced':['Uma política exige revisar os acessos a cada trimestre. A única evidência entregue foi o texto da própria política.','O documento define a expectativa. Para avaliar seu cumprimento, solicite registros datados de revisão, responsáveis e tratamento das exceções no período.'],
 'pro-mobile-iot':['Uma unidade vai substituir sensores que já não recebem atualizações.','Verifique dependências, suporte e identidade de cada dispositivo. Planeje a substituição em etapas, faça um teste de continuidade e retire os acessos dos equipamentos antigos.'],
 'pro-professional':['O gerente quer saber se um incidente já está resolvido. O serviço voltou a responder, mas a investigação permanece aberta.','Comunique o que foi restabelecido, os pontos pendentes e o horário da próxima atualização. Separe a confirmação do serviço da conclusão da investigação.']
};
function practiceMarkup(c,l){
 const example=workshopExamples[c.id],notes=profState().notes?.[l.id]||'';
 return '<p>'+esc(l.concept||l.body)+'</p>'+(l.application?'<div class="lesson-task"><h3>Prática orientada</h3><p>'+esc(l.application)+'</p></div>':'')+
 (example?'<details class="lesson-example"><summary>Estudo de caso da trilha</summary><p>'+esc(example[0])+'</p><details><summary>Comparar com a análise</summary><p>'+esc(example[1])+'</p></details></details>':'')+
 '<details class="lesson-example"><summary>Caderno da aula'+(notes?' · salvo':'')+'</summary><textarea id="study-note" aria-label="Anotações desta aula" maxlength="1000" rows="4" placeholder="O que você observou e como verificaria sua conclusão?">'+esc(notes)+'</textarea><small>Salvamento automático neste navegador</small></details>'
}
function bindPractice(l){
 $('#study-note').oninput=e=>{const p=profState();(p.notes??={})[l.id]=e.target.value;save()};
 $('#lesson-drill').onclick=()=>startQuiz(questionBank.filter(q=>q.lesson===l.id),4,'Prática da aula',false)
}
