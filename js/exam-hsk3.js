/* ================= Kiểm tra tổng hợp ở cấp HSK 3 (bước 6 HSK 3, 11–14/12/2026) =================
   Trang #thi ở HSK 3: kiểm tra nhanh từ vựng (dùng lại bài của HSK 1, đọc từ 18 bài HSK 3, lưu lv: 3)
   và đề mô phỏng dạng HSK 3 mới, 70 câu, dữ liệu ở js/data-exam-hsk3.js (window.EXAM3).
   Dạng đề theo 《新版HSK（1-6级）考试结构与样题示例》 (汉考国际, 12/2025), phần cấp 3:
     Nghe 30 câu (~23 phút): P1 hội thoại, chọn hình A–F (1–10) · P2 hội thoại 2 lượt (11–15) và 4 lượt (16–20), chọn 1/3
       · P3 đoạn độc thoại, chọn 1/3 (21–30).
     Đọc 30 câu (30 phút): P1 ghép câu với câu đáp A–F (31–40) · P2 chọn từ điền vào câu (41–45) và hội thoại (46–50)
       · P3 đoạn ngắn 1 câu hỏi (51–56), đoạn dài 2 câu hỏi (57–60).
     Viết 10 câu (20 phút): P1 nhìn pinyin, viết chữ Hán (61–65) · P2 đặt câu với từ cho sẵn (66–70).
   Viết P2 máy không chấm được: web hiện câu mẫu để người học tự đối chiếu, phần này không tính điểm.
   Thang điểm do web đặt (1 điểm/câu máy chấm, tổng 65, mốc tham khảo 39 = 60%): web chưa xác minh được thang điểm chính thức.
   HSK 1 (js/modules2.js) và HSK 2 (js/exam-hsk2.js) không đổi: trang #thi chỉ chuyển sang đây khi đang ở HSK 3. */
(function(){
const A=window.App, D=window.EXAM3;
if(!A)return;
const {S,save,$,$$,esc,shuffle,ICON,speak}=A;
A.levelOnly('thi',[1,2,3]);

const LET='ABCDEF', MIN=73, MAX=65, PASS=39;
const share=(a,b)=>[...a].some(c=>b.includes(c));
const ln=(who,s)=>{const [h,p,m]=s.split('|');return {who,raw:h.trim(),h:h.replace(/\s+/g,''),p:(p||'').trim(),m:(m||'').trim()}};
const opt=s=>{const [h,p,m]=s.split('|');return {h:h.replace(/\s+/g,''),p:(p||'').trim(),m:(m||'').trim()}};
const lines=s=>s.trim().split('\n').map(l=>l.trim()).filter(Boolean);
const br=s=>{const m=s.match(/\[([^\]]+)\]/);return m?m[1]:''};
const blank=s=>s.replace(/\s+/g,'').replace(/\[[^\]]+\]/,'（　）');
function blocks(src){
  return src.trim().split(/\n?## /).filter(b=>b.trim()).map(b=>{const [head,...rows]=b.trim().split('\n');const it={t:head.trim(),lines:[],qs:[]};
    rows.forEach(r=>{r=r.trim();if(!r)return;const c=r[0];
      if(c==='?')it.qs.push({q:ln('',r.slice(1).trim()),a:[]});
      else if(c==='+'||c==='-'){if(it.qs.length)it.qs[it.qs.length-1].a.push(opt(r.slice(1).trim()))}
      else{const i=r.indexOf('|');it.lines.push(ln(r.slice(0,i),r.slice(i+1)))}});
    return it});
}

