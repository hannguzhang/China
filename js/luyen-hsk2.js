/* ================= Luyện riêng HSK 2 đến HSK 6: Hội thoại · Đọc hiểu · Shadowing =================
   Chỉ chạy khi đang học HSK 2 đến HSK 6: các trang #hoithoai, #dochieu, #shadow chuyển sang đây; HSK 1 giữ nguyên module cũ.
   Dữ liệu HSK 2: data-hoithoai-hsk2.js, data-doc-hsk2.js, data-shadow-hsk2.js; HSK 3: data-hoithoai-hsk3.js, data-doc-hsk3.js,
   data-shadow-hsk3.js; HSK 4, HSK 5, HSK 6: ba file cùng tên -hsk4, -hsk5, -hsk6 (tự soạn, CHƯA CÓ NGƯỜI BẢN NGỮ DUYỆT). Trang của HSK 3 đến HSK 6 chỉ mở khi đã có dữ liệu.
   Tiến độ: S.best / S.done với mã bài 'h2hk-…', 'h2doc-…', 'h2sd-…' (HSK 3: 'h3hk-…', 'h3doc-…', 'h3sd-…'; HSK 4: 'h4hk-…', 'h4doc-…', 'h4sd-…'; HSK 5: 'h5hk-…', 'h5doc-…', 'h5sd-…'; HSK 6: 'h6hk-…', 'h6doc-…', 'h6sd-…'). Firebase đã gộp
   hai bảng này theo giá trị lớn nhất, nên không đổi cấu trúc dữ liệu và không bắt buộc đăng nhập.
   Bài đang học, tùy chọn hiển thị, từ đánh dấu: S.h2l, dùng chung cho các cấp; bài đang học của HSK 3 lưu ở khóa hk3, doc3, sd3, dg3, của HSK 4 ở hk4, doc4, sd4, dg4, của HSK 5 ở hk5, doc5, sd5, dg5, của HSK 6 ở hk6, doc6, sd6, dg6.
   Nhận diện giọng nói chỉ so CHỮ trình duyệt nghe được với câu mẫu (speech.js). KHÔNG chấm phát âm hay thanh điệu.
   Bản ghi âm tự nghe lại chỉ ở trong trang, không lưu, không gửi đi. */
(function(){
const A=window.App; if(!A)return;
const {S,save,$,$$,esc,ICON,speak,shuffle}=A;
const coBai=k=>(window[k]||[]).length>0;
for(const [trang,ten] of [['hoithoai','DIALOGS'],['dochieu','READINGS'],['shadow','SHADOW']])A.levelOnly(trang,[1,2].concat([3,4,5,6].filter(n=>coBai(ten+n))));

/* một bộ module cho mỗi cấp. LV: cấp; K: hậu tố khóa bài đang học trong S.h2l ('' cho HSK 2); NCH: độ dài bài đọc */
function make(LV,D0,R0,G,SH0,NCH){
const K=LV===2?'':String(LV), TAG='HSK '+LV;

/* ---------- dữ liệu ---------- */
const sent=(s,p,m)=>A.mkSent(s,p,m,0);
const DL=D0.map(d=>({...d,L:d.lines.map(x=>{const c=x.split('|');return {who:c[0],...sent(c[1],c[2],c[3])}})}));
const RL=R0.map(r=>({...r,L:r.lines.map(x=>{const c=x.split('|');return sent(c[0],c[1],c[2])}),n:r.lines.reduce((t,x)=>t+(x.split('|')[0].match(/[㐀-鿿]/g)||[]).length,0)}));
const SRC=id=>DL.find(x=>x.id===id)||RL.find(x=>x.id===id);
const SL=SH0.map(s=>{const f=SRC(s.src);return f?{...s,from:f,L:s.ls.map(i=>f.L[i])}:null}).filter(Boolean);

function st(){S.h2l=Object.assign({hk:'',doc:'',sd:'',py:true,vi:false,dpy:true,dvi:false,rate:'0.8',dg:'',sp:{},nw:{},at:{}},S.h2l||{});if(!S.h2l.at||typeof S.h2l.at!=='object')S.h2l.at={};return S.h2l}
const RATES=[['0.6','Chậm'],['0.8','Vừa'],['1','Bình thường']];
const rate=()=>+st().rate||0.8;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const HANRUN=/([㐀-鿿][㐀-鿿 ，。？！、：；]*[㐀-鿿？！。]|[㐀-鿿])/;
/* chữ lẫn tiếng Việt: chỉ phần chữ Hán thành từ chạm được */
const tapMix=t=>String(t||'').split(HANRUN).map((x,i)=>i%2?A.tap(x.trim()):esc(x)).join('');
const zhPy=s=>{const c=String(s).split('|');return {h:c[0].replace(/\s+/g,''),p:c[1]||''}};
/* giải thích viết chữ Hán cách theo từ (để công cụ kiểm tra tách từ): hiển thị thì bỏ khoảng cách giữa hai chữ Hán */
const joinHz=t=>String(t||'').replace(/([㐀-鿿，。？！])\s+(?=[㐀-鿿，。？！])/g,'$1');
const wPy=w=>{const x=A.wordInfo&&A.wordInfo(w);return x?x.p:''};

/* phát âm thanh: mọi chuỗi phát đều dừng khi rời trang hoặc bấm phát cái khác */
let run=0;
const stop=()=>{run++;try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}try{A.speech&&A.speech.stopPlay&&A.speech.stopPlay()}catch(e){}};
async function playLines(lines,hl,r){
  const me=++run; try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}
  for(let i=0;i<lines.length;i++){if(me!==run)return;if(hl)hl(i);await speak(lines[i].h,r||rate());if(me!==run)return;await wait(350)}
  if(me===run&&hl)hl(-1);
}
function view(){
  A.cleanup(); stop(); window.scrollTo(0,0);
  A.onCleanup(()=>{stop();try{A.stopListen()}catch(e){}try{A.speech.cleanupRec()}catch(e){}document.body.classList.remove('h2rec');document.getElementById('root')&&document.getElementById('root').classList.remove('nopy')});
}

/* ---------- tiến độ ---------- */
const nDone=k=>(S.done&&+S.done[k])||0, nBest=k=>(S.best&&+S.best[k])||0;
function record(key,pct,xp,label,detail){
  if(!S.done||typeof S.done!=='object')S.done={}; if(!S.best||typeof S.best!=='object')S.best={};
  S.done[key]=(S.done[key]||0)+1; S.best[key]=Math.max(S.best[key]||0,pct); A.addXP(xp,label,detail); save();
}
function badge(id,part){
  if(nDone(id))return `<span class="h2st ok">Đã học · ${part?'đã luyện đủ câu':'cao nhất '+nBest(id)+'%'}</span>`;
  if(part&&nBest(id))return `<span class="h2st mid">Đang luyện · ${nBest(id)}% số câu</span>`;
  return '<span class="h2st">Chưa học</span>';
}
const MODS=[['hoithoai','Hội thoại'],['dochieu','Đọc hiểu'],['shadow','Shadowing']];
const head=(cur,title,lead)=>`<nav class="tabs h2mods" aria-label="Luyện ${TAG}">${MODS.map(([r,l])=>`<a class="tab ${r===cur?'on':''}" href="#${r}" ${r===cur?'aria-current="page"':''}>${l}</a>`).join('')}</nav>
  <h2 class="sect">${title} <small class="h2lv">${TAG}</small></h2><p class="lead">${lead}</p>
  <p class="note h2rv">Nội dung tự soạn cho web, <b>chưa có người bản ngữ duyệt</b>. Câu chỉ dùng từ ${LV===2?'HSK 1, HSK 2':'HSK 1–'+LV} và một ít từ mở rộng (gạch chấm, chạm để xem nghĩa).</p>`;
function summary(items,key,part){
  const done=items.filter(x=>nDone(x.id)).length, last=items.find(x=>x.id===st()[key]);
  const t=+st().at[key], when=t?new Date(t).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'2-digit',month:'2-digit'}):'';
  return `<div class="h2sum"><span><b>${done}/${items.length}</b> bài đã học · ${items.length-done} chưa học</span><span class="h2bar" role="img" aria-label="${done}/${items.length} bài"><i style="width:${items.length?Math.round(done/items.length*100):0}%"></i></span>
    ${last?`<button class="btn primary sm" id="h2cont" type="button">Học tiếp: ${esc(last.t)}</button>`:''}${when?`<small class="h2when">Lần học gần nhất: ${when}</small>`:''}</div>`;
}
const card=(x,sub,part)=>`<button class="gcard" type="button" data-id="${x.id}"><span class="ghz">${esc(x.hz)}</span><b>${esc(x.t)}</b><small>${sub}</small>${badge(x.id,part)}</button>`;
function bindHome(root,items,key,open){
  $$('[data-id]',root).forEach(b=>b.onclick=()=>open(root,items.find(x=>x.id===b.dataset.id)));
  const c=$('#h2cont',root); if(c)c.onclick=()=>open(root,items.find(x=>x.id===st()[key]));
}
const rateSel=id=>`<label class="rtog">Tốc độ <select id="${id}">${RATES.map(([v,l])=>`<option value="${v}" ${st().rate===v?'selected':''}>${l}</option>`).join('')}</select></label>`;
const bindRate=id=>{const s=$('#'+id);if(s)s.onchange=()=>{st().rate=s.value;save()}};
const lineHTML=(l,i,who)=>`<div class="rline h2l${who?' h2'+l.who:''}" id="hl${i}"><button class="say" type="button" data-l="${i}" aria-label="Nghe câu ${i+1}">${ICON.spk}</button>
  <div>${who?`<span class="h2who">${esc(who[l.who]||l.who)}</span>`:''}<div class="hz">${A.tap(l.raw)}</div><div class="rpy">${esc(l.p)}</div><div class="rvi">${esc(l.m)}</div></div></div>`;
