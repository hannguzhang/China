/* Kiểm tra KHUNG CẤP 3 (bước 1a của HSK 3, 11/12/2026) trên trang thật.
   Chạy ở bản sao thử 127.0.0.1:8769 có js/data-hsk3.js (giả hoặc thật), trang đang ở HSK 3:
     await fetch('tools/kiem-tra-cap3.js').then(r=>r.text()).then(eval)
     await kiemTraCap3()
   Test đổi dữ liệu học của địa chỉ đang mở (đặt bài, mở từng trang), nên sao lưu localStorage trước và khôi phục sau. */
(function(){
if(!/^127\.0\.0\.1:876[89]$/.test(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769 (bản sao thử).');
window.kiemTraCap3=async()=>{
  const A=window.App, S=A.S, out=[]; let bad=0;
  const ok=(name,c,info)=>{if(!c)bad++;out.push((c?'đạt  ':'LỖI  ')+name+(info&&!c?' · '+info:''))};
  ok('có dữ liệu HSK 3',A.hasLevel(3));
  ok('trang đang ở HSK 3',A.LEVEL===3,'LEVEL='+A.LEVEL);
  if(A.LEVEL!==3)return out.join('\n');
  const u2=A.ALL_UNITS.filter(u=>u.L===2), u3=A.ALL_UNITS.filter(u=>u.L===3);
  ok('bài HSK 3 nối tiếp HSK 2 (bài đầu = bài cuối HSK 2 + 1)',u3[0].n===u2[u2.length-1].n+1,'n='+u3[0].n);
  ok('số bài hiển thị HSK 3 bắt đầu từ 1',u3.map(u=>u.k).join(',')===u3.map((_,i)=>i+1).join(','));
  ok('UNITS chỉ có bài HSK 3',A.UNITS.every(u=>u.L===3)&&A.UNITS.length===u3.length);
  ok('ALLWORDS chỉ có từ HSK 3',A.ALLWORDS.every(w=>w.L===3));
  ok('KNOWN_WORDS có cả từ HSK 1, 2 (tra nghĩa khi chạm)',[1,2,3].every(L=>A.KNOWN_WORDS.some(w=>(w.L||1)===L)));
  const NL=[1,2,3,4,5,6].filter(l=>A.hasLevel(l)).length; /* từ 24/12/2026 có thêm HSK 4 */
  ok('nút chọn cấp đủ '+NL+' nút',document.querySelectorAll('#lvsw [data-lv]').length===NL);
  ok('nút HSK 3 đang bật',!!document.querySelector('#lvsw [data-lv="3"].on'));
  ok('phiên bản chương trình HSK 3',A.CURRICULUM.CURRENT==='GF0025-2021-L3'&&/HSK 3/.test(A.CURRICULUM.version.name),A.CURRICULUM.CURRENT);
  ok('số từ thi HSK 3 = 500',A.soTuThi===500,A.soTuThi);
  ok('nhãn bài thuộc cấp khác có tên cấp',A.bTag(1)==='HSK 1 · Bài 1'&&A.bTag(u2[0].n)==='HSK 2 · Bài 1'&&A.bTag(u3[0].n)==='Bài 1');
  /* hàng đợi ôn: phạm vi 'all' chỉ lấy từ HSK 3 */
  const q=A.srs.queue('all').items; ok('hàng đợi ôn tổng hợp chỉ có từ HSK 3',q.every(x=>x.w.L===3),q.filter(x=>x.w.L!==3).map(x=>x.w.h).join(' '));
  /* mọi trang trong menu vẽ được; trang chưa có nội dung HSK 3 báo đang biên soạn */
  /* bước ngữ pháp HSK 3: #nguphap có thẻ HSK 3 nên không còn báo đang biên soạn (khi js/data-gram-hsk3.js có thẻ) */
  /* bước 7 HSK 3: #hoithoai, #dochieu, #shadow mở bản HSK 3 khi đã có dữ liệu (DIALOGS3, READINGS3, SHADOW3) */
  const G3=A.gram?A.gram.list:[], NOTE=[['shadow','SHADOW3'],['hoithoai','DIALOGS3'],['dochieu','READINGS3']].filter(x=>!(window[x[1]]||[]).length).map(x=>x[0]).concat(G3.length?[]:['nguphap']);
  const routes=[...document.querySelectorAll('#nav a[data-r]')].map(a=>a.dataset.r).filter((r,i,a)=>a.indexOf(r)===i);
  const errs=[]; const oe=window.onerror; window.onerror=(m)=>{errs.push(String(m))};
  for(const r of routes){
    try{history.replaceState(null,'','#'+r);A.route();await new Promise(z=>setTimeout(z,60))}catch(e){errs.push(r+': '+e.message)}
    const root=document.querySelector('#root'), note=root.querySelector('.lvnote');
    if(NOTE.includes(r))ok(`#${r}: báo chưa có nội dung HSK 3, nút chuyển sang HSK 2`,!!note&&/HSK 1, HSK 2/.test(note.innerText)&&/Chuyển sang HSK 2/.test(note.innerText),note?note.innerText.slice(0,120):root.innerText.slice(0,120));
    else ok(`#${r}: vẽ được, không báo cấp`,!note&&root.innerText.trim().length>20,root.innerText.slice(0,80));
  }
  for(const [r,k,t] of [['hoithoai','DIALOGS3','Hội thoại HSK 3'],['dochieu','READINGS3','Đọc hiểu HSK 3'],['shadow','SHADOW3','Shadowing HSK 3']]){
    if(!(window[k]||[]).length)continue;
    history.replaceState(null,'','#'+r);A.route();await new Promise(z=>setTimeout(z,60));
    const root=document.querySelector('#root');
    ok(`#${r}: mở bản HSK 3, đủ ${window[k].length} bài, không lẫn bài HSK 2`,root.innerText.includes(t)&&root.querySelectorAll('[data-id^="h3"]').length===window[k].length&&!root.querySelector('[data-id^="h2"]'),root.innerText.slice(0,80));
  }
  /* bước 6 HSK 3: #thi mở trang Kiểm tra tổng hợp HSK 3 (kiểm tra nhanh từ vựng) */
  history.replaceState(null,'','#thi');A.route();await new Promise(z=>setTimeout(z,60));
  ok('#thi: trang Kiểm tra tổng hợp HSK 3 có nút Kiểm tra nhanh',/Kiểm tra tổng hợp HSK 3/.test(document.querySelector('#root').innerText)&&!!document.querySelector('#e3start'),document.querySelector('#root').innerText.slice(0,80));
  /* bước 6 HSK 3 đợt 5: đề mô phỏng 70 câu */
  {const errs=[];for(let t=0;t<30;t++){const e=A.hsk3Check(A.hsk3Build());if(e.length)errs.push(e[0])}
   ok('đề mô phỏng HSK 3: 30 đề tạo ra đều hợp lệ (70 câu, đúng số câu từng phần, một đáp án đúng, nhóm A–F không trùng)',!errs.length,errs.slice(0,3).join(' | '));
   ok('#thi: có nút Làm đề mô phỏng HSK 3',!!document.querySelector('#h3start'));}
  /* trang chủ: mô tả các phần chưa có HSK 3 */
  history.replaceState(null,'','#home');A.route();await new Promise(z=>setTimeout(z,60));
  const home=document.querySelector('#root').innerText;
  ok('trang chủ không còn mô tả nội dung HSK 1 cho Shadowing, Hội thoại, Đọc hiểu',!/10 hội thoại theo tình huống|Đoạn văn ngắn chỉ dùng từ cấp 1/.test(home));
  /* Học tự do, tab flashcard: nút ôn mọi cấp */
  const oldTab=S.tab; S.tab='flash'; history.replaceState(null,'','#hoc');A.route();await new Promise(z=>setTimeout(z,80));
  ok('flashcard có nút "Cả HSK 1–'+NL+'"',document.querySelector('#root').innerText.includes('Cả HSK 1–'+NL));
  S.tab=oldTab;
  /* học theo bài: mở bài HSK 3 đầu tiên */
  const oldU=S.unit; S.unit=u3[0].n; history.replaceState(null,'','#bai');A.route();await new Promise(z=>setTimeout(z,80));
  const bt=document.querySelector('#root').innerText;
  ok('học theo bài mở bài HSK 3 đầu',/Bài 1 \//i.test(bt)&&bt.includes(u3[0].t),bt.slice(0,160));
  /* bấm "Bắt đầu bài học": phần từ vựng hiện từ đầu tiên của bài */
  const go=[...document.querySelectorAll('#root button')].find(b=>/Bắt đầu bài học|Học tiếp/.test(b.innerText));
  if(go){go.click();await new Promise(z=>setTimeout(z,250))}
  const vt=document.body.innerText;
  ok('vào phần từ vựng của bài HSK 3, thấy từ đầu tiên',!!go&&vt.includes(u3[0].words[0].h),vt.slice(0,160));
  if(A.lesson&&A.lesson.shell)A.lesson.shell(false);
  S.unit=oldU;
  /* ngữ pháp HSK 3 (bước ngữ pháp): thẻ chỉ của cấp 3, mỗi thẻ ở đúng bài giáo trình (g.bai), ví dụ chỉ dùng từ đã học đến bài đó */
  if(G3.length){
    ok('danh sách ngữ pháp chỉ có thẻ HSK 3',G3.every(x=>x.g.lv===3));
    const lech=G3.filter(x=>x.unit!==u3[0].n+x.g.bai-1); ok('mỗi thẻ ngữ pháp HSK 3 xếp đúng bài giáo trình',!lech.length,lech.map(x=>`${x.g.t}: bài ${A.bn(x.unit)} ≠ ${x.g.bai}`).join(' | '));
    const muon=G3.filter(x=>x.auto>x.minU); ok('ví dụ, công thức chỉ dùng từ đã học đến bài của thẻ',!muon.length,muon.map(x=>`${x.g.t}: cần bài ${A.bn(x.auto)} (${x.by.join(' ')})`).join(' | '));
    /* từ mở rộng đã khai trong js/data-mo-rong.js (gạch chấm, chạm xem nghĩa, không vào SRS) được phép trong ví dụ: 16/12/2026, 部 trong 我一部中国电影也没看过 */
    const EXT=new Set((window.EXT_WORDS||'').trim().split('\n').map(l=>l.split('|')[0])), ngoai=u=>!EXT.has(u);
    const la=G3.filter(x=>x.exUnknown.some(e=>e.unknown.some(ngoai))||x.fUnknown.some(ngoai)); ok('ví dụ, công thức không có chữ ngoài danh sách thẻ và từ mở rộng',!la.length,la.map(x=>x.g.t+': '+[...x.fUnknown,...x.exUnknown.flatMap(e=>e.unknown)].filter(ngoai).join(' ')).join(' | '));
    const bt=G3.filter(x=>x.qIssues.length); ok('bài tập chỉ dùng từ đã học đến bài của thẻ',!bt.length,bt.map(x=>x.g.t+': '+x.qIssues.map(q=>[...q.later,...q.unknown,...q.optLater].join(' ')).join(' / ')).join(' | '));
    const dc=new Set((window.GRAM_DC3||[]).flatMap(([,c])=>c)); ok('mục ôn lại = thẻ HSK 1–2 mà bảng GRAM_DC3 trỏ tới',A.gram.review.length&&A.gram.review.every(x=>(x.g.lv||1)<3&&dc.has(x.g.t)),A.gram.review.map(x=>x.g.t).join(' · '));
    history.replaceState(null,'','#nguphap');A.route();await new Promise(z=>setTimeout(z,80));
    const ng=document.querySelector('#root'), tg=[...ng.querySelectorAll('.gpoints .ctag')].map(e=>e.innerText);
    ok('#nguphap: thẻ HSK 3 có cấp, phần chi tiết và nhãn "HSK 3 thi", thẻ ôn lại gắn nhãn "ôn ở HSK 3"',G3.every(x=>x.g.cap&&x.g.det)&&tg.filter(t=>t==='HSK 3 thi').length===G3.filter(x=>x.g.cap.c==='3').length&&tg.filter(t=>/ôn ở HSK 3/.test(t)).length===A.gram.review.length,tg.join(','));
    ok('#nguphap: có phần "Ôn lại từ HSK 1–2"',/Ôn lại từ HSK 1–2/.test(ng.innerText));
    ok('#nguphap: không ghi "Ngoài đề cương" cho thẻ ôn lại',!/Ngoài đề cương thi HSK/.test(ng.innerText));
    const b1=A.gram.forUnit(u3[0].n); ok('tab Ngữ pháp bài 1 có các thẻ bai:1',b1.length&&b1.every(x=>x.g.bai===1),b1.map(x=>x.g.t).join(' · '));
  }
  window.onerror=oe;
  ok('không có lỗi JS khi mở các trang',!errs.length,errs.join(' | '));
  history.replaceState(null,'','#home');A.route();
  return (bad?`CÓ LỖI: ${bad}/${out.length}\n`:`OK: ${out.length}/${out.length}\n`)+out.join('\n');
};
})();
