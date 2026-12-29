/* ================= Đồng bộ tiến độ giữa các máy (Firebase: đăng nhập Google + Firestore) ================= */
(function(){
const A=window.App, {S,save,$,esc,toast,ago,KEY}=A;
const SY={mode:'off',user:null,status:'',last:0,err:''};
let dirty=0, ver=0, db=null, auth=null, pushT=null, applying=false, lastPull=0;

/* ---------- gộp tiến độ: không làm mất dữ liệu của máy nào ---------- */
const maxMap=(a,b)=>{const o={...(b||{})};for(const [k,v] of Object.entries(a||{}))o[k]=Math.max(+v||0,+o[k]||0);return o};
/* ---------- số phút học ----------
   days[ngày] = {xp, min, k0, k, b?, dv?}. min = b + tổng dv; dv[máy] = phút của từng máy, chỉ tăng; b = phút ghi trước khi có dv.
   min vẫn là tổng nên bản cũ và các trang khác đọc như trước; thiếu dv (dữ liệu cũ) thì coi cả min là b. Không cần chuyển đổi dữ liệu. */
const DEV=(()=>{const K='hanngu30-may';let d='';try{d=localStorage.getItem(K)||''}catch(e){} if(!/^[a-z0-9]{4,12}$/.test(d)){d=Math.random().toString(36).slice(2,10).padEnd(4,'0');try{localStorage.setItem(K,d)}catch(e){}}return d})();
const sum=o=>Object.values(o||{}).reduce((a,v)=>a+(+v||0),0);
function addMin(r,dev=DEV){
  const dv=r.dv&&typeof r.dv==='object'?{...r.dv}:{}; const b=Math.max(+r.b||0,(+r.min||0)-sum(dv));
  dv[dev]=(+dv[dev]||0)+1; r.b=b; r.dv=dv; r.min=b+sum(dv); return r;
}
function mergeMin(a,b){
  if(!a.dv&&!b.dv)return {min:Math.max(a.min||0,b.min||0)};
  const dv=maxMap(a.dv,b.dv), s=sum(dv);
  /* máy có dv: phần ngoài dv của chính nó là b; máy chưa có dv (bản cũ): tổng của nó đã gồm phút các máy từng gộp, nên so với tổng mới, không cộng thêm */
  const base=x=>x.dv?Math.max(+x.b||0,(+x.min||0)-sum(x.dv)):(+x.min||0)-s, B=Math.max(0,base(a),base(b));
  return {min:B+s,b:B,dv};
}
A.addMin=addMin;
/* SRS của một từ ở hai máy: lần đánh giá mới hơn thắng; lần "đưa vào hàng ôn" (flaggedAt) xảy ra sau lần đánh giá đó thì vẫn giữ */
function mergeCard(c,r){
  const ca=c.lastReviewedAt||0,ra=r.lastReviewedAt||0,cn=c.totalReviews||0,rn=r.totalReviews||0;
  const w=ca>ra||(ca===ra&&(cn>rn||(cn===rn&&(c.flagged||0)>=(r.flagged||0))))?c:r, o=w===c?r:c;
  if((o.flaggedAt||0)>(w.lastReviewedAt||0)&&(o.flaggedAt||0)>(w.flaggedAt||0)&&w.state!=='new')
    return {...w,dueAt:w.dueAt==null?o.flaggedAt:Math.min(w.dueAt,o.flaggedAt),flagged:Math.max(w.flagged||0,o.flagged||0),flaggedAt:o.flaggedAt};
  return w;
}
function mergeState(L,R){
  L=L||{}; R=R||{};
  const o={...R,...L};                                   // tùy chọn (giọng, tốc độ, bài đang học) theo máy hiện tại
  o.name=L.name||R.name||'';
  o.xp=Math.max(+L.xp||0,+R.xp||0);
  if((R.last||'')>(L.last||'')){o.last=R.last;o.streak=R.streak||0}
  else if((R.last||'')===(L.last||'')){o.last=L.last||'';o.streak=Math.max(+L.streak||0,+R.streak||0)}
  else {o.last=L.last||'';o.streak=+L.streak||0}
  o.box=maxMap(L.box,R.box); o.best=maxMap(L.best,R.best); o.speak=maxMap(L.speak,R.speak);
  o.wrote={...(R.wrote||{}),...(L.wrote||{})};
  /* lịch ôn SRS: mỗi từ giữ bản được đánh giá gần nhất (lastReviewedAt mới hơn) */
  if(L.review||R.review){
    const rv={...(R.review||{})};
    for(const [h,c] of Object.entries(L.review||{})){
      rv[h]=rv[h]?mergeCard(c,rv[h]):c;
    }
    o.review=rv;
    /* mức nhớ cũ (S.box) của từ đã được đánh giá SRS đi theo lịch ôn, không lấy mức cao nhất */
    if(A.srs)for(const [h,c] of Object.entries(rv))if((c.totalReviews||0)>0)o.box[h]=A.srs.boxFrom(c);
  }
  /* số liệu lộ trình và điểm yếu: bộ đếm lấy giá trị lớn nhất, đánh dấu thì hợp lại */
  if(L.done||R.done)o.done=maxMap(L.done,R.done);
  if(L.stats||R.stats)o.stats=maxMap(L.stats,R.stats);
  /* luồng học theo bài: vị trí và giai đoạn theo máy có thay đổi gần nhất; từ đã xem hợp lại;
     từ được đánh dấu ở cả hai máy thì theo lần đánh dấu mới hơn của chính từ đó (mt; chỉ một bên có mt thì bên đó mới hơn, cả hai đều là dữ liệu cũ thì lấy t của bài) */
  if(L.lesson||R.lesson){o.lesson={...(R.lesson||{})};for(const [n,x] of Object.entries(L.lesson||{})){const y=o.lesson[n];
    if(!y){o.lesson[n]=x;continue} const [a,b]=(x.t||0)>=(y.t||0)?[x,y]:[y,x], mark={...(b.mark||{})}, mt={...(b.mt||{})}, two=h=>(a.mt||{})[h]||(b.mt||{})[h], when=(z,h)=>(z.mt||{})[h]||(two(h)?0:z.t||0);
    for(const [h,k] of Object.entries(a.mark||{}))if(mark[h]==null||when(a,h)>=when(b,h)){mark[h]=k;if((a.mt||{})[h])mt[h]=a.mt[h];else delete mt[h]}
    o.lesson[n]={...b,...a,seen:{...(b.seen||{}),...(a.seen||{})},mark,mt,vdone:Math.max(a.vdone||0,b.vdone||0),fin:Math.max(a.fin||0,b.fin||0),gq:{...(b.gq||{}),...(a.gq||{})}}}}
  if(L.pyDone||R.pyDone)o.pyDone={...(R.pyDone||{}),...(L.pyDone||{})};
  if(L.skipSteps||R.skipSteps)o.skipSteps={...(R.skipSteps||{}),...(L.skipSteps||{})};
  o.track=L.track||R.track||'';
  o.schemaVersion=Math.max(+L.schemaVersion||1,+R.schemaVersion||1);
  if(L.srsDay||R.srsDay){const a=L.srsDay||{d:'',n:0},b=R.srsDay||{d:'',n:0};o.srsDay=a.d===b.d?{d:a.d,n:Math.max(a.n,b.n)}:(a.d>b.d?a:b)}
  if(L.sh||R.sh)o.sh={...(R.sh||{}),...(L.sh||{}),best:maxMap((L.sh||{}).best,(R.sh||{}).best)};
  /* luyện HSK 2 đến HSK 6 (js/luyen-hsk2.js; HSK 3 dùng khóa hk3, doc3, sd3, HSK 4 dùng hk4, doc4, sd4, HSK 5 dùng hk5, doc5, sd5, HSK 6 dùng hk6, doc6, sd6): tùy chọn theo máy hiện tại; câu shadowing đã luyện và từ đánh dấu hợp lại;
     lần học gần nhất lấy mốc mới hơn; bài đang học theo máy có lần học gần hơn của module đó */
  if(L.h2l||R.h2l){const a=L.h2l||{},b=R.h2l||{},ta=a.at||{},tb=b.at||{},sp={...(b.sp||{})},arr=x=>Array.isArray(x)?x:[];
    for(const [k,v] of Object.entries(a.sp||{})){const mine=arr(v);sp[k]=[...mine,...arr(sp[k]).filter(i=>!mine.includes(i))]}
    const h={...b,...a,at:maxMap(ta,tb),nw:{...(b.nw||{}),...(a.nw||{})},sp};
    for(const k of ['hk','doc','sd','hk3','doc3','sd3','hk4','doc4','sd4','hk5','doc5','sd5','hk6','doc6','sd6'])if((+tb[k]||0)>(+ta[k]||0)&&b[k])h[k]=b[k];
    o.h2l=h}
  /* Gõ từ theo nghĩa (js/gotu.js): chế độ theo máy hiện tại; mỗi từ giữ lần sai và lần đúng mới nhất của cả hai máy */
  if(L.gotu||R.gotu){const a=L.gotu||{},b=R.gotu||{},sai={},arr=x=>Array.isArray(x)?x:[0,0];
    for(const h of new Set([...Object.keys(a.sai||{}),...Object.keys(b.sai||{})])){const x=arr((a.sai||{})[h]),y=arr((b.sai||{})[h]);sai[h]=[Math.max(+x[0]||0,+y[0]||0),Math.max(+x[1]||0,+y[1]||0)]}
    o.gotu={...b,...a,sai}}
  const days={...(R.days||{})};
  for(const [d,v] of Object.entries(L.days||{})){
    const r=days[d]; days[d]=r?{xp:Math.max(v.xp||0,r.xp||0),...mergeMin(v,r),nw:Math.max(+v.nw||0,+r.nw||0),ms:Math.max(+v.ms||0,+r.ms||0),k0:Math.min(v.k0??Infinity,r.k0??Infinity),k:Math.max(v.k||0,r.k||0)}:{...v};
    if(!isFinite(days[d].k0))days[d].k0=days[d].k||0;
  }
  o.days=days;
  const seen=new Set(), log=[];
  for(const e of [...(R.log||[]),...(L.log||[])]){const k=e.t+'|'+e.a;if(!seen.has(k)){seen.add(k);log.push(e)}}
  o.log=log.sort((a,b)=>a.t-b.t).slice(-500);
  const se=new Set(), ex=[];
  for(const e of [...(R.exams||[]),...(L.exams||[])]){const k=[e.d,e.s,e.l,e.r].join('|');if(!se.has(k)){se.add(k);ex.push(e)}}
  o.exams=ex.slice(-30);
  delete o.oldName;
  return o;
}
A.mergeState=mergeState;

/* ---------- dạng nén để lưu lên mây ----------
   Firestore giới hạn mỗi tài liệu 1 MiB và 40.000 mục chỉ mục; mỗi trường con trong state tốn 2 mục, nên khoảng 1.400 từ đã ôn là hết.
   Vì vậy tiến độ được nén (LZW) thành một chuỗi ở trường z = "1:<số ký tự gốc>:<dữ liệu>", chỉ tính là một trường.
   Mỗi mã 18 bit = 3 ký tự; mã dưới 65536 là chính ký tự đó, từ 65536 là cụm đã gặp. */
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', MAXC=1<<18;
function pack(s){
  const D=new Map(), out=[], put=c=>out.push(B64[c>>12]+B64[c>>6&63]+B64[c&63]); let next=65536, w=-1;
  for(let i=0;i<s.length;i++){
    const c=s.charCodeAt(i); if(w<0){w=c;continue}
    const k=w*65536+c, x=D.get(k);
    if(x!==undefined)w=x; else{put(w); if(next<MAXC)D.set(k,next++); w=c}
  }
  if(w>=0)put(w);
  return '1:'+s.length+':'+out.join('');
}
function unpack(z){
  const h=/^(\d+):(\d+):/.exec(z||''); if(!h||h[1]!=='1')throw new Error('Tiến độ trên mây được lưu bằng bản web mới hơn. Hãy tải lại trang.');
  const bad=()=>new Error('Tiến độ trên mây đọc không được. Dữ liệu trên máy này vẫn còn nguyên.');
  const R=new Map(), D=[], out=[]; for(let i=0;i<64;i++)R.set(B64[i],i);
  let prev=null;
  for(let i=h[0].length;i<z.length;i+=3){
    const c=R.get(z[i])*4096+R.get(z[i+1])*64+R.get(z[i+2]); let e;
    if(c<65536)e=String.fromCharCode(c); else if(c-65536<D.length)e=D[c-65536]; else if(c-65536===D.length&&prev!==null)e=prev+prev[0]; else throw bad();
    if(prev!==null&&65536+D.length<MAXC)D.push(prev+e[0]);
    out.push(e); prev=e;
  }
  const s=out.join(''); if(s.length!==+h[2])throw bad();
  return s;
}
/* số trường (kể cả trường cha) trong state: ước tính mục chỉ mục = 2 lần số này */
const fields=o=>{let n=0;if(o&&typeof o==='object')for(const v of Object.values(o))n+=1+fields(v);return n};
const OLDMAX=15000;
/* z là bản chính. Khi còn nhỏ thì ghi kèm state dạng cũ để máy còn mở bản web cũ đọc được; bản cũ ghi đè cả tài liệu nên z và state không bao giờ lệch nhau.
   Đọc z không được thì báo lỗi, không coi là "mây trống", để không ghi đè dữ liệu của máy khác. */
function toCloud(m){const s=JSON.stringify(m), o={z:pack(s)}, p=JSON.parse(s);if(fields(p)<=OLDMAX&&s.length<300000)o.state=p;return o}
function fromCloud(snap){if(!snap.exists)return null;const d=snap.data();return d.z!=null?JSON.parse(unpack(d.z)):d.state||null}
A.syncPack=pack; A.syncUnpack=unpack;

/* ---------- Firebase ---------- */
function setStatus(st,err){SY.status=st;SY.err=err||'';renderSyncUI()}
function init(){
  const cfg=window.FIREBASE_CONFIG;
  if(!cfg||!window.firebase){SY.mode='off';renderSyncUI();return}
  try{
    firebase.initializeApp(cfg);
    auth=firebase.auth(); db=firebase.firestore();
    SY.mode='on';
    auth.onAuthStateChanged(u=>{SY.user=u;if(u){pull(true)}else{setStatus('')}renderSyncUI()});
    auth.getRedirectResult().catch(e=>setStatus('error',friendly(e)));
  }catch(e){SY.mode='off';SY.err=friendly(e);renderSyncUI()}
}
function friendly(e){
  const c=(e&&e.code)||'';
  if(c.includes('popup-blocked'))return 'Trình duyệt chặn cửa sổ đăng nhập. Hãy cho phép cửa sổ bật lên (pop-up) cho trang này rồi bấm lại.';
  if(c.includes('operation-not-supported'))return 'Trình duyệt này không mở được cửa sổ đăng nhập Google. Hãy mở web bằng Safari hoặc Chrome.';
  if(c.includes('unauthorized-domain'))return 'Tên miền web chưa được cho phép trong Firebase (Authentication → Settings → Authorized domains).';
  if(c.includes('popup-closed')||c.includes('cancelled-popup'))return 'Bạn đã đóng cửa sổ đăng nhập.';
  if(c.includes('network'))return 'Không có mạng, sẽ đồng bộ lại khi có mạng.';
  if(c.includes('permission-denied'))return 'Firestore từ chối truy cập. Kiểm tra lại quy tắc bảo mật (Rules).';
  return (e&&e.message)||'Có lỗi khi đồng bộ.';
}
async function signIn(){
  if(SY.mode!=='on')return;
  const p=new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({prompt:'select_account'});
  try{await auth.signInWithPopup(p)}
  catch(e){
    setStatus('error',friendly(e));
  }
}
async function signOut(){if(auth){await auth.signOut();toast('Đã đăng xuất. Tiến độ vẫn còn trên máy này.')}}
const docRef=()=>db.collection('users').doc(SY.user.uid);
/* đưa kết quả gộp vào S; gộp lại với S hiện tại vì người học có thể vừa học thêm trong lúc chờ mạng */
function apply(m){const f=mergeState(S,m);if(JSON.stringify(f)===JSON.stringify(S))return;applying=true;try{for(const k of Object.keys(S))delete S[k];Object.assign(S,f);save()}finally{applying=false}A.renderStats()}
async function pull(first){
  if(!SY.user||(A.isReplaced&&A.isReplaced()))return; lastPull=Date.now(); setStatus('syncing');
  try{
    const snap=await docRef().get();
    const remote=fromCloud(snap);
    const merged=remote?mergeState(S,remote):mergeState(S,{});
    if(!merged.name&&SY.user.displayName)merged.name=SY.user.displayName.split(' ').slice(-1)[0];
    const changed=JSON.stringify(merged)!==JSON.stringify(S);
    applying=true; for(const k of Object.keys(S))delete S[k]; Object.assign(S,merged); save(); applying=false;
    A.renderStats();
    await push(true);
    if(changed){const h=location.hash||'#home'; if(['#home','#lichsu','#bai',''].includes(h))A.route(); if(first&&remote)toast('Đã gộp tiến độ từ máy khác')}
  }catch(e){applying=false;setStatus('error',friendly(e))}
}
async function push(now){
  if(!SY.user||(A.isReplaced&&A.isReplaced()))return;                  // vừa khôi phục / xóa tiến độ: không gửi bản cũ lên lại
  clearTimeout(pushT);
  const run=async()=>{
    setStatus('syncing');
    try{
      /* đọc bản trên mây, gộp rồi mới ghi, trong một giao dịch: hai máy cùng mở không ghi đè nhau */
      let at=0; const ref=docRef(), merged=await db.runTransaction(async tx=>{
        const snap=await tx.get(ref), remote=fromCloud(snap), m=mergeState(S,remote||{}); at=ver;
        tx.set(ref,{...toCloud(m),updatedAt:firebase.firestore.FieldValue.serverTimestamp(),device:(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||''});
        return m});
      /* chỉ xóa cờ khi trong lúc chờ mạng không có thay đổi mới */
      if(at===ver)dirty=0; apply(merged); SY.last=Date.now(); setStatus('ok');
    }catch(e){dirty=1;setStatus('error',friendly(e))}
  };
  if(now)return run(); pushT=setTimeout(run,4000);
}
window.onAppSave=()=>{if(!applying&&SY.user)push(false)};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&SY.user&&Date.now()-lastPull>30000)pull(false)});
window.addEventListener('online',()=>{if(SY.user)pull(false)});
/* ẩn hoặc đóng trang khi còn thay đổi chờ gửi: gửi ngay */
const os=window.onAppSave; window.onAppSave=()=>{if(!applying){dirty=1;ver++}os()};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&SY.user&&dirty)push(true)});

