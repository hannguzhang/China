/* ================= Giải thích sau khi trả lời · phân loại từ · chạm từ để xem nghĩa =================
   Chỉ hiển thị, không ghi gì vào tiến độ hay SRS.
   - A.wordInfo(h): thông tin và nhóm của một từ. Nhóm: core (thẻ học trong data-hsk1.js) · mo (từ mở rộng) · bo (bổ sung để hiểu câu) · np (kiến thức ngữ pháp) · num (số ghép).
   - A.tap(câu): câu tiếng Trung thành từng từ chạm được; từ ngoài thẻ học có gạch chấm.
   - A.explain.*: khối giải thích dùng chung cho các bài tập. */
(function(){
const A=window.App, {ALLWORDS,ALLSENTS,S,$,$$,esc,pyHTML,pyPlain,ICON,speak,toneOf}=A;
const WMAP=new Map((A.KNOWN_WORDS||ALLWORDS).map(w=>[w.h,w]));
const EXT=new Map((window.EXT_WORDS||'').trim().split('\n').map(l=>{const [h,p,m,pos,k]=l.split('|');return [h,{h,p,m,pos,k}]}));
const NOTES=new Map((window.WORD_NOTES||'').trim().split('\n').map(l=>{const i=l.indexOf('|');return [l.slice(0,i),l.slice(i+1)]}));
const DIG={零:'líng',一:'yī',二:'èr',三:'sān',四:'sì',五:'wǔ',六:'liù',七:'qī',八:'bā',九:'jiǔ',十:'shí',百:'bǎi'};
const KIND={core:'Thẻ học',mo:'Từ mở rộng',bo:'Từ bổ sung để hiểu câu',np:'Từ thuộc kiến thức ngữ pháp',num:'Số ghép'};
/* từ cốt lõi đồng thời là từ ngữ pháp */
const GRAMW=new Set('是 有 在 不 没 没有 很 的 了 吗 呢 吧 过 着 地 想 要 会 能 几 多少 比 太 都 也 还 和 跟 从 到 别 请 还是 谁 什么 哪 哪儿 哪里 怎么 这 那 这些 那些 们 个 正在 正 再 就 最 非常 真 常 常常 一起 一块儿 先 马上 有时 一边'.split(' '));
function num(h){let n=0,ok=true;const D='零一二三四五六七八九';let cur=0;for(const c of h){if(c==='百'){n+=(cur||1)*100;cur=0}else if(c==='十'){n+=(cur||1)*10;cur=0}else{const i=D.indexOf(c);if(i<0)ok=false;cur=i}}return ok?n+cur:null}
function info(h){
  const w=WMAP.get(h); if(w)return {kind:'core',h,p:w.p,m:w.m,U:w.U,gram:GRAMW.has(h)};
  const x=EXT.get(h); if(x)return {kind:x.k,h,p:x.p,m:x.m,pos:x.pos};
  /* tính từ lặp AABB của một từ đã có (干干净净, 高高兴兴) */
  if(h.length===4&&h[0]===h[1]&&h[2]===h[3]&&h[0]!==h[2]&&h!=='学学习习'){const y=info(h[0]+h[2]);if(y&&y.p.split(' ').length===2){const [a,b]=y.p.split(' ');return {...y,h,p:`${a} ${a} ${b} ${b}`,m:y.m+' (dạng lặp, nhấn mạnh)'}}}
  if([...h].length>1&&[...h].every(c=>DIG[c]))return {kind:'num',h,p:[...h].map(c=>DIG[c]).join(' '),m:'số '+num(h)};
  return null;
}
A.wordInfo=info; A.KIND=KIND; A.EXT=EXT;
/* tách chữ Hán thành từ: ít chữ lạ nhất, rồi ít từ nhất */
/* từ của HSK 5–6 dễ bị ghép nhầm qua ranh giới hai từ (25/12/2026): 一个|人, 早晚|会, 身体|会, 赶不上|车, 存在|于, 保存|在, 再|见过面, 看来看去, 晚|点儿, 听他的|话 */
const tachNham=(w,c,i)=>i>0&&((w==='个人'&&/[一二两三四五六七八九十百千几这那每哪半多]/.test(c[i-1]))||(w==='晚会'&&c[i-1]==='早')||(w==='体会'&&c[i-1]==='身')||(w==='上车'&&c[i-1]==='不')||(w==='在于'&&c[i-1]==='存')||(w==='存在'&&c[i-1]==='保')||(w==='为了'&&c[i-1]==='选')||(w==='上来'&&c[i-1]==='头')||(w==='得了'&&/[取赢获]/.test(c[i-1]))||(w==='大地'&&c[i-1]==='极')
  ||(w==='的话'&&c.slice(Math.max(0,i-4),i).includes('听')))||(w==='还有'&&c[i+2]==='待')||(w==='看来'&&c[i+2]==='看')||(w==='再见'&&(c[i+2]==='面'||(c[i+2]==='过'&&c[i+3]==='面')))||(w==='晚点'&&c[i+2]==='儿')||(w==='不同'&&/[我你他她]/.test(c[i+2]||''));
/* 的话 cuối vế vẫn là "lời của ai" khi đứng sau người hoặc lời nói (29/12/2026): 他的|话, 老师的|话, 没有多余的|话; còn lại là "nếu": 下雨的话 */
const LOI=/(?:[我你您他她们说]|老师|医生|父亲|母亲|奶奶|孩子|对方|别人|朋友|经理|说过|说出来|多余|最温暖|新年|小时|大而空)$/;
function seg(t){
  const c=[...t],n=c.length,b=new Array(n+1).fill(null); b[0]={x:0,k:0,w:[]};
  for(let i=0;i<n;i++){if(!b[i])continue;
    for(let L=1;L<=Math.min(5,n-i);L++){const w=c.slice(i,i+L).join(''),ok=info(w); if(!ok&&L>1)continue;
      if((w==='有的'&&c[i-1]==='所')||(w==='的话'&&i>0&&(i+L<n||LOI.test(c.slice(0,i).join('')))))continue;   /* 所有|的 · 他的|话使…, 他的|话, 说的|话; 的话 (nếu) đứng cuối vế */
      if(tachNham(w,c,i))continue;
      const z={x:b[i].x+(ok?0:1),k:b[i].k+1,w:[...b[i].w,w]},o=b[i+L]; if(!o||z.x<o.x||(z.x===o.x&&z.k<o.k))b[i+L]=z}}
  return b[n].w;
}
const HAN=/[㐀-鿿]+/g;
/* tách theo các từ đã cách sẵn nếu mọi từ đều biết, nếu không thì tách lại cả cụm */
function parts(src){
  if(/\s/.test(src)){
    const toks=src.trim().split(/\s+/).map(t=>t.match(/^([^，。？！、：；]*)(.*)$/)).map(m=>[m[1],m[2]]);
    if(toks.every(([w])=>!w||info(w)))return toks.flatMap(([w,e])=>[...(w?[w]:[]),...(e?[e]:[])]);
  }
  const s=src.replace(/\s+/g,''),out=[]; let at=0;
  s.replace(HAN,(m,i)=>{if(i>at)out.push(s.slice(at,i));out.push(...seg(m));at=i+m.length;return m}); if(at<s.length)out.push(s.slice(at));
  return out;
}
A.parts=parts;
const isHan=w=>/[㐀-鿿]/.test(w);
/* onlyExt: chỉ từ ngoài thẻ học chạm được (ở nơi chạm cả dòng đã có việc khác, như nghe câu) */
A.tap=(src,onlyExt)=>parts(src).map(w=>{if(!isHan(w))return esc(w);const x=info(w);if(!x||(onlyExt&&(x.kind==='core'||x.kind==='num')))return esc(w);
  return `<span class="xw ${x.kind==='core'||x.kind==='num'?'':'xo'}" role="button" tabindex="0" data-xw="${w}">${w}</span>`}).join('');
/* từ ngoài danh sách có trong câu */
A.extNote=list=>{const ws=[...new Set(list.flatMap(A.extIn))];return ws.length?`<p class="extnote">Từ ngoài thẻ học trong bài này (gạch chấm, chạm để xem nghĩa, không cần học thuộc): ${ws.map(w=>`<span class="xw xo hz" role="button" tabindex="0" data-xw="${w}">${w}</span>`).join(' · ')}</p>`:''};
A.extIn=src=>[...new Set(parts(src).filter(w=>{const x=info(w);return x&&x.kind!=='core'&&x.kind!=='num'}))];

/* ---------- bảng nhỏ khi chạm từ ---------- */
let sheet=null;
function closeSheet(){if(sheet){sheet.remove();sheet=null}}
function openSheet(h){
  closeSheet(); const x=info(h); if(!x)return;
  const ext=x.kind!=='core'&&x.kind!=='num';
  sheet=document.createElement('div'); sheet.className='xsheet'; sheet.setAttribute('role','dialog'); sheet.setAttribute('aria-label','Nghĩa của từ '+h);
  sheet.innerHTML=`<div class="xshead"><span class="hz">${h}</span>${pyHTML(x.p)}<button class="say" aria-label="Nghe từ">${ICON.spk}</button><button class="xsx" aria-label="Đóng">×</button></div>
    <div>${esc(x.m)}${x.pos?` <span class="meta">(${esc(x.pos)})</span>`:''}</div>
    <div class="xtags"><span class="xtag k-${x.kind}">${KIND[x.kind]}</span>${x.gram?'<span class="xtag k-np">từ ngữ pháp</span>':''}${x.U?`<span class="xtag">Bài ${A.bn(x.U)}</span>`:''}${x.kind==='core'?A.capTag(WMAP.get(h)):''}</div>
    ${ext?'<p class="meta">Không phải thẻ học của chương trình, không cần học thuộc. Bạn không bỏ sót từ nào trong bài.</p>':''}
    ${NOTES.has(h)?`<p class="xsn">${esc(NOTES.get(h))}</p>`:''}`;
  document.body.appendChild(sheet);
  $('.say',sheet).onclick=e=>speak(h,false,e.currentTarget); $('.xsx',sheet).onclick=closeSheet;
}
A.openSheet=openSheet;
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('[data-xw]');
  if(t){e.stopPropagation();e.preventDefault();openSheet(t.dataset.xw);return}
  if(sheet&&!sheet.contains(e.target))closeSheet();
},true);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')return closeSheet();
  const t=e.target.closest&&e.target.closest('[data-xw]'); if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();openSheet(t.dataset.xw)}
},true);
window.addEventListener('hashchange',closeSheet);

