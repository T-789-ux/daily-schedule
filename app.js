"use strict";
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const DN=['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'],DS=['อา','จ','อ','พ','พฤ','ศ','ส'];
const MN=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const CAT={work:['งาน/เรียน','M4 8h16v11H4zM9 8V5h6v3M4 13h16'],food:['กินข้าว','M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 2-4 6-3 10h3'],body:['สุขภาพ','M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z'],home:['บ้าน/ธุระ','M4 11l8-7 8 7v9H4zM10 20v-6h4v6'],fun:['พักผ่อน','M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM17 10h1a2.500 2.500 0 0 1 0 5h-1M9 3v3M13 3v3'],sleep:['นอน','M20 14A8.500 8.500 0 1 1 10 4a7 7 0 0 0 10 10z']};
const icon=c=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${(CAT[c]||CAT.work)[1]}"/></svg>`;
const WD=[1,2,3,4,5],ALL=[0,1,2,3,4,5,6],BASE={wake:390,ws:540,we:1020,bed:1350};
/* what makes each day different, Sunday first; the person edits these in the weekly sheet */
const SPEC=[['วิ่งหรือเดินเล่น','ซื้อของเข้าบ้าน','เตรียมสัปดาห์ใหม่'],['วางแผนสัปดาห์','อ่านหนังสือ'],['ออกกำลังกาย','โทรหาครอบครัว'],['ซักผ้า','เรียนภาษา'],['โยคะ ยืดเส้น','งานอดิเรก'],['เจอเพื่อน','ดูหนัง'],['งานบ้าน','ออกไปเที่ยว','ดูซีรีส์']];
const lasts=t=>/เที่ยว/.test(t)?180:/หนัง(?!สือ)|ซีรีส์|งานบ้าน/.test(t)?90:/กำลัง|โยคะ|เตรียม/.test(t)?45:/วางแผน|โทร/.test(t)?30:60;
/* rows that earlier versions of the app filled in, so setting the week again replaces them and not a person's own activities */
const OLD=new Set('งานบ้าน ซักผ้า|570|690;งานบ้าน|540|630;งานบ้านนิดหน่อย|630|690;งานหรือเรียน|600|720;งานหรือเรียนช่วงบ่าย|780|1020;งานหรือเรียนช่วงบ่าย|810|900;งานหรือเรียนช่วงบ่าย|810|960;งานหรือเรียนช่วงเช้า|540|720;งานอดิเรก|1200|1320;ซักผ้า|1170|1230;ซื้อของเข้าบ้าน|630|720;ดูซีรีส์|1230|1320;ดูหนัง พักผ่อน|1170|1290;ดูหนัง|1200|1320;ตื่นนอน มื้อเช้า|480|540;ตื่นนอน อาบน้ำ|360|390;ตื่นนอน อาบน้ำ|360|405;ตื่นนอน อาบน้ำ|390|420;ตื่นสบายๆ มื้อเช้า|480|540;ตื่นสาย มื้อเช้า|540|600;ทำการบ้าน อ่านหนังสือ|1140|1230;ทำงานช่วงบ่าย|780|1080;ทำงานช่วงเช้า|540|720;นอน|1320|360;นอน|1350|360;นอน|1350|390;นอน|1380|450;นอน|1380|480;นอน|1410|510;พักผ่อน งีบ|840|960;พักผ่อน|1230|1320;พักผ่อนช่วงบ่าย|810|960;ฟังเพลง พักผ่อน|1230|1320;มื้อเช้า|390|420;มื้อเช้า|405|435;มื้อเช้า|420|450;มื้อเที่ยง|720|780;มื้อเย็น|1080|1125;มื้อเย็น|1110|1155;มื้อเย็น|1110|1170;มื้อเย็น|1140|1185;ยืดเส้น โยคะ|1020|1065;วางแผนวันถัดไป|1260|1290;วางแผนสัปดาห์|1170|1200;ออกกำลังกาย|1020|1080;ออกกำลังกาย|1170|1215;ออกกำลังกาย|1200|1240;ออกกำลังกาย|480|540;ออกกำลังกาย|990|1050;ออกกำลังกายเบาๆ|1020|1065;ออกไปเที่ยว เดินตลาด|840|1020;อ่านหนังสือ|1230|1320;เจอเพื่อน มื้อเย็นนอกบ้าน|1080|1260;เดินทางกลับ|1020|1080;เดินทางกลับ|1080|1140;เดินทางไป|480|540;เดินทางไปทำงาน|450|540;เดินทางไปเรียน|420|480;เดินเล่น|1020|1065;เตรียมตัวนอน|1320|1350;เตรียมสัปดาห์ใหม่|1170|1215;เตรียมสัปดาห์ใหม่|1200|1230;เรียนช่วงบ่าย|780|960;เรียนช่วงเช้า|480|720;เวลาของตัวเอง|1260|1350;เวลาของตัวเอง|840|1020;ไปนั่งทำงานที่คาเฟ่|810|960'.split(';'));
/* the whole week: a routine shared by every day, from four times, plus each day's own activities */
function plan({wake:w,ws,we,bed,sp=SPEC}){const E=bed<w?1440:bed,Q=E-30,D=Math.max(1110,we+90),e=D+60,o=[],missed=[];
 const add=(title,a,b,cat,days,min=15)=>{ // later rows give way to the ones already placed
  for(const y of o)if(y.days.some(d=>days.includes(d))&&a<(y.end||1440)&&b>y.start){if(y.start<=a)a=y.end||1440;else b=y.start}
  if(b-a>=min)o.push({title,start:a,end:b%1440,cat,days,core:true})};
 add('ตื่นนอน อาบน้ำ',w,w+30,'home',ALL);add('มื้อเช้า',w+30,Math.min(w+60,ws),'food',ALL);
 if(ws<720&&we>780){add('งานหรือเรียนช่วงเช้า',ws,720,'work',WD);add('มื้อเที่ยง',720,780,'food',ALL);add('งานหรือเรียนช่วงบ่าย',780,we,'work',WD)}
 else{add('งานหรือเรียน',ws,we,'work',WD);add('มื้อเที่ยง',720,780,'food',we<=720||ws>=780?ALL:[0,6])}
 add('มื้อเย็น',D,Math.min(D+45,Q),'food',ALL);
 add('เดินทางไป',Math.max(w+60,ws-60),ws,'home',WD);add('เดินทางกลับ',we,Math.min(we+60,Q),'home',WD);
 const rest={};
 for(const d of ALL){const wins=(d%6?[[e,Q]]:[[Math.max(540,w+90),720],[840,1080],[e,Q]]).filter(x=>x[1]-x[0]>=15).map(x=>({a:x[0],b:x[1],t:[]}));
  sp[d].forEach((t,i)=>{const k=wins[i%wins.length];if(k&&(k.t.length+1)*15<=k.b-k.a)k.t.push(t);else missed.push(d)});
  let from=e;for(const k of wins){const sum=k.t.reduce((n,t)=>n+lasts(t),0),f=Math.min(1,(k.b-k.a)/sum);let a=k.a;
   for(const t of k.t){const n=Math.max(15,Math.floor(lasts(t)*f/5)*5),b=Math.min(k.b,a+n);if(b-a>=10)o.push({title:t,start:a,end:b%1440,cat:guess(t),days:[d],sp:true});else missed.push(d);a=b}
   if(k.a===e)from=a}
  if(Q-from>=30)(rest[from]??=[]).push(d)}
 for(const a in rest)o.push({title:'พักผ่อน',start:+a,end:Q,cat:'fun',days:rest[a],core:true});
 add('เตรียมตัวนอน',Q,E,'home',ALL);o.push({title:'นอน',start:bed,end:w,cat:'sleep',days:ALL,core:true});return{rows:o,missed:[...new Set(missed)]}}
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
 let fresh=false;try{fresh=localStorage.getItem('daily-schedule')===null}catch{}
 return{fresh,start(i,m){cb=()=>{i(Object.entries(d.items).map(([id,x])=>({...x,id})));m({...d.marks})};cb()},week(){},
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
const shared=x=>!!x.days&&!x.sp&&(!!x.core||x.days.length>=5);
let cur=null,strip='',openPast=false;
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
 const dn=A.filter(x=>m.done[x.id]).length;$('empty').hidden=!ready||!!L.length;
 const over={};let end=null,prev=null;for(const x of A){if(end!==null&&x.start<end)over[x.id]=prev;const e=x.start+len(x);if(end===null||e>end){end=e;prev=x}}
 const row=x=>{const sk=m.skip[x.id],dne=!!m.done[x.id],id=esc(x.id),ov=over[x.id];
  return`<li data-c="${esc(x.cat)}" class="${sk?'skip':''} ${dne?'done':''}"><button type="button" class="open" data-k="o${id}" data-id="${id}"><span class="ic">${icon(x.cat)}</span><span><b>${esc(x.title)}</b><small>${hm(x.start)} – ${hm(x.end)}</small>${x.note?`<small>${esc(x.note)}</small>`:''}${ov?`<small class="bad">เวลาซ้อนกับ ${esc(ov.title)}</small>`:''}</span></button>`+(sk?`<button type="button" data-k="s${id}" data-back="${id}">นำกลับ</button>`:`<button type="button" class="tick" data-k="t${id}" data-tick="${id}" aria-pressed="${dne}" aria-label="ทำ ${esc(x.title)} แล้ว"><span><svg class="i" viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></span></button>`)+'</li>'};
 const own=L.filter(x=>!shared(x)),com=L.filter(shared),gone=isT?com.filter(x=>x.start+len(x)<=n):[],fold=gone.length>1;
 $('list').innerHTML=(own.length||com.length?`<section><div class="head"><h2>เฉพาะวัน${DN[d.getDay()]}</h2><button type="button" data-k="spec">แก้</button></div>${own.length?`<ul>${own.map(row).join('')}</ul>`:'<p class="small">ยังไม่มีสิ่งเฉพาะของวันนี้</p>'}</section>`:'')
  +(com.length?`<section><div class="head"><h2>กิจวัตร</h2><p id="count">${dn?`วันนี้เสร็จ ${dn} จาก ${A.length}`.slice(isT?0:6):''}</p></div><ul>${fold?`<li id="past"><button type="button" data-k="past" aria-expanded="${openPast}">ผ่านไปแล้ว ${gone.length} อย่าง<svg class="i" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button></li>`:''}${com.filter(x=>!fold||openPast||!gone.includes(x)).map(row).join('')}</ul></section>`:'');
 if(fk&&!document.querySelector('dialog[open]'))document.querySelector(`[data-k="${CSS.escape(fk)}"]`)?.focus({preventScroll:true})}
