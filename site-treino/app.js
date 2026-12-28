let nome='';
let page='',ed=null,edDay=0,gx='';
const sb=window.supabase.createClient('https://bvrbxpifickxhtngqwfv.supabase.co','sb_publishable_Hom21Cy1NdesTeXy_ILK7g_ZOKcpacH');
const row=l=>({data:l.date,dia:l.day,ex:l.ex});
const put=list=>sb.from('treinos').upsert(list.map(row),{onConflict:'user_id,data,dia'}).then(r=>{if(r.error)throw r.error});
let W=[
["Seg","Inferiores A","Agachamento goblet:3:8-12|Leg press:3:10-12|Cadeira extensora:2:12-15|Mesa flexora:3:10-15|Panturrilha em pé:3:12-15"],
["Ter","Superiores A","Supino máquina ou halteres:3:8-12|Puxada frontal:3:10-12|Desenvolvimento sentado:2:10-12|Remada baixa:3:10-12|Elevação lateral:2:12-15"],
["Qua","Inferiores B","Terra romeno com halteres:3:8-12|Elevação pélvica:3:10-12|Flexora:3:10-15|Cadeira abdutora:3:12-20|Panturrilha sentado:3:15-20"],
["Qui","Superiores B","Supino inclinado halteres:3:10-12|Remada apoiada:3:10-12|Puxada pegada neutra:2:10-12|Face pull:3:12-15|Rosca martelo:2:12-15|Tríceps corda:2:12-15"],
["Sex","Inferiores C","Agachamento Smith ou goblet:3:10-12|Passada estática (por perna):2:10|Elevação pélvica (leve):3:12-15|Step-up (por perna):2:10|Panturrilha no leg press:3:12-15"]];
const I={
'Agachamento goblet':'Halter|Segure o halter junto ao peito, pés na largura dos ombros. Desça o quadril entre os calcanhares e suba empurrando o chão.',
'Leg press':'Máquina leg press|Costas e quadril apoiados, pés no meio da plataforma. Destrave, desça até onde o quadril não saia do banco e empurre sem travar os joelhos.',
'Cadeira extensora':'Cadeira extensora|Joelhos alinhados ao eixo da máquina, rolo sobre o tornozelo. Estenda as pernas e desça devagar.',
'Mesa flexora':'Mesa flexora|Deite de bruços, rolo acima do calcanhar. Dobre os joelhos sem tirar o quadril do banco e volte devagar.',
'Panturrilha em pé':'Máquina de panturrilha em pé ou degrau|Ponta dos pés na base. Desça os calcanhares, suba ao máximo e pause.',
'Prancha (segundos)':'Colchonete|Apoie antebraços e pontas dos pés. Contraia abdômen e glúteos e respire, sem deixar o quadril cair. No campo de reps, anote os segundos.',
'Supino máquina ou halteres':'Máquina de supino, ou banco reto e halteres|Pegada na altura do meio do peito, ombros para trás. Empurre e volte controlando.',
'Puxada frontal':'Polia alta (pulley) com barra|Coxas presas no apoio. Puxe a barra até o alto do peito, levando os cotovelos para baixo, e suba devagar.',
'Desenvolvimento sentado':'Banco com encosto e halteres|Halteres na altura das orelhas. Empurre para cima sem arquear a lombar e desça controlando.',
'Remada baixa':'Polia baixa com triângulo|Sentado, joelhos levemente dobrados. Puxe até o abdômen juntando as escápulas, sem balançar o tronco.',
'Elevação lateral':'Halteres|Cotovelos levemente dobrados. Suba os braços para os lados até a altura dos ombros e desça devagar.',
'Rosca direta':'Barra ou halteres|Cotovelos junto ao corpo, palmas para frente. Dobre os braços sem balançar.',
'Tríceps na polia':'Polia alta com barra|Cotovelos colados ao corpo. Estenda os braços para baixo e volte até cerca de 90 graus.',
'Terra romeno com halteres':'Halteres|Joelhos levemente dobrados. Leve o quadril para trás com os halteres rentes às pernas e a coluna neutra. Suba contraindo os glúteos.',
'Elevação pélvica':'Banco com barra acolchoada, ou máquina de elevação pélvica|Parte alta das costas no apoio, pés no chão. Suba o quadril até alinhar com o tronco, contraia e desça.',
'Flexora':'Mesa ou cadeira flexora|Alinhe o joelho ao eixo da máquina. Dobre as pernas sem impulso e volte devagar.',
'Cadeira abdutora':'Cadeira abdutora|Sentado, apoios por fora dos joelhos. Abra as pernas, pause e feche controlando.',
'Panturrilha sentado':'Máquina de panturrilha sentado|Apoio sobre as coxas, ponta dos pés na base. Desça os calcanhares, pause e suba.',
'Dead bug (por lado)':'Colchonete|De costas, braços para o teto, quadril e joelhos a 90 graus. Estenda um braço e a perna oposta sem tirar a lombar do chão. Alterne.',
'Supino inclinado halteres':'Banco inclinado e halteres|Banco a cerca de 30 graus. Desça os halteres ao lado do peito e empurre para cima.',
'Remada apoiada':'Máquina de remada com apoio no peito|Peito no apoio. Puxe levando os cotovelos para trás e volte esticando os braços.',
'Puxada pegada neutra':'Polia alta com triângulo ou pegador neutro|Palmas uma de frente para a outra. Puxe até o peito, ombros longe das orelhas.',
'Crucifixo máquina':'Máquina crucifixo (peck deck)|Cotovelos levemente dobrados. Junte os braços à frente e abra só até onde for confortável.',
'Face pull':'Polia alta com corda|Puxe a corda em direção ao rosto, abrindo as mãos, cotovelos altos. Volte devagar.',
'Rosca martelo':'Halteres|Palmas voltadas uma para a outra. Dobre os braços com os cotovelos parados.',
'Tríceps corda':'Polia alta com corda|Cotovelos junto ao corpo. Estenda, abrindo a corda no final, e volte controlando.',
'Agachamento Smith ou goblet':'Barra guiada (Smith) ou halter|No Smith, barra no alto das costas e pés um pouco à frente. Desça mantendo a coluna neutra e suba.',
'Passada estática (por perna)':'Peso do corpo ou halteres|Um pé à frente e outro atrás. Desça o joelho de trás em direção ao chão e suba sem tirar os pés do lugar.',
'Elevação pélvica (leve)':'Banco com barra acolchoada, ou máquina de elevação pélvica|Mesmo movimento de quarta, com menos carga: suba o quadril, contraia os glúteos e desça.',
'Step-up (por perna)':'Banco baixo ou step|Pé inteiro sobre o banco. Suba empurrando com essa perna e desça devagar.',
'Coice na polia (por perna)':'Polia baixa com tornozeleira|Tronco levemente inclinado e mãos apoiadas. Leve a perna para trás sem arquear a lombar.',
'Panturrilha no leg press':'Máquina leg press|Ponta dos pés na borda de baixo, travas de segurança posicionadas. Empurre só com os tornozelos, sem destravar os joelhos.'};
const info=n=>{const[a,t]=(I[n]||TODOS[n]||'Escolha na academia|Peça orientação ao professor.').split('|');return`<details><summary>Detalhes</summary><p><b>Aparelho:</b> ${a}</p><p><b>Como fazer:</b> ${t}</p><p><a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent('como fazer '+n.replace(/ \(.*\)/,'')+' musculação')}" target="_blank" rel="noopener noreferrer">Ver imagens do exercício</a></p></details>`};
const PADRAO=W;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const today=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const br=d=>d.split('-').reverse().join('/');
let logs={},day=Math.min(Math.max(new Date().getDay()-1,0),4),date=today(),hist=false,drafts={},ready=false,msg='';
const key=()=>date+'_'+day;
const sum=a=>({r:a.reduce((t,s)=>t+(+s.r||0),0),k:Math.max(0,...a.map(s=>+s.k||0)),n:a.length});
function diff(n,o,u){const d=Math.round((n-o)*10)/10;return d>0?`<span class="up">▲ ${d} ${u} a mais</span>`:d<0?`<span class="dn">▼ ${-d} ${u} a menos</span>`:`<span class="mu">mesmo total de ${u}</span>`}
function prev(d,dt){return Object.values(logs).filter(l=>l.day==d&&l.date<dt).sort((a,b)=>b.date.localeCompare(a.date))}
function last(name,list){for(const l of list)if(l.ex[name])return{date:l.date,sets:l.ex[name]}}
function compare(sets,p){if(!p)return'<small>Primeiro registro: esta é sua base.</small>';const a=sum(sets),b=sum(p.sets);return`<small>Comparado com ${br(p.date)}:</small><br>${diff(a.r,b.r,'reps')}<br>${diff(a.k,b.k,'kg na maior carga')}${a.n!=b.n?`<br><small>Séries: ${a.n} agora, ${b.n} antes</small>`:''}`}
function render(){
if(!ready)return;
document.querySelectorAll('[data-p]').forEach(b=>b.className=b.dataset.p==(hist?'hist':page||'treino')?'on':'');
$('#tabs').hidden=hist||!!page;
$('#tabs').innerHTML=W.map((w,i)=>`<button data-d="${i}" class="${!hist&&i==day?'on':''}">${w[0]}</button>`).join('');
if(page){document.querySelectorAll('#tabs button').forEach(b=>b.className='');page=='graf'?graficos():editor();return}
if(hist){const all=Object.values(logs).sort((a,b)=>b.date.localeCompare(a.date));
$('#view').innerHTML=(all.map((l,i)=>{const ex=Object.entries(l.ex),n=ex.reduce((t,x)=>t+x[1].length,0),sem=new Date(l.date+'T12:00').toLocaleDateString('pt-BR',{weekday:'long'});
return`<details class="dia" ${i?'':'open'}><summary><h2>${esc(W[l.day][1])}</h2><small>${sem}, ${br(l.date)}. Exercícios: ${ex.length}, séries: ${n}</small></summary>${ex.map(([nome,s])=>{const p=last(nome,prev(l.day,l.date));
return`<div class="ex"><b>${esc(nome)}</b><ul>${s.map(x=>`<li><strong>${esc(x.k||0)} kg</strong><span>${esc(x.r)} reps</span></li>`).join('')}</ul>${p?`<div>${compare(s,p)}</div>`:''}</div>`}).join('')}</details>`}).join('')||'<section>Nenhum treino salvo ainda. Escolha um dia, anote as séries e toque em Salvar treino.</section>')+'<section><h2>Backup</h2><p><button id="exp">Baixar backup</button></p><label>Restaurar backup<br><input type="file" id="imp" accept=".json"></label></section>';return}
const cur=drafts[key()]||logs[key()]?.ex||{},before=prev(day,date);
$('#view').innerHTML=`<h2>${esc(W[day][1])}</h2><label>Data do treino <input type="date" id="dt" value="${date}"></label>`+W[day][2].split('|').map(e=>{const[n,q,r]=e.split(':'),p=last(n,before),s=cur[n]||[],done=logs[key()]?.ex[n];
return`<section data-n="${esc(n)}"><h2>${esc(n)}</h2><small>${esc(q)} séries de ${esc(r)}</small>${info(n)}<div class="h"><span></span><span>Carga (kg)</span><span>Repetições</span></div>${Array.from({length:+q},(_,i)=>`<div class="s"><small>Série ${i+1}</small><input inputmode="decimal" aria-label="Carga em kg" placeholder="${p?.sets[i]?esc(p.sets[i].k||0):''} kg" value="${esc(s[i]?.k??'')}"><input inputmode="numeric" aria-label="Repetições" placeholder="${p?.sets[i]?esc(p.sets[i].r):''} reps" value="${esc(s[i]?.r??'')}"></div>`).join('')}<p>${done?compare(done,p):p?`<small>Última vez (${br(p.date)}): ${sum(p.sets).r} reps no total, até ${sum(p.sets).k} kg</small>`:''}</p></section>`}).join('')+`<button id="save">Salvar treino</button><p id="msg" role="status">${msg}</p>`}
function collect(){const o={};document.querySelectorAll('section[data-n]').forEach(s=>{const a=[...s.querySelectorAll('.s')].map(r=>{const[k,p]=r.querySelectorAll('input');return{k:k.value.trim().replace(',','.'),r:p.value.trim()}});if(a.some(x=>x.k||x.r))o[s.dataset.n]=a});return o}
document.addEventListener('input',e=>{if(e.target.closest('section[data-n] .s')){drafts[key()]=collect();msg='';$('#msg').textContent=''}});
document.addEventListener('change',e=>{if(e.target.id=='dt'){date=e.target.value||today();msg='';render()}});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.p){const v=b.dataset.p;hist=v=='hist';page=v=='graf'||v=='plano'?v:'';ed=null;msg='';render();scrollTo(0,0);return}
if('d'in b.dataset||'h'in b.dataset)page='';
if('d'in b.dataset){day=+b.dataset.d;hist=false;msg='';render()}
else if('h'in b.dataset){hist=true;render()}
else if(b.id=='save'&&ready){const ex={};for(const[n,a]of Object.entries(collect())){const f=a.filter(x=>+x.r>0);if(f.length)ex[n]=f}
if(!Object.keys(ex).length){$('#msg').textContent='Anote as repetições de pelo menos uma série.';return}
const k=key(),doc={date,day,ex};b.disabled=true;
try{await put([doc]);
logs[k]=doc;delete drafts[k];msg='Treino salvo.';render()}
catch(err){b.disabled=false;$('#msg').textContent='Não foi possível salvar. Verifique a internet e tente de novo.'}}});
function login(){$('h1').textContent='Meu Treino';nome='';$('#out').hidden=$('#mais').hidden=true;page='';ed=null;W=PADRAO;ready=false;logs={};drafts={};$('#tabs').innerHTML='';$('#st').textContent='Entre para ver seus treinos.';
$('#view').innerHTML='<section><form id="login"><p><label>E-mail<br><input id="em" type="email" autocomplete="username" required></label></p><p><label>Senha<br><input id="pw" type="password" autocomplete="current-password" required></label></p><button id="save">Entrar</button></form></section>'}
async function load(){$('#view').innerHTML='';$('#st').textContent='Carregando seu histórico…';const all={};
for(let i=0;;i+=500){const{data,error}=await sb.from('treinos').select('data,dia,ex').order('data').order('dia').range(i,i+499);
if(error){$('#st').textContent='Não foi possível carregar. Verifique a internet e atualize a página.';return}
data.forEach(x=>all[x.data+'_'+x.dia]={date:x.data,day:x.dia,ex:x.ex});if(data.length<500)break}
const p=await sb.from('planos').select('dias').maybeSingle();
if(p.error){$('#st').textContent='Não foi possível carregar seu treino. Confira a internet e se a tabela planos foi criada.';return}
W=p.data?p.data.dias:PADRAO;logs=all;ready=true;
const u=(await sb.auth.getSession()).data.session.user;nome=u.user_metadata.nome||u.email.split(/[@._]/)[0].replace(/^./,x=>x.toUpperCase());saudar();$('#out').hidden=$('#mais').hidden=false;$('#st').textContent='Histórico salvo na nuvem.';render()}
document.addEventListener('submit',async e=>{e.preventDefault();$('#st').textContent='Entrando…';
const{error}=await sb.auth.signInWithPassword({email:$('#em').value.trim(),password:$('#pw').value});
if(error)$('#st').textContent='Não foi possível entrar. Confira e-mail, senha e internet.';else load()});
document.addEventListener('click',async e=>{if(e.target.id=='out'){await sb.auth.signOut();hist=false;login()}});
sb.auth.getSession().then(({data})=>data.session?load():login());

