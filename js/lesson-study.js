/* ================= Giai đoạn bài khóa và ngữ pháp trong luồng học theo bài =================
   Dùng lại js/khoa.js (đọc, nghe, câu hỏi), A.orderGame (xếp câu), A.gram + A.runMC (bài tập ngữ pháp). Không có bộ dữ liệu riêng.
   Vị trí: S.lesson[n].ti bài khóa đang học, .ks bước (0 đọc bài khóa ti, 1 câu hỏi riêng của bài khóa ti, 2 xếp câu), .gi điểm ngữ pháp, .gq {tên thẻ:1} điểm đã làm bài tập.
   Thứ tự: đọc bài khóa 1 → câu hỏi bài khóa 1 → đọc bài khóa 2 → câu hỏi bài khóa 2 → … → xếp câu.
   Hoàn thành: S.done['khoa-n'], S.done['gram-n'] như trước. Bỏ qua: S.skipSteps['un-khoa'|'un-gram'] như Dashboard. */
(function(){
const A=window.App, {UNITS,S,save,$,$$,esc,shuffle,ICON,speak}=A, L=A.lesson;
/* khung chung: tiêu đề, thanh tiến độ, vùng nội dung, hàng nút */
function frame(root,{n,label,pct,foot}){
  root.innerHTML=`<div class="lv"><header class="lvtop"><button class="btn sm" id="lvx" type="button" aria-label="Thoát, lưu vị trí đang học">✕ Thoát</button><div class="lvpg"><span>Bài ${A.bn(n)} · ${label}</span>${pct!=null?`<div class="lvbar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`:''}</div></header>
    <div class="lvbody" id="lvbody"></div>${foot?`<footer class="lvnav"><div class="lvgo">${foot}</div></footer>`:''}</div>`;
  window.scrollTo(0,0); if('speechSynthesis' in window)speechSynthesis.cancel(); if(A.stopSyllable)A.stopSyllable(); L.shell(true);
  $('#lvx').onclick=()=>{A.cleanup();L.goto('#bai')};
  const b=$('#lvbody'); A.setMain(b); return b;
}
const bump=k=>{if(!S.done||typeof S.done!=='object')S.done={};S.done[k]=(S.done[k]||0)+1;save()};
const skip=(n,k)=>L.skipStages(n,[k]);
const askSkip=(t,f)=>L.confirmBox(`Bỏ qua ${t}?`,'<p class="meta">Phần này sẽ ghi “Đã bỏ qua”, không tính hoàn thành. Bạn quay lại học bất cứ lúc nào.</p>','Bỏ qua',f);

/* ---------- bài khóa ---------- */
function khoa(root,n){
  A.cleanup(); const l=L.get(n), K=A.khoa.data[n], T=K.texts.length, ks=l.ks||0;
  if(ks===2)return khoaOrder(root,n);
  const ti=Math.min(l.ti||0,T-1);
  if(ks===1)return khoaQuiz(root,n,ti);
  L.put(n,{st:'khoa',ti,ks:0});
  const hasQ=K.texts[ti].qs.length>0, last=ti===T-1;
  const M=frame(root,{n,label:`Bài khóa ${ti+1}/${T}`,pct:(2*ti+1)/(2*T+1)*100,
    foot:`<button class="btn" id="kpv" type="button">← <span>${ti?'Bài khóa trước':'Từ vựng'}</span></button><button class="btn primary" id="knx" type="button">${hasQ?`Câu hỏi bài khóa ${ti+1}`:last?'Tiếp: xếp câu':'Bài khóa tiếp theo'} →</button>`});
  A.khoa.render(M,n,{flow:'text',t:ti});
  $('#kpv').onclick=()=>{if(ti){L.put(n,{ti:ti-1,ks:0});khoa(root,n)}else{A.cleanup();L.openStage(n,'vocab')}};
  $('#knx').onclick=()=>{L.put(n,hasQ?{ks:1}:last?{ks:2}:{ti:ti+1,ks:0});khoa(root,n)};
}
/* câu hỏi riêng của bài khóa ti (chỉ hỏi về bài khóa đó) */
function khoaQuiz(root,n,ti){
  A.cleanup(); const T=A.khoa.data[n].texts.length, last=ti===T-1;
  L.put(n,{st:'khoa',ti,ks:1});
  const M=frame(root,{n,label:`Câu hỏi bài khóa ${ti+1}/${T}`,pct:(2*ti+2)/(2*T+1)*100,foot:`<button class="btn" id="kpv" type="button">← <span>Đọc lại</span></button><button class="btn" id="kskip" type="button">Bỏ qua</button><button class="btn primary" id="knx" type="button" disabled>${last?'Tiếp: xếp câu':'Bài khóa tiếp theo'} →</button>`});
  A.khoa.render(M,n,{flow:'quiz',t:ti,onDone:()=>{const b=$('#knx');if(b){b.disabled=false;b.focus({preventScroll:true})}}});
  $('#kpv').onclick=()=>{L.put(n,{ks:0});khoa(root,n)};
  $('#kskip').onclick=()=>askSkip('kiểm tra bài khóa',()=>{skip(n,'khoa');L.put(n,{ks:0,ti:0});after(root,n,'khoa')});
  $('#knx').onclick=()=>{if(last){L.put(n,{ks:2});khoaOrder(root,n)}else{L.put(n,{ti:ti+1,ks:0});khoa(root,n)}};
}
/* xếp 2 câu lấy từ chính bài khóa */
function khoaOrder(root,n){
  A.cleanup(); const seen=new Set(), P=A.khoa.data[n].texts.flatMap(t=>t.lines).map(x=>({...A.mkSent(x.raw,x.p,x.m,n)}))
    .filter(s=>s.tokens.length>=3&&s.tokens.length<=8&&(s.raw.match(/[。？！]/g)||[]).length===1&&!seen.has(s.h)&&seen.add(s.h));
  const end=()=>{L.put(n,{ks:0,ti:0});after(root,n,'khoa')};
  if(!P.length)return end();
  frame(root,{n,label:'Xếp câu trong bài khóa',pct:96,foot:'<button class="btn" id="kskip" type="button">Bỏ qua xếp câu</button>'});
  $('#kskip').onclick=end;
  A.orderGame(shuffle(P).slice(0,2),'Xếp câu',{back:()=>{const t=A.khoa.data[n].texts.length-1;L.put(n,{ti:t,ks:1});khoaQuiz(root,n,t)},replay:()=>khoaOrder(root,n),listenMode:false,onFinish:end});
}

/* ---------- ngữ pháp: mỗi màn một điểm ---------- */
function gram(root,n){
  A.cleanup(); const G=A.gram.forUnit(n); if(!G.length)return after(root,n,'gram');
  const l=L.get(n), gi=Math.min(l.gi||0,G.length-1), x=G[gi], g=x.g, d=g.det||{}, did=(l.gq||{})[g.t];
  L.put(n,{st:'gram',gi});
  const E=A.explain, sec=(t,h)=>h?`<div class="lvblock"><h3>${t}</h3>${h}</div>`:'';
  const M=frame(root,{n,label:`Ngữ pháp ${gi+1}/${G.length}`,pct:(gi+(did?1:.4))/G.length*100,
    foot:`<button class="btn" id="gpv" type="button">← <span>${gi?'Điểm trước':'Bài khóa'}</span></button><button class="btn" id="gskip" type="button">${gi<G.length-1?'Để sau':did?'Xong':'Bỏ qua'}</button><button class="btn primary" id="gq" type="button">${did?'Làm lại':'Luyện'} ${g.q.length} câu →</button>`});
  M.innerHTML=`<article class="lvgram"><div class="lvgl"><h2 class="sect">${esc(g.t)}${A.gramTag?A.gramTag(g):''}</h2><div class="lvform">${esc(g.f)}</div><p class="lvexp">${esc(g.d)}</p>${A.gramMr?A.gramMr(g):''}
    ${sec('Ví dụ',g.ex.map(([h,m])=>E.line(h,'',m)).join(''))}</div><div class="lvgl">
    ${d.l&&d.l.length?sec('Lỗi người Việt hay mắc',`<ul class="gerr">${d.l.map(([a,b,w])=>`<li><span class="no hz">${esc(a)}</span> → <span class="yes hz">${A.tap(b)}</span><br><span class="xp">${esc(E.pyOf(b))}</span><br>${esc(w)}</li>`).join('')}</ul>`):''}
    ${d.k?`<details class="lvblock"><summary><b>Cách dùng chi tiết</b></summary><dl class="lvdl"><dt>Vị trí trong câu</dt><dd>${esc(d.v)}</dd><dt>Khi nào dùng</dt><dd>${esc(d.k)}</dd><dt>Khi nào không dùng</dt><dd>${esc(d.x)}</dd><dt>Dễ nhầm với</dt><dd>${esc(d.s)}</dd></dl></details>`:''}</div></article>`;
  const step=()=>{if(gi<G.length-1){L.put(n,{gi:gi+1});gram(root,n)}else{const q=L.get(n).gq||{},m=G.filter(y=>!q[y.g.t]);if(m.length&&!((S.done||{})['gram-'+n]>0))askSkip(`${m.length} điểm ngữ pháp chưa luyện`,finishGram);else finishGram()}};
  function finishGram(){const q=L.get(n).gq||{};if(G.every(y=>q[y.g.t]))bump('gram-'+n);else if(!((S.done||{})['gram-'+n]>0))skip(n,'gram');L.put(n,{gi:0});after(root,n,'gram')}
  $('#gpv').onclick=()=>{if(gi){L.put(n,{gi:gi-1});gram(root,n)}else{A.cleanup();L.openStage(n,'khoa')}};
  $('#gskip').onclick=step;
  $('#gq').onclick=()=>{
    const B=frame(root,{n,label:`Ngữ pháp ${gi+1}/${G.length} · Luyện tập`,pct:(gi+.7)/G.length*100});
    A.runMC({key:'gram',noBest:true,title:g.t,rounds:A.gram.rounds(g.q.map(q=>({g,q}))),replay:()=>gram(root,n),back:()=>gram(root,n),
      done:r=>{L.put(n,{gq:{...(L.get(n).gq||{}),[g.t]:1}});A.addXP(r.correct*2+1,'Ngữ pháp',`${g.t} · đúng ${r.correct}/${r.total}`);
        A.cleanup();frame(root,{n,label:`Ngữ pháp ${gi+1}/${G.length}`,pct:(gi+1)/G.length*100,foot:`<button class="btn" id="gre" type="button">Xem lại điểm này</button><button class="btn primary" id="gn" type="button">${gi<G.length-1?'Điểm tiếp theo':'Hoàn thành ngữ pháp'} →</button>`})
          .innerHTML=`<section class="lvword"><div class="lvhz hz" style="font-size:72px">${r.correct===r.total?'好':'加油'}</div><h2 class="sect">${esc(g.t)}</h2><p>Đúng <b>${r.correct}/${r.total}</b> câu.${r.correct<r.total?' Xem lại phần lỗi hay mắc rồi làm lại nếu muốn.':''}</p></section>`;
        $('#gre').onclick=()=>gram(root,n); $('#gn').onclick=step}});
  };
}

/* ---------- sang giai đoạn kế tiếp ---------- */
function after(root,n,k){A.cleanup();if(k==='khoa'&&A.gram.forUnit(n).length)return L.openStage(n,'gram');L.openStage(n,'prac')}
/* kết thúc phần bắt buộc */
function end(root,n){
  A.cleanup(); const all=L.completed(n); if(all&&!L.get(n).fin){L.put(n,{fin:Date.now()});A.addXP(10,'Hoàn thành bài học',`Bài ${A.bn(n)}`)}
  const u=A.uOf(n), v=L.vocabStat(n), sg=L.stages(n).filter(s=>!s.last), due=A.srs.counts(u.words).dueTotal;
  const M=frame(root,{n,label:'Kết thúc bài',pct:100,foot:`<button class="btn" id="epath" type="button">Xem lộ trình bài</button>${n<A.LASTN?`<button class="btn primary" id="enx" type="button">Sang bài ${A.bn(n)+1} →</button>`:''}`});
  M.innerHTML=`<section class="lvword"><div class="lvhz hz" style="font-size:80px">${all?'优':'好'}</div><h2 class="sect">Bài ${A.bn(n)}: ${esc(u.t)}</h2><p>${all?'Bạn đã hoàn thành phần chính của bài.':`Bạn đã đi hết bài nhưng bỏ qua: ${L.required(n).filter(s=>s.st==='skip').map(s=>s.t).join(', ')}. Bài chưa tính là hoàn thành; học lại phần đó lúc nào cũng được.`}</p>
    <ul class="lvend">${sg.map(s=>`<li class="st-${s.st}"><b>${s.t}</b> <span>${s.opt&&s.st==='none'?'Tùy chọn':esc(L.STX[s.st])}</span></li>`).join('')}</ul>
    <p class="meta">Đã nhớ ${v.known}, cần ôn ${v.need} trên ${v.total} từ.${due?` Có ${due} từ của bài đang đến hạn ôn, nên ôn trước khi sang bài mới.`:v.none?` Còn ${v.none} từ chưa đánh dấu, mở Tổng kết từ vựng để đưa vào ôn tập.`:' Web sẽ nhắc ôn khi đến hạn.'}</p>
    <div class="row">${due?'<button class="btn" id="esrs" type="button">Ôn từ đến hạn</button>':''}<button class="btn" id="evoc" type="button">Tổng kết từ vựng</button><button class="btn" id="egame" type="button">Luyện tập thêm (tùy chọn)</button></div></section>`;
  $('#epath').onclick=()=>L.goto('#bai'); const nx=$('#enx'); if(nx)nx.onclick=()=>{S.unit=n+1;save();L.resume(n+1)};
  $('#evoc').onclick=()=>{A.lessonView='sum';A.route()};
  const sr=$('#esrs'); if(sr)sr.onclick=()=>{S.unit=n;S.tab='flash';S.fscope='unit';S.prev=false;save();L.goto('#hoc')};
  $('#egame').onclick=()=>L.openStage(n,'prac');
}
L.frame=frame; L.study={khoa,gram,end};
})();