/* ---------- nhận ra điểm ngữ pháp trong câu ---------- */
const VERB=new Set('去 来 做 看 买 吃 喝 学 学习 说 写 读 教 考 听 唱 打 玩儿 睡 睡觉 起床 走 跑 坐 站 回 回家 出去 进来 进去 出来 回来 回去 到 住 穿 洗 找 用 送 给 拿 花 等 帮 帮忙 开 关 放 工作 上班 下班 上课 下课 上学 放学 上网 唱歌 打球 打电话 说话 吃饭 休息 准备 动 见 见面 叫 问 回答 介绍 告诉 认识 知道 记 记住 忘 忘记 试 爱 喜欢 想 开会 请假 看见 看到 听见 听到 打车 开车 上车 下车 看病 读书 听写 开玩笑 笑 回到 来到 干 干什么 起 起来 坐下'.split(' '));
const ADJ=new Set('好 多 少 早 晚 大 小 高 坏 新 老 快 慢 冷 热 忙 累 难 干净 白 贵 远 饿 渴 好吃 好看 好听 好玩儿 有名 重要 一样 对 错 差 高兴 认真 明白 有用 重 生气'.split(' '));
const MEAS=new Set('个 本 口 块 次 岁 杯 页 间 点 分 年 天 月 号 元 毛 小时'.split(' '));
const isNum=t=>/^[零一二三四五六七八九十百两半几]+$/.test(t);
const byT=t=>(A.gram.list.find(x=>x.g.t===t));
function clausesOf(src,tokens){
  const raw=/\s/.test(src)?src:parts(src).join(' ');
  return raw.split(/[，。？！、：]/).map(c=>c.trim().split(/\s+/).filter(Boolean)).filter(c=>c.length);
}
function points(src){
  const t=parts(src).filter(isHan), j=' '+t.join(' ')+' ', has=x=>t.includes(x), q=/？/.test(src), out=[];
  const add=n=>{if(byT(n)&&!out.includes(n))out.push(n)}, cl=clausesOf(src);
  const nx=x=>t[t.indexOf(x)+1];
  if(has('比'))add('So sánh với 比');
  if(has('从'))add('从…到…');
  if(t.filter(x=>x==='一边').length>1)add('一边…一边… và câu ghép');
  if(has('还是')&&q)add('Câu hỏi lựa chọn với 还是');
  if(has('有的')||has('别的'))add('有的…有的… và 别的');
  t.forEach((x,i)=>{if(x==='过'&&VERB.has(t[i-1])&&t[i+1]!=='马路')add('过: đã từng')});
  if(has('太')&&cl.some(c=>c.includes('太')&&c[c.length-1]==='了'))add('太…了');
  if(has('别'))add('Yêu cầu: 请 và 别');
  if(has('地')&&VERB.has(nx('地')))add('Trợ từ 地');
  if(has('可以'))add('可以: được, được phép');
  t.forEach((x,i)=>{if(x==='不'&&t[i-1]===t[i+1]&&t[i-1])add('Câu hỏi chính phản')}); if(has('是不是'))add('Câu hỏi chính phản');
  t.forEach((x,i)=>{if(x==='多'&&['大','远','高'].includes(t[i+1])&&q)add('Hỏi mức độ: 多 + tính từ')});
  if(has('几')||has('多少'))add('Hỏi số lượng: 几 và 多少');
  if(['谁','什么','哪','哪儿','哪里','怎么'].some(has)&&q)add('Từ để hỏi: 谁, 什么, 哪儿, 怎么');
  if(has('吗'))add('Câu hỏi với 吗');
  if(cl.some(c=>c.length<=3&&c[c.length-1]==='呢'&&!c.some(x=>VERB.has(x))))add('Hỏi lại với 呢');
  if(has('正在')||has('正')||t.some((x,i)=>x==='在'&&VERB.has(t[i+1])))add('Đang làm: 在 / 正在 … 呢');
  t.forEach((x,i)=>{if((x==='没有'||x==='没')&&(VERB.has(t[i+1])||t[i+1]==='过'))add('没有 + động từ: chưa, không xảy ra')});
  t.forEach((x,i)=>{if(x==='没有'&&t[i+1]&&ADJ.has(t[i+2]))add('Không bằng: A 没有 B')});
  if((has('会')&&nx('会'))||has('能'))add('会 và 能');
  t.forEach((x,i)=>{if((x==='想'||x==='要')&&(VERB.has(t[i+1])||(x==='要'&&isNum(t[i+1]||''))))add('想 và 要')});
  if(cl.some(c=>c[c.length-1]==='了'&&c.length<=2&&['下雨','上课','下课','放假'].includes(c[0])))add('Câu không có chủ ngữ');
  t.forEach((x,i)=>{if(x==='了'&&VERB.has(t[i-1])&&t[i+1]&&cl.some(c=>c.includes('了')&&c[c.length-1]!=='了'))add('了 sau động từ: việc đã hoàn thành')});
  if(cl.some(c=>c[c.length-1]==='了'&&!c.includes('太')))add('了 cuối câu: tình huống thay đổi');
  if(has('吧'))add('Đề nghị với 吧');
  if(has('请')&&!has('别'))add('Yêu cầu: 请 và 别');
  if(['非常','真','最'].some(has))add('Mức độ: 非常, 真, 最');
  if(has('一起')||has('一块儿')||has('都'))add('都, 一起, 一块儿');
  if(has('常')||has('常常')||has('再'))add('常, 常常 và 再');
  if(has('先')||has('马上')||has('有时')||has('有时候'))add('先, 马上, 有时');
  if(has('还')||has('也'))add('也 và 还');
  if(has('跟')||has('和'))add('和 và 跟');
  if(t.some((x,i)=>x==='在'&&i>0&&t.slice(i+2).some(v=>VERB.has(v))&&!VERB.has(t[i+1])))add('Thứ tự trong câu'); else if(t.some((x,i)=>(x==='在')&&!VERB.has(t[i+1])))add('Vị trí với 在');
  if(/ (桌子|房间|书包|床|山|书|学校|地图|手机|包) (上|里) /.test(j)||/(上|下|前|后|里|外|左|右|旁)边 /.test(j))add('Từ chỉ vị trí đặt sau danh từ');
  if(has('是')&&cl.some(c=>c.includes('是')&&c[c.length-1]==='的'&&['新','男','女','白'].includes(c[c.length-2])))add('是: nói đặc điểm và nói ở đó là gì');
  if(has('有')||has('没有')&&!out.length)add('Câu chữ 有');
  if(has('是'))add('Câu chữ 是');
  if(has('不')&&!out.includes('Câu hỏi chính phản'))add('Phủ định 不 và 没有');
  t.forEach((x,i)=>{if(x==='很'&&ADJ.has(t[i+1]))add('Tính từ làm vị ngữ với 很')});
  if(t.some((x,i)=>isNum(x)&&['月','号','点'].includes(t[i+1]))||has('星期'))add('Cách nói ngày, giờ và tiền');
  if(t.some((x,i)=>isNum(x)&&['个','本','口','杯','页','间'].includes(t[i+1])))add('Lượng từ');
  if(['这','那','这些','那些'].some(has))add('Chỉ định: 这, 那, 这些, 那些');
  if(has('的'))add(t[t.length-1]==='的'?'Sở hữu với 的':'Định ngữ đứng trước danh từ');
  if(!out.length&&t.some(x=>VERB.has(x)))add('Câu động từ');
  return out;
}
A.gramPoints=src=>points(src).map(byT);
let PT=null; const ptOf=s=>{if(!PT)PT=new Map(ALLSENTS.map(x=>[x.h,points(x.raw)]));return PT.get(s.h)||points(s.raw||s.h)};
const clean=s=>(s.tokens||[]).length>=2&&(s.tokens||[]).length<=9;
/* câu tương tự: cùng điểm ngữ pháp chính, ưu tiên câu thuộc các bài đã học tới */
function similar(src,not){
  const ps=points(src),lim=Math.max(S.unit||1,1),skip=new Set([src.replace(/\s+/g,''),...(not||[])]);
  for(const p of ps){const L=ALLSENTS.filter(s=>!skip.has(s.h)&&clean(s)&&ptOf(s).slice(0,3).includes(p));
    const pick=L.filter(s=>s.U<=lim)[0]||L[0]; if(L.length){const near=L.filter(s=>s.U<=lim);const arr=near.length?near:L;return {s:arr[Math.floor(Math.random()*Math.min(arr.length,6))]||pick,p}}}
  return null;
}
/* câu ví dụ cho một từ, khác câu đang hỏi */
function exampleOf(h,not){
  const lim=Math.max((WMAP.get(h)||{}).U||1,S.unit||1), skip=new Set(not||[]);
  const hit=ALLSENTS.filter(s=>s.tokens.includes(h)&&!skip.has(s.h)), part=[...h].length===1?ALLSENTS.filter(s=>!skip.has(s.h)&&s.tokens.some(t=>t.includes(h))):[];
  const ok=hit.filter(s=>s.U<=lim&&s.tokens.length>1); const L=ok.length?ok:hit.length?hit:part;
  return L.length?L[Math.floor(Math.random()*Math.min(L.length,5))]:null;
}
/* ghi nhớ cho một từ */
function wordNote(h){
  const w=WMAP.get(h); if(!w)return '';
  const out=[]; if(NOTES.has(h))out.push(esc(NOTES.get(h)));
  const c=[...h].filter(x=>x!=='儿');
  if(c.length>1&&c.every(x=>WMAP.has(x)))out.push(`Ghép từ ${c.map(x=>`<span class="hz">${x}</span> (${esc(WMAP.get(x).m.replace(/\s*\(.*?\)/g,''))})`).join(' + ')}; nghĩa cả từ không phải lúc nào cũng là phép cộng.`);
  if(w.pinyinNote)out.push(esc(A.CURRICULUM.NOTE_TEXT[w.pinyinNote])+'.');
  return out.join(' ');
}