const hlIn=(box)=>i=>$$('.rline',box).forEach((x,k)=>x.classList.toggle('on',k===i));

/* ---------- chọn đáp án dùng chung ----------
   opts: [{html, ok}]. after(ok): nội dung sau khi trả lời. next: nút "Tiếp" (bỏ trống thì không có). */
const verdict=ok=>ok?'<b class="h2ok">Đúng</b>':'<b class="h2no">Chưa đúng</b>';
function mc(box,top,opts,after,onAns,next,cls){
  box.innerHTML=`<div class="qitem">${top}<div class="opts one ${cls||''}">${opts.map((o,i)=>`<button class="opt" type="button" data-k="${i}"><kbd>${'ABCD'[i]}</kbd><span class="htx">${o.html}</span></button>`).join('')}</div><div class="qexp" aria-live="polite"></div></div>`;
  const item=box.firstElementChild;
  $$('.opt',box).forEach(b=>b.onclick=()=>{
    if(item.dataset.done)return; item.dataset.done=1; const i=+b.dataset.k, ok=!!opts[i].ok;
    $$('.opt',box).forEach((x,j)=>{x.disabled=true;if(opts[j].ok)x.classList.add('ok');else if(j===i)x.classList.add('bad')});
    item.classList.add(ok?'right':'wrong');
    $('.qexp',box).innerHTML=`${verdict(ok)} ${after(ok)}${next?'<div class="row l"><button class="btn primary" type="button" data-next>Tiếp</button></div>':''}`;
    bindSay(box); onAns(ok);
    if(next){const n=$('[data-next]',box);n.onclick=next;n.focus({preventScroll:true})}
  });
  bindSay(box);
}
/* nút nghe trong câu hỏi: data-sayh="câu" */
function bindSay(box){$$('[data-sayh]',box).forEach(b=>{if(b.dataset.b)return;b.dataset.b=1;b.onclick=e=>{e.stopPropagation();stop();speak(b.dataset.sayh,rate(),b)}})}
const zhOpt=(h,p)=>`<span class="hz">${esc(h)}</span>${p?`<small class="rpy">${esc(p)}</small>`:''}`;
const sayBtn=h=>`<button class="say" type="button" data-sayh="${esc(h)}" aria-label="Nghe">${ICON.spk}</button>`;

