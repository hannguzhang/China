/* Kiểm tra ba lỗi tiến độ (R-1, R-2, R-3, 23/12/2026) trên TRANG THẬT: mở web ở hai tab, chuỗi ngày, số từ mới.
   "Hai tab" là hai khung iframe cùng địa chỉ: mỗi khung có App, S và sự kiện storage riêng như hai tab thật.
   Chỉ chạy ở bản thử http://127.0.0.1:8769 (ghi dữ liệu học của địa chỉ đó rồi trả lại như cũ, trang tự tải lại khi xong):
     await (await fetch('tools/kiem-tra-nhieu-tab.js',{cache:'reload'})).text().then(eval); await kiemTraNhieuTab() */
(function(){if(location.host!=='127.0.0.1:8769')throw new Error('Chỉ chạy ở bản thử 127.0.0.1:8769');
const W=ms=>new Promise(r=>setTimeout(r,ms)), KEY=App.KEY, REP='hanngu30-thay-ban', out=[]; let bad=0;
const ok=(n,c,x)=>{out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));if(!c)bad++};
const disk=()=>JSON.parse(localStorage.getItem(KEY)||'{}');
const ngay=k=>{const d=new Date();d.setDate(d.getDate()-k);return App.dayStr(d)};
const ready=f=>new Promise((res,rej)=>{const t0=Date.now();(function thu(){const w=f.contentWindow;if(w&&w.App&&w.App.mergeState&&w.document.querySelector('#root')&&w.document.querySelector('#root').children.length&&!w.__cu)return res(w);if(Date.now()-t0>15000)return rej(new Error('khung không tải xong'));setTimeout(thu,60)})()});
const open=async h=>{const f=document.createElement('iframe');f.style.cssText='position:fixed;left:0;top:0;width:900px;height:600px;opacity:.01;pointer-events:none';f.src='index.html'+(h||'#home');document.body.appendChild(f);await ready(f);f.contentWindow.speechSynthesis.speak=()=>{};return f};
const seed=o=>localStorage.setItem(KEY,JSON.stringify(Object.assign({xp:100,streak:3,last:ngay(0),box:{},unit:1,best:{},exams:[],speak:{},wrote:{},name:'Thử',log:[],days:{},level:1,unitBy:{},schemaVersion:2,review:{},srsCfg:{newPerDay:10},pyMig:1},o||{})));
const master=()=>({state:'mastered',interval:30,ease:2.5,repetitions:5,lapses:0,lastReviewedAt:Date.now()-864e5,dueAt:Date.now()+20*864e5,lastRating:'good',totalReviews:6});
window.kiemTraNhieuTab=async()=>{
 const goc=localStorage.getItem(KEY), gocR=localStorage.getItem(REP), khung=[]; App.freeze();   // trang mẹ không ghi, không tải lại trong lúc kiểm tra
 const hai=async(o,h)=>{khung.splice(0).forEach(f=>f.remove());seed(o);const a=await open(h),b=await open(h);khung.push(a,b);await W(150);return [a.contentWindow,b.contentWindow,a,b]};
 try{
  /* --- R-1 hai tab --- */
  let [a,b,fa,fb]=await hai(); let ws=a.App.ALLWORDS.slice(100,105).map(w=>w.h);
  ws.forEach(h=>a.App.srs.rate(h,'good')); a.App.addXP(50,'Flashcard tab 1',''); await W(200);
  b.document.querySelector('[data-hu]').click(); await W(300); let d=disk();
  ok('R-1 Học 5 từ +50 XP ở tab 1, bấm một bài ở tab 2: không mất từ nào',ws.every(h=>d.review[h]),ws.filter(h=>!d.review[h]));
  ok('R-1 … XP và nhật ký còn đủ',d.xp===150&&d.log.length===1,[d.xp,d.log.length]);
  ok('R-1 Thanh trên của tab 2 tự cập nhật XP',b.document.querySelector('#sXp').textContent==='150');
  [a,b]=await hai(); for(const t of [a,b,a,b]){t.App.addXP(10,'Luân phiên','');await W(120)} d=disk();
  ok('R-1 Hai tab học luân phiên: XP cộng đủ (100 + 40)',d.xp===140&&d.log.length===4,[d.xp,d.log.length]);
  /* sự kiện storage chưa kịp tới (tab bị đóng băng): tab 2 ghi ngay sau tab 1 trong cùng một nhịp */
  [a,b]=await hai(); const x1=a.App.ALLWORDS[50].h, x2=a.App.ALLWORDS[51].h; a.App.srs.rate(x1,'good'); b.App.srs.rate(x2,'easy'); d=disk();
  ok('R-1 Tab 2 ghi khi chưa nhận được tin của tab 1: giữ cả hai từ',!!d.review[x1]&&!!d.review[x2]);
  /* tab 2 có thay đổi chưa lưu khi tin tới */
  [a,b]=await hai(); b.App.S.wrote['好']=1; a.App.srs.rate(x1,'good'); await W(200); b.App.save(); d=disk();
  ok('R-1 Tab 2 có thay đổi chưa lưu: giữ cả của mình lẫn của tab 1',d.wrote['好']===1&&!!d.review[x1]);
  /* xóa một mục ở tab 1 không bị tab 2 làm sống lại */
  [a,b]=await hai({skipSteps:{'py-ini':1}}); delete a.App.S.skipSteps['py-ini']; a.App.save(); await W(200); b.App.addXP(5,'x',''); d=disk();
  ok('R-1 Bỏ đánh dấu "bỏ qua" ở tab 1: tab 2 không ghi lại',!(d.skipSteps||{})['py-ini'],d.skipSteps);
  /* quay lại tab đang ở trang chủ: vẽ lại theo số liệu mới */
  [a,b]=await hai(); a.App.addXP(50,'x',''); await W(200); b.document.dispatchEvent(new b.Event('visibilitychange')); await W(150);
  ok('R-1 Quay lại tab 2 đang ở trang chủ: ô XP hiện số mới',/150 XP/.test(b.document.querySelector('.hkpis').innerText));
  /* cấp và bài đang mở là của riêng từng tab */
  [a,b]=await hai(); a.APP_NO_RELOAD=true; a.App.setLevel(3); await W(200);
  ok('R-1 Đổi cấp ở tab 1: tab 2 vẫn ở cấp và bài của mình',+b.App.S.level===1&&b.App.inLevel(b.App.S.unit),[b.App.S.level,b.App.S.unit]);
  /* không gọi qua gọi lại */
  [a,b]=await hai(); let n=0; const dem=e=>{if(e.key===KEY)n++}; window.addEventListener('storage',dem); a.App.addXP(10,'x',''); await W(1500); window.removeEventListener('storage',dem);
  ok('R-1 Một lần lưu chỉ gây một lần ghi, hai tab không gọi qua gọi lại',n===1,n);
  /* khôi phục từ file ở tab 1: tab 2 nhận bản mới, không gộp bản cũ vào */
  [a,b,fa,fb]=await hai({xp:999,review:{[x1]:master()}},'#lichsu'); b.__cu=1;
  const file=new a.File([JSON.stringify({app:'hanngu30',version:2,exportedAt:new Date().toISOString(),state:{...disk(),xp:7,review:{},log:[]}})],'x.json'), dt=new a.DataTransfer(); dt.items.add(file);
  const inp=a.document.querySelector('#rs'); inp.files=dt.files; a.__cu=1; inp.dispatchEvent(new a.Event('change')); await W(300); a.document.querySelector('#rsyes').click();
  a=await ready(fa); b=await ready(fb); b.App.addXP(1,'x',''); await W(100); d=disk();
  ok('Khôi phục từ file ở tab 1: tab 2 tải lại, dữ liệu cũ không quay lại',d.xp===8&&!d.review[x1],[d.xp,Object.keys(d.review)]);
  /* xóa tiến độ ở tab 1 */
  [a,b,fa,fb]=await hai({xp:999,review:{[x1]:master()}},'#lichsu'); a.__cu=b.__cu=1; a.document.querySelector('#wipe').click(); a.document.querySelector('#wipeyes').click();
  a=await ready(fa); b=await ready(fb); b.App.addXP(1,'x',''); await W(100); d=disk();
  ok('Xóa tiến độ ở tab 1: tab 2 không ghi lại dữ liệu cũ',d.xp===1&&!(d.review||{})[x1]&&!d.name,[d.xp,d.name]);

  /* --- R-2 chuỗi ngày --- */
  const chuoi=async(last,streak)=>{const [t]=await hai({streak,last});const o=[t.document.querySelector('#sStreak').textContent,t.document.querySelector('.hst1 .hst-v').innerText.replace(/\D/g,'')];t.location.hash='#lichsu';await W(250);o.push(t.document.querySelectorAll('.kpi b')[2].innerText.replace(/\D/g,''));return [o.join(),t]};
  let r=await chuoi(ngay(5),7); ok('R-2 Nghỉ 5 ngày: ba nơi đều hiện 0',r[0]==='0,0,0',r[0]);
  r[1].App.addXP(5,'x',''); ok('R-2 … học lại thì chuỗi bắt đầu từ 1',r[1].document.querySelector('#sStreak').textContent==='1');
  r=await chuoi(ngay(2),7); ok('R-2 Bỏ đúng một ngày (học lần cuối hôm kia): 0',r[0]==='0,0,0',r[0]);
  r=await chuoi(ngay(1),7); ok('R-2 Hôm qua có học, hôm nay chưa: vẫn giữ 7',r[0]==='7,7,7',r[0]);
  r[1].App.addXP(5,'x',''); ok('R-2 … học hôm nay thành 8',r[1].document.querySelector('#sStreak').textContent==='8');
  r=await chuoi('',0); ok('R-2 Người mới: 0',r[0]==='0,0,0',r[0]);

  /* --- R-3 số từ mới --- */
  const kpi=async t=>{t.location.hash='#home';await W(150);t.location.hash='#lichsu';await W(250);return [...t.document.querySelectorAll('.kpi span')].slice(0,2).map(e=>+(/(\d+) từ mới/.exec(e.innerText)||[])[1]).join()};
  [a]=await hai(); a.App.ALLWORDS.slice(0,3).forEach(w=>a.App.srs.rate(w.h,'good')); a.App.addXP(5,'x','');
  let k=await kpi(a); ok('R-3 Học 3 từ mới: hôm nay 3, tuần này 3',k==='3,3',k);
  a.App.srs.rate(a.App.ALLWORDS[0].h,'good'); k=await kpi(a); ok('R-3 Ôn lại từ đã học: không tính là từ mới',k==='3,3',k);
  const rv={}; App.ALL_WORDS.filter(w=>w.U<=2).slice(0,30).forEach(w=>rv[w.h]=master());
  [a,b,fa]=await hai({level:3,unit:33,review:rv}); a.App.addXP(5,'x',''); a.__cu=1; a.App.setLevel(1); a=await ready(fa); a.App.addXP(5,'x',''); k=await kpi(a);
  ok('R-3 Đổi từ HSK 3 về HSK 1, không học gì: 0 từ mới, không báo "thuộc thêm"',a.App.LEVEL===1&&k==='0,0'&&!/thuộc thêm/.test(a.App.helloBlock()),[a.App.LEVEL,k]);
  const den={...master(),state:'review',interval:10,dueAt:Date.now()-1000,lastReviewedAt:Date.now()-10*864e5};
  [a]=await hai({review:{[x1]:den}}); a.App.srs.rate(x1,'good'); a.App.addXP(5,'x',''); ok('R-3 Một từ lên mức nhớ dài hạn: báo "thuộc thêm 1 từ"',/thuộc thêm 1 từ/.test(a.App.helloBlock())&&(await kpi(a))==='0,0');
  /* bản ghi ngày kiểu cũ (k0, k) */
  [a]=await hai({days:{[ngay(0)]:{xp:20,min:5,k0:0,k:30}},srsDay:{d:ngay(0),n:4}}); k=await kpi(a); ok('R-3 Bản ghi hôm nay kiểu cũ: lấy theo bộ đếm từ mới (4), không lấy 30',k==='4,4',k);
  const M=a.App.mergeState, D=ngay(0), m=M({days:{[D]:{xp:1,min:0,nw:3,ms:1}}},{days:{[D]:{xp:2,min:0,k0:0,k:5}}}).days[D]; ok('R-3 Gộp với máy còn bản cũ: giữ số từ mới',m.nw===3&&m.ms===1&&m.xp===2,m);
 }catch(e){ok('Chạy hết các kiểm tra',false,e.message)}
 finally{khung.forEach(f=>f.remove()); goc===null?localStorage.removeItem(KEY):localStorage.setItem(KEY,goc); gocR===null?localStorage.removeItem(REP):localStorage.setItem(REP,gocR)}
 window.__nhieuTab=(bad?`${bad} LỖI / ${out.length}`:`OK ${out.length} đều đạt`)+'\n'+out.join('\n');
 return window.__nhieuTab};
})();
