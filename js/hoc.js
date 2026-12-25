/* ================= Học từ vựng theo bài: thẻ từ, flashcard, game, luyện nghe ================= */
(function(){
const A=window.App, {UNITS,ALLSENTS,S,save,$,$$,box,unit,esc,pyHTML,pyPlain,toneOf,retone,shuffle,sample,rand,distract,mastery,ICON,speak,pic}=A;
let root, HM;

A.register('hoc',r=>{root=r; outBack=null; build();});

function build(){
  root.innerHTML=`<div class="layout">
    <aside><h3 class="eyebrow">${UNITS.length} bài · ${A.levelName(A.LEVEL)}</h3><div class="llist" id="ulist"></div>
      <label class="prevt"><input type="checkbox" id="prev"> Ôn cả từ của các bài trước</label></aside>
    <section style="min-width:0"><div class="lhead" id="lhead"></div>
      <nav class="tabs" id="tabs">
        <button class="tab" data-tab="vocab">Từ vựng</button><button class="tab" data-tab="khoa">Bài khóa</button><button class="tab" data-tab="flash">Flashcard</button>
        <button class="tab" data-tab="game">Trò chơi</button><button class="tab" data-tab="listen">Luyện nghe</button>
        <button class="tab" data-tab="gram" id="tgram">Ngữ pháp</button>
      </nav><div id="hmain"></div></section></div>`;
  HM=$('#hmain'); A.setMain(HM);
  $('#ulist').onclick=e=>{const b=e.target.closest('.li');if(!b)return;S.unit=+b.dataset.u;save();A.cleanup();renderUnits();renderTab();b.scrollIntoView({block:'nearest',inline:'nearest'})};
  $('#prev').onchange=e=>{S.prev=e.target.checked;save();renderTab()};
  $('#tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;S.tab=b.dataset.tab;save();A.cleanup();if('speechSynthesis' in window)speechSynthesis.cancel();renderTab()};
  renderUnits(); renderTab();
  const on=$('#ulist .li.on'); if(on)on.scrollIntoView({block:'nearest',inline:'nearest'});
}
function renderUnits(){
  $('#ulist').innerHTML=UNITS.map(u=>`<button class="li ${u.n===S.unit?'on':''}" data-u="${u.n}">
    <span class="n">${String(u.k).padStart(2,'0')}</span><span class="t">${esc(u.t)}</span>
    <span class="v">${u.words.length} từ<span class="mini"><i style="width:${mastery(u)}%"></i></span></span></button>`).join('');
  const u=unit(), pct=mastery(u), cap=A.unitCap(u);
  $('#lhead').innerHTML=`<div><div class="lnum">Bài ${u.k} / ${UNITS.length}</div><h1><span class="hz">${u.hz}</span>${esc(u.t)}</h1></div>
    <div class="meta">${u.words.length} từ (<span title="Thuộc ${A.soTuThi} từ ${A.thiName} của đề cương thi HSK 2025">${cap.thi} từ thi ${A.thiName}</span>${cap.boTro?` · <span title="Không có mục từ riêng trong đề cương thi, không tính vào ${A.soTuThi} từ thi">${cap.boTro} bổ trợ</span>`:''} · ${cap.moRong} mở rộng) · ${u.sents.length} câu mẫu · mức nhớ ${pct}%</div><div class="pbar"><i style="width:${pct}%"></i></div>`;
  $('#prev').checked=S.prev; $('#prev').disabled=S.unit===A.FIRST;
  A.renderStats();
}
const unitGram=()=>A.gram?A.gram.forUnit(S.unit):[];
function renderTab(){
  A.setMain(HM);
  /* bài không có điểm ngữ pháp thì ẩn tab Ngữ pháp */
  const hasG=unitGram().length>0; $('#tgram').hidden=!hasG;
  if(S.tab==='gram'&&!hasG)S.tab='vocab';
  $$('.tab',root).forEach(t=>t.classList.toggle('on',t.dataset.tab===S.tab));
  ({vocab:renderVocab,flash:startFlash,game:renderGames,listen:renderListen,gram:renderGram,khoa:renderKhoa}[S.tab]||renderVocab)();
}

/* cấp mới (HSK 4) có thẻ trước, bài khóa soạn sau: báo rõ thay vì để trang hỏng */
const renderKhoa=()=>{
  if(A.khoa.has(S.unit))return A.khoa.render(HM,S.unit);
  A.cleanup(); HM.innerHTML=`<div class="sec"><h3>Bài khóa đang được biên soạn</h3><p class="meta">Bài ${A.bn(S.unit)} chưa có bài khóa. Trong lúc chờ, bạn học từ mới, flashcard và luyện nghe của bài này.</p>
    <div class="row l"><button class="btn primary" id="kvoc">Về tab Từ vựng</button></div></div>`;
  $('#kvoc').onclick=()=>{S.tab='vocab';save();renderTab()};
};

/* ---------- ngữ pháp của bài (điểm ngữ pháp được gán tự động trong js/grammar.js) ---------- */
function renderGram(){
  A.cleanup();
  const list=unitGram(), u=unit(), qs=list.flatMap(x=>x.g.q.map(q=>({g:x.g,q}))), done=(S.done||{})[`gram-${u.n}`]>0;
  HM.innerHTML=`<p class="lead" style="margin-top:4px">Các điểm ngữ pháp xuất hiện lần đầu trong bài ${A.bn(u.n)}: mọi từ trong công thức và ví dụ đều đã có ở bài này hoặc các bài trước.</p>
    <div class="gpoints">${list.map(x=>A.gram.card(x)).join('')}</div>
    <div class="sec"><h3>Bài tập ngữ pháp bài ${A.bn(u.n)}</h3><p class="meta">${qs.length} câu chọn từ điền vào chỗ trống.${done?' Bạn đã làm bài tập này.':''}</p>
    <div class="row l"><button class="btn primary" id="gstart">${done?'Làm lại bài tập':'Làm bài tập'}</button><a class="btn" href="#nguphap">Xem toàn bộ ngữ pháp</a></div></div>`;
  $$('[data-h]',HM).forEach(b=>b.onclick=()=>speak(b.dataset.h,false,b));
  $('#gstart').onclick=gramQuiz;
}
function gramQuiz(){
  const list=unitGram(), items=shuffle(list.flatMap(x=>x.g.q.map(q=>({g:x.g,q}))));
  A.runMC({key:'gram',title:`Ngữ pháp bài ${A.bn(S.unit)}`,rounds:A.gram.rounds(items),replay:gramQuiz,back:renderGram,backLabel:'Về tab Ngữ pháp'});
}
const toTab=t=>()=>{S.tab=t;save();A.cleanup();if('speechSynthesis' in window)speechSynthesis.cancel();renderTab()};

/* ---------- thẻ từ ---------- */
function renderVocab(){
  const u=unit();
  HM.innerHTML=`<div class="legend"><span>Màu thanh điệu:</span><b class="t1">ā thanh 1</b><b class="t2">á thanh 2</b><b class="t3">ǎ thanh 3</b><b class="t4">à thanh 4</b><b class="t0">a thanh nhẹ</b><span>· Chạm vào thẻ để nghe</span></div>
  <div class="wgrid">${u.words.map((w,i)=>`<button class="wcard" data-i="${i}">${pic(w.h,40)}<span class="hz">${w.h}</span>${pyHTML(w.p)}<span class="mn">${esc(w.m)}</span>${A.capTag(w)}
    <span class="dots" title="Mức ghi nhớ">${[1,2,3,4].map(k=>`<i class="${box(w)>=k?'f':''}"></i>`).join('')}</span></button>`).join('')}</div>
  <div class="sec"><h3>Câu mẫu</h3><div class="slist">${u.sents.map((s,i)=>`<div class="srow"><button class="say" data-s="${i}" aria-label="Nghe câu">${ICON.spk}</button>
    <span class="hz">${A.tap(s.raw)}</span><span class="sp">${esc(s.p)}</span><span class="sm">${esc(s.m)}</span></div>`).join('')}</div>
    ${unitGram().length?`<p class="glink">Ngữ pháp trong bài này: ${unitGram().map(x=>`<button class="linkbtn" data-gt="1">${esc(x.g.t)}</button>`).join(', ')}</p>`:''}</div>
  <div class="row" style="margin-top:24px"><button class="btn primary" id="gof">Học bằng flashcard</button><button class="btn" id="gok">Đọc bài khóa</button><button class="btn" id="gog">Chơi game ôn từ</button><a class="btn" href="#viet">Luyện viết bài này</a></div>`;
  $$('.wcard',HM).forEach(b=>b.onclick=()=>speak(u.words[b.dataset.i].h));
  $$('[data-s]',HM).forEach(b=>b.onclick=()=>speak(u.sents[b.dataset.s].h,false,b));
  $('#gof').onclick=toTab('flash'); $('#gok').onclick=toTab('khoa'); $('#gog').onclick=toTab('game');
  $$('[data-gt]',HM).forEach(b=>b.onclick=toTab('gram'));
}

/* ---------- flashcard: ôn tập cách quãng (SRS, xem js/srs.js) ---------- */
const RLABEL={again:['Quên','Again'],hard:['Khó','Hard'],good:['Tốt','Good'],easy:['Rất dễ','Easy']};
function exampleFor(w){
  const inUnit=A.uOf(w.U)?A.uOf(w.U).sents:[];
  /* ưu tiên câu có đúng từ này; chữ đơn chỉ nằm trong từ ghép (们, 爸, 前…) thì lấy câu có từ ghép đó */
  const hit=s=>s.tokens.includes(w.h), part=s=>[...w.h].length===1&&s.tokens.some(t=>t.includes(w.h));
  return inUnit.find(hit)||A.KNOWN_SENTS.find(hit)||inUnit.find(part)||A.KNOWN_SENTS.find(part)||null;
}
function flashHead(scope){
  const R=A.srs, c=R.counts(A.thiFilter(scope==='every'?A.ALL_WORDS:scope==='all'?A.ALLWORDS:scope==='weak'?R.weakWords():A.unitWords()));
  return `<div class="frow">
      <div class="seg" id="fscope"><button data-sc="unit" class="${scope==='unit'?'on':''}">${S.prev&&S.unit>A.FIRST?`Bài 1–${A.bn(S.unit)}`:`Bài ${A.bn(S.unit)}`}</button><button data-sc="all" class="${scope==='all'?'on':''}">Ôn tổng hợp</button>${A.hasLevel(2)?`<button data-sc="every" class="${scope==='every'?'on':''}">${A.hasLevel(3)?'Cả HSK 1–'+A.LEVELS.filter(x=>A.hasLevel(x.L)).length:'Cả HSK 1 + 2'}</button>`:''}${R.weakWords().length?`<button data-sc="weak" class="${scope==='weak'?'on':''}">Từ hay quên</button>`:''}</div>
      <label class="thitoggle" title="Chỉ hiện thẻ thuộc ${A.soTuThi} từ ${A.thiName} của đề cương thi HSK 2025. Lựa chọn lưu trên máy này."><input type="checkbox" id="fthi" ${A.thiOnly()?'checked':''}> Chỉ từ thi ${A.thiName}</label>
      <label class="fnew">Từ mới/ngày <input type="number" id="fnpd" min="0" max="50" step="1" value="${R.newPerDay()}" inputmode="numeric"></label></div>
    <div class="srsbar" aria-label="Tình trạng ghi nhớ">
      <span class="sb-over" title="Quá hạn ôn"><b>${c.overdue}</b> quá hạn</span>
      <span class="sb-due" title="Đến hạn ôn hôm nay"><b>${c.due+c['learning-due']}</b> đến hạn</span>
      <span class="sb-learn" title="Đang học, chưa đến hạn"><b>${c.learning}</b> đang học</span>
      <span class="sb-new" title="Chưa học"><b>${c.new}</b> mới</span>
      <span class="sb-mast" title="Khoảng ôn từ 21 ngày"><b>${c.mastered}</b> nhớ dài hạn</span>
    </div>`;
}
function bindFlashHead(){
  $$('#fscope button').forEach(b=>b.onclick=()=>{S.fscope=b.dataset.sc;save();startFlash()});
  const ft=$('#fthi'); if(ft)ft.onchange=()=>{A.setThiOnly(ft.checked);startFlash()};
  const n=$('#fnpd'); if(n)n.onchange=()=>{S.srsCfg=Object.assign({},S.srsCfg,{newPerDay:Math.max(0,Math.min(50,Math.round(+n.value||0)))});save();startFlash()};
}
function startFlash(extraNew){
  A.cleanup();
  const R=A.srs, scope=['all','weak'].includes(S.fscope)||(S.fscope==='every'&&A.hasLevel(2))?S.fscope:'unit';
  const Q=R.queue(scope,{extraNew:extraNew||0});
  if(!Q.items.length)return flashEmpty(scope,Q);
  const q=Q.items.map(x=>({w:x.w,kind:x.kind,again:0}));
  const total=q.length, tally={again:0,hard:0,good:0,easy:0}; let done=0, flipped=false, busy=false;
  function face(){
    if(!q.length)return finish();
    const it=q[0], w=it.w; flipped=false; busy=false;
    const hv=S.fmode!=='vh', imgF=S.imgFront!==false;
    const st=R.status(w.h), od=st==='overdue'?R.overdueDays(w.h):0;
    const tag=`${R.STATUS_TEXT[st]||'Từ mới'}${od>0?` ${od} ngày`:''} · ${A.bTag(w.U)}`;
    const front=(imgF?pic(w.h,76):'')+(hv?`<div class="big">${w.h}</div>`:`<div class="vbig">${esc(w.m)}</div>`);
    const ex=exampleFor(w);
    const back=`${pic(w.h,56)}<div class="big" style="font-size:56px">${w.h}</div>${pyHTML(w.p)}<div class="vbig" style="font-size:20px;font-weight:500">${esc(w.m)}</div><div class="fcap">${A.capTag(w)}</div>
      ${ex?`<div class="fex"><button class="say sm" id="fexsay" aria-label="Nghe câu ví dụ">${ICON.spk}</button><div><span class="hz">${A.tap(ex.raw)}</span><span class="sp">${esc(ex.p)}</span><span class="sm">${esc(ex.m)}</span></div></div>`:''}`;
    const pv=R.preview(w.h);
    HM.innerHTML=`<div class="flash">
      ${flashHead(scope)}
      <div class="frow"><div class="seg"><button data-fm="hv" class="${hv?'on':''}">Hán → Việt</button><button data-fm="vh" class="${hv?'':'on'}">Việt → Hán</button></div>
        <label class="imgtoggle"><input type="checkbox" id="fimg" ${imgF?'checked':''}> Hình ở mặt trước</label>
        <span class="fprog">Xong ${done}/${total} · còn ${q.length}</span></div>
      <div class="fcard" id="fcard"><div class="fin">
        <div class="face front"><span class="boxtag st-${st}">${esc(tag)}</span><button class="say" id="fsay" aria-label="Nghe">${ICON.spk}</button>${front}<span class="hint">Nhớ lại nghĩa và cách đọc, rồi chạm hoặc nhấn Space để lật</span></div>
        <div class="face back"><span class="boxtag st-${st}">${esc(tag)}</span><button class="say" id="fsay2" aria-label="Nghe">${ICON.spk}</button>${back}</div>
      </div></div>
      <div class="factions" id="fact"><button class="btn primary flipbtn wide" id="fflip">Lật thẻ <kbd>Space</kbd></button></div>
      <div class="rategrid" id="frate" hidden>
        ${R.RATINGS.map((r,k)=>`<button class="rbtn r-${r}" data-r="${r}" type="button"><b>${RLABEL[r][0]}</b><small>${RLABEL[r][1]} · ${pv[r]}</small><kbd>${k+1}</kbd></button>`).join('')}
      </div>
      <p class="meta fhelp">Chỉ khi bạn tự đánh giá sau khi lật thẻ, lịch ôn mới thay đổi. <b>Quên</b>: ôn lại sau ít phút · <b>Khó</b>: nhớ nhưng phải cố · <b>Tốt</b>: nhớ được · <b>Rất dễ</b>: nhớ ngay.</p>
      <div class="flashx" id="flashx" hidden></div>
    </div>`;
    bindFlashHead();
    const card=$('#fcard');
    /* điện thoại: cuộn để thẻ nằm trên hàng nút đánh giá ghim ở cuối màn hình (chạy sau khi trang cuộn về đầu).
       QA 09/12/2026 (M-1): tính cả thanh đầu trang dính (trước đây che 93 px của thẻ ở 375 × 667) và cả điện thoại xoay ngang (màn thấp ≤ 480 px) */
    const keep=()=>A.addTimer(setTimeout(()=>{if((window.innerWidth>600&&window.innerHeight>480)||!card.isConnected)return;const tb=document.querySelector('.top'),pin=tb&&/sticky|fixed/.test(getComputedStyle(tb).position)?Math.max(0,tb.getBoundingClientRect().bottom):0,top=pin+8;const r=card.getBoundingClientRect();if(r.top<top||r.bottom>window.innerHeight-170)window.scrollBy({top:r.top-top,behavior:'auto'})},60));
    const flip=()=>{if(flipped)return;flipped=true;card.classList.add('flip');$('#fact').hidden=true;$('#frate').hidden=false;const fx=$('#flashx');fx.innerHTML=A.explain.more(w,ex);fx.hidden=false;speak(w.h);keep()};
    card.onclick=e=>{if(e.target.closest('.say'))return; if(!flipped)flip(); else card.classList.toggle('flip')};
    $('#fsay').onclick=$('#fsay2').onclick=e=>{e.stopPropagation();speak(w.h)};
    const exs=$('#fexsay'); if(exs)exs.onclick=e=>{e.stopPropagation();speak(ex.h,false,exs)};
    $('#fflip').onclick=flip;
    $$('#frate .rbtn').forEach(b=>b.onclick=()=>rate(b.dataset.r));
    $$('[data-fm]',HM).forEach(b=>b.onclick=()=>{S.fmode=b.dataset.fm;save();face()});
    $('#fimg').onchange=e=>{S.imgFront=e.target.checked;save();face()};
    A.setKey(e=>{
      if(e.code==='Space'){e.preventDefault();flip()}
      else if(flipped&&['1','2','3','4'].includes(e.key))rate(R.RATINGS[+e.key-1]);
    });
    keep();
    if(hv)speak(w.h);
  }
  function rate(r){
    if(!flipped||busy)return; busy=true;
    $$('#frate .rbtn').forEach(b=>b.disabled=true);
    const it=q.shift(); const c=R.rate(it.w.h,r);
    if(!c){busy=false;q.unshift(it);$$('#frate .rbtn').forEach(b=>b.disabled=false);return}
    tally[r]++;
    if(r==='again'&&it.again<2){it.again++;it.kind='learning-due';q.splice(Math.min(q.length,4),0,it)}else done++;
    renderUnits(); face();
  }
  function finish(){
    const rated=tally.again+tally.hard+tally.good+tally.easy, rem=tally.hard+tally.good+tally.easy;
    const tomorrow=R.upcoming(1);
    const extra=`<div class="rsum">${R.RATINGS.map(r=>`<span class="r-${r}"><b>${tally[r]}</b>${RLABEL[r][0]}</span>`).join('')}</div>
      <p class="meta">Đến hạn trong ngày mai: <b>${tomorrow}</b> từ. Từ mới còn được học hôm nay: <b>${R.newLeft()}</b>.</p>`;
    A.showResult({title:'Hoàn thành phiên ôn',score:null,correct:rem,total:rated,xp:done*2+5,replay:()=>startFlash(),back:toTab('vocab'),backLabel:'Xem lại từ vựng',extra});
  }
  face();
}
function flashEmpty(scope,Q){
  const R=A.srs, pool=A.thiFilter(scope==='every'?A.ALL_WORDS:scope==='all'?A.ALLWORDS:scope==='weak'?R.weakWords():A.unitWords()), c=R.counts(pool);
  const nextDue=Object.entries(S.review||{}).filter(([h,x])=>x.dueAt&&x.dueAt>Date.now()&&pool.some(w=>w.h===h)).map(([,x])=>x.dueAt).sort((a,b)=>a-b)[0];
  const remainingNew=c.new;
  HM.innerHTML=`<div class="flash">${flashHead(scope)}
    <div class="note fempty"><b>Hôm nay đã ôn xong phần này.</b>${A.thiOnly()?' <span class="meta">(Đang bật “Chỉ từ thi '+A.thiName+'”: chỉ tính thẻ thuộc đề cương thi.)</span>':''}<br>
      ${remainingNew?(R.newPerDay()?`Đã học đủ ${R.newPerDay()} từ mới hôm nay`:`Bạn đang đặt 0 từ mới mỗi ngày`)+` (còn ${remainingNew} từ mới trong phạm vi đang chọn).`:'Không còn từ mới trong phạm vi đang chọn.'}
      ${nextDue?` Lần ôn tiếp theo: <b>${new Date(nextDue).toLocaleString('vi-VN',{weekday:'long',hour:'2-digit',minute:'2-digit',day:'numeric',month:'numeric'})}</b>.`:''}</div>
    <div class="row">${remainingNew?`<button class="btn primary" id="fmore">Học thêm 5 từ mới</button>`:''}
      ${scope==='unit'?`<button class="btn" id="fall">Ôn tổng hợp các bài</button>`:''}
      <button class="btn" id="fgame">Chơi game ôn từ</button></div></div>`;
  bindFlashHead();
  const m=$('#fmore'); if(m)m.onclick=()=>startFlash((R.today().n+5)-R.newPerDay()>0?(R.today().n+5)-R.newPerDay():5);
  const al=$('#fall'); if(al)al.onclick=()=>{S.fscope='all';save();startFlash()};
  $('#fgame').onclick=toTab('game');
}

/* ---------- trò chơi ---------- */
const GAMES=[
  {k:'match',hz:'配对',name:'Ghép cặp',d:'Nối chữ Hán với nghĩa tiếng Việt. Càng nhanh, càng ít lần sai thì điểm càng cao.',run:gMatch},
  {k:'speed',hz:'抢答',name:'Thử thách tốc độ',d:'10 câu, mỗi câu 8 giây, 3 mạng. Trả lời đúng liên tiếp để nhân combo.',run:gSpeed},
  {k:'tone',hz:'声调',name:'Bắt thanh điệu',d:'Chọn cách viết pinyin đúng thanh điệu, luyện phân biệt mā má mǎ mà.',run:gTone},
];
function poolNote(){return `<p class="note">Từ dùng: <b>${S.prev&&S.unit>A.FIRST?`bài 1 đến bài ${A.bn(S.unit)}`:`bài ${A.bn(S.unit)}`}</b> (${A.unitWords().length} từ). Bật “Ôn cả từ của các bài trước” ở cột bên trái để trộn từ cũ. Muốn gõ chữ Hán và pinyin, thử <a href="#gotu">Gõ từ theo nghĩa</a>.</p>`}
function renderGames(){const ar=A.takeAutorun&&A.takeAutorun('game');if(ar){const g=GAMES.find(x=>x.k===ar);if(g)return g.run()}A.menu(HM,GAMES,poolNote())}
/* trò chơi và bài nghe dùng chung cho luồng học theo bài: chạy trong vùng el, thoát thì gọi back (js/lesson-practice.js) */
let outBack=null;
const backGames=()=>outBack?outBack():toTab('game')(), backListen=()=>outBack?outBack():toTab('listen')();
A.hocx={run(k,el,back){HM=el;outBack=back;A.setMain(el);({match:gMatch,speed:gSpeed,tone:gTone,lword:lWord,lsent:lSent,lorder:lOrder})[k]()}};

function gMatch(){
  A.cleanup();
  const words=A.sampleDistinct(A.unitWords(),6), slips=new Map();
  const tiles=shuffle(words.flatMap((w,i)=>[{id:i,kind:'h',text:w.h},{id:i,kind:'m',text:w.m}]));
  let sel=null,done=0,wrong=0; const t0=Date.now();
  HM.innerHTML=`<div class="play" style="max-width:720px">
    <div class="phead"><button class="back" id="pback">← Thoát</button><div class="ptitle">Ghép cặp</div><div class="pstats"><span>Thời gian <b id="mt">0</b>s</span><span>Sai <b id="mw">0</b></span><span>Còn <b id="ml">${words.length}</b> cặp</span></div></div>
    <p class="meta" id="mfb" aria-live="polite" style="min-height:22px;margin:0"></p><div class="mgrid">${tiles.map((t,k)=>`<button class="tile ${t.kind}" data-k="${k}">${t.kind==='m'?pic(words[t.id].h,28)+'<span>'+esc(t.text)+'</span>':esc(t.text)}</button>`).join('')}</div></div>`;
  $('#pback').onclick=backGames;
  A.addTimer(setInterval(()=>{const el=$('#mt');if(el)el.textContent=Math.floor((Date.now()-t0)/1000)},250));
  $$('.tile',HM).forEach(b=>b.onclick=()=>{
    const t=tiles[b.dataset.k];
    if(sel===b){b.classList.remove('sel');sel=null;return}
    if(t.kind==='h')speak(t.text);
    if(!sel){sel=b;b.classList.add('sel');return}
    const s=tiles[sel.dataset.k];
    if(s.kind!==t.kind&&s.id===t.id){
      [sel,b].forEach(x=>{x.classList.remove('sel');x.classList.add('done')}); $('#mfb').innerHTML=`<span class="hz">${words[t.id].h}</span> ${esc(pyPlain(words[t.id].p))} · ${esc(words[t.id].m)}`;
      speak(words[t.id].h); sel=null; done++; $('#ml').textContent=words.length-done;
      if(done===words.length){const secs=Math.round((Date.now()-t0)/1000);
        A.addTimer(setTimeout(()=>A.showResult({title:'Ghép cặp',score:Math.max(20,120-secs*2-wrong*6),correct:words.length,total:words.length+wrong,
          xp:15+Math.max(0,10-wrong*2),replay:gMatch,back:backGames,backLabel:'Chọn trò khác',bestKey:'match-'+S.unit,extra:slips.size?`<div class="xslips"><b>Những từ bạn ghép nhầm</b>${[...slips.values()].slice(0,6).map(w=>A.explain.word(w,{ok:true})).join('')}</div>`:''}),450))}
    }else if(s.kind===t.kind){sel.classList.remove('sel');sel=b;b.classList.add('sel')}
    else{wrong++;$('#mw').textContent=wrong;const a=sel;const hw=words[t.kind==='h'?t.id:s.id],mw=words[t.kind==='m'?t.id:s.id];slips.set(hw.h,hw);
      $('#mfb').innerHTML=`<b style="color:var(--cinnabar)">Chưa khớp.</b> <span class="hz">${hw.h}</span> ${esc(pyPlain(hw.p))} nghĩa là “${esc(hw.m)}”; “${esc(mw.m)}” là <span class="hz">${mw.h}</span> ${esc(pyPlain(mw.p))}.`;[a,b].forEach(x=>x.classList.add('bad','shake'));
      A.addTimer(setTimeout(()=>[a,b].forEach(x=>x.classList.remove('bad','shake','sel')),450));sel=null}
  });
}
function gSpeed(){
  const pool=A.unitWords();
  const rounds=sample(pool,Math.min(10,pool.length)).map((w,k)=>{
    const ds=distract(w,3,'m',pool), hv=k%2===0;
    const opts=shuffle([{w,ok:true},...ds.map(d=>({w:d,ok:false}))]);
    return {word:w,
      prompt:hv?`<div class="q">Nghĩa của từ này là gì?</div><div class="big">${w.h}</div>`:`<div class="q">Chữ Hán nào mang nghĩa</div><div class="vbig">${esc(w.m)}</div>`,
      options:opts.map(o=>({ok:o.ok,w:o.w,html:hv?esc(o.w.m):`<span class="hz">${o.w.h}</span>`})),
      reveal:`<span class="hz" style="font-weight:700">${w.h}</span> ${pyPlain(w.p)} · ${esc(w.m)}`, after:()=>speak(w.h)};
  });
  A.runMC({key:'speed',title:'Thử thách tốc độ',rounds,timed:8,lives:3,replay:gSpeed,back:backGames,backLabel:'Chọn trò khác'});
}
function toneOptions(w){
  const syl=w.p.split(' '), set=new Set([w.p]); let guard=0;
  while(set.size<4&&guard++<80){
    const s=[...syl], idx=s.map((x,j)=>toneOf(x)?j:-1).filter(j=>j>=0); if(!idx.length)break;
    const j=idx[rand(idx.length)], cur=toneOf(s[j]); let t; do{t=1+rand(4)}while(t===cur);
    s[j]=retone(s[j],t); set.add(s.join(' '));
  }
  return shuffle([...set].map((p,k)=>({p,ok:k===0})));
}
A.toneOptions=toneOptions;
function gTone(){
  const pool=A.unitWords().filter(w=>w.p.split(' ').some(toneOf)), rds={};
  const rounds=sample(pool,Math.min(8,pool.length)).map(w=>({word:w,
    prompt:`<div class="q">Pinyin đúng của</div><div class="big">${w.h}</div><div class="q">${esc(w.m)}</div>`,
    explain:(k,ok)=>A.explain.tone(w,k>=0&&rds[w.h]?rds[w.h][k].p:'',ok), options:(rds[w.h]=toneOptions(w).map(o=>({ok:o.ok,p:o.p,html:pyHTML(o.p)}))), reveal:`Nghe lại: <b>${pyPlain(w.p)}</b>`, after:()=>speak(w.h)}));
  A.runMC({key:'tone',title:'Bắt thanh điệu',rounds,replay:gTone,back:backGames,backLabel:'Chọn trò khác'});
}

/* ---------- luyện nghe ---------- */
const LISTEN=[
  {k:'lword',hz:'听字',name:'Nghe chọn chữ',d:'Nghe một từ rồi chọn chữ Hán đúng trong 4 đáp án.',run:lWord},
  {k:'lsent',hz:'听句',name:'Nghe hiểu câu',d:'Nghe câu tiếng Trung, chọn nghĩa tiếng Việt phù hợp.',run:lSent},
  {k:'lorder',hz:'排序',name:'Nghe và xếp câu',d:'Nghe câu rồi sắp xếp các từ theo đúng thứ tự.',run:lOrder},
];
function renderListen(){
  const ar=A.takeAutorun&&A.takeAutorun('listen');if(ar){const g=LISTEN.find(x=>x.k===ar);if(g)return g.run()}
  const rates=[[0.6,'Chậm'],[0.85,'Vừa'],[1,'Nhanh']];
  A.menu(HM,LISTEN,`${A.voicePicker()}<div class="ctrl"><span>Tốc độ đọc</span><div class="seg" id="rate">${rates.map(([v,l])=>`<button data-r="${v}" class="${S.rate===v?'on':''}">${l}</button>`).join('')}</div></div>`);
  A.bindPicker();
  $$('[data-r]',HM).forEach(b=>b.onclick=()=>{S.rate=+b.dataset.r;save();renderListen();speak('你好')});
}
function lWord(){
  const pool=A.unitWords();
  const rounds=sample(pool,Math.min(10,pool.length)).map(w=>{
    const ds=distract(w,3,'h',pool);
    return {word:w,prompt:`<div class="q">Nghe và chọn chữ đúng</div>${A.listenBtns()}`,
      options:shuffle([{w,ok:true},...ds.map(d=>({w:d,ok:false}))]).map(o=>({ok:o.ok,w:o.w,html:`<span class="hz">${o.w.h}</span>`})),
      onShow:()=>A.bindListen(w.h), reveal:`<span class="hz" style="font-weight:700">${w.h}</span> ${pyPlain(w.p)} · ${esc(w.m)}`};
  });
  A.runMC({key:'lword',title:'Nghe chọn chữ',rounds,replay:lWord,back:backListen});
}
function lSent(){
  const own=A.unitSents(), all=ALLSENTS;
  const base=[...shuffle([...unit().sents]),...shuffle(own.filter(s=>s.U!==S.unit))].slice(0,6);
  const rounds=base.map(s=>{
    const ds=shuffle(all.filter(x=>x.m!==s.m&&A.pyKey(x)!==A.pyKey(s))).slice(0,3);
    return {sent:s,prompt:`<div class="q">Câu bạn vừa nghe có nghĩa là gì?</div>${A.listenBtns()}`, cols:'one',
      options:shuffle([{s,ok:true},...ds.map(d=>({s:d,ok:false}))]).map(o=>({ok:o.ok,s:o.s,html:esc(o.s.m)})),
      onShow:()=>A.bindListen(s.h), reveal:`<span class="hz" style="font-weight:700">${s.h}</span> <span style="color:var(--muted)">${esc(s.p)}</span>`};
  });
  A.runMC({key:'lsent',title:'Nghe hiểu câu',rounds,replay:lSent,back:backListen});
}
/* các trật tự khác cũng đúng: đổi chỗ từ chỉ thời gian với chủ ngữ đứng đầu vế (我今天… / 今天我…), đổi hai bên của 和 */
const TIMEW=new Set('今天 明天 昨天 后天 前天 今年 明年 去年 早上 上午 中午 下午 晚上 现在 白天 星期天 星期日'.split(' ')), SUBJ=new Set('我 你 您 他 她 我们 你们 他们 她们 爸爸 妈妈 哥哥 姐姐 弟弟 妹妹 爷爷 奶奶 老师 孩子'.split(' '));
function orderAlts(s){
  const out=new Set(), T=s.tokens, starts=[0]; let n=0;
  (s.raw||'').trim().split(/\s+/).forEach(t=>{n++;if(/[，。？！]$/.test(t)&&n<T.length)starts.push(n)});
  const sw=(a,i,j)=>{const b=[...a];[b[i],b[j]]=[b[j],b[i]];return b};
  let vs=[T];
  starts.forEach(i=>{const a=T[i],b=T[i+1];if((TIMEW.has(a)&&SUBJ.has(b))||(SUBJ.has(a)&&TIMEW.has(b)))vs=vs.concat(vs.map(v=>sw(v,i,i+1)))});
  T.forEach((t,i)=>{if(t==='和'&&SUBJ.has(T[i-1])&&SUBJ.has(T[i+1]))vs=vs.concat(vs.map(v=>sw(v,i-1,i+1)))});
  vs.forEach(v=>out.add(v.join(' '))); return out;
}
A.orderAlts=orderAlts;
function orderGame(R,title,{back,replay,bestKey,listenMode=true,onFinish}){
  A.cleanup(); let i=0,correct=0,score=0; const M=A.main();
  function show(){
    A.cleanup(); const s=R[i]; let picked=[];
    let bank=shuffle(s.tokens.map((t,k)=>({t,k})));
    if(bank.length>1&&bank.every((b,k)=>b.k===k))bank.reverse();
    M.innerHTML=`<div class="play">
      <div class="phead"><button class="back" id="pback">← Thoát</button><div class="ptitle">${title}</div><div class="pstats"><span>Câu <b>${i+1}</b>/${R.length}</span><span>Điểm <b>${score}</b></span></div></div>
      <div class="prompt">${listenMode?`<div class="q">Nghe câu, rồi xếp các từ cho đúng thứ tự</div>${A.listenBtns()}`:`<div class="q">Xếp các từ thành câu có nghĩa</div><div class="vbig">${esc(s.m)}</div>`}</div>
      <div class="answer" id="ans"></div>
      <div class="bank" id="bank">${bank.map((b,j)=>`<button class="tok" data-j="${j}">${b.t}</button>`).join('')}</div>
      <div class="fb" id="fb"><div class="msg" style="color:var(--muted)">Chạm vào từ trong ô trên để bỏ ra.</div><button class="btn primary" id="check" disabled>Kiểm tra <kbd>↵</kbd></button></div></div>`;
    $('#pback').onclick=back; if(listenMode)A.bindListen(s.h);
    const ans=$('#ans'),chk=$('#check'); let checked=false;
    const draw=()=>{ans.innerHTML=picked.map((j,n)=>`<button class="tok" data-n="${n}">${bank[j].t}</button>`).join('');
      $$('#bank .tok',M).forEach(b=>b.classList.toggle('used',picked.includes(+b.dataset.j)));
      chk.disabled=picked.length!==bank.length;
      $$('.tok',ans).forEach(b=>b.onclick=()=>{if(checked)return;picked.splice(+b.dataset.n,1);draw()})};
    $$('#bank .tok',M).forEach(b=>b.onclick=()=>{if(checked||picked.includes(+b.dataset.j))return;picked.push(+b.dataset.j);draw()});
    const check=()=>{
      if(checked){i++; if(i>=R.length&&onFinish)return onFinish({correct,total:R.length}); if(i>=R.length)return A.showResult({title,score,correct,total:R.length,xp:score/4+3,replay,back,backLabel:'Chọn bài khác',bestKey}); return show()}
      if(picked.length!==bank.length)return;
      checked=true; const mine=picked.map(j=>bank[j].t), same=mine.join('')===s.tokens.join(''), alt=!same&&orderAlts(s).has(mine.join(' ')), ok=same||(alt&&!listenMode);
      if(A.track)try{A.track({key:'order'},{sent:s},-1,ok)}catch(e){}
      if(ok){correct++;score+=20}
      ans.classList.add(ok?'ok':'bad'); if(!ok)ans.classList.add('shake');
      $('#fb').innerHTML=`<div class="msg">${same?'<b class="ok">Chính xác!</b>':ok?'<b class="ok">Đúng.</b> Cách xếp này cũng đúng; câu mẫu của web:':alt?'<b class="bad">Chưa khớp câu vừa nghe.</b> Trật tự của bạn vẫn đúng ngữ pháp, nhưng câu nghe là câu dưới đây.':'<b class="bad">Chưa đúng.</b>'}</div>
        <button class="btn primary" id="check">${i===R.length-1?'Xem kết quả':'Tiếp tục'} <kbd>↵</kbd></button>${A.explain.order(s,mine,ok||alt)}`;
      $('#check').onclick=check; $('#check').focus({preventScroll:true}); speak(s.h);
    };
    chk.onclick=check; A.setKey(e=>{if(e.key==='Enter'&&!(e.target.closest&&e.target.closest('summary,button,[role=button]')))check()});
  }
  show();
}
A.orderGame=orderGame;
function lOrder(){
  const earlier=A.unitSents().filter(s=>s.U!==S.unit&&s.tokens.length>1);
  const R=[...shuffle(unit().sents.filter(s=>s.tokens.length>1)),...shuffle(earlier)].slice(0,5);
  orderGame(R,'Nghe và xếp câu',{back:backListen,replay:lOrder,bestKey:'lorder-'+S.unit});
}
})();
