/* ================= Kiểm tra tổng hợp ở cấp HSK 2 (bước 6 HSK 2, 07/12/2026) =================
   Trang #thi ở HSK 2: kiểm tra nhanh từ vựng (dùng lại bài của HSK 1, đọc từ các bài HSK 2) và đề mô phỏng dạng HSK 2 mới.
   Dạng đề theo 《新版HSK（1-6级）考试结构与样题示例》 (汉考国际, công bố 12/2025), phần cấp 2:
     Nghe 25 câu (~17 phút): P1 nghe câu, chọn 1/3 hình · P2 nghe hội thoại, nối hình A–F (10 câu)
       · P3 nghe hội thoại + câu hỏi, chọn 1/3 (10 câu).
     Đọc 25 câu (25 phút): P1 câu nối hình A–F · P2 chọn từ điền chỗ trống A–F · P3 nối câu hỏi với câu trả lời A–F (10 câu)
       · P4 đọc câu, chọn ý đúng cho câu ★.
     Viết 10 câu (10 phút): P1 chọn bộ phận để thành chữ · P2 nhìn pinyin, viết chữ Hán vào chỗ trống.
   Từ được dùng: từ vựng thi HSK 1 + HSK 2 của đề cương (thẻ cap30 = 1 hoặc 2), tên riêng 大明, 小文, 王 và số đếm.
   Thang điểm do web đặt (1 điểm/câu, tổng 60, mốc tham khảo 36): web chưa xác minh được thang điểm chính thức của đề mới.
   Đề HSK 1 (js/modules2.js) không đổi: trang #thi chỉ chuyển sang đây khi đang ở HSK 2. */
