/* ================= Kho từ · Mini quiz · Chép chính tả · Sơ đồ từ ghép =================
   Dùng hoàn toàn dữ liệu sẵn có của web (thẻ từ vựng, câu mẫu, 214 bộ thủ, hội thoại). Không có dữ liệu từ bên ngoài.
   Các bài ở đây chỉ ghi số liệu luyện tập và XP; không đổi mức nhớ SRS (sai một từ đã học thì từ đó vào hàng ôn). */
(function(){
const A=window.App, {UNITS,ALLWORDS,ALLSENTS,S,save,$,$$,esc,pyHTML,pyPlain,shuffle,sample,rand,ICON,speak,pic}=A;
const WMAP=new Map((A.KNOWN_WORDS||ALLWORDS).map(w=>[w.h,w]));
const HAN=/[㐀-鿿]/;
const bare=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();   // bỏ dấu
const squash=s=>bare(s).replace(/[^a-z]/g,'');
const toneless=s=>String(s).toLowerCase().replace(/[üǖǘǚǜ]/g,'v').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z]/g,'');
const go=r=>{if(location.hash==='#'+r)A.route();else location.hash=r};

/* =================================================================
   KHO TỪ: tra cứu mọi thẻ từ vựng
   ================================================================= */
const K={q:'',unit:0,st:'',len:0,sel:null,back:null,thi:null};
const ST={new:'Chưa học',learning:'Đang học',mastered:'Nhớ dài hạn'};
const stOf=h=>{const s=A.srs.status(h);const c=(S.review||{})[h];return s==='new'?'new':c&&c.state==='mastered'?'mastered':'learning'};
/* điểm khớp: chữ Hán > pinyin > nghĩa; 0 là không khớp */
function match(w,q){
  q=q.trim(); if(!q)return 1;
  if(HAN.test(q)){const h=q.replace(/\s+/g,'');return w.h===h?100:w.h.startsWith(h)?80:w.h.includes(h)?60:[...w.h].some(c=>h.includes(c))&&h.length>1&&h.includes(w.h)?40:0}
  const low=q.toLowerCase(), num=/[1-5]/.test(low), plain=toneless(low);
  if(num){const k=w.p.split(' ').map(x=>A.pyNum(x).replace(/5$/,'')).join(''), t=low.replace(/ü/g,'v').replace(/[^a-z1-5]/g,'').replace(/5/g,'');return k===t?95:k.startsWith(t)?70:0}
  let sc=0; const wp=toneless(w.p), dia=/[̀-ͯ]/.test(low.replace(/ü/g,'v').normalize('NFD'))||/đ/.test(low);
  if(plain){
    const toned=w.p.replace(/ /g,'').toLowerCase(), qt=low.replace(/[\s']/g,'');
    if(dia?toned===qt:wp===plain)sc=90; else if(dia?toned.startsWith(qt):wp.startsWith(plain))sc=65;
  }
  const words=x=>x.split(/[^a-zà-ỹđ]+/i).filter(Boolean), m=dia?w.m.toLowerCase():bare(w.m), qq=(dia?low:bare(low)).trim();
  if(m.split(/[,;]/).map(x=>x.replace(/\(.*?\)/g,'').trim()).includes(qq))sc=Math.max(sc,88);
  else if((' '+words(m).join(' ')+' ').includes(' '+words(qq).join(' ')+' '))sc=Math.max(sc,50);
  else if(qq.length>=2&&(' '+words(m).join(' ')).includes(' '+words(qq).join(' ')))sc=Math.max(sc,30);
  return sc;
}
/* nhóm của thẻ cho bộ chọn "Mọi từ / Từ thi / Bổ trợ / Mở rộng": bổ trợ ngữ pháp chỉ tách riêng ở HSK 1 */
const kNhom=w=>A.isThi(w)?'thi':(A.LEVEL===1&&w.boTro)?'bt':'mr';
function kFind(){
  return ALLWORDS.map((w,i)=>({w,i,s:match(w,K.q)})).filter(x=>x.s>0&&(!K.unit||x.w.U===K.unit)&&(!K.st||stOf(x.w.h)===K.st)
    &&(!K.len||(K.len===3?[...x.w.h].length>=3:[...x.w.h].length===K.len))&&(!K.thi||K.thi===kNhom(x.w))).sort((a,b)=>b.s-a.s||a.i-b.i).map(x=>x.w);
}
/* mở thẳng trang một từ từ phần khác: A.openWord('茶', 'sodo') */
A.openWord=(h,back)=>{if(!WMAP.has(h))return;K.sel=h;K.back=back||null;K.keep=1;go('tukho')};
A.register('tukho',root=>{A.setMain(root);if(!K.keep)K.sel=null;K.keep=0;K.sel?kDetail(root):kList(root)});
function kList(root){
  A.cleanup(); K.sel=null; K.back=null; if(K.thi===null)K.thi=A.thiOnly()?'thi':'';
  const nThi=ALLWORDS.filter(A.isThi).length, nBt=A.LEVEL!==1?0:ALLWORDS.filter(w=>w.boTro).length;
  root.innerHTML=`<h2 class="sect">Kho từ</h2>
  <p class="lead">Tra ${ALLWORDS.length} từ ${A.thiName}: ${nThi} từ thi theo đề cương thi HSK 2025${nBt?`, ${nBt} từ bổ trợ ngữ pháp (không tính vào từ thi)`:''} và ${ALLWORDS.length-nThi-nBt} từ mở rộng. Gõ chữ Hán, pinyin (không dấu, có dấu hoặc số thanh như ma3) hay nghĩa tiếng Việt.</p>
  <div class="ksearch"><input id="kq" type="search" class="kinput" placeholder="Ví dụ: 茶 · cha · cha2 · trà" aria-label="Tìm từ" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(K.q)}"></div>
  <div class="ctrl kctrl"><label>Bài <select id="ku"><option value="0">Tất cả</option>${UNITS.map(u=>`<option value="${u.n}" ${K.unit===u.n?'selected':''}>${A.bn(u.n)}. ${esc(u.t)}</option>`).join('')}</select></label>
    <div class="seg" id="kst">${[['','Tất cả'],['new',ST.new],['learning',ST.learning],['mastered',ST.mastered]].map(([k,l])=>`<button data-v="${k}" class="${K.st===k?'on':''}">${l}</button>`).join('')}</div>
    <div class="seg" id="kthi">${[['','Mọi từ'],['thi','Từ thi '+A.thiName],...(nBt?[['bt','Bổ trợ ngữ pháp']]:[]),['mr','Từ mở rộng']].map(([k,l])=>`<button data-v="${k}" class="${K.thi===k?'on':''}">${l}</button>`).join('')}</div>
    <div class="seg" id="kln">${[[0,'Mọi độ dài'],[1,'1 chữ'],[2,'2 chữ'],[3,'3 chữ trở lên']].map(([k,l])=>`<button data-v="${k}" class="${K.len===k?'on':''}">${l}</button>`).join('')}</div></div>
  <p class="eyebrow" id="kn" aria-live="polite"></p><div class="wgrid" id="kres"></div>`;
  const draw=()=>{const L=kFind(); $('#kn').textContent=`${L.length} từ`;
    $('#kres').innerHTML=L.length?L.map(w=>`<button class="wcard kcard" data-w="${w.h}">${pic(w.h,34)}<span class="hz">${w.h}</span>${pyHTML(w.p)}<span class="mn">${esc(w.m)}</span><span class="kst st-${stOf(w.h)}">Bài ${A.bn(w.U)} · ${ST[stOf(w.h)]}</span>${A.capTag(w)}</button>`).join(''):'<p class="note">Không có từ nào khớp. Thử gõ pinyin không dấu hoặc bỏ bớt bộ lọc.</p>'};
  let t=0; $('#kq').oninput=e=>{K.q=e.target.value;clearTimeout(t);t=setTimeout(draw,120)};
  $('#ku').onchange=e=>{K.unit=+e.target.value;draw()};
  const seg=(id,k,num)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;K[k]=num?+b.dataset.v:b.dataset.v;$$('button',$(id)).forEach(x=>x.classList.toggle('on',x===b));draw()};
  seg('#kst','st'); seg('#kln','len',true); seg('#kthi','thi');
  $('#kres').onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;K.y=window.scrollY;K.sel=b.dataset.w;kDetail(root)};
  draw();
}
function kDetail(root){
  A.cleanup(); const w=WMAP.get(K.sel), chars=[...new Set([...w.h].filter(c=>HAN.test(c)))], c=(S.review||{})[w.h];
  const exact=ALLSENTS.filter(s=>s.tokens.includes(w.h)), part=[...w.h].length===1?ALLSENTS.filter(s=>!s.tokens.includes(w.h)&&s.tokens.some(t=>t.includes(w.h))):[];
  const ex=[...exact,...part].sort((a,b)=>exact.includes(b)-exact.includes(a)||a.U-b.U).slice(0,6);
  const due=c&&c.state!=='new'&&c.dueAt?(c.dueAt<=Date.now()?'đến hạn ôn':`ôn lại ${new Date(c.dueAt).toLocaleDateString('vi-VN')}`):'';
  const meas=window.MEASURE.filter(([h,,,e])=>e.split(' · ').some(x=>x.endsWith(w.h)&&x.includes(h)&&x!==w.h&&h!==w.h));
  const back=K.back;
  root.innerHTML=`<button class="back" id="kback">← ${{sodo:'Sơ đồ từ ghép',dochieu:'Đọc hiểu',pinyin:'Bảng ghép âm',hoc:'Bài khóa'}[back]||'Kho từ'}</button>
  <div class="kdet"><div class="khead">${pic(w.h,72)}<div><div class="kbig hz">${w.h}</div>${pyHTML(w.p)}<div class="kmean">${esc(w.m)}</div>
      <p class="meta">Bài ${A.bn(w.U)}: ${esc(A.uOf(w.U).t)} · ${ST[stOf(w.h)]}${due?' · '+due:''}</p><p class="kcap">${A.capTag(w)} <span class="meta">${esc(A.capTitle(w))}</span></p></div></div>
    <div class="row l"><button class="btn sm" id="ks">${ICON.spk} Nghe</button><button class="btn sm" id="kslow">Nghe chậm</button><button class="btn sm" id="kw">Luyện viết</button><button class="btn sm" id="kl">Mở bài ${A.bn(w.U)}</button></div></div>
  <div class="sec"><h3>Chữ Hán trong từ</h3><div class="kchars">${chars.map(x=>{const r=A.radInfo&&A.radInfo(x), more=ALLWORDS.filter(v=>v.h!==w.h&&v.h.includes(x)).slice(0,8);
    return `<div class="kchar"><div class="kstroke" data-c="${x}"><span class="hz">${x}</span></div><div class="kctext"><div><b class="hz">${x}</b> ${A.charPinyin(x)?pyHTML(A.charPinyin(x)):''}</div>
      ${r&&r.rad?`<p class="meta">Bộ ${esc(r.rad.name)} <span class="hz">${r.part}</span> · ${esc(r.rad.mean)}</p>`:''}
      <button class="btn sm" data-anim="${x}">Xem thứ tự nét</button>
      ${more.length?`<p class="meta kmore">Từ cùng chữ: ${more.map(v=>`<button class="linkbtn hz" data-open="${v.h}">${v.h}</button>`).join(' ')}</p>`:''}</div></div>`}).join('')}</div></div>
  ${meas.length?`<div class="sec"><h3>Lượng từ đi kèm</h3><p>${meas.map(([h,p,u])=>`<b class="hz">${h}</b> ${esc(p)} <span class="meta">(${esc(u)})</span>`).join(' · ')}</p></div>`:''}
  <div class="sec"><h3>Câu ví dụ</h3>${ex.length?`<div class="slist">${ex.map((s,i)=>`<div class="srow"><button class="say" data-s="${i}" aria-label="Nghe câu">${ICON.spk}</button><span class="hz">${s.h.split(w.h).map(esc).join(`<mark>${w.h}</mark>`)}</span><span class="sp">${esc(s.p)}</span><span class="sm">${esc(s.m)} <span class="meta">· bài ${s.U}</span></span></div>`).join('')}</div>`:'<p class="meta">Chưa có câu ví dụ.</p>'}</div>`;
  $('#kback').onclick=()=>{if(back)return go(back);const y=K.y||0;kList(root);window.scrollTo(0,y)};
  $('#ks').onclick=e=>speak(w.h,false,e.currentTarget); $('#kslow').onclick=e=>speak(w.h,true,e.currentTarget);
  const toUnit=()=>{S.unit=w.U;S.prev=false};
  $('#kw').onclick=()=>{toUnit();A.vietPick=chars[0];save();go('viet')};
  $('#kl').onclick=()=>{toUnit();S.tab='vocab';save();go('hoc')};
  $$('[data-s]',root).forEach(b=>b.onclick=()=>speak(ex[+b.dataset.s].h,false,b));
  $$('[data-open]',root).forEach(b=>b.onclick=()=>{K.sel=b.dataset.open;kDetail(root);window.scrollTo(0,0)});
  $$('[data-anim]',root).forEach(b=>b.onclick=()=>{
    const box=$(`.kstroke[data-c="${b.dataset.anim}"]`,root);
    if(!window.HanziWriter){A.toast('Không tải được bộ vẽ nét chữ, hãy kiểm tra mạng');return}
    const css=getComputedStyle(document.documentElement), v=n=>css.getPropertyValue(n).trim();
    if(!box._w){box.innerHTML='';box._w=HanziWriter.create(box,b.dataset.anim,{width:96,height:96,padding:6,strokeColor:v('--ink'),outlineColor:v('--line'),radicalColor:v('--jade'),delayBetweenStrokes:180,
      onLoadCharDataError:()=>{box._w=null;box.innerHTML=`<span class="hz">${b.dataset.anim}</span>`;A.toast('Không tải được dữ liệu nét, hãy kiểm tra mạng')}})}
    box._w.animateCharacter();
  });
  window.scrollTo(0,0);
}

