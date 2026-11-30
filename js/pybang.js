/* ================= Bảng ghép âm: 408 âm tiết × 4 thanh, ghi âm người thật (js/pinyin-audio.js) =================
   Bảng được ghép tự động từ thanh mẫu + vận mẫu theo quy tắc viết pinyin, chỉ giữ âm tiết có ghi âm. */
(function(){
const A=window.App, {ALLWORDS,S,save,$,$$,esc,ICON}=A;
const INI=['','b','p','m','f','d','t','n','l','g','k','h','j','q','x','zh','ch','sh','r','z','c','s'];
const FIN=[['a','o','e','er','ai','ei','ao','ou','an','en','ang','eng','ong'],['i','ia','ie','iao','iu','ian','in','iang','ing','iong'],['u','ua','uo','uai','ui','uan','un','uang','ueng'],['v','ve','van','vn']];
const FNAME=['Nhóm a, o, e','Nhóm i','Nhóm u','Nhóm ü'];
const ZERO={i:'yi',ia:'ya',ie:'ye',iao:'yao',iu:'you',ian:'yan',in:'yin',iang:'yang',ing:'ying',iong:'yong',u:'wu',ua:'wa',uo:'wo',uai:'wai',ui:'wei',uan:'wan',un:'wen',uang:'wang',ueng:'weng',v:'yu',ve:'yue',van:'yuan',vn:'yun'};
function spell(i,f){
  if(!i)return ZERO[f]||f;
  const g=FIN.findIndex(x=>x.includes(f)), jqx='jqx'.includes(i);
  if(jqx)return g===1?i+f:g===3?i+f.replace('v','u'):null;
  if(g===3)return (i==='n'||i==='l')&&(f==='v'||f==='ve')?i+f:null;
  return i+f;
}
const ok=s=>s&&[1,2,3,4].every(t=>A.hasSyllable(s+t));
const CELL={}; INI.forEach(i=>FIN.flat().forEach(f=>{const s=spell(i,f);if(ok(s))(CELL[i]=CELL[i]||{})[f]=s}));
const ALL=[...new Set(Object.values(CELL).flatMap(o=>Object.values(o)))];
A.pyTableAll=ALL;
const show=s=>s.replace(/v/g,'ü');
const TV={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù',v:'ǖǘǚǜ'};
/* đặt dấu thanh: a hoặc e trước; ou đặt ở o; còn lại đặt ở nguyên âm cuối */
function mark(s,t){
  let k=s.search(/[ae]/); if(k<0)k=s.indexOf('ou'); if(k<0)for(let j=s.length-1;j>=0;j--)if(TV[s[j]]){k=j;break}
  return show(s.slice(0,k)+TV[s[k]][t-1]+s.slice(k+1));
}
A.pyMark=mark;
const V={ini:'b',full:false};
A.pyTable=M=>{
  let cur=null;
  M.innerHTML=`<p class="lead">${ALL.length} âm tiết, mỗi âm 4 thanh, đều là ghi âm người thật. Chọn một âm để nghe. Không phải âm và thanh nào cũng có chữ; từ cấp 1 dùng âm đó (nếu có) hiện ngay bên dưới.</p>
    <div class="ctrl"><div class="seg" id="bv"><button data-v="0" class="${V.full?'':'on'}">Theo thanh mẫu</button><button data-v="1" class="${V.full?'on':''}">Cả bảng</button></div></div><div id="bbody"></div><div class="bpanel" id="bp" hidden></div>`;
  $('#bv').onclick=e=>{const b=e.target.closest('button');if(!b)return;V.full=b.dataset.v==='1';A.pyTable(M)};
  const btn=s=>`<button class="bcell" data-s="${s}">${show(s)}</button>`;
  if(V.full){
    const F=FIN.flat();
    $('#bbody').innerHTML=`<div class="bscroll" tabindex="0" role="region" aria-label="Bảng ghép âm, cuộn ngang để xem thêm"><table class="btable"><thead><tr><th></th>${F.map(f=>`<th scope="col">${show(f)}</th>`).join('')}</tr></thead><tbody>${INI.map(i=>`<tr><th scope="row">${i||'∅'}</th>${F.map(f=>`<td>${CELL[i]&&CELL[i][f]?btn(CELL[i][f]):''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }else{
    $('#bbody').innerHTML=`<div class="binis" id="bi">${INI.map(i=>`<button data-i="${i}" class="${i===V.ini?'on':''}" aria-pressed="${i===V.ini}">${i||'Không có thanh mẫu'}</button>`).join('')}</div><div id="bg"></div>`;
    const draw=()=>{$('#bg').innerHTML=FIN.map((g,k)=>{const c=g.filter(f=>CELL[V.ini]&&CELL[V.ini][f]);return c.length?`<p class="eyebrow">${FNAME[k]}</p><div class="bgrid">${c.map(f=>btn(CELL[V.ini][f])).join('')}</div>`:''}).join('')};
    $('#bi').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;V.ini=b.dataset.i;$$('#bi button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});cur=null;$('#bp').hidden=true;draw()};
    draw();
  }
  $('#bbody').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;cur=b.dataset.s;$$('.bcell',M).forEach(x=>x.classList.toggle('on',x.dataset.s===cur));panel(cur);play(1)});
  const play=t=>A.playSyllable(cur+t,$(`#bp [data-t="${t}"]`),{noTTS:true});
  function panel(s){
    const p=$('#bp'); p.hidden=false;
    const ws=ALLWORDS.map(w=>({w,k:w.p.split(' ').findIndex(x=>/^[a-zA-Z]/.test(x)&&A.pyNum(x).slice(0,-1)===s)})).filter(x=>x.k>=0).sort((a,b)=>[...a.w.h].length-[...b.w.h].length).slice(0,10).map(x=>x.w);
    p.innerHTML=`<div class="bhead"><b class="py">${show(s)}</b><div class="row l">${[1,2,3,4].map(t=>`<button class="btn" data-t="${t}">${ICON.spk}<span class="t${t}" style="font-weight:700">${mark(s,t)}</span></button>`).join('')}<button class="btn sm" id="bseq">Nghe 4 thanh</button></div></div>
      <div class="bwords">${ws.length?ws.map(w=>`<button class="linkbtn" data-w="${w.h}"><span class="hz">${w.h}</span> ${esc(A.pyPlain(w.p))} · ${esc(w.m)}</button>`).join(''):'<span class="meta">Không có từ cấp 1 nào dùng âm này.</span>'}</div>`;
    $$('[data-t]',p).forEach(b=>b.onclick=()=>play(+b.dataset.t));
    $('#bseq').onclick=async()=>{const me=cur;for(let t=1;t<=4;t++){if(me!==cur||!document.contains(p))return;await play(t);await new Promise(r=>setTimeout(r,250))}};
    $$('[data-w]',p).forEach(b=>b.onclick=()=>A.openWord(b.dataset.w,'pinyin'));
  }
};
})();
