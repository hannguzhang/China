/* Kiểm tra HỒI QUY HSK 2 (bản HSK 2 của kiem-tra-hoi-quy.js, thêm ở bước 1a của HSK 3, 11/12/2026).
   Trang phải đang ở HSK 2 (bấm nút HSK 2 trước khi chạy). Bản chuẩn lưu ở khóa riêng 'hoiquy-chuan-hsk2'.
   Kiểm tra HỒI QUY trên TRANG THẬT: chụp chữ hiển thị của mọi trang và các số liệu tính từ dữ liệu,
   với cùng một bộ dữ liệu học giả và cùng chuỗi số ngẫu nhiên, rồi so với lần chụp chuẩn.
     await fetch('tools/kiem-tra-hoi-quy-hsk2.js').then(r=>r.text()).then(eval)
     await hoiQuy('luu')   // trước khi sửa code: lưu bản chuẩn vào localStorage của địa chỉ này
     await hoiQuy('so')    // sau khi sửa code: so với bản chuẩn, liệt kê trang khác nhau
   CHỈ chạy ở http://127.0.0.1:8768 vì test XÓA dữ liệu học của địa chỉ đang mở.
   Bản chuẩn phụ thuộc ngày (từ của hôm nay, "x ngày trước"), nên chụp chuẩn và so trong cùng một ngày. */