function go(k){const w=sunday(k)!==sunday(sel);sel=k;if(w&&ready)store.week();render()}
$('week').onclick=e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)};
$('today').onclick=()=>go(tk());
addEventListener('resize',()=>{const W=$('week'),p=W.querySelector('[aria-pressed=true]')?.parentNode;if(p)W.scrollTo({left:p.offsetLeft-W.offsetLeft,behavior:'instant'})});
const page=n=>$('week').scrollBy({left:n*$('week').clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('wp').onclick=()=>page(-1);$('wn').onclick=()=>page(1);
$('fin').onclick=()=>{if(cur)save(store.mark(cur.k,'done',cur.x.id,!mk(cur.k).done[cur.x.id]))};
$('list').onclick=e=>{const b=e.target.closest('button');if(!b||!ready)return;const D=b.dataset;
 if(D.k==='spec')return setup(dt(sel).getDay());
 if(D.k==='past'){openPast=!openPast;return render()}
 if(D.tick)save(store.mark(sel,'done',D.tick,!mk(sel).done[D.tick]));
 else if(D.back)save(store.mark(sel,'skip',D.back,false));
 else if(D.id)openForm(items.find(x=>x.id===D.id))};

/* ---------- starter days ---------- */
const repeats=()=>items.filter(x=>x.days&&(!x.until||x.until>=tk()));
function times(){const f=(re,k)=>{const a=repeats().filter(x=>re.test(x.title)).map(x=>x[k]);return a.length?a:null},b={...BASE},w=f(/^ตื่น/,'start'),a=f(/^(งานหรือเรียน|ทำงานช่วง|เรียนช่วง)/,'start'),z=f(/^(งานหรือเรียน|ทำงานช่วง|เรียนช่วง)/,'end'),n=f(/^นอน$/,'start');
 if(w)b.wake=Math.min(...w);if(a)b.ws=Math.min(...a);if(z)b.we=Math.max(...z);if(n)b.bed=n[0];return b}
$('spd').innerHTML=[1,2,3,4,5,6,0].map(d=>`<label><span>${DN[d]}</span><input id="p${d}" type="text" maxlength="160" autocomplete="off" placeholder="ไม่มีก็ได้"></label>`).join('');
function specials(){const a=repeats().filter(x=>x.sp);return a.length?ALL.map(d=>a.filter(x=>x.days.includes(d)).sort((x,y)=>x.start-y.start).map(x=>x.title)):SPEC}
const IDS={wake:'s1',ws:'s2',we:'s3',bed:'s4'};
function setup(day){const v=times(),sp=specials();for(const d of ALL)$('p'+d).value=sp[d].join(', ');for(const k in IDS)$(IDS[k]).value=v[k]==null?'':hm(v[k]);$('se').hidden=true;if(!$('sd').open)$('sd').showModal();$('sd').scrollTop=0;const f=day==null?$('sx'):$('p'+day);f.focus();if(day!=null)f.scrollIntoView({block:'center'})}
$('tmpl').onclick=$('go').onclick=$('begin').onclick=()=>{if(ready)setup()};$('sx').onclick=()=>$('sd').close();
const introOff=()=>{$('intro').hidden=true;try{localStorage.setItem('daily-schedule-intro2','off')}catch{}};$('later').onclick=introOff;
async function apply(v,quiet){const now=tk(),undo=[],ops=[];
 const put=(id,x)=>{const o=items.find(y=>y.id===id);undo.push(()=>o?store.put(id,body(o)):store.del(id));ops.push(()=>store.put(id,x))};
 for(const x of repeats().filter(x=>x.gen||OLD.has(`${x.title}|${x.start}|${x.end}`))){const o=body(x);
  if(!x.from||x.from<now)put(x.id,{...o,until:shift(now,-1)});else{undo.push(()=>store.put(x.id,o));ops.push(()=>store.del(x.id))}}
 const made=plan(v);for(const x of made.rows)put(newId(),{...x,from:now,note:'',gen:true});
 const back=()=>save(Promise.all(undo.map(f=>f()))),ok=await save(Promise.all(ops.map(f=>f())));
 if(quiet)return ok;if(!ok){await back();return false}
 if(sel<now)go(now);toast(made.missed.length?`จัดแล้ว แต่วัน ${made.missed.map(d=>DS[d]).join(' ')} เวลาว่างไม่พอ บางอย่างไม่ได้ใส่`:'จัดตารางทั้งสัปดาห์แล้ว',back);return true}
let warned='';
$('sf').onsubmit=async e=>{e.preventDefault();if(busy)return;const v={};for(const k in IDS)v[k]=mins($(IDS[k]).value);
 v.sp=ALL.map(d=>$('p'+d).value.split(/[,،，\n]/).map(t=>t.trim().slice(0,80)).filter(Boolean));
 const bad=t=>{$('se').textContent=t;$('se').hidden=false;$('se').scrollIntoView({block:'nearest'})};
 if(Object.values(v).includes(null))return bad('ใส่เวลาให้ครบทั้ง 4 ช่อง');if(v.wake>660||v.wake<180)return bad('เวลาตื่นต้องอยู่ระหว่าง 03:00 ถึง 11:00');
 if(v.ws<v.wake+30)return bad('เวลาเริ่มงานต้องหลังตื่นอย่างน้อย 30 นาที');if(v.we<=v.ws)return bad('เวลาเลิกต้องอยู่หลังเวลาเริ่ม');
 if((v.bed<v.wake?1440:v.bed)<v.we+60)return bad('เวลานอนต้องหลังเลิกงานอย่างน้อย 1 ชั่วโมง');
 const miss=plan(v).missed,sig=JSON.stringify(v);if(miss.length&&warned!==sig){warned=sig;return bad(`วัน ${miss.map(d=>DS[d]).join(' ')} เวลาว่างไม่พอ ลบบางอย่างหรือเลื่อนเวลานอน หรือกดอีกครั้งเพื่อใส่เท่าที่พอ`)}
 busy=true;const ok=await apply(v);busy=false;if(ok){$('sd').close();introOff()}else bad('บันทึกไม่สำเร็จ ลองอีกครั้ง')};

/* ---------- form ---------- */
$('cats').innerHTML=Object.keys(CAT).map(c=>`<label data-c="${c}"><input type="radio" name="cat" id="c-${c}" value="${c}"><span>${icon(c)}${CAT[c][0]}</span></label>`).join('');
const QUICK=[['กินข้าว','food',60],['ทำงาน','work',120],['ออกกำลังกาย','body',60],['อ่านหนังสือ','work',60],['งานบ้าน','home',60],['พักผ่อน','fun',60],['เดินทาง','home',30],['นอน','sleep',480]],LENS=[30,60,120];
const guess=t=>/การบ้าน|หนังสือ|เรียน|ภาษา|งาน(?!บ้าน|อดิเรก)|ประชุม/.test(t)?'work':/กิน|ข้าว|มื้อ|อาหาร|กาแฟ/.test(t)?'food':/วิ่ง|กำลัง|ฟิต|โยคะ|หมอ|ว่ายน้ำ|ยา/.test(t)?'body':/เพื่อน|ครอบครัว|อดิเรก|ซีรีส์/.test(t)?'fun':/บ้าน|ซัก|ล้าง|อาบ|เดินทาง|ซื้อ|ตื่น|รับ|ส่ง/.test(t)?'home':/นอน/.test(t)?'sleep':/พัก|เกม|ดู|หนัง|เพลง|เล่น|เที่ยว/.test(t)?'fun':'work';
let picked=false,custom=false;
$('quick').innerHTML=QUICK.map((q,i)=>`<button type="button" data-c="${q[1]}" data-q="${i}">${icon(q[1])}${q[0]}</button>`).join('');
$('quick').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const q=QUICK[b.dataset.q],a=mins($('st').value);$('ti').value=q[0];$('c-'+q[1]).checked=true;picked=true;custom=false;if(a!==null)$('en').value=hm((a+q[2])%1440);sync();$('ti').dispatchEvent(new Event('change',{bubbles:true}))};
$('lens').innerHTML=LENS.map(n=>`<label><input type="radio" name="len" id="l${n}" value="${n}"><span>${span(n)}</span></label>`).join('')+'<label><input type="radio" name="len" id="lx" value="x"><span>อื่นๆ</span></label>';
$('lens').onchange=e=>{custom=e.target.value==='x';if(custom){sync();return}const a=mins($('st').value);if(a!==null)$('en').value=hm((a+ +e.target.value)%1440);sync()};
$('cats').onchange=()=>picked=true;$('ti').oninput=()=>{if(!picked&&$('ti').value.trim())$('c-'+guess($('ti').value)).checked=true};
$('days').innerHTML=DS.map((d,i)=>`<label><input type="checkbox" id="d${i}" aria-label="วัน${DN[i]}"><span>${d}</span></label>`).join('');
const vals=()=>({title:$('ti').value.trim(),start:mins($('st').value),end:mins($('en').value),cat:document.querySelector('[name=cat]:checked')?.value||'work',rep:!$('r0').checked,days:$('r1').checked?[0,1,2,3,4,5,6]:$('r2').checked?[...WD]:[0,1,2,3,4,5,6].filter(i=>$('d'+i).checked),note:$('no').value.trim()});
function sync(){const v=vals();$('days').hidden=!$('r3').checked;const ln=v.start===null||v.end===null?-1:len(v);const ot=custom||!LENS.includes(ln);LENS.forEach(n=>$('l'+n).checked=!ot&&n===ln);$('lx').checked=ot;$('enl').hidden=!ot;$('err').hidden=true;
 $('dur').textContent=ln<=0?'':(ot?'รวม '+span(ln):'ถึง '+hm(v.end))+(v.end<v.start?' ของวันถัดไป':'');$('dur').style.marginTop=$('dur').textContent?'8px':0}
function fill(v){$('ti').value=v.title||'';$('st').value=v.start==null?'':hm(v.start);$('en').value=v.end==null?'':hm(v.end);$('c-'+(CAT[v.cat]?v.cat:'work')).checked=true;$(!v.rep?'r0':v.days.length===7?'r1':String(v.days)===String(WD)?'r2':'r3').checked=true;for(let i=0;i<7;i++)$('d'+i).checked=v.days.includes(i);$('no').value=v.note||'';sync()}
function openForm(x,pre,draft){edit=x||null;custom=false;picked=!!x||!!draft;$('quick').hidden=!!x;$('more').open=!!x?.note;const d=dt(sel);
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
 if(v.rep){x.days=v.days;x.from=edit?.from||(sel<tk()?sel:tk());if(edit?.until)x.until=edit.until;for(const k of['gen','core','sp'])if(edit?.[k])x[k]=true}else x.date=edit?.date||sel;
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
  if(okK(x.date))y.date=x.date;else{y.days=x.days.filter(d=>Number.isInteger(d)&&d>=0&&d<7);y.from=okK(x.from)?x.from:tk();if(okK(x.until))y.until=x.until;for(const k of['gen','core','sp'])if(x[k]===true)y[k]=true}return[x.id,y]});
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
 store=localStore();const priv=false;
 store.start(i=>{items=i;if(!ready){ready=true;let off=false;try{off=localStorage.getItem('daily-schedule-intro2')==='off'}catch{}$('intro').hidden=off||priv&&!i.length;if(store.fresh){store.fresh=false;apply(BASE,true)}clearTimeout(slow);$('add').disabled=$('move').disabled=$('tmpl').disabled=false;say('')}render();if(draft){const x=items.find(y=>y.id===draft.id);if(x||!draft.id)openForm(x,{},draft.v);draft=null}},m=>{marks=m;render()})}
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

