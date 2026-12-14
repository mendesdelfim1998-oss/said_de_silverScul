const $=i=>document.getElementById(i),CS=document.querySelector('meta[name=csrf]').content;
const el=(t,p={},k=[])=>{const e=document.createElement(t);Object.assign(e,p);k.forEach(c=>e.append(c));return e};
async function api(a,d){const r=await fetch('api.php?a='+a,d?{method:'POST',headers:{'Content-Type':'application/json','X-CSRF':CS},body:JSON.stringify(d)}:{cache:'no-store'});
 if(r.status==401){location='login.php';return}const j=await r.json();if(!r.ok){say(j.erro||'Erro',1);throw 0}return j}
function say(t,e){const s=$('st');s.style.display='block';s.className='ok'+(e?' er':'');s.textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>s.style.display='none',3000)}
const F=(o,k,p,ta)=>{const i=el(ta?'textarea':'input',{value:o[k]??'',placeholder:p,ariaLabel:p});i.oninput=()=>o[k]=i.value;return i};
const CK=o=>{const i=el('input',{type:'checkbox',checked:!!+o.ativo});i.onchange=()=>o.ativo=i.checked?1:0;return el('label',{className:'ck'},[i,'Visível no site'])};
function list(box,items,fields,save,del,novo,rot){box.textContent='';
 items.forEach(o=>{const b=el('div',{className:'ei'});fields.forEach(([k,p,ta])=>b.append(F(o,k,p,ta)));b.append(CK(o));
  b.append(el('div',{className:'bar'},[el('button',{className:'btn',textContent:'Guardar',onclick:async()=>{await api(save,o);say('Guardado');load()}}),
   el('button',{className:'btn x',textContent:'Remover',onclick:async()=>{if(!o.id){items.splice(items.indexOf(o),1);return list(box,items,fields,save,del,novo,rot)}if(confirm('Remover este item?')){await api(del,{id:o.id});say('Removido');load()}}})]));box.append(b)});
 box.append(el('button',{className:'btn',textContent:rot,onclick:()=>{items.push({...novo,ativo:1});list(box,items,fields,save,del,novo,rot)}}))}
function ins(rows){const b=$('ins');b.textContent='';if(!rows.length)b.append(el('p',{textContent:'Ainda não há pedidos.'}));
 rows.forEach(r=>{const s=el('select',{ariaLabel:'Estado'});['novo','contactado','concluido'].forEach(e=>s.append(el('option',{value:e,textContent:e,selected:r.estado==e})));
  s.onchange=async()=>{await api('estado',{id:r.id,estado:s.value});say('Estado atualizado')};
  b.append(el('div',{className:'ei'},[el('b',{textContent:(r.tipo=='visita'?'Visita: ':'Matrícula: ')+r.nome}),
   el('div',{textContent:[r.telefone,r.email,r.curso,r.tipo=='visita'?r.data_visita+' '+(r.hora_visita||'').slice(0,5):'',r.mensagem,r.criado].filter(Boolean).join(' · ')}),
   el('div',{className:'bar'},[s,el('button',{className:'btn x',textContent:'Apagar',onclick:async()=>{if(confirm('Apagar pedido?')){await api('del_ins',{id:r.id});load()}}})])]))})}
async function load(){const d=await api('all');ins(d.ins);
 const c=$('cfg');c.textContent='';const box=el('div',{className:'ei'});
 [['t1','Título principal'],['t2','Subtítulo',1],['end','Endereço'],['tel','Telefone'],['whatsapp','WhatsApp'],['email','Email'],['hor','Horário'],['fb','Facebook (URL da página)'],['tiktok','TikTok (URL do perfil)'],['youtube','YouTube (URL do canal)'],['ig','Instagram (URL do perfil)']].forEach(([k,p,ta])=>box.append(F(d.cfg,k,p,ta)));
 box.append(el('button',{className:'btn',textContent:'Guardar',onclick:async()=>{await api('save_cfg',d.cfg);say('Guardado')}}));c.append(box);
 list($('cur'),d.cursos,[['nome','Nome do curso'],['descricao','Descrição',1],['preco','Preço (opcional)'],['ordem','Ordem']],'save_curso','del_curso',{nome:'',descricao:'',preco:'',ordem:0},'+ Novo curso');
 list($('avi'),d.avisos,[['titulo','Título do aviso'],['texto','Texto',1]],'save_aviso','del_aviso',{titulo:'',texto:''},'+ Novo aviso')}
load();setInterval(async()=>{if(!document.hidden)try{ins(await api('ins'))}catch(e){}},10000);