/* ---------- kho câu ---------- */
let P=null;
function pools(){
  if(P)return P;
  const WMAP=new Map();
  A.ALL_WORDS.filter(w=>w.cap30>=1&&w.cap30<=3).forEach(w=>{if(!WMAP.has(w.h))WMAP.set(w.h,w)});
  const L1=lines(D.L1).map(l=>{const f=l.split('|');const a=ln('A',f.slice(1,4).join('|')),b=ln('B',f.slice(4,7).join('|'));return {key:f[0],a,b,h:a.h+b.h}});
  const NG=blocks(D.NGHE), DOC=blocks(D.DOC);
  const R1=lines(D.R1).map(l=>{const f=l.split('|');return {kind:f[0],q:ln('',f.slice(1,4).join('|')),a:ln('',f.slice(4,7).join('|'))}});
  const r2=(l,dlg)=>{const [cat,s,p,m,x]=l.split('|');
    return {cat,dlg,w:br(s),wp:br(p),full:s.replace(/[\s[\]‖]/g,''),hs:s.split('‖').map(blank),ps:p.split('‖').map(t=>t.trim().replace(/\[[^\]]+\]/,'（　）')),
      fh:s.split('‖').map(t=>t.replace(/[[\]]/g,'').trim()),fp:p.split('‖').map(t=>t.replace(/[[\]]/g,'').trim()),ms:m.split('‖').map(t=>t.trim()),x:(x||'').split(/\s+/).filter(Boolean)}};
  const R2S=lines(D.R2S).map(l=>r2(l,false)), R2D=lines(D.R2D).map(l=>r2(l,true));
  const SHUXIE=new Set([...D.SHUXIE]);
  const W1=lines(D.W1).map(l=>{const [s,p,m]=l.split('|');return {c:br(s),cp:br(p),raw:s.replace(/[[\]]/g,''),h:blank(s),p:p.replace(/[[\]]/g,''),m}});
  const W2=lines(D.W2).map(l=>{const f=l.split('|');return {w:f[0],wp:f[1],wm:f[2],ex:ln('',f.slice(3,6).join('|'))}});
  P={WMAP,L1,NG,DOC,R1,R2S,R2D,SHUXIE,W1,W2};
  return P;
}

/* ---------- tạo đề ---------- */
const hp=x=>({h:x.h,p:x.p||''});
const txtOpts=a=>shuffle(a.map((o,k)=>({...o,ok:k===0})));
/* nhóm hình A–F: 5 hội thoại + 1 hình thừa; hình của câu khác không xuất hiện trong hội thoại đang xét */
function picGroup(pool,usedKey){
  for(let t=0;t<300;t++){
    const items=[];
    for(const it of shuffle(pool.filter(x=>!usedKey.has(x.key)))){if(items.length>=5)break;
      if(items.some(o=>it.h.includes(o.key)||o.h.includes(it.key)))continue;items.push(it)}
    if(items.length<5)continue;
    const extra=shuffle(pool.filter(x=>!usedKey.has(x.key)&&!items.includes(x))).find(x=>!items.some(o=>o.h.includes(x.key)));
    if(!extra)continue;
    return {items,bank:shuffle([...items.map(o=>o.key),extra.key])};
  }
  return null;
}
function wordGroup(pool){
  for(let t=0;t<300;t++){
    const items=[],cats=new Set();
    for(const it of shuffle(pool)){if(items.length>=5)break;
      if(cats.has(it.cat))continue;
      if(items.some(o=>o.full.includes(it.w)||it.full.includes(o.w)||o.x.includes(it.w)||it.x.includes(o.w)||share(o.w,it.w)))continue;
      items.push(it);cats.add(it.cat)}
    if(items.length<5)continue;
    const extra=shuffle(pool.filter(o=>!cats.has(o.cat))).find(o=>!items.some(it=>it.full.includes(o.w)||it.x.includes(o.w)||share(it.w,o.w)));
    if(!extra)continue;
    return {items,bank:shuffle([...items,extra]).map(o=>({h:o.w,p:o.wp}))};
  }
  return null;
}
function build(){
  const {L1,NG,DOC,R1,R2S,R2D,W1,W2}=pools();
  const Q=[], push=(sec,part,o)=>Q.push({sec,part,...o});
  /* Nghe P1 */
  const usedKey=new Set();
  for(let g=0;g<2;g++){const r=picGroup(L1,usedKey);if(!r)continue;r.bank.forEach(k=>usedKey.add(k));
    r.items.forEach(x=>push('l',1,{grp:'l1'+g,kind:'bank',bank:r.bank.map(h=>({h})),l1:x,word:x.key,audio:x.a.h+' '+x.b.h,
      opts:r.bank.map(k=>({pic:k,ok:k===x.key}))}))}
  /* Nghe P2, P3 */
  const ngq=(x,part)=>push('l',part,{kind:'txt',ng:x,audio:x.lines.map(l=>l.h).join(' ')+' 问：'+x.qs[0].q.h,opts:txtOpts(x.qs[0].a)});
  shuffle(NG.filter(x=>x.t==='hoi2')).slice(0,5).forEach(x=>ngq(x,2));
  shuffle(NG.filter(x=>x.t==='hoi4')).slice(0,5).forEach(x=>ngq(x,2));
  shuffle(NG.filter(x=>x.t==='cau')).slice(0,10).forEach(x=>ngq(x,3));
  /* Đọc P1: 2 nhóm, mỗi nhóm 6 cặp khác loại, hiện 5 câu và 6 câu đáp */
  const usedQA=new Set();
  for(let g=0;g<2;g++)for(let t=0;t<200;t++){const pick=[],kinds=new Set();
    for(const x of shuffle(R1.filter(x=>!usedQA.has(x)))){if(pick.length>=6)break;if(kinds.has(x.kind))continue;pick.push(x);kinds.add(x.kind)}
    if(pick.length<6)continue;
    pick.forEach(x=>usedQA.add(x));
    const bank=shuffle(pick.map(x=>x.a));
    pick.slice(0,5).forEach(x=>push('r',1,{grp:'r1'+g,kind:'bankt',bank,qa:x,q:hp(x.q),opts:bank.map(a=>({h:a.h,p:a.p,ok:a===x.a}))}));
    break}
  /* Đọc P2 */
  [[R2S,'s'],[R2D,'d']].forEach(([pool,g])=>{const r=wordGroup(pool);if(!r)return;
    r.items.forEach(it=>push('r',2,{grp:'r2'+g,kind:'bankw',bank:r.bank,r2:it,word:it.w,opts:r.bank.map(b=>({h:b.h,p:b.p,ok:b.h===it.w}))}))});
  /* Đọc P3 */
  shuffle(DOC.filter(x=>x.t==='ngan')).slice(0,6).forEach(x=>push('r',3,{kind:'txt',doc:x,pass:x.lines[0],qq:x.qs[0],q:hp(x.qs[0].q),opts:txtOpts(x.qs[0].a)}));
  shuffle(DOC.filter(x=>x.t==='dai')).slice(0,2).forEach((x,g)=>x.qs.forEach(qq=>push('r',3,{grp:'r3d'+g,kind:'txt',doc:x,long:true,qq,q:hp(qq.q),opts:txtOpts(qq.a)})));
  /* Viết P1 */
  const w1=[];for(const x of shuffle(W1)){if(w1.length>=5)break;if(w1.some(o=>o.c===x.c))continue;w1.push(x)}
  w1.forEach(x=>push('w',1,{kind:'input',w1:x,word:x.c,opts:[{h:x.c,ok:true}]}));
  /* Viết P2: tự đối chiếu, không chấm */
  shuffle(W2).slice(0,5).forEach(x=>push('w',2,{kind:'self',w2:x,opts:[]}));
  return Q;
}

