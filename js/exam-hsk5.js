/* ================= Kiểm tra tổng hợp ở cấp HSK 5 (bước 6 HSK 5, 25/12/2026) =================
   Trang #thi ở HSK 5: kiểm tra nhanh từ vựng (dùng lại bài của HSK 1, từ của 60 bài HSK 5, lưu lv: 5)
   và đề mô phỏng dạng HSK 5 mới, 72 câu, dữ liệu ở js/data-exam-hsk5.js (window.EXAM5, tạo từ docs/HSK5-NGUON-DE-THI.txt).
   Dạng đề theo《HSK（五级）笔试 考试结构与样题示例》của 中外语言交流合作中心 (2025):
     Nghe 35 câu (~25 phút): P1 hội thoại (1–10 bốn lượt lời, một câu hỏi · 11–19 hội thoại dài, nhiều câu hỏi) · P2 đoạn nói dài, nhiều câu hỏi (20–35).
     Đọc 35 câu (35 phút): P1 đoạn văn có chỗ trống, mỗi chỗ 4 lựa chọn (36–45) · P2 hai nhóm, xếp năm đoạn A–E cho đúng thứ tự (46–55) · P3 bài đọc (56–70).
     Viết 2 câu (40 phút): P1 kể chuyện theo bốn tranh, ít nhất 100 chữ (71) · P2 bài viết ít nhất 200 chữ (72).
   Tài liệu chỉ cho số câu từng phần; cách chia số câu theo từng đoạn (3 hội thoại 2 câu + 1 hội thoại 3 câu…) là của web.
   Tranh của câu 71 ghép từ emoji Twemoji, kèm một dòng tả. Phần viết máy không chấm được: web hiện bài mẫu để tự đối chiếu, không tính điểm.
   Bài thi nói (thi riêng) không có ở đây. Thang điểm do web đặt (1 điểm/câu máy chấm, tổng 70, mốc tham khảo 42 = 60%). */
