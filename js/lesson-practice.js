/* ================= Luyện tập tùy chọn trong luồng học theo bài: trò chơi, nghe 4 cấp, nói, kiểm tra cuối bài =================
   Dùng lại game và bài nghe của js/hoc.js (A.hocx), câu hỏi của js/modules3.js, js/grammar.js, js/khoa.js. Không ghi mức nhớ SRS:
   trả lời sai một từ đã học chỉ đưa từ đó vào hàng ôn như mọi bài tập khác (srs.flag trong runMC).
   Kết quả: S.done['<bài tập>-n'], S.best['final-n'] (phần trăm cao nhất của bài kiểm tra cuối bài). */
(function(){
const A=window.App, {UNITS,S,save,$,$$,esc,shuffle,sample,ICON,speak,pyPlain}=A, L=A.lesson, E=()=>A.explain;
const bump=k=>{if(!S.done||typeof S.done!=='object')S.done={};S.done[k]=(S.done[k]||0)+1;save()};
const did=(k,n)=>(S.done||{})[`${k}-${n}`]>0;
const GAMES=[['match','配对','Ghép cặp','Nối chữ Hán với nghĩa tiếng Việt.'],['speed','抢答','Chọn nghĩa nhanh','10 câu bấm giờ, chọn nghĩa hoặc chữ đúng.'],['vc','认字','Nhìn nghĩa đoán chữ','Đọc nghĩa tiếng Việt, chọn chữ Hán.'],['mem','记忆','Lật thẻ ghi nhớ','Lật tìm cặp chữ và nghĩa, nhớ vị trí.'],['order','排序','Xếp từ thành câu','Nghe câu rồi xếp các từ.'],['tone','声调','Bắt thanh điệu','Chọn pinyin đúng thanh.']];
const LIS=[['lword','Cấp 1','Nghe và chọn từ','Nghe một từ, chọn chữ Hán.'],['lsent','Cấp 2','Nghe và chọn nghĩa','Nghe một câu, chọn nghĩa tiếng Việt.'],['lfill','Cấp 3','Nghe và điền từ','Nghe câu, chọn từ còn thiếu.'],['lcomp','Cấp 4','Nghe và hiểu','Nghe bài khóa, trả lời câu hỏi.']];
/* bài đã có bộ câu nghe dạng đề HSK 1 (js/data-nghe4.js): cấp 4 dùng bộ đó, bài chưa có bộ này vẫn nghe bài khóa như cũ */
const N4=n=>!!(window.NGHE4&&window.NGHE4[n]);
const lisDesc=(k,c,n)=>k==='lcomp'&&N4(n)?(n>90?'Hội thoại bốn lượt và đoạn ngắn, nghe câu hỏi rồi chọn 1 trong 4.':n>50?'Hội thoại hai hoặc bốn lượt và đoạn ngắn như đề HSK 4, nghe câu hỏi rồi chọn 1 trong 4.':n>32?'Hội thoại hai hoặc bốn lượt và đoạn ngắn như đề HSK 3, nghe câu hỏi rồi chọn.':n>22?'Câu ngắn, hội thoại hai lượt như đề HSK 2, nghe câu hỏi rồi chọn.':'Câu ngắn, hội thoại hai lượt như đề HSK 1, trả lời câu hỏi.'):c;
/* bài chưa có bài khóa (HSK 4 đang soạn): bỏ nghe cấp 4, nói một đoạn bài khóa và câu hỏi đọc, các phần khác vẫn chạy */
const coKhoa=n=>A.khoa.has(n), LISn=n=>LIS.filter(([k])=>k!=='lcomp'||N4(n)||coKhoa(n)), SPKn=n=>SPK.filter(([k])=>k!=='khoa'||coKhoa(n));
const SPK=[['word','Từ vựng của bài'],['sent','Câu ví dụ'],['khoa','Một đoạn bài khóa']];
L.PRAC={GAMES:GAMES.map(x=>x[0]),LIS:LIS.map(x=>x[0])};
const keyOf=k=>k==='order'?'lorder':k;

/* ---------- khu luyện tập ---------- */
function prac(root,n){
  A.cleanup(); S.unit=n; S.prev=false; L.put(n,{st:'prac'}); const u=A.uOf(n), best=(S.best||{})['final-'+n];
  const M=L.frame(root,{n,label:'Luyện tập (tùy chọn)',foot:`<button class="btn" id="ppath" type="button">Lộ trình bài</button><button class="btn primary" id="pend" type="button">Tổng kết bài →</button>`});
  const card=(attr,k,a,b,c,done)=>`<button type="button" class="gcard" data-${attr}="${k}"><span class="ghz">${a}</span><b>${b}</b><small>${c}</small>${done?'<em>Đã làm</em>':''}</button>`;
  M.innerHTML=`<h2 class="sect"><span class="hz">${u.hz}</span> Luyện tập bài ${A.bn(n)}</h2><p class="lead">${L.finished(n)?'Bạn đã qua phần học chính. ':''}Chọn vài bài bạn thích, không cần làm hết.</p>
    <h3 class="eyebrow">Trò chơi từ vựng</h3><div class="gmenu">${GAMES.map(([k,a,b,c])=>card('g',k,a,b,c,did(keyOf(k),n))).join('')}</div>
    <h3 class="eyebrow">Luyện nghe</h3><div class="gmenu">${LISn(n).map(([k,a,b,c])=>card('l',k,`<span class="lvl">${a}</span>`,b,lisDesc(k,c,n),did(k,n))).join('')}</div>
    <h3 class="eyebrow">Luyện nói</h3><div class="gmenu">${SPKn(n).map(([k,b])=>card('s',k,'说',b,'Nghe mẫu, ghi âm, nghe lại'+(k==='word'?', kiểm tra thanh điệu':''),did('spk'+k,n))).join('')}</div>
    <h3 class="eyebrow">Kiểm tra cuối bài</h3><div class="gmenu"><button type="button" class="gcard" data-f="1"><span class="ghz">考</span><b>Kiểm tra ngắn</b><small>${L.finalDesc(n)} của bài ${A.bn(n)}.</small>${best!=null?`<em>Tốt nhất ${best}%</em>`:''}</button></div>`;
  $('#ppath').onclick=()=>{A.cleanup();L.goto('#bai')}; $('#pend').onclick=()=>{L.goStage(n,'end')};
  const open=(label,f)=>{A.cleanup();f(L.frame(root,{n,label}),()=>prac(root,n))};
  $$('[data-g]',M).forEach(b=>b.onclick=()=>{const k=b.dataset.g;open('Trò chơi',(el,back)=>k==='vc'?vc(n,back):k==='mem'?mem(el,n,back):A.hocx.run(keyOf(k),el,back))});
  $$('[data-l]',M).forEach(b=>b.onclick=()=>{const k=b.dataset.l;open('Luyện nghe',(el,back)=>k==='lfill'?lfill(n,back):k==='lcomp'?lcomp(n,back):A.hocx.run(k,el,back))});
  $$('[data-s]',M).forEach(b=>b.onclick=()=>say(root,n,b.dataset.s,0));
  $('[data-f]',M).onclick=()=>final(root,n);
}
/* nhìn nghĩa đoán chữ */
function vc(n,back){const ws=A.uOf(n).words;A.runMC({key:'vc',title:'Nhìn nghĩa đoán chữ',rounds:sample(ws,Math.min(10,ws.length)).map(w=>A.m3.make.vc(w)),replay:()=>vc(n,back),back,backLabel:'Chọn bài khác'})}
/* lật thẻ ghi nhớ: 6 cặp */
function mem(el,n,back){
  A.cleanup(); const ws=A.sampleDistinct(A.uOf(n).words,6), T=shuffle(ws.flatMap((w,i)=>[{i,h:1,t:w.h},{i,h:0,t:w.m}])); let a=-1,lock=false,ok=0,tries=0;
  el.innerHTML=`<div class="play"><div class="phead"><button class="back" id="pback">← Thoát</button><div class="ptitle">Lật thẻ ghi nhớ</div><div class="pstats"><span>Cặp <b id="mok">0</b>/${ws.length}</span><span>Lượt <b id="mtr">0</b></span></div></div><div class="memgrid">${T.map((x,k)=>`<button type="button" class="memt" data-k="${k}" aria-label="Thẻ ${k+1} đang úp"><span></span></button>`).join('')}</div></div>`;
  $('#pback').onclick=back; const B=$$('.memt',el);
  const face=(k,on)=>{const x=T[k];B[k].classList.toggle('on',on);B[k].firstChild.innerHTML=on?(x.h?`<span class="hz">${x.t}</span>`:esc(x.t)):'';B[k].setAttribute('aria-label',on?x.t:`Thẻ ${k+1} đang úp`)};
  B.forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(lock||b.classList.contains('on'))return;face(k,true);if(T[k].h)speak(T[k].t);if(a<0){a=k;return}
    tries++;$('#mtr').textContent=tries; const p=a;a=-1;
    if(T[p].i===T[k].i){ok++;[p,k].forEach(j=>B[j].classList.add('done'));$('#mok').textContent=ok;
      if(ok===ws.length)A.addTimer(setTimeout(()=>A.showResult({title:'Lật thẻ ghi nhớ',score:Math.max(20,140-tries*6),correct:ws.length,total:tries,xp:12,replay:()=>mem(el,n,back),back,backLabel:'Chọn bài khác',bestKey:'mem-'+n}),500));return}
    lock=true;A.addTimer(setTimeout(()=>{face(p,false);face(k,false);lock=false},900))});
}
/* ---------- nghe cấp 3: điền từ ---------- */
function lfillRounds(n,max){
  const u=A.uOf(n), W=new Map(A.ALLWORDS.map(w=>[w.h,w])), own=new Set(u.words.map(w=>w.h));
  return shuffle(u.sents.filter(s=>s.tokens.length>=3&&s.tokens.length<=10)).map(s=>{
    const c=s.tokens.map((t,i)=>[t,i]).filter(([t])=>W.has(t)&&s.tokens.filter(x=>x===t).length===1), mine=c.filter(([t])=>own.has(t)); const p=(mine.length?mine:c)[Math.floor(Math.random()*(mine.length||c.length))]; if(!p)return null;
    const w=W.get(p[0]); let k=-1; const shown=s.raw.trim().split(/\s+/).map(x=>{const m=x.match(/^([^，。？！、：]*)(.*)$/);if(m[1])k++;return (m[1]&&k===p[1]?'＿＿':m[1])+m[2]}).join('');
    const ds=A.distract(w,3,'h',A.ALLWORDS.filter(x=>x.U<=n&&[...x.h].length===[...w.h].length&&!s.tokens.includes(x.h)));
    return {word:w,xs:s,cat:'nghe',prompt:`<div class="q">Nghe câu và chọn từ còn thiếu</div><div class="mid">${esc(shown)}</div>${A.listenBtns()}`,options:shuffle([w,...ds]).map(x=>({ok:x.h===w.h,w:x,html:`<span class="hz">${x.h}</span>`})),onShow:()=>A.bindListen(s.h)};
  }).filter(Boolean).slice(0,max);
}
function lfill(n,back){A.runMC({key:'lfill',title:'Nghe và điền từ',rounds:lfillRounds(n,8),replay:()=>lfill(n,back),back,backLabel:'Chọn bài khác'})}
/* ---------- nghe cấp 4 / đọc hiểu: câu hỏi bài khóa ---------- */
function khoaRounds(n,listen){
  const K=A.khoa.data[n]; if(!K)return [];
  /* mỗi câu đi kèm đúng bài khóa của nó: hiện / đọc bài khóa T rồi hỏi câu của T */
  return K.texts.flatMap(T=>T.qs.map(q=>({T,q}))).map(({T,q})=>{const ev=T.lines[q.e], right=q.o[0], os=shuffle(q.o.map((o,i)=>({...o,ok:i===0,i})));
    return {cat:listen?'nghe':'đọc',prompt:`<div class="q">${listen?`Nghe bài “${esc(T.t)}” rồi trả lời`:'Đọc rồi trả lời'}</div>${listen?A.listenBtns():`<div class="lvread">${A.khoa.isDlg(T)?T.lines.map(l=>`<div>${l.who?`<b>${l.who}:</b> `:''}<span class="hz">${esc(l.h)}</span></div>`).join(''):`<div class="hz">${esc(T.lines.map(l=>l.h).join(''))}</div>`}</div>`}<div class="mid" style="font-size:20px">${q.q.h?esc(q.q.h):''}</div><div class="q">${esc(q.q.m.replace(/^Trong bài \d+, ?/,''))}</div>`,cols:'one',
      options:os.map(o=>({ok:o.ok,html:`<span class="hz">${esc(o.h)}</span>`})),onShow:listen?()=>A.bindListen(T.lines.map(l=>l.h).join('')):null,explain:(k,ok)=>E().read(q.q,right,k>=0?os[k]:right,ev,ok||k<0,q.x)}});
}
/* ---------- nghe cấp 4 dạng đề HSK 1 / HSK 2 (js/data-nghe4.js) ----------
   mỗi câu: nghe một câu hoặc hội thoại hai lượt (tự phát một lần, bấm nghe lại / nghe chậm), rồi chọn 1 trong 3 lựa chọn (HSK 4: 1 trong 4) có pinyin */