(function(){
const A=window.App, D=window.EXAM2;
if(!A||!D)return;
const {S,save,$,$$,esc,shuffle,ICON,speak}=A;
A.levelOnly('thi',[1,2]);

const LET='ABCDEF', MIN=52, MAX=60, PASS=36;
const NAMES=['大明','小文','王'], NUM=/^[零一二三四五六七八九十百千万两]+$/;
const share=(a,b)=>[...a].some(c=>b.includes(c));
const tok=h=>h.replace(/[。？！，、：；“”"]/g,' ').trim().split(/\s+/).filter(Boolean);
const ln=(who,x)=>{const [s,p,m]=x.split('|');return {who,raw:s.trim(),h:s.replace(/\s+/g,''),tokens:tok(s),p:(p||'').trim(),m:(m||'').trim()}};
/* tách câu nhiều vế (theo 。？！) kèm pinyin nếu số vế khớp */
function segs(raw,p){
  const hs=raw.trim().match(/[^。？！]+[。？！]?/g)||[], ps=(p||'').trim().match(/[^.?!]+[.?!]?/g)||[];
  return hs.map((h,i)=>({raw:h.trim(),h:h.replace(/\s+/g,''),tokens:tok(h),p:hs.length===ps.length?ps[i].trim():''}));
}

/* ---------- danh sách từ được dùng ---------- */
let P=null;
function pools(){
  if(P)return P;
  const WMAP=new Map();
  A.ALL_WORDS.filter(w=>w.cap30===1||w.cap30===2).forEach(w=>{if(!WMAP.has(w.h))WMAP.set(w.h,w)});
  const WL=new Set([...WMAP.keys(),...NAMES]);
  const okW=t=>WL.has(t)||NUM.test(t);
  /* từ ghép trong bài khóa (吃饭, 回家…) được nhận nếu tách được thành các từ trong danh sách */
  const okTok=t=>{if(okW(t))return true;const ok=[true];for(let i=1;i<=t.length;i++){ok[i]=false;for(let j=Math.max(0,i-4);j<i;j++)if(ok[j]&&okW(t.slice(j,i))){ok[i]=true;break}}return ok[t.length]};
  const okL=l=>!!l&&l.tokens.length>0&&l.tokens.every(okTok);

  /* từ có hình: mỗi hình thuộc một từ, bỏ các cặp hình dễ nhầm (机场/飞机, 机票/门票, 本子/书, 床/睡觉…) */
  const seen=new Set();
  const PICW=('爷爷 奶奶 老师 医生 米饭 肉 鸡蛋 面包 面条儿 饺子 苹果 茶 牛奶 学校 书 书包 门 床 衣服 手机 电脑 电视 火车 飞机 医院 下雨 雪 狗 猫 出租车 桌子 '
    +'咖啡 鱼 鸟 手表 眼睛 药 地铁 公交车 裤子 篮球 足球 游泳 跳舞 跑步 笔 生日 门票 晴 阴 酒店 奶茶').split(' ').map(h=>WMAP.get(h))
    .filter(w=>{if(!w)return false;const e=(A.EMOJI[w.h]||[]).join('');if(!e||seen.has(e))return false;seen.add(e);return true});
  const PSET=new Set(PICW.map(w=>w.h));
  const pictIn=t=>[...new Set(t.filter(x=>PSET.has(x)))];

  /* bài khóa HSK 2 */
  const KH=[];
  (A.ALL_UNITS||[]).filter(u=>u.L===2).forEach(u=>{const d=A.khoa&&A.khoa.data&&A.khoa.data[u.n];if(d)d.texts.forEach(T=>KH.push({dlg:A.khoa.isDlg(T),lines:T.lines}))});
  const lines=T=>T.lines.map(l=>({who:l.who||'',raw:l.raw,h:l.raw.replace(/\s+/g,''),tokens:tok(l.raw),p:l.p||'',m:l.m||''}));
  const DLGS=[...KH.filter(T=>T.dlg).map(lines),
    ...(window.DIALOGS||[]).map(d=>d.lines.map(([who,s,p,m])=>({who,raw:s,h:s.replace(/\s+/g,''),tokens:tok(s),p,m}))),
    ...D.DLG.map(([a,b])=>[ln('A',a),ln('B',b)]),
    ...(window.EXAM_DLG||[]).map(([a,b])=>[ln('A',a),ln('B',b)])];

  /* câu đơn: câu mẫu các bài HSK 2, từng câu trong bài khóa HSK 2, câu bổ sung của đề HSK 2 và của đề HSK 1 */
  const SENTS=[...(A.ALL_UNITS||[]).filter(u=>u.L===2).flatMap(u=>u.sents).flatMap(s=>segs(s.raw||s.tokens.join(' '),s.p).length===1?[{raw:s.raw||s.tokens.join(' '),h:s.h,tokens:s.tokens,p:s.p,m:s.m}]:[]),
    ...KH.flatMap(T=>lines(T).flatMap(l=>{const ss=segs(l.raw,l.p);return ss.length===1?[{...ss[0],m:l.m}]:[]})),
    ...D.SENT.map(x=>ln('',x)),
    ...(window.EXAM_SENT||[]).map(x=>ln('',x))]
    .filter((s,i,a)=>s.p&&okL(s)&&a.findIndex(x=>x.h===s.h)===i);
  const SPIC=SENTS.map(s=>({...s,key:pictIn(s.tokens)})).filter(s=>s.key.length===1).map(s=>({...s,key:s.key[0]}));

  /* hội thoại 2 lượt có đúng một từ có hình (nghe P2) */
  const DPAIRS=DLGS.flatMap(L=>L.slice(0,-1).map((l,i)=>[l,L[i+1]]).filter(([a,b])=>a.who!==b.who&&okL(a)&&okL(b)))
    .map(([a,b])=>({a,b,h:a.h+b.h,key:pictIn([...a.tokens,...b.tokens])})).filter(x=>x.key.length===1).map(x=>({...x,key:x.key[0]}))
    .filter((x,i,arr)=>arr.findIndex(y=>y.h===x.h)===i);

  /* cặp hỏi – đáp (đọc P3) */
  const qfam=h=>{if(/为什么/.test(h))return 'why';if(/哪儿不舒服|怎么了/.test(h))return 'ill';if(/怎么样/.test(h))return 'how2';if(/怎么/.test(h))return 'how';
    if(/什么时候|几点|哪天|哪 天|星期几|几月|几号/.test(h))return 'time';if(/哪儿|哪里/.test(h))return 'place';if(/谁/.test(h))return 'who';if(/几|多少|多大/.test(h))return 'num';
    if(/还是/.test(h))return 'choice';if(/姓什么|叫什么/.test(h))return 'name';if(/什么/.test(h))return 'what';if(/哪/.test(h))return 'which';return 'state'};
  const QA=(()=>{const out=[],seenQ=new Set();
    const add=(q,a,fam,m)=>{if(seenQ.has(q.h)||!okL(q)||!okL(a))return;seenQ.add(q.h);out.push({q,a,fam:fam||qfam(q.h),m})};
    D.QA.forEach(([x,y,f])=>{const q=ln('A',x),a=ln('B',y);add(q,a,f,q.m+' → '+a.m)});
    KH.filter(T=>T.dlg).map(lines).forEach(L=>L.forEach((l,i)=>{const n=L[i+1];if(!n||n.who===l.who)return;
      const qs=segs(l.raw,l.p),q=qs[qs.length-1];if(!q||!/？$/.test(q.h)||q.h.length<4||/^(你|您)呢？$/.test(q.h))return;
      const a=segs(n.raw,n.p)[0];if(!a||/？$/.test(a.h))return;add(q,a,null,l.m+' → '+n.m)}));
    (window.EXAM_QA||[]).forEach(([x,y])=>{const q=ln('A',x),a=ln('B',y);add(q,a,null,q.m+' → '+a.m)});
    return out})();
  /* câu trả lời nhiễu không được hợp với câu hỏi (cùng quy tắc với đề HSK 1, thêm vài loại câu hỏi của HSK 2) */
  const WHO_W=new Set('爸爸 妈妈 哥哥 姐姐 弟弟 妹妹 爷爷 奶奶 老师 医生 学生 朋友 同学 儿子 女儿 丈夫 妻子 先生 女士'.split(' '));
  const personAns=a=>/是/.test(a.h)&&a.tokens.some(t=>WHO_W.has(t));
  const FOODV=/吃|喝|要|买/;
  const clash=(x,y)=>x.fam===y.fam||x.a.h===y.a.h||x.q.h===y.q.h||(x.fam==='who'&&personAns(y.a))||(y.fam==='who'&&personAns(x.a))
    ||(x.fam==='what'&&/工作|做什么/.test(x.q.h)&&personAns(y.a))||(y.fam==='what'&&/工作|做什么/.test(y.q.h)&&personAns(x.a))
    ||(x.fam==='state'&&FOODV.test(x.q.h)&&FOODV.test(y.a.h))||(y.fam==='state'&&FOODV.test(y.q.h)&&FOODV.test(x.a.h))
    ||([x.fam,y.fam].includes('state')&&[x.fam,y.fam].includes('time'))||([x.fam,y.fam].includes('choice')&&[x.fam,y.fam].includes('what'))
    ||([x.fam,y.fam].includes('why')&&[x.fam,y.fam].includes('ill'))||([x.fam,y.fam].includes('how')&&[x.fam,y.fam].includes('ill'));

  /* phần soạn riêng */
  const L3=D.L3.map(x=>({d:x.d.map((s,i)=>ln(i%2?'B':'A',s)),q:ln('',x.q),a:x.a.map(s=>ln('',s))}));
  const R4=D.R4.map(x=>({s:ln('',x.s),q:ln('',x.q),a:x.a.map(s=>ln('',s))}));
  const SHUXIE=new Set([...D.SHUXIE]);
  const W1=D.W1.trim().split('\n').map(l=>{const [c,g,x,pos,w,p]=l.trim().split('|');return {c,g,x,pos,w,p}});
  const br=s=>{const m=s.match(/\[([^\]]+)\]/);return m?m[1]:''};
  const W2=D.W2.trim().split('\n').map(l=>{const [s,p,m]=l.trim().split('|');const c=br(s);
    return {c,raw:s.replace(/[[\]]/g,''),h:s.replace(/\s+/g,'').replace(/\[[^\]]+\]/,'（　）'),full:s.replace(/[\s[\]]/g,''),p,cp:br(p),m}});
  const R2=D.R2.trim().split('\n').map(l=>{const [cat,s,p,m,x]=l.trim().split('|');const w=br(s);
    return {cat,w,wp:br(p),raw:s.replace(/[[\]]/g,''),full:s.replace(/[\s[\]]/g,''),h:s.replace(/\s+/g,'').replace(/\[[^\]]+\]/,'（　）'),
      p:p.replace(/\[[^\]]+\]/,'（　）'),fp:p.replace(/[[\]]/g,''),m,x:(x||'').split(/\s+/).filter(Boolean)}});
  P={WMAP,WL,okTok,okL,PICW,PSET,pictIn,SENTS,SPIC,DLGS,DPAIRS,QA,clash,L3,R4,SHUXIE,W1,W2,R2};
  return P;
}

