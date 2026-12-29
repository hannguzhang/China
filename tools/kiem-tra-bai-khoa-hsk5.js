/* Kiểm tra bài khóa HSK 5 (bước 4 của HSK 5, 25/12/2026) trên trang thật.
   Chạy ở bản sao thử 127.0.0.1 (cổng 8768 hoặc 8769), trang đang ở HSK 5:
     await fetch('tools/kiem-tra-bai-khoa-hsk5.js').then(r=>r.text()).then(t=>(0,eval)(t)); await kiemTraBaiKhoa5()
   Mở đủ 120 bài khóa ở tab Bài khóa, bấm hết 360 câu hỏi hai lượt (đúng hết, sai hết), thử bước Bài khóa trong Học theo bài;
   xong thì trả dữ liệu học như cũ. */
(function(){
if(!/^127\.0\.0\.1:876[89]$/.test(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769 (bản sao thử).');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.kiemTraBaiKhoa5=async()=>{
  const A=window.App,S=A.S,out=[],errs=[];let bad=0;
  if(A.LEVEL!==5)return 'Trang chưa ở HSK 5';
  const ok=(n,c,i)=>{if(!c)bad++;out.push((c?'đạt  ':'LỖI  ')+n+(c||i===undefined?'':' · '+i))};
  const luu=JSON.stringify(S),h=e=>errs.push(e.message||String(e.reason||e)),tran=[],xau=[],L={};
  const ghi=(k,x)=>(L[k]=L[k]||[]).push(x), het=(n,k)=>ok(n,!(L[k]||[]).length,(L[k]||[]).slice(0,6).join(' | '));
  addEventListener('error',h);addEventListener('unhandledrejection',h);
  const root=()=>$('#root'),mo=r=>{history.replaceState(null,'','#'+r);A.route()},nghi=()=>new Promise(r=>setTimeout(r,0));
  const soi=l=>{const t=root().innerText;if(/undefined|NaN|\[object|null/.test(t))xau.push(l);const w=document.documentElement.scrollWidth-innerWidth;if(w>1)tran.push(l+' +'+w)};
  const gon=t=>t.replace(/\s/g,''),U=A.UNITS;
  try{
    delete S.h2l;S.best={};S.done={};S.lesson={};S.skipSteps={};
    ok('60 bài, bài nào cũng có 1 hội thoại và 1 đoạn văn, mỗi bài khóa 3 câu hỏi',U.length===60&&U.every(u=>{const k=A.khoa.data[u.n];return k&&k.texts.length===2&&A.khoa.kinds(u.n)==='1 hội thoại, 1 đoạn văn'&&k.texts.every(t=>t.qs.length===3)}));
    mo('home');ok('trang chủ ghi 120 bài khóa',/120 bài khóa/.test(root().innerText));
    for(const dung of [true,false])for(const u of U){const K=A.khoa.data[u.n];S.unit=u.n;S.tab='khoa';
      for(let t=0;t<2;t++){const T=K.texts[t],id=T.id;mo('hoc');$(`#kt [data-v="${t}"]`).click();
        if(dung){soi(id);const tx=root().innerText;
          if(!tx.includes(T.hz)||!tx.includes(T.t))ghi('tieude',id);
          if($$('#ktext [data-l]').length!==T.lines.length)ghi('dong',id);
          T.lines.forEach((l,i)=>{const g=gon($('#ktext').textContent);if(!g.includes(gon(l.h)))ghi('dong',id+' dòng '+(i+1));if(!g.includes(gon(l.p)))ghi('dong',id+' pinyin '+(i+1));if(!g.includes(gon(l.m)))ghi('dong',id+' nghĩa '+(i+1))});
          /* từ nào cũng bấm được để xem nghĩa, trừ số và tên riêng */
          $$('#ktext .dwk').forEach(x=>{const w=x.innerText.replace(/[，。？！、：\s]/g,'');if(w&&!x.querySelector('button,[data-xw]')&&!/^[零一二三四五六七八九十百]+$/.test(w))ghi('tu',id+' '+w)});
          const nw=$$('#ktext .dw.nw').map(b=>b.dataset.w);(u.nw=u.nw||new Set());nw.forEach(w=>u.nw.add(w));
          $('#kvi').click();soi(id+' có nghĩa');$('#kvi').click();
        }
        if($$('#kqs .qitem').length!==3)ghi('hoi',id);
        T.qs.forEach((q,i)=>{const bs=$$(`.opt[data-q="${i}"]`),d=gon(q.o[0].h),b=bs.find(x=>(gon(x.querySelector('.hz').innerText)===d)===dung);b.click();
          $$('#kx'+i+' details').forEach(d=>d.open=true);const x=$('#kx'+i).innerText;if(dung?!/^Đúng/.test(x):!/^Chưa đúng/.test(x))ghi('cham',q.id+' '+x.slice(0,20));
          if(!x.includes(q.q.m)||!gon(x).includes(gon(q.x.y)))ghi('giai',q.id+' thiếu giải thích');
          if(!dung){const j=q.o.findIndex(o=>gon(o.h)===gon(b.querySelector('.hz').innerText));if(!gon(x).includes(gon(q.x.n[j-1])))ghi('giai',q.id+' thiếu lý do sai')}
          if(!$('#kl'+q.e).classList.contains('ev'))ghi('ev',q.id)});
        const m=$('#kres').innerText.match(/Đúng (\d)\/3/);if(!m||+m[1]!==(dung?3:0))ghi('diem',id+' '+(m&&m[0]));soi(id+' sau câu hỏi')}
      if(u.k%8===0)await nghi()}
    het('bài khóa nào cũng hiện đúng tên','tieude');het('đủ câu, pinyin, nghĩa','dong');het('từ nào cũng bấm xem nghĩa được','tu');
    /* chữ đơn chỉ nằm trong từ ghép thì không gạch chân: báo để biết, không tính lỗi */
    const kg=U.map(u=>[u.k,u.words.filter(w=>w.U===u.n&&!u.nw.has(w.h)).map(w=>w.h)]).filter(x=>x[1].length);
    ok('từ mới nhiều chữ nào cũng gạch chân trong bài khóa của bài',!kg.some(x=>x[1].some(w=>w.length>1)),JSON.stringify(kg));
    het('bài khóa nào cũng có 3 câu hỏi','hoi');het('360 câu chấm đúng cả hai lượt','cham');het('đủ nghĩa câu hỏi, giải thích, lý do sai','giai');het('đánh dấu đúng câu có bằng chứng','ev');het('điểm cuối đúng','diem');
    ok('giữ điểm cao nhất, đếm đủ 2 lần làm',U.every(u=>S.best['khoa-'+u.n]===100&&S.done['khoa-'+u.n]===2));
    /* bước Bài khóa trong Học theo bài */
    S.best={};S.done={};
    for(const u of U){S.unit=u.n;S.lesson={};S.skipSteps={['u'+u.n+'-vocab']:1};
      const s=A.lesson.stages(u.n).find(x=>x.k==='khoa');if(!s||!/1 hội thoại, 1 đoạn văn, 6 câu hỏi/.test(s.d))ghi('buoc',u.k+' '+(s&&s.d));
      if(A.lesson.openStage(u.n,'khoa')!=='khoa')ghi('buoc',u.k+' không mở được');mo('baihoc');
      if(!root().innerText.includes(A.khoa.data[u.n].texts[0].hz))ghi('buoc',u.k+' không hiện bài khóa');soi('baihoc '+u.k)}
    het('Học theo bài: 60 bài đều có bước Bài khóa và mở được','buoc');
    ok(`không tràn ngang (${innerWidth}px)`,!tran.length,tran.slice(0,6).join(' | '));
    ok('không có chữ lỗi',!xau.length,xau.slice(0,6).join(' | '));ok('không có lỗi JS',!errs.length,errs.slice(0,4).join(' | '));
    out.push('(chữ đơn chỉ có trong từ ghép: '+kg.map(x=>`bài ${x[0]} ${x[1].join(' ')}`).join(', ')+')');
  }catch(e){ok('chạy hết bài kiểm tra',false,e.stack)}
  finally{removeEventListener('error',h);removeEventListener('unhandledrejection',h);
    if(A.lesson.shell)A.lesson.shell(false);A.cleanup();
    const cu=JSON.parse(luu);Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,cu);A.save();history.replaceState(null,'','#home');A.route()}
  ok('trả lại dữ liệu học như cũ',Object.keys(JSON.parse(luu)).every(k=>k==='_t'||JSON.stringify(S[k])===JSON.stringify(JSON.parse(luu)[k])));
  return (bad?`CÓ LỖI: ${bad}/${out.length}\n`:`OK: ${out.length}/${out.length}\n`)+out.join('\n');
};
})();