/* ---------- giao diện ---------- */
const CLOUD='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.34 9.02 4 4 0 0 0 7 19z"/></svg>';
function chipText(){
  if(!SY.user)return `${CLOUD} Đồng bộ`;
  return `${CLOUD} ${SY.status==='syncing'?'Đang đồng bộ…':SY.status==='error'?'Lỗi đồng bộ':'Đã đồng bộ'}`;
}
function renderSyncUI(){
  let chip=$('#syncChip');
  if(SY.mode!=='on'){if(chip)chip.remove();}
  else{
    if(!chip){chip=document.createElement('button');chip.id='syncChip';chip.className='stat syncchip';chip.type='button';const s=$('.stats');if(s)s.prepend(chip);
      chip.onclick=()=>{if(!SY.user)signIn();else location.hash='lichsu'}}
    chip.innerHTML=chipText(); chip.classList.toggle('err',SY.status==='error'); chip.classList.toggle('on',!!SY.user&&SY.status!=='error');
    chip.title=SY.user?`Tài khoản ${SY.user.email||''}`:'Đăng nhập Google để đồng bộ giữa máy tính và điện thoại';
  }
  const p=$('#syncPanel'); if(p)p.innerHTML=panelInner();
  bindPanel();
}
function panelInner(){
  if(SY.mode!=='on') return `<p>Đồng bộ chưa được bật cho web này${SY.err?` (${esc(SY.err)})`:''}. Trong lúc chờ, bạn dùng file sao lưu bên dưới để chuyển tiến độ sang máy khác.</p>`;
  if(!SY.user) return `<p>Đăng nhập bằng tài khoản Google trên cả máy tính và điện thoại. Tiến độ sẽ tự gộp và cập nhật giữa các máy, không cần sao lưu thủ công.</p>
    <div class="row l"><button class="btn primary" id="syIn" type="button">${CLOUD} Đăng nhập Google để đồng bộ</button></div>${SY.err?`<p class="meta" style="color:var(--cinnabar)">${esc(SY.err)}</p>`:''}`;
  const st=SY.status==='syncing'?'Đang đồng bộ…':SY.status==='error'?`<span style="color:var(--cinnabar)">Lỗi: ${esc(SY.err)}</span>`:SY.last?`Đã đồng bộ ${ago(SY.last)}`:'Đã kết nối';
  return `<p>Đang đồng bộ với tài khoản <b>${esc(SY.user.email||SY.user.displayName||'')}</b>. ${st}.</p>
    <p class="meta">Mỗi khi bạn học xong một bài, tiến độ tự gửi lên sau vài giây. Mở web trên máy khác (đăng nhập cùng tài khoản) sẽ tự lấy về và gộp, giữ kết quả tốt nhất của mỗi từ.</p>
    <div class="row l"><button class="btn primary" id="syNow" type="button">Đồng bộ ngay</button><button class="btn" id="syOut" type="button">Đăng xuất</button></div>`;
}
function bindPanel(){
  const i=$('#syIn'); if(i)i.onclick=signIn;
  const n=$('#syNow'); if(n)n.onclick=()=>pull(false);
  const o=$('#syOut'); if(o)o.onclick=signOut;
}
A.syncPanel=()=>`<div class="gp" id="syncPanel">${panelInner()}</div>`;
A.bindSync=bindPanel;
A.SY=SY;
A.syncWipe=async()=>{if(SY.user){clearTimeout(pushT);await docRef().delete()}};

init();
/* sync.js tải sau (defer): nếu đang ở trang Lịch sử thì vẽ lại để hiện khung đồng bộ */
if((location.hash||'')==='#lichsu')A.route();
})();
