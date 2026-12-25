/* ================= Luồng học theo bài: bộ điều khiển =================
   Mỗi bài là một hành trình: từ vựng → bài khóa → ngữ pháp → luyện tập (tùy chọn) → tổng kết.
   Nguồn tiến độ:
   - S.lesson[n]  = {st giai đoạn đang học, vi vị trí từ, seen {chữ:1} đã xem, mark {chữ:1 đã nhớ | 2 cần ôn}, mt {chữ: lúc đánh dấu},
     vdone lúc học hết từ, t lúc có thay đổi gần nhất (chỉ mở xem thì không đổi)}
     Chỉ giữ những gì các nơi khác chưa có. "Đã xem" và "đã đánh dấu" KHÔNG phải mức nhớ.
   - Mức nhớ: vẫn chỉ ở S.review (js/srs.js). Bài khóa, ngữ pháp, game, nghe: S.done['khoa-n'], ['gram-n'], ['match-n']… như cũ.
   Không đổi schemaVersion: thiếu S.lesson thì coi như chưa mở luồng này, số từ đã biết vẫn suy từ SRS. Gộp giữa hai máy: js/sync.js. */
(function(){
const A=window.App, {UNITS,S,save,$,$$,esc,ICON}=A, R=()=>A.srs;
const blank=()=>({st:'vocab',vi:0,seen:{},mark:{},mt:{},vdone:0,t:0});
/* đọc (không ghi) */
function get(n){const l=(S.lesson||{})[n];return l&&typeof l==='object'?{...blank(),...l,seen:l.seen||{},mark:l.mark||{},mt:l.mt||{}}:blank()}
/* sửa và lưu */
function put(n,patch){if(!S.lesson||typeof S.lesson!=='object'||Array.isArray(S.lesson))S.lesson={};const l=get(n);
  /* không có gì đổi thì không ghi: mở xem trên máy có dữ liệu cũ không được coi là học gần nhất */
  if(Object.keys(patch).every(k=>JSON.stringify(l[k])===JSON.stringify(patch[k])))return l;
  Object.assign(l,patch,{t:Date.now()});S.lesson[n]=l;save();return l}
/* ẩn đầu trang, chân trang khi đang trong luồng học; rời #baihoc thì hiện lại */
function shell(on){document.body.classList.toggle('lesson-on',on);document.documentElement.classList.toggle('lesson-on',on)}
window.addEventListener('hashchange',()=>{if(location.hash!=='#baihoc')shell(false)});
const skipped=(n,k)=>!!(S.skipSteps||{})[`u${n}-${k}`];
const doneN=k=>(S.done||{})[k]>0;
function vocabStat(n){
  const l=get(n), ws=A.uOf(n).words, seen=ws.filter(w=>l.seen[w.h]).length;
  return {total:ws.length,seen,known:ws.filter(w=>l.mark[w.h]===1).length,need:ws.filter(w=>l.mark[w.h]===2).length,
    none:ws.filter(w=>l.seen[w.h]&&!l.mark[w.h]).length,srs:ws.filter(w=>R().status(w.h)!=='new').length,
    /* thẻ thêm ở B3 (w.b3) không làm bài đã học hết từ cũ trở lại "đang học"; vẫn vào SRS như từ mới */
    done:!!l.vdone||ws.every(w=>R().status(w.h)!=='new'||w.b3),moi:ws.filter(w=>w.b3&&R().status(w.h)==='new').length};
}
/* cấp của các thẻ ôn lại: "HSK 1", "HSK 1, 3" (bài HSK 4 ôn thẻ của cả ba cấp trước) */
const onLv=n=>'HSK '+[...new Set((A.uOf(n).on||[]).map(w=>w.L||1))].sort().join(', ');
/* phần có trong bài: bài chưa có bài khóa, chưa có ngữ pháp thì không ghi các phần đó */
const coKhoa=n=>!A.khoa||A.khoa.has(n), coNghe4=n=>coKhoa(n)||!!(window.NGHE4&&window.NGHE4[n]);
const finalDesc=n=>['Từ vựng',(A.gram?A.gram.forUnit(n).length:0)||coKhoa(n)?'ngữ pháp':'','nghe',coKhoa(n)?'đọc':''].filter(Boolean).join(', ');
/* các giai đoạn của một bài: st = none | doing | done; opt = tùy chọn */
function stages(n){
  const v=vocabStat(n), g=A.gram?A.gram.forUnit(n).length:0, games=['match','speed','vc','mem','lorder','tone'].filter(k=>doneN(`${k}-${n}`)).length, lis=['lword','lsent','lfill','lcomp'].filter(k=>doneN(`${k}-${n}`)).length, spk=['word','sent','khoa'].filter(k=>doneN(`spk${k}-${n}`)).length, fb=(S.best||{})['final-'+n];
  const out=[{k:'vocab',t:'Từ vựng',d:(v.seen?`Đã xem ${v.seen}/${v.total} từ · đã nhớ ${v.known} · cần ôn ${v.need}`:v.srs?`${v.srs}/${v.total} từ đã học (theo lịch ôn)`:`${v.total} từ`)+((A.uOf(n).on||[]).length?` · ôn lại ${A.uOf(n).on.length} từ ${onLv(n)}`:'')+(v.done&&v.moi?` · có ${v.moi} từ mới bổ sung`:''),st:v.done?'done':skipped(n,'vocab')?'skip':v.seen||v.srs?'doing':'none'}];
  /* bài chưa có bài khóa (bài HSK 2 đang biên soạn) thì không có bước Bài khóa, như bài không có ngữ pháp */
  if(!A.khoa||A.khoa.has(n))out.push({k:'khoa',t:'Bài khóa',d:`${A.khoa?A.khoa.kinds(n):`${window.KHOA[n].texts.length} bài khóa`}, ${A.khoa?A.khoa.nq(n):0} câu hỏi riêng`,st:doneN('khoa-'+n)?'done':skipped(n,'khoa')?'skip':get(n).ti||get(n).ks?'doing':'none'});
  if(g)out.push({k:'gram',t:'Ngữ pháp',d:`${Object.keys(get(n).gq||{}).length&&!doneN('gram-'+n)?`${Object.keys(get(n).gq).length}/`:''}${g} điểm`,st:doneN('gram-'+n)?'done':skipped(n,'gram')?'skip':get(n).gi||Object.keys(get(n).gq||{}).length?'doing':'none'});
  out.push({k:'game',t:'Trò chơi từ vựng',d:games?`Đã chơi ${games} trò`:'Chọn 2 trò bạn thích',st:games>=2?'done':games?'doing':'none',opt:true},
    {k:'listen',t:'Luyện nghe',d:`${lis}/${coNghe4(n)?4:3} cấp`,st:lis>=(coNghe4(n)?4:3)?'done':lis?'doing':'none',opt:true},
    {k:'speak',t:'Luyện nói',d:coKhoa(n)?'Từ, câu, đoạn bài khóa':'Từ, câu',st:spk||A.uOf(n).sents.some(s=>(S.speak||{})[s.h]!=null)?'done':'none',opt:true},
    {k:'final',t:'Kiểm tra cuối bài',d:fb!=null?`Tốt nhất ${fb}%`:finalDesc(n),st:doneN('final-'+n)?'done':'none',opt:true},
    {k:'end',t:'Tổng kết bài',d:get(n).fin?'Đã xem tổng kết':'Sau khi xong phần bắt buộc',st:get(n).fin?'done':'none',last:true});
  /* chưa đến lượt: phần bắt buộc đứng trước chưa xong và cũng chưa bỏ qua (kể cả phần này đang học dở) */
  let ok=true; out.forEach(s=>{s.prog=s.st!=='none'; if(!ok&&(s.st==='none'||s.st==='doing'))s.st='lock'; if(!s.opt&&!s.last&&s.st!=='done'&&s.st!=='skip')ok=false});
  /* tổng kết bài không mở được khi phần bắt buộc chưa xong, kể cả từng xem rồi */
  if(!ok)out[out.length-1].st='lock';
  return out;
}
const required=n=>stages(n).filter(s=>!s.opt&&!s.last);
const over=s=>s.st==='done'||s.st==='skip';
const finished=n=>required(n).every(over);                 // được đi tiếp: xong hoặc đã bỏ qua có xác nhận
const completed=n=>required(n).every(s=>s.st==='done');    // thật sự hoàn thành, không bỏ qua phần nào
const started=n=>stages(n).some(s=>s.prog&&s.k!=='speak');
const nextStage=n=>required(n).find(s=>!over(s));
function goto(hash){if(location.hash===hash)A.route();else location.hash=hash}
const MAIN4=['vocab','khoa','gram','end'];
/* ---------- khóa thứ tự (nguồn duy nhất; mọi lối vào đều hỏi ở đây) ----------
   Được mở khi: đã hoàn thành (mở lại), hoặc mọi phần bắt buộc đứng trước đã xong / đã bỏ qua có xác nhận.
   Phần tùy chọn (màn 'prac' hoặc game, listen, speak, final): sau phần bắt buộc, hoặc đã từng làm. 'end': chỉ khi xong hết phần bắt buộc. */
function missing(n,k){const rq=required(n), i=rq.findIndex(s=>s.k===k);return (i<0?rq:rq.slice(0,i)).filter(s=>!over(s))}
function allowed(n,k){
  const sg=stages(n);
  if(k==='prac')return finished(n)||sg.some(s=>s.opt&&s.st==='done');
  const s=sg.find(x=>x.k===k); if(!s)return false;
  return k!=='end'&&s.st==='done'||!missing(n,k).length;
}
/* giai đoạn thật sự được hiện khi muốn mở k: k nếu được phép, không thì phần bắt buộc đầu tiên còn dở */
function guard(n,k){
  if(k==='khoa'&&!required(n).some(s=>s.k==='khoa'))k='gram';
  if(k==='gram'&&!required(n).some(s=>s.k==='gram'))k='prac';
  if(allowed(n,k))return k; const s=nextStage(n); return s?s.k:'prac';
}
/* mở một giai đoạn trong màn học (#baihoc); các phần luyện tập dùng chung màn 'prac'. Trả về giai đoạn đã mở. */
function openStage(n,k){
  const want=MAIN4.includes(k)?k:'prac', ok=allowed(n,k), st=ok?want:guard(n,want);
  if(!ok&&st!==want)A.toast(`Cần học ${(stages(n).find(s=>s.k===st)||{t:'phần trước'}).t} trước`);
  S.unit=n;S.prev=false; put(n,{st}); goto('#baihoc'); return st;
}
/* chỉ đặt giai đoạn sẽ mở (trang chủ tự chuyển trang sau đó) */
function aim(n,k){S.unit=n;S.prev=false;put(n,{st:guard(n,k)})}
/* bỏ qua có xác nhận: ghi 'Đã bỏ qua' (S.skipSteps, dùng chung với Dashboard), không tính là hoàn thành, học lại lúc nào cũng được */
function skipStages(n,ks){S.skipSteps=Object.assign({},S.skipSteps,...ks.map(k=>({[`u${n}-${k}`]:1})));save()}
function confirmBox(title,html,okText,onOk,noText,onNo){
  const old=document.activeElement, d=document.createElement('div'); d.className='lcf'; d.innerHTML=`<div class="lcfb" role="dialog" aria-modal="true" aria-labelledby="lcft"><h3 id="lcft">${esc(title)}</h3><div>${html}</div><div class="row"><button class="btn primary" type="button" data-c="no">${esc(noText||'Học tiếp phần này')}</button><button class="btn" type="button" data-c="ok">${esc(okText)}</button></div></div>`;
  document.body.appendChild(d); const close=()=>{document.removeEventListener('keydown',key,true);window.removeEventListener('hashchange',close);d.remove();if(old&&old.focus)old.focus({preventScroll:true})};
  const key=e=>{e.stopPropagation();if(e.key==='Escape'){close()}else if(e.key==='Tab'){const b=$$('button',d),i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?b.length-1:1))%b.length].focus()}};
  document.addEventListener('keydown',key,true); window.addEventListener('hashchange',close);
  d.onclick=e=>{if(e.target===d)close()}; $('[data-c="no"]',d).onclick=()=>{close();if(onNo)onNo()}; $('[data-c="ok"]',d).onclick=()=>{close();onOk()}; $('[data-c="no"]',d).focus();
}
/* mở một phần từ lộ trình: phần trước còn dở thì hỏi trước khi bỏ qua */
function goStage(n,k){
  if(k==='khoa'&&!required(n).some(s=>s.k==='khoa'))k=required(n).some(s=>s.k==='gram')?'gram':'prac';
  if(allowed(n,k))return openStage(n,k);
  const miss=missing(n,k), t=(stages(n).find(s=>s.k===k)||{t:'Luyện tập'}).t, first=()=>openStage(n,miss[0].k), list=`<b>${miss.map(s=>`${esc(s.t)} (${esc(s.d)})`).join(', ')}</b>`;
  /* tổng kết: không có đường tắt, phải học hoặc bỏ qua từng phần */
  if(k==='end')return confirmBox('Chưa mở được Tổng kết bài',`<p>Còn chưa học xong: ${list}.</p><p class="meta">Tổng kết mở khi mọi phần bắt buộc đã hoàn thành hoặc bạn đã bỏ qua từng phần.</p>`,'Đóng',()=>{},`Học ${miss[0].t}`,first);
  confirmBox(`Mở ${t} khi chưa học phần trước?`,`<p>Còn chưa học xong: ${list}.</p><p class="meta">Nếu bạn đã biết, có thể bỏ qua. Phần bỏ qua ghi “Đã bỏ qua”, không tính hoàn thành, và học lại được bất cứ lúc nào. Mức nhớ từ không đổi.</p>`,`Bỏ qua và mở ${t}`,()=>{skipStages(n,miss.map(s=>s.k));openStage(n,k)},`Học ${miss[0].t} trước`,first);
}
function resume(n){const s=nextStage(n);return openStage(n,s?s.k:get(n).st==='prac'?'prac':'end')}

