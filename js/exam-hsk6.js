/* ================= Kiểm tra tổng hợp ở cấp HSK 6 (bước 6 HSK 6, 25/12/2026) =================
   Trang #thi ở HSK 6: kiểm tra nhanh từ vựng (dùng lại bài của HSK 1, từ của 69 bài HSK 6, lưu lv: 6)
   và đề mô phỏng dạng HSK 6 mới, 82 câu, dữ liệu ở js/data-exam-hsk6.js (window.EXAM6, tạo từ docs/HSK6-NGUON-DE-THI.txt).
   Dạng đề theo《HSK（六级）笔试 考试结构与样题》của 中外语言交流合作中心 (2025):
     Nghe 40 câu (~30 phút): P1 đoạn ngắn, chọn câu đúng với nội dung (1–8) · P2 năm bài nói dài (9–28) · P3 ba cuộc phỏng vấn (29–40).
     Đọc 40 câu (40 phút): P1 hai đoạn, mỗi chỗ trống 4 lựa chọn (41–50) · P2 hai đoạn, đặt lại vế câu, thừa một vế (51–60) · P3 năm bài đọc (61–80).
     Viết 2 câu (45 phút): P1 văn bản thực dụng ít nhất 150 chữ (81) · P2 bài nêu ý kiến ít nhất 300 chữ (82).
   Phần viết máy không chấm được: web hiện bài mẫu để tự đối chiếu, không tính điểm. Bài thi nói (thi riêng) không có ở đây.
   Thang điểm do web đặt (1 điểm/câu máy chấm, tổng 80, mốc tham khảo 48 = 60%). */
