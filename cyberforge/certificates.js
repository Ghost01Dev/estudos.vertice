/* Certificados próprios de conclusão CyberForge — armazenamento e emissão locais. */
function certificateDefinitions(){
 const standard=courses.map(c=>({id:'course-'+c.id,name:c.title,kind:'Especialização',icon:c.icon,color:c.color,done:c.lessons.filter(l=>academyDone(l.id)).length,total:c.lessons.length,minutes:c.lessons.reduce((n,l)=>n+l.minutes,0),unit:'aulas',route:'course',param:c.id}));
 const all={id:'academy-complete',name:'Academia CyberForge — Formação Completa',kind:'Formação completa',icon:'◇',color:'gold',done:courses.reduce((n,c)=>n+c.lessons.filter(l=>academyDone(l.id)).length,0),total:totalAcademyLessons,minutes:courses.reduce((n,c)=>n+c.lessons.reduce((x,l)=>x+l.minutes,0),0),unit:'aulas',route:'academy',param:''};
 const practice=tracks.map(t=>{const ls=labs.filter(l=>l.track===t.id);return{id:'practice-'+t.id,name:t.title,kind:'Trilha prática',icon:t.icon,color:t.color,done:ls.filter(l=>solved(l.id)).length+Number(!!state.lessons[t.id]),total:ls.length+1,minutes:null,unit:'atividades',route:'lesson',param:t.id}});
 const ops={id:'operations-complete',name:'Operações de Segurança CyberForge',kind:'Formação prática',icon:'⬡',color:'gold',done:operationCount(),total:operations.length,minutes:operations.reduce((n,o)=>n+o.minutes,0),unit:'operações',route:'operations',param:''};
 const exam={id:'exam-integrated',name:'Prova integradora de segurança digital',kind:'Avaliação',icon:'☑',color:'gold',done:examSummary().passed?1:0,total:1,minutes:null,unit:'prova',route:'exams',param:''};
 return [exam,campusDefinition(),...careerRoles.map(r=>areaDefinition(r)),all,ops,...standard,...practice];
}
const issuedCertificate=id=>state.certificates?.[id]||null;
const certificateReady=c=>c.done===c.total&&(!c.areaId||c.passed===true);
function certificateDuration(minutes){const h=Math.floor(minutes/60),m=minutes%60;return [h?h+' h':'',m?m+' min':''].filter(Boolean).join(' ')||'0 min'}
function certificateDate(date){return new Date(date).toLocaleDateString('pt-BR',{day:'2-digit',month:'long',year:'numeric'})}
function newCertificateCode(){const bytes=new Uint8Array(9);crypto.getRandomValues(bytes);return 'CF-'+Array.from(bytes,b=>b.toString(16).toUpperCase().padStart(2,'0')).join('').match(/.{6}/g).join('-')}
function issueCertificate(c,name){
 c=certificateDefinitions().find(x=>x.id===c?.id);
 if(!c||!certificateReady(c))return null;
 if(issuedCertificate(c.id))return issuedCertificate(c.id);
 name=String(name).trim().replace(/\s+/g,' ');if(name.length<2||name.length>90)return null;
 const cert={id:c.id,name,course:c.name,kind:c.kind,unit:c.unit,total:c.total,minutes:c.minutes,date:Date.now(),code:newCertificateCode()};
 if(c.id===campusId)cert.grade=c.grade;
 if(c.areaId){cert.areaId=c.areaId;cert.right=c.right}
 state.certificates||(state.certificates={});state.certificates[c.id]=cert;
 if(!save()){delete state.certificates[c.id];return null}
 return cert;
}
function areaCertSummary(c){
 if(c.passed)return 'Prova de área · '+c.right+'/20 acertos · '+areaPercent(c.right)+'%';
 return c.done===c.total?'Aulas concluídas. Falta a aprovação na prova de área.':'Conclua as aulas e acerte 16 de 20 questões na prova de área.'
}
function certificateCard(c){const record=issuedCertificate(c.id),ready=certificateReady(c),pct=Math.floor(c.done/c.total*100);return '<article class="card cert-card"><div class="card-top"><div class="category-icon '+esc(c.color)+'">'+esc(c.icon)+'</div><span class="badge '+(record?'done':ready?'':'neutral')+'">'+(record?'✓ Emitido':ready?'Disponível':c.areaId&&c.done===c.total?'Prova liberada':'Bloqueado')+'</span></div><div class="cert-kind">'+esc(c.kind)+'</div><h3>'+esc(c.name)+'</h3><div class="meta"><span>'+c.done+'/'+c.total+' '+c.unit+'</span><strong>'+pct+'%</strong></div><div class="progress"><div style="width:'+pct+'%"></div></div>'+(c.areaId?'<p>'+areaCertSummary(c)+'</p>':c.minutes!==null?'<p>Carga de estudo estimada: '+certificateDuration(c.minutes)+'</p>':'<p>Conclusão por atividades e desafios.</p>')+btn(record?'Ver certificado':ready?'Emitir certificado':'Ver modelo','certificate',c.id,ready?'primary':'ghost')+(!ready?btn(c.areaId?(c.done===c.total?'Ir para a prova':'Ver formação'):c.id==='exam-integrated'?'Abrir provas':'Continuar treinamento',c.route,c.param,'ghost'):'')+'</article>'}
function certificatesPage(){const defs=certificateDefinitions(),earned=defs.filter(c=>issuedCertificate(c.id)),available=defs.filter(c=>certificateReady(c)&&!issuedCertificate(c.id));$('#view').innerHTML=title('Meus certificados','Comprove a conclusão das suas trilhas no CyberForge Lab.')+'<div class="cert-header"><div><div class="eyebrow">CERTIFICADOS DE CONCLUSÃO</div><h2>Reconheça sua jornada.</h2><p>Complete as atividades de uma trilha e emita um certificado personalizado. Seus certificados podem ser baixados em PDF A4.</p><div class="actions">'+btn('Provas de área','area','','primary')+btn('Explorar academia','academy','','ghost')+btn('Conferir código','verify','','ghost')+'</div></div><div class="cert-header-stats"><div><strong>'+earned.length+'</strong><span>Emitidos</span></div><div><strong>'+available.length+'</strong><span>Disponíveis</span></div><div><strong>'+defs.length+'</strong><span>Certificados possíveis</span></div></div></div>'+
 '<div class="filters"><input id="cert-search" class="field" type="search" placeholder="Pesquisar certificado..."><select id="cert-status" aria-label="Status do certificado"><option value="all">Todos os status</option><option value="earned">Emitidos</option><option value="ready">Disponíveis</option><option value="locked">Bloqueados</option></select><select id="cert-type" aria-label="Tipo de certificado"><option value="all">Todos os tipos</option><option>Curso livre</option><option>Formação por área</option><option>Avaliação</option><option>Formação completa</option><option>Especialização</option><option>Trilha prática</option><option>Formação prática</option></select></div><p id="cert-count"></p><div class="spacer"></div><div class="cards" id="cert-grid"></div><div class="notice">Os certificados registram conclusão de treinamento nesta plataforma. A prova e os registros são locais. Estes certificados educacionais não têm acreditação profissional nem validação pública.</div>';
 function render(){const q=$('#cert-search').value.trim().toLowerCase(),f=$('#cert-status').value,t=$('#cert-type').value;const list=defs.filter(c=>(!q||c.name.toLowerCase().includes(q))&&(t==='all'||c.kind===t)&&(f==='all'||(f==='earned'?!!issuedCertificate(c.id):f==='ready'?certificateReady(c)&&!issuedCertificate(c.id):!certificateReady(c)&&!issuedCertificate(c.id))));$('#cert-grid').innerHTML=list.length?list.map(certificateCard).join(''):empty('Nenhum certificado encontrado','Experimente outros filtros.');$('#cert-count').textContent=list.length+' certificado'+(list.length!==1?'s':'')+' encontrado'+(list.length!==1?'s':'')}
 ['cert-search','cert-status','cert-type'].forEach(id=>$('#'+id).oninput=render);render();
}
function canvasText(ctx,text,x,y,{size=20,color='#132b3d',weight=400,font='Arial',max=1000,align='left'}={}){
 let s=size;ctx.font=weight+' '+s+'px '+font;while(ctx.measureText(text).width>max&&s>12){s--;ctx.font=weight+' '+s+'px '+font}ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(text,x,y,max);return s
}
function wrapCanvasText(ctx,text,x,y,max,line,size,color,weight=400){
 ctx.fillStyle=color;ctx.font=weight+' '+size+'px Arial';ctx.textAlign='left';let rows=[],row='';for(const word of text.split(/\s+/)){let trial=row?row+' '+word:word;if(ctx.measureText(trial).width>max&&row){rows.push(row);row=word}else row=trial}if(row)rows.push(row);rows.forEach((r,i)=>ctx.fillText(r,x,y+i*line));return y+rows.length*line
}
function drawCertificate(canvas,record,sample=false){
 canvas.width=2480;canvas.height=1754;const ctx=canvas.getContext('2d');ctx.scale(2,2);const W=1240,H=877;
 const paper=ctx.createLinearGradient(370,0,W,H);paper.addColorStop(0,'#ffffff');paper.addColorStop(1,'#f1f6f6');ctx.fillStyle=paper;ctx.fillRect(0,0,W,H);
 const dark=ctx.createLinearGradient(0,0,350,H);dark.addColorStop(0,'#122b3c');dark.addColorStop(1,'#081623');ctx.fillStyle=dark;ctx.fillRect(0,0,326,H);
 ctx.strokeStyle='#66ddba';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(327,0);ctx.lineTo(327,H);ctx.stroke();
 ctx.strokeStyle='rgba(103,219,191,.16)';ctx.lineWidth=1;for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(26+i*31,385);ctx.lineTo(26+i*31,485+i*13);ctx.lineTo(12+i*31,510+i*13);ctx.lineTo(12+i*31,849);ctx.stroke()}
 ctx.strokeStyle='#b9ccc8';ctx.lineWidth=1.5;ctx.strokeRect(356,30,854,817);
 ctx.fillStyle='#d6eee7';ctx.fillRect(356,30,123,4);ctx.fillRect(1087,843,123,4);
 // Original CyberForge insignia.
 ctx.translate(163,208);ctx.strokeStyle='#65e3bd';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<6;i++){let a=(i*60-90)*Math.PI/180;let x=Math.cos(a)*69,y=Math.sin(a)*69;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.closePath();ctx.stroke();
 ctx.strokeStyle='#9ae4d1';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,45,0,Math.PI*2);ctx.stroke();ctx.lineWidth=8;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-20,0);ctx.lineTo(-4,17);ctx.lineTo(26,-20);ctx.stroke();ctx.translate(-163,-208);
 canvasText(ctx,'CYBERFORGE',163,326,{size:26,weight:700,color:'#eff9f8',align:'center',max:277});canvasText(ctx,'LAB',163,352,{size:18,weight:700,color:'#75dfbb',align:'center'});
 ctx.fillStyle='#6bd7b7';ctx.fillRect(72,388,182,2);
 canvasText(ctx,'TREINAMENTO',163,431,{size:16,weight:700,color:'#c2d5dc',align:'center'});canvasText(ctx,'EM CIBERSEGURANÇA',163,456,{size:16,weight:700,color:'#c2d5dc',align:'center'});
 if(record.id===campusId){
  canvasText(ctx,'MÉDIA DAS PROVAS',163,545,{size:15,weight:700,color:'#9fead5',align:'center'});
  canvasText(ctx,sample?'—':record.grade+'%',163,605,{size:48,weight:700,color:'#f7d996',align:'center'});
  canvasText(ctx,'3 projetos e TCC',163,642,{size:16,color:'#ecf8f6',align:'center'})
 }
 if(record.areaId){
  ctx.fillStyle='#112f40';ctx.fillRect(46,509,233,161);
  ctx.strokeStyle='#68cbb3';ctx.lineWidth=1;ctx.strokeRect(46,509,233,161);
  canvasText(ctx,'PROVA DE ÁREA',163,545,{size:15,weight:700,color:'#9fead5',align:'center'});
  const result=Number.isInteger(record.right);
  canvasText(ctx,result?areaPercent(record.right)+'%':'—',163,608,{size:54,weight:700,color:'#f7d996',align:'center',max:212});
  canvasText(ctx,result?record.right+' de 20 acertos':'Mínimo de 16 acertos',163,643,{size:16,color:'#ecf8f6',align:'center',max:211})
 }
 canvasText(ctx,'APRENDER',48,753,{size:13,weight:700,color:'#6ae0bd'});canvasText(ctx,'PRATICAR',48,778,{size:13,weight:700,color:'#6ae0bd'});canvasText(ctx,'EVOLUIR',48,803,{size:13,weight:700,color:'#6ae0bd'});
 // Typography and hierarchy.
 const X=404,R=1160,WIDTH=R-X;
 canvasText(ctx,'CYBERFORGE LAB / '+record.kind.toUpperCase(),X,104,{size:14,weight:700,color:'#267b69',max:WIDTH});
 canvasText(ctx,'CERTIFICADO',X,188,{size:56,weight:700,color:'#132b3d',max:WIDTH});
 canvasText(ctx,record.areaId?'DE APROVAÇÃO':'DE CONCLUSÃO',X,246,{size:39,weight:500,color:'#366577',max:WIDTH});
 ctx.fillStyle='#b4dcd0';ctx.fillRect(X,278,WIDTH,2);
 canvasText(ctx,'Certificamos que',X,330,{size:22,color:'#516779'});
 const n=record.name||'Seu nome completo';
 canvasText(ctx,n,X,403,{size:54,weight:700,font:'Georgia',color:'#132b3d',max:WIDTH});
 ctx.fillStyle='#399f83';ctx.fillRect(X,425,Math.min(WIDTH,360),3);
 canvasText(ctx,record.areaId?'concluiu a formação abaixo com aprovação na prova final.':'concluiu com êxito o treinamento',X,471,{size:21,color:'#516779'});
 const y=wrapCanvasText(ctx,record.course,X,526,WIDTH,40,31,'#163d51',700);
 const metadataY=Math.max(630,y+38);
 canvasText(ctx,'ATIVIDADES CONCLUÍDAS',X,metadataY,{size:12,weight:700,color:'#517283'});
 canvasText(ctx,record.total+' '+record.unit,X,metadataY+34,{size:25,weight:700,color:'#15374a'});
 if(record.minutes!==null){canvasText(ctx,'TEMPO ESTIMADO DE ESTUDO',X+250,metadataY,{size:12,weight:700,color:'#517283'});canvasText(ctx,certificateDuration(record.minutes),X+250,metadataY+34,{size:25,weight:700,color:'#15374a'})}
 canvasText(ctx,'DATA DE EMISSÃO',R-205,metadataY,{size:12,weight:700,color:'#517283',max:205});canvasText(ctx,sample?(record.areaId?'Após a emissão':'Após concluir a trilha'):certificateDate(record.date),R-205,metadataY+34,{size:19,weight:700,color:'#15374a',max:205});
 ctx.fillStyle='#b7c9ca';ctx.fillRect(X,728,WIDTH,1);
 canvasText(ctx,'CYBERFORGE LAB',X,758,{size:18,weight:700,color:'#15374a'});canvasText(ctx,'Plataforma de treinamento',X,781,{size:15,color:'#617783'});
 canvasText(ctx,sample?'MODELO — NÃO EMITIDO':record.code,R,756,{size:15,weight:700,color:'#267b69',align:'right',max:330});canvasText(ctx,'Registro local · CyberForge Lab',R,780,{size:13,color:'#617783',align:'right',max:350});
 canvasText(ctx,'Certificado educacional do CyberForge Lab, sem acreditação profissional.',X,821,{size:13,color:'#617783',max:WIDTH});
 if(sample){ctx.save();ctx.translate(784,430);ctx.rotate(-.45);ctx.globalAlpha=.10;canvasText(ctx,'MODELO',0,0,{size:140,weight:700,color:'#184b4d',align:'center'});ctx.restore()}
}
function makeCertificatePdf(jpeg,width,height){
 const enc=new TextEncoder(),chunks=[],offsets=[0];let length=0;
 const add=x=>{let a=typeof x==='string'?enc.encode(x):x;chunks.push(a);length+=a.length};
 function obj(n,header,stream=null){offsets[n]=length;add(n+' 0 obj\n'+header+(stream?'\nstream\n':'\n'));if(stream){add(stream);add('\nendstream\n')}add('endobj\n')}
 add('%PDF-1.4\n%\xC2\xA5\xC2\xB1\n');
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Cert 4 0 R >> >> /Contents 5 0 R >>');
 obj(4,'<< /Type /XObject /Subtype /Image /Width '+width+' /Height '+height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>',jpeg);
 const data=enc.encode('q\n841.89 0 0 595.28 0 0 cm\n/Cert Do\nQ\n');obj(5,'<< /Length '+data.length+' >>',data);
 const start=length;add('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
 return new Blob(chunks,{type:'application/pdf'});
}
async function downloadCertificate(canvas,cert){
 try{const jpg=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Imagem indisponível')),'image/jpeg',.96));const result=makeCertificatePdf(new Uint8Array(await jpg.arrayBuffer()),canvas.width,canvas.height);const url=URL.createObjectURL(result),a=document.createElement('a');a.href=url;a.download='CyberForge-'+cert.code+'.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);toast('PDF preparado para download.')}catch{toast('Não foi possível gerar o PDF. Tente novamente.')}
}
function certificatePage(){
 const c=certificateDefinitions().find(x=>x.id===params);if(!c){go('certificates');return}
 const cert=issuedCertificate(c.id),ready=certificateReady(c);const data=cert||{id:c.id,areaId:c.areaId,right:c.right,name:'Seu nome completo',course:c.name,kind:c.kind,unit:c.unit,total:c.total,minutes:c.minutes,date:0,code:'MODELO'};
 $('#view').innerHTML=title(cert?(c.areaId?'Certificado de aprovação':'Certificado de conclusão'):ready?'Emitir certificado':'Modelo do certificado',c.name,btn('Todos os certificados','certificates'))+
 '<div class="certificate-view"><div class="cert-preview"><div class="cert-preview-bar"><span>'+ (cert?'Certificado emitido':ready?'Prévia para emissão':'Prévia sem validade')+'</span><span>A4 · paisagem</span></div><canvas id="cert-canvas" role="img" aria-label="'+esc((cert?'Certificado emitido para '+cert.name:'Modelo de certificado')+' — '+c.name)+'"></canvas></div><div class="card certificate-details"><div class="card-top"><div class="category-icon '+esc(c.color)+'">'+esc(c.icon)+'</div><span class="badge '+(cert?'done':ready?'':'neutral')+'">'+(cert?'✓ Emitido':ready?'Disponível':'Bloqueado')+'</span></div><h2>'+esc(c.name)+'</h2><p>'+esc(c.kind)+'</p><div class="meta"><span>Progresso</span><strong>'+c.done+'/'+c.total+' '+c.unit+'</strong></div><div class="progress"><div style="width:'+Math.floor(c.done/c.total*100)+'%"></div></div>'+
 (c.id===campusId?'<p>Curso livre com quatro provas e trabalhos de autoavaliação. A carga horária é estimada. Não equivale a uma graduação.</p>':'')+
 (c.areaId?'<p class="area-score">'+areaCertSummary(c)+'</p>':'')+
 (cert?'<dl class="certificate-facts"><dt>Titular</dt><dd>'+esc(cert.name)+'</dd><dt>Emissão</dt><dd>'+esc(certificateDate(cert.date))+'</dd><dt>Código local</dt><dd class="mono">'+esc(cert.code)+'</dd></dl><button id="cert-download" class="btn primary">Baixar certificado em PDF</button><button id="cert-print" class="btn ghost">Imprimir certificado</button><button id="cert-copy" class="btn ghost">Copiar código</button>'+btn('Conferir registro local','verify',cert.code,'ghost'):ready?'<form class="form-fields" id="cert-form"><label>Seu nome completo no certificado<input name="holder" id="cert-holder" required minlength="2" maxlength="90" placeholder="Nome e sobrenome" value="'+esc(state.name===defaultAlias?'':state.name)+'"></label><p>Confirme a grafia antes de emitir. O nome será armazenado com o certificado.</p><button class="btn primary" type="submit">Emitir certificado</button></form>':c.areaId?btn(c.done===c.total?'Ir para a prova':'Continuar formação','area',c.areaId,'primary'):'<p>Finalize todas as '+c.unit+' para desbloquear a emissão e o download. Este modelo não equivale a um certificado.</p>'+btn('Continuar treinamento',c.route,c.param,'primary'))+
 '<p class="cert-legal">Certificado próprio do CyberForge Lab, de conclusão educacional. Código para consulta neste navegador.</p></div></div>';
 const canvas=$('#cert-canvas');drawCertificate(canvas,data,!cert);
 if(cert){$('#cert-download').onclick=()=>downloadCertificate(canvas,cert);$('#cert-print').onclick=()=>window.print();$('#cert-copy').onclick=async()=>{try{await navigator.clipboard.writeText(cert.code);toast('Código copiado!')}catch{toast('Selecione e copie o código exibido.')}}}
 else if(ready){const input=$('#cert-holder');input.oninput=()=>drawCertificate(canvas,{...data,name:input.value.trim()||'Seu nome completo'},true);$('#cert-form').onsubmit=e=>{e.preventDefault();let created=issueCertificate(c,input.value);if(!created){toast('Confira seu nome, os requisitos e o espaço livre no navegador.');return}toast('Certificado emitido!');setHeader();certificatePage()}}
}
