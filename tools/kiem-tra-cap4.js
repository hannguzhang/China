/* Kiểm tra KHUNG CẤP 4 (bước 1 của HSK 4, 24/12/2026) trên trang thật.
   Chạy ở bản sao thử 127.0.0.1:8769, trang đang ở HSK 4:
     await fetch('tools/kiem-tra-cap4.js').then(r=>r.text()).then(eval); await kiemTraCap4()
   Chỉ đổi bài, tab đang mở của địa chỉ thử rồi đặt lại như cũ. */
(function(){
if(!/^127\.0\.0\.1:876[89]$/.test(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769 (bản sao thử).');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.kiemTraCap4=async()=>{
  const A=window.App,S=A.S,out=[];let bad=0;
  const ok=(n,c,i)=>{if(!c)bad++;out.push((c?'đạt  ':'LỖI  ')+n+(i!==undefined&&!c?' · '+i:''))};
  if(A.LEVEL!==4)return 'Trang chưa ở HSK 4: LEVEL='+A.LEVEL;
  const cu={unit:S.unit,tab:S.tab,gTab:S.gTab},errs=[],h=e=>errs.push(e.message||String(e.reason||e));
  addEventListener('error',h);addEventListener('unhandledrejection',h);
  const go=async(r,ms=80)=>{history.replaceState(null,'','#'+r);A.route();await W(ms);return $('#root').innerText||''};
  const wide=()=>document.documentElement.scrollWidth-innerWidth;
  const XAU=/undefined|NaN|\[object/;
  try{
    const by=l=>A.ALL_UNITS.filter(u=>u.L===l),u3=by(3),u4=by(4);
    ok('bài HSK 4 nối tiếp HSK 3',u4[0].n===u3[u3.length-1].n+1,u4[0].n);
    ok('UNITS, ALLWORDS chỉ có HSK 4',A.UNITS.length===u4.length&&A.ALLWORDS.every(w=>w.L===4));
    const chu=A.ALL_UNITS.flatMap(u=>u.words).map(w=>w.h);
    ok('không thẻ nào trùng chữ giữa các cấp',new Set(chu).size===chu.length);
    ok('nút chọn cấp đủ các cấp, HSK 4 đang bật',$$('#lvsw [data-lv]').length===[1,2,3,4,5,6].filter(l=>A.hasLevel(l)).length&&!!$('#lvsw [data-lv="4"].on'));
    ok('chương trình HSK 4, 1000 từ thi',A.CURRICULUM.CURRENT==='GF0025-2021-L4'&&A.soTuThi===1000,A.CURRICULUM.CURRENT+' '+A.soTuThi);
    ok('hàng đợi ôn chỉ có từ HSK 4',A.srs.queue('all').items.every(x=>x.w.L===4));
    const routes=[...new Set($$('#nav a[data-r]').map(a=>a.dataset.r))],tran=[];
    for(const r of routes){
      const n=errs.length,t=await go(r),nt=$('#root .lvnote');
      ok(`#${r}: vẽ được${nt?' (báo đang biên soạn)':''}`,errs.length===n&&t.trim().length>20&&!XAU.test(t),(errs[n]||'')+' '+t.slice(0,60));
      if(wide()>1)tran.push(r+' +'+wide());
    }
    /* ngữ pháp HSK 4 (bước 2) */
    const G4=A.gram.list,EXT=new Set((window.EXT_WORDS||'').trim().split('\n').map(l=>l.split('|')[0])),ngoai=x=>x!=='儿'&&!EXT.has(x);
    ok('có thẻ ngữ pháp, danh sách chỉ có thẻ HSK 4',G4.length>0&&G4.every(x=>x.g.lv===4),G4.length);
    const lech=G4.filter(x=>x.unit!==u4[0].n+x.g.bai-1);ok('mỗi thẻ ngữ pháp xếp đúng bài của thẻ',!lech.length,lech.map(x=>`${x.g.t}: bài ${A.bn(x.unit)} ≠ ${x.g.bai} (${x.by.join(' ')})`).join(' | '));
    const la=G4.filter(x=>x.exUnknown.some(e=>e.unknown.some(ngoai))||x.fUnknown.some(ngoai));ok('ví dụ, công thức không có chữ ngoài thẻ và từ mở rộng',!la.length,la.map(x=>x.g.t).join(' | '));
    const btl=G4.filter(x=>x.qIssues.some(q=>q.later.length||q.unknown.some(ngoai)||q.optLater.some(o=>!/儿.*ngoài/.test(o))));ok('bài tập chỉ dùng từ đã học đến bài của thẻ',!btl.length,btl.map(x=>x.g.t+': '+x.qIssues.map(q=>[...q.later,...q.unknown,...q.optLater].join(' ')).join(' / ')).join(' | '));
    ok('bài nào cũng có thẻ ngữ pháp',u4.every(u=>A.gram.forUnit(u.n).length),u4.filter(u=>!A.gram.forUnit(u.n).length).map(u=>u.k).join(' '));
    S.gTab='g';await go('nguphap');   /* trang nhớ tab mở lần trước */
    const tg=$$('#root .gpoints .ctag').map(e=>e.innerText);
    ok('#nguphap: thẻ nào cũng có cấp, chi tiết và nhãn',G4.every(x=>x.g.cap&&x.g.det)&&tg.filter(t=>t==='HSK 4 thi').length===G4.filter(x=>x.g.cap.c==='4').length&&tg.filter(t=>/theo giáo trình/.test(t)).length===G4.filter(x=>x.g.cap.c==='gt').length,tg.join(','));
    /* luyện nghe và đề mô phỏng HSK 4 (bước 6) */
    const N4=window.NGHE4||{},thieu=u4.filter(u=>!N4[u.n]||N4[u.n].texts.length!==6||N4[u.n].texts.some(t=>t.qs.some(q=>q.o.length!==4||new Set(q.o.map(o=>o.split('|')[0])).size!==4)));
    ok('luyện nghe: bài nào cũng có 6 câu, 4 đáp án khác nhau',!thieu.length,thieu.map(u=>u.k).join(' '));
    const loiDe=[];for(let i=0;i<30;i++)loiDe.push(...A.hsk4Check(A.hsk4Build()));
    ok('30 đề mô phỏng HSK 4 tạo ra đều hợp lệ',!loiDe.length,[...new Set(loiDe)].slice(0,4).join(' | '));
    await go('thi');ok('#thi có nút làm đề mô phỏng và kiểm tra nhanh',!!$('#h4start')&&!!$('#e4start'));
    /* hội thoại, đọc hiểu, shadowing HSK 4 (bước 7) */
    const L4=A.luyen4;ok('luyện HSK 4: 15 hội thoại, 20 bài đọc, 20 bài shadowing',L4.DL.length===15&&L4.RL.length===20&&L4.SL.length===20,[L4.DL.length,L4.RL.length,L4.SL.length].join('/'));
    for(const [r,ds] of [['hoithoai',L4.DL],['dochieu',L4.RL],['shadow',L4.SL]]){await go(r);const co=new Set($$('#root [data-id]').map(e=>e.dataset.id));ok(`#${r}: hiện đủ bài HSK 4, không lẫn bài cấp khác`,ds.every(x=>co.has(x.id))&&[...co].every(i=>i.startsWith('h4')),[...co].slice(0,4).join(' '))}
    let hong=0;
    for(const u of u4)for(const tab of ['vocab','flash','khoa','gram','game','listen']){
      S.unit=u.n;S.tab=tab;const n=errs.length,t=await go('hoc',25);
      if(errs.length>n||t.trim().length<20||XAU.test(t)){hong++;ok(`#hoc bài ${u.k} tab ${tab}`,false,errs[n]||t.slice(0,80))}
      if(wide()>1)tran.push(`hoc-${u.k}-${tab} +${wide()}`);
    }
    ok(`#hoc: ${u4.length} bài × 6 tab vẽ được`,!hong);
    hong=0;
    for(const u of u4){S.unit=u.n;const t=await go('bai',25);if(!t.includes(u.t)){hong++;ok('học theo bài '+u.k,false,t.slice(0,80))}if(wide()>1)tran.push(`bai-${u.k} +${wide()}`)}
    ok(`#bai: ${u4.length} bài mở đúng tên bài`,!hong);
    ok(`không trang nào tràn ngang (${innerWidth}px)`,!tran.length,tran.join(' | '));
    ok('không có lỗi JS',!errs.length,errs.slice(0,4).join(' | '));
  }finally{
    removeEventListener('error',h);removeEventListener('unhandledrejection',h);
    if(A.lesson&&A.lesson.shell)A.lesson.shell(false);
    A.cleanup();S.unit=cu.unit;S.tab=cu.tab;S.gTab=cu.gTab;A.save();history.replaceState(null,'','#home');A.route();
  }
  return (bad?`CÓ LỖI: ${bad}/${out.length}\n`:`OK: ${out.length}/${out.length}\n`)+out.join('\n');
};
})();
