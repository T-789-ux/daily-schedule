"use strict";
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const DN=['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'],DS=['อา','จ','อ','พ','พฤ','ศ','ส'];
const MN=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const CAT={work:['งาน/เรียน','M4 8h16v11H4zM9 8V5h6v3M4 13h16'],food:['กินข้าว','M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 6-3 10h3'],body:['สุขภาพ','M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z'],home:['บ้าน/ธุระ','M4 11l8-7 8 7v9H4zM10 20v-6h4v6'],fun:['พักผ่อน','M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1a2.500 2.500 0 0 1 0 5h-1M9 3v3M13 3v3'],sleep:['นอน','M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10z']};
const icon=c=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${(CAT[c]||CAT.work)[1]}"/></svg>`;
const WD=[1,2,3,4,5],WE=[0,6];
const CASUAL={n:'สบายๆ ทั้งสัปดาห์',s:'จันทร์ถึงอาทิตย์ไม่ซ้ำกัน มีเวลาว่างเยอะ',d:[0,1,2,3,4,5,6],
 w:{1:'เริ่มสัปดาห์เบาๆ เย็นเดินเล่น ค่ำฟังเพลง',2:'ออกกำลังกายเบาๆ แล้วดูซีรีส์',3:'เปลี่ยนที่นั่งไปคาเฟ่ ค่ำอ่านหนังสือ',4:'ยืดเส้นตอนเย็น ค่ำทำงานอดิเรก',5:'เลิกเร็ว เย็นเจอเพื่อน',6:'ตื่นสาย ออกไปเที่ยว ค่ำดูหนัง',0:'งานบ้านนิดหน่อย พัก แล้วเตรียมสัปดาห์ใหม่'},
 i:'ตื่นสบายๆ มื้อเช้า|480|540|food|12345;งานหรือเรียน|600|720|work|12345;มื้อเที่ยง|720|780|food|0123456;งานหรือเรียนช่วงบ่าย|810|960|work|124;ไปนั่งทำงานที่คาเฟ่|810|960|work|3;งานหรือเรียนช่วงบ่าย|810|900|work|5;เดินเล่น|1020|1065|body|1;ออกกำลังกายเบาๆ|1020|1065|body|2;ยืดเส้น โยคะ|1020|1065|body|4;มื้อเย็น|1110|1170|food|012346;เจอเพื่อน มื้อเย็นนอกบ้าน|1080|1260|fun|5;ฟังเพลง พักผ่อน|1230|1320|fun|1;ดูซีรีส์|1230|1320|fun|2;อ่านหนังสือ|1230|1320|fun|3;งานอดิเรก|1200|1320|fun|4;ตื่นสาย มื้อเช้า|540|600|food|06;ออกไปเที่ยว เดินตลาด|840|1020|fun|6;ดูหนัง|1200|1320|fun|6;งานบ้านนิดหน่อย|630|690|home|0;พักผ่อน งีบ|840|960|fun|0;เดินเล่น|1020|1065|body|0;เตรียมสัปดาห์ใหม่|1200|1230|home|0;นอน|1380|450|sleep|01234;นอน|1410|510|sleep|56'};
const TPL=[CASUAL,
 {n:'วันทำงาน',s:'ตื่น 06:00 ทำงาน 09:00–18:00 นอน 22:30',d:WD,i:'ตื่นนอน อาบน้ำ|360|405|home;มื้อเช้า|405|435|food;เดินทางไปทำงาน|450|540|home;ทำงานช่วงเช้า|540|720|work;มื้อเที่ยง|720|780|food;ทำงานช่วงบ่าย|780|1080|work;เดินทางกลับ|1080|1140|home;มื้อเย็น|1140|1185|food;ออกกำลังกาย|1200|1240|body;เวลาของตัวเอง|1260|1350|fun;นอน|1350|360|sleep'},
 {n:'วันเรียน',s:'ตื่น 06:00 เรียน 08:00–16:00 นอน 22:00',d:WD,i:'ตื่นนอน อาบน้ำ|360|390|home;มื้อเช้า|390|420|food;เดินทางไปเรียน|420|480|home;เรียนช่วงเช้า|480|720|work;มื้อเที่ยง|720|780|food;เรียนช่วงบ่าย|780|960|work;ออกกำลังกาย|990|1050|body;มื้อเย็น|1080|1125|food;ทำการบ้าน อ่านหนังสือ|1140|1230|work;พักผ่อน|1230|1320|fun;นอน|1320|360|sleep'},
 {n:'วันหยุด',s:'ตื่น 08:00 งานบ้านช่วงเช้า บ่ายว่าง นอน 23:00',d:WE,i:'ตื่นนอน มื้อเช้า|480|540|food;งานบ้าน ซักผ้า|570|690|home;มื้อเที่ยง|720|780|food;เวลาของตัวเอง|840|1020|fun;ออกกำลังกาย|1020|1080|body;มื้อเย็น|1110|1170|food;วางแผนวันถัดไป|1260|1290|work;นอน|1380|480|sleep'}];
