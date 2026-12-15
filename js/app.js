
const burger=document.getElementById('burger'),panel=document.getElementById('panel');
if(burger){burger.addEventListener('click',()=>{const o=panel.classList.toggle('open');
burger.setAttribute('aria-expanded',o);});
panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{panel.classList.remove('open');
burger.setAttribute('aria-expanded','false');}));
addEventListener('keydown',e=>{if(e.key==='Escape'){panel.classList.remove('open');
burger.setAttribute('aria-expanded','false');}});}
const progress=document.getElementById('progress'),topbar=document.querySelector('.top'),toTop=document.getElementById('toTop');
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;
if(progress)progress.style.width=(max>0?scrollY/max*100:0)+'%';
if(topbar)topbar.classList.toggle('scrolled',scrollY>12);
if(toTop)toTop.classList.toggle('show',scrollY>650);}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(toTop)toTop.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const revealEls=document.querySelectorAll('section,.stats,.cls,.verdict-detail');
revealEls.forEach(el=>el.classList.add('reveal'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
revealEls.forEach(el=>io.observe(el));
document.querySelectorAll('[data-count]').forEach(el=>{const target=+el.dataset.count;
const cio=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;cio.disconnect();
const start=performance.now();const step=now=>{const t=Math.min(1,(now-start)/1100);
el.textContent=Math.round(target*(1-Math.pow(1-t,3))).toLocaleString();if(t<1)requestAnimationFrame(step);};
requestAnimationFrame(step);},{threshold:.5});cio.observe(el);});
const stage=document.getElementById('stage'),bubbles=document.getElementById('bubbles');
if(stage&&bubbles&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
for(let i=0;i<26;i++){const b=document.createElement('i');const size=4+Math.random()*13;
b.style.width=b.style.height=size+'px';b.style.left=(4+Math.random()*92)+'%';
b.style.animationDuration=(6+Math.random()*8)+'s';b.style.animationDelay=(-Math.random()*10)+'s';
bubbles.appendChild(b);}
const art=stage.querySelector('.heroart');
stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();
const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
stage.style.transform=`perspective(1100px) rotateY(${x*4}deg) rotateX(${-y*4}deg)`;
if(art)art.style.transform=`scale(1.06) translate(${-x*12}px,${-y*12}px)`;});
stage.addEventListener('pointerleave',()=>{stage.style.transform='';if(art)art.style.transform='';});
stage.addEventListener('pointerdown',()=>{stage.animate([{filter:'brightness(1.22)'},{filter:'brightness(1)'}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)'});});}
const verdictDetail=document.getElementById('verdictDetail'),clsCards=[...document.querySelectorAll('.cls')];
function showVerdict(card){if(!verdictDetail||!card)return;
clsCards.forEach(c=>{c.classList.toggle('selected',c===card);c.setAttribute('aria-pressed',c===card);});
const count=card.dataset.supply,share=(parseInt(count.replace(/,/g,''))/3333*100).toFixed(1);
verdictDetail.innerHTML=`<div><span>Selected verdict</span><h3>${card.dataset.name}</h3><p>${card.dataset.desc}</p></div>
<div><span>Supply</span><strong>${count}</strong></div><div><span>Share</span><strong>${share}%</strong></div>
<div><span>Status</span><strong>Unminted</strong></div>`;}
clsCards.forEach(card=>{card.addEventListener('click',()=>showVerdict(card));
card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showVerdict(card);}});});
if(clsCards.length)showVerdict(clsCards[2]||clsCards[0]);
document.querySelectorAll('.faq details').forEach(d=>d.addEventListener('toggle',()=>{
if(d.open)document.querySelectorAll('.faq details').forEach(o=>{if(o!==d)o.open=false;});}));
function validSolana(addr){if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr))return false;
const alpha='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';let bytes=[0];
for(const ch of addr){let carry=alpha.indexOf(ch);for(let i=0;i<bytes.length;i++){carry+=bytes[i]*58;bytes[i]=carry&255;carry>>=8;}
while(carry){bytes.push(carry&255);carry>>=8;}}
let zeros=0;while(addr[zeros]==='1')zeros++;return bytes.length+zeros===32||(zeros===32&&addr.length===32);}
async function copyText(text,btn){try{await navigator.clipboard.writeText(text);btn.textContent='Copied';
setTimeout(()=>btn.textContent='Copy Summary',1600);}catch(e){btn.textContent='Copy blocked';}}
// deterministic preview hash
function hashStr(s){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);
h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677);}
h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
return (h2>>>0)*4294967296+(h1>>>0);}
const CLASSES=[['Dormant',1666],['Bloomed',999],['Overgrown',555],['Mutant',113]];
function classOf(serial){let acc=0;for(const[n,c]of CLASSES){acc+=c;if(serial<=acc)return n;}return 'Mutant';}
const checker=document.getElementById('checker');
if(checker){checker.addEventListener('submit',e=>{e.preventDefault();
const addr=document.getElementById('addr').value.trim();
const out=document.getElementById('checkResult');
if(!validSolana(addr)){out.className='result show';
out.innerHTML='<b>Address not recognised.</b><p class="note" style="color:#b9b4cc">Paste a Solana wallet address, 32 to 44 base58 characters.</p>';return;}
const h=hashStr(addr);const serial=1+Math.floor(h%3333);const cls=classOf(serial);
const culture=1+Math.floor((h/3333)%365);const power=1+Math.floor((h/7)%100);
out.className='result show';
out.innerHTML=`<b>Specimen Nº ${serial.toLocaleString()}</b>
<div class="row"><span>Verdict class</span><strong>${cls}</strong></div>
<div class="row"><span>Culture</span><strong>Nº ${culture}</strong></div>
<div class="row"><span>Growth power</span><strong>${power} / 100</strong></div>
<div class="meter"><i style="width:${power}%"></i></div>
<div class="actions"><button class="mini-btn" type="button" id="copyCheck">Copy Summary</button></div>
<p class="note" style="color:#b9b4cc">Preview reading only. No seat promised. Holder snapshot decides free WL allocation.</p>`;
document.getElementById('copyCheck').onclick=e=>copyText(
`AgentLabs Solana preview: Specimen Nº ${serial}, ${cls}, Culture Nº ${culture}, growth power ${power}/100. No seat promised. agentlabs.fun`,e.currentTarget);});}
// registry
const regBody=document.getElementById('regBody');
if(regBody){let page=0;const PER=25;let rows=[];
for(let i=1;i<=3333;i++)rows.push(i);
const q=document.getElementById('regQ'),fc=document.getElementById('regClass'),fs=document.getElementById('regSort'),fp=document.getElementById('regPower');
const powerOf=i=>1+Math.floor(hashStr('s'+i)%100);
function filtered(){let r=rows.filter(i=>(!q.value||String(i).includes(q.value.trim()))&&
(fc.value==='All'||classOf(i)===fc.value)&&powerOf(i)>=+fp.value);
if(fs.value==='power')r=r.slice().sort((a,b)=>(hashStr('s'+b)%100)-(hashStr('s'+a)%100));
if(fs.value==='desc')r=r.slice().reverse();return r;}
function render(){const r=filtered();const pages=Math.max(1,Math.ceil(r.length/PER));
page=Math.min(page,pages-1);const slice=r.slice(page*PER,page*PER+PER);
regBody.innerHTML=slice.map(i=>`<tr><td>Nº ${i.toLocaleString()}</td><td>${classOf(i)}</td>
<td>Culture Nº ${1+Math.floor((hashStr('s'+i)/3333)%365)}</td>
<td class="powercell">${powerOf(i)} / 100<div class="powerbar"><i style="width:${powerOf(i)}%"></i></div></td>
<td>Unminted</td></tr>`).join('')||'<tr><td colspan="5">No specimen matches.</td></tr>';
const jump=document.getElementById('regJump');if(jump)jump.value=page+1;
document.getElementById('regInfo').textContent=`${r.length.toLocaleString()} specimens · page ${page+1} of ${pages}`;}
[q,fc,fs,fp].forEach(el=>el.addEventListener('input',()=>{page=0;
document.getElementById('regPowerVal').textContent=fp.value;render();}));
document.getElementById('regGo').onclick=()=>{page=Math.max(0,(parseInt(document.getElementById('regJump').value)||1)-1);render();};
document.getElementById('regCsv').onclick=()=>{const r=filtered();
const csv='serial,verdict,culture,power,status\n'+r.map(i=>[i,classOf(i),1+Math.floor((hashStr('s'+i)/3333)%365),powerOf(i),'Unminted'].join(',')).join('\n');
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
a.download='agentlabs-registry.csv';a.click();URL.revokeObjectURL(a.href);};
document.getElementById('regPrev').onclick=()=>{page=Math.max(0,page-1);render();};
document.getElementById('regNext').onclick=()=>{page++;render();};render();}
// WL calculator
const calc=document.getElementById('wlCalc');
if(calc){const run=()=>{const bal=parseFloat(document.getElementById('wlBal').value)||0;
const thr=parseFloat(document.getElementById('wlThr').value)||0;
const out=document.getElementById('wlOut');out.className='result show';
const pct=thr>0?Math.min(100,bal/thr*100):0;
out.innerHTML=thr>0?`<b>${bal>=thr?'Eligible at snapshot':'Below threshold'}</b>
<div class="row"><span>Balance entered</span><strong>${bal.toLocaleString()} $LAB</strong></div>
<div class="row"><span>Threshold entered</span><strong>${thr.toLocaleString()} $LAB</strong></div>
<div class="row"><span>Progress</span><strong>${pct.toFixed(1)}%</strong></div>
<div class="meter"><i style="width:${pct}%"></i></div>
<p class="note" style="color:#b9b4cc">Planning arithmetic only. Threshold stays TBD until announced.</p>`
:'<b>Threshold TBD.</b><p class="note" style="color:#b9b4cc">Enter a planning threshold to test eligibility arithmetic.</p>';};
calc.addEventListener('input',run);run();}
// swap imitation checker
const swapForm=document.getElementById('swapCheck');
if(swapForm){swapForm.addEventListener('submit',e=>{e.preventDefault();
const v=document.getElementById('swapAddr').value.trim();const out=document.getElementById('swapOut');
out.className='result show';
const valid=validSolana(v);
out.innerHTML=`<b>${valid?'Not official.':'Address invalid.'}</b>
<div class="row"><span>Format</span><strong>${valid?'Solana address':'Not Solana format'}</strong></div>
<div class="row"><span>Official $LAB</span><strong>Not Launched</strong></div>
<div class="actions"><button class="mini-btn" type="button" id="copySwap">Copy Summary</button></div>
<p class="note" style="color:#b9b4cc">No official pool exists yet. Any address claiming $LAB today is imitation: ${v.slice(0,24)}…</p>`;
document.getElementById('copySwap').onclick=e=>copyText(
`AgentLabs warning: $LAB has not launched. Address ${v} is not official. agentlabs.fun/swap`,e.currentTarget);});}
// seal countdown (preview clock)
const cd=document.getElementById('sealClock');
if(cd){const tick=()=>{const now=new Date();const next=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()+1));
let s=Math.floor((next-now)/1000);const h=String(Math.floor(s/3600)).padStart(2,'0'),
m=String(Math.floor(s%3600/60)).padStart(2,'0'),ss=String(s%60).padStart(2,'0');
cd.textContent=`${h}:${m}:${ss} UTC`;};tick();setInterval(tick,1000);}