/* ---------- tạo đề ---------- */
function pickDis(ans,pool,n,bad){const out=[];
  for(const x of shuffle([...pool])){if(out.length>=n)break;
    if(x.h===ans.h||share(x.h,ans.h)||out.some(o=>o.h===x.h||share(o.h,x.h))||(bad&&bad(x)))continue;out.push(x)}
  return out}
/* chọn 5 mục + 1 hình thừa; hình của mục khác không dính chữ nào với nội dung của mục đang xét */
function bankPart(pool,used,avoid){
  const {WMAP,PICW}=P;
  for(let t=0;t<300;t++){
    const items=[],keys=[];
    for(const it of shuffle(pool.filter(x=>!used.has(x.h)&&!avoid.has(x.key)))){
      if(items.length>=5)break;
      if(keys.includes(it.key)||keys.some(k=>share(k,it.h))||items.some(o=>share(it.key,o.h)))continue;
      items.push(it);keys.push(it.key)}
    if(items.length<5)continue;
    const extra=shuffle([...PICW]).find(w=>!keys.includes(w.h)&&!avoid.has(w.h)&&!keys.some(k=>share(k,w.h))&&!items.some(o=>share(w.h,o.h)));
    if(!extra)continue;
    items.forEach(o=>used.add(o.h));
    return {items,bank:shuffle([...keys.map(k=>WMAP.get(k)),extra])};
  }
  return null;
}
const hp=x=>({h:x.h,p:x.p||''});
function build(){
  pools();
  const {WMAP,PICW,SPIC,DPAIRS,QA,clash,L3,R4,W1,W2,R2}=P;
  const Q=[],used=new Set(),usedPic=new Set();
  const push=(sec,part,o)=>Q.push({sec,part,...o});
  /* Nghe P1: nghe một câu, chọn 1 trong 3 hình */
  const l1=[];
  for(const s of shuffle(SPIC)){if(l1.length>=5)break;if(l1.some(o=>o.key===s.key))continue;l1.push(s)}
  l1.forEach(s=>{used.add(s.h);usedPic.add(s.key);const w=WMAP.get(s.key);
    push('l',1,{kind:'pic3',audio:s.h,sent:s,word:s.key,xw:w,
      opts:shuffle([w,...pickDis(w,PICW,2,x=>s.h.includes(x.h)||share(x.h,s.h))]).map(x=>({pic:x.h,ok:x.h===w.h}))})});
  /* Nghe P2: nghe hội thoại, chọn hình A–F (2 nhóm, mỗi nhóm 5 câu + 1 hình thừa) */
  for(let g=0;g<2;g++){const r=bankPart(DPAIRS,used,usedPic);if(!r)continue;
    r.bank.forEach(w=>usedPic.add(w.h));
    r.items.forEach(x=>{used.add(x.a.h);used.add(x.b.h);
      push('l',2,{grp:'l2'+g,kind:'bank',bank:r.bank,dlg:x,txt:x.h,word:x.key,xw:WMAP.get(x.key),audio:x.a.h+' '+x.b.h,
        opts:r.bank.map(w=>({pic:w.h,ok:w.h===x.key}))})})}
  /* Nghe P3: nghe hội thoại và câu hỏi, chọn 1 trong 3 */
  shuffle(L3).slice(0,10).forEach(x=>push('l',3,{kind:'txt',l3:x,audio:x.d.map(l=>l.h).join(' ')+' 问：'+x.q.h,
    opts:shuffle(x.a.map((o,k)=>({...hp(o),m:o.m,ok:k===0})))}));
  /* Đọc P1: đọc câu, chọn hình A–F */
  const r1=bankPart(SPIC,used,new Set());
  if(r1)r1.items.forEach(x=>{used.add(x.h);
    push('r',1,{grp:'r1',kind:'bank',bank:r1.bank,sent:x,q:hp(x),txt:x.h,word:x.key,xw:WMAP.get(x.key),opts:r1.bank.map(w=>({pic:w.h,ok:w.h===x.key}))})});
  /* Đọc P2: chọn từ A–F điền vào chỗ trống; 6 từ thuộc 6 loại khác nhau */
  for(let t=0;t<300;t++){
    const items=[],cats=new Set();
    for(const it of shuffle(R2)){if(items.length>=5)break;
      if(cats.has(it.cat))continue;
      if(items.some(o=>o.full.includes(it.w)||it.full.includes(o.w)||o.x.includes(it.w)||it.x.includes(o.w)||share(o.w,it.w)))continue;
      items.push(it);cats.add(it.cat)}
    if(items.length<5)continue;
    const extra=shuffle(R2.filter(o=>!cats.has(o.cat))).find(o=>!items.some(it=>it.full.includes(o.w)||it.x.includes(o.w)||share(it.w,o.w)));
    if(!extra)continue;
    const bank=shuffle([...items,extra]).map(o=>({h:o.w,p:o.wp}));
    items.forEach(it=>push('r',2,{grp:'r2',kind:'bankw',bank,r2:it,word:it.w,q:{h:it.h,p:it.p},opts:bank.map(b=>({h:b.h,p:b.p,ok:b.h===it.w}))}));
    break}
  /* Đọc P3: nối câu hỏi với câu trả lời A–F (2 nhóm, mỗi nhóm 5 câu hỏi + 1 câu trả lời thừa) */
  for(let g=0;g<2;g++)for(let t=0;t<200;t++){const pick=[];
    for(const x of shuffle(QA.filter(x=>!used.has(x.q.h)&&!used.has(x.a.h)))){if(pick.length>=6)break;if(!pick.some(o=>clash(o,x)))pick.push(x)}
    if(pick.length<6)continue;
    const bank=shuffle(pick.map(x=>x.a));
    pick.forEach(x=>{used.add(x.q.h);used.add(x.a.h)});
    pick.slice(0,5).forEach(x=>push('r',3,{grp:'r3'+g,kind:'bankt',bank,qa:x,q:hp(x.q),opts:bank.map(a=>({h:a.h,p:a.p,ok:a===x.a}))}));
    break}
  /* Đọc P4: đọc câu, chọn ý đúng cho câu ★ */
  shuffle(R4).slice(0,5).forEach(x=>push('r',4,{kind:'txt',r4:x,q:hp(x.s),star:x.q,opts:shuffle(x.a.map((o,k)=>({...hp(o),m:o.m,ok:k===0})))}));
  /* Viết P1: chọn bộ phận A–F để thành chữ */
  for(let t=0;t<300;t++){
    const items=[];
    for(const it of shuffle(W1)){if(items.length>=5)break;if(items.some(o=>o.x===it.x||o.c===it.c||o.w===it.w||o.g===it.x||o.x===it.g))continue;items.push(it)}
    if(items.length<5)continue;
    const extra=shuffle(W1).find(o=>!items.some(it=>it.x===o.x||it.g===o.x));
    if(!extra)continue;
    const bank=shuffle([...items.map(o=>o.x),extra.x]).map(h=>({h,p:''}));
    items.forEach(it=>push('w',1,{grp:'w1',kind:'comp',bank,w1:it,opts:bank.map(b=>({h:b.h,ok:b.h===it.x}))}));
    break}
  /* Viết P2: nhìn pinyin, viết chữ Hán vào chỗ trống */
  const w2=[];for(const x of shuffle(W2)){if(w2.length>=5)break;if(w2.some(o=>o.c===x.c))continue;w2.push(x)}
  w2.forEach(x=>push('w',2,{kind:'input',w2:x,word:x.c,q:{h:x.h,p:x.p.replace(/[[\]]/g,'')},opts:[{h:x.c,ok:true}]}));
  return Q;
}