/* ---------- kiểm tra một đề ---------- */
const COUNT={l1:10,l2:10,l3:10,r1:10,r2:10,r3:10,w1:5,w2:5};
function check(Q){
  pools();
  const err=[],cnt={};
  Q.forEach((q,i)=>{const k=q.sec+q.part,id=`${k} câu ${i+1}`;cnt[k]=(cnt[k]||0)+1;
    if(q.kind==='self')return;
    const ok=q.opts.filter(o=>o.ok).length;if(ok!==1)err.push(`${id}: ${ok} đáp án đúng`);
    const keys=q.opts.map(o=>o.pic||o.h);if(new Set(keys).size!==keys.length)err.push(`${id}: đáp án trùng nhau`);
    q.opts.forEach(o=>{if(o.pic&&!(A.EMOJI[o.pic]||[]).length)err.push(`${id}: thiếu hình ${o.pic}`)});
    if(q.opts.some(o=>o.pic)){const em=q.opts.map(o=>(A.EMOJI[o.pic]||[]).join(''));if(new Set(em).size!==em.length)err.push(`${id}: hai hình giống nhau`)}
    const n={txt:3,bank:6,bankt:6,bankw:6,input:1}[q.kind];if(q.opts.length!==n)err.push(`${id}: số lựa chọn sai (${q.opts.length})`);
    if(q.kind==='bank')q.opts.forEach(o=>{if(!o.ok&&q.l1.h.includes(o.pic))err.push(`${id}: hình nhiễu ${o.pic} có trong hội thoại`)});
    if(q.kind==='bankw')q.opts.forEach(o=>{if(!o.ok&&(q.r2.full.includes(o.h)||q.r2.x.includes(o.h)))err.push(`${id}: từ nhiễu ${o.h} đặt được vào câu`)});
    if(q.kind==='input'&&(!P.SHUXIE.has(q.w1.c)||[...q.w1.c].length!==1))err.push(`${id}: chữ cần viết ${q.w1.c} không thuộc 150 书写字 HSK 3`);
  });
  for(const k in COUNT)if(cnt[k]!==COUNT[k])err.push(`Phần ${k}: có ${cnt[k]||0} câu, cần ${COUNT[k]}`);
  if(Q.length!==70)err.push(`Đề có ${Q.length} câu, cần 70`);
  [...new Set(Q.filter(q=>q.grp&&q.kind!=='txt').map(q=>q.grp))].forEach(g=>{const a=Q.filter(q=>q.grp===g).map(q=>q.opts.findIndex(o=>o.ok));if(new Set(a).size!==a.length)err.push(`Nhóm ${g}: hai câu cùng một đáp án`)});
  [...new Set(Q.filter(q=>q.qa).map(q=>q.grp))].forEach(g=>{const ks=Q.filter(q=>q.grp===g).map(q=>q.qa.kind);if(new Set(ks).size!==ks.length)err.push(`Nhóm ${g}: hai câu hỏi cùng loại`)});
  return err;
}
A.hsk3Build=build; A.hsk3Check=check; A.hsk3Pools=pools;

