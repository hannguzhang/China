/* ================= Kiểm tra tổng hợp ở cấp HSK 4 (bước 6 HSK 4, 24/12/2026) =================
   Trang #thi ở HSK 4: kiểm tra nhanh từ vựng (dùng lại bài của HSK 1, từ của 40 bài HSK 4, lưu lv: 4)
   và đề mô phỏng dạng HSK 4 mới, 70 câu, dữ liệu ở js/data-exam-hsk4.js (window.EXAM4).
   Dạng đề theo《HSK（四级）考试结构与样题》của 中外语言交流合作中心 (2025):
     Nghe 32 câu (~20 phút): P1 hội thoại 2 lượt (1–7) và 4 lượt (8–14) · P2 đoạn ngắn (15–19), đoạn dài nhiều câu hỏi (20–32).
     Đọc 32 câu (30 phút): P1 chọn từ điền vào câu (33–37) và hội thoại (38–42) · P2 đoạn ngắn câu hỏi ★ (43–50), đoạn dài (51–57)
       · P3 đặt câu trở lại chỗ trống trong đoạn văn (58–64).
     Viết 6 câu (25 phút): P1 đặt câu với từ cho sẵn (65–69) · P2 viết bài ít nhất 80 chữ (70).
   Trắc nghiệm có 4 lựa chọn. Phần viết máy không chấm được: web hiện câu mẫu và bài mẫu để tự đối chiếu, không tính điểm.
   Thang điểm do web đặt (1 điểm/câu máy chấm, tổng 64, mốc tham khảo 39 ≈ 60%). */
