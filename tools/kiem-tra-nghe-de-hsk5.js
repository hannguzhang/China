/* Kiểm tra luyện nghe và đề mô phỏng HSK 5 (bước 6 HSK 5) trên TRANG THẬT, trang đang ở HSK 5.
   Chỉ chạy ở bản sao thử 127.0.0.1:8768 hoặc 8769; dữ liệu học của địa chỉ thử được trả lại như cũ:
     await fetch('tools/kiem-tra-nghe-de-hsk5.js',{cache:'reload'}).then(r=>r.text()).then(eval); await kiemTraNgheDe5()
   Bấm trả lời đủ 240 câu nghe; tạo 200 đề; làm trọn một đề, cố ý đúng 45 câu, sai 23, bỏ trống 2; kiểm tra thứ tự lời nghe, điểm, lời giải, lịch sử. */
(function(){
if(!/^127\.0\.0\.1:876[89]$/.test(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769 (bản sao thử).');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],XAU=/undefined|NaN|\[object/;
window.kiemTraNgheDe5=async()=>{
  const A=window.App,S=A.S,out=[];let bad=0;if(A.LEVEL!==5)return 'Trang chưa ở HSK 5';
  const ok=(n,c,i)=>{if(!c)bad++;out.push((c?'đạt  ':'LỖI  ')+n+(i!==undefined&&!c?' · '+i:''))};
  const cu=JSON.stringify(S),errs=[],h=e=>errs.push(e.message||String(e.reason||e)),run0=A.runMC,tts0=A.tts,play0=A.play4.run,timer0=A.addTimer,U=A.ALL_UNITS.filter(u=>u.L===5);
  addEventListener('error',h);addEventListener('unhandledrejection',h);
  const nen=s=>s.replace(/\s+/g,'');
  try{
    A.tts=async()=>{};
    /* ---- luyện nghe ---- */
    let so=0;const loi=[];
    for(const u of U){
      S.unit=u.n;S.lesson={};S.skipSteps=Object.fromEntries(['vocab','khoa','gram'].map(k=>[`u${u.n}-${k}`,1]));let cfg=null;A.runMC=c=>{cfg=c;return run0(c)};
      history.replaceState(null,'','#baihoc');A.lesson.openStage(u.n,'prac');await W(10);
      const b=$('[data-l="lcomp"]');if(!b){loi.push(u.k+': không có nút nghe cấp 4');continue}
      if(u===U[0])ok('mô tả nghe cấp 4 đúng dạng HSK 5',/Hội thoại bốn lượt và đoạn ngắn/.test(b.innerText),b.innerText);
      b.click();
      if(!cfg||cfg.rounds.length!==4){loi.push(u.k+': '+(cfg&&cfg.rounds.length)+' câu');continue}
      for(let i=0;i<4;i++){
        const r=cfg.rounds[i],k=r.options.findIndex(o=>o.ok),B=$$('.play .opt');if(B.length!==4||k<0)loi.push(`${u.k} câu ${i+1}: ${B.length} lựa chọn`);
        B[i%2?k:(k+1)%4].click();so++;const f=$('#fb').innerText;
        if(!f.includes(i%2?'Chính xác':'Chưa đúng')||f.length<60||XAU.test($('.play').innerText))loi.push(`${u.k} câu ${i+1}: ${f.slice(0,60)}`);
        if(document.documentElement.scrollWidth-innerWidth>1)loi.push(`${u.k} câu ${i+1}: tràn ngang`);
        $('#pnext').click();
      }
      A.cleanup();
    }
    A.runMC=run0;ok('trả lời đủ 240 câu nghe, đúng sai và lời giải đều đúng',so===240&&!loi.length,so+' '+loi.slice(0,4).join(' | '));
    /* ---- tạo đề ---- */
    const le=[],gap=new Set(),pos=[0,0,0,0];for(let i=0;i<200;i++){const Q=A.hsk5Build();le.push(...A.hsk5Check(Q));Q.forEach(q=>{gap.add(q.qq||q.o||q.line||q.w2);if(q.opts.length===4)pos[q.opts.findIndex(o=>o.ok)]++})}
    const D=window.EXAM5,dem=L=>L.reduce((n,x)=>n+x.qs.length,0),tong=dem(D.HOI)+dem(D.HOIDAI)+dem(D.DAI)+dem(D.DOC)+D.DIEN.reduce((n,x)=>n+x.o.length,0)+5*D.SAP.length+D.TRANH.length+D.VIET.length;
    ok('200 đề đều hợp lệ',!le.length,[...new Set(le)].slice(0,3).join(' | '));ok(`mọi câu trong kho đều được dùng (${gap.size}/${tong})`,gap.size===tong);
    ok('đáp án đúng rải đều A–D ('+pos.join(' ')+')',Math.min(...pos)>Math.max(...pos)*.9);
    /* ---- làm trọn một đề ---- */
    let Q=null;const b0=A.hsk5Build;A.hsk5Build=()=>Q=b0();S.exams=[];const doc=[];A.play4.run=async ls=>{doc.push(ls)};
    history.replaceState(null,'','#thi');A.route();await W(80);$('#h5start').click();await W(80);A.hsk5Build=b0;
    ok('trang đề có đủ 72 câu, không chữ hỏng',$$('.qitem').length===72&&!XAU.test($('#root').innerText));
    ok('pinyin tắt sẵn',$('#e3wrap').classList.contains('nopy'));ok('đề không tràn ngang ('+innerWidth+'px)',document.documentElement.scrollWidth-innerWidth<=1,document.documentElement.scrollWidth-innerWidth);
    const nut=$$('[data-play]');ok('20 nút nghe: 10 hội thoại ngắn, 4 hội thoại dài, 6 đoạn nói',nut.length===20,nut.length);
    nut.forEach(b=>b.click());let sai=[];nut.forEach((b,j)=>{const q=Q[+b.dataset.play],l=doc[j],hoi=l.filter(x=>x.who==='Q'),nd=l.filter(x=>x.who!=='Q').map(x=>x.h).join('');
      if(nd!==q.ng.lines.map(x=>x.h).join('')||hoi.length!==q.ng.qs.length)sai.push(j+1);
      if(q.part===1&&!(l.some(x=>x.who==='A')&&l.some(x=>x.who==='B')))sai.push('vai '+(j+1));
      if(hoi.length>1&&hoi[0].h.indexOf(`第${+b.dataset.play+1}题`)!==0)sai.push('số câu '+(j+1))});
    ok('lời nghe đọc đủ nội dung, đúng vai, đúng câu hỏi',!sai.length,sai.join(' '));
    nut[0].click();const n0=doc.length;nut[0].click();ok('mỗi lời nghe chỉ được 2 lần',n0===21&&doc.length===21,n0+' '+doc.length);
    const cham=Q.map((q,i)=>i).filter(i=>Q[i].opts.length);
    cham.forEach((i,j)=>{if(j>=68)return;const k=Q[i].opts.findIndex(o=>o.ok),n=Q[i].opts.length;$(`.opt[data-q="${i}"][data-k="${j<45?k:(k+1)%n}"]`).click()});
    [70,71].forEach((i,j)=>{const t=$('#in'+i);t.value='我'.repeat(j?220:20);t.dispatchEvent(new Event('input'))});
    ok('đếm chữ bài viết',$('#dem70').textContent==='20/100 chữ'&&$('#dem71').textContent==='220/200 chữ',$('#dem70').textContent+' '+$('#dem71').textContent);
    ok('đếm số câu đã làm',$('#eprog').textContent==='Đã làm 70/72',$('#eprog').textContent);
    $('#esub').click();ok('còn câu trống thì hỏi lại trước khi nộp',/Còn 2 câu trống/.test($('#esub').textContent)&&!$('#eres').innerHTML);$('#esub').click();await W(120);
    const e=S.exams[S.exams.length-1]||{};ok('chấm đúng 45/70, lưu lịch sử HSK 5',e.s===45&&e.l===35&&e.r===10&&e.max===70&&e.pass===42&&e.lv===5&&e.parts.join()==='19,16,10,0,0,0,0',JSON.stringify(e));
    ok('45 câu đúng, 25 câu sai hoặc trống được đánh dấu',$$('.qitem.right').length===45&&$$('.qitem.wrong').length===25);
    const tx=$$('.qexp').map(x=>x.textContent),ngan=tx.map((t,i)=>[i+1,t]).filter(([i,t])=>t.length<(Q[i-1].kind==='sap'?20:40)||XAU.test(t));ok('câu nào cũng có lời giải',!ngan.length,JSON.stringify(ngan.slice(0,3)));
    ok('bài viết: có bài mẫu và báo thiếu chữ',/chưa đủ 100 chữ/.test(tx[70])&&!/chưa đủ/.test(tx[71])&&$$('.e5tranh figure').length===4&&tx.slice(70).every(t=>t.length>400));
    $('[data-self="70"][data-v="2"]').click();$('[data-self="71"][data-v="1"]').click();ok('tự đánh giá bài viết',/1\/2 bài viết đạt/.test($('#e3self').textContent)&&S.exams[S.exams.length-1].w2self===1,$('#e3self').textContent);
    ok('trang kết quả không tràn ngang',document.documentElement.scrollWidth-innerWidth<=1,document.documentElement.scrollWidth-innerWidth);
    $('#ehome').click();await W(60);ok('lịch sử hiện bài vừa làm',/Mô phỏng HSK 5[\s\S]*Nghe 35\/35 · Đọc 10\/35[\s\S]*45\/70/.test($('#root').innerText));
    $('#e5start').click();await W(80);ok('kiểm tra nhanh từ vựng mở được, 40 câu',$$('.qitem').length===40&&!XAU.test($('#root').innerText),$$('.qitem').length);
    ok('không có lỗi JS',!errs.length,errs.slice(0,3).join(' | '));
  }finally{
    A.runMC=run0;A.tts=tts0;A.play4.run=play0;removeEventListener('error',h);removeEventListener('unhandledrejection',h);
    if(A.lesson&&A.lesson.shell)A.lesson.shell(false);A.cleanup();
    const o=JSON.parse(cu);Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,o);A.save();history.replaceState(null,'','#home');A.route();
  }
  return (bad?`CÓ LỖI: ${bad}/${out.length}\n`:`OK: ${out.length}/${out.length}\n`)+out.join('\n');
};
})();
