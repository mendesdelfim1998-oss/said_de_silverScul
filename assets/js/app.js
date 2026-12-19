const $=i=>document.getElementById(i),el=(t,p={},k=[])=>{const e=document.createElement(t);Object.assign(e,p);k.forEach(c=>e.append(c));return e};
// Ícones profissionais (SVG em traço, estilo da casa) — sem emojis na interface
const ICONS={
 livro:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
 globo:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
 conversa:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
 monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
 mega:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
 lapis:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 casa:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
 tel:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
 relogio:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 enviar:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
 play:'<polygon points="6 4 20 12 6 20" fill="currentColor" stroke="none"/>',
 pausa:'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
 som:'<path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.6 5.4a9 9 0 0 1 0 13.2"/>',
 seta:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
};
const icone=(n,cls='ic')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[n]||ICONS.livro}</svg>`;
const iconeCurso=nome=>{const n=(nome||'').toLowerCase();
 if(/inform|comput|digital|excel|word/.test(n))return'monitor';
 if(/ingl|english/.test(n))return'globo';
 if(/franc|fran/.test(n))return'conversa';
 return'livro'};
let T='matricula',last='',CFG=(window.INIT&&window.INIT.cfg)||{};
// Navegação página a página: clicar no menu mostra SÓ essa página
const PAGINAS=['inicio','cursos','avisos','matricula','contactos'];
const TITULOS={inicio:'Silver School – Centro de Formação Linguística',cursos:'Cursos – Silver School',avisos:'Avisos – Silver School',matricula:'Matrícula – Silver School',contactos:'Contactos – Silver School'};
function showPage(p,push=true){
 if(!PAGINAS.includes(p))p='inicio';
 document.querySelectorAll('[data-pag]').forEach(e=>e.classList.toggle('on',e.dataset.pag===p));
 document.querySelectorAll('nav a[data-page]').forEach(a=>a.classList.toggle('on',a.dataset.page===p));
 document.title=TITULOS[p];document.body.dataset.pag=p;
 if(push&&history.pushState)history.pushState(null,'','#'+p);
 window.scrollTo(0,0);
}
// Clicar num curso (ex.: Português) abre a ficha de matrícula já com esse curso selecionado
function inscreverCurso(nome){
 setTab('matricula');showPage('matricula');
 const s=$('sel');[...s.options].forEach((o,i)=>{if(o.text===nome)s.selectedIndex=i});
 const n=document.querySelector('#f [name=nome]');if(n)setTimeout(()=>n.focus(),60);
}
function render(d){
 if(window.__aLer)__aLer.parar(); // dados novos: para a leitura para não ler texto antigo
 CFG=d.cfg;
 $('t1').textContent=d.cfg.t1||'';$('t2').textContent=d.cfg.t2||'';
 const cs=$('cs'),ns=$('ns'),ct=$('ct'),sel=$('sel'),cur=sel.value;
 cs.textContent=ns.textContent=ct.textContent=sel.textContent='';
 d.cursos.forEach(c=>{
  const card=el('div',{className:'c clicavel',tabIndex:0,title:'Clique para abrir a ficha de matrícula de '+c.nome},[el('span',{className:'cico',innerHTML:icone(iconeCurso(c.nome))}),el('h3',{textContent:c.nome}),el('p',{textContent:c.descricao||''}),...(c.preco?[el('p',{textContent:c.preco,style:'font-weight:600;margin-top:8px'})]:[]),el('span',{className:'btn ccta',innerHTML:icone('seta')+'Inscrever-se'})]);
  card.setAttribute('role','button');card.setAttribute('aria-label','Inscrever-se no curso '+c.nome);
  card.addEventListener('click',()=>inscreverCurso(c.nome));
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();inscreverCurso(c.nome)}});
  cs.append(card);sel.append(el('option',{textContent:c.nome}))});
 if(cur)sel.value=cur;
 d.avisos.forEach(a=>ns.append(el('div',{className:'n'},[el('span',{className:'nico',innerHTML:icone('mega')}),el('b',{textContent:a.titulo}),el('div',{textContent:a.texto||''})])));
 if(!d.avisos.length)ns.append(el('p',{textContent:'Sem avisos de momento.'}));
 const telHref=n=>'tel:+'+n.replace(/\D/g,'');
 const zapHref=n=>'https://wa.me/'+n.replace(/\D/g,'')+'?text='+encodeURIComponent('Olá, Silver School! Gostaria de mais informações.');
 [['end','Endereço','pin',''],['tel','Telefone','tel',telHref],['whatsapp','WhatsApp','conversa',zapHref],['email','Email','mail',n=>'mailto:'+n],['hor','Horário','relogio','']].forEach(([k,l,ic,hrefFn])=>{
  if(!d.cfg[k])return;const fila=[el('span',{className:'ctico',innerHTML:icone(ic)}),el('span',{textContent:l+': '+d.cfg[k]})];
  ct.append(hrefFn?el('a',{className:'ctrow ctlink',href:hrefFn(d.cfg[k]),...(k==='whatsapp'?{target:'_blank',rel:'noopener'}:{})},fila):el('div',{className:'ctrow'},fila));});
 const fz=$('footZap'),fm=$('footMail');
 if(fz&&d.cfg.whatsapp)fz.href=zapHref(d.cfg.whatsapp);
 if(fm&&d.cfg.email)fm.href='mailto:'+d.cfg.email+'?subject='+encodeURIComponent('Contacto — Silver School');
 // Redes sociais da página inicial: URLs configuráveis no painel (fb/tiktok/youtube); sem valor, apontam para a pesquisa da escola
 [['socFb','fsocFb','fsocFbL','fb','https://www.facebook.com/photo/?fbid=122117880776882391&set=pb.61576471738489.-2207520000'],['socTt','fsocTt',null,'tiktok','https://www.tiktok.com/search?q=Silver%20School'],['socYt','fsocYt',null,'youtube','https://www.youtube.com/results?search_query=Silver+School'],['socIg','fsocIg',null,'ig','https://www.instagram.com/explore/search/keyword/?q=Silver%20School']].forEach(([hero,rodape,extra,k,padrao])=>{[hero,rodape,extra].forEach(id=>{const a=id&&document.getElementById(id);if(a)a.href=d.cfg[k]||padrao})});
}
const hojeISO=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function setTab(t){T=t;$('tm').className='btn'+(t=='matricula'?' on':'');$('tv').className='btn'+(t=='visita'?' on':'');
 $('dv').style.display=t=='visita'?'grid':'none';$('sb').innerHTML=(t=='visita'?icone('cal'):icone('enviar'))+(t=='visita'?'Agendar visita':'Enviar matrícula');
 const d=$('f').elements;d.data.required=d.hora.required=t=='visita';d.data.min=hojeISO()}
function say(t,err){const m=$('msg');m.className='ok'+(err?' er':'');m.textContent=t}
// Contacto direto: monta a mensagem do formulário para WhatsApp (+245 956 174 134) e email (mendesdelfim1998@gmail.com)
let ultimoPedido=null; // dados da última ficha válida (para gerar o PDF mesmo após limpar o formulário)
function resumoContacto(){
 const o=Object.fromEntries(new FormData($('f')));
 o.nome=String(o.nome||'').trim();o.telefone=String(o.telefone||'').trim();o.email=String(o.email||'').trim();
 const linhas=[`Olá, Silver School! ${T==='visita'?'Gostaria de agendar uma visita.':'Gostaria de fazer uma matrícula.'}`,`Nome: ${o.nome||'-'}`,`Telefone: ${o.telefone||'-'}`];
 if(o.email)linhas.push('Email: '+o.email);
 if(o.curso)linhas.push('Curso: '+o.curso);
 if(T==='visita')linhas.push(`Data: ${o.data||'-'} às ${o.hora||'-'}`);
 if(o.mensagem)linhas.push('Mensagem: '+o.mensagem);
 return{o,texto:linhas.join('\n')};
}
function errosContacto(o){
 const erros=[];
 if((o.nome||'').length<3)erros.push('o nome completo');
 if(!/^[0-9+()\s-]{6,40}$/.test(o.telefone||''))erros.push('um telefone válido (números, +, espaços)');
 if(o.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email))erros.push('um email válido');
 if(T==='visita'&&(!/^\d{4}-\d{2}-\d{2}$/.test(o.data||'')||o.data<hojeISO()||!/^\d{2}:\d{2}$/.test(o.hora||'')))erros.push('a data (a partir de hoje) e a hora da visita');
 return erros;
}
function contactoWhats(){
 const r=resumoContacto();
 const erros=errosContacto(r.o);
 if(erros.length){say('Preencha '+erros.join(', ')+'.',1);return null}
 ultimoPedido={o:r.o,tipo:T,quando:new Date()};
 const num=String(CFG.whatsapp||'245956174134').replace(/\D/g,'')||'245956174134';
 const mail=String(CFG.email||'mendesdelfim1998@gmail.com').trim()||'mendesdelfim1998@gmail.com';
 return{texto:r.texto,url:'https://wa.me/'+num+'?text='+encodeURIComponent(r.texto),
  mail:'mailto:'+mail+'?subject='+encodeURIComponent((T==='visita'?'Agendamento de visita':'Matrícula')+' — Silver School')+'&body='+encodeURIComponent(r.texto)};
}
// Telemóvel (Android/iOS): partilha o PDF já como anexo pelo menu do sistema (WhatsApp/email)
function fichaPdfFile(){try{return new File([gerarPdf(dadosParaPdf())],'matricula-silver-school.pdf',{type:'application/pdf'})}catch(e){return null}}
function podePartilharFicha(file){
 return !!(file&&navigator.share&&navigator.canShare&&/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||'')&&navigator.canShare({files:[file]}));
}
function partilharFicha(file,c,fallback){
 try{
  const p=navigator.share({files:[file],title:(T==='visita'?'Agendamento de visita':'Matrícula')+' — Silver School',text:c.texto});
  if(p&&p.then)p.then(()=>say('Ficha pronta. Se escolheu WhatsApp ou email no menu, o PDF segue como anexo.')).catch(err=>{if(!(err&&err.name==='AbortError'))fallback()});
 }catch(err){fallback()}
}
// --- PDF da ficha (gerado no navegador, sem bibliotecas): ao enviar por WhatsApp/email, descarrega primeiro o PDF para anexar ---
function dadosParaPdf(){return ultimoPedido||{o:Object.fromEntries(new FormData($('f'))),tipo:T,quando:new Date()}}
function gerarPdf(p){
 const o=p.o||{},visita=p.tipo==='visita';
 const esc=s=>String(s??'').split('').map(ch=>{const c=ch.codePointAt(0);
  if(ch==='—'||ch==='–')return'-';if(ch==='“'||ch==='”')return'"';if(ch==='‘'||ch==='’')return"'";if(ch==='…')return'...';
  return c<=255?ch:'?'}).join('').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
 const wrap=(txt,w)=>{const palavras=String(txt||'').replace(/\s+/g,' ').trim().split(' ').filter(Boolean),ls=[];let cur='';
  for(const pa of palavras){if((cur+' '+pa).trim().length>w){if(cur)ls.push(cur);cur=pa.length>w?pa.slice(0,w):pa}else cur=(cur+' '+pa).trim()}
  if(cur)ls.push(cur);return ls.length?ls:['—']};
 const campos=[['Nome completo',o.nome],['Telefone / WhatsApp',o.telefone],['Email',o.email||'—'],['Curso',o.curso||'—'],
  ['Pedido',visita?'Agendamento de visita':'Matrícula']];
 if(visita)campos.push(['Data e hora da visita',(o.data||'—')+(o.hora?' às '+o.hora:'')]);
 campos.push(['Mensagem',o.mensagem||'—'],['Data de envio',(p.quando||new Date()).toLocaleString('pt-PT')]);
 const ops=[];
 ops.push('0.06 0.16 0.29 rg','0 742 595 100 re f','0.96 0.77 0 rg','0 738 595 4 re f');
 ops.push('BT /F2 21 Tf 1 1 1 rg 40 802 Td (SILVER SCHOOL) Tj ET');
 ops.push('BT /F1 11 Tf 1 1 1 rg 40 780 Td (Centro de Formação Linguística) Tj ET');
 ops.push('BT /F2 18 Tf 0.06 0.16 0.29 rg 40 700 Td ('+esc(visita?'Ficha de Agendamento de Visita':'Ficha de Matrícula')+') Tj ET');
 let y=662;
 for(const [rotulo,valor] of campos){
  ops.push(`BT /F2 11.5 Tf 0.06 0.16 0.29 rg 40 ${y} Td (${esc(rotulo)}) Tj ET`);
  wrap(valor,62).forEach((linha,i)=>{
   ops.push(`BT /F1 11.5 Tf 0.08 0.10 0.16 rg 215 ${y} Td (${esc(linha)}) Tj ET`);
   if(i<9)y-=17;});
  y-=26;
 }
 ops.push('0.85 0.86 0.88 RG 40 78 515 0 re S');
 ops.push('BT /F1 9.5 Tf 0.35 0.40 0.47 rg 40 62 Td ('+esc('WhatsApp: '+(CFG.whatsapp||'+245 956 174 134')+'  |  Email: '+(CFG.email||'mendesdelfim1998@gmail.com'))+') Tj ET');
 ops.push('BT /F1 9.5 Tf 0.35 0.40 0.47 rg 40 46 Td (Documento gerado pelo site da Silver School.) Tj ET');
 const fluxo=ops.join('\n');
 let pdf='%PDF-1.4\n';const offs=[0];
 const add=obj=>{offs.push(pdf.length);pdf+=obj+'\n'};
 add('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj');
 add('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj');
 add('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj');
 add(`4 0 obj\n<< /Length ${fluxo.length} >>\nstream\n${fluxo}\nendstream\nendobj`);
 add('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj');
 add('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj');
 const xref=pdf.length;pdf+='xref\n0 7\n0000000000 65535 f \n'+offs.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('');
 pdf+=`trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
 const bytes=new Uint8Array(pdf.length);for(let i=0;i<pdf.length;i++)bytes[i]=pdf.charCodeAt(i)&0xff;
 return new Blob([bytes],{type:'application/pdf'});
}
function baixarPdfMatricula(){
 const blob=gerarPdf(dadosParaPdf()),a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download='matricula-silver-school.pdf';
 document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},900);
 const m=$('msg');if(m&&m.className==='ok')m.innerHTML='Ficha em PDF descarregada (<b>matricula-silver-school.pdf</b>). Anexe esse ficheiro à conversa de WhatsApp ou ao email que vai abrir.';
}
function fallbackWhats(c){baixarPdfMatricula();window.open(c.url,'_blank','noopener')}
function fallbackMail(c){baixarPdfMatricula();location.href=c.mail}
$('czap').addEventListener('click',()=>{const c=contactoWhats();if(!c)return;const file=fichaPdfFile();if(podePartilharFicha(file))partilharFicha(file,c,()=>fallbackWhats(c));else fallbackWhats(c)});
$('cemail').addEventListener('click',()=>{const c=contactoWhats();if(!c)return;const file=fichaPdfFile();if(podePartilharFicha(file))partilharFicha(file,c,()=>fallbackMail(c));else fallbackMail(c)});
$('f').addEventListener('submit',async e=>{e.preventDefault();const f=$('f');
 if(!f.reportValidity())return;const o=Object.fromEntries(new FormData(f));o.tipo=T;$('sb').disabled=true;
 try{let r=await fetch(API('enviar'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});if(r.status===404)r=await fetch(API('enviar').endsWith('.php')?'api/enviar':'php-api/enviar.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});const j=await r.json();
  if(r.ok){const c=contactoWhats();f.reset();const m=$('msg');m.className='ok';const guardado=j.guardado!==false;const links=c?(' <a href="'+c.url+'" target="_blank" rel="noopener" onclick="baixarPdfMatricula()"><b>WhatsApp com PDF</b></a> · <a href="'+c.mail+'" onclick="baixarPdfMatricula()"><b>email com PDF</b></a>'):'';m.innerHTML=guardado?('Pedido enviado à escola e <b>guardado no sistema</b>. Ao enviar por WhatsApp/email descarrega a ficha em PDF para anexar:'+links):('Pedido recebido no site, mas <b>ainda sem base de dados online</b> — para a escola o receber, anexe a ficha em PDF:'+links)}else say(j.erro||'Não foi possível enviar.',1)}
 catch(x){say('Sem ligação. Tente de novo ou use os contactos.',1)}$('sb').disabled=false});
render(window.INIT);last=JSON.stringify(window.INIT);setTab('matricula');
document.querySelectorAll('[data-page]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showPage(a.dataset.page)}));
addEventListener('popstate',()=>showPage(location.hash.slice(1)||'inicio',false));
addEventListener('hashchange',()=>showPage(location.hash.slice(1)||'inicio',false));
showPage(PAGINAS.includes(location.hash.slice(1))?location.hash.slice(1):'inicio',false);
// Atualização em tempo real: consulta alterações a cada 8 segundos
const API=n=>(location.hostname==='localhost'||location.hostname==='127.0.0.1')?'php-api/'+n+'.php':'api/'+n; // WAMP local = PHP (php-api/); Vercel = Serverless (api/)
const fetchDados=async()=>{try{const r=await fetch(API('dados'),{cache:'no-store'});if(!r.ok)throw 0;return await r.json()}catch(e){return await(await fetch(API('dados').endsWith('.php')?'api/dados':'php-api/dados.php',{cache:'no-store'})).json()}};
setInterval(async()=>{if(document.hidden)return;try{const d=await fetchDados();const s=JSON.stringify(d);if(s!==last){last=s;render(d)}}catch(e){}},8000);

// --- Leitor profissional em voz alta: leitura dividida por capítulos (página a página) ---
window.__aLer=(()=>{
 const btn=$('ler'),player=$('player');
 if(!btn||!player||!('speechSynthesis' in window))return{parar(){},ler(){}};
 const ui={titulo:$('capTitulo'),texto:$('capTexto'),ico:$('capIco'),count:$('capCount'),estado:$('capEstado'),prog:$('prog'),play:$('btnPlay'),vel:$('vel'),lista:$('capLista'),btnLista:$('btnCapitulos')};
 let caps=[],capIdx=0,blocoIdx=0,falando=false,pausado=false,terminado=false,token=0;
 let vel=parseFloat(localStorage.getItem('ss_vel')||'1')||1; ui.vel.value=String(vel);
 const iOS=/iP(hone|ad|od)/.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const voz=()=>{const v=speechSynthesis.getVoices(),pt=v.filter(x=>/^pt/i.test(x.lang));
  const bom=r=>pt.find(x=>r.test(x.name));
  return bom(/maria/i)||bom(/duarte/i)||bom(/google.*portug/i)||pt.find(x=>/^pt[-_]?PT/i.test(x.lang))||pt[0]||v.find(x=>x.default)||null};
 const limpo=t=>(t||'').replace(/\s+/g,' ').trim();
 const frase=t=>{const s=limpo(t);return s&&/[.!?…]$/.test(s)?s:s+'.'};
 function capitulos(){
  const sel=limpo(window.getSelection().toString());
  if(sel)return[{titulo:'Texto selecionado',icone:'som',pagina:null,blocos:[{el:null,texto:frase(sel)}]}];
  const C=[];
  C.push({titulo:'Início',icone:'casa',pagina:'inicio',blocos:[
   {el:$('t1'),texto:frase('Silver School, centro de formação linguística. '+$('t1').textContent)},
   {el:$('t2'),texto:frase($('t2').textContent)}].filter(b=>b.texto.length>1)});
  const cs=[...document.querySelectorAll('#cs .c')].map(card=>{
   const h=card.querySelector('h3'),p=card.querySelectorAll('p'),preco=p.length>1?limpo(p[1].textContent):'';
   return{el:card,texto:frase(`Curso de ${limpo(h?h.textContent:'')}. ${p[0]?p[0].textContent:''}`)+(preco?` Preço: ${preco}.`:'')}});
  C.push({titulo:'Cursos',icone:'livro',pagina:'cursos',blocos:[{el:document.querySelector('#cursos h2'),texto:'Cursos oferecidos pela Silver School.'},...cs]});
  const av=[...document.querySelectorAll('#ns .n')];
  const ab=av.length?av.map(n=>{const b=n.querySelector('b'),d=n.querySelector('div'),tt=limpo(b?b.textContent:''),tx=limpo(d?d.textContent:'');
    return{el:n,texto:(tt?tt+'. ':'')+frase(tx)}})
   :[{el:$('ns'),texto:'De momento não há avisos publicados.'}];
  C.push({titulo:'Avisos',icone:'mega',pagina:'avisos',blocos:[{el:document.querySelector('#avisos h2'),texto:'Avisos e informações da escola.'},...ab]});
  C.push({titulo:'Matrícula e visita',icone:'lapis',pagina:'matricula',blocos:[
   {el:document.querySelector('#matricula h2'),texto:'Matrícula e agendamento de visita.'},
   {el:$('f'),texto:'No formulário, indique o nome completo, o telefone ou WhatsApp, o email, se quiser, e escolha o curso pretendido. Para agendar uma visita, escolha a opção Agendar visita e indique a data e a hora. Depois prima o botão de envio. A escola entrará em contacto consigo para confirmar.'}]});
  const linhas=[...document.querySelectorAll('#ct .ctrow')].map(r=>({el:r,texto:frase(r.textContent)})); // textContent: funciona mesmo com a página escondida
  C.push({titulo:'Contactos',icone:'tel',pagina:'contactos',blocos:[{el:document.getElementById('footCtTit'),texto:'Contactos da Silver School.'},
   ...(linhas.length?linhas:[{el:$('ct'),texto:'Os contactos da escola são publicados nesta secção.'}])]});
  return C.filter(c=>c.blocos.length);
 }
 function pedacos(texto){ // frases curtas: evita a pausa longa do Chrome em textos grandes
  const frases=texto.match(/[^.!?]+[.!?]+["'”)]*\s*|[^.!?]+$/g)||[texto];const out=[];let cur='';
  for(const f of frases){const s=f.trim();if(!s)continue;
   if((cur+' '+s).length>160){if(cur)out.push(cur);cur=s.length>160?s.slice(0,160):s}
   else cur=(cur+' '+s).trim()}
  if(cur)out.push(cur);return out;
 }
 const limpar=()=>document.querySelectorAll('.lendo').forEach(e=>e.classList.remove('lendo'));
 const mostrar=()=>{player.hidden=false;document.body.classList.add('player-on')};
 const playIcon=()=>{ui.play.innerHTML=icone(falando&&!pausado?'pausa':'play','ic ic-play');
  ui.play.setAttribute('aria-label',falando&&!pausado?'Pausar leitura':'Reproduzir leitura')};
 function cabeca(){const c=caps[capIdx];if(!c)return;
  ui.titulo.textContent=c.titulo;ui.ico.innerHTML=icone(c.icone,'ic ic-cap');
  ui.count.textContent=caps.length>1?`Capítulo ${capIdx+1} de ${caps.length}`:'Texto selecionado';
  document.querySelectorAll('.cap-item').forEach((b,i)=>b.classList.toggle('on',i===capIdx));}
 function montarLista(){ui.lista.textContent='';
  caps.forEach((c,i)=>{const b=el('button',{type:'button',className:'cap-item'+(i===capIdx?' on':''),innerHTML:icone(c.icone,'ic')+`<span>${c.titulo}</span><small>Capítulo ${i+1}</small>`});
   b.addEventListener('click',()=>tocar(i,true,0));ui.lista.append(el('li',{},[b]))});}
 function fimCapitulo(){limpar();
  if(capIdx<caps.length-1){tocar(capIdx+1,true,0);return}
  falando=false;pausado=false;terminado=true;ui.estado.textContent='Leitura concluída';ui.prog.style.width='100%';
  btn.setAttribute('aria-pressed','false');const lt=$('lerTxt');if(lt)lt.textContent='Ouvir leitura';playIcon();}
 function tocar(i,anuncio=true,desde=0){
  token++;const meu=token;speechSynthesis.cancel();
  capIdx=Math.max(0,Math.min(caps.length-1,i));blocoIdx=desde;
  falando=true;pausado=false;terminado=false;mostrar();cabeca();montarListaSeAberta();
  if(caps[capIdx]&&caps[capIdx].pagina)showPage(caps[capIdx].pagina,false); // cada capítulo mostra só a sua página (com imagem)
  ui.estado.textContent='A ler…';ui.prog.style.width='0%';playIcon();
  btn.setAttribute('aria-pressed','true');const lt=$('lerTxt');if(lt)lt.textContent='Leitura em curso';
  const iniciar=()=>{ if(meu!==token)return;
   const c=caps[capIdx];if(!c){fimCapitulo();return}
   const v=voz(),itens=[];
   if(anuncio&&caps.length>1)itens.push({texto:`Capítulo ${capIdx+1} de ${caps.length}: ${c.titulo}.`,bloco:-1});
   c.blocos.forEach((b,bi)=>{if(bi<desde)return;pedacos(b.texto).forEach(p=>itens.push({texto:p,bloco:bi}))});
   if(!itens.length){fimCapitulo();return}
   const prim=c.blocos[desde];
   if(prim&&prim.el){limpar();prim.el.classList.add('lendo')}
   itens.forEach((it,pos)=>{
    const u=new SpeechSynthesisUtterance(it.texto);u.lang=(v&&v.lang)||'pt-PT';if(v)u.voice=v;u.rate=vel;u.pitch=1;
    u.onstart=()=>{if(meu!==token)return;ui.prog.style.width=(pos/itens.length*100)+'%';ui.texto.textContent=it.texto;
     if(it.bloco>=0){blocoIdx=it.bloco;const bel=c.blocos[it.bloco].el;
      if(bel){limpar();bel.classList.add('lendo');const r=bel.getBoundingClientRect();
       if(r.top<90||r.bottom>window.innerHeight-150)bel.scrollIntoView({behavior:'smooth',block:'center'})}}};
    if(pos===itens.length-1)u.onend=u.onerror=()=>{if(meu===token)fimCapitulo()};
    speechSynthesis.speak(u);});
  };
  // iOS/Safari só inicia a voz dentro do gesto do utilizador; o Chrome precisa de um pequeno intervalo após cancel()
  if(iOS)iniciar();else setTimeout(iniciar,60);
 }
 function montarListaSeAberta(){if(!ui.lista.hidden)montarLista()}
 function parar(){token++;speechSynthesis.cancel();falando=false;pausado=false;terminado=false;blocoIdx=0;limpar();
  player.hidden=true;document.body.classList.remove('player-on');ui.lista.hidden=true;ui.btnLista.setAttribute('aria-expanded','false');
  ui.estado.textContent='Pronto';ui.prog.style.width='0%';btn.setAttribute('aria-pressed','false');
  const lt=$('lerTxt');if(lt)lt.textContent='Ouvir leitura';playIcon();}
 function alternar(){
  if(!falando){tocar(terminado?0:capIdx,!caps.length||terminado,blocoIdx);return}
  if(!pausado){speechSynthesis.pause();pausado=true;ui.estado.textContent='Pausado'}
  else{speechSynthesis.resume();pausado=false;ui.estado.textContent='A ler…'}
  playIcon();}
 function ir(delta){if(!caps.length)caps=capitulos();const n=Math.max(0,Math.min(caps.length-1,capIdx+delta));tocar(n,true,0)}
 function abrir(){caps=capitulos();capIdx=0;blocoIdx=0;mostrar();montarLista();tocar(0,true,0)}
 btn.addEventListener('click',()=>{falando?parar():abrir()});
 ui.play.addEventListener('click',alternar);
 $('btnParar').addEventListener('click',parar);
 $('btnFechar').addEventListener('click',parar);
 $('btnAnt').addEventListener('click',()=>ir(-1));
 $('btnSeg').addEventListener('click',()=>ir(1));
 ui.btnLista.addEventListener('click',()=>{const abrirL=ui.lista.hidden;ui.lista.hidden=!abrirL;
  ui.btnLista.setAttribute('aria-expanded',String(abrirL));if(abrirL)montarLista()});
 ui.vel.addEventListener('change',e=>{vel=parseFloat(e.target.value)||1;localStorage.setItem('ss_vel',String(vel));
  if(falando)tocar(capIdx,false,blocoIdx)});
 speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices();
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&falando&&!pausado){speechSynthesis.pause();pausado=true;ui.estado.textContent='Pausado';playIcon()}});
 playIcon();
 return{parar,ler:abrir};
})();
