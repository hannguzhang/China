/* ================= Gõ từ theo nghĩa =================
   Nhìn nghĩa tiếng Việt và gợi ý pinyin (chữ cái đầu mỗi âm tiết, mỗi dấu _ là một chữ cái còn lại),
   gõ chữ Hán (hoặc chọn trong 4 chữ khi máy chưa có bàn phím tiếng Trung) và gõ pinyin.
   Dùng thẻ từ của cấp đang học (A.unitWords, A.ALLWORDS). Pinyin chấm không cần dấu, có dấu hoặc số thanh.
   Lưu ở S.gotu = {mode, n, sai:{chữ:[lúc sai gần nhất, lúc làm đúng gần nhất]}}. Từ có lần sai mới hơn lần đúng là "từ cần ôn".
   Điểm cao nhất mỗi bài: S.best['gotu-'+bài]. Trả lời sai một từ đã học: A.srs.flag (vào hàng ôn, không đổi mức nhớ). */
(function(){
const A=window.App, {S,save,$,$$,esc,pyHTML,pyKeys,baseSyl,toneOf,shuffle,ICON}=A;
const speak=h=>A.speak(h);   /* gọi qua A.speak để công cụ kiểm tra theo dõi được */
const TITLE='Gõ từ theo nghĩa';
const MARK=/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜńňǹ]/;
const HAN=/^[\u4e00-\u9fff]+$/;

function st(){
  const o=S.gotu=Object.assign({mode:'han',n:10,sai:{}},S.gotu||{});
  if(!o.sai||typeof o.sai!=='object')o.sai={};
  if(!['han','chon'].includes(o.mode))o.mode='han';
  if(![10,20,0].includes(+o.n))o.n=10;
  return o;
}
/* từ cần ôn của cấp đang học */
const needs=h=>{const x=st().sai[h];return Array.isArray(x)&&(+x[0]||0)>(+x[1]||0)};
const reviewWords=()=>A.ALLWORDS.filter(w=>needs(w.h));

/* gợi ý pinyin: 老师 lǎo shī → l__ s__ */
function hint(w){return w.p.split(' ').map(s=>{const b=baseSyl(s);return b?b[0]+'_'.repeat(b.length-1):''}).join(' ')}

/* chấm pinyin: 'ok' | 'tone' (đúng âm, sai thanh) | 'bad' | 'empty'; tones = người học có gõ thanh điệu */
function checkPy(w,raw){
  const u=String(raw||'').toLowerCase().normalize('NFC').replace(/[\s'’·\-]/g,'').replace(/u:/g,'v');
  if(!u)return {r:'empty'};
  const k=pyKeys(w.p), syl=w.p.split(' ');
  /* 儿化: shìr cũng chấp nhận gõ shier */
  const bases=[k.base], nums=[k.num];
  if(/儿$/.test(w.h)&&/r$/.test(baseSyl(syl[syl.length-1]))&&baseSyl(syl[syl.length-1]).length>1){
    bases.push(k.base.replace(/r$/,'er')); nums.push(k.num.replace(/r$/,'er'));
  }
  const marked=w.p.toLowerCase().replace(/[\s']/g,'');
  const plainOf=s=>baseSyl(s.replace(/[0-9]/g,''));
  if(/[0-9]/.test(u)){
    const v=u.replace(/ü/g,'v').replace(/[05]/g,'');
    if(nums.includes(v))return {r:'ok',tones:true};
    /* số thanh đặt lệch chỗ (na3r thay cho nar3): đúng âm và đúng dãy thanh thì vẫn tính đúng */
    const seq=syl.map(toneOf).filter(Boolean).join('');
    if(bases.includes(plainOf(v)))return {r:v.replace(/[^1-4]/g,'')===seq?'ok':'tone',tones:true};
    return {r:'bad'};
  }
  if(MARK.test(u)){
    const v=u.replace(/v/g,'ü');
    if(v===marked)return {r:'ok',tones:true};
    return {r:bases.includes(plainOf(v))?'tone':'bad'};
  }
  const v=u.replace(/ü/g,'v');
  return {r:bases.includes(v)?'ok':'bad'};
}
/* chấm chữ Hán: 'ok' | 'other' (một từ khác cùng nghĩa) | 'latin' (gõ chữ cái vào ô chữ Hán) | 'bad' | 'empty' */
function checkHan(w,raw){
  const v=String(raw||'').replace(/[\s，。,.!?！？]/g,'');
  if(!v)return {r:'empty'};
  if(v===w.h)return {r:'ok'};
  if(/[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/.test(v))return {r:'latin'};
  const o=A.ALL_WORDS.find(x=>x.h===v);
  if(o&&o.h!==w.h&&A.near(o,w))return {r:'other',w:o};
  return {r:'bad'};
}

/* ---------- màn chọn ---------- */
A.register('gotu',root=>{A.setMain(root);setup(root)});
function setup(root){
  A.cleanup();
  const o=st(), us=A.unitSelect(()=>setup(root)), rv=reviewWords();
  root.innerHTML=`<h2 class="sect">${TITLE}</h2>
  <p class="lead">Nhìn nghĩa tiếng Việt và gợi ý pinyin, gõ chữ Hán rồi gõ pinyin. Từ làm sai tự vào danh sách “Từ cần ôn” cho tới khi bạn làm đúng.</p>
  ${us.html}
  <div class="ctrl"><span>Chữ Hán</span><div class="seg" id="gmode"><button type="button" data-m="han" class="${o.mode==='han'?'on':''}">Tự gõ</button><button type="button" data-m="chon" class="${o.mode==='chon'?'on':''}">Chọn 1 trong 4</button></div></div>
  <div class="ctrl"><span>Số từ</span><div class="seg" id="gnum">${[[10,'10'],[20,'20'],[0,'Cả phạm vi']].map(([v,l])=>`<button type="button" data-n="${v}" class="${+o.n===v?'on':''}">${l}</button>`).join('')}</div></div>
  <div class="tgrid" style="margin-bottom:18px">
    <div class="tcard"><b>Gợi ý pinyin</b><p>Chữ cái đầu mỗi âm tiết, mỗi dấu _ là một chữ cái còn lại: <b>l__ s__</b> là laoshi (老师).</p></div>
    <div class="tcard"><b>Gõ pinyin</b><p>Không dấu, có dấu hay số thanh đều được: <b>laoshi</b>, <b>lǎoshī</b>, <b>lao3shi1</b>. Chữ ü gõ là <b>v</b>: 女 = nv. Gõ đúng cả thanh điệu được cộng điểm.</p></div>
    <div class="tcard"><b>Gõ chữ Hán</b><p>Cần bàn phím tiếng Trung (Pinyin giản thể). Máy chưa có thì chọn “Chọn 1 trong 4”. Cách cài ở cuối trang.</p></div>
  </div>
  <div class="row l"><button class="btn primary" type="button" id="gstart">${ICON.play} Bắt đầu</button>
    <button class="btn" type="button" id="greview" ${rv.length?'':'disabled'}>Ôn ${rv.length} từ cần ôn</button>
    <span class="meta">Kỷ lục bài ${A.bn(S.unit)}: ${S.best['gotu-'+S.unit]||'chưa có'}</span></div>
  ${rv.length?`<details class="gotulist"><summary>Từ cần ôn (${rv.length})</summary><p class="gotuchips">${rv.map(w=>`<span class="hz">${esc(w.h)}</span>`).join(' ')}</p></details>`:''}
  <details class="gotulist"><summary>Cài bàn phím tiếng Trung</summary>
    <p><b>iPhone/iPad:</b> Cài đặt → Cài đặt chung → Bàn phím → Bàn phím → Thêm bàn phím mới → Tiếng Trung giản thể → Bính âm (QWERTY). Khi gõ, bấm biểu tượng quả địa cầu để đổi bàn phím.</p>
    <p><b>Android:</b> Gboard → Cài đặt → Ngôn ngữ → Thêm bàn phím → Tiếng Trung (Giản thể) → Bính âm.</p>
    <p><b>Mac:</b> Cài đặt hệ thống → Bàn phím → Nguồn đầu vào → thêm “Bính âm – Giản thể”. <b>Windows:</b> Settings → Time &amp; Language → Language → Add a language → Chinese (Simplified, China); đổi bằng Windows + Space.</p></details>`;
  us.bind();
  $$('#gmode button').forEach(b=>b.onclick=()=>{st().mode=b.dataset.m;save();setup(root)});
  $$('#gnum button').forEach(b=>b.onclick=()=>{st().n=+b.dataset.n;save();setup(root)});
  $('#gstart').onclick=()=>{const pool=A.unitWords().filter(w=>HAN.test(w.h)&&w.p);const n=+st().n;play(root,n?shuffle([...pool]).slice(0,n):shuffle([...pool]),false)};
  $('#greview').onclick=()=>play(root,shuffle(reviewWords()),true);
}

/* ---------- màn chơi ---------- */
function play(root,list,review){
  A.cleanup();
  if(!list.length){root.innerHTML=`<p class="note">Chưa có từ nào trong phạm vi này.</p>`;return}
  const o=st(), choose=o.mode==='chon', pool=A.unitWords();
  let i=0, score=0, combo=0, firstOk=0, done=false;
  const missed=[];
  root.innerHTML=`<div class="play gotu">
    <div class="phead"><button class="back" type="button" id="pback">← Thoát</button><div class="ptitle">${TITLE}${review?' · ôn từ cần ôn':''}</div><div class="pstats" id="gstats"></div></div>
    <div class="prompt"><span class="q">Nghĩa tiếng Việt</span><div class="vbig" id="gmean"></div><div class="gohint" id="ghint" aria-label="Gợi ý pinyin"></div></div>
    <form class="gotuform" id="gform" autocomplete="off" novalidate>
      <div id="ghanbox"></div>
      <label class="gofield"><span>Pinyin</span><input id="gpy" placeholder="ví dụ laoshi hoặc lao3shi1" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></label>
      <div class="row l"><button class="btn primary" type="submit" id="gcheck">Kiểm tra</button><button class="btn" type="button" id="gear">${ICON.spk} Nghe gợi ý</button><button class="btn" type="button" id="gshow">Xem đáp án</button></div>
    </form>
    <div class="fb" id="gfb" role="status" aria-live="polite"></div></div>`;
  const form=$('#gform'), py=$('#gpy'), fb=$('#gfb');
  let w, tries, heard, answered, han, pick;
  const hud=()=>{$('#gstats').innerHTML=`<span>Từ <b>${Math.min(i+1,list.length)}</b>/${list.length}</span><span>Điểm <b>${score}</b></span>${combo>1?`<span class="combo">x${combo} chuỗi đúng</span>`:''}`};
  function show(){
    w=list[i]; tries=0; heard=false; answered=false; pick=null;
    $('#gmean').textContent=w.m; $('#ghint').textContent=hint(w);
    if(choose){
      const opts=shuffle([w,...A.distract(w,3,null,pool)]);
      $('#ghanbox').innerHTML=`<div class="gofield"><span>Chữ Hán</span><div class="opts gochoose" id="gopts">${opts.map(x=>`<button type="button" class="opt" data-h="${esc(x.h)}"><span class="hz">${esc(x.h)}</span></button>`).join('')}</div></div>`;
      $$('#gopts .opt').forEach(b=>b.onclick=()=>{if(answered)return;pick=b.dataset.h;$$('#gopts .opt').forEach(x=>x.classList.toggle('sel',x===b));b.classList.remove('bad');py.focus()});
      han=null;
    }else{
      $('#ghanbox').innerHTML=`<label class="gofield"><span>Chữ Hán</span><input id="ghan" class="hz" lang="zh-CN" placeholder="gõ bằng bàn phím tiếng Trung" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next"></label>`;
      han=$('#ghan');
      han.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(answered)next();else py.focus()}});
    }
    py.value=''; py.className=''; py.disabled=false;
    $('#gcheck').textContent='Kiểm tra'; $('#gshow').disabled=false; $('#gear').disabled=false;
    fb.innerHTML=''; hud();
    (han||py).focus({preventScroll:true});
  }
  /* màn nhỏ: đưa dòng báo và nút lên trên thanh menu cuối màn hình */
  const showFb=()=>{const r=fb.getBoundingClientRect(), nav=document.querySelector('#nav'), nb=nav?nav.getBoundingClientRect():null, bottom=nb&&nb.top>innerHeight/2?nb.top:innerHeight;
    if(r.bottom>bottom-8)window.scrollBy({top:r.bottom-bottom+16,behavior:'smooth'})};
  function mark(el,ok){if(!el)return;el.classList.remove('ok','bad');void el.offsetWidth;el.classList.add(ok?'ok':'bad')}
  function reveal(msg,ok){
    answered=true; py.disabled=true; if(han)han.disabled=true;
    $$('#gopts .opt').forEach(b=>{b.disabled=true;if(b.dataset.h===w.h)b.classList.add('ok')});
    $('#gshow').disabled=true; $('#gear').disabled=true;
    $('#gcheck').textContent=i+1<list.length?'Tiếp ▶':'Xem kết quả';
    fb.innerHTML=`<div class="msg">${msg}<br><b class="hz gobig">${esc(w.h)}</b> ${pyHTML(w.p)} · ${esc(w.m)}</div><button class="btn sm" type="button" id="gsay">${ICON.spk} Nghe</button>`;
    $('#gsay').onclick=()=>speak(w.h);
    if(ok)speak(w.h);
    $('#gcheck').focus({preventScroll:true}); showFb();
  }
  function wrongOnce(){
    if(tries>1)return;
    combo=0; missed.push(w);
    const x=o.sai[w.h]; o.sai[w.h]=[Date.now(),Array.isArray(x)?+x[1]||0:0];
    try{A.track&&A.track({key:'gotu'},{word:w},-1,false)}catch(e){}
    if(A.srs)A.srs.flag(w.h);
    save();
  }
  function check(){
    if(answered){next();return}
    const hv=choose?(pick?{r:pick===w.h?'ok':(()=>{const x=A.ALL_WORDS.find(z=>z.h===pick);return x&&A.near(x,w)?'other':'bad'})(),w:A.ALL_WORDS.find(z=>z.h===pick)}:{r:'empty'}):checkHan(w,han.value);
    const pv=checkPy(w,py.value);
    if(hv.r==='empty'&&pv.r==='empty'){fb.innerHTML=`<div class="msg">${choose?'Chọn chữ Hán':'Gõ chữ Hán'} và pinyin rồi bấm Kiểm tra.</div>`;(han||py).focus();return}
    tries++;
    const hOk=hv.r==='ok', pOk=pv.r==='ok';
    if(han)mark(han,hOk); else $$('#gopts .opt').forEach(b=>{if(b.dataset.h===pick&&!hOk)b.classList.add('bad')});
    mark(py,pOk);
    if(hOk&&pOk){
      if(tries===1){
        firstOk++; combo++;
        const pts=heard?5:10+(pv.tones?5:0)+Math.min(combo-1,5)*2;
        score+=pts;
        try{A.track&&A.track({key:'gotu'},{word:w},0,true)}catch(e){}
        if(o.sai[w.h]){o.sai[w.h]=[+o.sai[w.h][0]||0,Date.now()];save()}
        reveal(`<b class="ok">✔ Đúng</b> +${pts} điểm${pv.tones&&!heard?' (có cả thanh điệu)':''}`,true);
      }else reveal(`<b class="ok">✔ Đã sửa đúng</b> · từ này vẫn nằm trong “Từ cần ôn”, lần sau làm đúng ngay sẽ rời danh sách.`,true);
      hud(); return;
    }
    wrongOnce();
    const parts=[];
    if(!hOk)parts.push(hv.r==='empty'?(choose?'chưa chọn chữ Hán':'chưa gõ chữ Hán'):hv.r==='latin'?'ô chữ Hán đang có chữ cái: cần bàn phím tiếng Trung, hoặc đổi sang “Chọn 1 trong 4”':hv.r==='other'?`<span class="hz">${esc(hv.w.h)}</span> cũng gần nghĩa này, nhưng gợi ý pinyin là của từ khác`:'sai chữ Hán');
    if(!pOk)parts.push(pv.r==='empty'?'chưa gõ pinyin':pv.r==='tone'?'pinyin đúng âm nhưng sai thanh điệu (gõ không dấu cũng được)':'sai pinyin');
    fb.innerHTML=`<div class="msg"><b class="bad">✘</b> ${parts.join('; ')}. Sửa ô đỏ rồi bấm Kiểm tra, hoặc bấm “Xem đáp án”.</div>`;
    hud();
    (!hOk&&han?han:py).focus({preventScroll:true}); showFb();
  }
  function next(){
    if(done)return;
    i++; if(i<list.length){show();return}
    done=true; save();
    const uniq=[...new Map(missed.map(x=>[x.h,x])).values()];
    const extra=uniq.length?`<div class="xslips">${uniq.slice(0,8).map(x=>A.explain?A.explain.word(x,{ok:true}):`<p><b class="hz">${esc(x.h)}</b> ${pyHTML(x.p)} · ${esc(x.m)}</p>`).join('')}</div><p class="gloss" style="margin-bottom:8px">${uniq.length} từ đã vào “Từ cần ôn”.</p>`:'';
    A.showResult({title:TITLE,score,correct:firstOk,total:list.length,xp:firstOk*1.5+5,replay:()=>play(root,shuffle([...list]),review),back:()=>setup(root),backLabel:'Đổi bài / chế độ',bestKey:review?null:'gotu-'+S.unit,extra});
  }
  form.onsubmit=e=>{e.preventDefault();check()};
  $('#gear').onclick=()=>{heard=true;speak(w.h);py.focus()};
  $('#gshow').onclick=()=>{if(answered)return;tries=Math.max(tries,1);wrongOnce();reveal('<b class="bad">Đáp án</b> · từ này đã vào “Từ cần ôn”.',false);hud()};
  $('#pback').onclick=()=>{done=true;save();setup(root)};
  A.onCleanup(()=>{done=true});
  show();
}

A.gotu={hint,checkPy,checkHan,needs};
})();