(function(){
const A=window.App, D=window.EXAM4;
if(!A||!D)return;
const {S,save,$,$$,esc,shuffle,ICON}=A;
A.levelOnly('thi',[1,2,3,4]);

const LET='ABCDEF', MIN=77, MAX=64, PASS=39, CHU=80;
const nen=s=>s.replace(/\s+/g,''), share=(a,b)=>[...a].some(c=>b.includes(c));
const T3=x=>({raw:x[0],h:nen(x[0]),p:x[1],m:x[2]});
const CHO='（　）', trong=s=>s.replace(/\[[^\]]+\]/,CHO), bo=s=>s.replace(/[[\]]/g,'');
const hanCount=s=>(s.match(/[㐀-鿿]/g)||[]).length;

/* ---------- kho câu ---------- */
let P=null;
function pools(){
  if(P)return P;
  const WMAP=new Map(); A.ALL_WORDS.filter(w=>w.cap30>=1&&w.cap30<=4).forEach(w=>{if(!WMAP.has(w.h))WMAP.set(w.h,w)});
  const khoi=x=>({t:x.t,lines:x.l.map(l=>({who:l[0],...T3(l.slice(1))})),qs:x.qs.map(q=>({q:T3(q.q),a:q.a.map(T3),y:q.y}))});
  const tu=dlg=>x=>({...x,dlg,cat:x.c,full:nen(bo(x.h.join('')))});
  P={WMAP,NG:D.NGHE.map(khoi),DOC:D.DOC.map(khoi),R1S:D.TUCAU.map(tu(false)),R1D:D.TUTHOAI.map(tu(true)),
    CHEN:D.CHEN.map(x=>({n:+x.t,y:x.y,lines:x.l.map(l=>({...T3(l),cut:!!l[3]}))})),
    W1:D.DATCAU.map(x=>({w:x.w,wp:x.p,wm:x.m,ex:T3(x.ex)})),W2:D.BAIVIET.map(x=>({q:T3(x.q),g:x.g,ex:T3(x.ex)}))};
  return P;
}

/* ---------- tạo đề ---------- */
const txtOpts=a=>shuffle(a.map((o,k)=>({...o,ok:k===0})));
/* 5 từ khác loại cho 5 chỗ trống; không từ nào của nhóm đặt được vào hai câu */
function wordGroup(pool){
  for(let t=0;t<300;t++){
    const items=[],cats=new Set();
    for(const it of shuffle(pool)){if(items.length>=5)break;
      if(cats.has(it.cat)||items.some(o=>o.full.includes(it.w)||it.full.includes(o.w)||o.x.includes(it.w)||it.x.includes(o.w)||share(o.w,it.w)))continue;
      items.push(it);cats.add(it.cat)}
    if(items.length===5)return {items,bank:shuffle(items).map(o=>({h:o.w,p:o.wp}))};
  }
  return null;
}
function build(){
  const {NG,DOC,R1S,R1D,CHEN,W1,W2}=pools(), Q=[], push=(sec,part,o)=>Q.push({sec,part,...o});
  const lay=(K,t,n)=>shuffle(K.filter(x=>x.t===t)).slice(0,n);
  const nghe=(x,part,grp)=>x.qs.forEach(qq=>push('l',part,{kind:'txt',ng:x,qq,...(grp?{grp,long:true}:{}),opts:txtOpts(qq.a)}));
  lay(NG,'hoi2',7).forEach(x=>nghe(x,1)); lay(NG,'hoi4',7).forEach(x=>nghe(x,1));
  lay(NG,'ngan',5).forEach(x=>nghe(x,2)); [...lay(NG,'dai',5),...lay(NG,'dai3',1)].forEach((x,g)=>nghe(x,2,'l2d'+g));
  [[R1S,'s'],[R1D,'d']].forEach(([K,g])=>{const r=wordGroup(K);if(r)r.items.forEach(it=>push('r',1,{grp:'r1'+g,kind:'bankw',bank:r.bank,r1:it,word:it.w,opts:r.bank.map(b=>({h:b.h,p:b.p,ok:b.h===it.w}))}))});
  lay(DOC,'ngan',8).forEach(x=>push('r',2,{kind:'txt',doc:x,qq:x.qs[0],opts:txtOpts(x.qs[0].a)}));
  [...lay(DOC,'dai2',2),...lay(DOC,'dai3',1)].forEach((x,g)=>x.qs.forEach(qq=>push('r',2,{grp:'r2d'+g,kind:'txt',doc:x,long:true,qq,opts:txtOpts(qq.a)})));
  [3,4].forEach(n=>{const x=shuffle(CHEN.filter(c=>c.n===n))[0], cut=x.lines.filter(l=>l.cut), bank=shuffle(cut);
    cut.forEach((l,k)=>push('r',3,{grp:'r3'+n,kind:'chen',chen:x,bank,nth:k,line:l,opts:bank.map(b=>({h:b.h,p:b.p,ok:b===l}))}))});
  shuffle(W1).slice(0,5).forEach(x=>push('w',1,{kind:'self',w1:x,opts:[]}));
  push('w',2,{kind:'bai',w2:shuffle(W2)[0],opts:[]});
  return Q;
}

/* ---------- kiểm tra một đề ---------- */
const COUNT={l1:14,l2:18,r1:10,r2:15,r3:7,w1:5,w2:1};
const TU=q=>q.kind==='self'||q.kind==='bai';
function check(Q){
  pools();
  const err=[],cnt={};
  Q.forEach((q,i)=>{const k=q.sec+q.part,id=`${k} câu ${i+1}`;cnt[k]=(cnt[k]||0)+1;
    if(TU(q))return;
    const ok=q.opts.filter(o=>o.ok).length;if(ok!==1)err.push(`${id}: ${ok} đáp án đúng`);
    if(new Set(q.opts.map(o=>o.h)).size!==q.opts.length)err.push(`${id}: đáp án trùng nhau`);
    const n=q.kind==='chen'?q.chen.n:q.kind==='bankw'?5:4;if(q.opts.length!==n)err.push(`${id}: số lựa chọn sai (${q.opts.length})`);
    if(q.kind==='bankw')q.opts.forEach(o=>{if(!o.ok&&(q.r1.full.includes(o.h)||q.r1.x.includes(o.h)))err.push(`${id}: từ nhiễu ${o.h} đặt được vào câu`)});
  });
  for(const k in COUNT)if(cnt[k]!==COUNT[k])err.push(`Phần ${k}: có ${cnt[k]||0} câu, cần ${COUNT[k]}`);
  if(Q.length!==70)err.push(`Đề có ${Q.length} câu, cần 70`);
  [...new Set(Q.filter(q=>q.bank).map(q=>q.grp))].forEach(g=>{const a=Q.filter(q=>q.grp===g).map(q=>q.opts.findIndex(o=>o.ok));if(new Set(a).size!==a.length)err.push(`Nhóm ${g}: hai câu cùng một đáp án`)});
  return err;
}
A.hsk4Build=build; A.hsk4Check=check; A.hsk4Pools=pools;

/* ---------- trang chủ ---------- */
const PNAME={l1:'Nghe · Phần 1',l2:'Nghe · Phần 2',r1:'Đọc · Phần 1',r2:'Đọc · Phần 2',r3:'Đọc · Phần 3',w1:'Viết · Phần 1',w2:'Viết · Phần 2'};
const PDESC={l1:'Nghe hội thoại hai hoặc bốn lượt và câu hỏi, chọn đáp án đúng.',l2:'Nghe một đoạn và câu hỏi, chọn đáp án đúng. Đoạn dài có hai hoặc ba câu hỏi, đọc liền nhau sau đoạn.',
  r1:'Chọn từ (A–E) điền vào chỗ trống trong câu hoặc hội thoại. Mỗi từ dùng một lần.',r2:'Đọc đoạn văn, chọn đáp án đúng.',r3:'Đặt các câu cho sẵn trở lại đúng chỗ trống trong đoạn văn.',
  w1:'Đặt một câu có từ cho sẵn. Máy không chấm phần này: sau khi nộp bài, bạn tự so với câu mẫu.',w2:'Viết một bài ít nhất 80 chữ theo đề. Máy chỉ đếm chữ, không chấm: sau khi nộp bài, bạn tự so với bài mẫu.'};
const PARTS=Object.keys(COUNT);
function home(root){
  A.cleanup();
  const hist=(S.exams||[]).filter(h=>h.lv===4).slice(-8).reverse(), nw=A.ALLWORDS.length;
  root.innerHTML=`<h2 class="sect">Kiểm tra tổng hợp HSK 4</h2>
  <p class="lead">Đề luyện tập nội bộ, mỗi lần làm sẽ ra đề mới. <b>Đây không phải đề thi HSK chính thức.</b> Có hai chế độ: đề mô phỏng theo dạng câu của đề HSK 4 mới, và kiểm tra nhanh từ vựng của ${nw} thẻ từ trong 40 bài HSK 4.</p>
  <details class="curmore"><summary>Đề này dùng những gì</summary><ul>
    <li><b>Từ vựng:</b> đề mô phỏng chỉ dùng từ vựng thi HSK 1–4 của đề cương thi HSK 2025, tên riêng và số đếm.</li>
    <li><b>Câu hỏi:</b> do web soạn riêng cho đề này, chưa có giáo viên bản ngữ duyệt.</li>
    <li><b>Dạng đề:</b> theo tài liệu cấu trúc đề và câu mẫu HSK 4 mới của 中外语言交流合作中心. Số câu và số phần giống tài liệu; thời gian bấm giờ, thang điểm và mốc là của bài luyện. Xem thông tin chính thức tại <a href="https://www.chinesetest.cn" target="_blank" rel="noopener">chinesetest.cn</a>.</li></ul></details>
  ${A.voicePicker()}
  <div class="exmodes">
    <div class="tcard exmode"><span class="pill">Mô phỏng dạng HSK</span><b>Đề mô phỏng dạng HSK 4 (mới)</b>
      <p>70 câu, ${MIN} phút (tài liệu ghi khoảng 85 phút, có tính thời gian chuẩn bị).</p>
      <p><b>Nghe (32 câu):</b> hội thoại hai và bốn lượt · đoạn ngắn · đoạn dài hai hoặc ba câu hỏi. Mỗi lời nghe tối đa 2 lần, câu hỏi chỉ đọc thành tiếng.</p>
      <p><b>Đọc (32 câu):</b> chọn từ điền chỗ trống · đọc đoạn văn trả lời câu hỏi · đặt câu trở lại đoạn văn. Mặc định không hiện pinyin; bạn có thể bật trong bài.</p>
      <p><b>Viết (6 câu):</b> đặt câu với từ cho sẵn · viết bài ít nhất ${CHU} chữ (cần bộ gõ tiếng Trung).</p>
      <p><b>Chấm điểm (do web đặt, chỉ để tham khảo):</b> 64 câu máy chấm, mỗi câu 1 điểm, mốc tự đánh giá ${PASS}. Câu 65–70 (viết) không tính điểm: bạn tự so với câu mẫu và bài mẫu.</p>
      <div class="row l"><button class="btn primary" id="h4start">Làm đề mô phỏng</button></div></div>
    <div class="tcard exmode"><span class="pill">Từ vựng</span><b>Kiểm tra nhanh từ vựng</b>
      <p>40 câu trắc nghiệm, 30 phút, từ ${nw} thẻ của 40 bài HSK 4.</p>
      <p><b>Nghe (20 câu):</b> nghe từ, chọn chữ Hán · nghe câu, chọn nghĩa.</p>
      <p><b>Đọc (20 câu):</b> chọn nghĩa của từ · chọn pinyin đúng · chọn từ điền vào chỗ trống.</p>
      <p><b>Chấm điểm (do web đặt):</b> mỗi câu 2,5 điểm, tổng 100, mốc tự đánh giá 60.</p>
      <div class="row l"><button class="btn" id="e4start">Kiểm tra nhanh</button></div></div>
  </div>
  ${hist.length?`<div class="sec"><h3>Lịch sử làm bài HSK 4</h3><div class="hist">${hist.map(h=>{const hk=h.mode==='hsk4',max=h.max||100,pass=h.pass||60;
    return `<div><span>${esc(h.d)} · ${hk?'Mô phỏng HSK 4':'Kiểm tra nhanh'}</span><span>${hk?`Nghe ${h.l}/32 · Đọc ${h.r}/32`:`Nghe ${h.l}/20 · Đọc ${h.r}/20`}</span><b style="color:${h.s>=pass?'var(--ok)':'var(--cinnabar)'}">${h.s}/${max} điểm</b></div>`}).join('')}</div></div>`:''}`;
  $('#h4start').onclick=()=>run(root); $('#e4start').onclick=()=>A.examRun(root,false); A.bindPicker();
}
A.examHome4=home;

/* ---------- làm bài ---------- */
const txt=o=>`<span class="htx"><span class="hz">${esc(o.h)}</span>${o.p?`<small>${esc(o.p)}</small>`:''}</span>`;
const r1html=it=>it.h.map((h,k)=>`<div class="e3dl">${it.dlg?`<b>${'AB'[k]}：</b>`:''}${txt({h:nen(trong(h)),p:trong(it.p[k])})}</div>`).join('');
/* đoạn văn của Đọc P3: chỗ câu bị lấy ra ghi số câu */
const chenHTML=(x,first)=>{let k=0;const L=x.lines.map(l=>l.cut?{h:`（${first+(k++)}）＿＿＿＿`,p:`(${first+k-1}) ____`}:l);
  return txt({h:L.map(l=>l.h).join(''),p:L.map(l=>l.p).join(' ')})};
/* lời nghe: hội thoại đọc từng lượt, đoạn dài cắt theo câu (giọng mạng của Chrome có thể dừng giữa chừng khi câu quá dài), rồi tới câu hỏi */
const catCau=l=>(l.h.match(/[^。？！]+[。？！]*/g)||[l.h]).map((h,i)=>({who:l.who,h,...(i?{gap:250}:{})}));
const loiNghe=(x,qs,first)=>[...(x.lines.length>1?x.lines:catCau(x.lines[0])),...qs.map((q,i)=>({who:'Q',h:qs.length>1?`第${first+i}题：${q.q.h}`:`问：${q.q.h}`}))];
function explain(q,k,ok){
  const E=A.explain, pick=k>=0?q.opts[k]:null, L=x=>E?E.line(x.raw||x.h,x.p,x.m):`<div>${esc(x.h)} ${esc(x.p||'')} ${esc(x.m||'')}</div>`;
  const W=h=>{const w=P.WMAP.get(h);return w?`<span class="hz">${esc(w.h)}</span> ${esc(A.pyPlain(w.p))} (${esc(w.m)})`:`<span class="hz">${esc(h)}</span>`};
  const fr=(head,body)=>E?E.frame(ok,head,body):head+body, row=(t,h)=>E?E.row(t,h):`<p><b>${t}:</b> ${h}</p>`;
  const O=o=>`<span class="hz">${esc(o.h)}</span> ${esc(o.p)}${o.m?` (${esc(o.m)})`:''}`;
  try{
    if(q.qq){const src=(q.ng||q.doc).lines, dau=q.long&&q!==q.dau?'':src.map(L).join('');
      return fr(dau+L({...q.qq.q,raw:(q.ng?'问：':'★ ')+q.qq.q.raw}),row('Đáp án',O(q.qq.a[0]))+row('Vì sao đúng',esc(q.qq.y))+(pick&&!ok?row('Bạn chọn',O(pick)):''))}
    if(q.r1)return fr(q.r1.h.map((h,j)=>L({raw:bo(h),p:bo(q.r1.p[j]),m:q.r1.m[j]})).join(''),row('Vì sao đúng',`Chỗ trống cần ${W(q.r1.w)}.`)+(pick&&!ok?row('Bạn chọn',`${W(pick.h)}, đặt vào chỗ trống thì không hợp nghĩa.`):''));
    if(q.chen){const i=q.chen.lines.indexOf(q.line), a=q.chen.lines[i-1], b=q.chen.lines[i+1];
      return fr([a,q.line,b].filter(Boolean).map(L).join(''),q.nth===0?row('Cách nhận ra',esc(q.chen.y)):'')}
  }catch(e){}
  return '';
}
function run(root){
  A.cleanup(); pools();
  /* gọi qua A.hsk4Build để công cụ kiểm thử theo dõi được đề vừa tạo */
  let Q=A.hsk4Build(),tries=0; while(check(Q).length&&tries++<20)Q=A.hsk4Build();
  const N=Q.length, ans=new Array(N).fill(-1), typed=new Array(N).fill(''), self=new Array(N).fill(0); let left=MIN*60,done=false,rec=null;
  /* câu đầu của mỗi nhóm dài giữ nút nghe chung và lời giải đầy đủ */
  Q.forEach((q,i)=>{q.dau=q.long?Q.find(x=>x.grp===q.grp):q; q.so=i});
  const plays={}, nhom=q=>Q.filter(x=>x.grp===q.grp);
  const answered=i=>TU(Q[i])?typed[i].trim()!=='':ans[i]>=0;
  const nut=i=>`<div class="row l"><button class="btn sm" data-play="${i}">${ICON.spk} Nghe <span>(còn 2 lần)</span></button></div>`;
  const dauNhom=q=>q.ng?`<div class="qtext e4nghe"><p class="meta">Câu ${q.so+1}–${q.so+nhom(q).length}: nghe một đoạn rồi trả lời ${nhom(q).length} câu hỏi.</p>${nut(q.so)}</div>`
    :q.doc?`<div class="qtext hq e3doc">${txt(q.doc.lines[0])}</div>`
    :q.chen?`<div class="qtext hq e3doc">${chenHTML(q.chen,q.so+1)}</div><div class="tbank e4cau">${q.bank.map((w,k)=>`<div class="tb"><kbd>${LET[k]}</kbd>${txt(w)}</div>`).join('')}</div>`
    :`<div class="tbank">${q.bank.map((w,k)=>`<div class="tb"><kbd>${LET[k]}</kbd>${txt(w)}</div>`).join('')}</div>`;
  const qhtml=(q,i)=>{const letters=!!q.bank;
    return `<div class="qitem" id="q${i}"><span class="qnum">Câu ${i+1}</span>
    ${q.ng&&!q.long?nut(i):''}
    ${q.doc&&!q.long?`<div class="qtext hq e3doc">${txt(q.doc.lines[0])}</div>`:''}
    ${q.doc?`<div class="qtext hq">${q.long?'':'<span class="e4sao" aria-hidden="true">★</span> '}${txt(q.qq.q)}</div>`:q.r1?`<div class="qtext hq">${r1html(q.r1)}</div>`:q.chen?`<p class="meta">Chỗ trống số ${i+1}</p>`:q.w1?`<div class="qtext hq">${txt({h:q.w1.w,p:q.w1.wp})}</div>`:q.w2?`<div class="qtext hq">${txt(q.w2.q)}<p class="meta">${esc(q.w2.q.m)} Gợi ý: ${esc(q.w2.g)}.</p></div>`:''}
    ${q.kind==='self'?`<div class="w3in"><textarea class="inp" id="in${i}" data-in="${i}" rows="2" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh" placeholder="Đặt một câu có từ ${esc(q.w1.w)}" aria-label="Câu của bạn cho câu ${i+1}"></textarea></div>`
    :q.kind==='bai'?`<div class="w3in"><textarea class="inp" id="in${i}" data-in="${i}" rows="7" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh" placeholder="Viết bài ở đây" aria-label="Bài viết của bạn"></textarea><p class="meta" id="e4dem" aria-live="polite">0/${CHU} chữ</p></div>`
    :`<div class="opts ${letters?'letters':'one'}">${q.opts.map((o,k)=>`<button class="opt" data-q="${i}" data-k="${k}" aria-label="${LET[k]}${letters?'':'. '+esc(o.h)}"><kbd>${LET[k]}</kbd>${letters?'':`<span>${txt(o)}</span>`}</button>`).join('')}</div>`}
    <div class="qexp" id="x${i}"></div></div>`};
  const sec={l:'一、听力 · Nghe',r:'二、阅读 · Đọc',w:'三、书写 · Viết'};
  let lastSec='';
  const showPy=!!S.e3py;
  root.innerHTML=`<div class="exhead"><b>Đề mô phỏng dạng HSK 4</b><span class="meta" id="eprog">Đã làm 0/${N}</span><span class="clock" id="eclock">${MIN}:00</span><button class="btn primary sm" id="esub">Nộp bài</button></div>
    <p class="meta" style="margin:6px 0 0">Đề luyện tập nội bộ mô phỏng dạng câu của đề HSK 4 mới, không phải đề thi chính thức.</p>
    <label class="e3pyt"><input type="checkbox" id="e3py" ${showPy?'checked':''}> Hiện pinyin (đề thật không có)</label>
    <div class="e3wrap ${showPy?'':'nopy'}" id="e3wrap">
    ${PARTS.map(k=>{const qs=Q.map((q,i)=>[q,i]).filter(([q])=>q.sec+q.part===k);if(!qs.length)return '';
      const head=k[0]!==lastSec?(lastSec=k[0],`<h3 class="sect2">${sec[k[0]]}</h3>`):'', a=qs[0][1]+1, b=qs[qs.length-1][1]+1;
      const groups=[...new Set(qs.map(([q])=>q.grp||''))];
      return `${head}<div class="hpart"><h4 class="eyebrow">${PNAME[k]} (câu ${a===b?a:a+'–'+b})</h4><p class="meta">${PDESC[k]}</p>
      ${groups.map(g=>{const gq=qs.filter(([q])=>(q.grp||'')===g);return `${g?dauNhom(gq[0][0]):''}<div class="qlist">${gq.map(([q,i])=>qhtml(q,i)).join('')}</div>`}).join('')}</div>`}).join('')}
    </div>
    <div class="row" style="margin-top:20px"><button class="btn primary" id="esub2">Nộp bài</button></div><div id="eres"></div>`;
  window.scrollTo(0,0);
  $('#e3py').onchange=e=>{S.e3py=e.target.checked;save();$('#e3wrap').classList.toggle('nopy',!S.e3py)};
  const prog=()=>{$('#eprog').textContent=`Đã làm ${Q.filter((q,i)=>answered(i)).length}/${N}`};
  const phat=(i,b)=>{const q=Q[i];A.play4.run(loiNghe(q.ng,q.long?nhom(q).map(x=>x.qq):[q.qq],i+1),A.play4.rate(51),b)};
  A.onCleanup(()=>A.play4.stop());
  $$('[data-play]',root).forEach(b=>{const i=+b.dataset.play;plays[i]=2;b.onclick=()=>{if(done||plays[i]<=0)return;plays[i]--;
    b.querySelector('span').textContent=plays[i]?`(còn ${plays[i]} lần)`:'(hết lượt nghe)';phat(i,b);if(!plays[i])b.disabled=true}});
  $$('.opt',root).forEach(b=>b.onclick=()=>{if(done)return;const i=+b.dataset.q;ans[i]=+b.dataset.k;
    $$(`.opt[data-q="${i}"]`,root).forEach(x=>x.classList.toggle('sel',x===b));prog()});
  $$('[data-in]',root).forEach(inp=>inp.oninput=()=>{if(done)return;const i=+inp.dataset.in;typed[i]=inp.value;if(Q[i].kind==='bai')$('#e4dem').textContent=`${hanCount(inp.value)}/${CHU} chữ`;prog()});
  const clock=$('#eclock');
  A.addTimer(setInterval(()=>{if(done)return;left--;clock.textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;clock.classList.toggle('low',left<300);if(left<=0)submit(true)},1000));
  let confirmT=0;
  const trySubmit=e=>{const blank=Q.filter((q,i)=>!answered(i)).length;
    if(blank&&Date.now()-confirmT>4000){confirmT=Date.now();e.currentTarget.textContent=`Còn ${blank} câu trống, bấm lần nữa để nộp`;return}
    submit(false)};
  $('#esub').onclick=trySubmit; $('#esub2').onclick=trySubmit;
  const NW=Q.filter(TU).length;
  const selfLine=()=>{const n=self.filter(x=>x===1).length,m=self.filter(x=>x).length;
    const el=$('#e3self');if(el)el.textContent=m?`Bạn tự đánh giá ${n}/${NW} câu viết đạt (đã xem ${m}/${NW} câu).`:'Chưa tự đánh giá câu viết nào.';
    if(rec){rec.w2self=n;save()}};
  function submit(timeout){
    if(done)return; done=true; A.cleanup(); A.play4.stop(); 'speechSynthesis' in window&&speechSynthesis.cancel();
    const pc={},sc={l:0,r:0}, E=A.explain;
    Q.forEach((q,i)=>{const k=q.sec+q.part;
      $$(`[data-in="${i}"]`,root).forEach(x=>{x.disabled=true});
      if(TU(q)){
        const x=q.w1||q.w2, bai=q.kind==='bai', n=bai?hanCount(typed[i]):0;
        const than=bai?E.row('Đề bài',`${esc(x.q.h)} ${esc(x.q.m)}`)+E.row('Lưu ý',`Bài của bạn có ${n} chữ${n<CHU?`, chưa đủ ${CHU} chữ`:''}. Bài mẫu chỉ là một cách viết: hãy xem bài của bạn đã đúng đề, đủ chữ và rõ ý chưa.`)
          :E.row('Từ cho sẵn',`<span class="hz">${esc(x.w)}</span> ${esc(x.wp)} (${esc(x.wm)})`)+E.row('Lưu ý','Câu mẫu chỉ là một cách đặt câu. Câu của bạn đúng nếu có từ cho sẵn, đúng ngữ pháp và có nghĩa.');
        $('#q'+i).classList.add('selfq');
        $('#x'+i).innerHTML=`<b>Không chấm</b> · Tự so với ${bai?'bài':'câu'} mẫu${E.frame(false,E.line(x.ex.raw,x.ex.p,x.ex.m),than)}
          <div class="row l"><button class="btn sm" data-self="${i}" data-v="1">${bai?'Bài':'Câu'} của tôi đạt</button><button class="btn sm" data-self="${i}" data-v="2">Chưa đạt</button></div>`;
        return}
      const ok=ans[i]>=0&&q.opts[ans[i]].ok;
      pc[k]=(pc[k]||0)+(ok?1:0); if(ok)sc[q.sec]++;
      else if(q.word&&answered(i)&&A.srs&&P.WMAP.has(q.word))A.srs.flag(q.word);
      $('#q'+i).classList.add(ok?'right':'wrong');
      $$(`.opt[data-q="${i}"]`,root).forEach((b,kk)=>{b.disabled=true;if(q.opts[kk].ok)b.classList.add('ok');else if(kk===ans[i])b.classList.add('bad')});
      $$(`[data-play="${i}"]`,root).forEach(b=>{b.disabled=false;b.querySelector('span').textContent='(nghe lại)';b.onclick=()=>phat(i,b)});
      const status=ok?'<b style="color:var(--ok)">Đúng</b>':answered(i)?'<b style="color:var(--cinnabar)">Sai</b>':'<b style="color:var(--cinnabar)">Bỏ trống</b>';
      $('#x'+i).innerHTML=`${status} · Đáp án ${LET[q.opts.findIndex(o=>o.ok)]}${explain(q,ans[i],ok)}`;
    });
    $$('[data-self]',root).forEach(b=>b.onclick=()=>{const i=+b.dataset.self;self[i]=+b.dataset.v;
      $$(`[data-self="${i}"]`,root).forEach(x=>x.classList.toggle('sel',x===b));selfLine()});
    const s=sc.l+sc.r, pass=s>=PASS;
    rec={d:new Date().toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}),l:sc.l,r:sc.r,s,mode:'hsk4',lv:4,max:MAX,pass:PASS,parts:PARTS.map(k=>pc[k]||0),w2self:0};
    S.exams=(S.exams||[]).concat(rec).slice(-30); rec=S.exams[S.exams.length-1]; save();
    A.addXP(10+s,'Đề mô phỏng dạng HSK 4',`${s}/${MAX} điểm · Nghe ${sc.l}/32 · Đọc ${sc.r}/32`);
    $('#eres').innerHTML=`<div class="result" style="margin-top:24px"><div class="seal ${pass?'':'long'}">${pass?'良':'加油'}</div>
      <h2>${s} / ${MAX} điểm</h2><p class="gloss">${timeout?'Hết giờ, bài đã được nộp. ':''}${pass?`Qua mốc tham khảo ${PASS} điểm`:`Chưa tới mốc tham khảo ${PASS} điểm, cố lên nhé`}</p>
      <div class="rstats"><div><b>${sc.l}/32</b><small>Nghe</small></div><div><b>${sc.r}/32</b><small>Đọc</small></div></div>
      <div class="hsk-parts">${PARTS.map(k=>`<div><span>${PNAME[k]}</span><b>${k[0]==='w'?'không chấm':`${pc[k]||0}/${COUNT[k]}`}</b></div>`).join('')}</div>
      <p class="meta" id="e3self">Chưa tự đánh giá câu viết nào.</p>
      <p class="meta">Câu 65–70 (viết) máy không chấm được, không tính vào ${MAX} điểm: kéo xuống từng câu để so với câu mẫu, bài mẫu và tự đánh dấu. Thang điểm và mốc ${PASS} do web đặt để bạn tự so sánh giữa các lần làm, không phải tiêu chuẩn chính thức.</p>
      <div class="row"><button class="btn primary" id="eagain">Làm đề mới</button><button class="btn" id="ehome">Xem lịch sử</button></div></div>`;
    $('#esub').disabled=true; $('#esub2').hidden=true;
    $('#eagain').onclick=()=>run(root); $('#ehome').onclick=()=>home(root);
    $('#eres').scrollIntoView({block:'start'});
    A.toast(`Bạn được ${s}/${MAX} điểm. Kéo lên để xem từng câu.`);
  }
}
A.hsk4Run=run;
})();