const p2=n=>String(n).padStart(2,'0'),hm=m=>p2(Math.floor(m/60)%24)+':'+p2(m%60),mins=v=>{const a=/^(\d\d):(\d\d)/.exec(v);return a?a[1]*60+ +a[2]:null};
const key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),dt=k=>{const a=k.split('-');return new Date(+a[0],a[1]-1,+a[2])},shift=(k,n)=>{const d=dt(k);d.setDate(d.getDate()+n);return key(d)};
const len=x=>(x.end-x.start+1440)%1440,span=m=>[m>=60?Math.floor(m/60)+' ชม.':'',m%60?m%60+' นาที':''].filter(Boolean).join(' ')||'0 นาที';
const nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()},tk=()=>key(new Date());
let busy=false,sel=tk(),last=sel,items=[],marks={},ready=false,store,edit=null,undoFn,tm,slow;
const mk=k=>({done:{},skip:{},...marks[k]});
const on=k=>{const w=dt(k).getDay();return items.filter(x=>x.date?x.date===k:(x.days||[]).includes(w)&&(!x.from||x.from<=k)&&(!x.until||x.until>=k)).sort((a,b)=>a.start-b.start||len(a)-len(b))};
const live=k=>{const s=mk(k).skip;return on(k).filter(x=>!s[x.id])};
const sunday=k=>shift(k,-dt(k).getDay());
const say=t=>{$('state').hidden=!t;$('state').textContent=t||''};

/* ---------- storage: this device only ---------- */
function localStore(){
 let d={items:{},marks:{}},cb;try{d=JSON.parse(localStorage.getItem('daily-schedule'))||d}catch{}
 const push=()=>{let ok=true;try{localStorage.setItem('daily-schedule',JSON.stringify(d))}catch{ok=false}cb();if(!ok)throw Error('full')};
 return{start(i,m){cb=()=>{i(Object.entries(d.items).map(([id,x])=>({...x,id})));m({...d.marks})};cb()},week(){},
  async put(id,x){d.items[id]=x;push()},async del(id){delete d.items[id];push()},
  marks:()=>d.marks,async setDay(k,m){d.marks[k]=m;push()},
  async mark(k,f,id,v){const o=d.marks[k]??={date:k,done:{},skip:{}};o[f]={...o[f],[id]:v};push()}}}
const save=async p=>{try{await p;return true}catch(e){toast('บันทึกไม่สำเร็จ ลองอีกครั้ง');return false}};
function toast(t,u){clearTimeout(tm);$('tt').textContent=t;undoFn=u;$('undo').hidden=!u;$('toast').hidden=false;tm=setTimeout(()=>$('toast').hidden=true,u?7000:4000)}
$('undo').onclick=()=>{$('toast').hidden=true;undoFn?.()};
const newId=()=>'a'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const body=x=>{const{id,...r}=x;return r};

/* ---------- drawing ---------- */
function current(){const n=nowM(),t=tk(),y=shift(t,-1);
 const c=live(t).filter(x=>n>=x.start&&n<x.start+len(x)).pop();if(c)return{x:c,k:t,left:c.start+len(c)-n};
 const o=live(y).filter(x=>n+1440<x.start+len(x)).pop();return o?{x:o,k:y,left:o.start+len(o)-1440-n}:null}
