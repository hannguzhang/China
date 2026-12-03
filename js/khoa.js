/* ================= Bài khóa của từng bài (tab "Bài khóa" trong Học từ vựng; dữ liệu: js/data-khoa.js) =================
   Nội dung tự soạn theo bố cục giáo trình: hai đến năm bài khóa, từ mới của bài có trong bài khóa, ngữ pháp, câu hỏi.
   Chỉ ghi XP và số liệu luyện tập, không đổi mức nhớ SRS: S.done['khoa-<bài>'] số lần làm câu hỏi, S.best['khoa-<bài>'] phần trăm cao nhất. */
(function(){
const A=window.App, {ALLWORDS,S,$,$$,esc,shuffle,ICON,speak}=A;
const WMAP=new Map(ALLWORDS.map(w=>[w.h,w]));
const cut=x=>{const [h,p,m]=x.split('|');return {raw:h,h:h.replace(/\s+/g,''),p:p||'',m:m||''}};
const DATA={}; for(const [n,k] of Object.entries(window.KHOA||{}))DATA[n]={
  texts:k.texts.map(t=>({...t,lines:t.lines.map(x=>{const i=x.indexOf('|');return {who:x.slice(0,i),...cut(x.slice(i+1))}})})),
  qs:k.qs.map(q=>({q:cut(q.q),o:q.o.map(cut),e:q.e,x:q.x}))};
const isDlg=t=>t.lines.some(l=>l.who), kind=t=>isDlg(t)?'Hội thoại':'Đoạn văn';
A.khoa={data:DATA,has:n=>!!DATA[n],isDlg,kinds:n=>{const d=DATA[n].texts.filter(isDlg).length,p=DATA[n].texts.length-d;return [d&&`${d} hội thoại`,p&&`${p} đoạn văn`].filter(Boolean).join(', ')}};
const V={py:true,vi:false,t:0,hide:'',n:0};
const toks=l=>l.raw.split(/\s+/).map(t=>{const m=t.match(/^(.*?)([，。？！、：]*)$/);return {w:m[1],e:m[2]}});
const words=(l,n)=>toks(l).map(({w,e})=>`<span class="dwk">${WMAP.has(w)?`<button class="dw ${WMAP.get(w).U===n?'nw':''}" data-w="${w}">${w}</button>`:A.tap(w)}${e}</span>`).join('<wbr>');
/* opt.flow (luồng học theo bài): 'text' chỉ bài khóa thứ opt.t · 'quiz' chỉ câu hỏi, xong gọi opt.onDone. Không có opt: trang Học tự do như cũ */
A.khoa.render=(M,n,opt={})=>{
  A.cleanup(); const K=DATA[n], fl=opt.flow||''; if(fl==='text'&&V.t!==opt.t){V.t=opt.t;V.hide=''} if(V.n!==n){V.n=n;V.t=fl==='text'?opt.t:0;V.hide=''}
  if(fl==='quiz'){M.innerHTML='<div class="sec"><p class="meta">Trả lời theo nội dung các bài khóa vừa đọc. Muốn xem lại thì bấm Đọc lại.</p><div class="qlist" id="kqs"></div><div id="kres"></div></div>';return quiz()}
  const T=K.texts[V.t], dlg=isDlg(T); let run=0,stop=false;
  const nws=[...new Set(T.lines.flatMap(l=>toks(l).map(x=>x.w)))].map(w=>WMAP.get(w)).filter(w=>w&&w.U===n);
  const gr=A.gram?A.gram.forUnit(n):[], best=(S.best||{})['khoa-'+n];
  M.innerHTML=`${fl?'':`<div class="ctrl"><div class="seg" id="kt">${K.texts.map((t,i)=>`<button data-v="${i}" class="${i===V.t?'on':''}">Bài khóa ${i+1}${isDlg(t)?'':' · Đoạn văn'}</button>`).join('')}</div></div>`}
    <div class="rdhead"><h3 class="khoat"><span class="hz">${T.hz}</span> ${esc(T.t)} <span class="ktag ${dlg?'':'p'}">${kind(T)}</span></h3>
      <div class="row l"><button class="btn sm" id="kall">${ICON.play} Nghe cả ${dlg?'bài':'đoạn'}</button><label class="rtog"><input type="checkbox" id="kpy" ${V.py?'checked':''}> Pinyin</label><label class="rtog"><input type="checkbox" id="kvi" ${V.vi?'checked':''}> Nghĩa</label>
      ${dlg?`<label class="rtog">Đóng vai <select id="khide"><option value="">không</option>${['A','B'].map(x=>`<option value="${x}" ${V.hide===x?'selected':''}>vai ${x}</option>`).join('')}</select></label>`:''}</div>
      ${V.hide&&dlg?`<p class="meta" style="margin:0 0 10px">Câu của vai ${V.hide} đang ẩn. Bấm “Nghe cả bài”, đến lượt mình thì tự nói; chạm vào câu để xem.</p>`:''}</div>
    ${dlg?'':`<div class="rtext kpara" id="ktext"><p class="kp hz">${T.lines.map((l,i)=>`<span class="ks" id="kl${i}" data-i="${i}">${words(l,n)}</span>`).join('')}</p>
      <p class="kp rpy">${T.lines.map((l,i)=>`<span class="ks" data-i="${i}">${esc(l.p)}</span>`).join(' ')}</p><p class="kp rvi">${T.lines.map((l,i)=>`<span class="ks" data-i="${i}">${esc(l.m)}</span>`).join(' ')}</p>
      <div class="kone"><span class="meta">Nghe từng câu</span>${T.lines.map((l,i)=>`<button class="kn" type="button" data-l="${i}" aria-label="Nghe câu ${i+1}">${i+1}</button>`).join('')}</div></div>`}
    ${!dlg?'':`<div class="rtext" id="ktext">${T.lines.map((l,i)=>`<div class="rline ${l.who?'kdlg':''} ${V.hide&&l.who===V.hide?'khid':''}" id="kl${i}" data-i="${i}">${l.who?`<b class="kwho w${l.who}">${l.who}</b>`:''}<button class="say" data-l="${i}" aria-label="Nghe câu ${i+1}">${ICON.spk}</button><div class="ktx"><div class="hz">${words(l,n)}</div><div class="rpy">${esc(l.p)}</div><div class="rvi">${esc(l.m)}</div></div></div>`).join('')}</div>`}
    <p class="rgloss" id="kgloss" aria-live="polite">Chạm vào một từ để xem nghĩa. Từ mới của bài có gạch chân.</p>
    ${nws.length?`<div class="sec"><h3>Từ mới trong bài khóa</h3><div class="kwords">${nws.map(w=>`<button class="kword" data-w="${w.h}"><span class="hz">${w.h}</span> ${A.pyHTML(w.p)} <span>${esc(w.m)}</span></button>`).join('')}</div></div>`:''}
    ${fl?'':`${gr.length?`<div class="sec"><h3>Ngữ pháp</h3><p class="glink" style="margin:0">${gr.map(x=>`<button class="linkbtn" data-kg="1">${esc(x.g.t)}</button>`).join(' · ')}</p></div>`:''}
    <div class="sec"><h3>Câu hỏi bài ${n}</h3><p class="meta">Hỏi về các bài khóa của bài này.${best!=null?` Tốt nhất ${best}%.`:''}</p><div class="qlist" id="kqs"></div><div id="kres"></div></div>`}`;
  const box=$('#ktext'), tog=()=>{M.classList.toggle('nopy',!V.py);box.classList.toggle('showvi',V.vi)}; tog();
  A.onCleanup(()=>{stop=true;run++;M.classList.remove('nopy')});
  const again=()=>A.khoa.render(M,n,opt), quiet=()=>{run++;if('speechSynthesis' in window)speechSynthesis.cancel()};
  const kt=$('#kt'); if(kt)kt.onclick=e=>{const b=e.target.closest('button');if(!b)return;quiet();V.t=+b.dataset.v;V.hide='';again()};
  $('#kpy').onchange=e=>{V.py=e.target.checked;tog()}; $('#kvi').onchange=e=>{V.vi=e.target.checked;tog()};
  const sh=$('#khide'); if(sh)sh.onchange=e=>{quiet();V.hide=e.target.value;again()};
  const hl=i=>$$('[data-i]',box).forEach(x=>x.classList.toggle('on',+x.dataset.i===i));
  $$('.rline',box).forEach(x=>x.onclick=()=>{if(x.classList.contains('khid'))x.classList.remove('khid')});
  $$('[data-l]',box).forEach(b=>b.onclick=e=>{e.stopPropagation();run++;const me=run,i=+b.dataset.l;hl(i);$('#kl'+i).classList.remove('khid');speak(T.lines[i].h,false,b).then(()=>{if(me===run&&!stop)hl(-1)})});
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  $('#kall').onclick=async()=>{const me=++run;if('speechSynthesis' in window)speechSynthesis.cancel();
    for(let i=0;i<T.lines.length;i++){if(stop||me!==run)return;const l=T.lines[i];hl(i);
      if(V.hide&&l.who===V.hide)await wait(1500+l.h.length*420);else await speak(l.h);
      if(stop||me!==run)return;await wait(400)}
    if(!stop&&me===run)hl(-1)};
  const gloss=h=>{const w=WMAP.get(h);$('#kgloss').innerHTML=`<b class="hz">${w.h}</b> ${A.pyHTML(w.p)} · ${esc(w.m)} <span class="meta">(bài ${w.U})</span> <button class="linkbtn" id="kdet">Chi tiết</button>`;$('#kdet').onclick=()=>A.openWord(w.h,'hoc')};
  $$('.dw',box).forEach(b=>b.onclick=e=>{if(b.closest('.khid'))return;e.stopPropagation();run++;hl(-1);speak(b.dataset.w);if(fl)A.openSheet(b.dataset.w);else gloss(b.dataset.w)});
  $$('.kword',M).forEach(b=>b.onclick=()=>{run++;hl(-1);speak(b.dataset.w)});
  $$('[data-kg]',M).forEach(b=>b.onclick=()=>{S.tab='gram';A.save();A.route()});
  if(!fl)quiz();
  function quiz(){
    const Q=K.qs.map(q=>({...q,opts:shuffle(q.o.map((o,k)=>({...o,ok:k===0,i:k})))})), ans=new Array(Q.length).fill(-1);
    $('#kres').innerHTML='';
    $('#kqs').innerHTML=Q.map((q,i)=>`<div class="qitem" id="kq${i}"><span class="qnum">Câu ${i+1}</span><div class="qtext">${q.q.h?`<span class="hz">${esc(q.q.h)}</span><div class="rpy">${esc(q.q.p)}</div>`:esc(q.q.m)}</div>
      <div class="opts one">${q.opts.map((o,k)=>`<button class="opt" data-q="${i}" data-k="${k}"><kbd>${'ABC'[k]}</kbd><span class="htx"><span class="hz">${esc(o.h)}</span><small class="rpy">${esc(o.p)}</small></span></button>`).join('')}</div><div class="qexp" id="kx${i}"></div></div>`).join('');
    $$('.opt',$('#kqs')).forEach(b=>b.onclick=()=>{const i=+b.dataset.q,k=+b.dataset.k;if(ans[i]>=0)return;ans[i]=k;const q=Q[i],ok=q.opts[k].ok,l=K.texts[q.e[0]].lines[q.e[1]];
      $$(`.opt[data-q="${i}"]`,$('#kqs')).forEach((x,j)=>{x.disabled=true;if(q.opts[j].ok)x.classList.add('ok');else if(j===k)x.classList.add('bad')});
      $('#kq'+i).classList.add(ok?'right':'wrong'); if(!fl&&q.e[0]===V.t)$('#kl'+q.e[1]).classList.add('ev');
      $('#kx'+i).innerHTML=`${ok?'<b style="color:var(--ok)">Đúng</b>':'<b style="color:var(--cinnabar)">Chưa đúng</b>'}${q.q.h?` · ${esc(q.q.m)}`:''} · Bài khóa ${q.e[0]+1}${A.explain.read(q.q,q.opts.find(o=>o.ok),q.opts[k],l,ok,q.x)}`;
      if(ans.every(x=>x>=0)){const c=Q.filter((q,j)=>q.opts[ans[j]].ok).length,pct=Math.round(c/Q.length*100),key='khoa-'+n;
        if(!S.done||typeof S.done!=='object')S.done={}; S.done[key]=(S.done[key]||0)+1; S.best[key]=Math.max(S.best[key]||0,pct);
        A.addXP(2+c*2,'Bài khóa',`Bài ${n} · đúng ${c}/${Q.length}`);
        $('#kres').innerHTML=`<div class="note" style="margin-top:14px">Đúng <b>${c}/${Q.length}</b>.</div><div class="row l"><button class="btn" id="kag">Làm lại câu hỏi</button></div>`; $('#kag').onclick=quiz; if(opt.onDone)opt.onDone(c,Q.length)}});
  }
};
})();
