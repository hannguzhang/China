/* Kiểm tra KHUNG CẤP 6 (bước 1 của HSK 6, 25/12/2026) trên trang thật.
   Chạy ở bản sao thử 127.0.0.1:8769, trang đang ở HSK 6:
     await fetch('tools/kiem-tra-cap6.js').then(r=>r.text()).then(eval); await kiemTraCap6()
   Chỉ đổi bài, tab đang mở của địa chỉ thử rồi đặt lại như cũ. Các bước sau (ngữ pháp, nghe, đề) sẽ thêm mục vào đây. */
(function(){
if(!/^127\.0\.0\.1:876[89]$/.test(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769 (bản sao thử).');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.kiemTraCap6=async()=>{
  const A=window.App,S=A.S,out=[],soan=[];let bad=0;
  const ok=(n,c,i)=>{if(!c)bad++;out.push((c?'đạt  ':'LỖI  ')+n+(i!==undefined&&!c?' · '+i:''))};
  if(A.LEVEL!==6)return 'Trang chưa ở HSK 6: LEVEL='+A.LEVEL;
  const cu={unit:S.unit,tab:S.tab,gTab:S.gTab},errs=[],h=e=>errs.push(e.message||String(e.reason||e));
  addEventListener('error',h);addEventListener('unhandledrejection',h);
  const go=async(r,ms=80)=>{history.replaceState(null,'','#'+r);A.route();await W(ms);return $('#root').innerText||''};
  const wide=()=>document.documentElement.scrollWidth-innerWidth;
  const XAU=/undefined|NaN|\[object/;
  try{
    const by=l=>A.ALL_UNITS.filter(u=>u.L===l),u4=by(5),u5=by(6);
    ok('bài HSK 6 nối tiếp HSK 5',u5[0].n===u4[u4.length-1].n+1,u5[0].n);
    ok('UNITS, ALLWORDS chỉ có HSK 6',A.UNITS.length===u5.length&&A.ALLWORDS.every(w=>w.L===6));
    const chu=A.ALL_UNITS.flatMap(u=>u.words).map(w=>w.h);
    ok('không thẻ nào trùng chữ giữa các cấp',new Set(chu).size===chu.length,chu.length-new Set(chu).size);
    ok('nút chọn cấp đủ các cấp, HSK 6 đang bật',$$('#lvsw [data-lv]').length===[1,2,3,4,5,6].filter(l=>A.hasLevel(l)).length&&!!$('#lvsw [data-lv="6"].on'));
    ok('chương trình HSK 6, 1800 từ thi',A.CURRICULUM.CURRENT==='GF0025-2021-L6'&&A.soTuThi===1800,A.CURRICULUM.CURRENT+' '+A.soTuThi);
    ok('hàng đợi ôn chỉ có từ HSK 6',A.srs.queue('all').items.every(x=>x.w.L===6));
    const cau=A.ALLSENTS.map(x=>x.h||x.zh||(Array.isArray(x)?x[0]:'')).join(' ').replace(/\s/g,''),kc=A.ALLWORDS.filter(w=>!(w.p&&w.m&&cau.includes(w.h)));
    ok('từ nào cũng có pinyin, nghĩa, câu ví dụ',cau.length>1000&&!kc.length,cau.length+' '+kc.slice(0,8).map(w=>w.h).join(' '));
    /* ngữ pháp HSK 6 (bước 2) */
    const G6=A.gram.list,EXT=new Set((window.EXT_WORDS||'').trim().split('\n').map(l=>l.split('|')[0])),ngoai=x=>x!=='儿'&&!EXT.has(x),
      chiMR=o=>/ngoài danh sách/.test(o)&&A.parts(o.replace(/ \(ngoài.*/,'')).filter(w=>/[㐀-鿿]/.test(w)).every(w=>EXT.has(w)||A.wordInfo(w));   /* chữ ngoài thẻ chỉ là từ mở rộng đã khai (亚, 型, 偏偏) */
    ok('có thẻ ngữ pháp, danh sách chỉ có thẻ HSK 6',G6.length>0&&G6.every(x=>x.g.lv===6),G6.length);
    const lech=G6.filter(x=>x.unit!==u5[0].n+x.g.bai-1);ok('mỗi thẻ ngữ pháp xếp đúng bài của thẻ',!lech.length,lech.map(x=>`${x.g.t}: bài ${A.bn(x.unit)} ≠ ${x.g.bai} (${x.by.join(' ')})`).join(' | '));
    const la=G6.filter(x=>x.exUnknown.some(e=>e.unknown.some(ngoai))||x.fUnknown.some(ngoai));ok('ví dụ, công thức không có chữ ngoài thẻ và từ mở rộng',!la.length,la.map(x=>x.g.t).join(' | '));
    const btl=G6.filter(x=>x.qIssues.some(q=>q.later.length||q.unknown.some(ngoai)||q.optLater.some(o=>!/儿.*ngoài/.test(o)&&!chiMR(o))));ok('bài tập chỉ dùng từ đã học đến bài của thẻ',!btl.length,btl.map(x=>x.g.t+': '+x.qIssues.map(q=>[...q.later,...q.unknown,...q.optLater].join(' ')).join(' / ')).join(' | '));
    ok('bài nào cũng có thẻ ngữ pháp',u5.every(u=>A.gram.forUnit(u.n).length),u5.filter(u=>!A.gram.forUnit(u.n).length).map(u=>u.k).join(' '));
    S.gTab='g';await go('nguphap');   /* trang nhớ tab mở lần trước */
    const tg=$$('#root .gpoints .ctag').map(e=>e.innerText);
    ok('#nguphap: thẻ nào cũng có cấp, chi tiết và nhãn',G6.every(x=>x.g.cap&&x.g.det)&&tg.filter(t=>t==='HSK 6 thi').length===G6.filter(x=>x.g.cap.c==='6').length&&tg.filter(t=>/theo giáo trình/.test(t)).length===G6.filter(x=>x.g.cap.c==='gt').length,tg.join(','));
    const routes=[...new Set($$('#nav a[data-r]').map(a=>a.dataset.r))],tran=[];
    for(const r of routes){
      const n=errs.length,t=await go(r),nt=$('#root .lvnote');if(nt)soan.push(r);
      ok(`#${r}: vẽ được${nt?' (báo đang biên soạn)':''}`,errs.length===n&&t.trim().length>20&&!XAU.test(t),(errs[n]||'')+' '+t.slice(0,60));
      if(wide()>1)tran.push(r+' +'+wide());
    }
    /* bài tập tổng hợp (bước 3; bấm hết 220 câu ở tools/kiem-tra-bai-tap-hsk6.js) */
    const BT=A.baitap?A.baitap.D:[];ok('bài tập: 18 bài, 220 câu của HSK 6',BT===window.BAITAP6&&BT.length===18&&BT.reduce((t,b)=>t+b.q.length,0)===220);
    ok('trang chủ có lối tắt Đọc hiểu (đã có bài đọc HSK 6)',/Đoạn văn theo cấp/.test(await go('home')));
    /* bài khóa (bước 4; bấm hết 414 câu ở tools/kiem-tra-bai-khoa-hsk6.js) */
    ok('bài khóa: bài nào cũng có 2 bài khóa, mỗi bài khóa 3 câu hỏi',u5.every(u=>{const k=A.khoa.data[u.n];return k&&k.texts.length===2&&k.texts.every(x=>x.qs.length===3)}),u5.filter(u=>!A.khoa.data[u.n]).map(u=>u.k).join(' '));
    /* luyện nghe và đề mô phỏng HSK 6 (bước 6; làm hết ở tools/kiem-tra-nghe-de-hsk6.js) */
    const N4=window.NGHE4||{},thieu=u5.filter(u=>!N4[u.n]||N4[u.n].texts.length!==4||N4[u.n].texts.some(t=>t.qs.some(q=>q.o.length!==4||new Set(q.o.map(o=>o.split('|')[0])).size!==4)));
    ok('luyện nghe: bài nào cũng có 4 câu, 4 đáp án khác nhau',!thieu.length,thieu.map(u=>u.k).join(' '));
    const loiDe=[];for(let i=0;i<30;i++)loiDe.push(...A.hsk6Check(A.hsk6Build()));
    ok('30 đề mô phỏng HSK 6 tạo ra đều hợp lệ',!loiDe.length,[...new Set(loiDe)].slice(0,4).join(' | '));
    await go('thi');ok('#thi có nút làm đề mô phỏng và kiểm tra nhanh',!!$('#h6start')&&!!$('#e6start'));
    /* hội thoại, đọc hiểu, shadowing HSK 6 (bước 7) */
    const L6=A.luyen6;ok('luyện HSK 6: 15 hội thoại, 20 bài đọc, 20 bài shadowing',L6.DL.length===15&&L6.RL.length===20&&L6.SL.length===20,[L6.DL.length,L6.RL.length,L6.SL.length].join('/'));
    for(const [r,ds] of [['hoithoai',L6.DL],['dochieu',L6.RL],['shadow',L6.SL]]){await go(r);const co=new Set($$('#root [data-id]').map(e=>e.dataset.id));ok(`#${r}: hiện đủ bài HSK 6, không lẫn bài cấp khác`,ds.every(x=>co.has(x.id))&&[...co].every(i=>i.startsWith('h6')),[...co].slice(0,4).join(' '))}
    let hong=0;
    for(const u of u5)for(const tab of ['vocab','flash','khoa','gram','game','listen']){
      S.unit=u.n;S.tab=tab;const n=errs.length,t=await go('hoc',40);
      if(errs.length>n||t.trim().length<20||XAU.test(t)){hong++;ok(`#hoc bài ${u.k} tab ${tab}`,false,(errs[n]||'')+' '+t.slice(0,80))}
      if(wide()>1)tran.push(`hoc-${u.k}-${tab} +${wide()}`);
    }
    ok(`#hoc: ${u5.length} bài × 6 tab vẽ được`,!hong);
    hong=0;
    for(const u of u5){S.unit=u.n;const t=await go('bai',40);if(!t.includes(u.t)){hong++;ok('học theo bài '+u.k,false,t.slice(0,80))}if(wide()>1)tran.push(`bai-${u.k} +${wide()}`)}
    ok(`#bai: ${u5.length} bài mở đúng tên bài`,!hong);
    ok(`không trang nào tràn ngang (${innerWidth}px)`,!tran.length,tran.join(' | '));
    ok('không có lỗi JS',!errs.length,errs.slice(0,4).join(' | '));
  }finally{
    removeEventListener('error',h);removeEventListener('unhandledrejection',h);
    if(A.lesson&&A.lesson.shell)A.lesson.shell(false);
    A.cleanup();S.unit=cu.unit;S.tab=cu.tab;S.gTab=cu.gTab;A.save();history.replaceState(null,'','#home');A.route();
  }
  return (bad?`CÓ LỖI: ${bad}/${out.length}\n`:`OK: ${out.length}/${out.length}\n`)+out.join('\n')+'\nđang biên soạn: '+(soan.join(' ')||'không trang nào');
};
})();
