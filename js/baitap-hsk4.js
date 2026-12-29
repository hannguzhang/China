/* ================= Bài tập tổng hợp (#baitap), HSK 4 (24/12/2026), HSK 5 và HSK 6 (25/12/2026) =================
   Chỉ có khi đang học HSK 4, HSK 5 hoặc HSK 6. Dữ liệu: window.BAITAP4, BAITAP5, BAITAP6 (js/data-baitap-hsk4.js, -hsk5.js, -hsk6.js, tạo từ docs/HSK4-NGUON-BAI-TAP.txt, HSK5-…, HSK6-…).
   Đề, đáp án, giải thích: "Bài tập tổng hợp HSK4 (HSK 3.0)", "… HSK5 (HSK 3.0)", "… HSK6 (HSK 3.0)", cô Trần Mỹ Hạnh, meidaychinese.com. Phải giữ dòng ghi nguồn trên trang.
   Năm kiểu bài: nhom (khung từ, 5 câu một lượt) · chon (4 lựa chọn) · ds (Đúng/Sai) · xep (sắp xếp) · viet (gõ câu).
   Câu gõ khớp một đáp án thì tính đúng; không khớp thì người học tự so với đáp án mẫu, vì đề có thể có cách viết khác.
   Tiến độ: S.best / S.done với mã 'bt4-1'…'bt4-15', 'bt5-1'…'bt5-17', 'bt6-1'…'bt6-18' (đồng bộ lấy giá trị lớn nhất). Bài làm dở: S.h2l.bt4, S.h2l.bt5, S.h2l.bt6[mã] = {k, c, tu, sai}. */