/* =================== HỘI THOẠI =================== */
function hkHome(root){
  view();
  root.innerHTML=head('hoithoai','Hội thoại','Hội thoại theo tình huống. Nghe cả bài hoặc từng câu, chạm từ để xem nghĩa, rồi luyện nghe hiểu, sắp xếp lượt lời, chọn câu đáp, điền từ và đóng vai.')
    +summary(DL,'hk'+K)+`<div class="dlist">${DL.map(d=>card(d,`${esc(d.chu)} · ${d.L.length} lượt lời`)).join('')}</div>`;
  bindHome(root,DL,'hk'+K,hkOpen);
}
function hkOpen(root,d){
  view(); const o=st(); o['hk'+K]=d.id; o.at['hk'+K]=Date.now(); save();
  root.innerHTML=`<button class="back" type="button" id="hb">← Tất cả hội thoại</button>
  <div class="rdhead"><h2 class="sect"><span class="hz">${esc(d.hz)}</span> ${esc(d.t)}</h2></div>
  <p class="h2sit"><b>Tình huống:</b> ${esc(d.sit)}<br><b>Mục tiêu:</b> ${esc(d.goal)}<br><b>Vai:</b> ${Object.keys(d.who).map(k=>`${k}: ${esc(d.who[k])}`).join(' · ')}</p>
  <div class="row l h2ctl"><button class="btn sm" type="button" id="hall">${ICON.play} Nghe cả bài</button><button class="btn sm" type="button" id="hstop">Dừng</button>${rateSel('hrate')}
    <label class="rtog"><input type="checkbox" id="hpy" ${o.py?'checked':''}> Pinyin</label><label class="rtog"><input type="checkbox" id="hvi" ${o.vi?'checked':''}> Dịch</label></div>
  <div class="rtext h2dlg" id="htext">${d.L.map((l,i)=>lineHTML(l,i,d.who)).join('')}</div>
  <p class="meta">Bấm loa để nghe từng câu. Chạm vào một từ để xem nghĩa.</p>
  <div class="sec"><h3>Ngữ pháp trong bài</h3><ul class="h2gram">${d.gram.map(g=>`<li><b>${tapMix(g.t)}</b><br>${tapMix(g.x)}</li>`).join('')}</ul></div>
  <div class="sec"><h3>Luyện tập</h3><div class="row l"><button class="btn primary" type="button" id="hex">Làm bài luyện (${d.ex.length} câu)</button>
    ${Object.keys(d.who).map(k=>`<button class="btn" type="button" data-role="${k}">Đóng vai ${esc(d.who[k])}</button>`).join('')}</div>
    <p class="meta">${nDone(d.id)?`Đã làm ${nDone(d.id)} lần, cao nhất ${nBest(d.id)}%.`:'Bài được tính là đã học khi bạn làm xong bài luyện.'}</p></div>`;
  const tx=$('#htext'), hl=hlIn(tx);
  const tog=()=>{root.classList.toggle('nopy',!o.py);tx.classList.toggle('showvi',o.vi)}; tog();
  $('#hpy').onchange=e=>{o.py=e.target.checked;save();tog()}; $('#hvi').onchange=e=>{o.vi=e.target.checked;save();tog()};
  bindRate('hrate');
  $('#hb').onclick=()=>hkHome(root);
  $('#hall').onclick=()=>playLines(d.L,hl);
  $('#hstop').onclick=()=>{stop();hl(-1)};
  $$('[data-l]',tx).forEach(b=>b.onclick=()=>{const i=+b.dataset.l;run++;hl(i);const me=run;speak(d.L[i].h,rate(),b).then(()=>{if(me===run)hl(-1)})});
  $('#hex').onclick=()=>hkPractice(root,d);
  $$('[data-role]',root).forEach(b=>b.onclick=()=>hkRole(root,d,b.dataset.role));
}