const N4KIND={dap:'Nghe câu nói, chọn câu đáp phù hợp',hoi:'Nghe hội thoại rồi trả lời',cau:'Nghe câu nói rồi trả lời'};
const cut4=x=>{const [h,p,m]=x.split('|');return {raw:h,h:h.replace(/\s+/g,''),p:p||'',m:m||''}};
function nghe4Rounds(n){
  return window.NGHE4[n].texts.map(T=>{const ls=T.lines.map(x=>{const i=x.indexOf('|');return {who:x.slice(0,i),...cut4(x.slice(i+1))}}), q0=T.qs[0], q=cut4(q0.q), o=q0.o.map(cut4);
    const os=shuffle(o.map((x,i)=>({...x,ok:i===0,i}))), right=o[0];
    /* sau khi trả lời hiện cả lời nghe (có vai A, B) làm "câu chứa thông tin" */
    const ev={raw:ls.map(l=>(l.who?l.who+'：':'')+l.raw).join(' '),p:ls.map(l=>l.p).join(' '),m:ls.map(l=>(l.who?l.who+': ':'')+l.m).join(' ')};
    return {cat:'nghe',prompt:`<div class="q">${n>32&&T.d==='cau'?'Nghe một đoạn rồi trả lời':N4KIND[T.d]||'Nghe rồi trả lời'}</div>${A.listenBtns()}${q.h?`<div class="mid hz" style="font-size:20px">${esc(q.h)}</div><div class="meta">${esc(q.p)}</div>`:''}<div class="q">${esc(q.m)}</div>`,cols:'one',
      options:os.map(x=>({ok:x.ok,html:`<span class="hz">${esc(x.h)}</span> <small class="xp">${esc(x.p)}</small>`})),
      onShow:()=>bind4(n>N1U?[...(n>50&&T.d==='cau'?catCau(ls[0]):ls),{who:'Q',h:q.h}]:ls,n),explain:(k,ok)=>E().read(q,right,k>=0?os[k]:right,ev,ok||k<0,q0.x)}});
}
/* phát lời nghe cấp 4 gần với đề HSK 1: tốc độ riêng (mặc định 0,6 ≈ 160–170 chữ/phút với giọng Lili trên Mac, đo 10/12/2026; nút Chậm 0,45),
   hội thoại đọc từng lượt, nghỉ 0,8 giây giữa hai lượt, người B dùng giọng khác nếu máy có giọng thứ hai cùng vùng (zh-CN / zh-TW).
   Không đổi tốc độ đọc chung S.rate của các phần khác. */
