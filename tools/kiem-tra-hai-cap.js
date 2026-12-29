/* Hồi quy hai cấp trên TRANG THẬT (bước 7 HSK 2): ở cấp đang mở, vẽ mọi trang và (ở HSK 2, HSK 3) mọi phần của từng bài,
   bấm vào từng bài luyện tập, ghi lỗi JS, trang trống và tràn ngang ở cỡ màn hình hiện tại.
   Chỉ chạy ở bản sao thử cổng 8769; muốn nhanh thì mở thêm tab http://localhost:8769 (dữ liệu học riêng) và chia khoảng bài cho hai tab (ghi tạm dữ liệu học của địa chỉ đó rồi trả lại như cũ). Chạy ở từng cỡ màn hình:
   await (await fetch('tools/kiem-tra-hai-cap.js',{cache:'reload'})).text().then(eval); await kiemTraHaiCap() */
(function(){if(!/^(127\.0\.0\.1|localhost):8769$/.test(location.host))throw new Error('Chỉ chạy ở bản sao thử 127.0.0.1:8769');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=App,S=A.S,out=[];let bad=0;
const ok=(n,c,x)=>{out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));if(!c)bad++};
const ROUTES=['home','bai','baihoc','hoc','nguphap','pinyin','gotu','viet','noi','shadow','quiz','chinhta','tukho','sodo','bothu','thi','hoithoai','dochieu','lichsu'];
/* lỗi JS trong lúc chạy một việc: lỗi đồng bộ, lỗi hẹn giờ và promise bị từ chối */
async function watch(f,ms=150){const errs=[];const h=e=>errs.push(e.message||String(e.reason||e)),hr=e=>errs.push('promise: '+((e.reason&&e.reason.message)||e.reason));
  window.addEventListener('error',h);window.addEventListener('unhandledrejection',hr);
  try{await f();await W(ms)}catch(e){errs.push(e.message)}finally{window.removeEventListener('error',h);window.removeEventListener('unhandledrejection',hr)}
  return errs}
const wide=()=>{const d=document.documentElement.scrollWidth-window.innerWidth;return d>1?d:0};
/* phần tử thật sự tràn ra ngoài khung (để chỉ chỗ khi có tràn ngang) */
const culprit=()=>{const vw=window.innerWidth;const el=$$('#root *').find(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>vw+1&&getComputedStyle(e).position!=='fixed'});return el?(el.tagName+'.'+[...el.classList].join('.')).slice(0,60):''};
const go=async r=>{history.replaceState(null,'','#'+r);A.route();await W(120)};
window.kiemTraHaiCap=async(tu=1,den=999)=>{ /* tu, den: chỉ kiểm tra các bài trong khoảng này (số bài hiển thị, vd 11, 20) */
 const s0=JSON.stringify(S), vw=window.innerWidth, lv=A.LEVEL, tag=`HSK ${lv} · ${vw}px`;
 const fails=[], over=[];
 try{
  for(const r of ROUTES){let txt='';const e=await watch(async()=>{await go(r);txt=$('#root').innerText||''});
    if(e.length||txt.length<40)fails.push(`#${r}: ${e[0]||'trang trống'}`);const o=wide();if(o)over.push(`#${r} (+${o}px ${culprit()})`)}
  ok(`${tag}: ${ROUTES.length} trang vẽ được, không lỗi JS`,!fails.length,fails);
  ok(`${tag}: ${ROUTES.length} trang không tràn ngang`,!over.length,over);
  if(lv>=2){
   const US=A.UNITS.slice(tu-1,den), F=[], O=[]; let nItems=0;
   /* mở được mọi phần: đánh dấu bỏ qua mọi phần bắt buộc (chỉ trong lúc kiểm tra) */
   S.skipSteps=Object.assign({},S.skipSteps,...US.flatMap(u=>['vocab','khoa','gram'].map(k=>({[`u${u.n}-${k}`]:1}))));
   for(const u of US){
    for(const k of ['vocab','khoa','gram','prac','end']){
     const e=await watch(async()=>{S.unit=u.n;S.prev=false;A.lesson.put(u.n,{st:k});await go('baihoc')});
     const t=$('#root').innerText||'';if(e.length||t.length<40)F.push(`bài ${u.n} ${k}: ${e[0]||'trống'}`);const o=wide();if(o)O.push(`bài ${u.n} ${k} (+${o}px ${culprit()})`)}
    /* từng bài luyện tập trong màn Luyện tập */
    S.unit=u.n;A.lesson.put(u.n,{st:'prac'});await go('baihoc');const n=$$('[data-g],[data-l],[data-s],[data-f]').length;if(n<8)F.push(`bài ${u.n} luyện tập #0: chỉ có ${n} mục`);
    for(let i=0;i<n;i++){
     const e=await watch(async()=>{S.unit=u.n;A.lesson.put(u.n,{st:'prac'});await go('baihoc');const b=$$('[data-g],[data-l],[data-s],[data-f]')[i];if(!b)throw new Error('mất nút');const lab=b.innerText.split('\n')[1]||b.dataset.g||b.dataset.l||b.dataset.s||'f';b.click();await W(200);
       if(($('#root').innerText||'').length<40)throw new Error(lab+': trống')},120);
     nItems++;if(e.length)F.push(`bài ${u.n} luyện tập #${i+1}: ${e[0]}`);const o=wide();if(o)O.push(`bài ${u.n} luyện tập #${i+1} (+${o}px ${culprit()})`)}
    A.cleanup&&A.cleanup();A.stopSpeak&&A.stopSpeak();
   }
   ok(`${tag}: ${US.length} bài × 5 phần (từ vựng, bài khóa, ngữ pháp, luyện tập, tổng kết) mở được, không lỗi JS`,!F.filter(x=>!/luyện tập #/.test(x)).length,F.filter(x=>!/luyện tập #/.test(x)).slice(0,5));
   ok(`${tag}: ${nItems} bài luyện tập trong ${US.length} bài (trò chơi, nghe, nói, kiểm tra cuối bài) mở được, không lỗi JS`,!F.filter(x=>/luyện tập #/.test(x)).length,F.filter(x=>/luyện tập #/.test(x)).slice(0,5));
   ok(`${tag}: các phần của bài HSK ${lv} không tràn ngang`,!O.length,O.slice(0,6));
  }
 }finally{A.cleanup&&A.cleanup();A.stopSpeak&&A.stopSpeak();const s=JSON.parse(s0);for(const k of Object.keys(S))delete S[k];Object.assign(S,s);A.save();await go('home')}
 ok(`${tag}: trả lại dữ liệu học như cũ`,JSON.stringify(S)===s0);
 return `${bad?bad+' LỖI':'OK '+out.length+' đều đạt'}\n`+out.join('\n');
};
})();