/* ---------- trang chủ ---------- */
const PNAME={l1:'Nghe · Phần 1',l2:'Nghe · Phần 2',l3:'Nghe · Phần 3',r1:'Đọc · Phần 1',r2:'Đọc · Phần 2',r3:'Đọc · Phần 3',w1:'Viết · Phần 1',w2:'Viết · Phần 2'};
const PDESC={l1:'Nghe hội thoại, chọn hình phù hợp trong các hình A–F.',l2:'Nghe hội thoại hai hoặc bốn lượt và câu hỏi, chọn đáp án đúng.',l3:'Nghe một đoạn nói và câu hỏi, chọn đáp án đúng.',
  r1:'Chọn câu đáp phù hợp (A–F) cho mỗi câu.',r2:'Chọn từ (A–F) điền vào chỗ trống trong câu hoặc hội thoại.',r3:'Đọc đoạn văn, chọn đáp án đúng.',
  w1:'Nhìn pinyin, viết chữ Hán vào chỗ trống.',w2:'Đặt một câu có từ cho sẵn. Máy không chấm phần này: sau khi nộp bài, bạn tự so với câu mẫu.'};
const PARTS=Object.keys(COUNT);
function home(root){
  A.cleanup();
  const hist=(S.exams||[]).filter(h=>h.lv===3).slice(-8).reverse(), nw=A.ALLWORDS.length;
  root.innerHTML=`<h2 class="sect">Kiểm tra tổng hợp HSK 3</h2>
  <p class="lead">Đề luyện tập nội bộ, mỗi lần làm sẽ ra đề mới. <b>Đây không phải đề thi HSK chính thức.</b> Có hai chế độ: đề mô phỏng theo dạng câu của đề HSK 3 mới, và kiểm tra nhanh từ vựng của ${nw} thẻ từ trong 18 bài HSK 3.</p>
  <details class="curmore"><summary>Đề này dùng những gì</summary><ul>
    <li><b>Từ vựng:</b> đề mô phỏng chỉ dùng từ vựng thi HSK 1–3 của đề cương thi HSK 2025, tên riêng 大明, 小文, 王 và số đếm. Từ mở rộng theo giáo trình không có trong đề.</li>
    <li><b>Câu hỏi:</b> do web soạn riêng cho đề này, chưa có giáo viên bản ngữ duyệt.</li>
    <li><b>Viết:</b> chữ cần viết lấy từ danh sách 150 chữ phải viết của HSK 3 trong đề cương.</li>
    <li><b>Dạng đề:</b> theo tài liệu cấu trúc đề và câu mẫu HSK mới của 汉考国际 (công bố 12/2025). Số câu và số phần giống tài liệu; thời gian, thang điểm và mốc là của bài luyện. Xem thông tin chính thức tại <a href="https://www.chinesetest.cn" target="_blank" rel="noopener">chinesetest.cn</a>.</li></ul></details>
  ${A.voicePicker()}
  <div class="exmodes">
    <div class="tcard exmode"><span class="pill">Mô phỏng dạng HSK</span><b>Đề mô phỏng dạng HSK 3 (mới)</b>
      <p>70 câu, ${MIN} phút, theo cấu trúc đề HSK 3 mới do 汉考国际 công bố.</p>
      <p><b>Nghe (30 câu):</b> nghe hội thoại, chọn hình · hội thoại hai và bốn lượt · đoạn độc thoại. Mỗi câu nghe tối đa 2 lần. Đề nghe dùng một giọng đọc của máy, nên câu hỏi gọi người nói bằng tên.</p>
      <p><b>Đọc (30 câu):</b> ghép câu với câu đáp · chọn từ điền chỗ trống · đọc đoạn văn trả lời câu hỏi. Mặc định không hiện pinyin; bạn có thể bật trong bài.</p>
      <p><b>Viết (10 câu):</b> nhìn pinyin, gõ chữ Hán (cần bộ gõ tiếng Trung) · đặt câu với từ cho sẵn.</p>
      <p><b>Chấm điểm (do web đặt, chỉ để tham khảo):</b> 65 câu máy chấm, mỗi câu 1 điểm, mốc tự đánh giá ${PASS}. Câu 66–70 (đặt câu) không tính điểm: bạn tự so với câu mẫu.</p>
      <div class="row l"><button class="btn primary" id="h3start">Làm đề mô phỏng</button></div></div>
    <div class="tcard exmode"><span class="pill">Từ vựng</span><b>Kiểm tra nhanh từ vựng</b>
      <p>40 câu trắc nghiệm, 30 phút, từ ${nw} thẻ của 18 bài HSK 3.</p>
      <p><b>Nghe (20 câu):</b> nghe từ, chọn chữ Hán · nghe câu, chọn nghĩa.</p>
      <p><b>Đọc (20 câu):</b> chọn nghĩa của từ · chọn pinyin đúng · chọn từ điền vào chỗ trống.</p>
      <p><b>Chấm điểm (do web đặt):</b> mỗi câu 2,5 điểm, tổng 100, mốc tự đánh giá 60.</p>
      <div class="row l"><button class="btn" id="e3start">Kiểm tra nhanh</button></div></div>
  </div>
  ${hist.length?`<div class="sec"><h3>Lịch sử làm bài HSK 3</h3><div class="hist">${hist.map(h=>{const hk=h.mode==='hsk3',max=h.max||100,pass=h.pass||60;
    return `<div><span>${esc(h.d)} · ${hk?'Mô phỏng HSK 3':'Kiểm tra nhanh'}</span><span>${hk?`Nghe ${h.l}/30 · Đọc ${h.r}/30 · Viết ${h.w}/5`:`Nghe ${h.l}/20 · Đọc ${h.r}/20`}</span><b style="color:${h.s>=pass?'var(--ok)':'var(--cinnabar)'}">${h.s}/${max} điểm</b></div>`}).join('')}</div></div>`:''}`;
  $('#h3start').onclick=()=>run(root); $('#e3start').onclick=()=>A.examRun(root,false); A.bindPicker();
}
A.examHome3=home;

