"use strict";
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const DN=['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'],DS=['อา','จ','อ','พ','พฤ','ศ','ส'];
const MN=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const CAT={work:['งาน/เรียน','M4 8h16v11H4zM9 8V5h6v3M4 13h16'],food:['กินข้าว','M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 6-3 10h3'],body:['สุขภาพ','M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z'],home:['บ้าน/ธุระ','M4 11l8-7 8 7v9H4zM10 20v-6h4v6'],fun:['พักผ่อน','M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1a2.500 2.500 0 0 1 0 5h-1M9 3v3M13 3v3'],sleep:['นอน','M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10z']};
const icon=c=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${(CAT[c]||CAT.work)[1]}"/></svg>`;
const WD=[1,2,3,4,5],WE=[0,6];
const TPL=[
 {n:'วันทำงาน',s:'ตื่น 06:00 ทำงาน 09:00–18:00 นอน 22:30',d:WD,i:'ตื่นนอน อาบน้ำ|360|405|home;มื้อเช้า|405|435|food;เดินทางไปทำงาน|450|540|home;ทำงานช่วงเช้า|540|720|work;มื้อเที่ยง|720|780|food;ทำงานช่วงบ่าย|780|1080|work;เดินทางกลับ|1080|1140|home;มื้อเย็น|1140|1185|food;ออกกำลังกาย|1200|1240|body;เวลาของตัวเอง|1260|1350|fun;นอน|1350|360|sleep'},
 {n:'วันเรียน',s:'ตื่น 06:00 เรียน 08:00–16:00 นอน 22:00',d:WD,i:'ตื่นนอน อาบน้ำ|360|390|home;มื้อเช้า|390|420|food;เดินทางไปเรียน|420|480|home;เรียนช่วงเช้า|480|720|work;มื้อเที่ยง|720|780|food;เรียนช่วงบ่าย|780|960|work;ออกกำลังกาย|990|1050|body;มื้อเย็น|1080|1125|food;ทำการบ้าน อ่านหนังสือ|1140|1230|work;พักผ่อน|1230|1320|fun;นอน|1320|360|sleep'},
 {n:'วันหยุด',s:'ตื่น 08:00 งานบ้านช่วงเช้า บ่ายว่าง นอน 23:00',d:WE,i:'ตื่นนอน มื้อเช้า|480|540|food;งานบ้าน ซักผ้า|570|690|home;มื้อเที่ยง|720|780|food;เวลาของตัวเอง|840|1020|fun;ออกกำลังกาย|1020|1080|body;มื้อเย็น|1110|1170|food;วางแผนวันถัดไป|1260|1290|work;นอน|1380|480|sleep'}];
const p2=n=>String(n).padStart(2,'0'),hm=m=>p2(Math.floor(m/60)%24)+':'+p2(m%60),mins=v=>{const a=/^(\d\d):(\d\d)/.exec(v);return a?a[1]*60+ +a[2]:null};
const key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),dt=k=>{const a=k.split('-');return new Date(+a[0],a[1]-1,+a[2])},shift=(k,n)=>{const d=dt(k);d.setDate(d.getDate()+n);return key(d)};
const len=x=>(x.end-x.start+1440)%1440,span=m=>[m>=60?Math.floor(m/60)+' ชม.':'',m%60?m%60+' นาที':''].filter(Boolean).join(' ')||'0 นาที';
const nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()},tk=()=>key(new Date());
let sel=tk(),last=sel,items=[],marks={},ready=false,store,edit=null,undoFn,tm,slow;
const mk=k=>({done:{},skip:{},...marks[k]});
const on=k=>{const w=dt(k).getDay();return items.filter(x=>x.date?x.date===k:(x.days||[]).includes(w)&&(!x.from||x.from<=k)).sort((a,b)=>a.start-b.start||len(a)-len(b))};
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
function arc(a,b){const R=113,pt=m=>{const t=m/1440*2*Math.PI+Math.PI/2;return(160+R*Math.cos(t)).toFixed(1)+' '+(160+R*Math.sin(t)).toFixed(1)};const l=(b-a+1440)%1440;const g=Math.min(1.500,l/4);return`M${pt(a+g)}A${R} ${R} 0 ${l>720?1:0} 1 ${pt(a+l-g)}`}
function current(){const n=nowM(),t=tk(),y=shift(t,-1);
 const c=live(t).filter(x=>n>=x.start&&n<x.start+len(x)).pop();if(c)return{x:c,k:t,left:c.start+len(c)-n};
 const o=live(y).filter(x=>n+1440<x.start+len(x)).pop();return o?{x:o,k:y,left:o.start+len(o)-1440-n}:null}