/* ---------- kiểm tra một đề ---------- */
const COUNT={l1:5,l2:10,l3:10,r1:5,r2:5,r3:10,r4:5,w1:5,w2:5};
function check(Q){
  pools();
  const err=[],cnt={};
  Q.forEach((q,i)=>{const k=q.sec+q.part,id=`${k} câu ${i+1}`;cnt[k]=(cnt[k]||0)+1;
    const ok=q.opts.filter(o=>o.ok).length;if(ok!==1)err.push(`${id}: ${ok} đáp án đúng`);
    const keys=q.opts.map(o=>o.pic||o.h);if(new Set(keys).size!==keys.length)err.push(`${id}: đáp án trùng nhau`);
    q.opts.forEach(o=>{if(o.pic&&!(A.EMOJI[o.pic]||[]).length)err.push(`${id}: thiếu hình ${o.pic}`)});
    if(q.opts.some(o=>o.pic)){const em=q.opts.map(o=>(A.EMOJI[o.pic]||[]).join(''));if(new Set(em).size!==em.length)err.push(`${id}: hai hình giống nhau`)}
    const n={pic3:3,txt:3,bank:6,bankt:6,bankw:6,comp:6,input:1}[q.kind];if(q.opts.length!==n)err.push(`${id}: số lựa chọn sai (${q.opts.length})`);
    if(q.kind==='bank')q.opts.forEach(o=>{if(!o.ok&&share(o.pic,q.txt))err.push(`${id}: hình nhiễu ${o.pic} dính chữ với nội dung`)});
    if(q.kind==='pic3')q.opts.forEach(o=>{if(!o.ok&&share(o.pic,q.sent.h))err.push(`${id}: hình nhiễu ${o.pic} dính chữ với câu`)});
    if(q.kind==='bankw')q.opts.forEach(o=>{if(!o.ok&&(q.r2.full.includes(o.h)||q.r2.x.includes(o.h)))err.push(`${id}: từ nhiễu ${o.h} đặt được vào câu`)});
    if(q.kind==='input'&&(!P.SHUXIE.has(q.w2.c)||[...q.w2.c].length!==1))err.push(`${id}: chữ cần viết ${q.w2.c} không thuộc 100 书写字`);
    if(q.kind==='comp'&&!P.SHUXIE.has(q.w1.c))err.push(`${id}: chữ ${q.w1.c} không thuộc 100 书写字`);
  });
  for(const k in COUNT)if(cnt[k]!==COUNT[k])err.push(`Phần ${k}: có ${cnt[k]||0} câu, cần ${COUNT[k]}`);
  /* trong một nhóm nối A–F, mỗi đáp án chỉ dùng cho một câu */
  [...new Set(Q.filter(q=>q.grp).map(q=>q.grp))].forEach(g=>{const a=Q.filter(q=>q.grp===g).map(q=>q.opts.findIndex(o=>o.ok));if(new Set(a).size!==a.length)err.push(`Nhóm ${g}: hai câu cùng một đáp án`)});
  return err;
}
A.hsk2Build=build; A.hsk2Check=check; A.hsk2Pools=pools;