/* ---- bài luyện hội thoại ---- */
function blank(l,w){
  let done=false; const strip=t=>t.replace(/[，。？！、：；]/g,'');
  return l.raw.split(/\s+/).map(t=>{if(!done&&strip(t)===w){done=true;return '＿＿'+t.slice(w.length)}return t}).join('');
}
function hkPractice(root,d){
  view(); const L=d.L, who=d.who; let k=0, c=0;
  const Q=d.ex.map(x=>({...x}));
  function show(){
    if(k>=Q.length)return finish();
    root.innerHTML=`<button class="back" type="button" id="hb">← ${esc(d.t)}</button><h2 class="sect">Luyện tập · ${esc(d.t)}</h2>
      <div class="h2prog" role="progressbar" aria-valuemin="0" aria-valuemax="${Q.length}" aria-valuenow="${k}"><i style="width:${Math.round(k/Q.length*100)}%"></i></div>
      <p class="meta">Câu ${k+1}/${Q.length}</p><div id="hq"></div>`;
    $('#hb').onclick=()=>hkOpen(root,d);
    const box=$('#hq'), q=Q[k], ans=ok=>{if(ok)c++}, next=()=>{k++;show()};
    if(q.k==='nghe'){
      const ev=q.e.map(i=>L[i]);
      mc(box,`<span class="qnum">Nghe và chọn</span><div class="qtext">${esc(q.q)}</div><div class="row l"><button class="btn sm" type="button" id="qplay">${ICON.play} Nghe đoạn</button></div>`,
        shuffle(q.o.map((t,i)=>({html:esc(t),ok:i===0}))),
        ()=>`<div class="h2ev">${ev.map(l=>`<div>${sayBtn(l.h)}<span class="hz">${esc(l.h)}</span> <small class="rpy">${esc(l.p)}</small><br><small>${esc(who[l.who])}: ${esc(l.m)}</small></div>`).join('')}</div>`,ans,next);
      $('#qplay').onclick=()=>playLines(ev);
    }else if(q.k==='dap'){
      const p=L[q.l], a=L[q.l+1];
      mc(box,`<span class="qnum">Chọn câu đáp</span><div class="qtext">${esc(who[p.who])} nói:</div><div class="h2q">${sayBtn(p.h)}${zhOpt(p.h,p.p)}</div><div class="qtext">${esc(who[a.who])} đáp thế nào cho hợp?</div>`,
        shuffle([{html:zhOpt(a.h,a.p),ok:true},...q.o.map(s=>{const z=zhPy(s);return {html:zhOpt(z.h,z.p)}})]),
        ()=>`<p>${sayBtn(a.h)}<span class="hz">${esc(a.h)}</span>: ${esc(a.m)}</p>`,ans,next);
    }else if(q.k==='dien'){
      const l=L[q.l];
      mc(box,`<span class="qnum">Điền từ</span><div class="qtext">Chọn từ điền vào chỗ trống.</div><div class="h2q"><span class="hz">${esc(blank(l,q.w))}</span></div><p class="meta">Nghĩa: ${esc(l.m)}</p>`,
        shuffle([{html:zhOpt(q.w,wPy(q.w)),ok:true},...q.o.map(w=>({html:zhOpt(w,wPy(w))}))]),
        ()=>`<p>${sayBtn(l.h)}<span class="hz">${esc(l.h)}</span><br><small class="rpy">${esc(l.p)}</small></p>`,ans,next,'h2words');
    }else if(q.k==='xep')xep(box,L.slice(q.from,q.from+q.n),who,ans,next);
  }
  function finish(){
    const pct=Math.round(c/Q.length*100);
    record(d.id,pct,2+c*2,'Hội thoại '+TAG,`${d.t} · đúng ${c}/${Q.length}`);
    root.innerHTML=`<button class="back" type="button" id="hb">← ${esc(d.t)}</button><h2 class="sect">Kết quả · ${esc(d.t)}</h2>
      <div class="note">Đúng <b>${c}/${Q.length}</b> câu (${pct}%). ${c===Q.length?'Rất tốt!':'Nghe lại hội thoại rồi làm lại để nhớ chắc hơn.'}</div>
      <div class="row l"><button class="btn primary" type="button" id="hag">Làm lại</button><button class="btn" type="button" id="hrole">Đóng vai</button><button class="btn" type="button" id="hhome">Hội thoại khác</button></div>`;
    $('#hb').onclick=()=>hkOpen(root,d); $('#hag').onclick=()=>hkPractice(root,d); $('#hrole').onclick=()=>hkRole(root,d,'A'); $('#hhome').onclick=()=>hkHome(root);
  }
  show();
}
/* sắp xếp: chạm lần lượt các câu theo đúng thứ tự */
function xep(box,lines,who,onAns,next){
  let order; do{order=shuffle(lines.map((_,i)=>i))}while(order.every((v,i)=>v===i));
  const picked=[];
  const txt=i=>`<b class="h2who">${esc(who[lines[i].who])}</b> <span class="hz">${esc(lines[i].h)}</span>`;
  function draw(){
    const full=picked.length===lines.length, ok=full&&picked.every((v,i)=>v===i);
    box.innerHTML=`<div class="qitem ${full?(ok?'right':'wrong'):''}"><span class="qnum">Sắp xếp lượt lời</span><div class="qtext">Chạm các câu theo đúng thứ tự trong hội thoại.</div>
      <ol class="h2pick">${picked.map(i=>`<li>${txt(i)}</li>`).join('')}</ol>
      ${full?'':`<div class="opts one">${order.filter(i=>!picked.includes(i)).map(i=>`<button class="opt" type="button" data-i="${i}"><span class="htx">${txt(i)}<small class="rpy">${esc(lines[i].p)}</small></span></button>`).join('')}</div>
      ${picked.length?'<button class="btn sm" type="button" id="xr">Chọn lại</button>':''}`}
      <div class="qexp" aria-live="polite">${full?`${verdict(ok)} ${ok?'':`Thứ tự đúng:<ol class="h2pick">${lines.map((l,i)=>`<li>${txt(i)}<br><small>${esc(l.m)}</small></li>`).join('')}</ol>`}<div class="row l"><button class="btn primary" type="button" data-next>Tiếp</button></div>`:''}</div></div>`;
    $$('[data-i]',box).forEach(b=>b.onclick=()=>{picked.push(+b.dataset.i);draw()});
    const r=$('#xr',box); if(r)r.onclick=()=>{picked.length=0;draw()};
    if(full){onAns(ok);const n=$('[data-next]',box);n.onclick=next;n.focus({preventScroll:true})}
  }
  draw();
}