const N4RATE=0.6, N4SLOW=0.45, N4GAP=800;
/* HSK 2 (bài 23 trở đi): đề đọc nhanh hơn HSK 1 (≈182 chữ/phút có tính chỗ nghỉ, đo của Fluentide trên đề mẫu) và đọc câu hỏi thành tiếng sau lời nghe.
   Đo 10/12/2026 với Lili trên Mac, câu HSK 2: 0,8 ≈ 175, 0,9 ≈ 182 chữ/phút (có nghỉ giữa lượt). Chọn 0,85 (ước tính khoảng 178, nằm giữa hai mức đo); nút Chậm 0,6 ≈ tốc độ thường của HSK 1. */
const N1U=22, N4RATE2=0.85, N4SLOW2=0.6;
const rate4=(n,slow)=>n>N1U?(slow?N4SLOW2:N4RATE2):(slow?N4SLOW:N4RATE);
let n4tok=0;
/* đoạn dài (HSK 4) đọc từng câu, nghỉ ngắn giữa các câu: giọng mạng của Chrome có thể dừng giữa chừng khi một lượt quá dài */
const catCau=l=>(l.h.match(/[^。？！]+[。？！]*/g)||[l.h]).map((h,i)=>({who:l.who,h,...(i?{gap:250}:{})}));
function voiceB(){const v=A.voices?A.voices():{main:null,all:[]}, m=v.main; if(!m)return null; const reg=x=>(x.lang||'').replace('_','-').toLowerCase().slice(0,5);
  return v.all.find(x=>x!==m&&x.name!==m.name&&reg(x)===reg(m)&&!/grandma|grandpa|rocko|shelley|sandy|reed/i.test(x.name))||null}