// Backup: baixar e restaurar o histórico
document.addEventListener('click',e=>{if(e.target.id!='exp')return;
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(logs)],{type:'application/json'}));a.download='treino-backup-'+today()+'.json';a.click()});
document.addEventListener('change',async e=>{if(e.target.id!='imp'||!e.target.files[0])return;
try{const data=JSON.parse(await e.target.files[0].text()),ok={};
for(const l of Object.values(data))if(/^\d{4}-\d\d-\d\d$/.test(l.date)&&W[l.day]&&Object.values(l.ex).every(Array.isArray))ok[l.date+'_'+l.day]=l;
if(!Object.keys(ok).length)throw 0;
await put(Object.values(ok));Object.assign(logs,ok);render();$('#st').textContent='Backup restaurado.'}
catch(err){$('#st').textContent='Não foi possível restaurar. Escolha um arquivo de backup deste app.'}});


// Meu treino: cada usuário tem o seu, salvo na tabela planos
function editor(){ed=ed||W.map(w=>({nome:w[0],titulo:w[1],ex:w[2].split('|').filter(Boolean).map(e=>e.split(':'))}));
const d=ed[edDay];
$('#view').innerHTML=`<section><label>Seu nome<br><input id="nome" maxlength="30" value="${esc(nome)}"></label> <button id="sn">Salvar nome</button><p id="nm" role="status"></p></section><h2>Meu treino</h2><label>Dia <select id="ed">${ed.map((x,i)=>`<option value="${i}" ${i==edDay?'selected':''}>${x.nome}</option>`).join('')}</select></label>
<p><label>Nome do treino<br><input id="tt" value="${esc(d.titulo)}"></label></p>`+d.ex.map((e,i)=>`<section class="x"><select class="pick" data-i="${i}" aria-label="Escolher da lista"><option value="">Escolher da lista…</option>${Object.entries(CAT).map(([g,l])=>`<optgroup label="${g}">${Object.keys(l).map(n=>`<option ${n==e[0]?'selected':''}>${n}</option>`).join('')}</optgroup>`).join('')}</select><input aria-label="Exercício" placeholder="Exercício" value="${esc(e[0])}"><div class="s"><input type="number" min="1" max="10" aria-label="Séries" placeholder="Sér." value="${esc(e[1])}"><input aria-label="Repetições" placeholder="Reps, ex.: 10-12" value="${esc(e[2])}"><button data-rm="${i}">Remover</button></div></section>`).join('')+`<p><button id="add">Adicionar exercício</button></p><button id="sp" class="pri">Salvar meu treino</button><p id="msg" role="status"></p>`}
function ler(){const d=ed[edDay];d.titulo=$('#tt').value;d.ex=[...document.querySelectorAll('.x')].map(s=>[...s.querySelectorAll('input')].map(i=>i.value.replace(/[:|]/g,' ').trim()))}
document.addEventListener('input',e=>{if(page=='plano'&&(e.target.id=='tt'||e.target.closest('.x')))ler()});
document.addEventListener('change',e=>{if(e.target.id=='ed'){edDay=+e.target.value;editor()}if(e.target.id=='gx'){gx=e.target.value;graficos()}});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||page!='plano'||!ready)return;
if(b.id=='add'){ed[edDay].ex.push(['','3','10-12']);editor()}
else if('rm'in b.dataset){ed[edDay].ex.splice(+b.dataset.rm,1);editor()}
else if(b.id=='sp'){const dias=[];
for(const d of ed){const ex=d.ex.filter(x=>x[0]),nomes=new Set(ex.map(x=>x[0]));
if(nomes.size<ex.length){$('#msg').textContent=d.nome+': há exercícios com o mesmo nome.';return}
dias.push([d.nome,d.titulo.trim()||'Treino',ex.map(x=>[x[0],Math.min(10,Math.max(1,parseInt(x[1])||3)),x[2]||'10-12'].join(':')).join('|')])}
b.disabled=true;const{error}=await sb.from('planos').upsert({dias},{onConflict:'user_id'});b.disabled=false;
if(!error){W=dias;drafts={}}
$('#msg').textContent=error?'Não foi possível salvar. Verifique a internet.':'Treino salvo.'}});