let cur=null,strip='';
const full=k=>{const d=dt(k);return`${d.getDate()} ${MN[d.getMonth()]} ${d.getFullYear()+543}`};
function drawWeek(){const t=tk(),W=$('week');if(t+sel===strip)return;const built=strip.startsWith(t);strip=t+sel;
 if(!built){const s0=shift(sunday(t),-28);let h='';
 for(let w=0;w<13;w++){h+='<div>';for(let i=0;i<7;i++){const k=shift(s0,w*7+i);h+=`<button type="button" data-k="w${k}" data-go="${k}" aria-pressed="${k===sel}" class="${k===t?'now':''}" aria-label="วัน${DN[i]} ${full(k)}">${DS[i]}<b>${dt(k).getDate()}</b></button>`}h+='</div>'}
 W.innerHTML=h}
 W.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===sel));
 const p=W.querySelector('[aria-pressed=true]')?.parentNode;if(p){const to=p.offsetLeft-W.offsetLeft;if(Math.abs(W.scrollLeft-to)>4)W.scrollTo({left:to,behavior:'instant'})}}
function render(){
 const fk=document.activeElement?.dataset?.k,t=tk(),d=dt(sel),isT=sel===t,n=nowM(),L=on(sel),A=live(sel),m=mk(sel);cur=isT&&ready?current():null;
 document.documentElement.dataset.dow=d.getDay();document.querySelector('[name=theme-color]').content=getComputedStyle(document.body).backgroundColor;
 $('h').textContent=isT?'วันนี้':sel===shift(t,1)?'พรุ่งนี้':sel===shift(t,-1)?'เมื่อวาน':'วัน'+DN[d.getDay()];
 $('date').textContent=(isT||/^(พ|เ)/.test($('h').textContent)?`วัน${DN[d.getDay()]} `:'')+full(sel);$('today').hidden=isT;drawWeek();
 $('now').hidden=!isT||!ready||!L.length&&!cur;
 if(!$('now').hidden){let nx=A.find(x=>x.start>n),w='';if(!nx){nx=live(shift(t,1))[0];w='พรุ่งนี้ '}
  $('now').className=cur?'':'free';$('m2').textContent=cur?cur.x.title:'ว่างอยู่';$('m3').hidden=$('bar').hidden=$('fin').hidden=!cur;
  if(cur){const ok=!!mk(cur.k).done[cur.x.id];$('m3').textContent=`เหลือ ${span(cur.left)} ถึง ${hm(cur.x.end)}`;$('bar').firstChild.style.width=(1-cur.left/len(cur.x))*100+'%';$('fin').setAttribute('aria-pressed',ok);$('fin').lastChild.textContent=ok?'เสร็จแล้ว':'ทำเสร็จแล้ว'}
  $('next').textContent=nx?`ต่อไป ${w}${hm(nx.start)} ${nx.title}`:''}
 const dn=A.filter(x=>m.done[x.id]).length;$('count').textContent=dn?`เสร็จ ${dn} จาก ${A.length}`:`${A.length} อย่าง`;
 $('lhead').hidden=!L.length;$('empty').hidden=!ready||!!L.length;
 let end=null,prev=null,h='';
 for(const x of L){const sk=m.skip[x.id],dne=!!m.done[x.id],id=esc(x.id);
  if(!sk&&end!==null&&x.start-end>=60)h+=`<li class="gap"><button type="button" data-k="g${end}" data-gap="${end},${x.start}" aria-label="เพิ่มกิจกรรมช่วงว่าง ${hm(end)}">ว่าง ${span(x.start-end)}</button></li>`;
  const ov=!sk&&end!==null&&x.start<end?prev:null;
  h+=`<li data-c="${esc(x.cat)}" class="${sk?'skip':''} ${dne?'done':''}"><button type="button" class="open" data-k="o${id}" data-id="${id}"><span class="ic">${icon(x.cat)}</span><span><b>${esc(x.title)}</b><small>${hm(x.start)} – ${hm(x.end)}</small>${x.note?`<small>${esc(x.note)}</small>`:''}${ov?`<small class="bad">เวลาซ้อนกับ ${esc(ov.title)}</small>`:''}</span></button>`+(sk?`<button type="button" data-k="s${id}" data-back="${id}">นำกลับ</button>`:`<button type="button" class="tick" data-k="t${id}" data-tick="${id}" aria-pressed="${dne}" aria-label="ทำ ${esc(x.title)} แล้ว"><span><svg class="i" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span></button>`)+'</li>';
  if(!sk){const e=x.start+len(x);if(end===null||e>end){end=e;prev=x}}}
 $('list').innerHTML=h;
 if(fk&&!document.querySelector('dialog[open]'))document.querySelector(`[data-k="${CSS.escape(fk)}"]`)?.focus({preventScroll:true})}