async function play4(ls,rate,btn){
  const tok=++n4tok, vb=voiceB();
  for(let i=0;i<ls.length;i++){
    if(tok!==n4tok||(btn&&!document.contains(btn)))return;
    await A.tts(ls[i].h,rate,btn,null,ls[i].who==='B'?vb:null);
    if(i<ls.length-1)await new Promise(r=>setTimeout(r,ls[i+1].gap||(ls[i+1].who==='Q'?N4GAP*1.5:N4GAP)));
  }
}
/* đề mô phỏng HSK 4 (js/exam-hsk4.js) dùng chung cách phát: từng lượt, có nghỉ, hai giọng nếu máy có */
A.play4={run:play4,rate:rate4,stop:()=>{n4tok++}};
function bind4(ls,n){const p=$('#play'),s=$('#slow');
  A.onCleanup(()=>{n4tok++});
  p.onclick=()=>play4(ls,rate4(n),p); s.onclick=()=>play4(ls,rate4(n,1),s);
  A.addTimer(setTimeout(()=>play4(ls,rate4(n),p),250));
}
function lcomp(n,back){A.runMC({key:'lcomp',title:'Nghe và hiểu',rounds:N4(n)?shuffle(nghe4Rounds(n)):khoaRounds(n,true),replay:()=>lcomp(n,back),back,backLabel:'Chọn bài khác'})}