/* ---------- trang chủ của Kiểm tra ở HSK 2 ---------- */
const PNAME={l1:'Nghe · Phần 1',l2:'Nghe · Phần 2',l3:'Nghe · Phần 3',r1:'Đọc · Phần 1',r2:'Đọc · Phần 2',r3:'Đọc · Phần 3',r4:'Đọc · Phần 4',w1:'Viết · Phần 1',w2:'Viết · Phần 2'};
const PDESC={l1:'Nghe một câu, chọn hình đúng (A, B hoặc C).',l2:'Nghe hội thoại, chọn hình phù hợp trong các hình A–F.',l3:'Nghe hội thoại và câu hỏi, chọn đáp án đúng.',
  r1:'Đọc câu, chọn hình phù hợp trong các hình A–F.',r2:'Chọn từ (A–F) điền vào chỗ trống.',r3:'Chọn câu trả lời phù hợp (A–F) cho mỗi câu hỏi.',r4:'Đọc câu, chọn ý đúng cho câu ★.',
  w1:'Chọn bộ phận (A–F) ghép với phần cho sẵn để thành chữ đúng.',w2:'Nhìn pinyin, viết chữ Hán vào chỗ trống.'};
const PARTS=Object.keys(COUNT);
function home(root){
  A.cleanup();
  const hist=(S.exams||[]).filter(h=>h.lv===2).slice(-8).reverse(), nw=A.ALLWORDS.length;
  root.innerHTML=`<h2 class="sect">Kiểm tra tổng hợp HSK 2</h2>
  <p class="lead">Đề luyện tập nội bộ, mỗi lần làm sẽ ra đề mới. <b>Đây không phải đề thi HSK chính thức.</b> Có hai chế độ: đề mô phỏng theo dạng câu của đề HSK 2 mới, và kiểm tra nhanh từ vựng của ${nw} thẻ từ trong 10 bài HSK 2.</p>
  <details class="curmore"><summary>Đề này dùng những gì</summary><ul>
    <li><b>Từ vựng:</b> đề mô phỏng chỉ dùng từ vựng thi HSK 1 và HSK 2 của đề cương thi HSK 2025 (thẻ có nhãn “từ thi HSK 1”, “từ thi HSK 2”), tên riêng 大明, 小文, 王 và số đếm.</li>
    <li><b>Câu hỏi:</b> câu lấy từ câu mẫu và bài khóa của các bài HSK 2, cộng câu do web soạn riêng cho đề này. Nội dung chưa có giáo viên bản ngữ duyệt.</li>
    <li><b>Viết:</b> chữ cần viết lấy từ danh sách 100 chữ phải viết của HSK 1–2 trong đề cương.</li>
    <li><b>Dạng đề:</b> theo tài liệu cấu trúc đề và câu mẫu HSK mới của 汉考国际 (công bố 12/2025). Số câu và số phần giống tài liệu; thời gian, thang điểm và mốc là của bài luyện. Xem thông tin chính thức tại <a href="https://www.chinesetest.cn" target="_blank" rel="noopener">chinesetest.cn</a>.</li></ul></details>
  ${A.voicePicker()}
  <div class="exmodes">
    <div class="tcard exmode"><span class="pill">Mô phỏng dạng HSK</span><b>Đề mô phỏng dạng HSK 2 (mới)</b>
      <p>60 câu, ${MIN} phút, theo 9 phần của đề HSK 2 mới do 汉考国际 công bố.</p>
      <p><b>Nghe (25 câu):</b> nghe câu, chọn 1 trong 3 hình · nghe hội thoại, chọn hình · nghe hội thoại và câu hỏi, chọn đáp án. Mỗi câu nghe tối đa 2 lần. Đề nghe dùng một giọng đọc của máy, nên câu hỏi gọi người nói bằng tên, không hỏi “người nam / người nữ”.</p>
      <p><b>Đọc (25 câu):</b> nối câu với hình · chọn từ điền chỗ trống · nối câu hỏi với câu trả lời · đọc câu, chọn ý đúng cho câu ★. Có pinyin như đề HSK 2.</p>
      <p><b>Viết (10 câu):</b> chọn bộ phận để thành chữ · nhìn pinyin, gõ chữ Hán vào ô trống (cần bộ gõ tiếng Trung trên máy).</p>
      <p><b>Chấm điểm (do web đặt, chỉ để tham khảo):</b> mỗi câu 1 điểm, tổng 60, mốc tự đánh giá 36. Web chưa đối chiếu được thang điểm và điều kiện đạt chính thức của đề mới.</p>
      <div class="row l"><button class="btn primary" id="h2start">Làm đề mô phỏng</button></div></div>
    <div class="tcard exmode"><span class="pill">Từ vựng</span><b>Kiểm tra nhanh từ vựng</b>
      <p>40 câu trắc nghiệm, 30 phút, từ ${nw} thẻ của 10 bài HSK 2.</p>
      <p><b>Nghe (20 câu):</b> nghe từ, chọn chữ Hán · nghe câu, chọn nghĩa.</p>
      <p><b>Đọc (20 câu):</b> chọn nghĩa của từ · chọn pinyin đúng · chọn từ điền vào chỗ trống.</p>
      <p><b>Chấm điểm (do web đặt):</b> mỗi câu 2,5 điểm, tổng 100, mốc tự đánh giá 60.</p>
      <div class="row l"><button class="btn" id="e2start">Kiểm tra nhanh</button></div></div>
  </div>
  ${hist.length?`<div class="sec"><h3>Lịch sử làm bài HSK 2</h3><div class="hist">${hist.map(h=>{const hk=h.mode==='hsk2',max=h.max||100,pass=h.pass||60;
    return `<div><span>${esc(h.d)} · ${hk?'Mô phỏng HSK 2':'Kiểm tra nhanh'}</span><span>${hk?`Nghe ${h.l}/25 · Đọc ${h.r}/25 · Viết ${h.w}/10`:`Nghe ${h.l}/20 · Đọc ${h.r}/20`}</span><b style="color:${h.s>=pass?'var(--ok)':'var(--cinnabar)'}">${h.s}/${max} điểm</b></div>`}).join('')}</div></div>`:''}`;
  $('#h2start').onclick=()=>run(root); $('#e2start').onclick=()=>A.examRun(root,false); A.bindPicker();
}
A.examHome2=home;