/* ---------- trang lộ trình các bài ---------- */
const LOCK='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const ST={none:'Chưa bắt đầu',doing:'Đang học',done:'Đã hoàn thành',skip:'Đã bỏ qua',lock:'Chưa mở'};
A.register('bai',root=>{
  A.setMain(root); const cur=A.clampU(S.unit), u=A.uOf(cur), nx=nextStage(cur), sg=stages(cur);
  root.innerHTML=`<h2 class="sect">Học theo bài</h2><p class="lead">Mỗi bài đi theo thứ tự: từ vựng, bài khóa, ngữ pháp, rồi luyện tập. Phần tùy chọn không bắt buộc để sang bài sau.</p>
  <section class="lpcard"><p class="eyebrow">Bài ${A.bn(cur)} / ${UNITS.length}</p><h3 class="lpt"><span class="hz">${u.hz}</span> ${esc(u.t)}</h3>
    <ol class="lpst">${sg.map((s,i)=>`<li class="st-${s.st}"><button type="button" data-st="${s.k}"${s.st==='lock'?' aria-disabled="true"':''}><span class="lpn" aria-hidden="true">${s.st==='done'?'✓':s.st==='skip'?'↷':s.st==='lock'?LOCK:i+1}</span><span class="lptx"><b>${s.t}</b><small>${esc(s.d)}</small></span><span class="lpb">${s.st==='none'&&s.opt?'Tùy chọn':ST[s.st]}${s.st==='lock'&&s.opt?' · tùy chọn':''}</span></button></li>`).join('')}</ol>
    <div class="row l"><button class="btn primary" id="lpgo">${finished(cur)?'Luyện tập và tổng kết':started(cur)?`Tiếp tục: ${nx.t}`:'Bắt đầu bài học'}</button>${vocabStat(cur).seen?'<button class="btn" id="lpsum">Tổng kết từ vựng</button>':''}${vocabStat(cur).srs?'<button class="btn" id="lpsrs">Ôn riêng từ vựng</button>':''}${finished(cur)&&cur<A.LASTN?`<button class="btn" id="lpnext">Sang bài ${A.bn(cur)+1}</button>`:''}</div></section>
  <h3 class="eyebrow" style="margin-top:26px">Tất cả bài học</h3>
  <div class="lplist">${UNITS.map(x=>{const v=vocabStat(x.n),rq=required(x.n),d=rq.filter(over).length;return `<button type="button" class="lpu ${x.n===cur?'on':''} ${rq.every(s=>s.st==='done')?'ok':''}" data-u="${x.n}"><span class="hz">${x.hz}</span><span class="lptx"><b>${x.k}. ${esc(x.t)}</b><small>${d===rq.length?(k=>k?`Đã qua, bỏ qua ${k} phần`:'Đã học xong')(rq.filter(s=>s.st==='skip').length):started(x.n)?`${v.done?'Đã học từ':`Từ ${Math.max(v.seen,v.srs)}/${v.total}`} · ${d}/${rq.length} phần`:`${v.total} từ · chưa bắt đầu`}</small></span></button>`}).join('')}</div>`;
  $$('[data-st]',root).forEach(b=>b.onclick=()=>goStage(cur,b.dataset.st));
  $('#lpgo').onclick=()=>resume(cur);
  const sm=$('#lpsum'); if(sm)sm.onclick=()=>{A.lessonView='sum';S.unit=cur;save();goto('#baihoc')};
  const sv=$('#lpsrs'); if(sv)sv.onclick=()=>{S.unit=cur;S.tab='flash';S.fscope='unit';S.prev=false;save();goto('#hoc')};
  const nb=$('#lpnext'); if(nb)nb.onclick=()=>{S.unit=cur+1;save();resume(cur+1)};
  /* bấm một bài: vào học ngay ở chỗ đang dở; bài đã xong thì mở lộ trình của bài đó */
  $$('[data-u]',root).forEach(b=>b.onclick=()=>{const n=+b.dataset.u;S.unit=n;save();if(finished(n)){A.route()}else resume(n)});
});
A.lesson={shell,finalDesc,onLv,STX:ST,get,put,stages,required,finished,completed,started,nextStage,vocabStat,allowed,guard,aim,openStage,goStage,skipStages,confirmBox,resume,goto};
})();