/* ---------- luyện nói: mỗi màn một mục ---------- */
function items(n,k){
  const u=A.uOf(n);
  if(k==='word'){const l=L.get(n), nd=u.words.filter(w=>l.mark[w.h]===2), rest=u.words.filter(w=>l.mark[w.h]!==2);return [...nd,...shuffle(rest)].slice(0,10).map(w=>({h:w.h,p:pyPlain(w.p),m:w.m,syl:w.p.split(' '),tokens:[w.h]}))}
  if(k==='sent')return shuffle(u.sents.filter(s=>s.tokens.length>1)).slice(0,6).map(s=>({h:s.h,p:s.p,m:s.m,tokens:s.tokens,syl:[]}));
  const T=A.khoa.data[n].texts; return T[(L.get(n).sk||0)%T.length].lines.map(l=>({h:l.h,p:l.p,m:l.m,tokens:l.raw.replace(/[，。？！、：]/g,' ').trim().split(/\s+/),syl:[]}));
}
function say(root,n,k,i,list){
  const I=list||items(n,k), it=I[i]; A.cleanup(); A.onCleanup(()=>{A.tone.cancel();A.stopListen();A.tone.freeUrls()});
  const M=L.frame(root,{n,label:`Luyện nói ${i+1}/${I.length}`,pct:(i+1)/I.length*100,foot:`<button class="btn" id="spv" type="button">← <span>${i?'Trước':'Quay lại'}</span></button><button class="btn primary" id="snx" type="button">${i<I.length-1?'Tiếp theo':'Xong'} →</button>`});
  M.innerHTML=`<section class="lvword"><div class="hz lvsay1">${k==='word'?it.h:A.tap(it.h)}</div><div class="lvexp2">${esc(it.p)}</div><div class="lvmean" style="font-size:17px">${esc(it.m)}</div></section>
    <div class="lvblock" style="margin-top:14px"><div id="lvtone"></div>${A.SR&&k!=='word'?`<div class="row l" style="margin-top:8px"><button class="btn sm" id="shear" type="button">${ICON.mic} Nhận diện chữ</button><span class="meta">Máy nghe ra chữ gì, không phải chấm phát âm.</span></div><div id="sres" aria-live="polite"></div>`:''}</div>`;
  A.tone.embed($('#lvtone'),{h:it.h,syl:it.syl,key:'say-'+it.h,model:b=>k==='word'?L.sayWord({h:it.h,p:it.syl.join(' ')},b):speak(it.h,false,b),unsup:k==='word'?'':'Ghi âm rồi nghe lại để so với mẫu. Cả câu thì web không chấm thanh điệu.'});
  const hb=$('#shear'); if(hb)hb.onclick=()=>{const go=async()=>{const out=$('#sres');out.innerHTML='<span class="listening">● Đang nghe… hãy đọc to.</span>';hb.disabled=true;
      try{const alts=await A.listen();if(!out.isConnected)return;out.innerHTML=A.speech.feedbackHTML(it.h,it.tokens,alts)+A.speech.DISCLAIMER;if(alts.length){const r=A.bestMatch(it.h,alts);if(S.speak[it.h]==null||r.score>S.speak[it.h])S.speak[it.h]=r.score;save()}}
      catch(e){if(out.isConnected)out.innerHTML=`<div class="note warn">${A.speech.errorHelp(e.message)}</div>`}finally{hb.disabled=false}};
    if(A.speech.consentNeeded()){$('#sres').innerHTML=A.speech.consentHTML();A.speech.bindConsent(go)}else go()};
  $('#spv').onclick=()=>i?say(root,n,k,i-1,I):prac(root,n);
  $('#snx').onclick=()=>{if(i<I.length-1)return say(root,n,k,i+1,I);bump(`spk${k}-${n}`);if(k==='khoa')L.put(n,{sk:(L.get(n).sk||0)+1});A.addXP(4,'Luyện nói',`Bài ${A.bn(n)} · ${I.length} mục`);prac(root,n)};
}