/* ---------- làm bài ---------- */
const txt=o=>`<span class="htx"><span class="hz">${esc(o.h)}</span>${o.p?`<small>${esc(o.p)}</small>`:''}</span>`;
function compBox(it){
  const miss='<i class="w2q">？</i>', g=`<span>${esc(it.g)}</span>`;
  return `<span class="cbox c${it.pos}">${it.pos==='I'?`${g}<small>+</small>${miss}`:`${g}${miss}`}</span>`;
}
function compWord(it){
  const chars=[...it.w], py=it.p.split(' ');
  return `<span class="cword">${chars.map((c,k)=>`<span class="cw"><small>${esc(py[k]||'')}</small>${c===it.c?compBox(it):`<b class="hz">${c}</b>`}</span>`).join('')}</span>`;
}
function explain(q,k,ok){
  const E=A.explain, pick=k>=0?q.opts[k]:null, L=(x)=>E?E.line(x.raw||x.h,x.p,x.m):`<div>${esc(x.h)} ${esc(x.p||'')} ${esc(x.m||'')}</div>`;
  const W=w=>w?`<span class="hz">${esc(w.h)}</span> ${esc(A.pyPlain(w.p))} (${esc(w.m)})`:'';
  const fr=(head,body)=>E?E.frame(ok,head,body):head+body, row=(t,h)=>E?E.row(t,h):`<p><b>${t}:</b> ${h}</p>`;
  try{
    if(q.sent)return fr(L(q.sent),row('Vì sao đúng',`Câu nhắc đến ${W(q.xw)}.`)+(pick&&!ok?row('Bạn chọn',`${W(P.WMAP.get(pick.pic))}, không có trong câu.`):''));
    if(q.dlg)return fr(L(q.dlg.a)+L(q.dlg.b),row('Vì sao đúng',`Hội thoại nhắc đến ${W(q.xw)}.`)+(pick&&!ok?row('Bạn chọn',`${W(P.WMAP.get(pick.pic))}, không có trong hội thoại.`):''));
    if(q.l3){const a=q.l3.a[0];return fr(q.l3.d.map(L).join('')+L({...q.l3.q,raw:'问：'+q.l3.q.raw}),row('Đáp án',`<span class="hz">${esc(a.h)}</span> ${esc(a.p)} (${esc(a.m)})`)+(pick&&!ok?row('Bạn chọn',`<span class="hz">${esc(pick.h)}</span> ${esc(pick.p)} (${esc(pick.m||'')}), không khớp với hội thoại.`):''))}
    if(q.r4){const a=q.r4.a[0];return fr(L(q.r4.s),row('Câu ★',`${esc(q.r4.q.h)} <span class="hz">${esc(a.h)}</span> ${esc(a.p)} (${esc(a.m)})`)+(pick&&!ok?row('Bạn chọn',`<span class="hz">${esc(pick.h)}</span> (${esc(pick.m||'')}), câu đọc không nói như vậy.`):''))}
    if(q.qa)return E&&E.qa?E.qa(q.qa,{ok,pick}):fr(L(q.qa.q)+L(q.qa.a),'');
    if(q.r2)return fr(L({raw:q.r2.raw,p:q.r2.fp,m:q.r2.m}),row('Vì sao đúng',`Chỗ trống cần <span class="hz">${esc(q.r2.w)}</span> ${esc(q.r2.wp)}.`)+(pick&&!ok?row('Bạn chọn',`<span class="hz">${esc(pick.h)}</span>, đặt vào câu này thì không hợp nghĩa.`):''));
    if(q.w1){const it=q.w1;return fr(`<div class="xline"><div><span class="hz">${esc(it.w)}</span> <span class="xp">${esc(it.p)}</span></div></div>`,row('Cách ghép',`<span class="hz">${esc(it.g)}</span> + <span class="hz">${esc(it.x)}</span> → <span class="hz">${esc(it.c)}</span>`)+row('Ghi chú','Cách tách chữ ở đây là cách tách thông dụng khi học viết, chưa đối chiếu với bảng tách chữ chính thức.'))}
    if(q.w2)return fr(L({raw:q.w2.raw,p:q.w2.p.replace(/[[\]]/g,''),m:q.w2.m}),row('Chữ cần viết',`<span class="hz">${esc(q.w2.c)}</span> ${esc(q.w2.cp)}`)+(E&&E.wordNote?row('Ghi nhớ',E.wordNote(q.w2.c)):''));
  }catch(e){}
  return '';
}
function run(root){
  A.cleanup(); pools();
  let Q=build(),tries=0; while(check(Q).length&&tries++<20)Q=build();
  const N=Q.length, ans=new Array(N).fill(-1), typed=new Array(N).fill(''), plays=new Array(N).fill(2); let left=MIN*60,done=false;
  const answered=i=>Q[i].kind==='input'?typed[i].trim()!=='':ans[i]>=0;
  const bankHTML=q=>q.kind==='bank'?`<div class="pbank">${q.bank.map((w,k)=>`<div class="pb"><kbd>${LET[k]}</kbd>${A.pic(w.h,52)}</div>`).join('')}</div>`
    :q.kind==='comp'?`<div class="pbank cbank">${q.bank.map((w,k)=>`<div class="pb"><kbd>${LET[k]}</kbd><span class="hz">${esc(w.h)}</span></div>`).join('')}</div>`
    :`<div class="tbank">${q.bank.map((w,k)=>`<div class="tb"><kbd>${LET[k]}</kbd>${txt(w)}</div>`).join('')}</div>`;
  const qhtml=(q,i)=>{const letters=['bank','bankt','bankw','comp'].includes(q.kind);
    return `<div class="qitem" id="q${i}"><span class="qnum">Câu ${i+1}</span>
    ${q.audio?`<div class="row l"><button class="btn sm" data-play="${i}">${ICON.spk} Nghe <span>(còn 2 lần)</span></button></div>`:''}
    ${q.w1?`<div class="qtext hq">${compWord(q.w1)}</div>`:q.q?`<div class="qtext hq">${txt(q.q)}</div>`:''}
    ${q.star?`<div class="qtext hq star">★ ${txt(q.star)}</div>`:''}
    ${q.kind==='input'?`<div class="row l w2in"><input class="inp" id="in${i}" data-in="${i}" maxlength="4" autocomplete="off" autocapitalize="off" spellcheck="false" lang="zh" placeholder="Gõ chữ Hán" aria-label="Chữ Hán cho câu ${i+1}"></div>`
    :`<div class="opts ${q.kind==='pic3'?'pics':letters?'letters':'one'}">${q.opts.map((o,k)=>`<button class="opt" data-q="${i}" data-k="${k}" aria-label="${LET[k]}"><kbd>${LET[k]}</kbd>${letters?'':`<span>${o.pic?A.pic(o.pic,64):txt(o)}</span>`}</button>`).join('')}</div>`}
    <div class="qexp" id="x${i}"></div></div>`};
  const sec={l:'一、听力 · Nghe',r:'二、阅读 · Đọc',w:'三、书写 · Viết'};
  let lastSec='';
  root.innerHTML=`<div class="exhead"><b>Đề mô phỏng dạng HSK 2</b><span class="meta" id="eprog">Đã làm 0/${N}</span><span class="clock" id="eclock">${MIN}:00</span><button class="btn primary sm" id="esub">Nộp bài</button></div>
    <p class="meta" style="margin:6px 0 0">Đề luyện tập nội bộ mô phỏng dạng câu của đề HSK 2 mới, không phải đề thi chính thức.</p>
    ${PARTS.map(k=>{const qs=Q.map((q,i)=>[q,i]).filter(([q])=>q.sec+q.part===k);if(!qs.length)return '';
      const head=k[0]!==lastSec?(lastSec=k[0],`<h3 class="sect2">${sec[k[0]]}</h3>`):'';
      const groups=[...new Set(qs.map(([q])=>q.grp||''))];
      return `${head}<div class="hpart"><h4 class="eyebrow">${PNAME[k]} (câu ${qs[0][1]+1}–${qs[qs.length-1][1]+1})</h4><p class="meta">${PDESC[k]}</p>
      ${groups.map(g=>{const gq=qs.filter(([q])=>(q.grp||'')===g);return `${g?bankHTML(gq[0][0]):''}<div class="qlist">${gq.map(([q,i])=>qhtml(q,i)).join('')}</div>`}).join('')}</div>`}).join('')}
    <div class="row" style="margin-top:20px"><button class="btn primary" id="esub2">Nộp bài</button></div><div id="eres"></div>`;
  window.scrollTo(0,0);
  const prog=()=>{$('#eprog').textContent=`Đã làm ${Q.filter((q,i)=>answered(i)).length}/${N}`};
  $$('[data-play]',root).forEach(b=>b.onclick=()=>{const i=+b.dataset.play;if(done||plays[i]<=0)return;plays[i]--;
    b.querySelector('span').textContent=plays[i]?`(còn ${plays[i]} lần)`:'(hết lượt nghe)';speak(Q[i].audio,false,b);if(!plays[i])b.disabled=true});
  $$('.opt',root).forEach(b=>b.onclick=()=>{if(done)return;const i=+b.dataset.q;ans[i]=+b.dataset.k;
    $$(`.opt[data-q="${i}"]`,root).forEach(x=>x.classList.toggle('sel',x===b));prog()});
  $$('[data-in]',root).forEach(inp=>inp.oninput=()=>{if(done)return;typed[+inp.dataset.in]=inp.value;prog()});
  const clock=$('#eclock');
  A.addTimer(setInterval(()=>{if(done)return;left--;clock.textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;clock.classList.toggle('low',left<300);if(left<=0)submit(true)},1000));
  let confirmT=0;
  const trySubmit=e=>{const blank=Q.filter((q,i)=>!answered(i)).length;
    if(blank&&Date.now()-confirmT>4000){confirmT=Date.now();e.currentTarget.textContent=`Còn ${blank} câu trống, bấm lần nữa để nộp`;return}
    submit(false)};
  $('#esub').onclick=trySubmit; $('#esub2').onclick=trySubmit;
  function submit(timeout){
    if(done)return; done=true; A.cleanup(); A.stopSpeak?A.stopSpeak():('speechSynthesis' in window&&speechSynthesis.cancel());
    const pc={},sc={l:0,r:0,w:0};
    Q.forEach((q,i)=>{const k=q.sec+q.part;
      const ok=q.kind==='input'?typed[i].replace(/\s+/g,'')===q.w2.c:ans[i]>=0&&q.opts[ans[i]].ok;
      pc[k]=(pc[k]||0)+(ok?1:0); if(ok)sc[q.sec]++;
      else if(q.word&&answered(i)&&A.srs&&P.WMAP.has(q.word))A.srs.flag(q.word);
      $('#q'+i).classList.add(ok?'right':'wrong');
      $$(`.opt[data-q="${i}"]`,root).forEach((b,kk)=>{b.disabled=true;if(q.opts[kk].ok)b.classList.add('ok');else if(kk===ans[i])b.classList.add('bad')});
      $$(`[data-in="${i}"]`,root).forEach(x=>{x.disabled=true});
      $$(`[data-play="${i}"]`,root).forEach(b=>{b.disabled=false;b.querySelector('span').textContent='(nghe lại)';b.onclick=()=>speak(q.audio,false,b)});
      const status=ok?'<b style="color:var(--ok)">Đúng</b>':answered(i)?'<b style="color:var(--cinnabar)">Sai</b>':'<b style="color:var(--cinnabar)">Bỏ trống</b>';
      const key=q.kind==='input'?`Đáp án <span class="hz">${esc(q.w2.c)}</span>${typed[i].trim()&&!ok?` · bạn viết <span class="hz">${esc(typed[i].trim())}</span>`:''}`:`Đáp án ${LET[q.opts.findIndex(o=>o.ok)]}`;
      $('#x'+i).innerHTML=`${status} · ${key}${explain(q,ans[i],ok)}`;
    });
    const s=sc.l+sc.r+sc.w, pass=s>=PASS;
    S.exams=(S.exams||[]).concat({d:new Date().toLocaleString('vi-VN',{dateStyle:'short',timeStyle:'short'}),l:sc.l,r:sc.r,w:sc.w,s,mode:'hsk2',lv:2,max:MAX,pass:PASS,parts:PARTS.map(k=>pc[k]||0)}).slice(-30); save();
    A.addXP(10+s,'Đề mô phỏng dạng HSK 2',`${s}/${MAX} điểm · Nghe ${sc.l}/25 · Đọc ${sc.r}/25 · Viết ${sc.w}/10`);
    $('#eres').innerHTML=`<div class="result" style="margin-top:24px"><div class="seal ${pass?'':'long'}">${pass?'良':'加油'}</div>
      <h2>${s} / ${MAX} điểm</h2><p class="gloss">${timeout?'Hết giờ, bài đã được nộp. ':''}${pass?`Qua mốc tham khảo ${PASS} điểm`:`Chưa tới mốc tham khảo ${PASS} điểm, cố lên nhé`}</p>
      <div class="rstats"><div><b>${sc.l}/25</b><small>Nghe</small></div><div><b>${sc.r}/25</b><small>Đọc</small></div><div><b>${sc.w}/10</b><small>Viết</small></div></div>
      <div class="hsk-parts">${PARTS.map(k=>`<div><span>${PNAME[k]}</span><b>${pc[k]||0}/${COUNT[k]}</b></div>`).join('')}</div>
      <p class="meta">Thang điểm và mốc ${PASS} do web đặt để bạn tự so sánh giữa các lần làm, không phải tiêu chuẩn chính thức. Đây là bài luyện tập tham khảo, không phải đề thi chính thức.</p>
      <div class="row"><button class="btn primary" id="eagain">Làm đề mới</button><button class="btn" id="ehome">Xem lịch sử</button></div></div>`;
    $('#esub').disabled=true; $('#esub2').hidden=true;
    $('#eagain').onclick=()=>run(root); $('#ehome').onclick=()=>home(root);
    $('#eres').scrollIntoView({block:'start'});
    A.toast(`Bạn được ${s}/${MAX} điểm. Kéo xuống để xem từng câu.`);
  }
}
})();