/* =================================================================
   MINI QUIZ
   ================================================================= */
/* các nghĩa riêng lẻ của một từ; hai từ "gần nghĩa" nếu trùng nghĩa hoặc nghĩa này nằm trọn trong nghĩa kia */
const near=A.near;
const shareHan=(a,b)=>[...a].some(c=>b.includes(c));
function others(w,n,pool=ALLWORDS){
  const out=[],L=[...w.h].length, ok=x=>x.h!==w.h&&x.p!==w.p&&!near(x,w)&&!shareHan(x.h,w.h)&&!out.some(o=>near(o,x)||o.h===x.h||shareHan(o.h,x.h));
  for(const x of [...shuffle(pool.filter(x=>[...x.h].length===L)),...shuffle([...pool])]){if(out.length>=n)break;if(ok(x))out.push(x)}
  return out;
}
const hz=h=>`<span class="hz">${h}</span>`;
const rev=w=>`${hz(w.h)} ${esc(pyPlain(w.p))} · ${esc(w.m)}`;
const MAKE={
  cv:w=>({word:w,prompt:`<div class="q">Từ này nghĩa là gì?</div><div class="big">${w.h}</div>`,options:shuffle([w,...others(w,3)]).map(x=>({ok:x===w,w:x,html:esc(x.m)})),reveal:rev(w),after:()=>speak(w.h)}),
  vc:w=>({word:w,prompt:`<div class="q">Chọn chữ Hán đúng nghĩa</div><div class="vbig">${esc(w.m)}</div>`,options:shuffle([w,...others(w,3)]).map(x=>({ok:x===w,w:x,html:hz(x.h)})),reveal:rev(w),after:()=>speak(w.h)}),
  tf:w=>{const yes=Math.random()<.5,x=yes?w:others(w,1)[0];
    return {word:w,prompt:`<div class="q">Chữ và nghĩa có khớp không?</div><div class="big">${w.h}</div><div class="vbig">${esc(x.m)}</div>`,xwhy:yes?`Nghĩa đưa ra “${esc(x.m)}” khớp với ${hz(w.h)}.`:`Nghĩa đưa ra “${esc(x.m)}” là của ${hz(x.h)} ${esc(pyPlain(x.p))}, không phải của ${hz(w.h)}.`,options:[{ok:yes,html:'Đúng'},{ok:!yes,html:'Sai'}],reveal:rev(w),after:()=>speak(w.h)}},
  pic:w=>({word:w,prompt:`<div class="q">Chọn từ đúng với hình</div>${pic(w.h,110)}`,options:shuffle([w,...others(w,3,A.hskPools.PICT)]).map(x=>({ok:x===w,w:x,html:hz(x.h)})),reveal:rev(w),after:()=>speak(w.h)})
};
/* điền từ: lấy từ bộ sinh câu điền của đề mô phỏng (các từ lựa chọn thuộc nhóm khác nhau nên chỉ một từ hợp) */
function fillRounds(n,inScope){
  const out=[],seen=new Set();
  for(let t=0;t<40&&out.length<n;t++)for(const q of A.hskBuild())if(q.sec==='r'&&q.part===3&&q.blank&&!seen.has(q.q.h)&&out.length<n&&inScope(q.blank.w)){
    seen.add(q.q.h); const right=q.blank.w, s=q.blank.s, ds=shuffle(q.bank.filter(x=>x.h!==right.h)).slice(0,3);
    out.push({word:right,xs:s,prompt:`<div class="q">Chọn từ điền vào chỗ trống</div><div class="mid">${esc(q.q.h)}</div><div class="q">${esc(s.m)}</div>`,
      options:shuffle([right,...ds]).map(x=>({ok:x.h===right.h,w:x,html:hz(x.h)})),reveal:`${hz(esc(s.h))} ${esc(s.p)}`,after:()=>speak(s.h)});
  }
  /* phạm vi hẹp (một bài) ít khi có từ được đề chọn làm chỗ trống: lấy thêm thẳng từ các chỗ trống hợp lệ của phạm vi,
     từ nhiễu thuộc 3 nhóm khác nhóm đáp án và không có sẵn trong câu, như bảng từ của đề */
  if(out.length<n){const FL=A.hskPools.FILL;
    for(const c of shuffle(A.hskFillCands(inScope))){if(out.length>=n)break;if(seen.has(c.s.h))continue;
      const ds=[];for(const g of shuffle(FL.filter(g=>g.k!==c.cat))){if(ds.length>=3)break;
        const d=shuffle(g.w.filter(x=>!c.s.h.includes(x.h)&&!shareHan(x.h,c.w.h)&&!ds.some(o=>shareHan(o.h,x.h))))[0];if(d)ds.push(d)}
      if(ds.length<3)continue;seen.add(c.s.h);
      let cur=0,at=0;c.s.tokens.forEach((x,k)=>{const p=c.s.h.indexOf(x,cur);if(k===c.i)at=p;cur=p+x.length});
      const shown=c.s.h.slice(0,at)+'（　）'+c.s.h.slice(at+c.w.h.length), right=c.w, s=c.s;
      out.push({word:right,xs:s,prompt:`<div class="q">Chọn từ điền vào chỗ trống</div><div class="mid">${esc(shown)}</div><div class="q">${esc(s.m)}</div>`,
        options:shuffle([right,...ds]).map(x=>({ok:x.h===right.h,w:x,html:hz(x.h)})),reveal:`${hz(esc(s.h))} ${esc(s.p)}`,after:()=>speak(s.h)});
    }}
  return out;
}
/* Đối đáp: kho hỏi – đáp của đúng cấp đang học. HSK 1: kho của đề HSK 1 (như trước). HSK 2: kho nối câu hỏi – câu trả lời
   của đề HSK 2 (js/exam-hsk2.js). HSK 3: 23 cặp đọc P1 của đề HSK 3 (data-exam-hsk3.js), mỗi cặp có loại câu hỏi.
   Câu nhiễu khác loại với câu hỏi; "怎么样" và hỏi ý kiến, câu có/không và câu nhờ vả coi là cùng loại vì câu trả lời dễ hợp lẫn nhau. */