function render(){
 const fk=document.activeElement?.dataset?.k,t=tk(),d=dt(sel),isT=sel===t,n=nowM(),L=on(sel),A=live(sel),m=mk(sel),cur=isT&&ready?current():null;
 document.documentElement.dataset.dow=d.getDay();document.querySelector('[name=theme-color]').content=getComputedStyle($('hero')).backgroundColor;
 $('date').textContent=`วัน${DN[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()]} ${d.getFullYear()+543}`;$('today').style.visibility=isT?'hidden':'';
 const s=sunday(sel);
 $('week').innerHTML=`<button data-k="w-" data-go="${shift(sel,-7)}" aria-label="สัปดาห์ก่อน"><svg class="i" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>`+[0,1,2,3,4,5,6].map(i=>{const k=shift(s,i),a=live(k),dn=a.filter(x=>mk(k).done[x.id]).length;return`<button data-k="w${i}" data-go="${k}" aria-pressed="${k===sel}" class="${k===t?'now':''}" aria-label="วัน${DN[i]} ${dt(k).getDate()} ทำแล้ว ${dn} จาก ${a.length}">${DS[i]}<b>${dt(k).getDate()}</b><i><u style="width:${a.length?dn/a.length*100:0}%"></u></i></button>`}).join('')+`<button data-k="w+" data-go="${shift(sel,7)}" aria-label="สัปดาห์ถัดไป"><svg class="i" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>`;
 let g='<circle cx="160" cy="160" r="156" style="fill:var(--dial)"/><circle cx="160" cy="160" r="113" style="fill:none;stroke:var(--raise);stroke-width:30"/>';
 g+=A.map(x=>`<path data-c="${esc(x.cat)}" data-id="${esc(x.id)}" class="${m.done[x.id]?'past':''}" d="${arc(x.start,x.end)}"><title>${esc(x.title)}</title></path>`).join('');
 for(let h=0;h<24;h++){const a=h/24*2*Math.PI+Math.PI/2,c=Math.cos(a),q=Math.sin(a);g+=h%3?`<circle cx="${160+142*c}" cy="${160+142*q}" r="1.500" style="fill:var(--soft)"/>`:`<text x="${160+142*c}" y="${160+142*q}">${h}</text>`}
 if(isT){const a=n/1440*2*Math.PI+Math.PI/2,c=Math.cos(a),q=Math.sin(a);g+=`<line x1="${160+91*c}" y1="${160+91*q}" x2="${160+131*c}" y2="${160+131*q}" style="stroke:var(--dial);stroke-width:9;stroke-linecap:round"/><line x1="${160+91*c}" y1="${160+91*q}" x2="${160+131*c}" y2="${160+131*q}" style="stroke:var(--ink);stroke-width:4;stroke-linecap:round"/>`}
 $('ring').innerHTML=g;
 const dn=A.filter(x=>m.done[x.id]).length;
 if(isT){$('m1').textContent=`ตอนนี้ ${hm(n)}`;$('m2').textContent=cur?cur.x.title:'ว่าง';$('m3').textContent=cur?'เหลือ '+span(cur.left):'';
  let nx=A.find(x=>x.start>n),w='';if(!nx){nx=live(shift(t,1))[0];w='พรุ่งนี้ '}$('next').textContent=ready&&nx?`ต่อไป ${w}${hm(nx.start)} ${nx.title}`:''}
 else{$('m1').textContent=sel<t?'ทำแล้ว':'วางไว้';$('m2').textContent=sel<t?`${dn} จาก ${A.length}`:`${A.length} กิจกรรม`;$('m3').textContent='';$('next').textContent=''}
 $('count').textContent=A.length?`ทำแล้ว ${dn} จาก ${A.length}`:'';$('lh').textContent=isT?'กิจกรรมวันนี้':'กิจกรรมวัน'+DN[d.getDay()];
 $('empty').hidden=!ready||!!L.length;
 let end=null,prev=null,h='';
 for(const x of L){const sk=m.skip[x.id],dne=!!m.done[x.id],id=esc(x.id);
  if(!sk){if(end!==null&&x.start-end>=15)h+=`<li class="gap"><time>${hm(end)}</time><button type="button" data-k="g${end}" data-gap="${end},${x.start}"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>ว่าง ${span(x.start-end)}</button></li>`}
  const ov=!sk&&end!==null&&x.start<end?prev:null;
  h+=`<li data-c="${esc(x.cat)}" class="${sk?'skip':''} ${dne?'done':''} ${cur&&cur.k===sel&&cur.x.id===x.id?'now':''}"><time>${hm(x.start)}</time><button type="button" class="open" data-k="o${id}" data-id="${id}"><span class="ic">${icon(x.cat)}</span><span><b>${esc(x.title)}</b><small>ถึง ${hm(x.end)}${x.end<=x.start?' พรุ่งนี้':''} (${span(len(x))})</small>${x.note?`<small>${esc(x.note)}</small>`:''}${ov?`<small class="bad">เวลาซ้อนกับ ${esc(ov.title)}</small>`:''}</span></button>`+(sk?`<button type="button" data-k="s${id}" data-back="${id}">นำกลับ</button>`:`<button type="button" class="tick" data-k="t${id}" data-tick="${id}" aria-pressed="${dne}" aria-label="ทำ ${esc(x.title)} แล้ว"><span><svg class="i" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span></button>`)+'</li>';
  if(!sk){const e=x.start+len(x);if(end===null||e>end){end=e;prev=x}}}
 $('list').innerHTML=h;
 if(fk&&!document.querySelector('dialog[open]'))document.querySelector(`[data-k="${CSS.escape(fk)}"]`)?.focus({preventScroll:true})}