function go(k){const w=sunday(k)!==sunday(sel);sel=k;if(w&&ready)store.week();render()}
$('week').onclick=e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)};
$('today').onclick=()=>go(tk());
const page=n=>$('week').scrollBy({left:n*$('week').clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('wp').onclick=()=>page(-1);$('wn').onclick=()=>page(1);
$('fin').onclick=()=>{if(cur)save(store.mark(cur.k,'done',cur.x.id,!mk(cur.k).done[cur.x.id]))};
$('list').onclick=e=>{const b=e.target.closest('button');if(!b||!ready)return;const D=b.dataset;
 if(D.tick)save(store.mark(sel,'done',D.tick,!mk(sel).done[D.tick]));
 else if(D.back)save(store.mark(sel,'skip',D.back,false));
 else if(D.gap){const[a,z]=D.gap.split(',').map(Number);openForm(null,{start:a,end:Math.min(z,a+60)})}
 else if(D.id)openForm(items.find(x=>x.id===D.id))};

/* ---------- starter days ---------- */
const cards=TPL.map((t,i)=>`<button type="button" data-t="${i}"><b>${t.n}</b><span>${t.s}</span></button>`).join('');
$('tpl').innerHTML=$('tl').innerHTML=cards;
let pick=null;
const repeats=()=>items.filter(x=>x.days&&(!x.until||x.until>=tk())),taken=d=>repeats().some(x=>x.days.includes(d));
function preview(t){const w=dt(sel).getDay();pick={t,days:t.w||taken(w)?t.d:[...new Set([w,...t.d])].sort()};
 const busyD=pick.days.filter(taken),free=pick.days.length-busyD.length;
 $('tlt').textContent=t.n;$('tl').hidden=true;$('tp').hidden=false;
 $('td').innerHTML=t.w?[1,2,3,4,5,6,0].map(d=>`<li><b>${DN[d]}</b><span>${t.w[d]}</span></li>`).join(''):`<li><b>${pick.days.map(d=>DS[d]).join(' ')}</b><span>${t.s}</span></li>`;
 $('tn').hidden=!busyD.length;$('tu').textContent=busyD.length?'ใช้แทนตารางประจำเดิม':'ใช้แบบนี้';$('te').hidden=!busyD.length||!free}
function choose(){$('tlt').textContent='แบบตาราง';$('tl').hidden=false;$('tp').hidden=true}
$('tpl').onclick=$('tl').onclick=e=>{const b=e.target.closest('[data-t]');if(!b||!ready)return;preview(TPL[b.dataset.t]);if(!$('td9').open)$('td9').showModal()};
$('tmpl').onclick=()=>{choose();$('td9').showModal()};$('tx').onclick=()=>$('td9').close();$('tb').onclick=choose;
async function apply(replace){if(busy||!ready)return;const{t}=pick,now=tk(),days=replace?pick.days:pick.days.filter(d=>!taken(d)),undo=[],ops=[];
 const put=(id,x)=>{const o=items.find(y=>y.id===id);undo.push(()=>o?store.put(id,body(o)):store.del(id));ops.push(()=>store.put(id,x))};
 if(replace)for(const x of repeats().filter(x=>x.days.some(d=>days.includes(d)))){const rest=x.days.filter(d=>!days.includes(d)),o=body(x);
  if(!x.from||x.from<now){put(x.id,{...o,until:shift(now,-1)});if(rest.length)put(newId(),{...o,days:rest,from:now})}
  else if(rest.length)put(x.id,{...o,days:rest});else{undo.push(()=>store.put(x.id,o));ops.push(()=>store.del(x.id))}}
 for(const row of t.i.split(';')){const[title,a,z,cat,own]=row.split('|'),ds=(own?[...own].map(Number):days).filter(d=>days.includes(d));
  if(ds.length)put(newId(),{title,start:+a,end:+z,cat,days:ds,from:now,note:''})}
 busy=true;const back=()=>save(Promise.all(undo.map(f=>f()))),ok=await save(Promise.all(ops.map(f=>f())));busy=false;
 if(!ok){await back();return toast('ใส่แบบตารางไม่สำเร็จ ลองอีกครั้ง')}
 $('td9').close();if(sel<now)go(now);toast(`ใส่แบบ “${t.n}” แล้ว`,back)}
$('tu').onclick=()=>apply(true);$('te').onclick=()=>apply(false);

/* ---------- form ---------- */
$('cats').innerHTML=Object.keys(CAT).map(c=>`<label data-c="${c}"><input type="radio" name="cat" id="c-${c}" value="${c}"><span>${icon(c)}${CAT[c][0]}</span></label>`).join('');
const QUICK=[['กินข้าว','food',60],['ทำงาน','work',120],['ออกกำลังกาย','body',60],['อ่านหนังสือ','work',60],['งานบ้าน','home',60],['พักผ่อน','fun',60],['เดินทาง','home',30],['นอน','sleep',480]],LENS=[30,60,90,120];
const guess=t=>/การบ้าน|หนังสือ|เรียน|งาน(?!บ้าน)|ประชุม/.test(t)?'work':/กิน|ข้าว|มื้อ|อาหาร|กาแฟ/.test(t)?'food':/วิ่ง|กำลัง|ฟิต|โยคะ|หมอ|ว่ายน้ำ|ยา/.test(t)?'body':/บ้าน|ซัก|ล้าง|อาบ|เดินทาง|ซื้อ|ตื่น|รับ|ส่ง/.test(t)?'home':/นอน/.test(t)?'sleep':/พัก|เกม|ดู|หนัง|เพลง|เล่น|เที่ยว/.test(t)?'fun':'work';
let picked=false;
$('quick').innerHTML=QUICK.map((q,i)=>`<button type="button" data-c="${q[1]}" data-q="${i}">${icon(q[1])}${q[0]}</button>`).join('');
$('quick').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const q=QUICK[b.dataset.q],a=mins($('st').value);$('ti').value=q[0];$('c-'+q[1]).checked=true;picked=true;if(a!==null)$('en').value=hm((a+q[2])%1440);sync();$('ti').dispatchEvent(new Event('change',{bubbles:true}))};
$('lens').innerHTML=LENS.map(n=>`<label><input type="radio" name="len" id="l${n}" value="${n}"><span>${n===90?'1.5 ชม.':span(n)}</span></label>`).join('');
$('lens').onchange=e=>{const a=mins($('st').value);if(a!==null)$('en').value=hm((a+ +e.target.value)%1440);sync()};
$('cats').onchange=()=>picked=true;$('ti').oninput=()=>{if(!picked&&$('ti').value.trim())$('c-'+guess($('ti').value)).checked=true};
$('days').innerHTML=DS.map((d,i)=>`<label><input type="checkbox" id="d${i}" aria-label="วัน${DN[i]}"><span>${d}</span></label>`).join('');
const vals=()=>({title:$('ti').value.trim(),start:mins($('st').value),end:mins($('en').value),cat:document.querySelector('[name=cat]:checked')?.value||'work',rep:!$('r0').checked,days:$('r1').checked?[0,1,2,3,4,5,6]:$('r2').checked?[...WD]:[0,1,2,3,4,5,6].filter(i=>$('d'+i).checked),note:$('no').value.trim()});
function sync(){const v=vals();$('days').hidden=!$('r3').checked;const ln=v.start===null||v.end===null?-1:len(v);LENS.forEach(n=>$('l'+n).checked=n===ln);$('err').hidden=true;
 $('dur').textContent=v.start===null||v.end===null||v.start===v.end||LENS.includes(ln)&&v.end>v.start?'':'รวม '+span(ln)+(v.end<v.start?' ข้ามไปถึงวันถัดไป':'');$('dur').style.marginTop=$('dur').textContent?'8px':0}
function fill(v){$('ti').value=v.title||'';$('st').value=v.start==null?'':hm(v.start);$('en').value=v.end==null?'':hm(v.end);$('c-'+(CAT[v.cat]?v.cat:'work')).checked=true;$(!v.rep?'r0':v.days.length===7?'r1':String(v.days)===String(WD)?'r2':'r3').checked=true;for(let i=0;i<7;i++)$('d'+i).checked=v.days.includes(i);$('no').value=v.note||'';sync()}
function openForm(x,pre,draft){edit=x||null;picked=!!x||!!draft;$('quick').hidden=!!x;$('more').open=!!x?.note;const d=dt(sel);
 if(!x&&!pre){const n=sel===tk()?Math.ceil(nowM()/30)*30%1440:540;pre={start:n,end:(n+60)%1440}}
 $('ft').textContent=x?'แก้กิจกรรม':'เพิ่มกิจกรรม';$('r0t').textContent=sel===tk()?'วันนี้':`วันที่ ${d.getDate()}`;
 $('acts').hidden=!x;$('skip').hidden=!x||!!x.date||!!mk(sel).skip[x.id];$('skip').textContent=sel===tk()?'ข้ามเฉพาะวันนี้':'ข้ามเฉพาะวันที่เลือก';
 fill(draft||(x?{...x,rep:!x.date,days:x.days||[d.getDay()]}:{...pre,rep:false,days:[d.getDay()]}));
 if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0;if(x)$('close').focus();$('quick').scrollLeft=0}
$('add').onclick=()=>openForm();$('close').onclick=()=>$('dlg').close();
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('dlg').onclose=()=>{edit=null};
let was=null;$('st').onfocus=()=>was=vals();
$('st').onchange=()=>{const v=vals();if(was?.start!=null&&was.end!=null&&v.start!==null)$('en').value=hm((v.start+len(was))%1440);was=vals();sync()};
$('f').oninput=e=>{if(e.target!==$('st'))sync()};
$('f').onsubmit=async e=>{e.preventDefault();if(busy)return;const v=vals(),bad=(t,i)=>{$('err').textContent=t;$('err').hidden=false;$(i).focus()};
 if(!v.title)return bad('ใส่ชื่อกิจกรรมก่อน','ti');if(v.start===null)return bad('ใส่เวลาเริ่ม','st');if(v.end===null)return bad('ใส่เวลาจบ','en');if(v.start===v.end)return bad('เวลาเริ่มกับเวลาจบต้องไม่ตรงกัน','en');if(v.rep&&!v.days.length)return bad('เลือกวันที่จะทำซ้ำอย่างน้อย 1 วัน','d0');
 const x={title:v.title,start:v.start,end:v.end,cat:v.cat,note:v.note};
 if(v.rep){x.days=v.days;x.from=edit?.from||(sel<tk()?sel:tk());if(edit?.until)x.until=edit.until}else x.date=edit?.date||sel;
 busy=true;const ok=await save(store.put(edit?.id||newId(),x));busy=false;
 if(ok){$('dlg').close();toast('บันทึกแล้ว')}else bad('บันทึกไม่สำเร็จ ลองอีกครั้ง','ti')};
$('del').onclick=async()=>{const x=edit;$('dlg').close();if(await save(store.del(x.id)))toast(`ลบ “${x.title}” ${x.date?'':'ทุกวัน'}แล้ว`,()=>save(store.put(x.id,body(x))))};
$('skip').onclick=async()=>{const x=edit,k=sel;$('dlg').close();if(await save(store.mark(k,'skip',x.id,true)))toast(`ข้าม “${x.title}” แล้ว`,()=>save(store.mark(k,'skip',x.id,false)))};

/* ---------- copy out, paste in ---------- */
$('move').onclick=()=>{$('pa').value='';$('mve').textContent='';$('mvd').showModal()};$('mvx').onclick=()=>$('mvd').close();
$('cp').onclick=async()=>{const t=JSON.stringify({app:'daily-schedule',v:1,items,marks:store.marks?.()||marks});
 try{await navigator.clipboard.writeText(t);$('mvd').close();toast(`คัดลอก ${items.length} กิจกรรมแล้ว`)}catch{$('pa').value=t;$('pa').focus();$('pa').select();$('mve').textContent='คัดลอกอัตโนมัติไม่ได้ ให้คัดลอกข้อความในช่องนี้เอง'}};
const okM=n=>Number.isInteger(n)&&n>=0&&n<1440,okK=k=>/^\d{4}-\d\d-\d\d$/.test(k),okI=i=>/^[\w-]{1,60}$/.test(i);
function parse(t){const o=JSON.parse(t);if(o?.app!=='daily-schedule'||!Array.isArray(o.items))throw 0;
 const it=o.items.filter(x=>x&&okI(x.id)&&typeof x.title==='string'&&okM(x.start)&&okM(x.end)&&(okK(x.date)||Array.isArray(x.days))).map(x=>{const y={title:x.title.slice(0,80),start:x.start,end:x.end,cat:CAT[x.cat]?x.cat:'work',note:String(x.note||'').slice(0,300)};
  if(okK(x.date))y.date=x.date;else{y.days=x.days.filter(d=>Number.isInteger(d)&&d>=0&&d<7);y.from=okK(x.from)?x.from:tk();if(okK(x.until))y.until=x.until}return[x.id,y]});
 const flags=f=>Object.fromEntries(Object.entries(f||{}).filter(([i])=>okI(i)).map(([i,v])=>[i,!!v]));
 return{it,mk:Object.entries(o.marks||{}).filter(([k])=>okK(k)).map(([k,m])=>[k,{date:k,done:flags(m?.done),skip:flags(m?.skip)}])}}
$('im').onclick=async()=>{let o;try{o=parse($('pa').value.trim())}catch{return $('mve').textContent='อ่านข้อมูลนี้ไม่ได้ ตรวจว่าคัดลอกมาครบทั้งข้อความ'}
 if(!o.it.length)return $('mve').textContent='ไม่มีกิจกรรมในข้อมูลนี้';
 if(await save(Promise.all([...o.it.map(([i,x])=>store.put(i,x)),...o.mk.map(([k,m])=>store.setDay(k,m))]))){$('mvd').close();toast(`นำเข้า ${o.it.length} กิจกรรมแล้ว`)}else $('mve').textContent='นำเข้าไม่สำเร็จ ลองอีกครั้ง'};

/* ---------- start ---------- */
let shown=nowM();
function tickClock(){const t=tk();if(t!==last){const f=sel===last;last=t;if(f)return go(t)}if(nowM()!==shown){shown=nowM();render()}}
setInterval(tickClock,5000);document.addEventListener('visibilitychange',()=>document.hidden||tickClock());
async function boot(h){
 if(h?.sel&&h.t===tk())sel=h.sel;let draft=h?.draft;render();
 slow=setTimeout(()=>say('เชื่อมต่อนานกว่าปกติ ตารางจะขึ้นเองเมื่อเชื่อมต่อได้'),10000);
 store=localStore();
 store.start(i=>{items=i;if(!ready){ready=true;clearTimeout(slow);$('add').disabled=$('move').disabled=$('tmpl').disabled=false;say('')}render();if(draft){const x=items.find(y=>y.id===draft.id);if(x||!draft.id)openForm(x,{},draft.v);draft=null}},m=>{marks=m;render()})}
boot();

/* ---------- installing and working offline ---------- */
const standalone=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
let hid=false;try{hid=localStorage.getItem('daily-schedule-hint')==='off'}catch{}
$('install').hidden=standalone||hid;
$('nah').onclick=()=>{$('install').hidden=true;try{localStorage.setItem('daily-schedule-hint','off')}catch{}};
let ask;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('ins').hidden=false;$('ios').hidden=true});
$('ins').onclick=()=>ask?.prompt();
addEventListener('appinstalled',()=>$('install').hidden=true);
if(standalone)navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker'in navigator){const had=navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!document.querySelector('dialog[open]'))location.reload()});navigator.serviceWorker.register('sw.js').catch(()=>{})}

