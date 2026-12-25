/* ================= Học từng từ của bài (màn tập trung, mỗi lần một từ) =================
   Đánh dấu ánh xạ vào SRS (js/srs.js), không có cách tính mức nhớ riêng:
   - Đã nhớ, từ mới / đang học: rate 'hard' (hỏi lại ngày mai); ở chế độ Tự kiểm tra: 'good'. Từ đang ôn chưa đến hạn: giữ lịch. Đến hạn: như một lần ôn.
   - Cần ôn lại, từ mới: rate 'again'; từ đang ôn: flag (vào hàng ôn, không hạ mức nhớ).
   - Chỉ xem rồi sang từ khác: không đổi gì. */
(function(){
const A=window.App, {UNITS,ALLSENTS,S,save,$,$$,esc,pyHTML,pyPlain,ICON,speak}=A, L=A.lesson, R=()=>A.srs;
let fresh=0, asked=0;                                     // số từ mới xem trong phiên, để nhắc nghỉ
A.register('baihoc',root=>{
  A.setMain(root); const n=A.clampU(S.unit), v=A.lessonView; A.lessonView='';
  if(v==='sum')return summary(root,n);
  const st=L.guard(n,L.get(n).st); if(['khoa','gram','prac','end'].includes(st))return L.study[st](root,n);
  const l=L.get(n), ws=A.uOf(n).words; let i=Math.min(l.vi||0,ws.length-1);
  /* chưa từng mở luồng này nhưng đã học một phần bằng flashcard: bắt đầu từ từ mới đầu tiên */
  if(!(S.lesson||{})[n]||(!l.vi&&!Object.keys(l.seen).length)){const j=ws.findIndex(w=>R().status(w.h)==='new');if(j>0)i=j}
  /* thoát khi từ đang mở đã đánh dấu thì mở từ kế tiếp */
  if(!l.vdone&&l.mark[ws[i].h]&&i<ws.length-1)i++;
  play(root,n,ws,i,false);
});
function hush(){if('speechSynthesis' in window)speechSynthesis.cancel();if(A.stopSyllable)A.stopSyllable()}
function enter(){A.cleanup();hush();L.shell(true);A.onCleanup(()=>{A.tone.cancel();A.tone.freeUrls()})}

/* ---------- câu ví dụ: cùng bài, ngắn trước ---------- */
function examples(w){
  const hit=ALLSENTS.filter(s=>s.tokens.includes(w.h)), part=[...w.h].length===1&&!hit.length?ALLSENTS.filter(s=>s.tokens.some(t=>t.includes(w.h))):[];
  return [...hit,...part].sort((a,b)=>(a.U>w.U)-(b.U>w.U)||(a.tokens.length<2)-(b.tokens.length<2)||a.tokens.length-b.tokens.length||a.U-b.U).slice(0,4);
}
const hl=(s,h)=>s.raw.trim().split(/\s+/).map(t=>{const m=t.match(/^([^，。？！、：]*)(.*)$/);return (m[1]===h?`<mark>${esc(m[1])}</mark>`:[...h].length===1&&!s.tokens.includes(h)&&m[1].includes(h)?esc(m[1]).replace(h,`<mark>${h}</mark>`):A.tap(m[1]))+m[2]}).join('');
const exHTML=(s,h,i)=>`<div class="vex"><button class="say" data-ex="${i}" aria-label="Nghe câu ví dụ">${ICON.spk}</button><div><div class="hz">${hl(s,h)}</div><div class="vexp">${esc(s.p)}</div><div class="vexm ${S.lvTest?'lvhid':''}">${esc(s.m)}</div></div></div>`;
/* ---------- hình minh họa (js/data-hinh.js, img/tu/): chỉ tải hình của từ đang mở và từ kế tiếp ---------- */
/* Thứ tự: hình Gemini (WORD_IMG, img/tu/) → ảnh Openverse đã duyệt (WORD_IMG_V, img/vocab/) → hình biểu tượng của flashcard (Twemoji, js/data-emoji.js)
   → từ đánh dấu không cần ảnh (WORD_IMG_NONE, nghĩa là không cần ảnh tìm thêm) mà không có hình biểu tượng: không hiện gì → còn lại: khung chờ. */
const IMG=window.WORD_IMG||{}, IMGV=window.WORD_IMG_V||{}, NOIMG=new Set(window.WORD_IMG_NONE||[]);
const imgUrl=h=>IMG[h]?`img/tu/${[...h].map(c=>c.codePointAt(0).toString(16)).join('-')}.${IMG[h]}`:IMGV[h]||'';
const noImg='<div class="lvimg none" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 3-3 4 4"/></svg><span>Chưa có hình</span></div>';
const imgHTML=(w,test)=>imgUrl(w.h)?`<div class="lvimg ${IMG[w.h]?'':'v'} ${test?'lvhid':''}"><img src="${imgUrl(w.h)}" alt="${test?'':`Minh họa: ${esc(w.m)}`}" width="800" height="597" decoding="async" draggable="false"></div>`:(A.EMOJI[w.h]||[]).length?`<div class="lvimg e ${test?'lvhid':''}">${A.pic(w.h,160)}</div>`:NOIMG.has(w.h)?'':noImg;
/* ghi âm cả từ → ghi âm âm tiết (từ một âm) → giọng máy; không ghép từng âm vì sai biến điệu (js/pinyin-audio.js) */
function sayWord(w,b,slow){hush();return A.wordAudio.play(w.h,b,{slow})}
const srcText=w=>A.wordAudio.has(w.h)?'Ghi âm người thật':'speechSynthesis' in window?(A.TTS_CTX&&A.TTS_CTX[w.h]?`Giọng máy, đọc trong cụm ${A.TTS_CTX[w.h]} (chưa có ghi âm)`:'Giọng máy (chưa có ghi âm)'):'Máy này không có giọng đọc';
L.sayWord=sayWord; L.srcText=srcText;

/* từ đang ở hàng ôn chỉ vì người học tự đưa vào (lịch gốc chưa tới): bấm Đã nhớ ngay không được tính là một lần ôn đúng hạn */
const pulled=h=>{const c=R().card(h);return (c.state==='review'||c.state==='mastered')&&c.lastReviewedAt!=null&&!!c.flagged&&R().dueInDays(c.lastReviewedAt,c.interval)>Date.now()};
/* ---------- đưa từ vào ôn tập theo yêu cầu ----------
   mới → học lại (một lần 'again') · đang học: đã có hẹn trong vài phút, giữ nguyên · đã có lịch, chưa đến hạn → vào hàng ôn ngay (flag: không đổi khoảng ôn, độ dễ, số lần quên)
   · đã đến hạn: đang ở hàng ôn. Mỗi chữ chỉ có một mục trong S.review nên không có lịch trùng. */
function addReview(n,ws){
  const r={learn:0,learning:0,queued:0,due:0}, g=L.get(n), mk={...g.mark}, mt={...g.mt};
  ws.forEach(w=>{const st=R().status(w.h);
    if(st==='new'){if(!R().rate(w.h,'again'))return;r.learn++} else if(st==='learning')r.learning++; else if(R().isDue(st))r.due++; else if(R().flag(w.h))r.queued++;
    if(mk[w.h]!==2){mk[w.h]=2;mt[w.h]=Date.now()}});
  L.put(n,{mark:mk,mt}); save(); return r;
}
const addText=r=>[r.learn&&`${r.learn} từ mới vào học lại`,r.queued&&`${r.queued} từ vào hàng ôn`,r.due&&`${r.due} từ đã chờ ôn sẵn`,r.learning&&`${r.learning} từ đang học, giữ hẹn cũ`].filter(Boolean).join(', ');
L.addReview=addReview;
/* ---------- đánh dấu ---------- */
function mark(n,w,k,cb){
  const l=L.get(n); if(l.mark[w.h]===k)return cb(true);
  const st=R().status(w.h), due=R().isDue(st); let want='';
  if(k===1){if(st==='new'||st==='learning'||due&&!pulled(w.h))want=S.lvTest?'good':'hard'}
  else if(st==='new')want='again'; else if(st!=='learning'&&!due){R().flag(w.h);save()}
  const finish=()=>{const x=L.get(n);L.put(n,{mark:{...x.mark,[w.h]:k},mt:{...x.mt,[w.h]:Date.now()},seen:{...x.seen,[w.h]:1}});cb(true)};
  if(!want)return finish();
  if(R().rate(w.h,want))return finish();
  A.addTimer(setTimeout(()=>{if(R().rate(w.h,want))finish();else cb(false)},1300));   // srs chống bấm đúp trong 1,2 giây
}

L.mark=mark;
/* ---------- màn học ---------- */
/* deck: danh sách từ; sub=true khi luyện lại từ chưa nhớ (không đổi vị trí của bài) */
function play(root,n,deck,i,sub){
  const u=A.uOf(n);
  const leave=()=>{A.cleanup();hush();L.goto('#bai')};
  const see=w=>{const l=L.get(n);if(!l.seen[w.h]){fresh++;L.put(n,{seen:{...l.seen,[w.h]:1}})}};
  function show(dir){
    enter(); const w=deck[i], l=L.get(n), ex=examples(w), m=l.mark[w.h]||0, test=!!S.lvTest;
    if(!sub)L.put(n,{st:'vocab',vi:i});
    root.innerHTML=`<div class="lv ${dir||''}">
      <header class="lvtop"><button class="btn sm" id="lvx" type="button" aria-label="Thoát, lưu vị trí đang học">✕ Thoát</button>
        <div class="lvpg"><span>${sub?'Luyện lại':`Bài ${A.bn(n)}`} · Từ <b>${i+1}</b>/${deck.length}</span><div class="lvbar" role="progressbar" aria-valuenow="${i+1}" aria-valuemin="1" aria-valuemax="${deck.length}"><i style="width:${(i+1)/deck.length*100}%"></i></div></div>
        <details class="lvopt"><summary aria-label="Tùy chọn">⋯</summary><div><label><input type="checkbox" id="lvt" ${test?'checked':''}> Tự kiểm tra (ẩn nghĩa)</label><label><input type="checkbox" id="lva" ${S.lvMute?'':'checked'}> Tự phát âm khi mở từ</label>${sub?'':'<button class="linkbtn" id="lvskip" type="button">Tôi đã biết các từ này, bỏ qua</button>'}</div></details></header>
      <main class="lvmain">
        <section class="lvword ${imgUrl(w.h)||(A.EMOJI[w.h]||[]).length?'has':''}"><div class="lvhz hz">${w.h}</div><div class="lvpy">${pyHTML(w.p)}</div><div class="lvcap">${A.capTag(w)}</div>${imgHTML(w,test)}
          <div class="lvmean ${test?'lvhid':''}" id="lvmean">${esc(w.m)}</div>${test?'<button class="btn sm" id="lvshow" type="button">Hiện nghĩa</button>':''}
          <div class="lvsays"><button class="lvsay" id="lvsay" type="button">${ICON.spk} Nghe <kbd>Space</kbd></button><button class="lvsay slow" id="lvslow" type="button" aria-label="Nghe chậm">Chậm</button></div><small class="lvsrc" id="lvsrc" aria-live="polite">${srcText(w)}</small></section>
        <section class="lvside">
          <div class="lvblock"><h3>Ví dụ</h3>${ex.length?exHTML(ex[0],w.h,0):'<p class="meta">Từ này chưa có câu ví dụ.</p>'}${ex.length>1?`<details class="lvmore"><summary>Xem thêm ${ex.length-1} ví dụ</summary>${ex.slice(1).map((s,k)=>exHTML(s,w.h,k+1)).join('')}</details>`:''}</div>
          <div class="lvblock"><h3>Luyện nói</h3><div id="lvtone"></div></div>
        </section>
      </main>
      <footer class="lvnav"><div class="lvmk" role="group" aria-label="Tự đánh giá"><button type="button" data-mk="2" class="${m===2?'on':''}" aria-pressed="${m===2}">Cần ôn lại</button><button type="button" data-mk="1" class="${m===1?'on':''}" aria-pressed="${m===1}">Đã nhớ</button></div>
        <div class="lvgo"><button class="btn" id="lvprev" type="button" ${i===0?'disabled':''}>← <span>Từ trước</span></button><button class="btn primary" id="lvnext" type="button">${i===deck.length-1?'Tổng kết từ vựng':'Từ tiếp theo'} →</button></div></footer></div>`;
    window.scrollTo(0,0);
    const im=$('.lvimg:not(.e) img',root); let tried=0; if(im)im.onerror=()=>{if(!im.isConnected)return;if(!tried++)return A.addTimer(setTimeout(()=>{im.src=imgUrl(w.h)+'?r=1'},1200));im.parentNode.outerHTML=noImg;$('.lvword',root).classList.remove('has')};
    if(deck[i+1]&&imgUrl(deck[i+1].h)){const p=new Image();p.src=imgUrl(deck[i+1].h)}
    $('#lvx').onclick=leave;
    $('#lvsay').onclick=e=>sayWord(w,e.currentTarget); $('#lvslow').onclick=e=>sayWord(w,e.currentTarget,true);
    /* trạng thái phát của từ đang mở: đang tải, lỗi (đã chuyển sang giọng máy), bị chặn tự phát */
    const sl=$('#lvsrc'); A.onAudioState=(x,k)=>{if(!sl.isConnected)return;const own=k==='w:'+w.h||k===(A.wordAudio.kind(w.h)==='syl'?A.pyNum(w.p):'');
      if(own&&x==='error'){sl.textContent='Chưa tải được ghi âm, đang dùng giọng máy';sl.classList.add('warn')}
      else if(own&&x==='blocked'){sl.textContent='Chạm Nghe để phát';sl.classList.add('warn')}
      else if(own&&x==='playing'){sl.textContent=srcText(w);sl.classList.remove('warn')}};
    A.onCleanup(()=>{A.onAudioState=null});
    if(deck[i+1])A.wordAudio.prefetch(deck[i+1].h);
    $$('[data-ex]',root).forEach(b=>b.onclick=()=>speak(ex[+b.dataset.ex].h,false,b));
    $('#lvt').onchange=e=>{S.lvTest=e.target.checked;save();show()}; $('#lva').onchange=e=>{S.lvMute=!e.target.checked;save()};
    const sh=$('#lvshow'); if(sh)sh.onclick=()=>{$$('.lvhid',root).forEach(x=>x.classList.remove('lvhid'));sh.remove()};
    A.tone.embed($('#lvtone'),{h:w.h,syl:w.p.split(' '),key:'lv-'+w.h,model:b=>sayWord(w,b)});
    const sk=$('#lvskip'); if(sk)sk.onclick=()=>L.goStage(n,'khoa');
    $$('[data-mk]',root).forEach(b=>b.onclick=()=>{$$('[data-mk]',root).forEach(x=>x.disabled=true);mark(n,w,+b.dataset.mk,ok=>{if(!b.isConnected)return;$$('[data-mk]',root).forEach(x=>{x.disabled=false;const on=ok&&x===b;if(ok){x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)}});A.renderStats()})});
    const next=()=>{see(w); if(i===deck.length-1)return finish(); i++;
      if(!sub&&fresh>0&&fresh%10===0&&asked!==fresh){asked=fresh;L.put(n,{vi:i});return rest()} show('nx')};
    const prev=()=>{if(i>0){i--;show('pv')}};
    $('#lvnext').onclick=next; $('#lvprev').onclick=prev;
    A.setKey(e=>{if(e.target.closest&&e.target.closest('button,summary,[role=button]')&&(e.key===' '||e.key==='Enter'))return;
      if(e.key==='ArrowRight')next();else if(e.key==='ArrowLeft')prev();else if(e.code==='Space'){e.preventDefault();sayWord(w,$('#lvsay'))}});
    if(!S.lvMute&&A.canAuto())A.addTimer(setTimeout(()=>sayWord(w,$('#lvsay')),260));
  }
  /* nhắc nghỉ sau mỗi 10 từ mới, không chặn */
  function rest(){
    enter(); const left=deck.length-i;
    root.innerHTML=`<div class="lv"><main class="lvmain one"><section class="lvword"><div class="lvhz hz" style="font-size:64px">休息</div><p>Bạn vừa học <b>${fresh}</b> từ mới. Nghỉ ở đây hay học tiếp ${left} từ còn lại của bài?</p><p class="meta">Vị trí đã lưu: lần sau mở đúng từ ${i+1}.</p>
      <div class="row"><button class="btn primary" id="lvcont" type="button">Học tiếp</button><button class="btn" id="lvrest" type="button">Nghỉ ở đây</button></div></section></main></div>`;
    $('#lvcont').onclick=()=>show('nx'); $('#lvrest').onclick=leave;
  }
  function finish(){
    const l=L.get(n), ws=u.words, left=ws.filter(w=>!l.seen[w.h]&&R().status(w.h)==='new').length;
    /* hoàn thành khi từ nào cũng đã xem (hoặc đã có trong SRS), không chỉ vì tới từ cuối */
    if(!left&&!l.vdone){L.put(n,{vdone:Date.now(),vi:0});A.addXP(5,'Học từ vựng',`Bài ${A.bn(n)} · xem hết ${ws.length} từ`)}
    else if(!left){if(!sub)L.put(n,{vi:0})}
    else A.toast(`Còn ${left} từ chưa xem`);
    summary(root,n)}
  show();
}

/* ---------- tổng kết từ vựng ---------- */
function summary(root,n){
  enter(); const u=A.uOf(n), v=L.vocabStat(n), l=L.get(n), by=k=>u.words.filter(w=>l.mark[w.h]===k), none=u.words.filter(w=>l.seen[w.h]&&!l.mark[w.h]), un=u.words.filter(w=>!l.seen[w.h]), c=R().counts(u.words), wait=by(2).filter(w=>['review','mastered'].includes(R().status(w.h)));
  const chips=(ws,cls)=>`<div class="lvchips">${ws.map(w=>`<button type="button" class="lvchip ${cls}" data-w="${w.h}"><span class="hz">${w.h}</span> ${esc(pyPlain(w.p))}</button>`).join('')}</div>`;
  const box=(t,ws,cls,extra='')=>ws.length?`<div class="lvblock"><h3>${t} (${ws.length})</h3>${chips(ws,cls)}${extra}</div>`:'';
  root.innerHTML=`<div class="lv"><header class="lvtop"><button class="btn sm" id="lvx" type="button">✕ Thoát</button><div class="lvpg"><span>Bài ${A.bn(n)} · Tổng kết từ vựng</span></div></header>
    <main class="lvmain one"><section class="lvword"><h2 class="sect"><span class="hz">${u.hz}</span> ${esc(u.t)}</h2>
      <div class="rstats"><div><b>${v.seen}/${v.total}</b><small>đã xem</small></div><div><b>${v.known}</b><small>đã nhớ</small></div><div><b>${v.need}</b><small>cần ôn lại</small></div><div><b>${v.none}</b><small>chưa đánh giá</small></div></div>
      <p class="meta">“Đã xem” chưa phải là đã nhớ. Web chỉ hẹn ôn những từ bạn đánh dấu, và mức nhớ chỉ tăng khi bạn ôn đúng hạn. Học lại ở đây không đổi lịch ôn trừ khi bạn bấm đánh giá.</p>
      <p class="meta" id="lvsrs">Theo lịch ôn lúc này: <b>${c.dueTotal}</b> từ đang chờ ôn, <b>${c.learning}</b> từ đang học, <b>${c.review+c.mastered}</b> từ đã hẹn ngày ôn, <b>${c.new}</b> từ chưa vào lịch.</p></section>
      ${box('Cần ôn lại',by(2),'need',wait.length?`<div class="row l"><button class="btn sm" id="lvwait" type="button">Đưa ${wait.length} từ chưa đến hạn vào hàng ôn</button></div>`:'')}
      ${box('Chưa đánh giá',none,'',`<div class="row l"><button class="btn sm" id="lvnone" type="button">Học và đánh giá ${none.length} từ này</button><button class="btn sm" id="lvadd" type="button">Đưa ${none.length} từ này vào ôn tập</button></div>`)}
      ${(u.on||[]).length?`<div class="lvblock lvon"><h3>Ôn lại từ ${L.onLv(u.n)} trong đề cương HSK ${A.LEVEL} (${u.on.length})</h3><p class="meta">Đã học ở ${L.onLv(u.n)}, nay cũng thuộc đề cương HSK ${A.LEVEL}. Chạm để nghe. Lịch ôn vẫn là của thẻ ${L.onLv(u.n)}.</p>${chips(u.on,'rv')}<div class="row l"><button class="btn sm" id="lvon" type="button">Đưa các từ này vào hàng ôn</button></div></div>`:''}
      ${box('Đã nhớ',by(1),'ok')}${box('Chưa xem',un,'',un.length?`<div class="row l"><button class="btn sm" id="lvun" type="button">Học ${un.length} từ chưa xem</button></div>`:'')}</main>
    <footer class="lvnav"><div class="lvgo">${by(2).length?`<button class="btn" id="lvre" type="button">Học lại ${by(2).length} từ cần ôn</button>`:''}<button class="btn" id="lvall" type="button">Học lại toàn bộ</button><button class="btn primary" id="lvkhoa" type="button">${!A.khoa||A.khoa.has(n)?'Tiếp tục học bài khóa →':'Tiếp tục →'}</button></div></footer></div>`;
  window.scrollTo(0,0);
  $('#lvx').onclick=()=>{A.cleanup();L.goto('#bai')};
  $$('[data-w]',root).forEach(b=>b.onclick=()=>{const w=u.words.concat(u.on||[]).find(x=>x.h===b.dataset.w);sayWord(w,b)});
  /* từ ôn lại: chỉ đổi lịch ôn SRS (như addReview), không ghi đánh dấu vào bài HSK 2 vì thẻ thuộc bài HSK 1 */
  const on=$('#lvon'); if(on)on.onclick=()=>{const r={learn:0,learning:0,queued:0,due:0};
    u.on.forEach(w=>{const st=R().status(w.h);if(st==='new'){if(R().rate(w.h,'again'))r.learn++}else if(st==='learning')r.learning++;else if(R().isDue(st))r.due++;else if(R().flag(w.h))r.queued++});
    save();A.renderStats();A.toast(addText(r)||'Không có thay đổi')};
  const add=ws=>{const r=addReview(n,ws);A.renderStats();A.toast(addText(r)||'Không có thay đổi');summary(root,n)};
  const ad=$('#lvadd'); if(ad)ad.onclick=()=>add(none); const wt=$('#lvwait'); if(wt)wt.onclick=()=>add(wait);
  const ub=$('#lvun'); if(ub)ub.onclick=()=>play(root,n,un,0,true);
  const re=$('#lvre'); if(re)re.onclick=()=>play(root,n,by(2),0,true);
  const nn=$('#lvnone'); if(nn)nn.onclick=()=>play(root,n,none,0,true);
  const al=$('#lvall'); if(al)al.onclick=()=>play(root,n,u.words,0,true);
  $('#lvkhoa').onclick=()=>L.goStage(n,'khoa');
}
})();