(function(){
const A=window.App, D=window.EXAM6;
if(!A||!D)return;
const {S,save,$,$$,esc,shuffle,ICON}=A;
A.levelOnly('thi',(A.LEVELS||[]).map(x=>x.L).filter(L=>L<5||L===6||A['examHome'+L]));

const LET='ABCDEF', MIN=115, MAX=80, PASS=48, CHU={1:150,2:300};
const nen=s=>s.replace(/\s+/g,'');
const T3=x=>({raw:x[0],h:nen(x[0]),p:x[1],m:x[2]});
const hanCount=s=>(s.match(/[㐀-鿿]/g)||[]).length;

/* ---------- kho câu ---------- */
let P=null;
const VAI={女:'A',男:'B'};
function pools(){
  if(P)return P;
  const khoi=x=>({lines:x.l.map(l=>({who:VAI[l[0]]||'',vai:l[0],...T3(l.slice(1))})),qs:(x.qs||[{a:x.a,y:x.y}]).map(q=>({q:q.q?T3(q.q):null,a:q.a.map(T3),y:q.y}))});
  const viet=x=>({q:T3(x.q),g:x.g,ex:T3(x.ex)});
  P={NGAN:D.NGAN.map(khoi),DAI:D.DAI.map(khoi),PHONG:D.PHONG.map(khoi),DOC:D.DOC.map(khoi),
    DIEN:D.DIEN.map(x=>({s:x.s.map(T3),m:x.m,o:x.o.map(o=>({a:o.a.map(T3),y:o.y}))})),
    CHEN:D.CHEN.map(x=>({y:x.y,lines:x.l.filter(l=>l[3]!==2).map(l=>({...T3(l),cut:l[3]===1})),thua:T3(x.l.find(l=>l[3]===2))})),
    W1:D.VIET1.map(viet),W2:D.VIET2.map(viet)};
  return P;
}

/* ---------- tạo đề ---------- */
const txtOpts=a=>shuffle(a.map((o,k)=>({...o,ok:k===0})));
function build(){
  const K=pools(), Q=[], push=(sec,part,o)=>Q.push({sec,part,...o}), lay=(k,n)=>shuffle(K[k]).slice(0,n);
  const bai=(x,sec,part,loai,grp)=>x.qs.forEach(qq=>push(sec,part,{kind:'txt',[loai]:x,qq,...(grp?{grp,long:true}:{}),opts:txtOpts(qq.a)}));
  lay('NGAN',8).forEach(x=>bai(x,'l',1,'ng')); lay('DAI',5).forEach((x,g)=>bai(x,'l',2,'ng','l2d'+g)); lay('PHONG',3).forEach((x,g)=>bai(x,'l',3,'ng','l3d'+g));
  lay('DIEN',2).forEach((x,g)=>x.o.forEach((o,k)=>push('r',1,{grp:'r1d'+g,kind:'dien',dien:x,nth:k,o,opts:txtOpts(o.a)})));
  lay('CHEN',2).forEach((x,g)=>{const cut=x.lines.filter(l=>l.cut), bank=shuffle([...cut,x.thua]);
    cut.forEach((l,k)=>push('r',2,{grp:'r2d'+g,kind:'chen',chen:x,bank,nth:k,line:l,opts:bank.map(b=>({h:b.h,p:b.p,ok:b===l}))}))});
  lay('DOC',5).forEach((x,g)=>bai(x,'r',3,'doc','r3d'+g));
  push('w',1,{kind:'bai',w2:lay('W1',1)[0],chu:CHU[1],opts:[]}); push('w',2,{kind:'bai',w2:lay('W2',1)[0],chu:CHU[2],opts:[]});
  return Q;
}

/* ---------- kiểm tra một đề ---------- */
const COUNT={l1:8,l2:20,l3:12,r1:10,r2:10,r3:20,w1:1,w2:1};
const TU=q=>q.kind==='bai';
function check(Q){
  const err=[],cnt={};
  Q.forEach((q,i)=>{const k=q.sec+q.part,id=`${k} câu ${i+1}`;cnt[k]=(cnt[k]||0)+1;
    if(TU(q))return;
    const ok=q.opts.filter(o=>o.ok).length;if(ok!==1)err.push(`${id}: ${ok} đáp án đúng`);
    if(new Set(q.opts.map(o=>o.h)).size!==q.opts.length)err.push(`${id}: đáp án trùng nhau`);
    const n=q.kind==='chen'?6:4;if(q.opts.length!==n)err.push(`${id}: số lựa chọn sai (${q.opts.length})`);
  });
  for(const k in COUNT)if(cnt[k]!==COUNT[k])err.push(`Phần ${k}: có ${cnt[k]||0} câu, cần ${COUNT[k]}`);
  if(Q.length!==82)err.push(`Đề có ${Q.length} câu, cần 82`);
  [...new Set(Q.filter(q=>q.bank).map(q=>q.grp))].forEach(g=>{const a=Q.filter(q=>q.grp===g).map(q=>q.opts.findIndex(o=>o.ok));if(new Set(a).size!==a.length)err.push(`Nhóm ${g}: hai câu cùng một đáp án`)});
  return err;
}
A.hsk6Build=build; A.hsk6Check=check; A.hsk6Pools=pools;

/* ---------- trang chủ ---------- */
const PNAME={l1:'Nghe · Phần 1',l2:'Nghe · Phần 2',l3:'Nghe · Phần 3',r1:'Đọc · Phần 1',r2:'Đọc · Phần 2',r3:'Đọc · Phần 3',w1:'Viết · Phần 1',w2:'Viết · Phần 2'};
const PDESC={l1:'Nghe một đoạn ngắn, chọn câu đúng với nội dung vừa nghe. Phần này không có câu hỏi.',l2:'Nghe một bài nói dài rồi trả lời bốn câu hỏi. Câu hỏi đọc liền nhau sau bài.',l3:'Nghe một cuộc phỏng vấn rồi trả lời bốn câu hỏi.',
  r1:'Đọc đoạn văn, chọn từ đúng cho từng chỗ trống.',r2:'Đặt các vế câu (A–F) trở lại đúng chỗ trống trong đoạn văn. Có một vế thừa.',r3:'Đọc bài, chọn đáp án đúng cho từng câu hỏi.',
  w1:'Viết một văn bản thực dụng (thông báo, thư…) ít nhất 150 chữ. Máy chỉ đếm chữ, không chấm: sau khi nộp bài, bạn tự so với bài mẫu.',w2:'Viết một bài nêu ý kiến ít nhất 300 chữ. Máy chỉ đếm chữ, không chấm: sau khi nộp bài, bạn tự so với bài mẫu.'};
const PARTS=Object.keys(COUNT);
function home(root){
  A.cleanup();
  const hist=(S.exams||[]).filter(h=>h.lv===6).slice(-8).reverse(), nw=A.ALLWORDS.length;
  root.innerHTML=`<h2 class="sect">Kiểm tra tổng hợp HSK 6</h2>
  <p class="lead">Đề luyện tập nội bộ, mỗi lần làm sẽ ra đề mới. <b>Đây không phải đề thi HSK chính thức.</b> Có hai chế độ: đề mô phỏng theo dạng câu của đề HSK 6 mới, và kiểm tra nhanh từ vựng của ${nw} thẻ từ trong 69 bài HSK 6.</p>
  <details class="curmore"><summary>Đề này dùng những gì</summary><ul>
    <li><b>Từ vựng:</b> đề mô phỏng chỉ dùng từ vựng thi HSK 1–6 của đề cương thi HSK 2025, tên riêng và số đếm.</li>
    <li><b>Câu hỏi:</b> do web soạn riêng cho đề này, chưa có giáo viên bản ngữ duyệt.</li>
    <li><b>Dạng đề:</b> theo tài liệu cấu trúc đề và câu mẫu HSK 6 mới của 中外语言交流合作中心. Số câu và số phần giống tài liệu; thời gian bấm giờ, thang điểm và mốc là của bài luyện. Xem thông tin chính thức tại <a href="https://www.chinesetest.cn" target="_blank" rel="noopener">chinesetest.cn</a>.</li></ul></details>
  ${A.voicePicker()}
  <div class="exmodes">
    <div class="tcard exmode"><span class="pill">Mô phỏng dạng HSK</span><b>Đề mô phỏng dạng HSK 6 (mới)</b>
      <p>82 câu, ${MIN} phút (tài liệu ghi khoảng 125 phút, có tính thời gian chuẩn bị).</p>
      <p><b>Nghe (40 câu):</b> đoạn ngắn · bài nói dài bốn câu hỏi · phỏng vấn bốn câu hỏi. Mỗi lời nghe tối đa 2 lần, câu hỏi chỉ đọc thành tiếng.</p>
      <p><b>Đọc (40 câu):</b> chọn từ điền chỗ trống · đặt vế câu trở lại đoạn văn · đọc bài trả lời câu hỏi. Mặc định không hiện pinyin; bạn có thể bật trong bài.</p>
      <p><b>Viết (2 câu):</b> văn bản thực dụng ít nhất ${CHU[1]} chữ · bài nêu ý kiến ít nhất ${CHU[2]} chữ (cần bộ gõ tiếng Trung).</p>
      <p><b>Chấm điểm (do web đặt, chỉ để tham khảo):</b> 80 câu máy chấm, mỗi câu 1 điểm, mốc tự đánh giá ${PASS}. Câu 81–82 (viết) không tính điểm: bạn tự so với bài mẫu.</p>
      <div class="row l"><button class="btn primary" id="h6start">Làm đề mô phỏng</button></div></div>
    <div class="tcard exmode"><span class="pill">Từ vựng</span><b>Kiểm tra nhanh từ vựng</b>
      <p>40 câu trắc nghiệm, 30 phút, từ ${nw} thẻ của 69 bài HSK 6.</p>
      <p><b>Nghe (20 câu):</b> nghe từ, chọn chữ Hán · nghe câu, chọn nghĩa.</p>
      <p><b>Đọc (20 câu):</b> chọn nghĩa của từ · chọn pinyin đúng · chọn từ điền vào chỗ trống.</p>
      <p><b>Chấm điểm (do web đặt):</b> mỗi câu 2,5 điểm, tổng 100, mốc tự đánh giá 60.</p>
      <div class="row l"><button class="btn" id="e6start">Kiểm tra nhanh</button></div></div>
  </div>
  ${hist.length?`<div class="sec"><h3>Lịch sử làm bài HSK 6</h3><div class="hist">${hist.map(h=>{const hk=h.mode==='hsk6',max=h.max||100,pass=h.pass||60;
    return `<div><span>${esc(h.d)} · ${hk?'Mô phỏng HSK 6':'Kiểm tra nhanh'}</span><span>${hk?`Nghe ${h.l}/40 · Đọc ${h.r}/40`:`Nghe ${h.l}/20 · Đọc ${h.r}/20`}</span><b style="color:${h.s>=pass?'var(--ok)':'var(--cinnabar)'}">${h.s}/${max} điểm</b></div>`}).join('')}</div></div>`:''}`;
  $('#h6start').onclick=()=>run(root); $('#e6start').onclick=()=>A.examRun(root,false); A.bindPicker();
}
A.examHome6=home;

/* ---------- làm bài ---------- */
const txt=o=>`<span class="htx"><span class="hz">${esc(o.h)}</span>${o.p?`<small>${esc(o.p)}</small>`:''}</span>`;
/* đoạn văn của Đọc P1 (chỗ trống) và P2 (vế câu bị lấy ra): ghi số câu vào chỗ trống */
const dienHTML=(x,first)=>txt({h:x.s.map((l,k)=>(k?`（${first+k-1}）＿＿`:'')+l.h).join(''),p:x.s.map((l,k)=>(k?`(${first+k-1}) __ `:'')+l.p).join(' ')});
const dienDay=x=>({raw:x.s.map((l,k)=>(k?`【${x.o[k-1].a[0].raw}】`:'')+l.raw).join(' '),p:x.s.map((l,k)=>(k?x.o[k-1].a[0].p+' ':'')+l.p).join(' '),m:x.m});
const baiHTML=L=>L.map(l=>`<div class="e6doan" style="margin-bottom:.6em">${txt(l)}</div>`).join('');
const chenHTML=(x,first)=>{let k=0;const L=x.lines.map(l=>l.cut?{h:`（${first+(k++)}）＿＿＿＿`,p:`(${first+k-1}) ____`}:l);
  return txt({h:L.map(l=>l.h).join(''),p:L.map(l=>l.p).join(' ')})};
/* lời nghe: phỏng vấn đọc từng lượt (nữ, nam), bài nói cắt theo câu (giọng mạng của Chrome có thể dừng giữa chừng khi câu quá dài), rồi tới câu hỏi */
const catCau=l=>(l.h.match(/[^。？！]+[。？！]*/g)||[l.h]).map((h,i)=>({who:l.who,h,...(i?{gap:250}:{})}));
const loiNghe=(x,qs,first)=>[...x.lines.flatMap(catCau),...qs.filter(q=>q.q).map((q,i)=>({who:'Q',h:qs.length>1?`第${first+i}题：${q.q.h}`:`问：${q.q.h}`}))];
function explain(q,k,ok){
  const E=A.explain, pick=k>=0?q.opts[k]:null, L=x=>E?E.line(x.raw||x.h,x.p,x.m):`<div>${esc(x.h)} ${esc(x.p||'')} ${esc(x.m||'')}</div>`;
  const fr=(head,body)=>E?E.frame(ok,head,body):head+body, row=(t,h)=>E?E.row(t,h):`<p><b>${t}:</b> ${h}</p>`;
  const O=o=>`<span class="hz">${esc(o.h)}</span> ${esc(o.p)}${o.m?` (${esc(o.m)})`:''}`;
  try{
    if(q.qq){const src=(q.ng||q.doc).lines.map(l=>l.vai?{...l,raw:l.vai+'：'+l.raw}:l), dau=q.long&&q!==q.dau?'':src.map(L).join('');
      return fr(dau+(q.qq.q?L({...q.qq.q,raw:'问：'+q.qq.q.raw}):''),row('Đáp án',O(q.qq.a[0]))+row('Vì sao đúng',esc(q.qq.y))+(pick&&!ok?row('Bạn chọn',O(pick)):''))}
    if(q.dien)return fr((q.nth===0?L(dienDay(q.dien)):'')+L(q.o.a[0]),row('Đáp án',O(q.o.a[0]))+row('Vì sao đúng',esc(q.o.y))+(pick&&!ok?row('Bạn chọn',O(pick)):''));
    if(q.chen){const i=q.chen.lines.indexOf(q.line), a=q.chen.lines[i-1], b=q.chen.lines[i+1];
      return fr([a,q.line,b].filter(Boolean).map(L).join(''),q.nth===0?row('Cách nhận ra',esc(q.chen.y))+row('Vế thừa',O(q.chen.thua)):'')}
  }catch(e){}
  return '';
}
function run(root){
  A.cleanup(); pools();
  /* gọi qua A.hsk6Build để công cụ kiểm thử theo dõi được đề vừa tạo */
  let Q=A.hsk6Build(),tries=0; while(check(Q).length&&tries++<20)Q=A.hsk6Build();
  const N=Q.length, ans=new Array(N).fill(-1), typed=new Array(N).fill(''), self=new Array(N).fill(0); let left=MIN*60,done=false,rec=null;
  /* câu đầu của mỗi nhóm dài giữ nút nghe chung và lời giải đầy đủ */
  Q.forEach((q,i)=>{q.dau=q.long?Q.find(x=>x.grp===q.grp):q; q.so=i});
  const plays={}, nhom=q=>Q.filter(x=>x.grp===q.grp);
  const answered=i=>TU(Q[i])?typed[i].trim()!=='':ans[i]>=0;
  const nut=i=>`<div class="row l"><button class="btn sm" data-play="${i}">${ICON.spk} Nghe <span>(còn 2 lần)</span></button></div>`;
  const dauNhom=q=>q.ng?`<div class="qtext e4nghe"><p class="meta">Câu ${q.so+1}–${q.so+nhom(q).length}: nghe một đoạn rồi trả lời ${nhom(q).length} câu hỏi.</p>${nut(q.so)}</div>`
    :q.doc?`<div class="qtext hq e3doc">${baiHTML(q.doc.lines)}</div>`
    :q.dien?`<div class="qtext hq e3doc">${dienHTML(q.dien,q.so+1)}</div>`
    :`<div class="qtext hq e3doc">${chenHTML(q.chen,q.so+1)}</div><div class="tbank e4cau">${q.bank.map((w,k)=>`<div class="tb"><kbd>${LET[k]}</kbd>${txt(w)}</div>`).join('')}</div>`;
  const qhtml=(q,i)=>{const letters=!!q.bank;
    return `<div class="qitem" id="q${i}"><span class="qnum">Câu ${i+1}</span>
    ${q.ng&&!q.long?nut(i):''}
    ${q.doc?`<div class="qtext hq">${txt(q.qq.q)}</div>`:q.dien||q.chen?`<p class="meta">Chỗ trống số ${i+1}</p>`:q.w2?`<div class="qtext hq">${txt(q.w2.q)}<p class="meta">${esc(q.w2.q.m)} Gợi ý: ${esc(q.w2.g)}.</p></div>`:''}
    ${q.kind==='bai'?`<div class="w3in"><textarea class="inp" id="in${i}" data-in="${i}" rows="${q.part===1?8:14}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh" placeholder="Viết bài ở đây" aria-label="Bài viết của bạn cho câu ${i+1}"></textarea><p class="meta" id="dem${i}" aria-live="polite">0/${q.chu} chữ</p></div>`
    :`<div class="opts ${letters?'letters':'one'}">${q.opts.map((o,k)=>`<button class="opt" data-q="${i}" data-k="${k}" aria-label="${LET[k]}${letters?'':'. '+esc(o.h)}"><kbd>${LET[k]}</kbd>${letters?'':`<span>${txt(o)}</span>`}</button>`).join('')}</div>`}
    <div class="qexp" id="x${i}"></div></div>`};
  const sec={l:'一、听力 · Nghe',r:'二、阅读 · Đọc',w:'三、书写 · Viết'};
  let lastSec='';
  const showPy=!!S.e3py;
  root.innerHTML=`<div class="exhead"><b>Đề mô phỏng dạng HSK 6</b><span class="meta" id="eprog">Đã làm 0/${N}</span><span class="clock" id="eclock">${MIN}:00</span><button class="btn primary sm" id="esub">Nộp bài</button></div>
    <p class="meta" style="margin:6px 0 0">Đề luyện tập nội bộ mô phỏng dạng câu của đề HSK 6 mới, không phải đề thi chính thức.</p>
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
  const phat=(i,b)=>{const q=Q[i];A.play4.run(loiNghe(q.ng,q.long?nhom(q).map(x=>x.qq):[q.qq],i+1),A.play4.rate(151),b)};
  A.onCleanup(()=>A.play4.stop());
  $$('[data-play]',root).forEach(b=>{const i=+b.dataset.play;plays[i]=2;b.onclick=()=>{if(done||plays[i]<=0)return;plays[i]--;
    b.querySelector('span').textContent=plays[i]?`(còn ${plays[i]} lần)`:'(hết lượt nghe)';phat(i,b);if(!plays[i])b.disabled=true}});
  $$('.opt',root).forEach(b=>b.onclick=()=>{if(done)return;const i=+b.dataset.q;ans[i]=+b.dataset.k;
    $$(`.opt[data-q="${i}"]`,root).forEach(x=>x.classList.toggle('sel',x===b));prog()});
  $$('[data-in]',root).forEach(inp=>inp.oninput=()=>{if(done)return;const i=+inp.dataset.in;typed[i]=inp.value;$('#dem'+i).textContent=`${hanCount(inp.value)}/${Q[i].chu} chữ`;prog()});
  const clock=$('#eclock');
  A.addTimer(setInterval(()=>{if(done)return;left--;clock.textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;clock.classList.toggle('low',left<300);if(left<=0)submit(true)},1000));
  let confirmT=0;
  const trySubmit=e=>{const blank=Q.filter((q,i)=>!answered(i)).length;
    if(blank&&Date.now()-confirmT>4000){confirmT=Date.now();e.currentTarget.textContent=`Còn ${blank} câu trống, bấm lần nữa để nộp`;return}
    submit(false)};
  $('#esub').onclick=trySubmit; $('#esub2').onclick=trySubmit;
  const NW=Q.filter(TU).length;
  const selfLine=()=>{const n=self.filter(x=>x===1).length,m=self.filter(x=>x).length;
    const el=$('#e3self');if(el)el.textContent=m?`Bạn tự đánh giá ${n}/${NW} bài viết đạt (đã xem ${m}/${NW} bài).`:'Chưa tự đánh giá bài viết nào.';
    if(rec){rec.w2self=n;save()}};
  function submit(timeout){
    if(done)return; done=true; A.cleanup(); A.play4.stop(); 'speechSynthesis' in window&&speechSynthesis.cancel();
    const pc={},sc={l:0,r:0}, E=A.explain;
    Q.forEach((q,i)=>{const k=q.sec+q.part;
      $$(`[data-in="${i}"]`,root).forEach(x=>{x.disabled=true});
      if(TU(q)){
        const x=q.w2, n=hanCount(typed[i]);
        const than=E.row('Đề bài',`${esc(x.q.h)} ${esc(x.q.m)}`)+E.row('Lưu ý',`Bài của bạn có ${n} chữ${n<q.chu?`, chưa đủ ${q.chu} chữ`:''}. Bài mẫu chỉ là một cách viết: hãy xem bài của bạn đã đúng đề, đủ chữ và rõ ý chưa.`);
        $('#q'+i).classList.add('selfq');
        $('#x'+i).innerHTML=`<b>Không chấm</b> · Tự so với bài mẫu${E.frame(false,E.line(x.ex.raw,x.ex.p,x.ex.m),than)}
          <div class="row l"><button class="btn sm" data-self="${i}" data-v="1">Bài của tôi đạt</button><button class="btn sm" data-self="${i}" data-v="2">Chưa đạt</button></div>`;
        return}
      const ok=ans[i]>=0&&q.opts[ans[i]].ok;
      pc[k]=(pc[k]||0)+(ok?1:0); if(ok)sc[q.sec]++;
      $('#q'+i).classList.add(ok?'right':'wrong');
      $$(`.opt[data-q="${i}"]`,root).forEach((b,kk)=>{b.disabled=true;if(q.opts[kk].ok)b.classList.add('ok');else if(kk===ans[i])b.classList.add('bad')});
      $$(`[data-play="${i}"]`,root).forEach(b=>{b.disabled=false;b.querySelector('span').textContent='(nghe lại)';b.onclick=()=>phat(i,b)});
      const status=ok?'<b style="color:var(--ok)">Đúng</b>':answered(i)?'<b style="color:var(--cinnabar)">Sai</b>':'<b style="color:var(--cinnabar)">Bỏ trống</b>';
      $('#x'+i).innerHTML=`${status} · Đáp án ${LET[q.opts.findIndex(o=>o.ok)]}${explain(q,ans[i],ok)}`;
    });
    $$('[data-self]',root).forEach(b=>b.onclick=()=>{const i=+b.dataset.self;self[i]=+b.dataset.v;
      $$(`[data-self="${i}"]`,root).forEach(x=>x.classList.toggle('sel',x===b));selfLine()});
    const s=sc.l+sc.r, pass=s>=PASS;
    rec={d:new Date().toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}),l:sc.l,r:sc.r,s,mode:'hsk6',lv:6,max:MAX,pass:PASS,parts:PARTS.map(k=>pc[k]||0),w2self:0};
    S.exams=(S.exams||[]).concat(rec).slice(-30); rec=S.exams[S.exams.length-1]; save();
    A.addXP(10+s,'Đề mô phỏng dạng HSK 6',`${s}/${MAX} điểm · Nghe ${sc.l}/40 · Đọc ${sc.r}/40`);
    $('#eres').innerHTML=`<div class="result" style="margin-top:24px"><div class="seal ${pass?'':'long'}">${pass?'良':'加油'}</div>
      <h2>${s} / ${MAX} điểm</h2><p class="gloss">${timeout?'Hết giờ, bài đã được nộp. ':''}${pass?`Qua mốc tham khảo ${PASS} điểm`:`Chưa tới mốc tham khảo ${PASS} điểm, cố lên nhé`}</p>
      <div class="rstats"><div><b>${sc.l}/40</b><small>Nghe</small></div><div><b>${sc.r}/40</b><small>Đọc</small></div></div>
      <div class="hsk-parts">${PARTS.map(k=>`<div><span>${PNAME[k]}</span><b>${k[0]==='w'?'không chấm':`${pc[k]||0}/${COUNT[k]}`}</b></div>`).join('')}</div>
      <p class="meta" id="e3self">Chưa tự đánh giá bài viết nào.</p>
      <p class="meta">Câu 81–82 (viết) máy không chấm được, không tính vào ${MAX} điểm: kéo xuống từng câu để so với bài mẫu và tự đánh dấu. Thang điểm và mốc ${PASS} do web đặt để bạn tự so sánh giữa các lần làm, không phải tiêu chuẩn chính thức.</p>
      <div class="row"><button class="btn primary" id="eagain">Làm đề mới</button><button class="btn" id="ehome">Xem lịch sử</button></div></div>`;
    $('#esub').disabled=true; $('#esub2').hidden=true;
    $('#eagain').onclick=()=>run(root); $('#ehome').onclick=()=>home(root);
    $('#eres').scrollIntoView({block:'start'});
    A.toast(`Bạn được ${s}/${MAX} điểm. Kéo lên để xem từng câu.`);
  }
}
A.hsk6Run=run;
})();