const FAM3={when:'time',where:'place',yn:'state'}, GRP3={opin:'state',ask:'yn'};
let QAP=null;
function qaPool(){
  if(QAP)return QAP;
  if(A.LEVEL===2&&A.hsk2Pools){const P=A.hsk2Pools();if(P.QA.length>=4)return QAP={QA:P.QA,clash:P.clash,src:'kho hỏi – đáp của đề HSK 2'}}
  if(A.LEVEL>=3&&A.hsk3Pools){/* HSK 4 chưa có kho riêng, dùng kho HSK 3 */const R=A.hsk3Pools().R1.map(x=>({q:x.q,a:x.a,g:GRP3[x.kind]||x.kind,fam:FAM3[x.kind]||x.kind,m:x.q.m+' → '+x.a.m}));
    if(R.length>=4)return QAP={QA:R,clash:(x,y)=>x.g===y.g||x.a.h===y.a.h||x.q.h===y.q.h,src:'kho hỏi – đáp của đề HSK 3'}}
  return QAP={QA:A.hskPools.QA,clash:A.hskPools.clash,src:'toàn bộ cấp 1'};
}
function qaRounds(n){
  const {QA,clash}=qaPool();
  return sample(QA,Math.min(n,QA.length)).map(x=>{const ds=[];
    for(const y of shuffle([...QA])){if(ds.length>=3)break;if(!clash(x,y)&&!ds.some(d=>d.a.h===y.a.h))ds.push(y)}
    let os=[];
    return {explain:(k,ok)=>A.explain.qa(x,{ok,pick:k>=0?os[k].a:null}),prompt:`<div class="q">Chọn câu trả lời phù hợp</div><div class="mid">${esc(x.q.h)}</div>${A.listenBtns()}`,cols:'one',
      options:(os=shuffle([{a:x.a,ok:true},...ds.map(d=>({a:d.a,ok:false}))])).map(o=>({ok:o.ok,html:`<span class="htx">${hz(esc(o.a.h))}<small>${esc(o.a.p)}</small></span>`})),
      onShow:()=>A.bindListen(x.q.h,false),reveal:`${esc(x.m)}`,after:()=>speak(x.q.h+' '+x.a.h)}});
}
const TYPES=[['mix','Tổng hợp','Trộn mọi dạng'],['cv','Trung → Việt','Nhìn chữ, chọn nghĩa'],['vc','Việt → Trung','Nhìn nghĩa, chọn chữ'],['tf','Đúng / Sai','Chữ và nghĩa có khớp không'],['pic','Nhìn hình','Nhìn hình, chọn chữ'],['fill','Điền từ','Chọn từ cho chỗ trống'],['qa','Đối đáp','Ghép câu hỏi với câu trả lời']];
const Z={type:'mix',n:10,scope:'unit'};
/* dạng không có dữ liệu ở cấp đang học: kho hình và câu điền từ hiện chỉ dựng từ từ vựng HSK 1 */
let ZNA=null;
function zNA(){
  if(!ZNA){ZNA=new Set();if(!A.hskPools.PICT.length)ZNA.add('pic');if(!A.hskBuild().some(q=>q.sec==='r'&&q.part===3&&q.blank))ZNA.add('fill')}
  return ZNA;
}
function zWords(){
  if(Z.scope==='all')return ALLWORDS;
  if(Z.scope==='unit')return A.unitWords();
  const weak=A.srs.weakWords(60), seen=ALLWORDS.filter(w=>{const c=(S.review||{})[w.h];return c&&c.state!=='new'});
  return [...new Set([...weak,...seen])];
}
function zRounds(){
  const pool=zWords(), set=new Set(pool.map(w=>w.h)), n=Z.n, inS=w=>set.has(w.h), picks=k=>{const L=k==='pic'?pool.filter(w=>A.hskPools.PICT.includes(w)):pool;return shuffle([...L])};
  const take=(k,m)=>k==='fill'?fillRounds(m,inS):k==='qa'?qaRounds(m):picks(k).slice(0,m).map(w=>MAKE[k](w)).filter(r=>r.options.length>=(k==='tf'?2:4));
  if(Z.type!=='mix')return take(Z.type,n);
  const ks=['cv','vc','tf','pic','fill','qa'], each=Math.ceil(n/ks.length), out=[], used=new Set();
  const add=L=>L.forEach(r=>{const key=r.word?r.word.h:r.prompt;if(out.length<n*2&&!used.has(key)){used.add(key);out.push(r)}});
  for(const k of ['fill','pic','qa'])add(take(k,k==='qa'&&Z.scope!=='all'?Math.min(1,each):each));
  const rest=shuffle(pool.filter(w=>!used.has(w.h))), base=['cv','vc','tf'];
  for(let i=0;i<rest.length&&out.length<n;i++){const r=MAKE[base[i%3]](rest[i]);if(r.options.length>=2)add([r])}
  return shuffle(out).slice(0,n);
}
A.register('quiz',root=>{A.setMain(root);quizHome(root)});
function quizHome(root){
  A.cleanup();
  const us=A.unitSelect(()=>quizHome(root)), cnt=zWords().length;
  const na=zNA(); if(na.has(Z.type))Z.type='mix';
  /* dạng Nhìn hình / Điền từ: báo trước nếu phạm vi đang chọn không có từ nào dùng được, thay vì để bấm Bắt đầu rồi mới báo */
  const zk={pic:'Nhìn hình',fill:'Điền từ'}[Z.type];
  const thieu=!!zk&&cnt>=4&&(()=>{const ws=zWords();if(Z.type==='pic')return !ws.some(w=>A.hskPools.PICT.includes(w));const set=new Set(ws.map(w=>w.h));return !A.hskFillCands(w=>set.has(w.h)).length})();
  root.innerHTML=`<h2 class="sect">Mini quiz</h2><p class="lead">Chọn phạm vi, dạng bài và số câu. Trả lời ở đây chỉ để luyện: không đổi mức nhớ, trả lời sai một từ đã học thì từ đó được đưa vào hàng ôn.</p>
  <div class="ctrl"><span>Phạm vi</span><div class="seg" id="zs">${[['unit','Theo bài'],['all',`Cả ${ALLWORDS.length} từ`],['seen','Từ đã học và hay sai']].map(([k,l])=>`<button data-v="${k}" class="${Z.scope===k?'on':''}">${l}</button>`).join('')}</div></div>
  ${Z.scope==='unit'?us.html:''}
  <div class="ctrl"><span>Số câu</span><div class="seg" id="zn">${[5,10,20,50].map(k=>`<button data-v="${k}" class="${Z.n===k?'on':''}">${k}</button>`).join('')}</div></div>
  <div class="ztypes" id="zt">${TYPES.map(([k,l,d])=>`<button class="ztype ${Z.type===k?'on':''}" data-v="${k}" aria-pressed="${Z.type===k}"${na.has(k)?' disabled':''}><b>${l}</b><small>${na.has(k)?'Hiện chỉ có ở HSK 1':d}</small></button>`).join('')}</div>
  <p class="meta">${cnt} từ trong phạm vi.${['qa','mix'].includes(Z.type)&&Z.scope!=='all'?' Câu đối đáp luôn lấy từ '+qaPool().src+'.':''} Nếu không đủ dữ liệu, số câu sẽ ít hơn.${na.size?' Dạng Nhìn hình và Điền từ hiện chỉ có ở HSK 1, nên ở cấp này bị tắt.':''}</p>
  ${Z.scope==='seen'&&cnt<4?'<p class="note">Bạn chưa học đủ từ bằng flashcard. Hãy chọn phạm vi khác.</p>':''}
  ${thieu?`<p class="note">Phạm vi này chưa có từ nào dùng được cho dạng ${zk}. Hãy chọn bài khác hoặc phạm vi “Cả ${ALLWORDS.length} từ”.</p>`:''}
  <div class="row l"><button class="btn primary" id="zgo" ${cnt<4||thieu?'disabled':''}>${ICON.play} Bắt đầu</button></div>`;
  if(Z.scope==='unit')us.bind();
  const on=(id,f)=>$(id).onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;f(b.dataset.v);quizHome(root)};
  on('#zs',v=>Z.scope=v); on('#zn',v=>Z.n=+v); on('#zt',v=>{if(!na.has(v))Z.type=v});
  $('#zgo').onclick=()=>zStart(root);
}
function zStart(root){
  const rounds=zRounds(); const back=()=>quizHome(root);
  if(!rounds.length){A.toast('Phạm vi này không đủ dữ liệu cho dạng bài đã chọn');return}
  A.runMC({key:'mini',noBest:true,title:'Mini quiz · '+TYPES.find(t=>t[0]===Z.type)[1],rounds,replay:()=>zStart(root),back,backLabel:'Chọn dạng khác'});
}