(function(){
const A=window.App, D=window.EXAM5;
if(!A||!D)return;
const {S,save,$,$$,esc,shuffle,ICON}=A;
A.levelOnly('thi',(A.LEVELS||[]).map(x=>x.L).filter(L=>L<6||A['examHome'+L]));

const LET='ABCDE', MIN=100, MAX=70, PASS=42, CHU={1:100,2:200}, THU=['đầu tiên','thứ hai','thứ ba','thứ tư','cuối cùng'];
const nen=s=>s.replace(/\s+/g,'');
const T3=x=>({raw:x[0],h:nen(x[0]),p:x[1],m:x[2]});
const hanCount=s=>(s.match(/[㐀-鿿]/g)||[]).length;

/* ---------- kho câu ---------- */
let P=null;
function pools(){
  if(P)return P;
  const khoi=x=>({lines:x.l.map(l=>({who:l[0],vai:l[0],...T3(l.slice(1))})),qs:x.qs.map(q=>({q:T3(q.q),a:q.a.map(T3),y:q.y}))});
  const viet=x=>({q:T3(x.q),g:x.g,ex:T3(x.ex)});
  P={HOI:D.HOI.map(khoi),HOIDAI:D.HOIDAI.map(khoi),DAI:D.DAI.map(khoi),DOC:D.DOC.map(khoi),
    DIEN:D.DIEN.map(x=>({s:x.s.map(T3),m:x.m,o:x.o.map(o=>({a:o.a.map(T3),y:o.y})),qs:x.o})),
    SAP:D.SAP.map(x=>({y:x.y,lines:x.l.map(T3)})),
    W1:D.TRANH.map(x=>({t:x.t,g:x.g,ex:T3(x.ex)})),W2:D.VIET.map(viet)};
  return P;
}

/* ---------- tạo đề ---------- */
const txtOpts=a=>shuffle(a.map((o,k)=>({...o,ok:k===0})));
function build(){
  const K=pools(), Q=[], push=(sec,part,o)=>Q.push({sec,part,...o}), lay=(k,n,m)=>shuffle(m?K[k].filter(x=>x.qs.length===m):K[k]).slice(0,n);
  const bai=(x,sec,part,loai,grp)=>x.qs.forEach(qq=>push(sec,part,{kind:'txt',[loai]:x,qq,...(grp?{grp,long:true}:{}),opts:txtOpts(qq.a)}));
  lay('HOI',10).forEach(x=>bai(x,'l',1,'ng'));
  shuffle([...lay('HOIDAI',3,2),...lay('HOIDAI',1,3)]).forEach((x,g)=>bai(x,'l',1,'ng','l1d'+g));
  shuffle([...lay('DAI',2,2),...lay('DAI',4,3)]).forEach((x,g)=>bai(x,'l',2,'ng','l2d'+g));
  shuffle([...lay('DIEN',2,3),...lay('DIEN',1,4)]).forEach((x,g)=>x.o.forEach((o,k)=>push('r',1,{grp:'r1d'+g,kind:'dien',dien:x,nth:k,o,opts:txtOpts(o.a)})));
  lay('SAP',2).forEach((x,g)=>{let bank=shuffle(x.lines);if(bank.every((b,k)=>b===x.lines[k]))bank=bank.slice().reverse();
    x.lines.forEach((l,k)=>push('r',2,{grp:'r2d'+g,kind:'sap',sap:x,bank,nth:k,line:l,opts:bank.map(b=>({h:b.h,p:b.p,ok:b===l}))}))});
  shuffle([...lay('DOC',3,4),...lay('DOC',1,3)]).forEach((x,g)=>bai(x,'r',3,'doc','r3d'+g));
  push('w',1,{kind:'bai',w2:lay('W1',1)[0],chu:CHU[1],opts:[]}); push('w',2,{kind:'bai',w2:lay('W2',1)[0],chu:CHU[2],opts:[]});
  return Q;
}

/* ---------- kiểm tra một đề ---------- */
const COUNT={l1:19,l2:16,r1:10,r2:10,r3:15,w1:1,w2:1};
const TU=q=>q.kind==='bai';
function check(Q){
  const err=[],cnt={};
  Q.forEach((q,i)=>{const k=q.sec+q.part,id=`${k} câu ${i+1}`;cnt[k]=(cnt[k]||0)+1;
    if(TU(q))return;
    const ok=q.opts.filter(o=>o.ok).length;if(ok!==1)err.push(`${id}: ${ok} đáp án đúng`);
    if(new Set(q.opts.map(o=>o.h)).size!==q.opts.length)err.push(`${id}: đáp án trùng nhau`);
    const n=q.kind==='sap'?5:4;if(q.opts.length!==n)err.push(`${id}: số lựa chọn sai (${q.opts.length})`);
  });
  for(const k in COUNT)if(cnt[k]!==COUNT[k])err.push(`Phần ${k}: có ${cnt[k]||0} câu, cần ${COUNT[k]}`);
  if(Q.length!==72)err.push(`Đề có ${Q.length} câu, cần 72`);
  [...new Set(Q.filter(q=>q.bank).map(q=>q.grp))].forEach(g=>{const a=Q.filter(q=>q.grp===g).map(q=>q.opts.findIndex(o=>o.ok));if(new Set(a).size!==a.length)err.push(`Nhóm ${g}: hai câu cùng một đáp án`)});
  return err;
}
A.hsk5Build=build; A.hsk5Check=check; A.hsk5Pools=pools;

/* ---------- trang chủ ---------- */
const PNAME={l1:'Nghe · Phần 1',l2:'Nghe · Phần 2',r1:'Đọc · Phần 1',r2:'Đọc · Phần 2',r3:'Đọc · Phần 3',w1:'Viết · Phần 1',w2:'Viết · Phần 2'};
const PDESC={l1:'Nghe hội thoại rồi trả lời câu hỏi. Mười hội thoại đầu có một câu hỏi, các hội thoại sau dài hơn và có hai hoặc ba câu hỏi.',l2:'Nghe một đoạn nói dài rồi trả lời hai hoặc ba câu hỏi. Câu hỏi đọc liền nhau sau đoạn.',
  r1:'Đọc đoạn văn, chọn từ hoặc vế câu đúng cho từng chỗ trống.',r2:'Năm đoạn A–E đang bị xáo trộn. Xếp lại thành một bài đúng thứ tự.',r3:'Đọc bài, chọn đáp án đúng cho từng câu hỏi.',
  w1:'Nhìn bốn tranh, viết một câu chuyện ít nhất 100 chữ. Máy chỉ đếm chữ, không chấm: sau khi nộp bài, bạn tự so với bài mẫu.',w2:'Viết một bài ít nhất 200 chữ về kinh nghiệm hoặc ý kiến của bạn. Máy chỉ đếm chữ, không chấm: sau khi nộp bài, bạn tự so với bài mẫu.'};
const PARTS=Object.keys(COUNT);
function home(root){
  A.cleanup();
  const hist=(S.exams||[]).filter(h=>h.lv===5).slice(-8).reverse(), nw=A.ALLWORDS.length;
  root.innerHTML=`<h2 class="sect">Kiểm tra tổng hợp HSK 5</h2>
  <p class="lead">Đề luyện tập nội bộ, mỗi lần làm sẽ ra đề mới. <b>Đây không phải đề thi HSK chính thức.</b> Có hai chế độ: đề mô phỏng theo dạng câu của đề HSK 5 mới, và kiểm tra nhanh từ vựng của ${nw} thẻ từ trong 60 bài HSK 5.</p>
  <details class="curmore"><summary>Đề này dùng những gì</summary><ul>
    <li><b>Từ vựng:</b> đề mô phỏng chỉ dùng từ vựng thi HSK 1–5 của đề cương thi HSK 2025, tên riêng và số đếm.</li>
    <li><b>Câu hỏi:</b> do web soạn riêng cho đề này, chưa có giáo viên bản ngữ duyệt.</li>
    <li><b>Dạng đề:</b> theo tài liệu cấu trúc đề và câu mẫu HSK 5 mới của 中外语言交流合作中心. Số câu và số phần giống tài liệu; thời gian bấm giờ, thang điểm và mốc là của bài luyện. Xem thông tin chính thức tại <a href="https://www.chinesetest.cn" target="_blank" rel="noopener">chinesetest.cn</a>.</li></ul></details>
  ${A.voicePicker()}
  <div class="exmodes">
    <div class="tcard exmode"><span class="pill">Mô phỏng dạng HSK</span><b>Đề mô phỏng dạng HSK 5 (mới)</b>
      <p>72 câu, ${MIN} phút (tài liệu ghi khoảng 110 phút, có tính thời gian chuẩn bị).</p>
      <p><b>Nghe (35 câu):</b> hội thoại ngắn một câu hỏi · hội thoại dài và đoạn nói hai, ba câu hỏi. Mỗi lời nghe tối đa 2 lần, câu hỏi chỉ đọc thành tiếng.</p>
      <p><b>Đọc (35 câu):</b> chọn từ điền chỗ trống · xếp năm đoạn thành bài · đọc bài trả lời câu hỏi. Mặc định không hiện pinyin; bạn có thể bật trong bài.</p>
      <p><b>Viết (2 câu):</b> kể chuyện theo bốn tranh ít nhất ${CHU[1]} chữ · bài viết ít nhất ${CHU[2]} chữ (cần bộ gõ tiếng Trung).</p>
      <p><b>Chấm điểm (do web đặt, chỉ để tham khảo):</b> 70 câu máy chấm, mỗi câu 1 điểm, mốc tự đánh giá ${PASS}. Câu 71–72 (viết) không tính điểm: bạn tự so với bài mẫu.</p>
      <div class="row l"><button class="btn primary" id="h5start">Làm đề mô phỏng</button></div></div>
    <div class="tcard exmode"><span class="pill">Từ vựng</span><b>Kiểm tra nhanh từ vựng</b>
      <p>40 câu trắc nghiệm, 30 phút, từ ${nw} thẻ của 60 bài HSK 5.</p>
      <p><b>Nghe (20 câu):</b> nghe từ, chọn chữ Hán · nghe câu, chọn nghĩa.</p>
      <p><b>Đọc (20 câu):</b> chọn nghĩa của từ · chọn pinyin đúng · chọn từ điền vào chỗ trống.</p>
      <p><b>Chấm điểm (do web đặt):</b> mỗi câu 2,5 điểm, tổng 100, mốc tự đánh giá 60.</p>
      <div class="row l"><button class="btn" id="e5start">Kiểm tra nhanh</button></div></div>
  </div>
  ${hist.length?`<div class="sec"><h3>Lịch sử làm bài HSK 5</h3><div class="hist">${hist.map(h=>{const hk=h.mode==='hsk5',max=h.max||100,pass=h.pass||60;
    return `<div><span>${esc(h.d)} · ${hk?'Mô phỏng HSK 5':'Kiểm tra nhanh'}</span><span>${hk?`Nghe ${h.l}/35 · Đọc ${h.r}/35`:`Nghe ${h.l}/20 · Đọc ${h.r}/20`}</span><b style="color:${h.s>=pass?'var(--ok)':'var(--cinnabar)'}">${h.s}/${max} điểm</b></div>`}).join('')}</div></div>`:''}`;
  $('#h5start').onclick=()=>run(root); $('#e5start').onclick=()=>A.examRun(root,false); A.bindPicker();
}
A.examHome5=home;

/* ---------- làm bài ---------- */
const txt=o=>`<span class="htx"><span class="hz">${esc(o.h)}</span>${o.p?`<small>${esc(o.p)}</small>`:''}</span>`;
/* đoạn văn của Đọc P1: ghi số câu vào chỗ trống */
const dienHTML=(x,first)=>txt({h:x.s.map((l,k)=>(k?`（${first+k-1}）＿＿`:'')+l.h).join(''),p:x.s.map((l,k)=>(k?`(${first+k-1}) __ `:'')+l.p).join(' ')});
const dienDay=x=>({raw:x.s.map((l,k)=>(k?`【${x.o[k-1].a[0].raw}】`:'')+l.raw).join(' '),p:x.s.map((l,k)=>(k?x.o[k-1].a[0].p+' ':'')+l.p).join(' '),m:x.m});
const baiHTML=L=>L.map(l=>`<div class="e6doan" style="margin-bottom:.6em">${txt(l)}</div>`).join('');
/* tranh của câu 71: mỗi tranh vài emoji (vẽ bằng A.pic) và một dòng tả */
const tranhHTML=t=>`<div class="e5tranh" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:8px 0">${t.map(([e,m],k)=>{const key='e5:'+k;A.EMOJI[key]=e.split(/\s+/);const h=A.pic(key,52);delete A.EMOJI[key];
  return `<figure style="margin:0;padding:12px 10px;border:1px solid var(--line);border-radius:12px;text-align:center"><span>${h}</span><figcaption class="meta" style="margin-top:6px">${k+1}. ${esc(m)}</figcaption></figure>`}).join('')}</div>`;
/* lời nghe: hội thoại đọc từng lượt A/B, đoạn nói cắt theo câu (giọng mạng của Chrome có thể dừng giữa chừng khi câu quá dài), rồi tới câu hỏi */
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
    if(q.sap)return fr((q.nth===0?q.sap.lines:[q.line]).map(L).join(''),row('Đáp án',`Đoạn ${THU[q.nth]} là ${LET[q.opts.findIndex(o=>o.ok)]}`)+(q.nth===0?row('Thứ tự đúng',q.sap.lines.map(l=>LET[q.bank.indexOf(l)]).join(' → '))+row('Cách nhận ra',esc(q.sap.y)):''));
  }catch(e){}
  return '';
}
function run(root){
  A.cleanup(); pools();
  /* gọi qua A.hsk5Build để công cụ kiểm thử theo dõi được đề vừa tạo */
  let Q=A.hsk5Build(),tries=0; while(check(Q).length&&tries++<20)Q=A.hsk5Build();
  const N=Q.length, ans=new Array(N).fill(-1), typed=new Array(N).fill(''), self=new Array(N).fill(0); let left=MIN*60,done=false,rec=null;
  /* câu đầu của mỗi nhóm dài giữ nút nghe chung và lời giải đầy đủ */
  Q.forEach((q,i)=>{q.dau=q.long?Q.find(x=>x.grp===q.grp):q; q.so=i});
  const plays={}, nhom=q=>Q.filter(x=>x.grp===q.grp);
  const answered=i=>TU(Q[i])?typed[i].trim()!=='':ans[i]>=0;
  const nut=i=>`<div class="row l"><button class="btn sm" data-play="${i}">${ICON.spk} Nghe <span>(còn 2 lần)</span></button></div>`;
  const dauNhom=q=>q.ng?`<div class="qtext e4nghe"><p class="meta">Câu ${q.so+1}–${q.so+nhom(q).length}: nghe ${q.part===1?'hội thoại':'đoạn nói'} rồi trả lời ${nhom(q).length} câu hỏi.</p>${nut(q.so)}</div>`
    :q.doc?`<div class="qtext hq e3doc">${baiHTML(q.doc.lines)}</div>`
    :q.dien?`<div class="qtext hq e3doc">${dienHTML(q.dien,q.so+1)}</div>`
    :`<div class="tbank e4cau e5sap">${q.bank.map((w,k)=>`<div class="tb"><kbd>${LET[k]}</kbd>${txt(w)}</div>`).join('')}</div>`;
  const qhtml=(q,i)=>{const letters=!!q.bank;
    return `<div class="qitem" id="q${i}"><span class="qnum">Câu ${i+1}</span>
    ${q.ng&&!q.long?nut(i):''}
    ${q.doc?`<div class="qtext hq">${txt(q.qq.q)}</div>`:q.dien?`<p class="meta">Chỗ trống số ${i+1}</p>`:q.sap?`<p class="meta">Đoạn ${THU[q.nth]} là đoạn nào?</p>`:q.w2&&q.w2.t?`${tranhHTML(q.w2.t)}<p class="meta">Gợi ý: ${esc(q.w2.g)}.</p>`:q.w2?`<div class="qtext hq">${txt(q.w2.q)}<p class="meta">${esc(q.w2.q.m)} Gợi ý: ${esc(q.w2.g)}.</p></div>`:''}
    ${q.kind==='bai'?`<div class="w3in"><textarea class="inp" id="in${i}" data-in="${i}" rows="${q.part===1?7:11}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh" placeholder="Viết bài ở đây" aria-label="Bài viết của bạn cho câu ${i+1}"></textarea><p class="meta" id="dem${i}" aria-live="polite">0/${q.chu} chữ</p></div>`
    :`<div class="opts ${letters?'letters':'one'}">${q.opts.map((o,k)=>`<button class="opt" data-q="${i}" data-k="${k}" aria-label="${LET[k]}${letters?'':'. '+esc(o.h)}"><kbd>${LET[k]}</kbd>${letters?'':`<span>${txt(o)}</span>`}</button>`).join('')}</div>`}
    <div class="qexp" id="x${i}"></div></div>`};
  const sec={l:'一、听力 · Nghe',r:'二、阅读 · Đọc',w:'三、书写 · Viết'};
  let lastSec='';
  const showPy=!!S.e3py;
  root.innerHTML=`<div class="exhead"><b>Đề mô phỏng dạng HSK 5</b><span class="meta" id="eprog">Đã làm 0/${N}</span><span class="clock" id="eclock">${MIN}:00</span><button class="btn primary sm" id="esub">Nộp bài</button></div>
    <p class="meta" style="margin:6px 0 0">Đề luyện tập nội bộ mô phỏng dạng câu của đề HSK 5 mới, không phải đề thi chính thức.</p>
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
        const than=(x.q?E.row('Đề bài',`${esc(x.q.h)} ${esc(x.q.m)}`):'')+E.row('Lưu ý',`Bài của bạn có ${n} chữ${n<q.chu?`, chưa đủ ${q.chu} chữ`:''}. Bài mẫu chỉ là một cách viết: hãy xem bài của bạn đã đúng đề, đủ chữ và rõ ý chưa.`);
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
    rec={d:new Date().toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}),l:sc.l,r:sc.r,s,mode:'hsk5',lv:5,max:MAX,pass:PASS,parts:PARTS.map(k=>pc[k]||0),w2self:0};
    S.exams=(S.exams||[]).concat(rec).slice(-30); rec=S.exams[S.exams.length-1]; save();
    A.addXP(10+s,'Đề mô phỏng dạng HSK 5',`${s}/${MAX} điểm · Nghe ${sc.l}/35 · Đọc ${sc.r}/35`);
    $('#eres').innerHTML=`<div class="result" style="margin-top:24px"><div class="seal ${pass?'':'long'}">${pass?'良':'加油'}</div>
      <h2>${s} / ${MAX} điểm</h2><p class="gloss">${timeout?'Hết giờ, bài đã được nộp. ':''}${pass?`Qua mốc tham khảo ${PASS} điểm`:`Chưa tới mốc tham khảo ${PASS} điểm, cố lên nhé`}</p>
      <div class="rstats"><div><b>${sc.l}/35</b><small>Nghe</small></div><div><b>${sc.r}/35</b><small>Đọc</small></div></div>
      <div class="hsk-parts">${PARTS.map(k=>`<div><span>${PNAME[k]}</span><b>${k[0]==='w'?'không chấm':`${pc[k]||0}/${COUNT[k]}`}</b></div>`).join('')}</div>
      <p class="meta" id="e3self">Chưa tự đánh giá bài viết nào.</p>
      <p class="meta">Câu 71–72 (viết) máy không chấm được, không tính vào ${MAX} điểm: kéo xuống từng câu để so với bài mẫu và tự đánh dấu. Thang điểm và mốc ${PASS} do web đặt để bạn tự so sánh giữa các lần làm, không phải tiêu chuẩn chính thức.</p>
      <div class="row"><button class="btn primary" id="eagain">Làm đề mới</button><button class="btn" id="ehome">Xem lịch sử</button></div></div>`;
    $('#esub').disabled=true; $('#esub2').hidden=true;
    $('#eagain').onclick=()=>run(root); $('#ehome').onclick=()=>home(root);
    $('#eres').scrollIntoView({block:'start'});
    A.toast(`Bạn được ${s}/${MAX} điểm. Kéo lên để xem từng câu.`);
  }
}
A.hsk5Run=run;
})();