/* ---------- kiểm tra cuối bài ---------- */
function finalRounds(n){
  const u=A.uOf(n), ws=sample(u.words,Math.min(6,u.words.length)), tag=(r,c)=>({...r,cat:c}), out=[];
  ws.slice(0,2).forEach(w=>out.push(tag(A.m3.make.cv(w),'từ vựng'))); ws.slice(2,4).forEach(w=>out.push(tag(A.m3.make.vc(w),'từ vựng')));
  const G=A.gram.forUnit(n); if(G.length){const q=shuffle(G.flatMap(x=>x.g.q.map(q=>({g:x.g,q})))).slice(0,3);A.gram.rounds(q).forEach(r=>out.push(tag(r,'ngữ pháp')))}
  ws.slice(4,6).forEach(w=>{const ds=A.distract(w,3,'h',u.words);out.push({word:w,cat:'nghe',prompt:`<div class="q">Nghe và chọn chữ đúng</div>${A.listenBtns()}`,options:shuffle([w,...ds]).map(x=>({ok:x.h===w.h,w:x,html:`<span class="hz">${x.h}</span>`})),onShow:()=>A.bindListen(w.h)})});
  out.push(...lfillRounds(n,G.length?1:3)); out.push(...shuffle(khoaRounds(n,false)).slice(0,3));
  return out;
}
function final(root,n){
  A.cleanup(); const R=finalRounds(n), by={}; let i=0;
  R.forEach(r=>{const old=r.after;r.after=ok=>{const b=by[r.cat]=by[r.cat]||[0,0];b[1]++;if(ok)b[0]++;if(old)old(ok)}});
  L.frame(root,{n,label:'Kiểm tra cuối bài'});
  A.runMC({key:'final',noBest:true,title:`Kiểm tra bài ${A.bn(n)}`,rounds:R,replay:()=>final(root,n),back:()=>prac(root,n),done:r=>{
    const pct=Math.round(r.correct/Math.max(1,r.total)*100); if(!S.best)S.best={}; S.best['final-'+n]=Math.max(S.best['final-'+n]||0,pct); bump('final-'+n); A.addXP(5+r.correct,'Kiểm tra cuối bài',`Bài ${A.bn(n)} · ${r.correct}/${r.total}`);
    const M=L.frame(root,{n,label:'Kết quả kiểm tra',pct:100,foot:'<button class="btn" id="fre" type="button">Làm lại</button><button class="btn primary" id="fend" type="button">Tổng kết bài →</button>'});
    const weak=Object.entries(by).filter(([,[a,b]])=>b&&a/b<.67).map(([c])=>c);
    M.innerHTML=`<section class="lvword"><div class="lvhz hz" style="font-size:72px">${pct>=80?'优':pct>=60?'良':'加油'}</div><h2 class="sect">Đúng ${r.correct}/${r.total} câu</h2><div class="rstats">${Object.entries(by).map(([c,[a,b]])=>`<div><b>${a}/${b}</b><small>${c}</small></div>`).join('')}</div>
      <p class="meta">${weak.length?`Nên ôn thêm: ${weak.join(', ')}.`:'Bạn nắm khá đều các phần.'} Bài kiểm tra do web soạn để tự đánh giá, không đổi mức nhớ từ.</p></section>`;
    $('#fre').onclick=()=>final(root,n); $('#fend').onclick=()=>{L.goStage(n,'end')}}});
}
L.study.prac=prac;
})();
