/* ================= Thư viện truyện thiếu nhi (trang #truyen) =================
   Dữ liệu: js/data-truyen.js, tranh: img/truyen, giọng: audio/truyen. Mọi cấp đều xem được cả thư viện, không phải đổi cấp.
   Màu của từ: cấp trong đề cương thi HSK 2025 (CAP30, js/data-cap30.js); từ không có trong cấp 1–6 ghi "Ngoài HSK".
   Tiến độ: S.done['truyen-<id>'] số lần đọc xong (XP chỉ cộng lần đầu). Tùy chọn hiển thị và trang đang đọc: S.tt. Không đổi mức nhớ SRS. */
(function(){
const A=window.App, {S,save,$,$$,esc,ICON}=A, T=window.TRUYEN||[];
const LV=new Map(((window.CAP30||{}).LV||'').trim().split('\n').map(l=>{const c=l.split('|');return [c[0],+c[1]]}));
const DICT=new Map(); A.ALL_WORDS.forEach(w=>{if(!DICT.has(w.h))DICT.set(w.h,w)}); if(A.EXT)A.EXT.forEach((w,h)=>{if(!DICT.has(h))DICT.set(h,w)});
const key=(h,p)=>h+'|'+p.replace(/[\s_'’-]/g,'').toLowerCase();
const row=l=>{const c=l.split('|');return {h:c[0],p:c[1],m:c[2]}};
const CHUNG=new Map((window.TRUYEN_TU||'').trim().split('\n').filter(Boolean).map(l=>{const w=row(l);return [key(w.h,w.p),w]}));
/* chữ đa âm: ghi âm của thẻ là âm khác (长 cháng), nên đọc trong cụm ngắn có đúng âm */
const CUM={'长|zhǎng':'长高','种|zhòng':'种树','只|zhǐ':'只是','地|dì':'地上','得|děi':'我得走'};
const sayW=(w,b)=>CUM[key(w.h,w.p)]?A.tts(CUM[key(w.h,w.p)],false,b):A.speak(w.h,false,b);
const SO='零一二三四五六七八九十';
const lvOf=h=>{const n=LV.get(h);return n>=1&&n<=6?n:h.length===1&&SO.includes(h)?1:0};
const lvName=n=>n?'HSK '+n:'Ngoài HSK';
const clean=s=>s.replace(/[.,?!:;]/g,'').replace(/_/g,' ');

const DATA=[...T].sort((a,b)=>a.lv-b.lv).map(t=>{
  const own=new Map(t.tu.map(l=>{const w=row(l);return [w.h,w]})), words=new Map(); let han=0,n=0,inl=0;
  let c=0;
  const pages=t.pages.map(pg=>pg.map(l=>{ c++;
    const [h,p,m]=l.split('|'), ps=p.trim().split(/\s+/); let k=0;
    const toks=h.replace(/“\s*/g,' “').trim().split(/\s+/).map(x=>{const q=x.match(/^(“?)([^”，。？！、：；]*)(.*)$/), py=clean(ps[k++]||''), w=q[2];
      const d=own.get(w)||CHUNG.get(key(w,py))||DICT.get(w)||{m:''}, L=lvOf(w), W={h:w,p:py,m:d.m,L};
      han+=w.length; if(!(own.has(w)&&/^\p{Lu}/u.test(d.p))){n++;if(L&&L<=t.lv)inl++} /* tên riêng (pinyin viết hoa trong tu) không tính vào tỉ lệ */ const id=key(w,py); if(!words.has(id))words.set(id,W);
      return {a:q[1],z:q[3],id,...W}});
    return {toks,m,a:t.goc&&!(t.khong||[]).includes(c)?`audio/truyen/${t.id}-${c}.m4a`:'',h:toks.map(x=>x.a+x.h+x.z).join('').replace(/[“”]/g,'')};
  }));
  return {...t,pages,words,han,pct:Math.round(inl/n*100)};
});
const st=()=>S.tt=Object.assign({py:true,vi:true,mau:true,rate:0.8,at:{}},S.tt||{});
const soTranh=(t,i)=>t.tranh?t.tranh[i]:i+1;
const pic=(t,i)=>t.goc?`<img src="img/truyen/${t.id}-${soTranh(t,i)}.jpg" alt="" loading="lazy">`:(t.img||[]).includes(i+1)?`<img src="img/truyen/${t.id}-${i+1}.webp" alt="">`:((window.TRANH||{})[t.id]||[])[i]?window.TRANH[t.id][i]():'';
/* bản ghi gốc: dùng lại một thẻ audio để iPhone cho phát tiếp ở chế độ Tự kể; trả về false nếu không phát được */
let EL=null,ket=null;
const stopClip=()=>{if(EL)EL.pause();if(ket)ket(true)};
const clip=(u,r)=>{stopClip();EL=EL||new Audio();return new Promise(res=>{const xong=ok=>{if(ket===xong){ket=null;EL.onended=EL.onerror=null;res(ok)}};ket=xong;EL.onended=()=>xong(true);EL.onerror=()=>xong(false);EL.src=u;EL.defaultPlaybackRate=EL.playbackRate=r>=1?1:r>.7?.9:.75;EL.play().catch(()=>xong(false))})};
const done=t=>(S.done||{})['truyen-'+t.id]>0;
const badge=n=>`<span class="ttlv" data-l="${n}">${lvName(n)}</span>`;
const V={cur:null,p:0,lv:0};

A.register('truyen',root=>{A.setMain(root);const t=DATA.find(x=>x.id===V.cur);t?read(root,t):list(root)});

/* ---------- danh sách ---------- */
function list(root){
  A.cleanup(); V.cur=null; const o=st();
  const show=DATA.filter(t=>!V.lv||t.lv===V.lv);
  root.innerHTML=`<h2 class="sect">Thư viện truyện thiếu nhi</h2>
    <p class="lead">${DATA.length} truyện tranh có giọng kể tiếng Trung, phụ đề tiếng Việt, pinyin trên từng từ và màu cho biết từ đó thuộc cấp HSK nào.</p>
    <div class="ttfil" role="group" aria-label="Lọc truyện theo cấp">${[0,1,2,3,4,5,6].filter(n=>!n||DATA.some(t=>t.lv===n)).map(n=>`<button type="button" data-f="${n}" aria-pressed="${V.lv===n}">${n?'HSK '+n:'Tất cả'}${n===A.LEVEL?' · cấp của bạn':''}</button>`).join('')}</div>
    <div class="ttgrid">${show.map(t=>{const at=o.at[t.id]||0;return `<button type="button" class="ttcard" data-id="${t.id}"><span class="ttcov">${pic(t,t.bia-1)}</span><span class="ttin">
      <span class="tttop">${badge(t.lv)}<em>${done(t)?'Đã đọc xong':at?`Đang đọc trang ${at+1}/${t.pages.length}`:'Chưa đọc'}</em></span>
      <span class="tthz hz">${esc(t.hz)}</span><b>${esc(t.t)}</b><small>${t.pages.length} trang · ${t.han} chữ · ${t.pct}% từ trong HSK ${t.lv>1?'1–':''}${t.lv}${t.goc?' · có giọng kể ghi âm':''}</small></span></button>`}).join('')}</div>`;
  $$('[data-f]',root).forEach(b=>b.onclick=()=>{V.lv=+b.dataset.f;list(root);$(`[data-f="${V.lv}"]`,root).focus()});
  $$('.ttcard',root).forEach(b=>b.onclick=()=>{const t=DATA.find(x=>x.id===b.dataset.id);V.cur=t.id;V.p=done(t)?0:o.at[t.id]||0;read(root,t);window.scrollTo(0,0)});
}

/* ---------- đọc truyện ---------- */
function read(root,t){
  A.cleanup(); const o=st(), N=t.pages.length; let run=0, hot=-1, playing=false;
  const all=[...t.words.values()], cnt=n=>all.filter(w=>w.L===n).length;
  root.innerHTML=`<div class="ttread"><button class="back" id="ttback" type="button">← Thư viện truyện</button>
    <div class="tthead"><h2><span class="hz">${esc(t.hz)}</span> <span class="ttvn">${esc(t.t)}</span></h2><p class="meta">${badge(t.lv)} <span>${esc(t.py)} · ${esc(t.src)}</span></p></div>
    <div class="ttopt"><label class="rtog"><input type="checkbox" data-o="py"> Pinyin</label><label class="rtog"><input type="checkbox" data-o="vi"> Phụ đề Việt</label><label class="rtog"><input type="checkbox" data-o="mau"> Màu theo HSK</label>
      <label class="rtog">Tốc độ <select id="ttrate">${[[.6,'Chậm'],[.8,'Vừa'],[1,'Bình thường']].map(([v,l])=>`<option value="${v}" ${+o.rate===v?'selected':''}>${l}</option>`).join('')}</select></label></div>
    <div class="ttstage${t.goc?' goc':''}"><figure class="ttpic" id="ttpic"></figure><div class="ttsub" id="ttsub"></div></div>
    <div class="ttnav"><button class="btn" id="ttprev" type="button">← Trước</button><button class="btn primary" id="ttplay" type="button"></button><span class="ttno" id="ttno" aria-live="polite"></span><button class="btn" id="ttnext" type="button"></button></div>
    <div class="ttleg" id="ttleg" role="group" aria-label="Màu theo cấp HSK, bấm để chỉ xem từ của một cấp">${[1,2,3,4,5,6,0].filter(cnt).map(n=>`<button type="button" data-l="${n}" aria-pressed="false"><i></i>${lvName(n)} <b>${cnt(n)}</b></button>`).join('')}</div>
    <p class="meta">Chạm vào một từ để nghe và xem nghĩa. Bấm một cấp ở trên để chỉ làm nổi từ của cấp đó.</p>
    <div id="ttend"></div>
    <details class="ttwords"><summary>Từ trong truyện, xếp theo cấp HSK (${all.length} từ)</summary>${[1,2,3,4,5,6,0].filter(cnt).map(n=>`<h3>${badge(n)}</h3><div class="kwords">${all.filter(w=>w.L===n).map(w=>`<button type="button" class="kword" data-w="${esc(key(w.h,w.p))}"><span class="hz">${w.h}</span> <span class="py">${esc(w.p)}</span> <span>${esc(w.m)}</span></button>`).join('')}</div>`).join('')}</details></div>`;
  const box=$('.ttread',root), sub=$('#ttsub');
  const quiet=()=>{run++;playing=false;if('speechSynthesis' in window)speechSynthesis.cancel();stopClip();if(A.stopSyllable)A.stopSyllable();btn()};
  const btn=()=>{const b=$('#ttplay');if(b)b.innerHTML=playing?'❚❚ Dừng':`${ICON.play} Tự kể`};
  const hl=i=>$$('.ttl',sub).forEach((x,k)=>x.classList.toggle('on',k===i));
  const opts=()=>{for(const k of ['py','vi','mau'])box.classList.toggle('no-'+k,!o[k])};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const say=async l=>{const me=run;if(l.a&&(await clip(l.a,+o.rate)||me!==run))return;const t0=Date.now();if('speechSynthesis' in window)await A.speak(l.h,+o.rate);
    /* máy không có giọng đọc thì vẫn chừa thời gian để đọc phụ đề */
    if(!A.voices().main)await wait(Math.max(0,1200+l.h.length*260-(Date.now()-t0)))};
  function draw(){
    closeW(); const pg=t.pages[V.p];
    $('#ttpic').innerHTML=pic(t,V.p); if(t.goc&&V.p<N-1)new Image().src=`img/truyen/${t.id}-${soTranh(t,V.p+1)}.jpg`;
    sub.innerHTML=pg.map((l,i)=>`<div class="ttl"><button class="say" type="button" data-s="${i}" aria-label="Nghe câu ${i+1}">${ICON.spk}</button><div><p class="tthan">${l.toks.map(x=>`<span class="ttk">${x.a?`<span class="ttq hz">${x.a}</span>`:''}<button type="button" class="ttw" data-l="${x.L}" data-w="${esc(x.id)}"><span class="ttpy">${esc(x.p)}</span><span class="hz">${x.h}</span></button>${x.z?`<span class="ttq hz">${x.z}</span>`:''}</span>`).join('')}</p><p class="ttvi">${esc(l.m)}</p></div></div>`).join('');
    $('#ttno').textContent=`Trang ${V.p+1}/${N}`; $('#ttprev').disabled=V.p===0; $('#ttnext').textContent=V.p===N-1?'Đọc xong ✓':'Sau →';
    if(!done(t)){o.at[t.id]=V.p;save()} hot_(); btn();
  }
  const hot_=()=>{box.classList.toggle('hot',hot>=0);$$('[data-l]',$('#ttleg')).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l===hot));$$('.ttw',sub).forEach(b=>b.classList.toggle('pick',+b.dataset.l===hot))};
  const go=p=>{quiet();if(p<0)return;if(p>=N)return finish();V.p=p;draw()};
  function finish(){
    const first=!done(t); if(!S.done||typeof S.done!=='object')S.done={};
    S.done['truyen-'+t.id]=(S.done['truyen-'+t.id]||0)+1; delete o.at[t.id];
    if(first)A.addXP(5,'Truyện thiếu nhi',t.hz+' · '+t.t);else save();
    const i=DATA.indexOf(t), nx=DATA[(i+1)%DATA.length];
    $('#ttend').innerHTML=`<div class="note ttdone" tabindex="-1"><b>Bạn đã đọc xong truyện này!</b><p>Bài học: ${esc(t.bh)}</p><div class="row l"><button class="btn primary" type="button" id="ttnx">Truyện tiếp: <span class="hz">${esc(nx.hz)}</span></button><button class="btn" type="button" id="ttre">Đọc lại từ đầu</button></div></div>`;
    $('#ttnx').onclick=()=>{V.cur=nx.id;V.p=o.at[nx.id]||0;read(root,nx);window.scrollTo(0,0)}; $('#ttre').onclick=()=>{V.p=0;read(root,t);window.scrollTo(0,0)};
    const e=$('.ttdone');e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'});
  }
  async function auto(){
    quiet(); const me=run; playing=true; btn();
    for(;;){
      const pg=t.pages[V.p];
      for(let i=0;i<pg.length;i++){hl(i);{const x=$$('.ttl',sub)[i];if(x)x.scrollIntoView({block:'nearest'})}await say(pg[i]);if(me!==run)return;await wait(350);if(me!==run)return}
      hl(-1); if(V.p>=N-1){playing=false;btn();return} await wait(500); if(me!==run)return; V.p++; draw();
    }
  }
  /* bảng nghĩa: tra được cả từ ở cấp cao hơn cấp đang học */
  let sheet=null; const closeW=()=>{if(sheet){sheet.remove();sheet=null}};
  function openW(id){
    const w=t.words.get(id); if(!w)return; quiet(); hl(-1); closeW(); $$('.xsheet').forEach(x=>x.remove());
    sheet=document.createElement('div'); sheet.className='xsheet'; sheet.setAttribute('role','dialog'); sheet.setAttribute('aria-label','Nghĩa của từ '+w.h);
    sheet.innerHTML=`<div class="xshead"><span class="hz">${w.h}</span><span class="py">${esc(w.p)}</span><button class="say" type="button" aria-label="Nghe từ">${ICON.spk}</button><button class="xsx" type="button" aria-label="Đóng">×</button></div><div>${esc(w.m)}</div><div class="xtags">${badge(w.L)}</div>`;
    document.body.appendChild(sheet); $('.say',sheet).onclick=e=>sayW(w,e.currentTarget); $('.xsx',sheet).onclick=closeW; sayW(w);
  }
  A.onCleanup(()=>{run++;stopClip();closeW()});
  $$('[data-o]',root).forEach(c=>{c.checked=!!o[c.dataset.o];c.onchange=()=>{o[c.dataset.o]=c.checked;save();opts()}});
  $('#ttrate').onchange=e=>{o.rate=+e.target.value;save()};
  $('#ttback').onclick=()=>{list(root);window.scrollTo(0,0)};
  $('#ttprev').onclick=()=>go(V.p-1); $('#ttnext').onclick=()=>go(V.p+1); $('#ttplay').onclick=()=>playing?(quiet(),hl(-1)):auto();
  sub.onclick=e=>{const w=e.target.closest('.ttw'),s=e.target.closest('[data-s]');if(w)return openW(w.dataset.w);
    if(s){quiet();const me=run,i=+s.dataset.s;hl(i);const l=t.pages[V.p][i];(l.a?clip(l.a,+o.rate).then(ok=>ok||me!==run?0:A.speak(l.h,+o.rate,s)):A.speak(l.h,+o.rate,s)).then(()=>{if(me===run)hl(-1)})}};
  $$('.kword',root).forEach(b=>b.onclick=()=>openW(b.dataset.w));
  $$('[data-l]',$('#ttleg')).forEach(b=>b.onclick=()=>{hot=hot===+b.dataset.l?-1:+b.dataset.l;hot_()});
  A.setKey(e=>{if(e.key==='ArrowLeft')go(V.p-1);else if(e.key==='ArrowRight'&&V.p<N-1)go(V.p+1);else if(e.key==='Escape')closeW()});
  let x0=null,y0=0; const pc=$('#ttpic');
  pc.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  pc.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(dy)){if(dx>0)go(V.p-1);else if(V.p<N-1)go(V.p+1)}},{passive:true});
  V.p=Math.min(V.p,N-1); opts(); draw();
}
A.truyen={data:DATA};
})();