/* =================================================================
   CHÉP CHÍNH TẢ
   ================================================================= */
const D={mode:'han',n:5};
const hanOnly=s=>[...s].filter(c=>HAN.test(c));
/* so khớp hai chuỗi theo dãy con chung dài nhất: trả về từng ký tự của đáp án đúng/thiếu và số ký tự gõ thừa */
function diff(want,got){
  const n=want.length,m=got.length,T=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)T[i][j]=want[i]===got[j]?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]);
  const hit=new Array(n).fill(false); let i=0,j=0;
  while(i<n&&j<m){if(want[i]===got[j]){hit[i]=true;i++;j++}else if(T[i+1][j]>=T[i][j+1])i++;else j++}
  return {hit,ok:T[0][0],extra:m-T[0][0]};
}
A.dictDiff=diff;
A.register('chinhta',root=>{A.setMain(root);dictHome(root)});
function dictPool(){return A.unitSents().filter(s=>{const n=hanOnly(s.h).length;return n>=2&&n<=14})}
function dictHome(root){
  A.cleanup(); const us=A.unitSelect(()=>dictHome(root)), pool=dictPool();
  root.innerHTML=`<h2 class="sect">Chép chính tả</h2><p class="lead">Nghe một câu rồi gõ lại. Web so từng chữ và chỉ ra chỗ sai. Dấu câu và khoảng trắng không tính.</p>
  ${us.html}${A.voicePicker()}
  <div class="ctrl"><span>Cách gõ</span><div class="seg" id="dm"><button data-v="han" class="${D.mode==='han'?'on':''}">Chữ Hán</button><button data-v="py" class="${D.mode==='py'?'on':''}">Pinyin không dấu</button></div></div>
  <p class="meta">${D.mode==='han'?'Cần bàn phím tiếng Trung (bộ gõ pinyin) trên máy. Chưa có thì chọn “Pinyin không dấu”.':'Gõ liền hoặc cách đều được, ví dụ: woshixuesheng. Chữ ü gõ là v.'}</p>
  <div class="ctrl"><span>Số câu</span><div class="seg" id="dn">${[5,10,15].map(k=>`<button data-v="${k}" class="${D.n===k?'on':''}">${k}</button>`).join('')}</div><span>${pool.length} câu trong phạm vi</span></div>
  <div class="row l"><button class="btn primary" id="dgo">${ICON.play} Bắt đầu</button></div>`;
  us.bind(); A.bindPicker();
  $('#dm').onclick=e=>{const b=e.target.closest('button');if(b){D.mode=b.dataset.v;dictHome(root)}};
  $('#dn').onclick=e=>{const b=e.target.closest('button');if(b){D.n=+b.dataset.v;dictHome(root)}};
  $('#dgo').onclick=()=>dictRun(root);
}
function dictRun(root){
  const R=sample(dictPool(),D.n), han=D.mode==='han'; let i=0,right=0,hits=0,all=0;
  if(!R.length){A.toast('Phạm vi này chưa có câu phù hợp');return}
  const back=()=>dictHome(root);
  function show(){
    A.cleanup(); const s=R[i]; let checked=false, hint=0;
    root.innerHTML=`<div class="play"><div class="phead"><button class="back" id="pback">← Thoát</button><div class="ptitle">Chép chính tả</div><div class="pstats"><span>Câu <b>${i+1}</b>/${R.length}</span><span>Đúng trọn <b>${right}</b></span></div></div>
      <div class="prompt"><div class="q">Nghe và gõ lại câu bằng ${han?'chữ Hán':'pinyin không dấu'}</div>${A.listenBtns()}<div class="q" id="dhint"></div></div>
      <form class="dform" id="df" autocomplete="off"><textarea id="di" class="kinput" rows="2" lang="${han?'zh-CN':'en'}" aria-label="Câu bạn nghe được" placeholder="${han?'Gõ chữ Hán ở đây':'Gõ pinyin ở đây'}" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></textarea>
      <div class="row"><button class="btn" type="button" id="dh">Gợi ý nghĩa</button><button class="btn primary" type="submit">Kiểm tra</button></div></form><div class="fb dfb" id="fb"></div></div>`;
    $('#pback').onclick=back; A.bindListen(s.h); const inp=$('#di'); inp.focus({preventScroll:true});
    $('#dh').onclick=()=>{hint=1;$('#dhint').textContent=s.m};
    inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();check()}};
    $('#df').onsubmit=e=>{e.preventDefault();check()};
    function check(){
      if(checked)return;
      const want=han?hanOnly(s.h):[...toneless(s.p)], got=han?hanOnly(inp.value):[...toneless(inp.value)];
      if(!got.length){A.toast(han&&inp.value.trim()?'Chưa thấy chữ Hán nào. Hãy bật bộ gõ tiếng Trung hoặc đổi sang gõ pinyin.':'Bạn chưa gõ gì');return}
      checked=true; const d=diff(want,got), ok=d.ok===want.length&&!d.extra; if(ok)right++; hits+=d.ok; all+=want.length+d.extra;
      inp.disabled=true; $$('#df button').forEach(b=>b.disabled=true);
      if(A.track)try{A.track({key:'dict'},{sent:s},-1,ok)}catch(e){}
      save();
      $('#fb').innerHTML=`<div class="msg">${ok?'<b class="ok">Đúng trọn câu!</b>':`<b class="bad">Đúng ${d.ok}/${want.length} ${han?'chữ':'chữ cái'}${d.extra?`, gõ thừa hoặc sai ${d.extra}`:''}.</b>`}
        <div class="dline ${han?'hz':''}">${want.map((c,k)=>`<span class="${d.hit[k]?'y':'n'}">${esc(c)}</span>`).join('')}</div>
        ${ok?'':`<div class="meta">Bạn gõ: ${esc(inp.value)}</div>`}</div>
        <button class="btn primary" id="dnext">${i===R.length-1?'Xem kết quả':'Câu tiếp'} <kbd>↵</kbd></button>${A.explain.sent(s,{ok})}`;
      $('#dnext').onclick=next; $('#dnext').focus({preventScroll:true}); $('#fb').scrollIntoView({block:'nearest'}); speak(s.h);
    }
  }
  function next(){i++;if(i<R.length)return show();
    A.showResult({title:'Chép chính tả',score:null,correct:right,total:R.length,xp:Math.max(3,Math.round(hits/Math.max(1,all)*R.length*3)),replay:()=>dictRun(root),back,backLabel:'Chọn lại',extra:`<p class="meta">Đúng ${all?Math.round(hits/all*100):0}% số ${han?'chữ':'chữ cái'}.</p>`})}
  show();
}

