/* ================= Đọc hiểu: đoạn văn ngắn kèm câu hỏi (dữ liệu: js/data-read.js) =================
   Chỉ ghi số liệu luyện tập và XP, không đổi mức nhớ SRS. Kết quả: S.best['doc-<id>'] phần trăm cao nhất, S.done['doc-<id>'] số lần làm. */
(function(){
const A=window.App, {ALLWORDS,S,save,$,$$,esc,shuffle,ICON,speak}=A;
const WMAP=new Map((A.KNOWN_WORDS||ALLWORDS).map(w=>[w.h,w]));
const cut=x=>{const [h,p,m]=x.split('|');return {raw:h,h:h.replace(/\s+/g,''),p:p||'',m:m||''}};
const R=(window.READINGS||[]).map(r=>({...r,lines:r.lines.map(cut),qs:r.qs.map(q=>({q:cut(q.q),o:q.o.map(cut),e:q.e}))}));
A.readings=R;
const V={py:true,vi:false,cur:null};
/* mỗi từ trong câu chạm được để xem nghĩa; dấu câu giữ nguyên */
const words=l=>l.raw.split(/\s+/).map(t=>{const m=t.match(/^(.*?)([，。？！、：]*)$/);return `<span class="dwk">${WMAP.has(m[1])?`<button class="dw" data-w="${m[1]}">${m[1]}</button>`:A.tap(m[1])}${m[2]}</span>`}).join('<wbr>');
A.register('dochieu',root=>{if(A.LEVEL===2&&A.doc2)return A.doc2(root);A.setMain(root);const r=R.find(x=>x.id===V.cur);r?read(root,r):list(root)});
function list(root){
  A.cleanup(); V.cur=null;
  root.innerHTML=`<h2 class="sect">Đọc hiểu</h2><p class="lead">${R.length} đoạn văn ngắn chỉ dùng từ cấp 1, mỗi đoạn có 3–4 câu hỏi. Số bài ghi trên thẻ là bài mà khi học xong bạn đã gặp hết từ trong đoạn; chưa học tới vẫn đọc được, chạm vào từ để xem nghĩa.</p>
  <div class="gmenu">${R.map(r=>{const b=(S.best||{})['doc-'+r.id];return `<button class="gcard" data-id="${r.id}"><span class="ghz">${r.hz}</span><b>${esc(r.t)}</b><small>Nên đọc sau bài ${r.unit} · ${r.lines.length} câu · ${r.qs.length} câu hỏi</small><em>${b!=null?`Tốt nhất ${b}%`:'Chưa làm'}</em></button>`}).join('')}</div>`;
  $$('.gcard',root).forEach(b=>b.onclick=()=>{read(root,R.find(r=>r.id===b.dataset.id));window.scrollTo(0,0)});
}
function read(root,r){
  A.cleanup(); V.cur=r.id;
  const Q=r.qs.map(q=>({...q,opts:shuffle(q.o.map((o,k)=>({...o,ok:k===0})))})), ans=new Array(Q.length).fill(-1); let stop=false, run=0;
  A.onCleanup(()=>{stop=true;run++});
  root.innerHTML=`<button class="back" id="rb">← Tất cả đoạn văn</button>
  <div class="rdhead"><h2 class="sect"><span class="hz">${r.hz}</span> ${esc(r.t)}</h2><div class="row l"><button class="btn sm" id="rall">${ICON.play} Nghe cả đoạn</button><label class="rtog"><input type="checkbox" id="rpy" ${V.py?'checked':''}> Pinyin</label><label class="rtog"><input type="checkbox" id="rvi" ${V.vi?'checked':''}> Nghĩa</label></div></div>
  <div class="rtext" id="rtext">${r.lines.map((l,i)=>`<div class="rline" id="rl${i}"><button class="say" data-l="${i}" aria-label="Nghe câu ${i+1}">${ICON.spk}</button><div><div class="hz">${words(l)}</div><div class="rpy">${esc(l.p)}</div><div class="rvi">${esc(l.m)}</div></div></div>`).join('')}</div>
  <p class="rgloss" id="rgloss" aria-live="polite">Chạm vào một từ để xem nghĩa.</p>
  <div class="sec"><h3>Câu hỏi</h3><div class="qlist">${Q.map((q,i)=>`<div class="qitem" id="rq${i}"><span class="qnum">Câu ${i+1}</span><div class="qtext"><span class="hz">${esc(q.q.h)}</span><div class="rpy">${esc(q.q.p)}</div></div>
    <div class="opts one">${q.opts.map((o,k)=>`<button class="opt" data-q="${i}" data-k="${k}"><kbd>${'ABC'[k]}</kbd><span class="htx"><span class="hz">${esc(o.h)}</span><small class="rpy">${esc(o.p)}</small></span></button>`).join('')}</div><div class="qexp" id="rx${i}"></div></div>`).join('')}</div><div id="rres"></div></div>`;
  const tog=()=>{root.classList.toggle('nopy',!V.py);$('#rtext').classList.toggle('showvi',V.vi)}; tog();
  A.onCleanup(()=>root.classList.remove('nopy'));
  $('#rb').onclick=()=>{list(root);window.scrollTo(0,0)};
  $('#rpy').onchange=e=>{V.py=e.target.checked;tog()}; $('#rvi').onchange=e=>{V.vi=e.target.checked;tog()};
  const hl=i=>$$('.rline',root).forEach((x,k)=>x.classList.toggle('on',k===i));
  $$('[data-l]',root).forEach(b=>b.onclick=()=>{run++;hl(+b.dataset.l);const me=run;speak(r.lines[+b.dataset.l].h,false,b).then(()=>{if(me===run&&!stop)hl(-1)})});
  $('#rall').onclick=async()=>{const me=++run;for(let i=0;i<r.lines.length;i++){if(stop||me!==run)return;hl(i);await speak(r.lines[i].h);if(stop||me!==run)return;await new Promise(x=>setTimeout(x,350))}if(!stop&&me===run)hl(-1)};
  $$('.dw',root).forEach(b=>b.onclick=()=>{run++;hl(-1);const w=WMAP.get(b.dataset.w);speak(w.h);$('#rgloss').innerHTML=`<b class="hz">${w.h}</b> ${A.pyHTML(w.p)} · ${esc(w.m)} <button class="linkbtn" id="rdet">Chi tiết</button>`;$('#rdet').onclick=()=>A.openWord(w.h,'dochieu')});
  $$('.opt',root).forEach(b=>b.onclick=()=>{const i=+b.dataset.q,k=+b.dataset.k;if(ans[i]>=0)return;ans[i]=k;const q=Q[i],ok=q.opts[k].ok;
    $$(`.opt[data-q="${i}"]`,root).forEach((x,j)=>{x.disabled=true;if(q.opts[j].ok)x.classList.add('ok');else if(j===k)x.classList.add('bad')});
    $('#rq'+i).classList.add(ok?'right':'wrong'); $('#rl'+q.e).classList.add('ev');
    const l=r.lines[q.e]; $('#rx'+i).innerHTML=`${ok?'<b style="color:var(--ok)">Đúng</b>':'<b style="color:var(--cinnabar)">Chưa đúng</b>'} · ${esc(q.q.m)} · Xem câu ${q.e+1}${A.explain.read(q.q,q.opts.find(o=>o.ok),q.opts[k],l,ok)}`;
    if(ans.every(x=>x>=0))finish()});
  function finish(){
    const c=Q.filter((q,i)=>q.opts[ans[i]].ok).length, pct=Math.round(c/Q.length*100), key='doc-'+r.id;
    if(!S.done||typeof S.done!=='object')S.done={}; S.done[key]=(S.done[key]||0)+1; S.best[key]=Math.max(S.best[key]||0,pct);
    A.addXP(2+c*2,'Đọc hiểu',`${r.t} · đúng ${c}/${Q.length}`);
    $('#rres').innerHTML=`<div class="note" style="margin-top:16px">Đúng <b>${c}/${Q.length}</b>. ${c===Q.length?'Rất tốt!':'Xem lại các câu được tô trong đoạn văn.'}</div><div class="row l"><button class="btn primary" id="rag">Làm lại</button><button class="btn" id="rnx">Đoạn khác</button></div>`;
    $('#rag').onclick=()=>{read(root,r);window.scrollTo(0,0)}; $('#rnx').onclick=()=>{list(root);window.scrollTo(0,0)};
    $('#rres').scrollIntoView({block:'nearest'});
  }
}
})();