// Gráficos
function graf(t,pts){if(!pts.length)return'';const m=Math.max(1,...pts.map(p=>p[1])),w=320/Math.max(pts.length,6);
return`<section><h2>${t}</h2><svg viewBox="0 0 320 150" width="100%" role="img" aria-label="${t}">${pts.map((p,i)=>{const a=p[1]/m*105;return`<rect x="${i*w+w*.15}" y="${125-a}" width="${w*.7}" height="${a}" rx="6" fill="var(--ac)"/><text x="${i*w+w/2}" y="${119-a}" font-size="10" text-anchor="middle" fill="var(--tx)">${p[1]}</text><text x="${i*w+w/2}" y="140" font-size="9" text-anchor="middle" fill="var(--mu)">${p[0]}</text>`}).join('')}</svg></section>`}
const curto=d=>d.slice(8)+'/'+d.slice(5,7);
function graficos(){const all=Object.values(logs).sort((a,b)=>a.date.localeCompare(b.date)),datas=new Set(all.map(l=>l.date));
const seg=new Date(today()+'T12:00Z');seg.setUTCDate(seg.getUTCDate()-(seg.getUTCDay()+6)%7);
const sem=Array.from({length:8},(_,i)=>{const a=new Date(seg);a.setUTCDate(a.getUTCDate()-7*(7-i));const b=new Date(a);b.setUTCDate(b.getUTCDate()+7);const x=a.toISOString().slice(0,10),y=b.toISOString().slice(0,10);return[curto(x),[...datas].filter(d=>d>=x&&d<y).length]});
const nomes=[...new Set(all.flatMap(l=>Object.keys(l.ex)))].sort();if(!nomes.includes(gx))gx=nomes[0]||'';
const hs=all.filter(l=>l.ex[gx]).slice(-8);
$('#view').innerHTML=`<p>Dias treinados no total: <b>${datas.size}</b></p>`+graf('Dias por semana (últimas 8)',sem)+(gx?`<label>Exercício <select id="gx">${nomes.map(n=>`<option ${n==gx?'selected':''}>${esc(n)}</option>`).join('')}</select></label>`+graf('Maior carga (kg)',hs.map(l=>[curto(l.date),sum(l.ex[gx]).k]))+graf('Repetições no total',hs.map(l=>[curto(l.date),sum(l.ex[gx]).r])):'<p>Salve um treino para ver sua evolução.</p>')}

function saudar(){$('h1').textContent=nome?'Bom treino, '+nome+'!':'Bom treino!'}
document.addEventListener('click',async e=>{if(e.target.id!='sn')return;const v=$('#nome').value.trim();
const{error}=await sb.auth.updateUser({data:{nome:v}});if(!error){nome=v;saudar()}
$('#nm').textContent=error?'Não foi possível salvar. Verifique a internet.':'Nome salvo.'});

document.addEventListener('change',e=>{if(e.target.className=='pick'&&e.target.value){ed[edDay].ex[+e.target.dataset.i][0]=e.target.value;editor()}});