/* ---- đóng vai ---- */
function micNote(){
  if(!A.SR)return `<div class="note warn">${A.speech.errorHelp('unsupported')} Bạn vẫn luyện được: tự đọc to câu của mình rồi bấm "Câu tiếp".</div>`;
  return A.speech.consentNeeded()?A.speech.consentHTML():A.speech.DISCLAIMER;
}
/* nghe một lần: trạng thái rõ ràng, khóa cuộn trang khi đang nghe (iPhone), có nút dừng */
async function hear(stat,stopBtn){
  if(A.speech.consentNeeded()){stat.textContent='Hãy bấm "Đồng ý, dùng micro" ở phía trên trước.';return null}
  stop(); document.body.classList.add('h2rec'); stat.className='h2stat on'; stat.textContent='Đang nghe… hãy nói câu của bạn.';
  if(stopBtn){stopBtn.hidden=false;stopBtn.onclick=()=>{try{A.stopListen()}catch(e){}stat.textContent='Đang xử lý…'}}
  try{const alts=await A.listen();stat.className='h2stat';stat.textContent=alts.length?'Xong. Xem phần đối chiếu bên dưới.':'Không nhận được câu nào. Hãy thử lại.';return alts}
  catch(e){stat.className='h2stat';stat.innerHTML=esc(A.speech.errorHelp(e&&e.message));return null}
  finally{document.body.classList.remove('h2rec');if(stopBtn)stopBtn.hidden=true}
}
function hkRole(root,d,me){
  view(); const ks=Object.keys(d.who), other=ks[(ks.indexOf(me)+1)%ks.length], L=d.L; let i=0, hide=false, started=false;
  root.innerHTML=`<button class="back" type="button" id="hb">← ${esc(d.t)}</button><h2 class="sect">Đóng vai ${esc(d.who[me])}</h2>
    <p class="lead">Web đọc lời của ${ks.filter(k=>k!==me).map(k=>esc(d.who[k])).join(', ')}. Đến lượt bạn, hãy nói câu của ${esc(d.who[me])}${A.SR?'. Web hiện chữ nhận diện được để bạn tự đối chiếu (không phải chấm phát âm).':'.'}</p>
    ${micNote()}
    <div class="row l h2ctl">${rateSel('rrate')}<label class="rtog"><input type="checkbox" id="rhide"> Ẩn câu của tôi (thử nhớ)</label><button class="btn sm" type="button" id="rsw">Đổi sang vai ${esc(d.who[other])}</button></div>
    <div class="rtext h2dlg showvi" id="rtx"></div><div id="rbox" class="h2card"><p>Bấm "Bắt đầu" để nghe câu đầu tiên.</p><div class="row l"><button class="btn primary" type="button" id="rgo">Bắt đầu</button></div></div>`;
  A.speech.bindConsent(()=>{const n=$('#rbox');if(n&&!started)hkRole(root,d,me);else{const t=$('#rstat');if(t)t.textContent='Đã bật micro. Bấm "Nói" khi đến lượt bạn.'}});
  bindRate('rrate');
  $('#hb').onclick=()=>hkOpen(root,d); $('#rsw').onclick=()=>hkRole(root,d,other);
  $('#rhide').onchange=e=>{hide=e.target.checked;if(started)turn()};
  const tx=$('#rtx'), box=$('#rbox');
  const past=()=>{tx.innerHTML=L.slice(0,i).map((l,k)=>lineHTML(l,k,d.who)).join('');$$('[data-l]',tx).forEach(b=>b.onclick=()=>{stop();speak(L[+b.dataset.l].h,rate(),b)})};
  async function step(){
    past();
    if(i>=L.length){
      box.innerHTML=`<p><b>Xong vai ${esc(d.who[me])}.</b> Bạn có thể đổi vai hoặc làm bài luyện.</p><div class="row l"><button class="btn primary" type="button" id="rsw2">Đổi vai</button><button class="btn" type="button" id="rex">Làm bài luyện</button></div>`;
      $('#rsw2').onclick=()=>hkRole(root,d,other); $('#rex').onclick=()=>hkPractice(root,d); return;
    }
    const l=L[i];
    if(l.who!==me){
      box.innerHTML=`<p class="h2stat">${esc(d.who[l.who])} đang nói…</p>${lineHTML(l,i,d.who)}`;
      const me2=++run; await speak(l.h,rate()); if(me2!==run)return; await wait(300); if(me2!==run)return;
      i++; return step();
    }
    turn();
  }
  function turn(){
    const l=L[i];
    box.innerHTML=`<p class="qnum">Lượt của bạn · câu ${i+1}/${L.length}</p>
      <div class="h2mine">${hide?`<p class="meta">Câu đã ẩn. Nghĩa: <b>${esc(l.m)}</b></p>`:`<div class="hz big">${A.tap(l.raw)}</div><div class="rpy">${esc(l.p)}</div><div class="rvi" style="display:block">${esc(l.m)}</div>`}</div>
      <div class="row l"><button class="btn sm" type="button" id="rlis">${ICON.spk} Nghe mẫu</button>${A.SR?`<button class="btn primary sm" type="button" id="rsay">${ICON.mic} Nói</button><button class="btn sm" type="button" id="rstop" hidden>Dừng nghe</button>`:''}
      <button class="btn sm" type="button" id="rnext">Câu tiếp →</button></div><p class="h2stat" id="rstat" aria-live="polite">${A.SR?'Sẵn sàng.':'Tự đọc to câu này rồi bấm "Câu tiếp".'}</p><div id="rfb"></div>`;
    $('#rlis').onclick=e=>{stop();speak(l.h,rate(),e.currentTarget)};
    $('#rnext').onclick=()=>{stop();i++;step()};
    const say=$('#rsay'); if(say)say.onclick=async()=>{
      say.disabled=true; const alts=await hear($('#rstat'),$('#rstop')); say.disabled=false; say.innerHTML=`${ICON.mic} Nói lại`;
      if(alts){$('#rfb').innerHTML=A.speech.feedbackHTML(l.h,l.tokens,alts);A.speech.credit('h'+LV+'vai',d.id+':'+me+':'+i,'Đóng vai '+TAG,d.t)}
    };
  }
  $('#rgo').onclick=()=>{started=true;step()};
}