function go(k){const w=sunday(k)!==sunday(sel);sel=k;if(w&&ready)store.week();render()}
$('week').onclick=e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)};
$('today').onclick=()=>go(tk());
$('ring').onclick=e=>{const p=e.target.closest('[data-id]');if(p)openForm(items.find(x=>x.id===p.dataset.id))};
$('list').onclick=e=>{const b=e.target.closest('button');if(!b||!ready)return;const D=b.dataset;
 if(D.tick)save(store.mark(sel,'done',D.tick,!mk(sel).done[D.tick]));
 else if(D.back)save(store.mark(sel,'skip',D.back,false));
 else if(D.gap){const[a,z]=D.gap.split(',').map(Number);openForm(null,{start:a,end:Math.min(z,a+60)})}
 else if(D.id)openForm(items.find(x=>x.id===D.id))};

/* ---------- starter days ---------- */
$('tpl').innerHTML=TPL.map((t,i)=>`<button type="button" data-t="${i}"><b>${t.n}</b><span>${t.s}</span></button>`).join('');
$('tpl').onclick=async e=>{const b=e.target.closest('[data-t]');if(!b||!ready)return;const t=TPL[b.dataset.t],w=dt(sel).getDay();
 const days=[...new Set([w,...t.d.filter(d=>!items.some(x=>x.days?.includes(d)))])].sort(),from=sel<tk()?sel:tk();
 const add=t.i.split(';').map(r=>{const[title,a,z,cat]=r.split('|');return[newId(),{title,start:+a,end:+z,cat,days,from,note:''}]});
 if(await save(Promise.all(add.map(([i,x])=>store.put(i,x)))))toast(`ใส่ “${t.n}” ให้วัน ${days.map(d=>DS[d]).join(' ')} แล้ว`,()=>save(Promise.all(add.map(([i])=>store.del(i)))))};

