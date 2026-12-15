
const burger=document.getElementById('burger'),panel=document.getElementById('panel');
if(burger){burger.addEventListener('click',()=>{const o=panel.classList.toggle('open');
burger.setAttribute('aria-expanded',o);});}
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
if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(addr)){out.className='result show';
out.innerHTML='<b>Address not recognised.</b><p class="note" style="color:#b9b4cc">Paste a Solana wallet address, 32 to 44 base58 characters.</p>';return;}
const h=hashStr(addr);const serial=1+Math.floor(h%3333);const cls=classOf(serial);
const culture=1+Math.floor((h/3333)%365);const power=1+Math.floor((h/7)%100);
out.className='result show';
out.innerHTML=`<b>Specimen Nº ${serial.toLocaleString()}</b>
<div class="row"><span>Verdict class</span><strong>${cls}</strong></div>
<div class="row"><span>Culture</span><strong>Nº ${culture}</strong></div>
<div class="row"><span>Growth power</span><strong>${power} / 100</strong></div>
<p class="note" style="color:#b9b4cc">Preview reading only. No seat promised. Holder snapshot decides free WL allocation.</p>`;});}
// registry
const regBody=document.getElementById('regBody');
if(regBody){let page=0;const PER=25;let rows=[];
for(let i=1;i<=3333;i++)rows.push(i);
const q=document.getElementById('regQ'),fc=document.getElementById('regClass'),fs=document.getElementById('regSort');
function filtered(){let r=rows.filter(i=>(!q.value||String(i).includes(q.value.trim()))&&
(fc.value==='All'||classOf(i)===fc.value));
if(fs.value==='power')r=r.slice().sort((a,b)=>(hashStr('s'+b)%100)-(hashStr('s'+a)%100));
if(fs.value==='desc')r=r.slice().reverse();return r;}
function render(){const r=filtered();const pages=Math.max(1,Math.ceil(r.length/PER));
page=Math.min(page,pages-1);const slice=r.slice(page*PER,page*PER+PER);
regBody.innerHTML=slice.map(i=>`<tr><td>Nº ${i.toLocaleString()}</td><td>${classOf(i)}</td>
<td>Culture Nº ${1+Math.floor((hashStr('s'+i)/3333)%365)}</td><td>${1+Math.floor(hashStr('s'+i)%100)}</td>
<td>Unminted</td></tr>`).join('')||'<tr><td colspan="5">No specimen matches.</td></tr>';
document.getElementById('regInfo').textContent=`${r.length.toLocaleString()} specimens · page ${page+1} of ${pages}`;}
[q,fc,fs].forEach(el=>el.addEventListener('input',()=>{page=0;render();}));
document.getElementById('regPrev').onclick=()=>{page=Math.max(0,page-1);render();};
document.getElementById('regNext').onclick=()=>{page++;render();};render();}
// WL calculator
const calc=document.getElementById('wlCalc');
if(calc){const run=()=>{const bal=parseFloat(document.getElementById('wlBal').value)||0;
const thr=parseFloat(document.getElementById('wlThr').value)||0;
const out=document.getElementById('wlOut');out.className='result show';
out.innerHTML=thr>0?`<b>${bal>=thr?'Eligible at snapshot':'Below threshold'}</b>
<div class="row"><span>Balance entered</span><strong>${bal.toLocaleString()} $LAB</strong></div>
<div class="row"><span>Threshold entered</span><strong>${thr.toLocaleString()} $LAB</strong></div>
<p class="note" style="color:#b9b4cc">Planning arithmetic only. Threshold stays TBD until announced.</p>`
:'<b>Threshold TBD.</b><p class="note" style="color:#b9b4cc">Enter a planning threshold to test eligibility arithmetic.</p>';};
calc.addEventListener('input',run);run();}
// swap imitation checker
const swapForm=document.getElementById('swapCheck');
if(swapForm){swapForm.addEventListener('submit',e=>{e.preventDefault();
const v=document.getElementById('swapAddr').value.trim();const out=document.getElementById('swapOut');
out.className='result show';
out.innerHTML=`<b>Not official.</b><p class="note" style="color:#b9b4cc">$LAB has not launched and no official pool exists yet. Any address claiming $LAB today is imitation: ${v.slice(0,24)}…</p>`;});}
// seal countdown (preview clock)
const cd=document.getElementById('sealClock');
if(cd){const tick=()=>{const now=new Date();const next=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()+1));
let s=Math.floor((next-now)/1000);const h=String(Math.floor(s/3600)).padStart(2,'0'),
m=String(Math.floor(s%3600/60)).padStart(2,'0'),ss=String(s%60).padStart(2,'0');
cd.textContent=`${h}:${m}:${ss} UTC`;};tick();setInterval(tick,1000);}
