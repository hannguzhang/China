/* Kiểm tra khung cấp độ HSK 1 / HSK 2 (bước 1a của HSK 2) trên TRANG THẬT có dữ liệu HSK 2.
   Chỉ chạy ở bản sao thử http://127.0.0.1:8769 (có js/data-hsk2.js; xóa dữ liệu học của địa chỉ đó).
   Đổi cấp thì trang tải lại, nên chạy ba phần, mỗi phần sau một lần tải:
     await (await fetch('tools/kiem-tra-cap-do.js',{cache:'reload'})).text().then(eval); await kiemTraCapDo('1')   // ở HSK 1, cuối phần chuyển sang HSK 2
     … (trang tải lại) … await kiemTraCapDo('2')   // ở HSK 2, cuối phần chuyển về HSK 1
     … (trang tải lại) … await kiemTraCapDo('3')   // về HSK 1: tiến độ hai cấp còn nguyên */
(function(){if(location.host!=='127.0.0.1:8769')throw new Error('Chỉ chạy ở bản sao thử 127.0.0.1:8769');
if(!(window.HSK2_RAW||[]).length)throw new Error('Cần dữ liệu HSK 2 (js/data-hsk2.js) để kiểm tra');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),A=App,S=A.S,out=[];let bad=0;
const ok=(n,c,x)=>{out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));if(!c)bad++};
const H2=A.ALL_UNITS.filter(u=>u.L===2), N2=H2.map(u=>u.n), W2=H2.flatMap(u=>u.words).map(w=>w.h), W1=A.ALL_UNITS.filter(u=>u.L===1).flatMap(u=>u.words).map(w=>w.h);
const KEY='kiem-tra-cap-do';
/* mở một trang, trả về chữ hiển thị; lỗi JS khi vẽ trang ghi thành 'LỖI …' */
const page=async r=>{let err='';const h=e=>{err=e.message||String(e)};window.addEventListener('error',h);
  try{history.replaceState(null,'','#'+r);A.route();await W(120)}catch(e){err=e.message}finally{window.removeEventListener('error',h)}
  return err?'LỖI '+err:($('#root').innerText||'')};
