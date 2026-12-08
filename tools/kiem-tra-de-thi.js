/* Kiểm tra đề luyện ở trang Kiểm tra tổng hợp (giai đoạn B5), trên TRANG THẬT. Chỉ ở 127.0.0.1:8768 (ghi một bài làm thử vào dữ liệu học của địa chỉ đó rồi xóa):
   await (await fetch('tools/kiem-tra-de-thi.js',{cache:'reload'})).text().then(eval); await kiemTraDeThi() */
(function(){if(location.host!=='127.0.0.1:8768')throw new Error('Chỉ chạy ở 127.0.0.1:8768');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),A=App,S=A.S,out=[];let bad=0;const ok=(n,c,x)=>{out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));if(!c)bad++};
/* THI: 300 từ thi (từ hỏi, đáp án, hình). CAU: từ được phép trong câu = từ thi + từ bổ trợ ngữ pháp (子 没 杯, duyệt 08/12/2026) */
const THI=new Set(A.ALLWORDS.filter(w=>w.thi).map(w=>w.h)),CAU=new Set(A.ALLWORDS.filter(w=>w.thi||w.boTro).map(w=>w.h)),ALL=new Set(A.ALLWORDS.map(w=>w.h)),NUM=/^[零一二三四五六七八九十百千两]+$/;
const tk=x=>x.split('|')[0].replace(/[。？！，、：；]/g,' ').trim().split(/\s+/).filter(Boolean);
window.kiemTraDeThi=async()=>{
 /* dữ liệu EXAM_*: mỗi dòng 3 phần, mọi từ là thẻ của web */
 const lines=[...EXAM_QA.flat(),...EXAM_DLG.flat(),...EXAM_SENT],fmt=lines.filter(l=>l.split('|').length!==3||l.split('|').some(x=>!x.trim()));
 ok(`${lines.length} dòng EXAM_QA/DLG/SENT đủ chữ|pinyin|nghĩa`,!fmt.length,fmt);
 const nc=lines.flatMap(l=>tk(l).filter(t=>!ALL.has(t)&&!NUM.test(t)).map(t=>t+' @ '+l.split('|')[0]));ok('Mọi từ trong EXAM_* là thẻ của web',!nc.length,nc);
 const qs=EXAM_QA.map(x=>x[0].split('|')[0].replace(/\s+/g,''));ok('Câu hỏi EXAM_QA không trùng',new Set(qs).size===qs.length);
 const thiL=lines.filter(l=>tk(l).every(t=>THI.has(t)||NUM.test(t))).length;out.push(`      ${thiL}/${lines.length} dòng chỉ dùng từ HSK 1 thi`);
 /* đề mô phỏng ở hai chế độ */
 for(const thi of [false,true]){const nm=thi?'chỉ từ thi':'đầy đủ';let e=0,ex=[];
  for(let i=0;i<300;i++){const r=A.hskCheck(A.hskBuild(thi));if(r.length){e++;ex.push(r[0])}}
  ok(`Đề mô phỏng (${nm}): 300 đề sinh thử đều đủ 40 câu hợp lệ ngay lần đầu`,!e,ex.slice(0,3))}
 const P=A.hskPoolsFor(true),leak=new Set(),chk=(t,s,T)=>t.forEach(x=>{if(!(T||CAU).has(x)&&!NUM.test(x))leak.add(x+' @ '+s)});
 ok('Có đúng 300 thẻ thi và 3 thẻ bổ trợ, không thẻ nào vừa thi vừa bổ trợ',THI.size===300&&CAU.size===303&&!A.ALLWORDS.some(w=>w.thi&&w.boTro),[THI.size,CAU.size]);
 P.QA.forEach(x=>{chk(x.q.tokens,x.q.h);chk(x.a.tokens,x.a.h)});P.DPAIRS.forEach(x=>{chk(x.a.tokens,x.a.h);chk(x.b.tokens,x.b.h)});P.SENTS.forEach(s=>chk(s.tokens,s.h));P.FSENTS.forEach(s=>chk(s.tokens,s.h));
 [...P.PICT,...P.CATS.flatMap(c=>c.w),...P.FILL.flatMap(c=>c.w)].forEach(w=>chk([w.h],'từ',THI));
 ok('Chế độ chỉ từ thi: hình và đáp án thuộc 300 từ thi; câu chỉ gồm từ thi và từ bổ trợ',!leak.size,[...leak].slice(0,5));
 ok(`Chế độ chỉ từ thi: kho đủ dày (hỏi–đáp ${P.QA.length} ≥ 50, hội thoại có hình ${P.DPAIRS.length} ≥ 30, câu có hình ${P.SPIC.length} ≥ 100)`,P.QA.length>=50&&P.DPAIRS.length>=30&&P.SPIC.length>=100);
 /* kiểm tra nhanh từ vựng */
 let ql=new Set();for(let i=0;i<50;i++)A.examBuild(true).forEach(q=>{if(q.xw&&!THI.has(q.xw.h))ql.add(q.xw.h);if(q.xs)chk(q.xs.tokens,q.xs.h);(q.opts||[]).forEach(o=>{if(o.w&&!THI.has(o.w.h))ql.add(o.w.h);if(o.s)o.s.tokens.forEach(t=>{if(!CAU.has(t)&&!NUM.test(t))ql.add(t)})})});
 ok('Kiểm tra nhanh (chỉ từ thi): 50 đề, từ hỏi và lựa chọn thuộc 300 từ thi, câu chỉ gồm từ thi và từ bổ trợ',!ql.size&&!leak.size,[...ql].slice(0,5));
 ok('Kiểm tra nhanh (đầy đủ): đủ 40 câu',A.examBuild(false).length===40&&A.examBuild(true).length===40);
 /* giao diện: ô chọn, lưu theo máy, ghi chế độ vào lịch sử */
 const key='hanngu30-chi-tu-thi',k0=localStorage.getItem(key),ex0=JSON.stringify(S.exams||[]);
 try{
  A.setThiOnly(false);location.hash='#home';await W(80);location.hash='#thi';await W(200);
  ok('Trang Kiểm tra có ô "Chỉ từ thi HSK 1", mặc định tắt',!!$('#exthi')&&!$('#exthi').checked);
  $('#exthi').click();ok('Bật ô: lưu ở khóa riêng theo máy, không vào dữ liệu học',localStorage.getItem(key)==='1'&&!JSON.stringify(S).includes('chi-tu-thi'));
  $('#hstart').click();await W(400);ok('Đề mô phỏng mở ở chế độ chỉ từ thi, 40 câu',/chỉ từ thi/.test($('.exhead b').textContent)&&document.querySelectorAll('.qitem').length===40);
  document.querySelectorAll('.qitem').forEach(q=>{const o=q.querySelector('.opt');o&&o.click()});$('#esub').click();await W(400);
  const last=S.exams[S.exams.length-1];ok('Nộp bài: lịch sử ghi mode hsk và thi:1',last&&last.mode==='hsk'&&last.thi===1,last);
  $('#ehome').click();await W(200);ok('Lịch sử hiện "từ thi"',/từ thi/.test($('.hist div').textContent));
  $('#exthi').click();$('#estart').click();await W(300);ok('Tắt ô: kiểm tra nhanh 40 câu, không gắn thi',document.querySelectorAll('.qitem').length===40&&localStorage.getItem(key)===null);
 }finally{S.exams=JSON.parse(ex0);A.save();k0===null?localStorage.removeItem(key):localStorage.setItem(key,k0);A.cleanup();location.hash='#thi'}
 return `${bad?bad+' LỖI':'OK '+out.filter(x=>/^(đạt|LỖI)/.test(x)).length+' đều đạt'}\n`+out.join('\n')}})();
