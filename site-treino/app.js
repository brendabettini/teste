const sb=window.supabase.createClient('https://bvrbxpifickxhtngqwfv.supabase.co','sb_publishable_Hom21Cy1NdesTeXy_ILK7g_ZOKcpacH');
const row=l=>({data:l.date,dia:l.day,ex:l.ex});
const put=list=>sb.from('treinos').upsert(list.map(row),{onConflict:'user_id,data,dia'}).then(r=>{if(r.error)throw r.error});
const W=[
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
const info=n=>{const[a,t]=I[n].split('|');return`<details><summary>Detalhes</summary><p><b>Aparelho:</b> ${a}</p><p><b>Como fazer:</b> ${t}</p><p><a href="https://www.google.com/search?tbm=isch&q=${encodeURIComponent('como fazer '+n.replace(/ \(.*\)/,'')+' musculação')}" target="_blank" rel="noopener noreferrer">Ver imagens do exercício</a></p></details>`};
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
$('#tabs').innerHTML=W.map((w,i)=>`<button data-d="${i}" class="${!hist&&i==day?'on':''}">${w[0]}</button>`).join('')+`<button data-h class="${hist?'on':''}">Histórico</button>`;
if(hist){const all=Object.values(logs).sort((a,b)=>b.date.localeCompare(a.date));
$('#view').innerHTML='<section><button id="exp">Baixar backup</button> <button id="out">Sair</button><p><label>Restaurar backup: <input type="file" id="imp" accept=".json"></label></p></section>'+(all.map(l=>`<section><h2>${br(l.date)}: ${W[l.day][1]}</h2>${Object.entries(l.ex).map(([n,s])=>`<p><b>${esc(n)}</b><br>${s.map(x=>`${esc(x.k||0)} kg × ${esc(x.r)}`).join(', ')}<br>${compare(s,last(n,prev(l.day,l.date)))}</p>`).join('')}</section>`).join('')||'<section>Nenhum treino salvo ainda. Escolha um dia, anote as séries e toque em Salvar treino.</section>');return}
const cur=drafts[key()]||logs[key()]?.ex||{},before=prev(day,date);
$('#view').innerHTML=`<h2>${W[day][1]}</h2><label>Data do treino <input type="date" id="dt" value="${date}"></label>`+W[day][2].split('|').map(e=>{const[n,q,r]=e.split(':'),p=last(n,before),s=cur[n]||[],done=logs[key()]?.ex[n];
return`<section data-n="${n}"><h2>${n}</h2><small>${q} séries de ${r}</small>${info(n)}${Array.from({length:+q},(_,i)=>`<div class="s"><small>Série ${i+1}</small><input inputmode="decimal" aria-label="Carga em kg" placeholder="${p?.sets[i]?esc(p.sets[i].k||0):''} kg" value="${esc(s[i]?.k??'')}"><input inputmode="numeric" aria-label="Repetições" placeholder="${p?.sets[i]?esc(p.sets[i].r):''} reps" value="${esc(s[i]?.r??'')}"></div>`).join('')}<p>${done?compare(done,p):p?`<small>Última vez (${br(p.date)}): ${sum(p.sets).r} reps no total, até ${sum(p.sets).k} kg</small>`:''}</p></section>`}).join('')+`<button id="save">Salvar treino</button><p id="msg" role="status">${msg}</p>`}
function collect(){const o={};document.querySelectorAll('section[data-n]').forEach(s=>{const a=[...s.querySelectorAll('.s')].map(r=>{const[k,p]=r.querySelectorAll('input');return{k:k.value.trim().replace(',','.'),r:p.value.trim()}});if(a.some(x=>x.k||x.r))o[s.dataset.n]=a});return o}
document.addEventListener('input',e=>{if(e.target.closest('.s')){drafts[key()]=collect();msg='';$('#msg').textContent=''}});
document.addEventListener('change',e=>{if(e.target.id=='dt'){date=e.target.value||today();msg='';render()}});
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
if('d'in b.dataset){day=+b.dataset.d;hist=false;msg='';render()}
else if('h'in b.dataset){hist=true;render()}
else if(b.id=='save'&&ready){const ex={};for(const[n,a]of Object.entries(collect())){const f=a.filter(x=>+x.r>0);if(f.length)ex[n]=f}
if(!Object.keys(ex).length){$('#msg').textContent='Anote as repetições de pelo menos uma série.';return}
const k=key(),doc={date,day,ex};b.disabled=true;
try{await put([doc]);
logs[k]=doc;delete drafts[k];msg='Treino salvo.';render()}
catch(err){b.disabled=false;$('#msg').textContent='Não foi possível salvar. Verifique a internet e tente de novo.'}}});
function login(){ready=false;logs={};drafts={};$('#tabs').innerHTML='';$('#st').textContent='Entre para ver seus treinos.';
$('#view').innerHTML='<section><form id="login"><p><label>E-mail<br><input id="em" type="email" autocomplete="username" required></label></p><p><label>Senha<br><input id="pw" type="password" autocomplete="current-password" required></label></p><button id="save">Entrar</button></form></section>'}
async function load(){$('#view').innerHTML='';$('#st').textContent='Carregando seu histórico…';const all={};
for(let i=0;;i+=500){const{data,error}=await sb.from('treinos').select('data,dia,ex').order('data').order('dia').range(i,i+499);
if(error){$('#st').textContent='Não foi possível carregar. Verifique a internet e atualize a página.';return}
data.forEach(x=>all[x.data+'_'+x.dia]={date:x.data,day:x.dia,ex:x.ex});if(data.length<500)break}
logs=all;ready=true;$('#st').textContent='Histórico salvo na nuvem.';render()}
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