const ROUTES=['home','bai','baihoc','hoc','nguphap','gotu','viet','noi','shadow','quiz','chinhta','tukho','bothu','lichsu'];
const done=()=>`${bad?bad+' LỖI':'OK '+out.length+' đều đạt'}\n`+out.join('\n');
window.kiemTraCapDo=async part=>{
 if(part==='1'){
  for(const k of Object.keys(S))delete S[k];
  const rv=h=>({state:'review',interval:5,ease:2.5,repetitions:2,lapses:0,lastReviewedAt:Date.now()-86400000,dueAt:Date.now()-1000,lastRating:'good',totalReviews:3});
  Object.assign(S,{xp:50,unit:5,prev:false,box:{},best:{},exams:[],speak:{},wrote:{},log:[],days:{},done:{'khoa-3':1},stats:{},track:'pinyin',name:'T',schemaVersion:2,srsCfg:{newPerDay:10},
    review:{'我':rv(),'你':rv()},lesson:{3:{vdone:1,fin:1,seen:{},mark:{},mt:{},t:1,st:'prac'}},level:1,unitBy:{}}); A.save();
  ok('Cấp đang học: HSK 1, bài 1–22',A.LEVEL===1&&A.UNITS.length===22&&A.FIRST===1&&A.LASTN===22);
  ok(`Bài HSK 2 đánh số toàn cục từ 23 (${N2.join(', ')}), hiển thị Bài 1, 2…`,N2[0]===23&&H2.every((u,i)=>u.k===i+1&&u.L===2));
  ok('ALLWORDS ở HSK 1 không có từ HSK 2 (ALL_WORDS = từ HSK 1 + HSK 2 + HSK 3 nếu có)',!A.ALLWORDS.some(w=>W2.includes(w.h))&&A.ALL_WORDS.length===A.ALLWORDS.length+W2.length+A.ALL_WORDS.filter(w=>(w.L||1)>2).length);
  ok('Từ HSK 2 không trùng chữ với thẻ HSK 1 (khóa SRS)',!W2.some(h=>W1.includes(h)));
  ok('Thẻ ngữ pháp HSK 1 chỉ nằm ở bài 1–22',A.gram.list.every(x=>x.unit>=1&&x.unit<=22));
  ok('Nút chọn cấp hiện, HSK 1 đang chọn',!$('#lvsw').hidden&&$('#lvsw [data-lv="1"]').classList.contains('on'));
  const q=A.srs.queue('all').items.map(x=>x.w.h);ok('Ôn tổng hợp ở HSK 1 không lấy từ HSK 2',!q.some(h=>W2.includes(h)));
  for(const r of ['home','bai','hoc','thi','hoithoai','dochieu']){const t=await page(r);ok(`HSK 1 · trang #${r} vẽ được`,!/^LỖI/.test(t)&&t.length>50,t.slice(0,120))}
  localStorage.setItem(KEY,JSON.stringify({review:Object.keys(S.review)}));
  out.push('      → chuyển sang HSK 2, trang tải lại; chạy kiemTraCapDo("2")');
  const r=done(); setTimeout(()=>A.setLevel(2),50); return r;
 }
 if(part==='2'){
  ok('Đổi cấp lưu theo máy: S.level = 2',S.level===2&&A.LEVEL===2);
  ok('UNITS chỉ có bài HSK 2',A.UNITS.length===H2.length&&A.UNITS.every(u=>u.L===2)&&A.FIRST===23);
  ok('Bài đang học là bài đầu HSK 2; bài HSK 1 đang học (5) được nhớ',S.unit===23&&+S.unitBy[1]===5,{unit:S.unit,unitBy:S.unitBy});
  ok('Lịch ôn và tiến độ HSK 1 còn nguyên',!!S.review['我']&&!!S.review['你']&&S.lesson[3]&&S.lesson[3].fin===1&&S.done['khoa-3']===1);
  ok('Nút chọn cấp: HSK 2 đang chọn',$('#lvsw [data-lv="2"]').classList.contains('on'));
  ok('Tra nghĩa khi chạm từ biết cả từ HSK 1 (không gồm từ cấp cao hơn)',A.KNOWN_WORDS.length===A.ALL_WORDS.filter(w=>(w.L||1)<=2).length&&A.KNOWN_WORDS.some(w=>W1.includes(w.h)));
  for(const r of ROUTES){const t=await page(r);ok(`HSK 2 · trang #${r} vẽ được`,!/^LỖI/.test(t)&&t.length>20,t.slice(0,160))}
  /* HSK 2 đã có Hội thoại, Đọc hiểu riêng (sau bước 1a HSK 2): trang phải là bản HSK 2, không báo "chỉ có nội dung HSK 1" */
  for(const r of ['hoithoai','dochieu']){const t=await page(r);ok(`HSK 2 · #${r} là nội dung HSK 2, không trộn HSK 1`,/HSK 2/.test(t)&&!/chỉ có nội dung HSK 1/.test(t),t.slice(0,120))}
  { const t=await page('thi'); ok('HSK 2 · #thi mở "Kiểm tra tổng hợp HSK 2" (bước 6), không có ô "Chỉ từ thi HSK 1"',/Kiểm tra tổng hợp HSK 2/.test(t)&&!$('#exthi'),t.slice(0,120)); }
  { const t=await page('hoc'); ok(`Học tự do: "Bài 1 / ${H2.length}", từ của bài HSK 2, nhãn "từ thi HSK 2"`,new RegExp(`Bài 1 / ${H2.length}`,"i").test(t)&&/từ thi HSK 2/.test(t)&&t.includes(H2[0].words[0].h),t.slice(0,200)); }
  const qn=A.srs.queue('all').items, nw=qn.filter(x=>x.kind==='new').map(x=>x.w.h);
  ok('Ôn tổng hợp ở HSK 2: từ mới chỉ lấy từ HSK 2',nw.length>0&&nw.every(h=>W2.includes(h)),nw);
  ok('Ôn tổng hợp ở HSK 2 không lấy từ HSK 1 đến hạn',!qn.some(x=>W1.includes(x.w.h)));
  const qe=A.srs.queue('every').items.map(x=>x.w.h);ok('"Cả HSK 1 + 2": có từ HSK 1 đến hạn (我, 你)',qe.includes('我')&&qe.includes('你'),qe.slice(0,8));
  { history.replaceState(null,'','#hoc');S.tab='flash';A.route();await W(150);ok('Flashcard ở HSK 2 có nút "Cả HSK 1 + 2"',!!$('[data-sc="every"]')); }
  A.srs.rate(W2[0],'good'); ok(`Chấm thẻ HSK 2 (${W2[0]}) ghi vào S.review như HSK 1`,S.review[W2[0]]&&S.review[W2[0]].state!=='new');
  if(A.mergeState){const m=A.mergeState({...JSON.parse(JSON.stringify(S))},{...JSON.parse(JSON.stringify(S)),level:1,unitBy:{2:24},unit:2});
   ok('Gộp đồng bộ: cấp và bài đang học là của máy này',m.level===2&&m.unit===23,{level:m.level,unit:m.unit});}
  out.push('      → về HSK 1, trang tải lại; chạy kiemTraCapDo("3")');
  const r=done(); setTimeout(()=>A.setLevel(1),50); return r;
 }
 if(part==='3'){
  const k=JSON.parse(localStorage.getItem(KEY)||'{}');
  ok('Về HSK 1: mở lại đúng bài 5',A.LEVEL===1&&S.unit===5,S.unit);
  ok('Nhớ bài HSK 2 đang học (23)',+S.unitBy[2]===23,S.unitBy);
  ok('Lịch ôn của cả hai cấp còn nguyên',(k.review||[]).every(h=>S.review[h])&&S.review[W2[0]]&&S.review[W2[0]].state!=='new');
  ok('Trang chủ HSK 1 vẫn đếm 22 bài',/\/22/.test((await page('home'))));
  localStorage.removeItem(KEY);
  return done();
 }
};})();