/* ---------- các khối HTML ---------- */
const say=h=>`<button class="say xsay" data-say="${esc(h)}" aria-label="Nghe">${ICON.spk}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.xsay');if(b){e.stopPropagation();speak(b.dataset.say,false,b)}},true);
/* pinyin cho câu chưa ghi sẵn: ghép từ pinyin từng từ, áp dụng biến điệu 一 / 不 và khinh thanh thường gặp */
function pyOf(src){
  const t=parts(src), out=[]; const tn=w=>{const x=w&&info(w);return x?toneOf(x.p.split(' ')[0]):0};
  t.forEach((w,i)=>{if(!isHan(w)){if(out.length)out[out.length-1]+=({'，':',','。':'.','？':'?','！':'!','、':',','：':':'})[w]||'';return}
    const x=info(w); if(!x){if(w==='儿'&&t[i-1]==='无')out.push('ér');return} let p=x.p.split(' ').reduce((r,y)=>r+(r&&/^[aāáǎàeēéěèoōóǒò]/.test(y)?"'":r&&/^[A-Z]/.test(y)?' ':'')+y,''); const a=t[i-1],b=t[i+1];
    if(w==='一'&&b&&isHan(b)&&a!=='第'&&a!=='星期'&&!['月','号','点','楼'].includes(b))p=tn(b)===4||b==='个'?'yí':'yì';
    if(w==='不'&&b&&isHan(b))p=a===b?'bu':tn(b)===4?'bú':'bù';
    /* chữ đa âm theo ngữ cảnh (mẫu ngữ pháp HSK 4, 24/12/2026): 也得 děi · 来不了, 来得了 liǎo · 得了第一名 dé · 睡不着, 没睡着 zháo · 种着 zhòng · 得马上… děi · 一打 dá · 贵点儿 diǎnr · 啊 đầu câu */
    if(w==='得'&&b&&isHan(b)&&a==='也')p='děi';
    if(w==='得'&&a&&!isHan(a)&&b&&isHan(b)&&!['了','很','不','多'].includes(b))p='děi'; if(w==='得'&&!a&&b==='这')p='dé';
    if(w==='得'&&b==='了'&&!(a&&VERB.has(a)))p='dé';
    if(w==='了'&&((a==='不'&&t[i-2]&&isHan(t[i-2]))||(a==='得'&&VERB.has(t[i-2]))))p='liǎo';
    if(w==='着'&&(a==='不'||(a==='睡'&&t[i-2]==='没')))p='zháo';
    if(w==='种'&&(b==='着'||b==='了'||(['树','花'].includes(b)&&!['这','那','哪','一','两','几','各','每','多'].includes(a))))p='zhòng';
    if(w==='不'&&a&&isHan(a)&&(b==='了'||b==='着'||(a==='说'&&b==='定')))p='bu';
    if(w==='不'&&['坐','站','说','看','听','找','买','吃','想','赶','写','睡','学','记','做'].includes(a)&&['住','上','出','出来','起来','下来','下去','完','到','懂','见','清楚','开','动'].includes(b))p='bu';   /* 看不懂, 坐不住: bổ ngữ khả năng */
    /* mẫu ngữ pháp HSK 5 (25/12/2026): 急不得 bu dé · 睡着了 zháo · 第三行, 两行字 háng · 把…还给 huán · 只会 zhǐ · 你得早点儿, 早晚得 děi · 种菜 zhòng · 有空儿 kòngr · 画画儿 huàr · 起不来 bu · 两地 dì · 没看头 tou */
    const SO=/^[一二两三四五六七八九十百千几每半]+$/;
    if(w==='得'&&a==='不')p='dé'; if(w==='不'&&b==='得'&&t[i+2]!=='不')p='bu';
    if(w==='着'&&a==='睡'&&b==='了')p='zháo';
    if(w==='行'&&a&&SO.test(a)&&(!b||!isHan(b)||['字','树'].includes(b)))p='háng';
    if(w==='还'&&b==='给'&&t.slice(0,i).includes('把'))p='huán';
    if(w==='只'&&b&&isHan(b)&&!(a&&(SO.test(a)||['这','那','哪','多'].includes(a))))p='zhǐ';
    if(w==='得'&&['我','你','您','他','她','我们','你们','他们','她们','咱们','早晚'].includes(a)&&b&&isHan(b)&&!['了','第'].includes(b))p='děi';
    if(w==='种'&&['菜','起','橘子'].includes(b)&&!['这','那','哪','一','两','几','各','每','多'].includes(a))p='zhòng';
    /* mẫu ngữ pháp HSK 6 (25/12/2026): một, hai, mấy, cái… 扇 cửa shàn · 第二卷, bộ sách ba 卷 juàn */
    /* bài tập HSK 6: 总得 děi · 的地 dì · 为大家所接受 wéi · 尽可能 jǐn · 张家 Zhāng · 集中精神 jīngshén */
    if(w==='得'&&a==='总')p='děi'; if(w==='地'&&a==='的')p='dì'; if(w==='尽'&&b==='可能')p='jǐn'; if(w==='精神'&&a==='集中')p='jīngshén';
    if(w==='为'){const k=t.indexOf('所',i+2);if(k>0&&k-i<=3&&!['房子','学校','医院','大学'].includes(t[k+1]))p='wéi'}
    if(w==='张'&&b==='家'&&!(a&&(SO.test(a)||['这','那','哪'].includes(a))))p='Zhāng';
    if(w==='扇'&&a&&(SO.test(a)||['这','那','哪'].includes(a)))p='shàn';
    if(w==='卷'&&a&&(t[i-2]==='第'||/^第/.test(a)||(SO.test(a)&&(t.includes('小说')||t.includes('著作')))))p='juàn';
    if(w==='空'&&b==='儿')p='kòngr'; if(w==='画'&&b==='儿')p='huàr';
    if(w==='不'&&a==='起'&&b==='来')p='bu';
    if(w==='地'&&(a==='两'||a==='各'))p='dì';
    /* 25/12/2026: 这只是 zhǐ · 在地上, 地下 dì · 长得 zhǎng · 评为, 选为 wéi */
    if(w==='只'&&b==='是')p='zhǐ';
    if(w==='地'&&(b==='上'||b==='下')&&(!a||!isHan(a)||['在','从','把','往','到','空','雪','草'].includes(a)))p='dì';
    if(w==='长'&&b==='得')p='zhǎng';
    if(w==='为'&&['评','选','评选','当选','结','称','分'].includes(a))p='wéi';
    if(w==='头'&&['看','吃','听','学'].includes(a)&&!(b&&isHan(b)))p='tou';
    if(w==='打'&&['一','两','半'].includes(a)&&b&&isHan(b)&&!t.slice(i).includes('就'))p='dá'; if(w==='倒'&&a==='摔')p='dǎo';
    if(w==='点'&&b==='儿')p='diǎnr';
    if(w==='啊'&&!(a&&isHan(a)))p=b==='？'?'á':t[i+2]==='原来'?'à':'ā';
    if(w==='个')p='ge'; if(w==='过'&&(VERB.has(a)||a==='听说'))p='guo'; if(w==='上'&&['桌子','床','山','说明书'].includes(a)||w==='上'&&a==='头'&&b==='来')p='shang';
    out.push(p)});
  return out.join(' ');
}
const line=(h,p,m)=>(p=p||pyOf(h),0)||`<div class="xline">${say(h.replace(/\s+/g,''))}<div><span class="hz">${A.tap(h)}</span>${p?` <span class="xp">${esc(p)}</span>`:''}${m?`<div class="xm">${esc(m)}</div>`:''}</div></div>`;
const wline=w=>line(w.h,pyPlain(w.p),w.m);
const row=(t,html,cls='')=>html?`<div class="xrow ${cls}"><b>${t}</b><div>${html}</div></div>`:'';
const gloss=src=>parts(src).filter(isHan).map(w=>{const x=info(w);return x?`<span class="xg ${x.kind==='core'||x.kind==='num'?'':'xo'}"><span class="hz">${w}</span> ${esc(x.m.replace(/\s*\(.*?\)/g,'').split(/[;]/)[0])}</span>`:''}).join('');
const lateTag=x=>x&&x.unit>Math.max(S.unit||1,1)?` <span class="xtag">học ở bài ${A.bn(x.unit)}</span>`:'';
const pointRow=src=>{const ps=A.gramPoints(src).slice(0,2);return ps.map(x=>`<div class="xpt"><b>${esc(x.g.t)}</b>${lateTag(x)}<br><span class="xf">${esc(x.g.f)}</span><br>${esc(x.g.d)}</div>`).join('')};
/* khung: trả lời đúng thì thu gọn phần giải thích, trả lời sai thì mở sẵn */
function frame(ok,head,body){
  if(!body)return `<div class="xpl">${head}</div>`;
  return `<div class="xpl">${head}<details ${ok?'':'open'}><summary>${ok?'Giải thích thêm':'Giải thích'}</summary>${body}</details></div>`;
}
const optWord=w=>`<span class="hz">${w.h}</span> ${esc(pyPlain(w.p))}: ${esc(w.m)}`;
const E={};
E.seg=seg; E.points=points; E.wordNote=wordNote; E.example=exampleOf; E.similar=similar; E.gloss=gloss; E.line=line;
/* câu hỏi về một từ. o.opts: các từ trong lựa chọn; o.pick: từ đã chọn; o.sent: câu chứa từ (điền chỗ trống); o.why: lý do riêng */
E.word=(w,o={})=>{
  const others=(o.opts||[]).filter(x=>x&&x.h!==w.h), pick=o.pick&&o.pick.h!==w.h?o.pick:null, s=o.sent;
  const ex=exampleOf(w.h,s?[s.h]:[]);
  let why=o.why||'';
  if(!why&&s)why=`Câu đủ nghĩa là “${esc(s.m)}”, chỗ trống cần <span class="hz">${w.h}</span> (${esc(w.m)}).`;
  if(!why)why=`<span class="hz">${w.h}</span> đọc là ${esc(pyPlain(w.p))}, nghĩa là “${esc(w.m)}”.`;
  let no=''; if(pick)no=`Bạn chọn ${optWord(pick)}${s?', đặt vào câu này thì không hợp nghĩa':''}.`;
  const rest=others.filter(x=>!pick||x.h!==pick.h);
  if(rest.length&&!o.brief)no+=`${no?'<br>':''}Còn lại: ${rest.map(optWord).join(' · ')}`;
  return frame(o.ok,s?line(s.raw||s.h,s.p,s.m):wline(w),
    row('Vì sao đúng',why)+row('Các đáp án khác',no)+row('Ghi nhớ',wordNote(w.h))+(s?row('Ngữ pháp',pointRow(s.raw||s.h)):'')+(ex?row('Ví dụ tương tự',line(ex.raw,ex.p,ex.m)):''));
};
/* câu hỏi về cả câu. o.opts: các câu trong lựa chọn; o.pick: câu đã chọn; o.extra: dòng thêm */
E.sent=(s,o={})=>{
  const src=s.raw||s.h, sm=similar(src,(o.opts||[]).map(x=>x.h)), pick=o.pick&&o.pick.h!==s.h?o.pick:null;
  return frame(o.ok,o.nohead?'':line(src,s.p,s.m),
    (o.extra||'')+row('Từng từ',`<div class="xgl">${gloss(src)}</div>`)
    +(pick?row('Bạn chọn',`“${esc(pick.m)}” là nghĩa của câu <span class="hz">${A.tap(pick.raw||pick.h)}</span> <span class="xp">${esc(pick.p||'')}</span>`):'')
    +row('Cấu trúc',pointRow(src))+(sm?row('Ví dụ tương tự',line(sm.s.raw,sm.s.p,sm.s.m)):''));
};
/* câu bài tập ngữ pháp: q = [câu, lựa chọn, nghĩa] của thẻ g; pick = lựa chọn đã chọn */
E.gram=(g,q,pick,ok)=>{
  const [s,opts,m]=q, fill=s.includes('___'), full=fill?s.replace('___',opts[0]):opts[0], i=g.q.indexOf(q), why=(g.det&&g.det.q&&g.det.q[i])||[];
  const no=opts.slice(1).map((x,k)=>why[k]?`<div class="${x===pick?'xbad':''}">${why[k].startsWith(x+' ')?'':`<span class="hz">${esc(x)}</span>: `}${esc(why[k])}${x===pick?' (bạn chọn)':''}</div>`:'').join('');
  const ex=g.ex.find(([h])=>h!==full)||g.ex[0], x=A.gram.list.find(y=>y.g===g);
  const sm=ALLSENTS.find(y=>y.h!==full&&y.U<=Math.max(S.unit||1,x?x.unit:1)&&clean(y)&&ptOf(y)[0]===g.t);
  return frame(ok,line(full,'',m),
    row('Từng từ',`<div class="xgl">${gloss(full)}</div>`)
    +row('Vì sao đúng',`${esc(g.t)}: <span class="xf">${esc(g.f)}</span><br>${esc(g.det?g.det.v:g.d)}`)+row('Các đáp án khác',no)
    +row('Ghi nhớ',esc(g.d))+row('Ví dụ tương tự',sm?line(sm.raw,sm.p,sm.m):line(ex[0],'',ex[1])));
};
/* thanh điệu */
const TD={1:'thanh 1 cao và ngang',2:'thanh 2 đi từ giữa lên cao',3:'thanh 3 xuống thấp rồi hơi lên',4:'thanh 4 rơi nhanh từ cao xuống thấp',0:'thanh nhẹ, đọc ngắn và nhẹ'};
E.tone=(w,pickP,ok)=>{
  const a=w.p.split(' '),b=pickP?pickP.split(' '):[], diff=a.map((x,i)=>b[i]&&b[i]!==x?`<b>${esc(x)}</b>: ${TD[toneOf(x)]}; bạn chọn ${esc(b[i])} (${TD[toneOf(b[i])]})`:'').filter(Boolean);
  const ex=exampleOf(w.h);
  return frame(ok,wline(w),row('Vì sao đúng',a.map(x=>`${esc(x)}: ${TD[toneOf(x)]}`).join(' · '))+row('So với lựa chọn của bạn',ok?'':diff.join('<br>'))+row('Ghi nhớ',wordNote(w.h))+(ex?row('Ví dụ tương tự',line(ex.raw,ex.p,ex.m)):''));
};
E.TD=TD;
/* thứ tự từ: mine, right là mảng từ */
E.order=(s,mine,ok)=>{
  let extra='';
  if(!ok){const i=s.tokens.findIndex((t,k)=>t!==mine[k]);
    if(i>=0)extra=row('Chỗ lệch đầu tiên',`Ở vị trí ${i+1} cần <span class="hz">${s.tokens[i]}</span> (${esc((info(s.tokens[i])||{m:''}).m)}), bạn đặt <span class="hz">${mine[i]}</span> (${esc((info(mine[i])||{m:''}).m)}).`)+row('Câu của bạn',`<span class="hz">${mine.map(esc).join('')}</span>`)}
  return E.sent(s,{ok,extra});
};
/* dùng chung cho A.runMC */
E.mc=(r,k,ok)=>{
  try{
    if(r.explain)return r.explain(k,ok)||'';
    const pick=k>=0?r.options[k]:null;
    if(r.gq)return E.gram(r.gq.g,r.gq.q,pick&&pick.v,ok);
    if(r.sent)return E.sent(r.sent,{ok,pick:pick&&pick.s,opts:r.options.map(o=>o.s).filter(Boolean)});
    if(r.word&&r.word.m!=null)return E.word(r.word,{ok,pick:pick&&pick.w,opts:r.options.map(o=>o.w).filter(Boolean),sent:r.xs,why:r.xwhy});
  }catch(e){console.warn('explain',e)}
  return '';
};
/* lựa chọn viết bằng chữ Hán nhưng không có nghĩa tiếng Việt (bài khóa, đọc hiểu): ghép nghĩa từng từ */
E.glossLine=src=>`<div class="xgl">${gloss(src)}</div>`;
/* mặt sau flashcard: ghi nhớ, cấu trúc của câu ví dụ trên thẻ, một ví dụ khác */
E.more=(w,ex)=>{const e2=exampleOf(w.h,ex?[ex.h]:[]);
  const body=row('Ghi nhớ',wordNote(w.h))+(ex?row('Câu trên thẻ',`<div class="xgl">${gloss(ex.raw)}</div>`)+row('Cấu trúc',pointRow(ex.raw)):'')+(e2?row('Ví dụ khác',line(e2.raw,e2.p,e2.m)):'');
  return body?`<div class="xpl"><details><summary>Giải thích thêm</summary>${body}</details></div>`:''};
/* hỏi – đáp: q, a có {h,p}; m nghĩa; fam loại câu hỏi */
const FAM={time:'Câu hỏi về thời gian nên câu trả lời phải là thời gian.',place:'Câu hỏi về nơi chốn nên câu trả lời phải nói nơi chốn.',who:'Câu hỏi 谁 nên câu trả lời phải là người.',num:'Câu hỏi về số lượng, tuổi, giá nên câu trả lời phải có con số.',choice:'Câu hỏi lựa chọn 还是 nên trả lời bằng một trong hai bên.',what:'Câu hỏi 什么 nên câu trả lời phải nói rõ là gì.',which:'Câu hỏi 哪 nên câu trả lời phải chỉ ra cái nào.',state:'Câu hỏi có / không hoặc hỏi tình trạng, câu trả lời phải đáp đúng điều được hỏi.',
  why:'Câu hỏi lý do (为什么, 怎么 + việc đã xảy ra) nên câu trả lời phải nêu lý do.',how:'Câu hỏi cách làm (怎么 + động từ) nên câu trả lời phải nói làm thế nào, đi bằng gì.',
  how2:'Câu hỏi 怎么样 nên câu trả lời phải nhận xét, đánh giá.',ill:'Câu hỏi về sức khỏe nên câu trả lời phải nói bị làm sao.',name:'Câu hỏi họ tên nên câu trả lời phải nói họ hoặc tên.',
  price:'Câu hỏi giá tiền nên câu trả lời phải có số tiền.',long:'Câu hỏi 多长时间 nên câu trả lời phải nói một khoảng thời gian.',
  opin:'Câu hỏi ý kiến (你觉得…怎么样) nên câu trả lời phải nêu nhận xét.',ask:'Câu nhờ vả, đề nghị (能…吗) nên câu trả lời phải nhận lời hoặc từ chối.'};
E.qa=(x,o={})=>{const pick=o.pick&&o.pick.h!==x.a.h?o.pick:null;
  return frame(o.ok,line(x.q.h,x.q.p,'')+line(x.a.h,x.a.p,x.m),
    row('Vì sao đúng',FAM[x.fam]||'')+(pick?row('Bạn chọn',`<span class="hz">${A.tap(pick.h)}</span><div class="xgl">${gloss(pick.h)}</div>Câu này không trả lời điều được hỏi.`):'')
    +row('Cấu trúc',pointRow(x.q.h))+(()=>{const s=similar(x.q.h);return s?row('Ví dụ tương tự',line(s.s.raw,s.s.p,s.s.m)):''})())};
/* câu hỏi đọc hiểu: ev câu chứa đáp án */
/* x (tùy chọn, bài khóa): {y: vì sao đúng, n: [vì sao lựa chọn 2, 3 sai], g: từ vựng, ngữ pháp}; pick.i là vị trí gốc của lựa chọn */
const xt=s=>String(s).split(/([\u3400-\u9fff]+)/).map((p,i)=>i%2?A.tap(p):esc(p)).join('');
E.read=(q,right,pick,ev,ok,x)=>frame(ok,line(ev.raw||ev.h,ev.p,ev.m),
  row('Đáp án đúng',`<span class="hz">${A.tap(right.raw||right.h)}</span> <span class="xp">${esc(right.p)}</span><div class="xgl">${gloss(right.raw||right.h)}</div>`)
  +(x&&x.y?row('Vì sao đúng',xt(x.y)):'')
  +(ok?'':row('Bạn chọn',`<span class="hz">${A.tap(pick.raw||pick.h)}</span><div class="xgl">${gloss(pick.raw||pick.h)}</div>${x&&x.n&&pick.i>0&&x.n[pick.i-1]?xt(x.n[pick.i-1]):'Câu chứa thông tin (ở trên) không nói như vậy.'}`))
  +(x&&x.n&&ok?row('Vì sao sai',x.n.filter(Boolean).map(t=>`<div>${xt(t)}</div>`).join("")):'')
  +(x&&x.g?row('Từ vựng, ngữ pháp',xt(x.g)):'')
  +row('Cấu trúc',pointRow(ev.raw||ev.h))+(()=>{const s=similar(ev.raw||ev.h);return s?row('Ví dụ tương tự',line(s.s.raw,s.s.p,s.s.m)):''})());
E.pyOf=pyOf; E.row=row; E.frame=frame; E.wline=wline; E.pointRow=pointRow;
A.explain=E;
})();