/* ---------- form ---------- */
$('cats').innerHTML=Object.keys(CAT).map(c=>`<label data-c="${c}"><input type="radio" name="cat" id="c-${c}" value="${c}"><span>${icon(c)}${CAT[c][0]}</span></label>`).join('');
$('days').innerHTML=DS.map((d,i)=>`<label><input type="checkbox" id="d${i}" aria-label="วัน${DN[i]}"><span>${d}</span></label>`).join('');
const vals=()=>({title:$('ti').value.trim(),start:mins($('st').value),end:mins($('en').value),cat:document.querySelector('[name=cat]:checked')?.value||'work',rep:$('r1').checked,days:[0,1,2,3,4,5,6].filter(i=>$('d'+i).checked),note:$('no').value.trim()});
function sync(){const v=vals();$('days').hidden=!v.rep;$('err').hidden=true;
 $('dur').textContent=v.start===null||v.end===null||v.start===v.end?'':'รวม '+span(len(v))+(v.end<v.start?' ข้ามไปถึงวันพรุ่งนี้':'')}
function fill(v){$('ti').value=v.title||'';$('st').value=v.start==null?'':hm(v.start);$('en').value=v.end==null?'':hm(v.end);$('c-'+(CAT[v.cat]?v.cat:'work')).checked=true;$(v.rep?'r1':'r0').checked=true;for(let i=0;i<7;i++)$('d'+i).checked=v.days.includes(i);$('no').value=v.note||'';sync()}
function openForm(x,pre,draft){edit=x||null;const d=dt(sel);
 if(!x&&!pre){const a=live(sel).at(-1),n=sel===tk()?Math.ceil(nowM()/30)*30%1440:540;pre={start:n,end:(n+60)%1440}}
 $('ft').textContent=x?'แก้กิจกรรม':'เพิ่มกิจกรรม';$('r0t').textContent=`เฉพาะ ${d.getDate()} ${MN[d.getMonth()]}`;
 $('acts').hidden=!x;$('skip').hidden=!x||!!x.date||!!mk(sel).skip[x.id];$('skip').textContent=sel===tk()?'ข้ามเฉพาะวันนี้':'ข้ามเฉพาะวันที่เลือก';
 fill(draft||(x?{...x,rep:!x.date,days:x.days||[d.getDay()]}:{...pre,rep:false,days:[d.getDay()]}));
 if(!$('dlg').open)$('dlg').showModal();if(!x)$('ti').focus()}
$('add').onclick=()=>openForm();$('close').onclick=()=>$('dlg').close();
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('dlg').onclose=()=>{edit=null};
let was=null;$('st').onfocus=()=>was=vals();
$('st').onchange=()=>{const v=vals();if(was?.start!=null&&was.end!=null&&v.start!==null)$('en').value=hm((v.start+len(was))%1440);was=vals();sync()};
$('f').oninput=e=>{if(e.target!==$('st'))sync()};
let busy=false;
$('f').onsubmit=async e=>{e.preventDefault();if(busy)return;const v=vals(),bad=(t,i)=>{$('err').textContent=t;$('err').hidden=false;$(i).focus()};
 if(!v.title)return bad('ใส่ชื่อกิจกรรมก่อน','ti');if(v.start===null)return bad('ใส่เวลาเริ่ม','st');if(v.end===null)return bad('ใส่เวลาจบ','en');if(v.start===v.end)return bad('เวลาเริ่มกับเวลาจบต้องไม่ตรงกัน','en');if(v.rep&&!v.days.length)return bad('เลือกวันที่จะทำซ้ำอย่างน้อย 1 วัน','d0');
 const x={title:v.title,start:v.start,end:v.end,cat:v.cat,note:v.note};
 if(v.rep){x.days=v.days;x.from=edit?.from||(sel<tk()?sel:tk())}else x.date=edit?.date||sel;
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
  if(okK(x.date))y.date=x.date;else{y.days=x.days.filter(d=>Number.isInteger(d)&&d>=0&&d<7);y.from=okK(x.from)?x.from:tk()}return[x.id,y]});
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
 store.start(i=>{items=i;if(!ready){ready=true;clearTimeout(slow);$('add').disabled=$('move').disabled=false;say('')}render();if(draft){const x=items.find(y=>y.id===draft.id);if(x||!draft.id)openForm(x,{},draft.v);draft=null}},m=>{marks=m;render()})}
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
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

