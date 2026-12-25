/* ================= Gắn điểm ngữ pháp (window.GRAMMAR) vào bài học =================
   Mỗi điểm ngữ pháp thuộc bài SỚM NHẤT mà mọi từ trong công thức và ví dụ đều đã được dạy (bài đó hoặc bài trước).
   Tính tự động từ dữ liệu, không ghi tay số bài:
   - Câu ví dụ trong data-extra.js viết liền, không cách từ. Một câu được coi là "học được ở bài N" nếu tách được
     toàn bộ thành các từ có trong bài 1..N (quy hoạch động, không phụ thuộc cách tách tham lam).
   - Chữ không thuộc từ nào trong danh sách thẻ học được ghi lại là "từ ngoài danh sách" để báo, không làm đổi số bài.
   - Câu bài tập không dùng để xếp bài; câu nào cần từ của bài sau thì ghi lại để báo. */
(function(){
const A=window.App, G=window.GRAMMAR||[], UNITS=A.ALL_UNITS||A.UNITS, LEVEL=A.LEVEL||1;
/* Mỗi thẻ thuộc một cấp (g.lv, mặc định 1) và chỉ được xếp vào bài của cấp đó: thẻ cấp 1 chỉ xét từ của bài 1–22
   (từ HSK 2 trong ví dụ cấp 1 vẫn tính là "ngoài danh sách", như trước khi có HSK 2), thẻ cấp 2 không xếp sớm hơn bài đầu của HSK 2. */
const lvOf=g=>+(g&&g.lv)||1, LV=L=>{const us=UNITS.filter(u=>(u.L||1)===L);return us.length?{lo:us[0].n,hi:us[us.length-1].n}:null};
const RANGE={}; (A.LEVELS||[{L:1},{L:2}]).forEach(({L})=>{const r=LV(L);if(r)RANGE[L]=r});
let LO=1, LAST=(RANGE[1]||{hi:UNITS.length}).hi;
const inLv=(L,f)=>{const r=RANGE[L]||RANGE[1],a=LO,b=LAST;LO=r.lo;LAST=r.hi;try{return f()}finally{LO=a;LAST=b}};
/* nhãn cấp theo 语法大纲 của đề cương thi HSK 2025 (js/data-gram-cap.js, B4): chỉ là nhãn, không đổi bài hay tiến độ */
const capTxt=c=>({'1':'HSK 1 thi','1+':'HSK 1 thi · có phần mở rộng','2':'Mở rộng · HSK 2','3':'Mở rộng · HSK 3','2-3':'Mở rộng · HSK 2–3','gt':'Mở rộng · theo giáo trình'})[c]||'';
/* khi học HSK 2 (bước 4 của HSK 2): thẻ cấp 2 là "HSK 2 thi"; thẻ HSK 1 hiện ở mục ôn lại ghi rõ là thẻ HSK 1 */
const capTxt2=c=>({'1':'HSK 1 · ôn ở HSK 2','1+':'HSK 1 · có phần HSK 2','2':'HSK 2 thi','2-3':'HSK 2 thi · có phần HSK 3','gt':'Mở rộng · theo giáo trình'})[c]||'';
/* khi học HSK 3 (bước ngữ pháp HSK 3): thẻ cấp 3 là "HSK 3 thi"; thẻ HSK 1–2 ở mục ôn lại ghi rõ thẻ thuộc cấp nào */
A.gramTag=g=>{const c=g&&g.cap;if(!c)return '';const esc=A.esc;
  if(LEVEL>=3){const L=lvOf(g),t=L===LEVEL?({[LEVEL]:`HSK ${LEVEL} thi`,'gt':'Mở rộng · theo giáo trình'})[c.c]:`HSK ${L} · ôn ở HSK ${LEVEL}`;if(!t)return '';return ` <span class="ctag ${L===LEVEL&&c.c===String(LEVEL)?'c-thi':'c-mr'}" title="${esc('语法大纲: '+c.dc)}">${t}</span>`}
  if(LEVEL===2){const t=capTxt2(c.c);if(!t)return '';return ` <span class="ctag ${c.c[0]==='2'?'c-thi':'c-mr'}" title="${esc('语法大纲: '+c.dc)}">${t}</span>`}
  if(!capTxt(c.c))return '';
  return ` <span class="ctag ${c.c[0]==='1'?'c-thi':'c-mr'}" title="${esc('语法大纲: '+c.dc+(c.mr?' · Ngoài HSK 1: '+c.mr:''))}">${capTxt(c.c)}</span>`};
A.gramMr=g=>{const c=g&&g.cap;if(LEVEL>=3&&lvOf(g)<LEVEL)return '';return c&&c.mr&&(c.c==='1+'||c.c==='gt')?`<p class="gmr">${c.c==='gt'?'Ngoài đề cương thi HSK':'Phần mở rộng (ngoài HSK 1 thi)'}: ${A.esc(c.mr)}.</p>`:''};
/* bài một từ được dạy = bài sớm nhất có từ đó trong danh sách từ vựng HOẶC trong câu mẫu.
   Lý do: ngữ pháp cần được giải thích ở chỗ người học gặp từ lần đầu. Hiện các hư từ 是 吗 的 有 了 在 đã nằm ở bài 1–3
   và ví dụ ngữ pháp chỉ dùng từ của bài 1–3, nên các điểm ngữ pháp cơ bản rơi vào bài 1–3.
   STRICT=true: chỉ tính danh sách từ vựng. */
const STRICT=false;
const WU=new Map(), VU=new Map();
UNITS.forEach(u=>u.words.forEach(w=>{if(!VU.has(w.h)||VU.get(w.h)>u.n)VU.set(w.h,u.n)}));
VU.forEach((n,h)=>WU.set(h,n));
if(!STRICT)UNITS.forEach(u=>u.sents.forEach(s=>s.tokens.forEach(t=>{if(WU.has(t)&&WU.get(t)>u.n)WU.set(t,u.n)})));
const MAXLEN=Math.max(...[...WU.keys()].map(k=>[...k].length));
const runs=s=>String(s).match(/[㐀-鿿]+/g)||[];

/* tách một đoạn chữ Hán bằng từ của bài 1..N, ít chữ lạ nhất; trả về {miss, parts:[{w,u}|{w,u:null}]} */
function segRun(run,N){
  const c=[...run], n=c.length, best=new Array(n+1).fill(null); best[0]={miss:0,parts:[]};
  for(let i=0;i<n;i++){const b=best[i]; if(!b)continue;
    const put=(j,p,m)=>{const cand={miss:b.miss+m,parts:[...b.parts,p]}; const o=best[j];
      if(!o||cand.miss<o.miss||(cand.miss===o.miss&&cand.parts.length<o.parts.length))best[j]=cand};
    put(i+1,{w:c[i],u:null},1);
    for(let L=1;L<=Math.min(MAXLEN,n-i);L++){const w=c.slice(i,i+L).join(''),u=WU.get(w); if(u!=null&&u<=N)put(i+L,{w,u},0)}
  }
  return best[n];
}
/* bài sớm nhất học được câu s; kèm từ quyết định số bài và các chữ ngoài danh sách */
function sentUnit(s){
  const rs=runs(s); if(!rs.length)return {unit:1,words:[],unknown:[]};
  const full=rs.map(r=>segRun(r,LAST)), floor=full.reduce((a,x)=>a+x.miss,0);
  let N=1; for(;N<LAST;N++){if(rs.reduce((a,r)=>a+segRun(r,N).miss,0)===floor)break}
  const parts=rs.flatMap(r=>segRun(r,N).parts);
  const unknown=[]; let cur=''; parts.forEach(p=>{if(p.u==null)cur+=p.w;else if(cur){unknown.push(cur);cur=''}}); if(cur)unknown.push(cur);
  return {unit:Math.max(LO,N),words:parts.filter(p=>p.u!=null),unknown};
}
const qFull=q=>q[0].includes('___')?q[0].replace('___',q[1][0]):q[1][0];

const ALL=G.map((g,i)=>inLv(lvOf(g),()=>{
  const fRuns=runs(g.f).map(r=>sentUnit(r)), ex=g.ex.map(([h])=>({h,...sentUnit(h)}));
  /* g.bai (thẻ HSK 3): bài giáo trình dạy điểm này (tài liệu Hương Phạm). Thẻ không xếp sớm hơn bài đó;
     nếu ví dụ cần từ của bài sau thì vẫn lùi theo từ (auto lớn hơn), công cụ kiểm tra báo trường hợp này. */
  const auto=Math.max(1,...fRuns.map(x=>x.unit),...ex.map(x=>x.unit)), minU=g.bai?(RANGE[lvOf(g)]||{lo:1}).lo+g.bai-1:1, unit=Math.max(auto,minU);
  /* từ làm số bài lớn nhất (để biết vì sao điểm ngữ pháp nằm ở bài đó) */
  const all=[...fRuns.flatMap(x=>x.words),...ex.flatMap(x=>x.words)], top=all.filter(w=>w.u===unit).map(w=>w.w);
  const qs=g.q.map(q=>{const full=qFull(q),r=sentUnit(full),opt=q[1].map(o=>({o,...sentUnit(o)}));
    return {s:q[0],full,unit:r.unit,unknown:r.unknown,later:r.words.filter(w=>w.u>unit).map(w=>`${w.w} (bài ${A.bn(w.u)})`),
      optLater:opt.filter(o=>o.unit>unit||o.unknown.length).map(o=>o.unknown.length?`${o.o} (ngoài danh sách)`:`${o.o} (bài ${A.bn(o.unit)})`)}});
  return {i,g,unit,auto,minU,by:[...new Set(top)],
    exUnknown:ex.filter(x=>x.unknown.length).map(x=>({h:x.h,unknown:x.unknown})),
    fUnknown:fRuns.flatMap(x=>x.unknown),
    qIssues:qs.filter(q=>q.later.length||q.unknown.length||q.optLater.length)};
}));
/* danh sách hiển thị: chỉ thẻ của cấp đang học */
const LIST=ALL.filter(x=>lvOf(x.g)===LEVEL);
/* cấp chưa có thẻ ngữ pháp riêng (HSK 3 trước bước 4): trang #nguphap báo đang biên soạn thay vì hiện danh sách rỗng */
if(LEVEL>2&&!LIST.length)A.levelOnly('nguphap',(A.LEVELS||[]).map(x=>x.L).filter(L=>L<LEVEL&&ALL.some(y=>lvOf(y.g)===L)));
/* HSK 2 / HSK 3: thẻ cấp dưới mà bảng đối chiếu đề cương (window.GRAM_DC2 trong js/data-gram-hsk2.js, GRAM_DC3 trong
   js/data-gram-hsk3.js) dùng cho một mục của cấp đang học, để ôn lại */
const DCT=new Set((window['GRAM_DC'+LEVEL]||[]).flatMap(([,c])=>c));
const REVIEW=LEVEL>=2?ALL.filter(x=>lvOf(x.g)<LEVEL&&DCT.has(x.g.t)):[];
const forUnit=n=>ALL.filter(x=>x.unit===n);
/* thẻ một điểm ngữ pháp (dùng chung cho tab Ngữ pháp trong bài và mục #nguphap) */
function card(x,{num,unitLink,from1}={}){
  const {esc,ICON}=A, g=x.g, tap=A.tap||esc, d=g.det;
  /* ví dụ có từ học ở bài sau bài của thẻ thì ghi rõ */
  const late=h=>{const n=inLv(lvOf(g),()=>sentUnit(h).unit);return n>x.unit?` <span class="xtag">có từ bài ${A.bn(n)}</span>`:''};
  const det=d?`<details class="gdet"><summary>Cách dùng, so sánh và lỗi hay gặp</summary><dl>
    <div><dt>Vị trí trong câu</dt><dd>${esc(d.v)}</dd></div><div><dt>Khi nào dùng</dt><dd>${esc(d.k)}</dd></div><div><dt>Khi nào không dùng</dt><dd>${esc(d.x)}</dd></div><div><dt>Dễ nhầm với</dt><dd>${esc(d.s)}</dd></div>
    ${d.l&&d.l.length?`<div><dt>Lỗi người Việt hay mắc</dt><dd><ul class="gerr">${d.l.map(([a,b,w])=>`<li><span class="no hz">${esc(a)}</span> → <span class="yes hz">${tap(b)}</span>${late(b)}<br>${esc(w)}</li>`).join('')}</ul></dd></div>`:''}
    <div><dt>Bài tập</dt><dd>${g.q.length} câu, làm ở nút bài tập ngữ pháp.</dd></div></dl></details>`:'';
  return `<div class="gp"><h3>${num!=null?num+'. ':''}${esc(g.t)}${unitLink?` <a class="gunit" href="#hoc" data-gu="${x.unit}">học ở Bài ${A.bn(x.unit)}</a>`:''}${from1?` <span class="meta">đã học ở HSK ${lvOf(g)}, bài ${A.bn(x.unit)}</span>`:''}${A.gramTag(g)}</h3><span class="f">${esc(g.f)}</span><p>${esc(g.d)}</p>${A.gramMr(g)}
    <ul>${g.ex.map(([h,m])=>`<li><button class="btn sm" data-h="${esc(h)}" style="padding:2px 8px;margin-right:6px" aria-label="Nghe câu">${ICON.spk}</button><span class="hz">${tap(h)}</span> — ${esc(m)}${late(h)}</li>`).join('')}</ul>${det}</div>`;
}
/* câu bài tập điền từ, cùng cách hiển thị với bài tập ở mục #nguphap */
function rounds(items){
  const {esc,shuffle,speak}=A;
  return items.map(({g,q})=>{const [s,opts,m]=q;const full=s.includes('___');
    return {prompt:`<div class="q">${esc(g.t)}</div><div class="mid">${esc(s.replace('___','＿＿'))}</div><div class="q">${esc(m)}</div>`, cols:full?'':'one',
      gq:{g,q},options:shuffle(opts.map((o,k)=>({ok:k===0,v:o,html:`<span class="hz" style="font-size:${full?26:20}px">${esc(o)}</span>`}))),
      reveal:`Công thức: ${esc(g.f)}`, after:()=>{if(full)speak(s.replace('___',opts[0]))}}});
}
/* bấm "học ở Bài N": mở tab Ngữ pháp của bài đó */
document.addEventListener('click',e=>{const a=e.target.closest('[data-gu]');if(!a)return;e.preventDefault();
  const S=A.S;S.unit=+a.dataset.gu;S.tab='gram';S.prev=false;A.save();if(location.hash==='#hoc')A.route();else location.hash='hoc'});

A.gram={list:LIST,review:REVIEW,all:ALL,forUnit,unitOf:i=>ALL[i]&&ALL[i].unit,sentUnit:(s,L)=>inLv(L||LEVEL,()=>sentUnit(s)),wordUnit:h=>WU.get(h),vocabUnit:h=>VU.get(h),STRICT,card,rounds};
})();