/* =================== ĐỌC HIỂU =================== */
const LVN=['','Dễ','Vừa','Khó hơn'];
const KQ={mc:'Chọn đáp án',ds:'Đúng hay sai',dien:'Điền thông tin',y:'Ý chính',sl:'Suy luận'};
const minutes=r=>Math.max(1,Math.round(r.n/45));
const gname=k=>(G.find(g=>g.k===k)||{}).name||'';
function docHome(root){
  view(); const o=st(); const g=G.find(x=>x.k===o['dg'+K])?o['dg'+K]:'';
  const list=g?RL.filter(r=>r.g===g):RL;
  root.innerHTML=head('dochieu','Đọc hiểu',`Đoạn văn ${NCH} chữ chia theo chủ đề. Bật hoặc tắt pinyin và bản dịch, chạm từ để xem nghĩa, đánh dấu từ mới, nghe đoạn văn, rồi trả lời câu hỏi có giải thích và câu căn cứ.`)
    +summary(RL,'doc'+K)
    +`<nav class="tabs" id="dgs"><button class="tab ${g?'':'on'}" type="button" data-g="">Tất cả <small>${RL.length}</small></button>${G.map(x=>`<button class="tab ${x.k===g?'on':''}" type="button" data-g="${x.k}">${esc(x.name)} <small>${RL.filter(r=>r.g===x.k).length}</small></button>`).join('')}</nav>
    <div class="dlist">${list.map(r=>card(r,`${esc(gname(r.g))} · ${LVN[r.lv]} · ${r.n} chữ · khoảng ${minutes(r)} phút`)).join('')}</div>`;
  $$('#dgs .tab').forEach(b=>b.onclick=()=>{o['dg'+K]=b.dataset.g;save();docHome(root)});
  bindHome(root,RL,'doc'+K,docOpen);
}
function docOpen(root,r){
  view(); const o=st(); o['doc'+K]=r.id; o.at['doc'+K]=Date.now(); save(); let mark=false;
  const Q=r.qs.map(q=>q.k==='ds'?{...q,opts:[{t:'Đúng',ok:q.a===true},{t:'Sai',ok:q.a===false}]}:{...q,opts:shuffle(q.o.map((t,i)=>({t,ok:i===0})))});
  const ans=new Array(Q.length).fill(null);
  root.innerHTML=`<button class="back" type="button" id="db">← Tất cả bài đọc</button>
  <div class="rdhead"><h2 class="sect"><span class="hz">${esc(r.hz)}</span> ${esc(r.t)}</h2>
    <div class="h2info"><span>${esc(gname(r.g))}</span><span>Chủ đề: ${esc(r.chu)}</span><span>Độ khó: ${LVN[r.lv]}</span><span>${r.n} chữ Hán</span><span>Đọc khoảng ${minutes(r)} phút</span></div>
    <div class="row l h2ctl"><button class="btn sm" type="button" id="dall">${ICON.play} Nghe cả đoạn</button><button class="btn sm" type="button" id="dstop">Dừng</button>${rateSel('drate')}
      <label class="rtog"><input type="checkbox" id="dpy" ${o.dpy?'checked':''}> Pinyin</label><label class="rtog"><input type="checkbox" id="dvi" ${o.dvi?'checked':''}> Dịch</label>
      <label class="rtog"><input type="checkbox" id="dmk"> Đánh dấu từ mới</label></div></div>
  <div class="rtext" id="dtext">${r.L.map((l,i)=>lineHTML(l,i)).join('')}</div>
  <p class="meta" id="dhint">Chạm vào một từ để xem nghĩa. Bật "Đánh dấu từ mới" rồi chạm từ để đánh dấu hoặc bỏ đánh dấu.</p>
  <div id="dmarks"></div>
  <div class="sec"><h3>Câu hỏi (${Q.length})</h3><div class="qlist">${Q.map((q,i)=>`<div id="dq${i}"></div>`).join('')}</div><div id="dres"></div></div>`;
  const tx=$('#dtext'), hl=hlIn(tx);
  const tog=()=>{root.classList.toggle('nopy',!o.dpy);tx.classList.toggle('showvi',o.dvi)}; tog();
  $('#dpy').onchange=e=>{o.dpy=e.target.checked;save();tog()}; $('#dvi').onchange=e=>{o.dvi=e.target.checked;save();tog()};
  bindRate('drate');
  $('#db').onclick=()=>docHome(root);
  $('#dall').onclick=()=>playLines(r.L,hl); $('#dstop').onclick=()=>{stop();hl(-1)};
  $$('[data-l]',tx).forEach(b=>b.onclick=()=>{const i=+b.dataset.l;run++;hl(i);const me=run;speak(r.L[i].h,rate(),b).then(()=>{if(me===run)hl(-1)})});
  /* đánh dấu từ mới: chặn bảng nghĩa khi đang bật chế độ đánh dấu */
  const marks=()=>{const nw=st().nw, here=[...new Set($$('[data-xw]',tx).map(x=>x.dataset.xw))].filter(h=>nw[h]);
    $$('[data-xw]',tx).forEach(x=>x.classList.toggle('h2nw',!!nw[x.dataset.xw]));
    $('#dmarks').innerHTML=here.length?`<p class="h2marks">Từ mới đã đánh dấu trong bài: ${here.map(h=>`<span class="xw hz" role="button" tabindex="0" data-xw="${h}">${h}</span>`).join(' ')}</p>`:''; return here};
  const onMark=e=>{if(!mark)return;const t=e.target.closest&&e.target.closest('#dtext [data-xw]');if(!t)return;e.stopPropagation();e.preventDefault();
    const nw=st().nw,h=t.dataset.xw; if(nw[h])delete nw[h];else nw[h]=1; save(); marks()};
  window.addEventListener('click',onMark,true); A.onCleanup(()=>window.removeEventListener('click',onMark,true));
  $('#dmk').onchange=e=>{mark=e.target.checked;tx.classList.toggle('h2mark',mark)};
  marks();
  const evBtn=q=>`<span class="h2evb">Căn cứ: ${q.e.map(e=>`<button class="linkbtn" type="button" data-ev="${e}">câu ${e+1}</button>`).join(', ')}</span>`;
  Q.forEach((q,i)=>{
    const box=$('#dq'+i);
    let top=`<span class="qnum">Câu ${i+1} · ${KQ[q.k]}</span>`;
    if(q.k==='ds'||q.k==='dien'){const z=q.q.split('|');top+=`<div class="qtext">${q.k==='ds'?'Câu sau đúng hay sai so với bài?':'Chọn từ điền vào chỗ trống.'}</div><div class="h2q"><span class="hz">${esc(z[0].replace(/\s+/g,'').replace('___',' ＿＿ '))}</span><small class="rpy">${esc(z[1]||'')}</small></div>`}
    else top+=`<div class="qtext">${esc(q.q)}</div>`;
    const opts=q.opts.map(x=>({ok:x.ok,html:/[㐀-鿿]/.test(x.t)&&q.k==='dien'?zhOpt(x.t,wPy(x.t)):tapMix(x.t)}));
    mc(box,top,opts,()=>`${esc(joinHz(q.x))}<br>${evBtn(q)}`,ok=>{ans[i]=ok;$$('[data-ev]',box).forEach(b=>b.onclick=()=>showEv(q.e));if(ans.every(x=>x!==null))finish()},null,q.k==='ds'?'h2two':(q.k==='dien'?'h2words':''));
  });
  function showEv(es){$$('.rline',tx).forEach((x,k)=>x.classList.toggle('ev',es.includes(k)));const f=$('#hl'+es[0]);if(f)f.scrollIntoView({block:'center',behavior:'smooth'})}
  function finish(){
    const c=ans.filter(Boolean).length, pct=Math.round(c/Q.length*100);
    record(r.id,pct,2+c*2,'Đọc hiểu '+TAG,`${r.t} · đúng ${c}/${Q.length}`);
    const wrong=ans.map((x,i)=>x?null:i+1).filter(Boolean), here=marks(), nx=RL[(RL.indexOf(r)+1)%RL.length];
    $('#dres').innerHTML=`<div class="note h2res"><b>Kết quả: ${c}/${Q.length} câu đúng (${pct}%)</b><br>Sai ${Q.length-c} câu${wrong.length?`: câu ${wrong.join(', ')}. Đọc lại phần giải thích và câu căn cứ được tô vàng trong bài.`:'. Rất tốt!'}
      ${here.length?`<br>Từ mới đã đánh dấu (${here.length}): <span class="hz">${here.join('、')}</span>`:''}</div>
      <div class="row l"><button class="btn primary" type="button" id="dag">Làm lại</button><button class="btn" type="button" id="dnx">Bài tiếp: ${esc(nx.t)}</button><button class="btn" type="button" id="dhome">Tất cả bài đọc</button></div>`;
    $('#dag').onclick=()=>docOpen(root,r); $('#dnx').onclick=()=>docOpen(root,nx); $('#dhome').onclick=()=>docHome(root);
    $('#dres').scrollIntoView({block:'nearest'});
  }
}