/* ---------- làm bài ---------- */
const txt=o=>`<span class="htx"><span class="hz">${esc(o.h)}</span>${o.p?`<small>${esc(o.p)}</small>`:''}</span>`;
const r2html=it=>it.hs.map((h,k)=>`<div class="e3dl">${it.dlg?`<b>${'AB'[k]}：</b>`:''}${txt({h,p:it.ps[k]})}</div>`).join('');
const w1html=it=>{const [a,b]=it.h.split('（　）');return `<span class="htx"><span class="hz">${esc(a)}<span class="w1b"><small>${esc(it.cp)}</small>（　　）</span>${esc(b)}</span></span>`};
function explain(q,k,ok){
  const E=A.explain, pick=k>=0?q.opts[k]:null, L=x=>E?E.line(x.raw||x.h,x.p,x.m):`<div>${esc(x.h)} ${esc(x.p||'')} ${esc(x.m||'')}</div>`;
  const W=h=>{const w=P.WMAP.get(h);return w?`<span class="hz">${esc(w.h)}</span> ${esc(A.pyPlain(w.p))} (${esc(w.m)})`:`<span class="hz">${esc(h)}</span>`};
  const fr=(head,body)=>E?E.frame(ok,head,body):head+body, row=(t,h)=>E?E.row(t,h):`<p><b>${t}:</b> ${h}</p>`;
  const O=o=>`<span class="hz">${esc(o.h)}</span> ${esc(o.p)}${o.m?` (${esc(o.m)})`:''}`;
  try{
    if(q.l1)return fr(L(q.l1.a)+L(q.l1.b),row('Vì sao đúng',`Hội thoại nhắc đến ${W(q.l1.key)}.`)+(pick&&!ok?row('Bạn chọn',`${W(pick.pic)}, không có trong hội thoại.`):''));
    if(q.ng){const qq=q.ng.qs[0];return fr(q.ng.lines.map(L).join('')+L({...qq.q,raw:'问：'+qq.q.raw}),row('Đáp án',O(qq.a[0]))+(pick&&!ok?row('Bạn chọn',`${O(pick)}, không khớp với nội dung đã nghe.`):''))}
    if(q.doc)return fr(L(q.doc.lines[0])+L(q.qq.q),row('Đáp án',O(q.qq.a[0]))+(pick&&!ok?row('Bạn chọn',`${O(pick)}, đoạn văn không nói như vậy.`):''));
    if(q.qa)return fr(L(q.qa.q)+L(q.qa.a),pick&&!ok?row('Bạn chọn',`<span class="hz">${esc(pick.h)}</span>, câu này không đáp đúng câu hỏi.`):'');
    if(q.r2)return fr(q.r2.fh.map((h,j)=>L({raw:h,p:q.r2.fp[j],m:q.r2.ms[j]})).join(''),row('Vì sao đúng',`Chỗ trống cần ${W(q.r2.w)}.`)+(pick&&!ok?row('Bạn chọn',`<span class="hz">${esc(pick.h)}</span>, đặt vào chỗ trống thì không hợp nghĩa.`):''));
    if(q.w1)return fr(L({raw:q.w1.raw,p:q.w1.p,m:q.w1.m}),row('Chữ cần viết',`<span class="hz">${esc(q.w1.c)}</span> ${esc(q.w1.cp)}`)+(E&&E.wordNote?row('Ghi nhớ',E.wordNote(q.w1.c)):''));
  }catch(e){}
  return '';
}
function run(root){
  A.cleanup(); pools();
  /* gọi qua A.hsk3Build để công cụ kiểm thử theo dõi được đề vừa tạo */
  let Q=A.hsk3Build(),tries=0; while(check(Q).length&&tries++<20)Q=A.hsk3Build();
  const N=Q.length, ans=new Array(N).fill(-1), typed=new Array(N).fill(''), plays=new Array(N).fill(2), self=new Array(N).fill(0); let left=MIN*60,done=false,rec=null;
  const answered=i=>['input','self'].includes(Q[i].kind)?typed[i].trim()!=='':ans[i]>=0;
  const bankHTML=q=>q.kind==='bank'?`<div class="pbank">${q.bank.map((w,k)=>`<div class="pb"><kbd>${LET[k]}</kbd>${A.pic(w.h,52)}</div>`).join('')}</div>`
    :q.kind==='txt'&&q.long?`<div class="qtext hq e3doc">${txt(q.doc.lines[0])}</div>`
    :`<div class="tbank">${q.bank.map((w,k)=>`<div class="tb"><kbd>${LET[k]}</kbd>${txt(w)}</div>`).join('')}</div>`;
  const qhtml=(q,i)=>{const letters=['bank','bankt','bankw'].includes(q.kind);
    return `<div class="qitem" id="q${i}"><span class="qnum">Câu ${i+1}</span>
    ${q.audio?`<div class="row l"><button class="btn sm" data-play="${i}">${ICON.spk} Nghe <span>(còn 2 lần)</span></button></div>`:''}
    ${q.pass&&!q.long?`<div class="qtext hq e3doc">${txt(q.pass)}</div>`:''}
    ${q.r2?`<div class="qtext hq">${r2html(q.r2)}</div>`:q.w1?`<div class="qtext hq">${w1html(q.w1)}</div>`:q.w2?`<div class="qtext hq">${txt({h:q.w2.w,p:q.w2.wp})}</div>`:q.q?`<div class="qtext hq">${txt(q.q)}</div>`:''}
    ${q.kind==='input'?`<div class="row l w2in"><input class="inp" id="in${i}" data-in="${i}" maxlength="2" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh" placeholder="Gõ chữ Hán" aria-label="Chữ Hán cho câu ${i+1}"></div>`
    :q.kind==='self'?`<div class="w3in"><textarea class="inp" id="in${i}" data-in="${i}" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh" placeholder="Đặt một câu có từ ${esc(q.w2.w)}" aria-label="Câu của bạn cho câu ${i+1}"></textarea></div>`
    :`<div class="opts ${letters?'letters':'one'}">${q.opts.map((o,k)=>`<button class="opt" data-q="${i}" data-k="${k}" aria-label="${LET[k]}"><kbd>${LET[k]}</kbd>${letters?'':`<span>${txt(o)}</span>`}</button>`).join('')}</div>`}
    <div class="qexp" id="x${i}"></div></div>`};
  const sec={l:'一、听力 · Nghe',r:'二、阅读 · Đọc',w:'三、书写 · Viết'};
  let lastSec='';
  const showPy=!!S.e3py;
  root.innerHTML=`<div class="exhead"><b>Đề mô phỏng dạng HSK 3</b><span class="meta" id="eprog">Đã làm 0/${N}</span><span class="clock" id="eclock">${MIN}:00</span><button class="btn primary sm" id="esub">Nộp bài</button></div>
    <p class="meta" style="margin:6px 0 0">Đề luyện tập nội bộ mô phỏng dạng câu của đề HSK 3 mới, không phải đề thi chính thức.</p>
    <label class="e3pyt"><input type="checkbox" id="e3py" ${showPy?'checked':''}> Hiện pinyin (đề thật không có)</label>
    <div class="e3wrap ${showPy?'':'nopy'}" id="e3wrap">
    ${PARTS.map(k=>{const qs=Q.map((q,i)=>[q,i]).filter(([q])=>q.sec+q.part===k);if(!qs.length)return '';
      const head=k[0]!==lastSec?(lastSec=k[0],`<h3 class="sect2">${sec[k[0]]}</h3>`):'';
      const groups=[...new Set(qs.map(([q])=>q.grp||''))];
      return `${head}<div class="hpart"><h4 class="eyebrow">${PNAME[k]} (câu ${qs[0][1]+1}–${qs[qs.length-1][1]+1})</h4><p class="meta">${PDESC[k]}</p>
      ${groups.map(g=>{const gq=qs.filter(([q])=>(q.grp||'')===g);return `${g?bankHTML(gq[0][0]):''}<div class="qlist">${gq.map(([q,i])=>qhtml(q,i)).join('')}</div>`}).join('')}</div>`}).join('')}
    </div>
    <div class="row" style="margin-top:20px"><button class="btn primary" id="esub2">Nộp bài</button></div><div id="eres"></div>`;
  window.scrollTo(0,0);
  $('#e3py').onchange=e=>{S.e3py=e.target.checked;save();$('#e3wrap').classList.toggle('nopy',!S.e3py)};
  const prog=()=>{$('#eprog').textContent=`Đã làm ${Q.filter((q,i)=>answered(i)).length}/${N}`};
  $$('[data-play]',root).forEach(b=>b.onclick=()=>{const i=+b.dataset.play;if(done||plays[i]<=0)return;plays[i]--;
    b.querySelector('span').textContent=plays[i]?`(còn ${plays[i]} lần)`:'(hết lượt nghe)';speak(Q[i].audio,false,b);if(!plays[i])b.disabled=true});
  $$('.opt',root).forEach(b=>b.onclick=()=>{if(done)return;const i=+b.dataset.q;ans[i]=+b.dataset.k;
    $$(`.opt[data-q="${i}"]`,root).forEach(x=>x.classList.toggle('sel',x===b));prog()});
  $$('[data-in]',root).forEach(inp=>inp.oninput=()=>{if(done)return;typed[+inp.dataset.in]=inp.value;prog()});
  const clock=$('#eclock');
  A.addTimer(setInterval(()=>{if(done)return;left--;clock.textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;clock.classList.toggle('low',left<300);if(left<=0)submit(true)},1000));
  let confirmT=0;
  const trySubmit=e=>{const blank=Q.filter((q,i)=>!answered(i)).length;
    if(blank&&Date.now()-confirmT>4000){confirmT=Date.now();e.currentTarget.textContent=`Còn ${blank} câu trống, bấm lần nữa để nộp`;return}
    submit(false)};
  $('#esub').onclick=trySubmit; $('#esub2').onclick=trySubmit;
  const selfLine=()=>{const n=self.filter(x=>x===1).length,m=self.filter(x=>x).length;
    const el=$('#e3self');if(el)el.textContent=m?`Bạn tự đánh giá ${n}/5 câu đặt đúng (đã xem ${m}/5 câu).`:'Chưa tự đánh giá câu nào.';
    if(rec){rec.w2self=n;save()}};
  function submit(timeout){
    if(done)return; done=true; A.cleanup(); A.stopSpeak?A.stopSpeak():('speechSynthesis' in window&&speechSynthesis.cancel());
    const pc={},sc={l:0,r:0,w:0};
    Q.forEach((q,i)=>{const k=q.sec+q.part;
      $$(`[data-in="${i}"]`,root).forEach(x=>{x.disabled=true});
      if(q.kind==='self'){
        $('#q'+i).classList.add('selfq');
        $('#x'+i).innerHTML=`<b>Không chấm</b> · Tự so với câu mẫu${A.explain?A.explain.frame(false,A.explain.line(q.w2.ex.raw,q.w2.ex.p,q.w2.ex.m),A.explain.row('Từ cho sẵn',`<span class="hz">${esc(q.w2.w)}</span> ${esc(q.w2.wp)} (${esc(q.w2.wm)})`)+A.explain.row('Lưu ý','Câu mẫu chỉ là một cách đặt câu. Câu của bạn đúng nếu có từ cho sẵn, đúng ngữ pháp và có nghĩa.')):`<div>${esc(q.w2.ex.h)} ${esc(q.w2.ex.p)} ${esc(q.w2.ex.m)}</div>`}
          <div class="row l"><button class="btn sm" data-self="${i}" data-v="1">Câu của tôi đúng</button><button class="btn sm" data-self="${i}" data-v="2">Chưa đúng</button></div>`;
        return}
      const ok=q.kind==='input'?typed[i].replace(/\s+/g,'')===q.w1.c:ans[i]>=0&&q.opts[ans[i]].ok;
      pc[k]=(pc[k]||0)+(ok?1:0); if(ok)sc[q.sec]++;
      else if(q.word&&answered(i)&&A.srs&&P.WMAP.has(q.word))A.srs.flag(q.word);
      $('#q'+i).classList.add(ok?'right':'wrong');
      $$(`.opt[data-q="${i}"]`,root).forEach((b,kk)=>{b.disabled=true;if(q.opts[kk].ok)b.classList.add('ok');else if(kk===ans[i])b.classList.add('bad')});
      $$(`[data-play="${i}"]`,root).forEach(b=>{b.disabled=false;b.querySelector('span').textContent='(nghe lại)';b.onclick=()=>speak(q.audio,false,b)});
      const status=ok?'<b style="color:var(--ok)">Đúng</b>':answered(i)?'<b style="color:var(--cinnabar)">Sai</b>':'<b style="color:var(--cinnabar)">Bỏ trống</b>';
      const key=q.kind==='input'?`Đáp án <span class="hz">${esc(q.w1.c)}</span>${typed[i].trim()&&!ok?` · bạn viết <span class="hz">${esc(typed[i].trim())}</span>`:''}`:`Đáp án ${LET[q.opts.findIndex(o=>o.ok)]}`;
      $('#x'+i).innerHTML=`${status} · ${key}${explain(q,ans[i],ok)}`;
    });
    $$('[data-self]',root).forEach(b=>b.onclick=()=>{const i=+b.dataset.self;self[i]=+b.dataset.v;
      $$(`[data-self="${i}"]`,root).forEach(x=>x.classList.toggle('sel',x===b));selfLine()});
    const s=sc.l+sc.r+sc.w, pass=s>=PASS;
    rec={d:new Date().toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}),l:sc.l,r:sc.r,w:sc.w,s,mode:'hsk3',lv:3,max:MAX,pass:PASS,parts:PARTS.map(k=>pc[k]||0),w2self:0};
    S.exams=(S.exams||[]).concat(rec).slice(-30); rec=S.exams[S.exams.length-1]; save();
    A.addXP(10+s,'Đề mô phỏng dạng HSK 3',`${s}/${MAX} điểm · Nghe ${sc.l}/30 · Đọc ${sc.r}/30 · Viết ${sc.w}/5`);
    $('#eres').innerHTML=`<div class="result" style="margin-top:24px"><div class="seal ${pass?'':'long'}">${pass?'良':'加油'}</div>
      <h2>${s} / ${MAX} điểm</h2><p class="gloss">${timeout?'Hết giờ, bài đã được nộp. ':''}${pass?`Qua mốc tham khảo ${PASS} điểm`:`Chưa tới mốc tham khảo ${PASS} điểm, cố lên nhé`}</p>
      <div class="rstats"><div><b>${sc.l}/30</b><small>Nghe</small></div><div><b>${sc.r}/30</b><small>Đọc</small></div><div><b>${sc.w}/5</b><small>Viết P1</small></div></div>
      <div class="hsk-parts">${PARTS.filter(k=>k!=='w2').map(k=>`<div><span>${PNAME[k]}</span><b>${pc[k]||0}/${COUNT[k]}</b></div>`).join('')}<div><span>${PNAME.w2}</span><b>không chấm</b></div></div>
      <p class="meta" id="e3self">Chưa tự đánh giá câu nào.</p>
      <p class="meta">Câu 66–70 (đặt câu) máy không chấm được, không tính vào ${MAX} điểm: kéo xuống từng câu để so với câu mẫu và tự đánh dấu. Thang điểm và mốc ${PASS} do web đặt để bạn tự so sánh giữa các lần làm, không phải tiêu chuẩn chính thức.</p>
      <div class="row"><button class="btn primary" id="eagain">Làm đề mới</button><button class="btn" id="ehome">Xem lịch sử</button></div></div>`;
    $('#esub').disabled=true; $('#esub2').hidden=true;
    $('#eagain').onclick=()=>run(root); $('#ehome').onclick=()=>home(root);
    $('#eres').scrollIntoView({block:'start'});
    A.toast(`Bạn được ${s}/${MAX} điểm. Kéo xuống để xem từng câu.`);
  }
}
A.hsk3Run=run;
})();
