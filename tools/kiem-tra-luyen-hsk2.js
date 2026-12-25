/* Kiểm tra giao diện 3 module luyện HSK 2, HSK 3 hoặc HSK 4 (theo cấp đang học) trong trình duyệt (chỉ chạy trên bản thử 127.0.0.1, KHÔNG chạy trên web thật:
   công cụ làm bài thật nên ghi điểm vào tiến độ).
   Cách chạy: mở web ở HSK 2, HSK 3 hoặc HSK 4, mở Console, dán:
     await (await fetch('tools/kiem-tra-luyen-hsk2.js')).text().then(eval)
   Đi qua mọi bài hội thoại (xem bài, làm hết bài luyện, mở đóng vai), mọi bài đọc (bật dịch, trả lời hết), mọi bài shadowing;
   ở mỗi màn đo tràn ngang và ghi lỗi JavaScript. Kết quả trả về là danh sách màn có vấn đề. */
(async()=>{
  const A=window.App; if(!A||![2,3,4].includes(A.LEVEL))return "Hãy chuyển sang HSK 2, HSK 3 hoặc HSK 4 trước.";
  const M=A['luyen'+A.LEVEL];
  const sl=ms=>new Promise(r=>setTimeout(r,ms)), errs=[], onErr=e=>errs.push(String(e.message||e.reason||e));
  window.addEventListener('error',onErr); window.addEventListener('unhandledrejection',onErr);
  const ov=()=>document.documentElement.scrollWidth-document.documentElement.clientWidth, res=[];
  const go=async(h,id)=>{location.hash='#home';await sl(120);location.hash='#'+h;await sl(220);if(id)document.querySelector(`[data-id="${id}"]`).click();await sl(150)};
  const chk=name=>res.push([name,ov()]);
  await go('hoithoai'); chk('Hội thoại: trang chính');
  for(const d of M.DL){
    await go('hoithoai',d.id); chk(d.id);
    document.querySelector('#hex').click(); await sl(150);
    for(let k=0;k<d.ex.length;k++){
      const q=document.querySelector('#hq');
      if(q.querySelector('[data-i]'))for(let t=0;;t++){const b=[...q.querySelectorAll('[data-i]')].find(x=>+x.dataset.i===t);if(!b)break;b.click();await sl(30)}
      else q.querySelector('.opt').click();
      await sl(60); chk(`${d.id} bài luyện ${k+1}`); q.querySelector('[data-next]').click(); await sl(80);
    }
    chk(d.id+' kết quả'); document.querySelector('#hrole').click(); await sl(150); chk(d.id+' đóng vai');
  }
  if(M.RL.length){await go('dochieu'); chk('Đọc hiểu: trang chính');
  for(const r of M.RL){
    await go('dochieu',r.id); chk(r.id);
    document.querySelector('#dvi').click(); document.querySelectorAll('[id^=dq]').forEach(q=>q.querySelector('.opt').click()); await sl(150); chk(r.id+' đã trả lời');
  }}
  if(M.SL.length){await go('shadow'); chk('Shadowing: trang chính');
  for(const s of M.SL){await go('shadow',s.id); chk(s.id)}}
  window.removeEventListener('error',onErr); window.removeEventListener('unhandledrejection',onErr);
  const bad=res.filter(x=>x[1]>0).map(x=>`${x[0]}: tràn ngang ${x[1]}px`);
  return {man:res.length, rong:document.documentElement.clientWidth, loi:bad.concat(errs.map(e=>'Lỗi JS: '+e))};
})()
