/* Kiểm tra trang Kiểm tra tổng hợp ở HSK 2 (bước 6 HSK 2) trên TRANG THẬT, trang đang ở HSK 2.
   Chỉ chạy ở bản sao thử http://127.0.0.1:8769 (ghi một bài làm thử vào dữ liệu học của địa chỉ đó rồi trả lại như cũ):
   await (await fetch('tools/kiem-tra-de-hsk2.js',{cache:'reload'})).text().then(eval); await kiemTraDeHsk2() */
(function(){if(location.host!=='127.0.0.1:8769')throw new Error('Chỉ chạy ở bản sao thử 127.0.0.1:8769');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=App,S=A.S,out=[];let bad=0;
const ok=(n,c,x)=>{out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));if(!c)bad++};
const page=async r=>{let err='';const h=e=>{err=e.message||String(e)};window.addEventListener('error',h);
  try{history.replaceState(null,'','#'+r);A.route();await W(150)}catch(e){err=e.message}finally{window.removeEventListener('error',h)}
  return err?'LỖI '+err:($('#root').innerText||'')};
window.kiemTraDeHsk2=async()=>{
 if(A.LEVEL!==2)return 'Trang đang ở HSK 1: chuyển sang HSK 2 rồi chạy lại.';
 const P=A.hsk2Pools(), D=window.EXAM2;
 ok(`Dữ liệu soạn riêng: nghe P3 ${D.L3.length} ≥ 30, câu ★ ${D.R4.length} ≥ 20, ghép chữ ${P.W1.length} ≥ 24, viết chữ ${P.W2.length} ≥ 25, điền từ ${P.R2.length} ≥ 25`,
   D.L3.length>=30&&D.R4.length>=20&&P.W1.length>=24&&P.W2.length>=25&&P.R2.length>=25);
 ok('书写字: 100 chữ khác nhau',P.SHUXIE.size===100);
 /* mọi câu trong kho chỉ dùng từ vựng thi HSK 1–2, tên riêng, số */
 const leak=new Set(),chk=l=>{if(!P.okL(l))leak.add(l.h)};
 P.SENTS.forEach(chk);P.DPAIRS.forEach(x=>{chk(x.a);chk(x.b)});P.QA.forEach(x=>{chk(x.q);chk(x.a)});
 P.L3.forEach(x=>{x.d.forEach(chk);chk(x.q);x.a.forEach(chk)});P.R4.forEach(x=>{chk(x.s);chk(x.q);x.a.forEach(chk)});
 P.R2.forEach(x=>chk({h:x.full,tokens:x.raw.replace(/[。？！，、：]/g,' ').trim().split(/\s+/)}));P.W2.forEach(x=>chk({h:x.full,tokens:x.raw.replace(/[。？！，、：]/g,' ').trim().split(/\s+/)}));
 P.PICW.forEach(w=>{if(!P.WL.has(w.h))leak.add(w.h)});
 ok('Mọi câu, hình, đáp án trong kho chỉ dùng từ vựng thi HSK 1–2, 大明/小文/王 và số',!leak.size,[...leak].slice(0,5));
 ok(`Kho đủ dày: câu có hình ${P.SPIC.length} ≥ 60, hội thoại có hình ${P.DPAIRS.length} ≥ 40, hỏi–đáp ${P.QA.length} ≥ 40`,P.SPIC.length>=60&&P.DPAIRS.length>=40&&P.QA.length>=40);
 const em=P.PICW.map(w=>(A.EMOJI[w.h]||[]).join(''));ok(`${P.PICW.length} từ có hình, mỗi hình khác nhau`,new Set(em).size===em.length&&!em.includes(''));
 /* sinh đề */
 let e=0,ex=[],dist='';
 for(let i=0;i<300;i++){const Q=A.hsk2Build(),r=A.hsk2Check(Q);if(r.length){e++;ex.push(r[0])}
   if(!i){const c={};Q.forEach(q=>c[q.sec+q.part]=(c[q.sec+q.part]||0)+1);dist=JSON.stringify(c)}}
 ok('300 đề sinh thử đều đủ 60 câu hợp lệ ngay lần đầu (đúng một đáp án, không trùng, hình đủ, nhóm A–F không lặp đáp án)',!e,ex.slice(0,3));
 out.push('      số câu mỗi phần: '+dist);
 /* đáp án đúng nằm rải đều ở A/B/C trong các câu 3 lựa chọn */
 const pos=[0,0,0];for(let i=0;i<50;i++)A.hsk2Build().filter(q=>q.opts.length===3).forEach(q=>pos[q.opts.findIndex(o=>o.ok)]++);
 ok(`Đáp án đúng của câu 3 lựa chọn rải đều (A ${pos[0]}, B ${pos[1]}, C ${pos[2]})`,Math.min(...pos)>Math.max(...pos)*0.7);
 /* kiểm tra nhanh từ vựng ở HSK 2 */
 const H2=new Set(A.ALLWORDS.map(w=>w.h));let ql=[];
 for(let i=0;i<30;i++)A.examBuild(false).forEach(q=>{if(q.xw&&!H2.has(q.xw.h))ql.push(q.xw.h)});
 ok('Kiểm tra nhanh ở HSK 2: 30 đề, từ hỏi đều là thẻ của 10 bài HSK 2',!ql.length,ql.slice(0,5));
 /* giao diện */
 const ex0=JSON.stringify(S.exams||[]);
 try{
  let t=await page('thi');
  ok('#thi ở HSK 2 mở trang "Kiểm tra tổng hợp HSK 2", không còn báo "chỉ có nội dung HSK 1"',/Kiểm tra tổng hợp HSK 2/.test(t)&&/Đề mô phỏng dạng HSK 2/.test(t)&&!/chỉ có nội dung HSK 1/.test(t),t.slice(0,160));
  ok('Trang HSK 2 không có ô "Chỉ từ thi HSK 1"',!$('#exthi'));
  $('#h2start').click();await W(300);
  ok('Đề mô phỏng: 60 câu, 9 phần, 3 khối Nghe/Đọc/Viết',$$('.qitem').length===60&&$$('.hpart').length===9&&$$('.sect2').length===3);
  ok('Nghe: 25 câu có nút nghe; Viết P2: 5 ô gõ chữ',$$('[data-play]').length===25&&$$('[data-in]').length===5);
  ok('Có 6 bảng A–F (Nghe P2 ×2, Đọc P1, P2, P3 ×2) và 1 bảng bộ phận chữ',$$('.pbank:not(.cbank),.tbank').length===6&&$$('.cbank').length===1,{pb:$$('.pbank:not(.cbank),.tbank').length,cb:$$('.cbank').length});
  ok('Hình trong đề hiện được (có ảnh)',$$('.qitem .pic img,.pbank .pic img').length>=25);
  $$('.qitem').forEach(it=>{const b=it.querySelector('.opt');if(b)b.click()});
  $$('[data-in]').forEach(x=>{x.value='一';x.dispatchEvent(new Event('input'))});
  ok('Đếm số câu đã làm',/Đã làm 60\/60/.test($('#eprog').textContent),$('#eprog').textContent);
  $('#esub').click();await W(300);
  const right=$$('.qitem.right').length,rec=(S.exams||[]).slice(-1)[0]||{};
  ok('Nộp bài: mỗi câu được chấm, có giải thích',$$('.qitem.right,.qitem.wrong').length===60&&$$('.qexp').every(x=>/Đáp án/.test(x.textContent)));
  ok(`Điểm = số câu đúng (${right}), lưu vào lịch sử với lv 2, mode hsk2, tổng 60, mốc 36`,rec.s===right&&rec.lv===2&&rec.mode==='hsk2'&&rec.max===60&&rec.pass===36&&rec.l+rec.r+rec.w===right&&rec.parts.length===9,rec);
  ok('Kết quả hiện điểm từng phần',$$('.hsk-parts div').length===9);
  t=await page('thi');
  ok('Lịch sử HSK 2 hiện bài vừa làm',/Lịch sử làm bài HSK 2/.test(t)&&/Mô phỏng HSK 2/.test(t));
  $('#e2start').click();await W(250);
  ok('Kiểm tra nhanh ở HSK 2 mở được, 40 câu',$$('.qitem').length===40);
  t=await page('thi');
 }catch(err){ok('Giao diện chạy không lỗi',false,err.message)}
 finally{S.exams=JSON.parse(ex0);A.save();await page('thi')}
 ok('Trả lại lịch sử làm bài như cũ',JSON.stringify(S.exams||[])===ex0);
 return `${bad?bad+' LỖI':'OK '+out.length+' đều đạt'}\n`+out.join('\n');
};
})();