/* =================================================================
   SƠ ĐỒ TỪ GHÉP
   ================================================================= */
/* chữ gốc có từ 4 từ ghép trở lên; bỏ các từ chỉ lặp lại chữ đó (妈妈, 常常) */
const HUBS=(()=>{const m=new Map();
  ALLWORDS.forEach(w=>{const cs=new Set([...w.h]);if([...w.h].length<2||cs.size<2)return;cs.forEach(c=>{if(!m.has(c))m.set(c,[]);m.get(c).push(w)})});
  return [...m].filter(([,v])=>v.length>=4).map(([c,ws])=>({c,ws})).sort((a,b)=>b.ws.length-a.ws.length)})();
A.wordHubs=HUBS;
const H={c:null};
A.register('sodo',root=>{A.setMain(root);const h=HUBS.find(x=>x.c===H.c);h?hubView(root,h):hubList(root)});
function hubList(root){
  A.cleanup(); H.c=null;
  root.innerHTML=`<h2 class="sect">Sơ đồ từ ghép</h2><p class="lead">Một chữ Hán có mặt trong nhiều từ. Chọn một chữ để xem các từ chứa nó, rồi làm bài điền chữ còn thiếu. Có ${HUBS.length} chữ xuất hiện trong ít nhất 4 từ ${A.LEVEL===2?'của các bài HSK 2':'cấp 1'}.</p>
  <div class="hubs">${HUBS.map(h=>`<button class="hub" data-c="${h.c}"><span class="hz">${h.c}</span><span>${A.charPinyin(h.c)?esc(A.charPinyin(h.c)):''}</span><small>${h.ws.length} từ</small></button>`).join('')}</div>`;
  $$('.hub',root).forEach(b=>b.onclick=()=>{hubView(root,HUBS.find(h=>h.c===b.dataset.c));window.scrollTo(0,0)});
}
function hubView(root,h){
  A.cleanup(); H.c=h.c; const one=WMAP.get(h.c), r=A.radInfo&&A.radInfo(h.c);
  root.innerHTML=`<button class="back" id="hb">← Tất cả chữ</button>
  <div class="hmap"><div class="hcore"><span class="hz">${h.c}</span>${A.charPinyin(h.c)?pyHTML(A.charPinyin(h.c)):''}<small>${one?esc(one.m):''}${r&&r.rad?`<br>Bộ ${esc(r.rad.name)}`:''}</small></div>
    <ul class="hleaf">${h.ws.map(w=>`<li><button data-w="${w.h}"><span class="hz">${[...w.h].map(c=>c===h.c?`<mark>${c}</mark>`:c).join('')}</span>${pyHTML(w.p)}<small>${esc(w.m)}</small></button></li>`).join('')}</ul></div>
  <p class="meta">Chạm vào một từ để nghe. <span id="hopen"></span></p>
  <div class="row l"><button class="btn primary" id="hplay">Điền chữ còn thiếu</button></div>`;
  $('#hb').onclick=()=>hubList(root); $('#hplay').onclick=()=>hubPlay(root,h);
  $$('.hleaf button',root).forEach(b=>b.onclick=()=>{speak(b.dataset.w,false,b);
    $('#hopen').innerHTML=`<button class="linkbtn" id="hdet">Xem chi tiết ${b.dataset.w}</button>`;$('#hdet').onclick=()=>A.openWord(b.dataset.w,'sodo')});
}
/* phần còn lại của từ khi che chữ gốc; hai phần giống nhau (上车 / 车上 đều còn 上) thay được cho nhau */
const restOf=(w,c)=>[...w.h].filter(x=>x!==c).join('');
function hubPlay(root,h){
  A.cleanup(); const ws=sample(h.ws,Math.min(6,h.ws.length)), tiles=shuffle(ws.map((w,k)=>({t:restOf(w,h.c),k}))), fill=new Array(ws.length).fill(null); let cur=0,miss=new Set(),done=false;
  root.innerHTML=`<div class="play"><div class="phead"><button class="back" id="pback">← Thoát</button><div class="ptitle">Điền chữ · ${h.c}</div><div class="pstats"><span>Đúng <b id="hok">0</b>/${ws.length}</span></div></div>
    <p class="meta" style="margin:0">Chọn một ô rồi chọn phần chữ còn thiếu ở dưới.</p>
    <div class="hslots">${ws.map((w,k)=>`<button class="hslot" data-k="${k}"><span class="hz"></span><small>${esc(w.m)}</small></button>`).join('')}</div><div class="bank" id="htiles">${tiles.map((x,j)=>`<button class="tok" data-j="${j}">${x.t}</button>`).join('')}</div></div>`;
  $('#pback').onclick=()=>hubView(root,h);
  const draw=()=>{$$('.hslot',root).forEach((b,k)=>{const w=ws[k],f=fill[k]!=null;b.classList.toggle('on',k===cur&&!f);b.classList.toggle('ok',f);b.disabled=f;
    b.setAttribute('aria-label',`${f?w.h:'Ô trống'}, nghĩa: ${w.m}`);
    $('.hz',b).innerHTML=[...w.h].map(c=>c===h.c?`<mark>${c}</mark>`:f?c:'<i>＿</i>').join('')});
    $$('#htiles .tok').forEach((b,j)=>{b.disabled=fill.includes(j);b.classList.toggle('used',fill.includes(j))});
    $('#hok').textContent=fill.filter(x=>x!=null).length};
  $$('.hslot',root).forEach(b=>b.onclick=()=>{cur=+b.dataset.k;draw()});
  $$('#htiles .tok').forEach(b=>b.onclick=()=>{if(done)return;const j=+b.dataset.j,w=ws[cur],ok=tiles[j].t===restOf(w,h.c);
    if(!ok){if(!miss.has(w.h)&&A.srs)A.srs.flag(w.h);miss.add(w.h);save();const s=$(`.hslot[data-k="${cur}"]`,root);s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake');A.toast(`Chưa đúng: cần chữ ghép thành từ nghĩa là “${w.m}”`);return}
    fill[cur]=j; if(A.track)try{A.track({key:'mini'},{word:w},0,!miss.has(w.h))}catch(e){}
    speak(w.h); const n=fill.findIndex((x,k)=>x==null&&k>cur), m=fill.findIndex(x=>x==null); cur=n>=0?n:m; draw();
    if(m<0){done=true;save();A.addTimer(setTimeout(()=>A.showResult({title:`Sơ đồ từ ghép · ${h.c}`,score:null,correct:ws.length-miss.size,total:ws.length,xp:ws.length*2,replay:()=>hubPlay(root,h),back:()=>hubView(root,h),backLabel:'Về sơ đồ'}),900))}});
  draw();
}
A.m3={make:MAKE,zRounds,Z,match,kFind,K,others,TYPES};
})();
