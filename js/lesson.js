/* ================= Luồng học theo bài: bộ điều khiển =================
   Mỗi bài là một hành trình: từ vựng → bài khóa → ngữ pháp → luyện tập (tùy chọn) → tổng kết.
   Nguồn tiến độ:
   - S.lesson[n]  = {st giai đoạn đang học, vi vị trí từ, seen {chữ:1} đã xem, mark {chữ:1 đã nhớ | 2 cần ôn}, vdone lúc học hết từ, t lúc học gần nhất}
     Chỉ giữ những gì các nơi khác chưa có. "Đã xem" và "đã đánh dấu" KHÔNG phải mức nhớ.
   - Mức nhớ: vẫn chỉ ở S.review (js/srs.js). Bài khóa, ngữ pháp, game, nghe: S.done['khoa-n'], ['gram-n'], ['match-n']… như cũ.
   Không đổi schemaVersion: thiếu S.lesson thì coi như chưa mở luồng này, số từ đã biết vẫn suy từ SRS. Gộp giữa hai máy: js/sync.js. */
(function(){
const A=window.App, {UNITS,S,save,$,$$,esc,ICON}=A, R=()=>A.srs;
const blank=()=>({st:'vocab',vi:0,seen:{},mark:{},vdone:0,t:0});
/* đọc (không ghi) */
function get(n){const l=(S.lesson||{})[n];return l&&typeof l==='object'?{...blank(),...l,seen:l.seen||{},mark:l.mark||{}}:blank()}
/* sửa và lưu */
function put(n,patch){if(!S.lesson||typeof S.lesson!=='object'||Array.isArray(S.lesson))S.lesson={};const l=get(n);Object.assign(l,patch,{t:Date.now()});S.lesson[n]=l;save();return l}
/* ẩn đầu trang, chân trang khi đang trong luồng học; rời #baihoc thì hiện lại */
function shell(on){document.body.classList.toggle('lesson-on',on)}
window.addEventListener('hashchange',()=>{if(location.hash!=='#baihoc')shell(false)});
const skipped=(n,k)=>!!(S.skipSteps||{})[`u${n}-${k}`];
const doneN=k=>(S.done||{})[k]>0;
function vocabStat(n){
  const l=get(n), ws=UNITS[n-1].words, seen=ws.filter(w=>l.seen[w.h]).length;
  return {total:ws.length,seen,known:ws.filter(w=>l.mark[w.h]===1).length,need:ws.filter(w=>l.mark[w.h]===2).length,
    none:ws.filter(w=>l.seen[w.h]&&!l.mark[w.h]).length,srs:ws.filter(w=>R().status(w.h)!=='new').length,done:!!l.vdone||ws.every(w=>R().status(w.h)!=='new')};
}
/* các giai đoạn của một bài: st = none | doing | done; opt = tùy chọn */
function stages(n){
  const v=vocabStat(n), g=A.gram?A.gram.forUnit(n).length:0, games=['match','speed','tone'].filter(k=>doneN(`${k}-${n}`)).length, lis=['lword','lsent','lorder'].filter(k=>doneN(`${k}-${n}`)).length;
  const out=[{k:'vocab',t:'Từ vựng',d:v.seen||v.done?`Đã xem ${v.seen}/${v.total} từ · đã nhớ ${v.known} · cần ôn ${v.need}`:`${v.total} từ`,st:v.done?'done':v.seen?'doing':'none'},
    {k:'khoa',t:'Bài khóa',d:`${window.KHOA[n].texts.length} bài khóa, ${window.KHOA[n].qs.length} câu hỏi`,st:doneN('khoa-'+n)?'done':skipped(n,'khoa')?'skip':get(n).ti||get(n).ks?'doing':'none'}];
  if(g)out.push({k:'gram',t:'Ngữ pháp',d:`${Object.keys(get(n).gq||{}).length&&!doneN('gram-'+n)?`${Object.keys(get(n).gq).length}/`:''}${g} điểm`,st:doneN('gram-'+n)?'done':skipped(n,'gram')?'skip':get(n).gi||Object.keys(get(n).gq||{}).length?'doing':'none'});
  out.push({k:'game',t:'Trò chơi từ vựng',d:`${games}/3 trò`,st:games===3?'done':games?'doing':'none',opt:true},
    {k:'listen',t:'Luyện nghe',d:`${lis}/3 bài`,st:lis===3?'done':lis?'doing':'none',opt:true},
    {k:'speak',t:'Luyện nói',d:'Đọc to câu mẫu',st:UNITS[n-1].sents.some(s=>(S.speak||{})[s.h]!=null)?'done':'none',opt:true});
  return out;
}
const required=n=>stages(n).filter(s=>!s.opt);
const over=s=>s.st==='done'||s.st==='skip';
const finished=n=>required(n).every(over);
const started=n=>stages(n).some(s=>s.st!=='none');
const nextStage=n=>required(n).find(s=>!over(s));
function goto(hash){if(location.hash===hash)A.route();else location.hash=hash}
/* mở một giai đoạn. Từ vựng: màn học từng từ; các phần khác: tab có sẵn ở trang Học tự do */
function openStage(n,k){
  S.unit=n;S.prev=false;
  if(['vocab','khoa','gram','end'].includes(k)){put(n,{st:k});return goto('#baihoc')}
  if(k==='speak'){S.spMode='sent';save();return goto('#noi')}
  S.tab=k; put(n,{st:k}); goto('#hoc');
}
function resume(n){const s=nextStage(n);openStage(n,s?s.k:'vocab')}

/* ---------- trang lộ trình các bài ---------- */
const ST={none:'Chưa bắt đầu',doing:'Đang học',done:'Đã hoàn thành',skip:'Đã bỏ qua'};
A.register('bai',root=>{
  A.setMain(root); const cur=Math.min(UNITS.length,Math.max(1,S.unit||1)), u=UNITS[cur-1], nx=nextStage(cur), sg=stages(cur);
  root.innerHTML=`<h2 class="sect">Học theo bài</h2><p class="lead">Mỗi bài đi theo thứ tự: từ vựng, bài khóa, ngữ pháp, rồi luyện tập. Phần tùy chọn không bắt buộc để sang bài sau.</p>
  <section class="lpcard"><p class="eyebrow">Bài ${cur} / ${UNITS.length}</p><h3 class="lpt"><span class="hz">${u.hz}</span> ${esc(u.t)}</h3>
    <ol class="lpst">${sg.map((s,i)=>`<li class="st-${s.st}"><button type="button" data-st="${s.k}"><span class="lpn" aria-hidden="true">${s.st==='done'?'✓':i+1}</span><span class="lptx"><b>${s.t}</b><small>${esc(s.d)}</small></span><span class="lpb">${s.st==='none'&&s.opt?'Tùy chọn':ST[s.st]}</span></button></li>`).join('')}</ol>
    <div class="row l"><button class="btn primary" id="lpgo">${finished(cur)?'Ôn lại bài này':started(cur)?`Tiếp tục: ${nx.t}`:'Bắt đầu bài học'}</button>${vocabStat(cur).seen?'<button class="btn" id="lpsum">Tổng kết từ vựng</button>':''}${finished(cur)&&cur<UNITS.length?`<button class="btn" id="lpnext">Sang bài ${cur+1}</button>`:''}</div></section>
  <h3 class="eyebrow" style="margin-top:26px">Tất cả bài học</h3>
  <div class="lplist">${UNITS.map(x=>{const v=vocabStat(x.n),rq=required(x.n),d=rq.filter(over).length;return `<button type="button" class="lpu ${x.n===cur?'on':''} ${d===rq.length?'ok':''}" data-u="${x.n}"><span class="hz">${x.hz}</span><span class="lptx"><b>${x.n}. ${esc(x.t)}</b><small>${d===rq.length?'Đã học xong':started(x.n)?`${v.done?'Đã học từ':`Từ ${v.seen}/${v.total}`} · ${d}/${rq.length} phần`:`${v.total} từ · chưa bắt đầu`}</small></span></button>`}).join('')}</div>`;
  $$('[data-st]',root).forEach(b=>b.onclick=()=>openStage(cur,b.dataset.st));
  $('#lpgo').onclick=()=>resume(cur);
  const sm=$('#lpsum'); if(sm)sm.onclick=()=>{A.lessonView='sum';S.unit=cur;save();goto('#baihoc')};
  const nb=$('#lpnext'); if(nb)nb.onclick=()=>{S.unit=cur+1;save();resume(cur+1)};
  /* bấm một bài: vào học ngay ở chỗ đang dở; bài đã xong thì mở lộ trình của bài đó */
  $$('[data-u]',root).forEach(b=>b.onclick=()=>{const n=+b.dataset.u;S.unit=n;save();if(finished(n)){A.route()}else resume(n)});
});
A.lesson={shell,STX:ST,get,put,stages,required,finished,started,nextStage,vocabStat,openStage,resume,goto};
})();