/* =================== SHADOWING =================== */
function sdHome(root){
  view();
  root.innerHTML=head('shadow','Shadowing',`Câu lấy từ các hội thoại và bài đọc ${TAG}. Mỗi câu đi 5 bước: nghe mẫu, nghe chậm và đọc theo, nói hoặc ghi âm, đối chiếu chữ nhận diện được, rồi luyện lại.`)
    +`<p class="note">Web <b>không chấm phát âm hay thanh điệu</b>. Phần đối chiếu chỉ so chữ mà trình duyệt nghe được với câu mẫu; hãy dùng thêm bản ghi âm để tự nghe và so với mẫu.</p>`
    +summary(SL,'sd'+K,true)+`<div class="dlist">${SL.map(s=>card(s,`Từ: ${esc(s.from.t)} · ${s.L.length} câu`,true)).join('')}</div>`;
  bindHome(root,SL,'sd'+K,sdOpen);
}
function sdOpen(root,s,at){
  view(); const o=st(); o['sd'+K]=s.id; o.at['sd'+K]=Date.now(); save();
  const sp=o.sp[s.id]=Array.isArray(o.sp[s.id])?o.sp[s.id]:[];
  let i=Math.min(at||0,s.L.length-1), busy=false;
  const CAN_REC=A.speech.CAN_REC;
  root.innerHTML=`<button class="back" type="button" id="sb">← Tất cả bài shadowing</button>
    <div class="rdhead"><h2 class="sect"><span class="hz">${esc(s.hz)}</span> ${esc(s.t)}</h2></div>
    <p class="meta">Lấy từ ${/^h\dhk-/.test(s.from.id)?'hội thoại':'bài đọc'}: ${esc(s.from.t)}</p>
    <p class="h2sit"><b>Chú ý:</b> ${tapMix(s.tip)}</p>
    ${A.SR?(A.speech.consentNeeded()?A.speech.consentHTML():''):`<div class="note warn">${A.speech.errorHelp('unsupported')}</div>`}
    <div class="row l h2ctl">${rateSel('srate')}<label class="rtog"><input type="checkbox" id="spy" ${o.py?'checked':''}> Pinyin</label><label class="rtog"><input type="checkbox" id="svi" ${o.vi?'checked':''}> Dịch</label></div>
    <div class="h2lines" id="slines" aria-label="Chọn câu"></div>
    <div id="scard"></div>
    <p class="meta" id="sprog"></p>`;
  A.speech.bindConsent(()=>sdOpen(root,s,i));
  bindRate('srate');
  const tog=()=>{root.classList.toggle('nopy',!o.py);const c=$('#scard');if(c)c.classList.toggle('showvi',o.vi)};
  $('#spy').onchange=e=>{o.py=e.target.checked;save();tog()}; $('#svi').onchange=e=>{o.vi=e.target.checked;save();tog()};
  $('#sb').onclick=()=>sdHome(root);
  function practiced(){
    if(sp.includes(i))return; sp.push(i); save();
    const pct=Math.round(sp.length/s.L.length*100);
    if(!S.best||typeof S.best!=='object')S.best={};
    if(pct>=100){record(s.id,100,4,'Shadowing '+TAG,`${s.t} · luyện đủ ${s.L.length} câu`)}
    else{S.best[s.id]=Math.max(S.best[s.id]||0,pct);save()}
    A.speech.credit('h'+LV+'sd',s.id+':'+i,'Shadowing '+TAG,s.t);
    nav();
  }
  function nav(){
    $('#slines').innerHTML=s.L.map((l,k)=>`<button type="button" data-k="${k}" class="${k===i?'on':''} ${sp.includes(k)?'done':''}" aria-label="Câu ${k+1}${sp.includes(k)?', đã luyện':''}">${k+1}</button>`).join('');
    $$('#slines [data-k]').forEach(b=>b.onclick=()=>{if(busy)return;stop();i=+b.dataset.k;draw()});
    $('#sprog').innerHTML=`Đã luyện ${sp.length}/${s.L.length} câu.${sp.length===s.L.length?' <button class="linkbtn" type="button" id="sreset">Luyện lại cả bài từ đầu</button>':''}`;
    const rs=$('#sreset'); if(rs)rs.onclick=()=>{sp.length=0;save();i=0;draw()};
  }
  function draw(){
    nav(); const l=s.L[i];
    $('#scard').innerHTML=`<div class="h2card">
      <p class="qnum">Câu ${i+1}/${s.L.length}</p>
      <div class="hz big">${A.tap(l.raw)}</div><div class="rpy">${esc(l.p)}</div><div class="rvi">${esc(l.m)}</div>
      <ol class="h2steps">
        <li><button class="btn sm" type="button" id="s1">${ICON.play} 1. Nghe mẫu</button></li>
        <li><button class="btn sm" type="button" id="s2">2. Nghe chậm, đọc theo</button></li>
        ${A.SR?`<li><button class="btn primary sm" type="button" id="s3">${ICON.mic} 3. Nói để nhận diện</button></li>`:''}
        ${CAN_REC?`<li><button class="btn sm" type="button" id="s3r">${ICON.mic} Ghi âm để tự nghe lại</button></li>`:''}
        <li><button class="btn sm" type="button" id="sstop" hidden>Dừng</button></li>
      </ol>
      <p class="h2stat" id="sstat" aria-live="polite">Sẵn sàng. Bắt đầu từ bước 1.</p>
      <div id="sfb"></div>
      <div class="row l h2nav"><button class="btn sm" type="button" id="sprev" ${i?'':'disabled'}>← Câu trước</button>
        ${sp.includes(i)?'':`<button class="btn sm" type="button" id="sself">Tôi đã đọc theo câu này</button>`}
        <button class="btn sm primary" type="button" id="snext" ${i<s.L.length-1?'':'disabled'}>Câu tiếp →</button></div>
      <p class="meta">5. Luyện lại: nghe mẫu và nói lại đến khi thấy tự tin rồi chuyển câu.</p></div>`;
    tog();
    const stat=$('#sstat'), fb=$('#sfb');
    /* đang ghi âm hoặc đang nghe nhận diện: khóa các nút phát để âm mẫu không chồng lên giọng người học */
    const lock=on=>['#s1','#s2','#smine','#smodel'].forEach(q=>{const b=$(q,root);if(b)b.disabled=on});
    $('#s1').onclick=e=>{if(busy)return;stop();speak(l.h,rate(),e.currentTarget)};
    $('#s2').onclick=e=>{if(busy)return;stop();stat.textContent='Phát chậm: hãy đọc nhỏ theo cùng lúc.';speak(l.h,+rate()<=0.6?0.45:0.6,e.currentTarget).then(()=>{stat.textContent='Xong. Thử bước 3 khi đã quen câu.'})};
    $('#sprev').onclick=()=>{if(busy)return;stop();i--;draw()};
    $('#snext').onclick=()=>{if(busy)return;stop();i++;draw()};
    const self=$('#sself'); if(self)self.onclick=()=>{practiced();draw()};
    const s3=$('#s3'); if(s3)s3.onclick=async()=>{
      if(busy)return; busy=true; s3.disabled=true; const r3=$('#s3r'); if(r3)r3.disabled=true; lock(true);
      const alts=await hear(stat,$('#sstop')); busy=false; s3.disabled=false; if(r3)r3.disabled=false; lock(false);
      if(!alts)return;
      s3.innerHTML=`${ICON.mic} Nói lại`;
      fb.innerHTML=`<p class="qnum">4. Đối chiếu</p>${A.speech.feedbackHTML(l.h,l.tokens,alts)}${extraHTML(l.h,alts)}`;
      if(alts.length)practiced(), $('#sself')&&$('#sself').remove();
    };
    const r3=$('#s3r'); if(r3)r3.onclick=async()=>{
      const sb=$('#sstop');
      if(A.speech.recording()){                       // bấm lần hai: dừng
        const u=await A.speech.recStop(); busy=false; lock(false); document.body.classList.remove('h2rec'); r3.innerHTML=`${ICON.mic} Ghi lại`; sb.hidden=true; if(s3)s3.disabled=false;
        stat.className='h2stat'; stat.textContent='Đã ghi. Nghe bản của bạn rồi nghe mẫu để tự so sánh.';
        if(u){fb.innerHTML=`<p class="qnum">4. Tự so sánh</p><div class="row l"><button class="btn sm" type="button" id="smine">${ICON.play} Nghe bản ghi của tôi</button><button class="btn sm" type="button" id="smodel">${ICON.spk} Nghe mẫu</button></div><p class="meta">Bản ghi chỉ ở trong trang này, không lưu và không gửi đi.</p>`;
          $('#smine').onclick=()=>{if(busy)return;stop();A.speech.playUrl(u)}; $('#smodel').onclick=e=>{if(busy)return;stop();speak(l.h,rate(),e.currentTarget)}; practiced(); $('#sself')&&$('#sself').remove()}
        return;
      }
      if(busy)return; stop();
      try{busy=true; if(s3)s3.disabled=true; lock(true); await A.speech.recStart(); document.body.classList.add('h2rec');
        stat.className='h2stat on'; stat.textContent='Đang ghi âm… đọc câu rồi bấm "Dừng".'; r3.innerHTML='Dừng ghi âm'; sb.hidden=false; sb.onclick=()=>r3.click()}
      catch(e){busy=false; if(s3)s3.disabled=false; lock(false); stat.className='h2stat'; stat.textContent=A.speech.errorHelp(e&&(e.code||e.name))}
    };
  }
  draw();
}
/* chữ máy nghe được nhưng không có trong câu mẫu (thừa hoặc nghe thành chữ khác) */
function extraHTML(target,alts){
  if(!alts||!alts.length)return '';
  const r=A.bestMatch(target,alts), extra=r.b.filter((c,k)=>!r.mb[k]);
  return extra.length?`<p class="sfmiss">Chữ thừa hoặc khác với câu mẫu: <span class="hz">${esc(extra.join(' '))}</span>. Có thể do máy nghe nhầm, hãy nghe lại mẫu và thử lại.</p>`:'';
}

