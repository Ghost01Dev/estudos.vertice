(() => {
'use strict';
const C = window.COURSE, D = window.STUDY_CONTENT;
const subjects = D.subjects;
const lessons = subjects.flatMap(s => s.lessons.map(l => ({...l, subject:s.id})));
const questions = D.questions;
const lmap = new Map(lessons.map(l => [l.id,l])), qmap = new Map(questions.map(q => [q.id,q]));
const smap = new Map(subjects.map(s => [s.id,s]));
const $ = sel => document.querySelector(sel);
const h = v => String(v ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const i = (name,size=19) => '<svg class="icon" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(window.ICONS[name]||window.ICONS['book-open'])+'</svg>';
const href = (url) => /^https?:\/\//i.test(url||'') ? h(url) : '#';
const external = (o,cls='') => o?.url ? '<a class="'+cls+'" href="'+href(o.url)+'" target="_blank" rel="noopener noreferrer">'+h(o.title)+i('arrow-up-right',15)+'</a>' : '';
const ids = arr => [...new Set(arr)];
const pad = n => String(n).padStart(2,'0');
const keyDate = date => date.getFullYear()+'-'+pad(date.getMonth()+1)+'-'+pad(date.getDate());
const today = () => keyDate(new Date());
const asDate = key => {const [y,m,d]=key.split('-').map(Number);return new Date(y,m-1,d,12)};
const addDay = (key,offset) => {const d=asDate(key);d.setDate(d.getDate()+offset);return keyDate(d)};
const pretty = (key,opts) => new Intl.DateTimeFormat('pt-BR',opts).format(asDate(key));
const cap = txt => txt.charAt(0).toUpperCase()+txt.slice(1);
const weekdays = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'], dayOrder=[1,2,3,4,5,6,0];
const duration = n => n<60?n+' min':Math.floor(n/60)+'h'+(n%60?' '+n%60+'min':'');
const num = (v,lo,hi) => Math.max(lo,Math.min(hi,Math.round(Number(v)||lo)));
const stamp = mins => pad(Math.floor(mins/60)%24)+':'+pad(mins%60)+(mins>=1440?' (+1 dia)':'');
const minutesOf = t => Number(t.slice(0,2))*60+Number(t.slice(3));
const percent = (n,total) => total?Math.round(n*100/total):0;
const shuffle = a => {const b=[...a];for(let j=b.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[b[j],b[k]]=[b[k],b[j]]}return b};
const base = () => ({v:1,settings:{time:'19:00',duration:120,goal:10,days:[1,2,3,4,5,6,0],configured:false},completed:[],answers:{},attempts:[],history:[],sessions:{},blocks:{},lessonNotes:{}});
const storageKey = 'vertice.estudos.v1.'+C.key;
let storageError=false;
function readState(){
  try{const d=JSON.parse(localStorage.getItem(storageKey)||'null');if(!d||d.v!==1)return base();
    return {...base(),...d,settings:{...base().settings,...d.settings}};
  }catch{return base()}
}
let lessonOffset=0, subjectOffset=0, activeSubject='', lessonSubject='', selectedLesson='';
let state=readState(), selectedDate=today(), weekOffset=0, navOpen=false, chosenTopic='', lessonFilter='', lessonQuery='', helpQuery='', dialogAction=null, toastTimer, timerHandle;
const modal=$('#modal');
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{storageError=true;notify('O navegador não conseguiu salvar seu progresso. Verifique o espaço disponível.');}}
function notify(msg){const box=$('#toast');box.textContent=msg;box.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('visible'),3500)}
const dailyCount = () => state.attempts.filter(a=>a.day===today()).length;
const activeWrong = () => Object.keys(state.answers).filter(id=>qmap.has(id)&&!state.answers[id].right);
const norm = v => String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const subjName = id => smap.get(id)?.name||'Disciplina';
const progressFor = s => s.lessons.filter(l=>state.completed.includes(l.id)).length;
const current = () => {const parts=location.hash.slice(1).split('/');return {page:parts[0]||'painel',id:decodeURIComponentSafe(parts.slice(1).join('/'))}};
function decodeURIComponentSafe(value){try{return decodeURIComponent(value)}catch{return ''}}
const pageHref=(page,id='')=>'#'+page+(id?'/'+encodeURIComponent(id):'');
function go(page,id=''){const target=pageHref(page,id);if(location.hash===target)render();else location.hash=target}
function btn(label,act,cls='button secondary',icon='',end=''){return '<button type="button" class="'+cls+'" data-act="'+h(act)+'">'+(icon?i(icon,17):'')+h(label)+(end?i(end,17):'')+'</button>'}
function link(label,page,cls='button secondary',icon='',id=''){return '<a class="'+cls+'" href="'+pageHref(page,id)+'">'+(icon?i(icon,17):'')+h(label)+'</a>'}
function title(name,subtitle,action=''){return '<div class="page-title"><div><h1>'+h(name)+'</h1><p>'+h(subtitle)+'</p></div>'+action+'</div>'}
function back(label,page,id=''){return '<a href="'+pageHref(page,id)+'" class="back">'+i('arrow-left',16)+h(label)+'</a>'}
function tag(label,theme=''){return '<span class="tag '+theme+'">'+h(label)+'</span>'}
function empty(icon,title,copy,action=''){return '<div class="empty">'+i(icon,34)+'<h3>'+h(title)+'</h3><p>'+h(copy)+'</p>'+action+'</div>'}
const sections=[
  ['Meu espaço',[['painel','Visão geral','layout-dashboard'],['cronograma','Cronograma','calendar-days'],['disciplinas','Disciplinas','library-big']]],
  ['Prática',[['questoes','Banco de questões','list-checks'],['simulados','Simulados','clipboard-list'],['revisao','Caderno de erros','bookmark']]],
  ['Aprendizado',[['desempenho','Desempenho','chart-no-axes-column-increasing'],['duvidas','Tira-dúvidas','messages-square']]]
];
if(window.ATELIE)sections[2][1].push(['carta','Uma carta para você','notebook-pen'],['acolhimento','Cantinho do acolhimento','heart-handshake'],['anotacoes','Meu caderno','notebook-pen']);
const brandName=window.ATELIE?'Ateliê da Raposa':'Vértice Estudos';
const routeGroup = p => ({aula:'disciplinas',materia:'disciplinas',treino:'questoes',prova:'simulados',resultado:'desempenho'}[p]||p);
const subjectIcons=['book-open','book-text','languages','scale','calculator','heart-handshake'];
const subjectPalette=['sage','clay','blue','violet','amber','aqua'];
const visual=(subject)=>{const idx=Math.max(0,subjects.findIndex(s=>s.id===subject));return {icon:window.ICONS[smap.get(subject)?.icon]?smap.get(subject).icon:subjectIcons[idx%subjectIcons.length],color:subjectPalette[idx%subjectPalette.length]}};
function iconbox(icon,color,size=21){return '<span class="iconbox '+color+'">'+i(icon,size)+'</span>'}
function sidebar(page){
return '<aside class="sidebar '+(navOpen?'opened':'')+'" id="sidebar" aria-label="Menu de navegação"><a class="brand" href="#painel">'+(window.ATELIE?'<img src="raposa.svg" alt="" width="38" height="38"><span class="atelier-wordmark">Ateliê <small>da Raposa</small></span>':'<img src="mark.svg" alt="" width="38" height="38"><span>Vértice<span class="brand-period">.</span></span>')+'</a><div class="space-picker"><button data-act="switcher" aria-label="Trocar de ambiente de estudo"><span class="course-symbol">'+i(C.key==='pmmg'?'shield-check':'heart-handshake',21)+'</span><span><small>Ambiente de estudo</small><strong>'+h(C.nav)+'</strong></span>'+i('chevrons-up-down',15)+'</button></div><nav>'+sections.map(([name,items])=>'<div class="nav-group"><span class="eyeline">'+name+'</span>'+items.map(([id,label,icon])=>'<a href="#'+id+'" class="navlink '+(routeGroup(page)===id?'active':'')+'" '+(routeGroup(page)===id?'aria-current="page"':'')+'>'+i(icon,19)+'<span>'+label+'</span></a>').join('')+'</div>').join('')+'</nav><div class="side-bottom"><button data-act="settings">'+i('sliders-horizontal',17)+'Preferências de estudo</button></div></aside>';
}
function header(){return '<header class="topbar"><div class="bread"><button aria-label="Abrir menu" aria-expanded="'+navOpen+'" data-act="menu" class="iconbutton mobile">'+i('menu')+'</button>'+i('layers-3',17)+'<span>Meu espaço</span>'+i('chevron-right',14)+'<strong>'+h(C.nav)+'</strong></div><div class="top-right"><span class="topdate">'+i('calendar-days',15)+h(pretty(today(),{day:'numeric',month:'long',year:'numeric'}))+'</span><span class="user-mark" aria-label="Perfil de estudante">'+i('graduation-cap',19)+'</span></div></header>'}
function studyDaysAway(from,to){const sign=from<=to?1:-1;let count=0;for(let d=from;d!==to;d=addDay(d,sign)){if(state.settings.days.includes(asDate(sign===1?d:addDay(d,-1)).getDay()))count++;if(count>1500)break}return count*sign}
function studySequence(){
 const pending=subjects.map(s=>s.lessons.filter(l=>!state.completed.includes(l.id))).map(a=>[...a]);
 const ordered=[];const weights=subjects.map(s=>D.exam.distribution[s.id]||1);
 while(pending.some(a=>a.length)){const min=Math.min(...weights);for(let j=0;j<pending.length;j++){for(let n=0;n<Math.min(2,Math.max(1,Math.round(weights[j]/min)));n++){const l=pending[j].shift();if(l)ordered.push(l)}}}
 return ordered.length?ordered:lessons;
}
function theoryOutline(key,minutes){
 const stored=state.blocks[key]?.outline;
 if(stored?.length&&stored.every(p=>lmap.has(p.id))&&stored.reduce((a,p)=>a+p.mins,0)===minutes)return stored;
 let sequence=studySequence();
 const pinned=lmap.get(state.blocks[key]?.lesson);
 if(pinned)sequence=[pinned,...sequence.filter(l=>l.id!==pinned.id)];
 const cycle=sequence.reduce((n,l)=>n+l.minutes,0);
 const away=studyDaysAway(today(),key);
 let offset=((away*minutes)%cycle+cycle)%cycle;
 let index=0;
 while(offset>=sequence[index].minutes){offset-=sequence[index].minutes;index++}
 const pieces=[];let left=minutes;
 while(left>0){
  const lesson=sequence[index],mins=Math.min(left,lesson.minutes-offset);
  pieces.push({id:lesson.id,mins,offset});left-=mins;offset=0;index=(index+1)%sequence.length;
  if(index===0&&left>0){pieces.push({id:lesson.id,mins:left,revision:true,offset:0});left=0}
 }
 return pieces;
}
function dayBlocks(key,compact=false){
 const s=careSettings(key);if(!s.days.includes(asDate(key).getDay()))return [];
 const portion=budget(s),outline=theoryOutline(key,portion.study),first=lmap.get(outline[0].id);
 const lessonBlocks=outline.map((part,n)=>{
  const l=lmap.get(part.id);
  const label=part.revision?'Fixação dos temas estudados':part.offset?'Continuação da aula':part.mins<l.minutes?'Primeira parte da aula':subjName(l.subject);
  return {k:n===0?'aula':'aula-'+n,title:part.revision?'Síntese e exercícios':l.title,meta:label,icon:'book-open',color:'sage',mins:part.mins,dest:pageHref('aula',l.id),lesson:l.id}
 });
 const study=compact&&lessonBlocks.length>1?[{...lessonBlocks[0],title:first.title,meta:'Bloco com '+ids(outline.map(p=>p.id)).length+' aulas',dest:pageHref('cronograma'),mins:portion.study}]:lessonBlocks;
 const wrong=activeWrong().length;
 const blocks=[...study,{k:'treino',title:'Prática de questões',meta:Math.min(s.goal,questions.length)+' questões na meta diária',icon:'list-checks',color:'blue',mins:portion.practice,dest:pageHref('questoes')},
 {k:'revisao',title:wrong?'Revisar questões erradas':'Revisão do conteúdo',meta:wrong?'Caderno de erros':'Relembre os pontos principais',icon:'bookmark',color:'amber',mins:portion.review,dest:wrong?pageHref('revisao'):pageHref('aula',first.id)}];
 let t=minutesOf(s.time);return blocks.map(b=>{const start=stamp(t);t+=b.mins;return {...b,start,end:stamp(t)}})
}
function pinPlan(key){
 if(!state.settings.days.includes(asDate(key).getDay()))return;
 const outline=theoryOutline(key,budget(careSettings(key)).study);
 state.blocks[key]={...state.blocks[key],lesson:outline[0].id,outline};
}
function budget(s){const practice=Math.max(3,Math.min(Math.round(s.duration*.55),Math.max(Math.round(s.duration*.22),s.goal*2)));const review=Math.max(2,Math.round(s.duration*.16));return {practice,review,study:s.duration-practice-review}}
function weekDays(){const base=today(),dow=asDate(base).getDay();const start=addDay(base,-((dow+6)%7)+7*weekOffset);return Array.from({length:7},(_,j)=>addDay(start,j))}
function agenda(compact=false){
 const days=weekDays(),blocks=dayBlocks(selectedDate,compact);
 const mainHeading=compact?'Meu cronograma':'Semana de estudos';
 return '<section class="card agenda"><div class="card-head"><div class="section-label">'+iconbox('calendar-days','sage',18)+'<h2>'+mainHeading+'</h2></div>'+(compact?'<a class="text-link" href="#cronograma">Ver tudo '+i('arrow-up-right',15)+'</a>':'<div class="weeknav">'+btn('','week-prev','iconbutton','chevron-left')+'<span>'+h(pretty(days[0],{day:'numeric',month:'short'}))+' – '+h(pretty(days[6],{day:'numeric',month:'short'}))+'</span>'+btn('','week-next','iconbutton','chevron-right')+'</div>')+'</div><div class="week">'+days.map(key=>'<button data-act="day" data-id="'+key+'" aria-pressed="'+(key===selectedDate)+'" aria-label="'+h(pretty(key,{weekday:'long',day:'numeric',month:'long'}))+'" class="weekday '+(key===selectedDate?'selected':'')+' '+(key===today()?'today':'')+'"><span>'+weekdays[asDate(key).getDay()]+'</span><strong>'+asDate(key).getDate()+'</strong><em class="'+(state.settings.days.includes(asDate(key).getDay())?'has':'')+'"></em></button>').join('')+'</div><div class="agenda-caption"><strong>'+h(selectedDate===today()?'Hoje':cap(pretty(selectedDate,{weekday:'long'})))+'</strong><span>'+(blocks.length?duration(careSettings(selectedDate).duration)+' de estudo':'Dia livre')+'</span></div>'+(blocks.length?blocks.map(b=>'<div class="agenda-row"><div class="agenda-time">'+h(b.start)+'</div><div class="session-line '+b.color+'"></div><a class="agenda-topic" href="'+b.dest+'" '+(b.k==='aula'?'data-planned="'+h(selectedDate)+'" data-lesson="'+h(b.lesson)+'"':'')+'><strong>'+h(b.title)+'</strong><small>'+h(b.meta)+' · '+b.mins+' min</small></a>'+(compact?'<a href="'+b.dest+'" class="row-arrow" aria-label="Abrir '+h(b.title)+'">'+i('chevron-right',16)+'</a>':'<button type="button" data-act="block" data-id="'+b.k+'" class="block-check '+(state.blocks[selectedDate]?.[b.k]?'done':'')+'" aria-label="Alternar conclusão de '+h(b.title)+'" aria-pressed="'+!!state.blocks[selectedDate]?.[b.k]+'">'+i('check',14)+'</button>')+'</div>').join(''):empty('coffee','Dia de descanso','Você pode estudar livremente ou incluir este dia nas preferências.',btn('Ajustar dias','settings','text-link')))+'</section>'
}
function shortcuts(){const rows=[['questoes','Banco de questões','Treine por disciplina','list-checks','sage'],['simulados','Simulados','Teste seu conhecimento','clipboard-list','violet'],['duvidas','Tira-dúvidas','Encontre uma explicação','messages-square','amber']];return '<section class="card shortcuts"><div class="card-head"><h2>Atalhos de estudo</h2>'+i('compass',18)+'</div>'+rows.map(([page,name,desc,icon,color])=>'<a class="shortcut" href="#'+page+'">'+iconbox(icon,color)+'<span><strong>'+name+'</strong><small>'+desc+'</small></span>'+i('arrow-up-right',17)+'</a>').join('')+'</section>'}
function goalCard(){const done=dailyCount(),total=careSettings().goal,p=Math.min(100,percent(done,total));return '<section class="card goal"><div class="card-head"><div class="section-label">'+iconbox('target','amber',18)+'<h2>Meta diária</h2></div><span class="today-tag">Hoje</span></div><div class="ring" role="img" aria-label="'+done+' de '+total+' questões" style="--ring:'+p+'%"><div><b>'+done+'<small> / '+total+'</small></b><span>questões</span></div></div>'+btn(done>=total?'Continuar praticando':'Praticar agora','daily','goal-link','','arrow-right')+'</section>'}
function hero(){
 const n=state.completed.length;return '<section class="hero"><img src="hero.webp" alt="" fetchpriority="high"><div class="hero-shade"></div><div class="hero-inner"><span class="hero-kicker"><b></b> '+(window.ATELIE?'ATELIÊ DA RAPOSA':'TRILHA ATIVA')+'</span><h2>'+h(C.title)+'</h2><p>'+h(C.intro)+'</p><div class="hero-meta"><span>'+i('layers-3',15)+subjects.length+' disciplinas</span><span>'+i('book-open',15)+lessons.length+' aulas</span><span>'+i('list-checks',15)+questions.length+' questões</span></div>'+btn(n?'Continuar estudando':'Começar a estudar','start','button hero-btn','','arrow-right')+'</div></section>'
}
function home(){return title(window.ATELIE?'Seu ateliê de estudos':'Painel de estudos',window.ATELIE?'Seu espaço para aprender sobre cuidado, infância e participação.':'Acompanhe seu plano e continue de onde parou.',btn('Ajustar plano','settings','button secondary','sliders-horizontal'))+'<div class="dash-grid">'+hero()+goalCard()+agenda(true)+shortcuts()+'</div>'+(window.ATELIE?window.ATELIE.teaser+'<div class="section-space">'+link('Cantinho do acolhimento','acolhimento','button secondary','heart-handshake')+'</div>':'')+'<section class="section-space"><div class="outside-head"><h2>Minhas disciplinas</h2>'+link('Ver disciplinas','disciplinas','text-link')+'</div><div class="subject-grid">'+[...subjects.filter(s=>s.id.startsWith('tea-')),...subjects.filter(s=>!s.id.startsWith('tea-')).slice(0,3)].map(subjectCard).join('')+'</div></section>'}
function subjectCard(s){const done=progressFor(s),v=visual(s.id);return '<a class="card subject-card" href="'+pageHref('materia',s.id)+'"><div class="card-head">'+iconbox(v.icon,v.color,24)+i('arrow-up-right',16)+'</div><h3>'+h(s.name)+'</h3><p>'+done+' de '+s.lessons.length+' aulas concluídas</p><div class="bar"><span style="width:'+percent(done,s.lessons.length)+'%"></span></div></a>'}
function schedule(){const s=state.settings;return title('Cronograma','Seu plano semanal, ajustado aos dias e horários disponíveis.',btn('Ajustar plano','settings','button secondary','sliders-horizontal'))+'<div class="detail-grid">'+agenda()+'<section class="card info-card"><div class="card-head"><h2>Minha rotina</h2>'+i('clock-3')+'</div>'+[['Início',s.time],['Tempo por dia',duration(s.duration)],['Meta de questões',s.goal],['Dias de estudo',dayOrder.filter(d=>s.days.includes(d)).map(d=>weekdays[d]).join(', ')]].map(([l,v])=>'<div class="data-row"><span>'+l+'</span><strong>'+h(v)+'</strong></div>').join('')+'<p class="muted">O plano distribui seu tempo entre aula, prática e revisão. As próximas aulas acompanham o seu progresso.</p>'+btn('Personalizar rotina','settings','button secondary full','sliders-horizontal')+'</section></div>'}
function subjectPage(id){if(activeSubject!==id){subjectOffset=0;activeSubject=id}const s=smap.get(id);if(!s)return catalog();const v=visual(id);return back('Disciplinas','disciplinas')+title(s.name,'Siga a sequência de aulas e pratique o que aprendeu.')+'<div class="detail-grid"><section class="card list-card"><div class="card-head"><h2>Trilha da disciplina</h2>'+tag(s.lessons.length+' aulas')+'</div>'+pagedLessons(s.lessons,subjectOffset,'subject-page')+'</section><aside class="card info-card">'+iconbox(v.icon,v.color,26)+'<h2>Seu progresso</h2><p>'+progressFor(s)+' de '+s.lessons.length+' aulas concluídas</p><div class="bar"><span style="width:'+percent(progressFor(s),s.lessons.length)+'%"></span></div><div class="divider"></div>'+btn('Praticar esta disciplina','practice-subject:'+id,'button primary full','list-checks')+(id.startsWith('tea-')?btn('Simulado desta trilha','start-exam:'+id,'button secondary full','clipboard-list'):'')+'</aside></div>'}
function pagedLessons(list,offset,act){
 const size=12;const start=Math.min(Math.max(0,offset),Math.floor((list.length-1)/size)*size),end=Math.min(start+size,list.length);
 const page=list.slice(start,end).map((l,j)=>lessonRow(l,start+j)).join('');
 if(list.length<=size)return page;
 const control=(label,delta,disabled,icon)=>'<button class="button secondary" type="button" data-act="'+act+'" data-id="'+(start+delta)+'" '+(disabled?'disabled':'')+'>'+i(icon,15)+label+'</button>';
 return page+'<div class="pagination"><span>'+ (start+1)+'–'+end+' de '+list.length+' aulas</span><div>'+control('Anterior',-size,start===0,'chevron-left')+control('Próximas',size,end===list.length,'chevron-right')+'</div></div>';
}
function lessonRow(l,j){const done=state.completed.includes(l.id);return '<a class="lesson-row" href="'+pageHref('aula',l.id)+'"><span class="step '+(done?'done':'')+'">'+(done?i('check',16):pad(j+1))+'</span><span><strong>'+h(l.title)+'</strong><small>'+h(l.level)+' · '+l.minutes+' min</small></span>'+i('chevron-right',16)+'</a>'}
function catalog(){return title('Disciplinas','Explore as trilhas do básico ao avançado.')+'<div class="subject-grid catalog">'+subjects.map(subjectCard).join('')+'</div><section class="card list-card section-space"><div class="card-head"><h2>Encontrar uma aula</h2></div><div class="filters"><label class="searchbox">'+i('search',17)+'<input id="lesson-search" value="'+h(lessonQuery)+'" placeholder="Pesquisar tema ou aula" aria-label="Pesquisar tema ou aula"></label><select id="catalog-subject" aria-label="Filtrar por disciplina"><option value="">Todas as disciplinas</option>'+subjects.map(s=>'<option value="'+h(s.id)+'" '+(s.id===lessonSubject?'selected':'')+'>'+h(s.short||s.name)+'</option>').join('')+'</select><select id="lesson-level" aria-label="Filtrar por nível"><option value="">Todos os níveis</option>'+ids(lessons.map(l=>l.level)).map(v=>'<option '+(v===lessonFilter?'selected':'')+'>'+h(v)+'</option>').join('')+'</select></div><div id="lesson-results">'+lessonResults()+'</div></section>'}
function lessonResults(){const a=lessons.filter(l=>(!lessonSubject||l.subject===lessonSubject)&&(!lessonFilter||l.level===lessonFilter)&&norm(l.title+' '+subjName(l.subject)+' '+l.summary).includes(norm(lessonQuery)));return a.length?pagedLessons(a,lessonOffset,'catalog-page'):empty('search','Nenhuma aula encontrada','Tente outro tema ou nível.')}

/* Materiais derivados exclusivamente do conteúdo da aula aberta. */
let materialSession=null;
function materialParts(l){
 return l.sections.filter(p=>p.title&&p.text&&!/para estudar com atenção/i.test(p.title));
}
function shortPassage(v,limit=260){
 const text=String(v||'').trim();
 if(text.length<=limit)return text;
 const sentences=text.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g)||[text];
 let out='';for(const sentence of sentences){const next=(out+' '+sentence.trim()).trim();if(next.length>limit)break;out=next}
 if(out.length>65)return out+' …';
 const cut=text.lastIndexOf(' ',limit);
 return text.slice(0,cut>0?cut:limit).replace(/[,;:]$/,'')+'…';
}
function materialSource(l,printed=false){
 return '<div class="material-source"><strong>Referência da aula:</strong> '+(printed?h(l.source?.title||'Material do Ateliê')+(l.source?.url?'<br>'+h(l.source.url):''):external(l.source,'text-link'))+'<br>Material de revisão elaborado a partir do conteúdo desta aula. Estudo complementar, não substitui formação ou avaliação profissional.</div>';
}
function mapMarkup(l){
 const parts=[...materialParts(l),{title:'Exemplo aplicado',text:l.example},{title:'Para praticar',text:l.task}];
 return '<div class="map-center"><strong>'+h(l.title)+'</strong><p>'+h(shortPassage(l.summary,280))+'</p></div><div class="map-branches">'+parts.map((p,j)=>'<section class="map-node"><strong><span class="map-number">'+(j+1)+'</span>'+h(p.title)+'</strong><p>'+h(shortPassage(p.text,300))+'</p></section>').join('')+'</div>';
}
function summaryMarkup(l){
 const parts=[{title:'Ideia principal',text:l.summary},...materialParts(l),{title:'Exemplo aplicado',text:l.example},{title:'Pergunta de revisão',text:l.task},{title:'Resposta comentada',text:l.answer}];
 const seen=new Set();return '<div class="summary-list">'+parts.filter(p=>{if(seen.has(p.text))return false;seen.add(p.text);return true}).map(p=>'<section><h3>'+h(p.title)+'</h3><p>'+h(shortPassage(p.text,440))+'</p></section>').join('')+'</div>';
}
function materialSlides(l){
 const items=[{title:l.title,text:l.summary},...materialParts(l),{title:'Exemplo aplicado',text:l.example},{title:'Teste sua compreensão',text:l.task},{title:'Resposta comentada',text:l.answer}];
 return items.filter(p=>p.text).flatMap(p=>{
  if(p.text.length<=850)return [p];
  const words=p.text.split(/\s+/),chunks=[];let buf='';
  for(const word of words){if(buf.length+word.length>700){chunks.push(buf);buf=''}buf+=(buf?' ':'')+word}if(buf)chunks.push(buf);
  return chunks.map((text,j)=>({title:p.title+(chunks.length>1?' · '+(j+1)+'/'+chunks.length:''),text}));
 });
}
function slideMarkup(l,p,j,n){
 return '<section class="study-slide"><span class="slide-kicker">Ateliê da Raposa · '+h(subjName(l.subject))+'</span><h3>'+h(p.title)+'</h3><p>'+h(p.text)+'</p><div class="slide-footer">'+h(l.level)+' · Slide '+(j+1)+' de '+n+'</div></section>';
}
function materialCards(l){
 const own=questions.filter(q=>q.lesson===l.id);
 return [{prompt:l.task,answer:l.answer,explanation:''},...own.map(q=>({prompt:q.prompt,answer:q.options[q.correct],explanation:q.explanation}))];
}
function materialItem(label,desc,kind,id,icon){
 return '<button type="button" class="material-item" data-act="material:'+kind+':'+h(id)+'">'+iconbox(icon,'pale',19)+'<span><strong>'+h(label)+'</strong><small>'+h(desc)+'</small></span>'+i('chevron-right',15)+'</button>';
}
function lessonMaterials(l){
 const note=state.lessonNotes?.[l.id]?.text||'';
 return '<section class="lesson-materials" aria-label="Materiais da aula"><h2>Materiais da aula</h2>'+materialItem('Mapa mental','Conecte os conceitos e imprima em PDF.','mapa',l.id,'layers-3')+materialItem('Slides de apoio','Revise em uma apresentação interativa.','slides',l.id,'clipboard-list')+materialItem('Resumo da aula','Relembre os principais pontos.','resumo',l.id,'book-text')+materialItem('Flashcards',materialCards(l).length+' cartões para praticar a memória.','cards',l.id,'bookmark')+'</section><div class="lesson-note"><label for="lesson-note">Minhas anotações</label><textarea id="lesson-note" data-lesson="'+h(l.id)+'" maxlength="12000" placeholder="Anote o que aprendeu, suas dúvidas ou ideias…">'+h(note)+'</textarea><small id="note-status" role="status">Salvamento automático neste navegador.</small>'+link('Abrir meu caderno','anotacoes','text-link','notebook-pen')+'</div>';
}
function materialButton(label,action,disabled=false,cls='secondary'){
 return '<button type="button" class="button '+cls+'" data-act="'+h(action)+'" '+(disabled?'disabled':'')+'>'+h(label)+'</button>';
}
function showMaterial(kind,id){
 if(!lmap.has(id)||!['mapa','slides','resumo','cards'].includes(kind))return;
 materialSession={kind,id,index:0,reveal:false};paintMaterial(true);
}
function paintMaterial(initial=false){
 if(!materialSession)return;
 const {kind,id,index,reveal}=materialSession,l=lmap.get(id);if(!l)return;
 const names={mapa:'Mapa mental',slides:'Slides de apoio',resumo:'Resumo da aula',cards:'Flashcards'};
 let body='',controls='';
 if(kind==='mapa'||kind==='resumo'){
  body=kind==='mapa'?mapMarkup(l):summaryMarkup(l);
  controls='<div>'+materialButton('Imprimir / salvar PDF','material-print',false,'primary')+'</div>';
 }else if(kind==='slides'){
  const slides=materialSlides(l),n=slides.length,p=slides[index];
  body='<div class="material-count" role="status">Slide '+(index+1)+' de '+n+'</div><div class="material-progress"><span style="width:'+((index+1)/n*100)+'%"></span></div>'+slideMarkup(l,p,index,n);
  controls='<div>'+materialButton('Anterior','material-prev',index===0)+materialButton('Próximo','material-next',index===n-1,'primary')+'</div><div>'+materialButton('Tela cheia','material-fullscreen')+materialButton('Imprimir slides / PDF','material-print')+'</div>';
 }else{
  const cards=materialCards(l),n=cards.length,c=cards[index];
  body='<div class="material-count" role="status">Cartão '+(index+1)+' de '+n+'</div><div class="material-progress"><span style="width:'+((index+1)/n*100)+'%"></span></div><div class="study-flashcard"><h3>Pergunta</h3><p>'+h(c.prompt)+'</p>'+(reveal?'<div class="flash-answer"><strong>Resposta</strong><p>'+h(c.answer)+'</p>'+(c.explanation&&c.explanation!==c.answer?'<p>'+h(c.explanation)+'</p>':'')+'</div>':'<p class="muted">Tente lembrar a resposta antes de revelar.</p>')+'</div>';
  controls='<div>'+materialButton('Anterior','material-prev',index===0)+materialButton(reveal?'Ocultar resposta':'Revelar resposta','material-flip',false,'primary')+materialButton('Próximo','material-next',index===n-1)+'</div>';
 }
 openDialog('<div class="material-view"><div class="material-heading"><h2 id="modal-title">'+names[kind]+'</h2><button type="button" class="iconbutton" data-act="close" aria-label="Fechar material">'+i('x')+'</button></div><p class="material-subtitle">'+h(l.title)+'</p>'+body+'<div class="material-controls">'+controls+'</div>'+materialSource(l)+'</div>');
 if(!initial)modal.querySelector?.('[data-act="'+(kind==='cards'?'material-flip':kind==='slides'?'material-next':'material-print')+'"]:not([disabled])')?.focus({preventScroll:true});
}
function materialMove(delta){
 if(!materialSession)return;
 const l=lmap.get(materialSession.id),kind=materialSession.kind;
 if(kind!=='slides'&&kind!=='cards')return;
 const n=(kind==='slides'?materialSlides(l):materialCards(l)).length;
 const next=materialSession.index+delta;if(next<0||next>=n)return;
 materialSession.index=next;materialSession.reveal=false;paintMaterial();
}
function clearMaterialPrint(){
 document.body.classList.remove('atelie-printing');
 $('#atelie-print')?.remove?.();
}
window.addEventListener('afterprint',clearMaterialPrint);
function printMaterial(){
 if(!materialSession)return;
 const {id,kind}=materialSession,l=lmap.get(id);if(!l||kind==='cards')return;
 if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});notify('Saia da tela cheia e escolha imprimir novamente.');return;}
 clearMaterialPrint();
 const node=document.createElement('div');node.id='atelie-print';
 const heading=kind==='mapa'?'Mapa mental':kind==='resumo'?'Resumo da aula':'Slides de apoio';
 const body=kind==='mapa'?mapMarkup(l):kind==='resumo'?summaryMarkup(l):materialSlides(l).map((p,j,a)=>slideMarkup(l,p,j,a.length)).join('');
 node.innerHTML='<h1>'+h(heading)+' · '+h(l.title)+'</h1><p>Ateliê da Raposa · '+h(subjName(l.subject))+'</p>'+body+materialSource(l,true);
 document.body.appendChild(node);document.body.classList.add('atelie-printing');
 try{window.print()}catch{clearMaterialPrint();notify('Não foi possível abrir a impressão.');}
}
function materialFullscreen(){
 if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});return;}
 if(typeof modal.requestFullscreen!=='function'){notify('Tela cheia indisponível neste navegador.');return;}
 modal.requestFullscreen().catch(()=>notify('Não foi possível ativar a tela cheia.'));
}
modal.addEventListener('close',()=>{
 materialSession=null;
 if(document.fullscreenElement===modal)document.exitFullscreen?.().catch(()=>{});
});
function saveLessonNote(el){
 const id=el.dataset.lesson;if(!lmap.has(id))return;
 state.lessonNotes=state.lessonNotes||{};
 const value=String(el.value).slice(0,12000);
 if(value.trim())state.lessonNotes[id]={text:value,updated:Date.now()};else delete state.lessonNotes[id];
 let saved=true;try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{saved=false;storageError=true;}
 const status=$('#note-status');if(status)status.textContent=saved?'Anotação salva neste navegador.':'Não foi possível salvar. Copie sua anotação antes de sair.';
}
function notesPage(){
 const entries=Object.entries(state.lessonNotes||{}).filter(([id,n])=>lmap.has(id)&&n?.text?.trim()).sort((a,b)=>b[1].updated-a[1].updated);
 return title('Meu caderno de anotações','Suas anotações pessoais, organizadas por aula. Salvas somente neste navegador.',entries.length?btn('Exportar anotações','notes-export','button secondary','book-text'):'')+'<section class="card list-card">'+(entries.length?entries.map(([id,n])=>'<article class="note-entry"><small>'+h(subjName(lmap.get(id).subject))+'</small><h3>'+h(lmap.get(id).title)+'</h3><p>'+h(n.text)+'</p>'+link('Abrir aula e editar','aula','text-link','notebook-pen',id)+'</article>').join(''):empty('notebook-pen','Seu caderno está vazio','Abra uma aula e escreva suas primeiras anotações.',link('Ver aulas','disciplinas','button primary','book-open')))+'</section>';
}
function exportNotes(){
 const entries=Object.entries(state.lessonNotes||{}).filter(([id,n])=>lmap.has(id)&&n?.text?.trim());
 if(!entries.length)return;
 const text='Ateliê da Raposa — Meu caderno de anotações\n\n'+entries.map(([id,n])=>subjName(lmap.get(id).subject)+' · '+lmap.get(id).title+'\n'+n.text).join('\n\n————————————\n\n');
 const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');
 a.href=url;a.download='atelie-da-raposa-anotacoes.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

function lessonPage(id){const l=lmap.get(id);if(!l)return catalog();const s=smap.get(l.subject),done=state.completed.includes(id),order=s.lessons.findIndex(a=>a.id===id),next=s.lessons[order+1];
 return back(s.name,'materia',s.id)+'<div class="article-layout"><article class="card reader"><div class="reader-meta">'+tag(l.level,'pale')+'<span>'+i('clock-3',15)+l.minutes+' min</span></div><h1>'+h(l.title)+'</h1><p class="lead">'+h(l.summary)+'</p>'+l.sections.map(part=>'<section><h2>'+h(part.title)+'</h2><p>'+h(part.text)+'</p></section>').join('')+'<div class="example"><h3>'+i('lightbulb',19)+'Exemplo aplicado</h3><p>'+h(l.example)+'</p></div><section><h2>Teste sua compreensão</h2><p>'+h(l.task)+'</p><details class="answer-detail"><summary>Ver resposta comentada</summary><p>'+h(l.answer)+'</p></details></section><div class="reader-actions">'+btn(done?'Aula concluída':'Marcar como concluída','complete:'+id,'button '+(done?'secondary':'primary'),done?'circle-check':'check')+(next?link('Próxima aula','aula','button secondary','arrow-right',next.id):link('Ver disciplina','materia','button secondary','library-big',s.id))+'</div></article><aside class="card info-card"><h2>Material de apoio</h2>'+(l.video?'<h4>Videoaula de reforço da unidade</h4>'+external(l.video,'resource'):'')+'<h4>Leitura de referência</h4>'+external(l.source,'resource')+lessonMaterials(l)+'<div class="divider"></div>'+btn('Praticar esta aula','practice-lesson:'+id,'button primary full','list-checks')+btn('Tirar dúvida nesta aula','ask-lesson:'+id,'button secondary full','messages-square')+'</aside></div>'
}
function settingsModal(after=''){
 dialogAction=after;const s=state.settings;
 openDialog('<div class="modal-head">'+iconbox('sliders-horizontal','sage',23)+'<button class="iconbutton" data-act="close" aria-label="Fechar">'+i('x')+'</button></div><h2 id="modal-title">Monte seu plano de estudos</h2><p>Escolha quando estudar e quantas questões quer responder por dia.</p><form id="settings-form"><div class="field-pair"><label>Horário de início<input type="time" name="time" required value="'+s.time+'"></label><label>Tempo disponível (min)<input type="number" min="15" max="480" step="1" required name="duration" value="'+s.duration+'"></label></div><label>Meta diária de questões<input type="number" min="1" max="'+questions.length+'" name="goal" required value="'+s.goal+'"></label><fieldset><legend>Dias de estudo</legend><div class="day-choices">'+dayOrder.map(d=>'<label><input type="checkbox" name="days" value="'+d+'" '+(s.days.includes(d)?'checked':'')+'><span>'+weekdays[d]+'</span></label>').join('')+'</div></fieldset><div id="plan-preview" class="plan-preview"></div><div class="form-error" id="settings-error" role="alert"></div><div class="modal-actions">'+btn('Cancelar','close','button secondary')+'<button class="button primary" type="submit">Salvar plano '+i('check',17)+'</button></div></form>');
 updatePlanPreview()
}
function updatePlanPreview(){const f=$('#settings-form');if(!f)return;const s={time:f.elements.time.value||'19:00',duration:num(f.elements.duration.value,15,480),goal:num(f.elements.goal.value,1,questions.length)};const v=budget(s);$('#plan-preview').textContent='Das '+s.time+' às '+stamp(minutesOf(s.time)+s.duration)+' · '+v.study+' min de aula, '+v.practice+' min de questões e '+v.review+' min de revisão.'}
function openDialog(markup){modal.innerHTML=markup;if(!modal.open)modal.showModal();document.body.classList.add('has-modal')}
function closeDialog(){modal.close();dialogAction=null}
modal.addEventListener('close',()=>document.body.classList.remove('has-modal'));

const careOpenings = [
'Mais um passo, futura terapeuta!','Seu esforço de hoje merece carinho.','Você avançou, mesmo que o dia tenha sido corrido.','Uma aula de cada vez também constrói um sonho.','Que bom que você reservou este momento para aprender.','Você pode celebrar esta pequena vitória.','Nem todo dia precisa render a mesma coisa.','Seu ritmo de aprendizagem pode mudar de um dia para outro.','O cotidiano às vezes pesa; estudar em meio a ele exige energia.','Hoje você cultivou um pouquinho do seu futuro.','Como no crochê, cada ponto tem seu valor.','Sua raposinha está aqui para celebrar este passo.','Aprender a cuidar também inclui cuidar de si.','Você não precisa terminar tudo nesta sessão.','O que você aprendeu hoje já faz parte da sua caminhada.','O seu sonho merece tempo, mas você também merece descanso.','Uma etapa concluída é uma conquista, mesmo nos dias difíceis.','É bonito construir conhecimento aos poucos.','Pense na curiosidade que trouxe você até aqui.','Você merece reconhecer o tempo que dedicou a esta aula.','Seu interesse pela infância pode crescer com cada descoberta.','A paciência que você oferece aos outros também pode ser sua.','Não há necessidade de competir com o ritmo de ninguém.','Mesmo uma sessão pequena pode ter significado.','A rotina pode ser imprevisível, e seu plano pode se adaptar.','Você encontrou espaço para aprender hoje.','Um novelo não vira uma peça inteira de uma só vez.','Que este ateliê seja um lugar tranquilo para suas descobertas.','Aprender é uma caminhada, não uma corrida.','O progresso de hoje não precisa ser perfeito para ter valor.'
];
const careClosings = [
'Se quiser, faça uma pausa antes de abrir a próxima aula.',
'Beba água ou simplesmente descanse um instante; escolha o que for confortável.',
'Você pode encerrar por hoje e retomar quando tiver disposição.',
'Reserve alguns minutos para fazer algo de que gosta.',
'Não é preciso compensar o descanso com mais tarefas depois.',
'Que tal se afastar um pouco da tela e voltar apenas se quiser?',
'Se a rotina estiver puxada, uma meta menor pode ser suficiente.',
'Guarde esta conquista e permita que o conteúdo assente com calma.',
'Escolha o próximo passo de acordo com a energia que tem agora.',
'Seu progresso fica salvo. Não há pressa para continuar.'
];
let careTimer=0,careEnd=0,careRemaining=0,carePaused=false,careLesson='';
function careMessage(){
 const count=careOpenings.length*careClosings.length;
 const index=(Number(state.careCount)||0)%count;
 state.careCount=(Number(state.careCount)||0)+1;
 return careOpenings[index%careOpenings.length]+' '+careClosings[(Math.floor(index/careOpenings.length)+index)%careClosings.length];
}
function stopCareTimer(){clearInterval(careTimer);careTimer=0;careEnd=0;careRemaining=0;carePaused=false;}
modal.addEventListener('close',stopCareTimer);
function careCompletion(id){
 careLesson=id;
 const message=careMessage();
 state.careJournal=[...(state.careJournal||[]),{id,day:today()}];
 persist();
 openDialog('<div style="text-align:center"><img src="raposa.svg" alt="" width="84" height="84"><h2 id="modal-title">Parabéns, futura terapeuta! 🩷</h2><p><strong>Aula concluída: '+h(lmap.get(id).title)+'</strong></p><p>'+h(message)+'</p><div class="plan-preview"><strong>Que tal uma pausa?</strong><p>Escolha quanto tempo quer descansar, ou siga no seu ritmo.</p><div class="reader-actions" style="flex-wrap:wrap;justify-content:center">'+[5,10,15].map(n=>btn(n+' min','care-break:'+n,'button secondary')).join('')+'</div></div><div class="reader-actions" style="flex-wrap:wrap;justify-content:center">'+btn('Continuar','care-next','button primary')+btn('Encerrar por hoje','care-end','button secondary')+'</div></div>');
}
function careClock(){
 const ms=carePaused?careRemaining:Math.max(0,careEnd-Date.now());
 const el=$('#care-clock');if(!el)return;
 const sec=Math.ceil(ms/1000);el.textContent=pad(Math.floor(sec/60))+':'+pad(sec%60);
 if(!ms){stopCareTimer();$('#care-status').textContent='Pausa concluída. Volte quando quiser.';const b=$('[data-act="care-toggle"]');if(b)b.disabled=true;}
}
function startCareBreak(mins){
 stopCareTimer();careRemaining=mins*60000;careEnd=Date.now()+careRemaining;
 openDialog('<div style="text-align:center"><img src="raposa.svg" alt="" width="70" height="70"><h2 id="modal-title">Seu momento de descanso</h2><p id="care-status" role="status">Descanse sem pressa. Você pode sair a qualquer momento.</p><p id="care-clock" style="font-size:42px;font-variant-numeric:tabular-nums" role="timer">00:00</p><div class="reader-actions" style="flex-wrap:wrap;justify-content:center">'+btn('Pausar timer','care-toggle','button secondary')+btn('Voltar aos estudos','care-next','button primary')+btn('Encerrar por hoje','care-end','button secondary')+'</div></div>');
 careClock();careTimer=setInterval(careClock,250);
}
function careNext(){if(current().page==='acolhimento'){closeDialog();return;}const l=lmap.get(careLesson);const area=l?smap.get(l.subject):null;const next=area?.lessons.find(x=>!state.completed.includes(x.id));closeDialog();if(next)go('aula',next.id);else go('painel');}
function careSettings(key=today()){const s=state.settings;return state.gentleDay===key?{...s,duration:Math.min(s.duration,25),goal:Math.min(s.goal,3)}:s;}
function careCorner(){return title('Cantinho do acolhimento','Seu estudo pode acompanhar seu ritmo, inclusive nos dias mais difíceis.')+'<section class="card info-card"><img src="raposa.svg" alt="" width="80" height="80"><h2>Como está sua energia hoje?</h2><p>Se quiser, escolha um plano mais leve só para hoje: até 25 minutos e até 3 questões. Amanhã seu plano habitual volta. Nenhuma aula concluída será perdida.</p><div class="reader-actions" style="flex-wrap:wrap">'+btn('Hoje quero ir com calma','care-light','button primary')+btn('Manter meu ritmo habitual','care-normal','button secondary')+'</div><p role="status">'+(state.gentleDay===today()?'Modo leve ativo hoje.':'Plano habitual ativo.')+'</p><h2>Um momento para você</h2><p>Não precisa justificar o descanso. Escolha uma pausa se isso fizer sentido para você.</p><div class="reader-actions" style="flex-wrap:wrap">'+[5,10,15].map(n=>btn(n+' min','care-break:'+n,'button secondary')).join('')+'</div></section><section class="card list-card section-space"><h2>Diário de conquistas</h2>'+((state.careJournal||[]).length?(state.careJournal||[]).slice(-20).reverse().map(entry=>'<div class="data-row"><span>'+h(pretty(entry.day,{day:'numeric',month:'short'}))+'</span><strong>'+h(lmap.get(entry.id)?.title||'Aula concluída')+'</strong></div>').join(''):'<p>Suas próximas aulas concluídas aparecerão aqui.</p>')+'</section>';}

function switcher(){
 const alternate=window.PORTABLE_EDITION?C.otherURL:location.protocol==='file:'?'../../vertice-'+C.otherKey+'/dist/index.html':(['localhost','127.0.0.1'].includes(location.hostname)&&location.pathname.includes('/vertice-')?'/vertice-'+C.otherKey+'/dist/':C.otherURL);
 openDialog('<div class="modal-head">'+iconbox('layers-3','sage')+'<button data-act="close" class="iconbutton" aria-label="Fechar">'+i('x')+'</button></div><h2 id="modal-title">Ambientes de estudo</h2><p>Cada ambiente tem seu próprio plano e histórico.</p><div class="choice-row">'+i('circle-check')+'<strong>'+h(C.nav)+'</strong>'+tag('Atual','pale')+'</div><a class="choice-row" href="'+h(alternate)+'">'+i(C.key==='pmmg'?'heart-handshake':'shield-check')+'<strong>'+h(C.other)+'</strong>'+i('arrow-up-right')+'</a>')
}


function record(qid,choice){
 const q=qmap.get(qid);if(!q||choice==null)return;const a={qid,choice,right:q.correct===choice,day:today(),at:Date.now()};state.answers[qid]=a;state.attempts.push(a)
}
function makeSession(mode,qs,label,minutes=0){
 if(!qs.length){notify('Nenhuma questão disponível para esta seleção.');return}
 state.sessions[mode]={ids:qs.map(q=>q.id),cursor:0,answers:{},checked:{},flags:[],label,start:Date.now(),end:minutes?Date.now()+minutes*60000:0};
 persist();go(mode==='exam'?'prova':'treino')
}
function practiceList(subject='',amount=state.settings.goal,errors=false,lesson=''){
 let pool=errors?activeWrong().map(id=>qmap.get(id)):questions.filter(q=>(!subject||q.subject===subject)&&(!lesson||q.lesson===lesson));
 const last=id=>state.answers[id]?.at||0;
 pool=shuffle(pool).sort((a,b)=>last(a.id)-last(b.id));return pool.slice(0,amount)
}
function startPractice(subject='',amount=state.settings.goal,errors=false,daily=false,lesson=''){
 if(state.sessions.practice){go('treino');return}
 const goal=careSettings().goal;
 let size=daily?Math.max(1,goal-dailyCount()):amount;
 if(daily&&dailyCount()>=goal)size=goal;
 makeSession('practice',practiceList(subject,size,errors,lesson),errors?'Revisão de erros':lesson?lmap.get(lesson).title:subject?subjName(subject):daily?'Treino da meta diária':'Treino de questões')
}
function activeNotice(mode){
 const s=state.sessions[mode];if(!s)return '';
 return '<section class="resume"><div>'+i(mode==='exam'?'timer':'book-open',21)+'<div><strong>'+h(s.label)+' em andamento</strong><small>'+Object.keys(mode==='exam'?s.answers:s.checked).length+' de '+s.ids.length+' questões respondidas</small></div></div>'+link('Retomar',mode==='exam'?'prova':'treino','button primary','play')+'</section>'
}
function lessonOptions(){if(!chosenTopic)return '';return smap.get(chosenTopic).lessons.map(l=>'<option value="'+h(l.id)+'" '+(selectedLesson===l.id?'selected':'')+'>'+h(l.title)+'</option>').join('')}
function availableCount(){return questions.filter(q=>(!chosenTopic||q.subject===chosenTopic)&&(!selectedLesson||q.lesson===selectedLesson)).length}
function practicePage(){if(chosenTopic&&!smap.has(chosenTopic))chosenTopic='';const max=availableCount();
 return title('Banco de questões','Escolha a disciplina e pratique com correção comentada.')+activeNotice('practice')+'<div class="detail-grid"><section class="card form-card"><div class="card-head"><div class="section-label">'+iconbox('list-checks','sage')+'<h2>Montar um treino</h2></div>'+tag(questions.length.toLocaleString('pt-BR')+' questões')+'</div><form id="practice-form"><label>Disciplina<select id="practice-subject" name="subject"><option value="">Todas as disciplinas</option>'+subjects.map(s=>'<option value="'+h(s.id)+'" '+(s.id===chosenTopic?'selected':'')+'>'+h(s.name)+'</option>').join('')+'</select></label><label id="lesson-choice" '+(chosenTopic?'':'hidden')+'>Aula<select name="lesson" id="practice-lesson"><option value="">Todas as aulas da disciplina</option>'+lessonOptions()+'</select></label><label>Quantidade de questões<input type="number" name="amount" id="practice-amount" min="1" max="'+max+'" value="'+Math.min(max,state.settings.goal)+'" required></label><p class="field-note" id="available-count">'+max.toLocaleString('pt-BR')+' questões disponíveis para este filtro.</p><button class="button primary" type="submit">'+i('play',16)+(state.sessions.practice?'Retomar treino em andamento':'Iniciar treino')+'</button></form></section>'+goalCard()+'</div>'
}
function examCount(){return Object.values(D.exam.distribution).reduce((a,v)=>a+v,0)}
function examsPage(){const N=examCount();return title('Simulados','Faça a prova com cronômetro e consulte o gabarito ao terminar.')+activeNotice('exam')+'<div class="detail-grid"><section class="card exam-card"><div class="card-head">'+iconbox('clipboard-list','violet',25)+tag('Prova completa','pale')+'</div><h2>'+h(C.examName)+'</h2><p>'+h(D.exam.note)+'</p><div class="facts"><span>'+i('list-ordered')+N+' questões</span><span>'+i('clock-3')+duration(D.exam.minutes)+'</span></div><div class="divider"></div><h3>Distribuição por disciplina</h3>'+Object.entries(D.exam.distribution).map(([id,n])=>'<div class="data-row"><span>'+h(subjName(id))+'</span><strong>'+n+'</strong></div>').join('')+'<div class="reader-actions">'+btn(state.sessions.exam?'Retomar simulado':'Iniciar simulado','start-exam','button primary','play')+'</div></section><aside class="card info-card"><h2>Como funciona</h2><ol class="instructions"><li>Reserve '+duration(D.exam.minutes)+' para a prova.</li><li>Escolha uma alternativa por questão. Você pode marcar itens para revisar.</li><li>Envie a prova para ver a nota, as explicações e os temas para retomar.</li></ol><p class="muted">Ao sair, o cronômetro continua. As respostas ficam salvas neste navegador.</p>'+external(D.exam.source,'resource')+(C.key==='pmmg'?external(D.sources.find(src=>norm(src.title).includes('caderno')),'resource'):'')+'</aside></div><section class="section-space"><div class="outside-head"><h2>Simulados por trilha</h2></div><div class="subject-grid">'+subjects.filter(s=>s.id.startsWith('tea-')).map(s=>'<section class="card info-card"><h2>'+h(s.short)+'</h2><p>20 questões · 40 minutos · gabarito comentado</p>'+btn('Iniciar simulado','start-exam:'+s.id,'button primary full','play')+'</section>').join('')+'</div></section>'+historySection('exam')}
function examPool(id,count){
 const appearances=new Map();for(const result of state.history){if(result.mode==='exam')for(const qid of result.ids)appearances.set(qid,(appearances.get(qid)||0)+1)}
 return shuffle(questions.filter(q=>q.subject===id)).sort((a,b)=>(appearances.get(a.id)||0)-(appearances.get(b.id)||0)).slice(0,count);
}
function startExam(subject=''){if(state.sessions.exam){go('prova');return}if(subject&&smap.has(subject)){const qs=examPool(subject,20);makeSession('exam',qs,'Simulado · '+subjName(subject),qs.length*2);return;}const q=Object.entries(D.exam.distribution).flatMap(([id,n])=>examPool(id,n));makeSession('exam',q,C.examName,D.exam.minutes)}
function timeLeft(ms){const s=Math.max(0,Math.ceil(ms/1000));return pad(Math.floor(s/3600))+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60)}
function explanation(q,ans){return '<div class="feedback '+(ans===q.correct?'positive':'negative')+'"><strong>'+i(ans===q.correct?'circle-check':'lightbulb',18)+(ans===q.correct?'Você acertou':ans==null?'Questão em branco':'Resposta correta: '+String.fromCharCode(65+q.correct))+'</strong><p>'+h(q.explanation)+'</p><a class="text-link" href="'+pageHref('aula',q.lesson)+'">Rever a aula '+i('arrow-up-right',14)+'</a> <a class="text-link feedback-help" href="'+pageHref('duvidas',q.id)+'">Tirar dúvida '+i('messages-square',14)+'</a></div>'}
function quizPage(mode){const ses=state.sessions[mode];if(!ses)return mode==='exam'?examsPage():practicePage();const exam=mode==='exam',q=qmap.get(ses.ids[ses.cursor]),n=ses.ids.length,ans=ses.answers[q.id],checked=!!ses.checked[q.id];const flagged=ses.flags.includes(q.id);
 const visit=(ix)=>'<button type="button" data-act="jump" data-id="'+ix+'" aria-label="Questão '+(ix+1)+(ses.flags.includes(ses.ids[ix])?', marcada':'')+'" aria-pressed="'+(ix===ses.cursor)+'" class="q-index '+(ix===ses.cursor?'current ':'')+((exam?ses.answers[ses.ids[ix]]!=null:ses.checked[ses.ids[ix]])?'answered ':'')+(ses.flags.includes(ses.ids[ix])?'flagged':'')+'">'+(ix+1)+'</button>';
 return back(exam?'Simulados':'Banco de questões',exam?'simulados':'questoes')+title(ses.label,exam?'Suas respostas podem ser alteradas até o envio da prova.':'Confirme uma alternativa para consultar a explicação.')+'<div class="detail-grid quiz-grid"><article class="card quiz-card"><div class="card-head">'+tag('Questão '+(ses.cursor+1)+' de '+n,'pale')+(exam?'<button type="button" class="flag-btn '+(flagged?'on':'')+'" data-act="flag">'+i('flag',16)+(flagged?'Marcada':'Marcar')+'</button>':tag(subjName(q.subject)))+'</div>'+(exam?'<div class="q-subject">'+h(subjName(q.subject))+'</div>':'')+'<h2 class="prompt">'+h(q.prompt)+'</h2><div class="options">'+q.options.map((o,j)=>'<button data-act="option" data-id="'+j+'" aria-pressed="'+(ans===j)+'" '+(checked?'disabled':'')+' class="option '+(ans===j?'chosen ':'')+(checked&&q.correct===j?'correct ':'')+(checked&&ans===j&&q.correct!==j?'wrong':'')+'"><b>'+String.fromCharCode(65+j)+'</b><span>'+h(o)+'</span></button>').join('')+'</div>'+(!exam&&checked?explanation(q,ans):'')+'<div class="quiz-actions"><div>'+((ses.cursor>0)?btn('Anterior','previous','button secondary','chevron-left'):'')+'</div><div>'+(!exam&&!checked?'<button type="button" class="button primary" data-act="confirm-answer" '+(ans==null?'disabled':'')+'>Confirmar resposta '+i('check',16)+'</button>':ses.cursor<n-1?btn('Próxima','next','button primary','','arrow-right'):btn('Finalizar','finish','button primary','check-check'))+'</div></div></article><aside class="card info-card"><div class="card-head"><h2>'+ (exam?'Folha de respostas':'Seu treino')+'</h2>'+i(exam?'clipboard-list':'list-checks')+'</div>'+(exam?'<div class="clock">'+i('timer')+'<strong id="exam-timer">'+timeLeft(ses.end-Date.now())+'</strong></div>':'')+'<p class="muted">'+Object.keys(exam?ses.answers:ses.checked).length+' de '+n+' respondidas</p><div class="indexes">'+ses.ids.map((_,ix)=>visit(ix)).join('')+'</div><div class="divider"></div>'+btn(exam?'Entregar simulado':'Encerrar treino','finish','button secondary full','check-check')+(exam?'<p class="field-note">Um ponto no número indica uma questão marcada para revisão.</p>':'')+'</aside></div>'
}
function finishPrompt(mode){
 const s=state.sessions[mode];if(!s)return;const quantity=s.ids.length-Object.keys(mode==='exam'?s.answers:s.checked).length;
 openDialog('<h2 id="modal-title">'+(mode==='exam'?'Entregar o simulado?':'Encerrar o treino?')+'</h2><p>'+(quantity?quantity+' '+(quantity===1?'questão ficou':'questões ficaram')+(mode==='exam'?' em branco. A nota considera toda a prova.':' sem confirmação. O resultado registra apenas as respostas confirmadas.'):'Todas as questões foram respondidas. Seu resultado ficará disponível no histórico.')+'</p><div class="modal-actions">'+btn('Continuar respondendo','close','button secondary')+btn(mode==='exam'?'Entregar prova':'Ver resultado','finish-now:'+mode,'button primary')+'</div>')
}
function finalize(mode,expired=false){
 const s=state.sessions[mode];if(!s)return;const exam=mode==='exam';const answers=Object.fromEntries(s.ids.filter(id=>exam?s.answers[id]!=null:s.checked[id]).map(id=>[id,s.answers[id]]));
 if(exam)Object.entries(answers).forEach(([id,choice])=>record(id,choice));
 const id='r'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
 state.history.unshift({id,mode,label:s.label,day:today(),date:Date.now(),ids:s.ids,answers,expired,elapsed:Math.max(0,Math.round(((expired?s.end:Date.now())-s.start)/1000))});
 delete state.sessions[mode];persist();if(modal.open)closeDialog();go('resultado',id);if(expired)notify('O tempo terminou. Seu simulado foi corrigido.')
}
function resultStats(r){const answered=Object.keys(r.answers).length,right=Object.entries(r.answers).filter(([id,a])=>qmap.get(id)?.correct===a).length;return {answered,right,wrong:answered-right,blank:r.ids.length-answered,score:percent(right,r.mode==='exam'?r.ids.length:answered)}}
function resultPage(id){const r=state.history.find(x=>x.id===id);if(!r)return performancePage();const v=resultStats(r);return back('Desempenho','desempenho')+title('Resultado '+(r.mode==='exam'?'do simulado':'do treino'),r.label+' · '+pretty(r.day,{day:'numeric',month:'long'}))+'<div class="card result-summary"><div class="score">'+i('trophy',26)+'<b>'+v.score+'%</b><span>de aproveitamento</span></div><div class="results-counts">'+[['Acertos',v.right],['Erros',v.wrong],[r.mode==='exam'?'Em branco':'Sem resposta',v.blank]].map(([t,n])=>'<div><strong>'+n+'</strong><span>'+t+'</span></div>').join('')+'</div></div>'+(r.expired?'<p class="muted">A prova foi entregue automaticamente ao fim do tempo.</p>':'')+'<section class="card list-card section-space"><div class="card-head"><h2>Gabarito comentado</h2>'+tag(r.ids.length+' questões')+'</div>'+r.ids.map((qid,j)=>{const q=qmap.get(qid),a=r.answers[qid];return '<details class="review-item"><summary><span class="step">'+pad(j+1)+'</span><span>'+h(q.prompt)+'</span>'+tag(a==null?'Em branco':a===q.correct?'Acerto':'Erro',a==null?'':a===q.correct?'pale':'rose')+'</summary><div class="review-body"><p><strong>Sua resposta</strong> · '+h(a==null?'Em branco':q.options[a])+'</p><p><strong>Gabarito</strong> · '+h(q.options[q.correct])+'</p>'+explanation(q,a)+'</div></details>'}).join('')+'</section>'}
function historySection(filter=''){const arr=state.history.filter(r=>!filter||r.mode===filter);return '<section class="card list-card section-space"><div class="card-head"><h2>Histórico '+(filter?'de simulados':'de sessões')+'</h2></div>'+(arr.length?arr.map(r=>'<a href="'+pageHref('resultado',r.id)+'" class="lesson-row">'+iconbox(r.mode==='exam'?'clipboard-list':'list-checks',r.mode==='exam'?'violet':'sage',18)+'<span><strong>'+h(r.label)+'</strong><small>'+h(pretty(r.day,{day:'numeric',month:'long',year:'numeric'}))+' · '+r.ids.length+' questões</small></span>'+tag(resultStats(r).score+'%','pale')+'</a>').join(''):empty('history','Seu histórico começa aqui','As sessões finalizadas aparecerão neste espaço.'))+'</section>'}
function errorsPage(){const arr=activeWrong();return title('Caderno de erros','Revise as questões que errou e refaça um treino focado.',arr.length?btn('Treinar meus erros','errors-practice','button primary','rotate-ccw'):'')+activeNotice('practice')+'<section class="card list-card"><div class="card-head"><h2>Questões para revisar</h2>'+tag(arr.length+' pendentes')+'</div>'+(arr.length?arr.map((id,j)=>{const q=qmap.get(id),a=state.answers[id];return '<details class="review-item"><summary><span class="step">'+pad(j+1)+'</span><span>'+h(q.prompt)+'</span>'+i('chevron-down',17)+'</summary><div class="review-body"><p><strong>Sua resposta</strong> · '+h(q.options[a.choice])+'</p><p><strong>Gabarito</strong> · '+h(q.options[q.correct])+'</p>'+explanation(q,a.choice)+'</div></details>'}).join(''):empty('bookmark-check','Nenhuma questão pendente','As respostas incorretas entram aqui. Cada acerto na revisão retira a questão do caderno.',link('Abrir banco de questões','questoes','button secondary','list-checks')))+'</section>'}
function performancePage(){
 const count=state.attempts.length,right=state.attempts.filter(a=>a.right).length;
 return title('Desempenho','Acompanhe seu progresso nas aulas e nas questões.')+'<div class="metric-grid">'+[[state.completed.length+' / '+lessons.length,'Aulas concluídas','book-open','sage'],[count,'Questões respondidas','list-checks','blue'],[percent(right,count)+'%','Acertos nas respostas','target','amber']].map(([v,n,icon,color])=>'<div class="card metric">'+iconbox(icon,color)+'<strong>'+v+'</strong><span>'+n+'</span></div>').join('')+'</div><section class="card list-card section-space"><div class="card-head"><h2>Acertos por disciplina</h2></div>'+subjects.map(s=>{const a=state.attempts.filter(at=>qmap.get(at.qid)?.subject===s.id),n=a.filter(at=>at.right).length;return '<div class="perf-row"><div><strong>'+h(s.name)+'</strong><small>'+n+' acertos em '+a.length+' respostas</small></div><div class="bar"><span style="width:'+percent(n,a.length)+'%"></span></div><b>'+(a.length?percent(n,a.length)+'%':'—')+'</b></div>'}).join('')+'</section>'+historySection()
}
const stop=new Set(norm('o a os as no na nos nas de da do dos das em um uma umas uns para por e ou que quem qual quais como quando porque porquê explicar explique explica entendi entendo entender quero saber duvida sobre exemplo seria isso essa esse esta este isto tinha tem pela pelo com me minha meu pode poderia diferença entre funciona aula questão que significa definição conceito existe que sao são').split(/\s+/));
function terms(s){return ids(norm(s).replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(x=>x.length>1&&!stop.has(x)).flatMap(w=>w==='to'?['ocupacional']:w==='pmmg'?['concurso','prova']:w==='dh'?['direitos','humanos']:w==='avds'?['atividades','vida','diaria']:w==='crase'?['crase']:w==='cif'?['cif','funcionalidade']:[w]).map(w=>w.replace(/coes$/,'cao').replace(/ais$/,'al').replace(/s$/,'')))}
function relevance(a,words){const ts=new Set(terms(a));return words.reduce((sum,k)=>sum+(ts.has(k)?1:0),0)}
function searchHelp(query){
 if(!query)return '';const words=terms(query);
 const items=[];
 for(const l of lessons){
  for(const part of [{title:l.title,text:l.summary},...l.sections,{title:l.task,text:l.answer},{title:'Exemplo · '+l.title,text:l.example}]){
   const t=relevance(part.title,words),body=relevance(part.text,words),context=relevance(l.title,words),subject=relevance(subjName(l.subject),words);
   const score=t*4+body*2+context+subject*.3;if(score>=1.5)items.push({score,title:part.title,text:part.text,lesson:l.id,source:l.source,subject:l.subject});
  }
 }
 for(const q of questions){const hits=relevance(q.prompt,words),score=hits*2+relevance(q.explanation,words)*1.6;if(score>=2)items.push({score,title:q.prompt,text:q.explanation,lesson:q.lesson,subject:q.subject,source:lmap.get(q.lesson)?.source})}
 items.sort((a,b)=>b.score-a.score);const unique=[];for(const item of items){if(!unique.some(x=>x.text===item.text)&&unique.length<3)unique.push(item)}
 return '<section class="card list-card section-space" id="help-results"><div class="card-head"><h2>Consulta ao material</h2></div>'+(unique.length?'<p class="help-intro">Trechos relacionados a “'+h(query)+'”</p>'+unique.map(a=>'<article class="help-result">'+tag(subjName(a.subject),'pale')+'<h3>'+h(a.title)+'</h3><p>'+h(a.text)+'</p><div>'+link('Estudar o tema','aula','text-link','book-open',a.lesson)+btn('Mapa mental','material:mapa:'+a.lesson,'button secondary','layers-3')+external(a.source,'text-link')+'</div></article>').join(''):empty('search','Nenhum trecho encontrado','Experimente o nome da disciplina ou palavras específicas de uma aula.'))+'</section>'
}
function contextualHelp(id){const q=qmap.get(id);if(!q)return '';const l=lmap.get(q.lesson);return '<section class="card form-card context-question"><div class="card-head"><h2>Sua dúvida sobre a questão</h2>'+tag(subjName(q.subject),'pale')+'</div><h3>'+h(q.prompt)+'</h3><p><strong>Alternativa '+String.fromCharCode(65+q.correct)+'</strong> · '+h(q.options[q.correct])+'</p><p>'+h(q.explanation)+'</p><div class="reader-actions">'+link('Revisar a aula','aula','button secondary','book-open',l.id)+external(l.source,'text-link')+'</div></section>'}
function helpPage(id){return title('Tira-dúvidas','Consulte as explicações das aulas e das questões comentadas.')+contextualHelp(id)+'<section class="card form-card help-card"><div class="card-head"><div class="section-label">'+iconbox('messages-square','sage')+'<h2>Qual é sua dúvida?</h2></div></div><form id="help-form"><label class="sr-only" for="help-query">Pergunta ou tema</label><textarea name="query" id="help-query" required minlength="2" maxlength="500" rows="3" placeholder="Escreva sua pergunta ou um tema da disciplina…">'+h(helpQuery)+'</textarea><div class="help-submit"><small>Busca nas aulas e respostas comentadas deste ambiente.</small><button class="button primary" type="submit">Consultar '+i('search',16)+'</button></div></form><div class="suggestions">'+subjects.slice(0,3).map(s=>'<button class="tag" data-act="help-suggestion" data-id="'+h(s.lessons[0].title)+'">'+h(s.lessons[0].title)+'</button>').join('')+'</div></section>'+searchHelp(helpQuery)+'<section class="card list-card section-space"><div class="card-head"><h2>Fontes de estudo</h2></div><div class="sources">'+D.sources.map(src=>external(src,'resource')).join('')+'</div></section>'}
function render(){
 const {page,id}=current();clearInterval(timerHandle);let body;
 const exam=state.sessions.exam;if(exam&&exam.end<=Date.now()){finalize('exam',true);return}
 switch(page){case 'anotacoes':body=notesPage();break;case 'acolhimento':body=careCorner();break;case 'carta':body=window.ATELIE?window.ATELIE.letter(pageHref('aula',(lessons.find(l=>norm(l.title).includes('brincar'))||lessons[0]).id)):home();break;case 'cronograma':body=schedule();break;case 'disciplinas':body=catalog();break;case 'materia':body=subjectPage(id);break;case 'aula':body=lessonPage(id);break;case 'questoes':body=practicePage();break;case 'simulados':body=examsPage();break;case 'prova':body=quizPage('exam');break;case 'treino':body=quizPage('practice');break;case 'resultado':body=resultPage(id);break;case 'revisao':body=errorsPage();break;case 'desempenho':body=performancePage();break;case 'duvidas':body=helpPage(id);break;default:body=home()}
 const pageName=sections.flatMap(s=>s[1]).find(s=>s[0]===routeGroup(page))?.[1]||'Visão geral';document.title=pageName+' · '+C.nav+' | '+brandName;
 $('#app').innerHTML=sidebar(page)+(navOpen?'<button class="scrim" data-act="menu" aria-label="Fechar menu"></button>':'')+'<div class="workspace">'+header()+'<main id="main" tabindex="-1">'+(storageError?'<p class="form-error">Espaço indisponível para salvar o progresso neste navegador.</p>':'')+body+'</main><footer><span>'+h(brandName)+'</span><span>Progresso salvo neste navegador</span></footer></div>';
 const prev=$('[data-act="week-prev"]'),next=$('[data-act="week-next"]');if(prev)prev.setAttribute('aria-label','Semana anterior');if(next)next.setAttribute('aria-label','Próxima semana');
 const dateAtRender=today();timerHandle=setInterval(()=>{if(dateAtRender!==today()){selectedDate=today();weekOffset=0;render();return}const ex=state.sessions.exam;if(!ex)return;if(ex.end<=Date.now()){finalize('exam',true);return}const el=$('#exam-timer');if(el)el.textContent=timeLeft(ex.end-Date.now())},1000)
}
function beginLesson(){const key=today();pinPlan(key);const open=state.blocks[key]?.outline?.find(p=>!state.completed.includes(p.id));const l=open?lmap.get(open.id):studySequence()[0];persist();go('aula',l.id)}
function checkAnswer(s,q){if(!s||s.checked[q.id]||s.answers[q.id]==null)return;s.checked[q.id]=true;record(q.id,s.answers[q.id]);persist();render()}
document.addEventListener('click',ev=>{
 const planned=ev.target.closest('[data-planned]');if(planned){const key=planned.dataset.planned;pinPlan(key);persist()}
 const b=ev.target.closest('[data-act]');if(!b)return;
 const raw=b.dataset.act,sep=raw.indexOf(':'),act=sep<0?raw:raw.slice(0,sep),arg=sep<0?'':raw.slice(sep+1),id=b.dataset.id;
 const r=current(),mode=r.page==='prova'?'exam':'practice',s=state.sessions[mode],q=s?qmap.get(s.ids[s.cursor]):null;
 if(mode==='exam'&&s&&s.end<=Date.now()){finalize('exam',true);return}
 switch(act){
 case 'menu':navOpen=!navOpen;render();break;
 case 'close':closeDialog();break;
 case 'material':{const [kind,...parts]=arg.split(':');showMaterial(kind,parts.join(':'));break}
 case 'material-prev':materialMove(-1);break;
 case 'material-next':materialMove(1);break;
 case 'material-flip':if(materialSession?.kind==='cards'){materialSession.reveal=!materialSession.reveal;paintMaterial()}break;
 case 'material-fullscreen':materialFullscreen();break;
 case 'material-print':printMaterial();break;
 case 'notes-export':exportNotes();break;
 case 'switcher':if(window.PORTABLE_EDITION){go('painel')}else{switcher()}break;
 case 'settings':settingsModal();break;
 case 'start':if(!state.settings.configured)settingsModal('begin');else beginLesson();break;
 case 'daily':if(state.settings.configured)startPractice('',careSettings().goal,false,true);else settingsModal('daily');break;
 case 'day':selectedDate=id;render();break;
 case 'week-prev':case 'week-next':weekOffset+=act==='week-next'?1:-1;selectedDate=addDay(selectedDate,act==='week-next'?7:-7);render();break;
 case 'block':{pinPlan(selectedDate);const saved=state.blocks[selectedDate]||{};state.blocks[selectedDate]={...saved,[id]:!saved[id]};persist();render();break}
 case 'complete':{if(!lmap.has(arg))break;const wasDone=state.completed.includes(arg);if(wasDone){state.completed=state.completed.filter(v=>v!==arg);notify('Aula marcada para retomar.')}else{state.completed.push(arg);const key=today(),b=state.blocks[key];if(b?.outline){const index=b.outline.findIndex(p=>p.id===arg&&!p.revision);if(index>=0)b[index===0?'aula':'aula-'+index]=true;}notify('Aula concluída. Seu progresso foi atualizado.')}persist();render();if(!wasDone)careCompletion(arg);break}
 case 'care-break':startCareBreak(num(arg,5,15));break;
 case 'care-toggle':{const b=$('[data-act="care-toggle"]');if(!carePaused){careRemaining=Math.max(0,careEnd-Date.now());carePaused=true;b.textContent='Retomar timer';}else{careEnd=Date.now()+careRemaining;carePaused=false;b.textContent='Pausar timer';}careClock();break}
 case 'care-next':careNext();break;
 case 'care-end':closeDialog();go('painel');break;
 case 'care-light':case 'care-normal':{const key=today();state.gentleDay=act==='care-light'?key:'';const old=state.blocks[key];if(old){const {outline,lesson,...rest}=old;state.blocks[key]=Object.fromEntries(Object.entries(rest).filter(([k])=>!/^aula(?:-|$)/.test(k)));}persist();render();notify(act==='care-light'?'Plano leve ativado por hoje.':'Plano habitual restaurado.');break}
 case 'catalog-page':lessonOffset=Math.max(0,Number(id)||0);$('#lesson-results').innerHTML=lessonResults();$('.filters').scrollIntoView({block:'start'});break;
 case 'subject-page':subjectOffset=Math.max(0,Number(id)||0);render();$('#main').scrollIntoView({block:'start'});break;
 case 'practice-lesson':selectedLesson=arg;chosenTopic=lmap.get(arg)?.subject||'';go('questoes');break;
 case 'ask-lesson':helpQuery=lmap.get(arg)?.title||'';go('duvidas');break;
 case 'practice-subject':selectedLesson='';chosenTopic=arg;go('questoes');break;
 case 'errors-practice':startPractice('',Math.min(state.settings.goal,activeWrong().length),true);break;
 case 'start-exam':startExam(arg);break;
 case 'option':if(!q||s.checked[q.id])break;s.answers[q.id]=num(id,0,q.options.length-1);persist();render();document.querySelector('[data-act="option"][data-id="'+id+'"]')?.focus({preventScroll:true});break;
 case 'confirm-answer':if(q)checkAnswer(s,q);break;
 case 'next':case 'previous':case 'jump':if(!s)break;s.cursor=act==='jump'?num(id,0,s.ids.length-1):num(s.cursor+(act==='next'?1:-1),0,s.ids.length-1);persist();render();$('.quiz-card')?.scrollIntoView({block:'nearest'});break;
 case 'flag':if(s&&q){s.flags=s.flags.includes(q.id)?s.flags.filter(v=>v!==q.id):[...s.flags,q.id];persist();render()}break;
 case 'finish':finishPrompt(mode);break;
 case 'finish-now':finalize(arg);break;
 case 'help-suggestion':helpQuery=id;render();$('#help-results')?.scrollIntoView({block:'start'});break;
 }
});
document.addEventListener('submit',ev=>{
 ev.preventDefault();const f=ev.target;
 if(f.id==='settings-form'){
  const days=[...f.elements.days].filter(el=>el.checked).map(el=>Number(el.value));
  if(!days.length){$('#settings-error').textContent='Selecione ao menos um dia de estudo.';return}
  const after=dialogAction;state.settings={time:f.elements.time.value,duration:num(f.elements.duration.value,15,480),goal:num(f.elements.goal.value,1,questions.length),days,configured:true};persist();closeDialog();render();notify('Plano de estudos salvo.');if(after==='begin')beginLesson();else if(after==='daily')startPractice('',careSettings().goal,false,true)
 }else if(f.id==='practice-form'){startPractice(f.elements.subject.value,num(f.elements.amount.value,1,questions.length),false,false,f.elements.lesson.value)}
 else if(f.id==='help-form'){const query=f.elements.query.value.trim();if(query.length<2){f.elements.query.setCustomValidity('Digite pelo menos duas letras.');f.elements.query.reportValidity();return}helpQuery=query;render();$('#help-results')?.scrollIntoView({block:'start'})}
});
document.addEventListener('input',ev=>{const el=ev.target;if(el.id==='lesson-note')saveLessonNote(el);if(el.closest('#settings-form'))updatePlanPreview();if(el.id==='help-query')el.setCustomValidity('');if(el.id==='lesson-search'){lessonQuery=el.value;lessonOffset=0;$('#lesson-results').innerHTML=lessonResults()}});
document.addEventListener('change',ev=>{const el=ev.target;if(el.id==='catalog-subject'){lessonSubject=el.value;lessonOffset=0;$('#lesson-results').innerHTML=lessonResults()}else if(el.id==='lesson-level'){lessonFilter=el.value;lessonOffset=0;$('#lesson-results').innerHTML=lessonResults()}else if(el.id==='practice-subject'||el.id==='practice-lesson'){if(el.id==='practice-subject'){chosenTopic=el.value;selectedLesson='';$('#lesson-choice').hidden=!chosenTopic;$('#practice-lesson').innerHTML='<option value="">Todas as aulas da disciplina</option>'+lessonOptions()}else{selectedLesson=el.value}const max=availableCount();const a=$('#practice-amount');a.max=max;a.value=Math.min(Number(a.value)||state.settings.goal,max);$('#available-count').textContent=max.toLocaleString('pt-BR')+' questões disponíveis para este filtro.'}});
document.addEventListener('keydown',ev=>{if(modal.open&&materialSession&&['slides','cards'].includes(materialSession.kind)&&['ArrowLeft','ArrowRight'].includes(ev.key)&&!ev.altKey&&!ev.ctrlKey&&!ev.metaKey){ev.preventDefault();materialMove(ev.key==='ArrowLeft'?-1:1);return}if(ev.key==='Escape'&&navOpen&&!modal.open){navOpen=false;render()}});
document.querySelector('.skip').addEventListener('click',ev=>{ev.preventDefault();$('#main')?.focus()});
window.addEventListener('hashchange',()=>{navOpen=false;if(modal.open)closeDialog();if(current().page==='painel'){weekOffset=0;selectedDate=today()}render();window.scrollTo(0,0);$('#main')?.focus({preventScroll:true})});
window.addEventListener('storage',ev=>{if(ev.key===storageKey){state=readState();if(!modal.open)render()}});
render();
})();