(function(){
if(location.host!=='127.0.0.1:8768')throw new Error('Chỉ chạy ở 127.0.0.1:8768, địa chỉ này có thể chứa dữ liệu học thật.');
const A=window.App, S=A.S, KEY='hoiquy-chuan-hsk2';
if(A.LEVEL!==2)throw new Error('Trang chưa ở HSK 2: bấm nút HSK 2 rồi chạy lại.');
const B=A.FIRST-1; /* HSK 2: bài 23–32 */
/* số ngẫu nhiên có hạt giống (mulberry32) để các trang xáo trộn giống nhau giữa hai lần chụp */
const seeded=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function state(){
  const U=A.UNITS, ws=[...U[0].words,...U[1].words].slice(0,40), review={};
  ws.forEach((w,i)=>{review[w.h]={state:i<8?'mastered':i<20?'review':i<30?'learning':'new',interval:i<8?30:i<20?5:0,ease:2.5,repetitions:i<30?2:0,lapses:i%7===0?1:0,
    lastReviewedAt:1700000000000+i*1000,dueAt:i%3===0?1000:4000000000000,lastRating:'good',totalReviews:i<30?3:0}});
  return {level:2,unitBy:{1:3},xp:345,streak:6,last:'2026-12-03',box:{},unit:B+3,prev:false,rate:.85,fmode:'hv',best:{'final-1':80,'match-1':9,'rain-2':120},exams:[{d:'2026-12-01',s:150,l:16,r:14}],
    speak:{[U[0].sents[0].h]:70},wrote:{},tab:'vocab',name:'Thử',log:[{t:1764000000000,a:'Học từ vựng',d:'Bài 1',x:5}],days:{'2026-12-01':{xp:40,min:20,k0:0,k:3}},
    done:{['khoa-'+(B+1)]:1,['gram-'+(B+1)]:1,['final-'+(B+1)]:1,['lword-'+(B+1)]:1,['khoa-'+(B+1)+'-0']:1},stats:{},review,schemaVersion:2,srsDay:{d:'2026-12-01',n:4},track:'pinyin',pyDone:{},skipSteps:{},
    lesson:{[B+1]:{vdone:1,fin:1,seen:Object.fromEntries(U[0].words.map(w=>[w.h,1])),mark:{},mt:{},t:1,st:'prac'},[B+2]:{vi:3,seen:{},mark:{},mt:{},t:2,st:'vocab'}}};
}
function put(st){A.cleanup();for(const k of Object.keys(S))delete S[k];Object.assign(S,JSON.parse(JSON.stringify(st)))}
const CASES=[];
const R=['home','bai','pinyin','hoc','nguphap','viet','noi','shadow','hoithoai','quiz','dochieu','chinhta','sodo','tukho','bothu','thi','lichsu'];
R.forEach(r=>CASES.push({id:r,r}));
[1,3,7,10].map(k=>B+k).forEach(n=>['vocab','flash','khoa','gram','game','listen'].forEach(t=>CASES.push({id:`hoc-${n}-${t}`,r:'hoc',set:{unit:n,tab:t}})));
[1,2,10].map(k=>B+k).forEach(n=>CASES.push({id:`bai-${n}`,r:'bai',set:{unit:n}}));
CASES.push({id:'hoc-prev',r:'hoc',set:{unit:B+5,prev:true,tab:'flash'}});
function grab(c){
  const base=state(); put(Object.assign(base,c.set||{}));
  const oR=Math.random; Math.random=seeded(12345);
  try{history.replaceState(null,'','#'+c.r);A.route();A.renderStats();
    const t=(document.querySelector('header')||{}).innerText+'\n'+document.querySelector('#root').innerText;
    return t.replace(/\d+ (phút|giờ) trước/g,'~ trước').replace(/HSK 3\n(HSK [4-9]\n)+Đồng bộ/,'HSK 3\nĐồng bộ') /* bỏ nút các cấp thêm sau: HSK 4, HSK 5 */}
  catch(e){return 'LỖI '+e.message}
  finally{Math.random=oR;A.cleanup()}
}
function facts(){
  put(state());
  const f={};
  f.units=A.UNITS.map(u=>[u.n,u.t,u.words.map(w=>w.h+'|'+w.p+'|'+w.m).join(','),u.sents.map(s=>s.h).join(',')].join('#'));
  f.gram=A.gram.list.map(x=>x.g.t+'@'+x.unit);
  f.khoa=Object.keys(window.KHOA).filter(k=>A.UNITS.some(u=>u.n===+k)).map(k=>k+':'+window.KHOA[k].texts.map(t=>t.id+'/'+t.qs.length).join(','));
  f.srs=JSON.stringify(A.srs.counts())+JSON.stringify(A.srs.queue('all').items.map(x=>x.w.h+':'+x.kind))+JSON.stringify(A.srs.queue('unit').items.map(x=>x.w.h));
  f.cur=A.CURRICULUM?JSON.stringify(A.CURRICULUM.stats()):'';
  f.wordInfo=A.ALLWORDS.slice(0,60).map(w=>JSON.stringify(A.wordInfo?A.wordInfo(w.h):'')).join('');
  f.ext=['公园','可以','便宜','大明','鱼'].map(h=>JSON.stringify(A.wordInfo?A.wordInfo(h):'')).join('');
  f.merge=A.mergeState?JSON.stringify(A.mergeState(state(),{xp:1,review:{'我':{state:'review',lastReviewedAt:9e12,totalReviews:9,interval:3,dueAt:1}},lesson:{1:{t:9,seen:{'你':1}}}})):'';
  return f;
}
window.hoiQuy=async mode=>{
  const backup=JSON.stringify(S), snap={pages:{},facts:facts()};
  for(const c of CASES)snap.pages[c.id]=grab(c);
  put(JSON.parse(backup)); history.replaceState(null,'','#home'); A.route();
  if(mode==='luu'){localStorage.setItem(KEY,JSON.stringify(snap));return `Đã lưu bản chuẩn: ${CASES.length} trang, ${Object.keys(snap.facts).length} nhóm số liệu.`}
  const old=JSON.parse(localStorage.getItem(KEY)||'null'); if(!old)return 'Chưa có bản chuẩn: chạy hoiQuy("luu") trước khi sửa code.';
  const out=[]; let bad=0;
  const cmp=(name,a,b)=>{const same=JSON.stringify(a)===JSON.stringify(b);if(!same){bad++;
    const x=String(Array.isArray(a)?a.join('\n'):a),y=String(Array.isArray(b)?b.join('\n'):b);let i=0;while(i<x.length&&x[i]===y[i])i++;
    out.push(`LỖI  ${name}: khác từ ký tự ${i}\n   chuẩn: ${JSON.stringify(x.slice(Math.max(0,i-40),i+80))}\n   nay  : ${JSON.stringify(y.slice(Math.max(0,i-40),i+80))}`)}else out.push('đạt  '+name)};
  for(const k of Object.keys(old.pages))cmp('trang '+k,old.pages[k],snap.pages[k]);
  for(const k of Object.keys(old.facts))cmp('số liệu '+k,old.facts[k],snap.facts[k]);
  const n=out.length;
  return (bad?out.filter(l=>l.startsWith('LỖI')).join('\n')+'\n':'')+(bad?`CÓ LỖI: ${bad}/${n} mục khác bản chuẩn.`:`OK: ${n} mục giống hệt bản chuẩn HSK 2.`);
};
})();