return {hkHome,docHome,sdHome,data:{DL,RL,SL,st}};
}

/* ---------- vào trang ---------- */
const M2=make(2,window.DIALOGS2||[],window.READINGS2||[],window.DOC2_GROUPS||[],window.SHADOW2||[],'80–150');
const M3=make(3,window.DIALOGS3||[],window.READINGS3||[],window.DOC3_GROUPS||[],window.SHADOW3||[],'120–220');
const M4=make(4,window.DIALOGS4||[],window.READINGS4||[],window.DOC4_GROUPS||[],window.SHADOW4||[],'160–280');
const M5=make(5,window.DIALOGS5||[],window.READINGS5||[],window.DOC5_GROUPS||[],window.SHADOW5||[],'200–340');
const M6=make(6,window.DIALOGS6||[],window.READINGS6||[],window.DOC6_GROUPS||[],window.SHADOW6||[],'250–320');
const cur=()=>A.LEVEL===6?M6:A.LEVEL===5?M5:A.LEVEL===4?M4:A.LEVEL===3?M3:M2;
A.hk2=root=>{A.setMain(root);cur().hkHome(root)};
A.doc2=root=>{A.setMain(root);cur().docHome(root)};
A.sd2=root=>{A.setMain(root);cur().sdHome(root)};
A.luyen2=M2.data; A.luyen3=M3.data; A.luyen4=M4.data; A.luyen5=M5.data; A.luyen6=M6.data;
})();