(function(){
const A=window.App, LV=A?A.LEVEL:0, BT='bt'+LV, D=window['BAITAP'+LV]||[];
/* bài nào trong đề là loại đặc biệt: nghia nối nghĩa · cum nối động từ với danh từ · trai trái nghĩa · py pinyin · noi nối hai vế · dich dịch câu · doc đọc hiểu · khuyet đoạn văn có chỗ trống · sai chọn câu có lỗi sai (q.s là câu đã sửa) */
const LOAI={4:{nghia:[1],cum:[],trai:[2],py:[3],noi:[7],dich:[10],doc:[12,13,14],khuyet:[15]},5:{nghia:[1],cum:[2],trai:[3],py:[4],noi:[8],dich:[11],doc:[13,14,15],khuyet:[16,17]},6:{nghia:[1,3],cum:[2],trai:[],py:[4],noi:[8],sai:[10],dich:[11],doc:[13,14,15],khuyet:[16,17,18]}}[LV];
if(!A||!LOAI||!D.length)return;
const la=(b,l)=>(LOAI[l]||[]).includes(b.id);
const {S,save,$,$$,esc,ICON,speak}=A, E=A.explain;
const key=b=>BT+'-'+b.id, nDone=b=>(S.done&&+S.done[key(b)])||0, nBest=b=>(S.best&&+S.best[key(b)])||0;
const dang=()=>{if(!S.h2l||typeof S.h2l!=='object')S.h2l={};if(!S.h2l[BT]||typeof S.h2l[BT]!=='object')S.h2l[BT]={};return S.h2l[BT]};
const HANRUN=/([㐀-鿿][㐀-鿿 ，。？！、：；]*[㐀-鿿？！。]|[㐀-鿿])/;
const tapMix=t=>String(t||'').split(HANRUN).map((x,i)=>i%2?`<span class="hz">${A.tap(x.trim())}</span>`:esc(x)).join('');
/* so câu: chỉ so chữ Hán; bỏ 儿 cuối từ vì viết có hay không đều được. Mẫu [a/b/] = chọn a, b hoặc bỏ trống (giống tools/tao-bai-tap-hsk4.py, -hsk5.py) */
const chuan=s=>String(s).replace(/[^㐀-鿿]/g,'').replace(/(点|会|天|玩|事)儿/g,'$1');
const mau=p=>new RegExp('^(?:'+(p.match(/\[[^\]]*\]|[^\[]+/g)||[]).map(x=>x[0]==='['?'(?:'+x.slice(1,-1).split('/').map(chuan).join('|')+')':chuan(x)).join('')+')$');
const khop=(q,s)=>{const t=chuan(s);return !!t&&[...q.a,...(q.m||[])].some(p=>mau(p).test(t))};
const NGUON=`<p class="note btsrc">Bài tập: <b>cô Trần Mỹ Hạnh</b>, <a href="https://meidaychinese.com" target="_blank" rel="noopener">meidaychinese.com</a>, tài liệu “Bài tập tổng hợp HSK${LV} (HSK 3.0)”. Đề, đáp án và giải thích lấy từ tài liệu; phần dịch nghĩa từng câu và pinyin do web thêm.</p>`;
const verdict=ok=>ok?'<b class="h2ok">Đúng</b>':'<b class="h2no">Chưa đúng</b>';
const nextBtn=l=>`<div class="row l"><button class="btn primary" type="button" id="btnext">${l||'Tiếp'}</button></div>`;
const steps=b=>b.k==='nhom'?b.kh.map((kh,g)=>({kh,qs:b.q.filter(q=>q.g===g)})):b.q.map(q=>({qs:[q]}));
const stop=()=>{try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}try{A.speech&&A.speech.stopPlay&&A.speech.stopPlay()}catch(e){}};
/* câu hoàn chỉnh của câu điền từ */
const dien=(b,q)=>{const w=b.k==='nhom'?b.kh[q.g][q.a]:q.o[q.a];
  if(la(b,'noi')||la(b,'cum'))return q.q+w;
  if(la(b,'khuyet')){   /* câu còn chỗ trống phía sau thì dừng trước vế đó, không để lộ đáp án câu sau */
    const s=doc15(b).find(s=>s.n.includes(q.n));if(s.n[s.n.length-1]===q.n)return s.t;
    const v=s.g.split(/(?<=[，：；])/),i=v.findIndex(x=>(x.match(/\((\d+)\)/)||[])[1]>q.n),d=v.findIndex((x,j)=>j<i&&x.endsWith('；')&&v.slice(0,j+1).join('').includes(`(${q.n})`));return i>0?dienSo(b,v.slice(0,d<0?i:d+1).join('').replace(/[，：；]$/,'。')):s.t}
  return q.q.replace(/\(\s*\)/,w).replace(/[“”]/g,'')};
const dienSo=(b,s,n)=>s.replace(/\((\d+)\)/g,(m,d)=>{const q=b.q.find(x=>x.n===+d);if(!q)return m;if(n)n.push(+d);return q.o[q.a]});
/* đoạn văn có chỗ trống: từng câu, mọi chỗ trống đã điền đáp án (một câu có thể có vài chỗ trống) */
const doc15=b=>b.doc.join('').match(/[^。]+。/g).map(s=>{const n=[];return {n,g:s,t:dienSo(b,s,n)}});
const oTrong=t=>esc(t).replace(/\(\s*\)/,'<span class="btgap">＿＿</span>').replace(/“([^”]+)”/g,'“<b>$1</b>”');

function view(){A.cleanup();stop();A.onCleanup(stop);window.scrollTo(0,0)}

/* ---------- danh sách bài ---------- */
function home(root){
  view(); const st=dang(), xong=D.filter(nDone).length, tong=D.reduce((t,b)=>t+b.q.length,0), phan=[...new Set(D.map(b=>b.p))];
  const badge=b=>{const d=st[key(b)], n=steps(b).length;
    return (nDone(b)?`<span class="h2st ok">Đã làm · cao nhất ${nBest(b)}%</span>`:d?'':'<span class="h2st">Chưa làm</span>')+(d?`<span class="h2st mid">Đang làm dở · ${d.k}/${n} ${b.k==='nhom'?'khung':'câu'}</span>`:'')};
  root.innerHTML=`<h2 class="sect">Bài tập tổng hợp <small class="h2lv">HSK ${LV}</small></h2>
    <p class="lead">${D.length} bài, ${tong} câu về từ vựng, ngữ pháp và đọc hiểu của cả cấp HSK ${LV}. Chấm từng câu, có giải thích. Nghỉ giữa chừng thì lần sau làm tiếp từ câu đang dở.</p>${NGUON}
    <div class="h2sum"><span><b>${xong}/${D.length}</b> bài đã làm</span><span class="h2bar" role="img" aria-label="${xong}/${D.length} bài"><i style="width:${Math.round(xong/D.length*100)}%"></i></span></div>
    ${phan.map(p=>`<div class="sec"><h3>${esc(p)}</h3><div class="dlist">${D.filter(b=>b.p===p).map(b=>`<button class="gcard" type="button" data-bt="${b.id}"><span class="qnum">Bài ${b.id} · câu ${b.q[0].n}–${b.q[b.q.length-1].n}</span><b>${esc(b.t)}</b>${badge(b)}</button>`).join('')}</div></div>`).join('')}`;
  $$('[data-bt]',root).forEach(x=>x.onclick=()=>lam(root,D.find(b=>b.id===+x.dataset.bt)));
}

/* ---------- làm một bài ---------- */
function lam(root,b,chi){   /* chi: mảng số câu sai cần làm lại (không tính vào kết quả) */
  view(); const st=dang(), luu=!chi, SP=steps(b).filter(s=>!chi||s.qs.some(q=>chi.includes(q.n))), tong=SP.reduce((t,s)=>t+s.qs.length,0);
  const cu=luu?st[key(b)]:null; let k=0,c=0,tu=0,sai=[];
  if(cu&&cu.k>0&&cu.k<SP.length){k=cu.k;c=+cu.c||0;tu=+cu.tu||0;sai=Array.isArray(cu.sai)?cu.sai.slice():[]}
  root.innerHTML=`<button class="back" type="button" id="btb">← Tất cả bài tập</button>
    <h2 class="sect">Bài ${b.id}. ${esc(b.t)}</h2>${chi?'<p class="meta">Đang làm lại các câu sai. Lượt này không tính vào kết quả.</p>':k?`<p class="meta">Làm tiếp từ chỗ đang dở. <button class="linkbtn" type="button" id="btre">Làm lại từ đầu</button></p>`:''}
    ${b.doc?`<div class="btdoc" id="btdoc"></div>`:''}
    <div class="h2prog" role="progressbar" aria-valuemin="0" aria-valuemax="${SP.length}" aria-valuenow="0" id="btp"><i></i></div><p class="meta" id="btn"></p>
    <div id="btq" class="btq"></div><p class="meta btcre">Bài tập: cô Trần Mỹ Hạnh, meidaychinese.com</p>`;
  $('#btb').onclick=()=>home(root);
  const re=$('#btre'); if(re)re.onclick=()=>{delete st[key(b)];save();lam(root,b)};
  const box=$('#btq'), P=$('#btp'); let phim=null, moDich=false;
  A.setKey(e=>{if(phim&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||''))phim(e)});
  const daTra=new Set(la(b,'khuyet')?SP.slice(0,k).map(s=>s.qs[0].n):[]);
  function doc(){
    const el=$('#btdoc'); if(!el)return; const now=SP[k]&&SP[k].qs[0].n;
    const para=p=>!la(b,'khuyet')?A.tap(p):p.split(/(\(\d+\))/).map(x=>{const m=x.match(/^\((\d+)\)$/);if(!m)return A.tap(x);const n=+m[1],q=b.q.find(y=>y.n===n);
      return daTra.has(n)?`<b class="btfill">${esc(q.o[q.a])}</b>`:`<span class="btgap${n===now?' on':''}">＿${n}＿</span>`}).join('');
    el.innerHTML=`${b.doc.map(p=>`<p class="hz">${para(p)}</p>`).join('')}${b.g?`<p class="btgl">${b.g.map(g=>`<span><b class="hz">${esc(g[0])}</b> ${esc(g[1])}: ${esc(g[2])}</span>`).join('')}</p>`:''}
      <div class="row l">${la(b,'khuyet')&&daTra.size<b.q.length?'':`<button class="btn sm" type="button" id="btnghe">${ICON.play||ICON.spk} Nghe cả đoạn</button>`}<button class="btn sm" type="button" id="btdich" aria-expanded="${moDich}">${moDich?'Ẩn bản dịch':'Xem bản dịch'}</button></div>${moDich?`<p class="btvi">${esc(b.d)}</p>`:''}`;
    $('#btdich').onclick=()=>{moDich=!moDich;doc()};
    const n=$('#btnghe'); if(n)n.onclick=()=>speak(la(b,'khuyet')?doc15(b).map(s=>s.t).join(''):b.doc.join(''),false,n);
  }
  /* ghi kết quả của một lượt: rs = [[số câu, đúng?]] */
  function ghi(rs){
    rs.forEach(([n,ok])=>{if(ok)c++;else sai.push(n);if(la(b,'khuyet'))daTra.add(n)});
    if(luu){if(k+1<SP.length)st[key(b)]={k:k+1,c,tu,sai};else delete st[key(b)];save()}
  }
  const tiep=()=>{k++;show();const r=P.getBoundingClientRect();if(r.top<60||r.top>innerHeight*.6)P.scrollIntoView({block:'start'})};   /* về đầu câu mới, không kéo lại cả đoạn văn */
  function gan(){const n=$('#btnext');if(n){n.textContent=k+1>=SP.length?'Xem kết quả':'Tiếp';n.onclick=tiep;n.focus({preventScroll:true});if(n.getBoundingClientRect().bottom>innerHeight-70)n.scrollIntoView({block:'end',behavior:'auto'})}}
  function show(){
    phim=null; P.setAttribute('aria-valuenow',k); P.firstElementChild.style.width=Math.round(k/SP.length*100)+'%';
    if(k>=SP.length)return ket();
    const s=SP[k], q=s.qs[0]; doc();
    $('#btn').textContent=s.qs.length>1?`Câu ${q.n}–${s.qs[s.qs.length-1].n} · khung ${k+1}/${SP.length}`:`Câu ${q.n} · ${k+1}/${SP.length}`;
    ({nhom,chon,ds:chon,xep,viet})[b.k](s,q);
  }

  /* 4 lựa chọn, hoặc Đúng/Sai */
  function chon(s,q){
    const ds=b.k==='ds', O=ds?['Đúng','Sai']:q.o, han=!ds&&!la(b,'py');
    box.innerHTML=`<div class="qitem">${q.q?`<div class="qtext"><span class="hz">${oTrong(q.q)}</span></div>`:la(b,'sai')?'<div class="qtext">Câu nào sai?</div>':`<div class="qtext">Chọn từ cho chỗ trống <b>${q.n}</b> trong đoạn văn.</div>`}
      <div class="opts ${ds||Math.max(...O.map(x=>x.length))<=(han?5:12)?'h2two':'one'}">${O.map((o,i)=>`<button class="opt" type="button" data-k="${i}">${ds?'':`<kbd>${'ABCD'[i]}</kbd>`}<span class="htx${han?' hz':''}">${esc(o)}</span></button>`).join('')}</div><div class="qexp" aria-live="polite"></div></div>`;
    const it=box.firstElementChild, bs=$$('.opt',box);
    const tra=i=>{
      if(it.dataset.done)return; it.dataset.done=1; phim=null; const ok=i===q.a;
      bs.forEach((x,j)=>{x.disabled=true;if(j===q.a)x.classList.add('ok');else if(j===i)x.classList.add('bad')}); it.classList.add(ok?'right':'wrong');
      ghi([[q.n,ok]]); if(la(b,'khuyet'))doc();
      const cau=ds?q.q:la(b,'sai')?q.s:la(b,'doc')?q.q+q.o[q.a]:la(b,'py')?q.q.replace(/[“”]/g,''):dien(b,q);
      const w=!ok&&han&&!la(b,'doc')&&!la(b,'sai')&&A.wordInfo(q.o[i]);
      $('.qexp',box).innerHTML=`<p>${verdict(ok)}${ds?` · Đáp án: <b>${O[q.a]}</b>`:''}</p>${la(b,'sai')?`<p class="meta">Câu ${'ABCD'[q.a]} sai. Nói đúng là:</p>`:''}${E.line(cau,'',q.v)}${q.x?`<p class="btx">${tapMix(q.x)}</p>`:''}${w?`<p class="btx">Bạn chọn <span class="hz">${esc(q.o[i])}</span>: ${esc(w.m)}</p>`:''}${nextBtn()}`; gan();
    };
    bs.forEach(x=>x.onclick=()=>tra(+x.dataset.k));
    phim=e=>{const i=ds?'12'.indexOf(e.key):Math.max('1234'.indexOf(e.key),'abcd'.indexOf(e.key.toLowerCase()));if(e.key.length===1&&i>=0&&i<O.length){e.preventDefault();tra(i)}};
  }

  /* khung từ: chạm câu để chọn chỗ điền, chạm từ trong khung để điền */
  function nhom(s){
    const Q=s.qs, pick=Q.map(()=>-1), trong=/\(\s*\)/.test(Q[0].q), han=!la(b,'nghia'); let at=0;
    const o=(i,t)=>`<span class="btslot${t==null?'':' f'+(han?' hz':'')}">${t==null?'　':esc(t)}</span>`;
    function draw(foc){
      const du=pick.every(x=>x>=0);
      box.innerHTML=`<div class="qitem"><div class="qtext">${la(b,'nghia')?'Chọn nghĩa cho từng từ.':la(b,'cum')?'Chọn danh từ đi với từng động từ.':la(b,'trai')?'Chọn từ trái nghĩa cho từng từ.':la(b,'noi')?'Chọn vế sau cho từng vế trước.':'Điền từ trong khung vào từng câu. Mỗi từ dùng một lần.'} <small class="meta">Chạm một dòng để đổi chỗ điền.</small></div>
        <div class="btrows">${Q.map((q,i)=>{const t=pick[i]<0?null:s.kh[pick[i]];return `<button class="btrow${i===at?' on':''}" type="button" data-i="${i}" aria-pressed="${i===at}"><span class="btno">${q.n}</span><span class="hz">${trong?esc(q.q).replace(/\(\s*\)([，。？！]?)/,(m,d)=>d?`<span style="white-space:nowrap">${o(i,t)}${d}</span>`:o(i,t)):esc(q.q)+(la(b,'noi')?'':' ')+o(i,t)}</span></button>`}).join('')}</div>
        <div class="btbank${la(b,'noi')?' dai':''}" role="group" aria-label="Khung từ">${s.kh.map((t,j)=>`<button class="btn${han?' hz':''}" type="button" data-j="${j}" ${pick.includes(j)?'disabled':''}>${esc(t)}</button>`).join('')}</div>
        <div class="row l"><button class="btn primary" type="button" id="btcham" ${du?'':'disabled'}>Chấm ${Q.length} câu</button></div></div>`;
      $$('.btrow',box).forEach(x=>x.onclick=()=>{at=+x.dataset.i;pick[at]=-1;draw('.btrow.on')});
      $$('[data-j]',box).forEach(x=>x.onclick=()=>{pick[at]=+x.dataset.j;const n=pick.indexOf(-1);if(n>=0)at=n;draw(n>=0?'.btbank .btn:not(:disabled)':'#btcham')});
      $('#btcham').onclick=cham; if(foc){const f=$(foc,box);if(f)f.focus({preventScroll:true})}
    }
    function cham(){
      const R=Q.map((q,i)=>[q.n,pick[i]===q.a]), d=R.filter(r=>r[1]).length; ghi(R);
      const nghia=h=>(A.wordInfo(h)||{}).m||'', py=h=>(A.wordInfo(h)||{}).p||'';
      box.innerHTML=`<div class="qitem ${d===Q.length?'right':'wrong'}"><p aria-live="polite"><b>Đúng ${d}/${Q.length} câu</b></p><div class="btres">${Q.map((q,i)=>{const ok=R[i][1], a=s.kh[q.a], p=s.kh[pick[i]];
        const than=la(b,'nghia')?E.line(q.q,py(q.q),a):la(b,'trai')?E.line(q.q,py(q.q),nghia(q.q))+E.line(a,py(a),nghia(a)):E.line(dien(b,q),'',q.v);
        return `<div class="btr ${ok?'ok':'no'}"><p><span class="btno">${q.n}</span> ${verdict(ok)}${ok?'':` · Đáp án: <b class="${han?'hz':''}">${esc(a)}</b>, bạn chọn <span class="${han?'hz':''}">${esc(p)}</span>`}</p>${than}</div>`}).join('')}</div>${nextBtn()}</div>`; gan();
    }
    draw();
  }

  /* sắp xếp các mảnh */
  function xep(s,q){
    const pick=[];
    function draw(){
      const du=pick.length===q.o.length;
      box.innerHTML=`<div class="qitem"><div class="qtext">Chạm các từ theo đúng thứ tự để thành câu.</div>
        <div class="btline" aria-live="polite">${pick.length?pick.map((i,j)=>`<button class="btn hz" type="button" data-bo="${j}" aria-label="Bỏ ${esc(q.o[i])}">${esc(q.o[i])}</button>`).join(''):'<span class="meta">Câu của bạn hiện ở đây. Chạm vào từ đã chọn để bỏ ra.</span>'}</div>
        <div class="btbank">${q.o.map((t,i)=>`<button class="btn hz" type="button" data-i="${i}" ${pick.includes(i)?'disabled':''}>${esc(t)}</button>`).join('')}</div>
        <div class="row l"><button class="btn primary" type="button" id="btcham" ${du?'':'disabled'}>Chấm</button>${pick.length?'<button class="btn" type="button" id="btxoa">Xếp lại</button>':''}</div></div>`;
      $$('[data-i]',box).forEach(x=>x.onclick=()=>{pick.push(+x.dataset.i);draw();const f=pick.length===q.o.length?$('#btcham'):$('.btbank .btn:not(:disabled)',box);if(f)f.focus({preventScroll:true})});
      $$('[data-bo]',box).forEach(x=>x.onclick=()=>{pick.splice(+x.dataset.bo,1);draw()});
      const z=$('#btxoa'); if(z)z.onclick=()=>{pick.length=0;draw()};
      $('#btcham').onclick=()=>{const cau=pick.map(i=>q.o[i]).join(''), ok=khop(q,cau); ghi([[q.n,ok]]); xong(q,cau,ok)};
    }
    draw();
  }

  /* gõ câu */
  function viet(s,q){
    const dich=la(b,'dich');
    box.innerHTML=`<div class="qitem"><div class="qtext">${dich?esc(q.q):`<span class="hz">${esc(q.q)}</span>`}</div>
      <label class="btin"><span>${dich?'Dịch sang tiếng Trung':'Viết lại cho đúng'}</span><textarea id="btt" class="hz" rows="2" lang="zh-CN" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="${dich?'Gõ câu tiếng Trung':'Gõ câu đã sửa'}"></textarea></label>
      <p class="meta">Không tính dấu câu. Nhấn Enter để chấm.</p>
      <div class="row l"><button class="btn primary" type="button" id="btcham">Chấm</button><button class="btn" type="button" id="btxem">Xem đáp án</button></div></div>`;
    const t=$('#btt'); if(!dich)t.value=q.q;
    const cham=()=>{const v=t.value.trim();if(!chuan(v)){A.toast('Bạn chưa gõ câu tiếng Trung.');t.focus();return}
      if(!dich&&chuan(v)===chuan(q.q)){A.toast('Câu này vẫn giống câu sai của đề.');t.focus();return}
      if(khop(q,v)){ghi([[q.n,true]]);xong(q,v,true)}else tuCham(q,v)};
    t.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();cham()}};
    $('#btcham').onclick=cham; $('#btxem').onclick=()=>{ghi([[q.n,false]]);xong(q,'',false)};
    if(matchMedia('(pointer:fine)').matches)t.focus({preventScroll:true});
  }
  const dapAn=q=>q.a.map((a,i)=>E.line(a,'',i===q.a.length-1?(q.v||(la(b,'dich')?q.q:'')):'')).join('')+(q.x?`<p class="btx">${tapMix(q.x)}</p>`:'');
  /* câu gõ không khớp đáp án nào: người học tự so rồi tự chấm */
  function tuCham(q,v){
    box.innerHTML=`<div class="qitem"><p aria-live="polite"><b>Chưa khớp với đáp án mẫu.</b> Có thể vẫn đúng nếu bạn viết theo cách khác. Hãy so hai câu:</p>
      <p class="btmy">Câu của bạn: <span class="hz">${esc(v)}</span></p><div class="btans">${dapAn(q)}</div>
      <div class="row l"><button class="btn primary" type="button" id="btsai">Tôi viết sai</button><button class="btn" type="button" id="btdung">Câu của tôi cũng đúng</button></div></div>`;
    $('#btsai').onclick=()=>{ghi([[q.n,false]]);tiep()}; $('#btdung').onclick=()=>{tu++;ghi([[q.n,true]]);tiep()};
    $('#btsai').focus({preventScroll:true});
  }
  function xong(q,v,ok){
    box.innerHTML=`<div class="qitem ${ok?'right':'wrong'}"><p aria-live="polite">${v?verdict(ok):'<b>Đáp án</b>'}</p>${v?`<p class="btmy">Câu của bạn: <span class="hz">${esc(v)}</span></p>`:''}<div class="btans">${ok?'':q.a.length>1?'<p class="meta">Các cách viết đúng:</p>':''}${dapAn(q)}</div>${nextBtn()}</div>`; gan();
  }

  function ket(){
    const pct=Math.round(c/tong*100), sau=D[D.indexOf(b)+1], g=$('#btdoc'); if(g)g.remove();
    if(luu){
      if(!S.done||typeof S.done!=='object')S.done={}; if(!S.best||typeof S.best!=='object')S.best={};
      S.done[key(b)]=nDone(b)+1; S.best[key(b)]=Math.max(nBest(b),pct); A.addXP(2+c,'Bài tập HSK '+LV,`Bài ${b.id} · đúng ${c}/${tong}`); save();
    }
    $('#btn').textContent='Kết quả';
    box.innerHTML=`<div class="note">Đúng <b>${c}/${tong}</b> câu (${pct}%).${tu?` Trong đó ${tu} câu bạn tự chấm đúng.`:''} ${sai.length?`Câu sai: ${sai.join(', ')}.`:'Bạn làm đúng hết.'}</div>
      <div class="row l">${sai.length?`<button class="btn primary" type="button" id="btls">Làm lại ${b.k==='nhom'?'khung có câu sai':`${sai.length} câu sai`}</button>`:''}${sau?`<button class="btn${sai.length?'':' primary'}" type="button" id="bts">Bài ${sau.id}</button>`:''}<button class="btn" type="button" id="btl">Làm lại cả bài</button><button class="btn" type="button" id="bth">Tất cả bài tập</button></div>`;
    const ls=$('#btls'); if(ls)ls.onclick=()=>lam(root,b,sai.slice()); const n=$('#bts'); if(n)n.onclick=()=>lam(root,sau);
    $('#btl').onclick=()=>lam(root,b); $('#bth').onclick=()=>home(root); window.scrollTo(0,0);
  }
  show();
}
A.register('baitap',root=>{A.setMain(root);home(root)});
A.baitap={khop,D,dien:(b,q)=>dien(b,q)};   /* cho tools/kiem-tra-bai-tap-hsk4.js */
})();
