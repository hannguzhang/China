/* ================= Trang chủ (thiết kế lại) =================
   Chỉ thay giao diện. Mọi số liệu lấy từ hàm sẵn có, không tính lại:
   - Lời chào, tên, ô nhập tên: helloBlock / bindHello (js/core.js)
   - Nút học tiếp, chọn điểm xuất phát: dash.ctaBlock / nextStep (js/dashboard.js), nút #dgo, #dskip, [data-track]
   - Tiến độ: dash.overview(): intro = số từ đã vào lịch ôn (không phải đã thuộc), mastered = khoảng ôn từ 21 ngày,
     unitsDone = số bài hoàn thành, minutes = tổng phút học, streak = chuỗi ngày.
   - Việc hôm nay, lộ trình, điểm yếu: dash.todayBlock / pathBlock / weakBlock (gập lại), sự kiện gắn bằng dash.bind.
   Trang chủ dùng nền kem (body.home-on), các trang khác giữ nền động. */
(function(){
const A=window.App, {UNITS,ALLWORDS,S,$,$$,esc,register}=A;
const I={   /* biểu tượng nét, cùng một phong cách */
  home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  vocab:'<rect x="4" y="4" width="12" height="15" rx="2"/><path d="M8 4v15"/><path d="M19 7v13H8"/>',
  khoa:'<path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5v13"/>',
  gram:'<path d="M5 6h9M5 10h6M5 14h9"/><path d="m15 15 2.2-6 2.3 6M15.8 13h2.9"/>',
  prac:'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
  noi:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  doc:'<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/>',
  chep:'<path d="m14.5 5 4.5 4.5L9 19.5H4.5V15z"/><path d="m12.5 7 4.5 4.5"/>',
  stat:'<path d="M5 20V11M10 20V6M15 20v-8M20 20V9"/>',
  arrow:'<path d="M9 6l6 6-6 6"/>'
};
const ico=(k,cls='')=>`<svg class="hic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const SIDE=[['home','Trang chủ','home'],['bai','Học từ vựng','vocab'],['hoc:khoa','Bài khóa','khoa'],['nguphap','Ngữ pháp','gram'],['quiz','Luyện tập','prac'],['noi','Luyện nói','noi'],['dochieu','Đọc hiểu','doc'],['chinhta','Chép chính tả','chep'],['lichsu','Thống kê','stat']];

/* hình minh họa cho các thẻ: vẽ SVG cùng phong cách phẳng mềm, không dùng emoji */
const ART={
  vocab:`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="30" y="20" width="56" height="62" rx="8" fill="#f6b8a6" transform="rotate(-10 58 51)"/><rect x="34" y="14" width="56" height="62" rx="8" fill="#ffe1c9" transform="rotate(4 62 45)"/><rect x="32" y="12" width="56" height="62" rx="8" fill="#fff8f1" stroke="#e7c9b9"/><text x="60" y="56" text-anchor="middle" font-size="34" font-weight="700" fill="#b4463f" font-family="LXGW WenKai,Kaiti SC,serif">汉</text></svg>`,
  khoa:`<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M14 30c16-6 30-6 46 4v44c-16-10-30-10-46-4z" fill="#3f9f86"/><path d="M106 30c-16-6-30-6-46 4v44c16-10 30-10 46-4z" fill="#2f8a73"/><path d="M19 30c13-4 26-3 40 5v38c-14-8-27-9-40-5z" fill="#fffaf2"/><path d="M101 30c-13-4-26-3-40 5v38c14-8 27-9 40-5z" fill="#fff4e6"/><path d="M26 42c9-2 18-1 27 3M26 50c9-2 18-1 27 3M26 58c9-2 18-1 27 3M67 45c9-4 18-5 27-3M67 53c9-4 18-5 27-3M67 61c9-4 18-5 27-3" stroke="#c9b9a6" stroke-width="2"/></svg>`,
  gram:`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="28" y="20" width="64" height="54" rx="4" fill="#fbe9c9"/><path d="M40 34h40M40 44h32M40 54h38" stroke="#c99a5a" stroke-width="3" stroke-linecap="round"/><rect x="18" y="14" width="18" height="66" rx="9" fill="#c9553f"/><rect x="84" y="14" width="18" height="66" rx="9" fill="#c9553f"/><circle cx="27" cy="14" r="6" fill="#8e3a2d"/><circle cx="93" cy="80" r="6" fill="#8e3a2d"/></svg>`,
  prac:`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="32" y="14" width="56" height="70" rx="8" fill="#e8964f"/><rect x="38" y="22" width="44" height="56" rx="4" fill="#fffaf2"/><rect x="48" y="9" width="24" height="12" rx="4" fill="#9a6a3a"/><path d="m45 36 4 4 7-8M45 51l4 4 7-8M45 66l4 4 7-8" stroke="#3f9f86" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 37h15M60 52h15M60 67h15" stroke="#d6c3ad" stroke-width="3" stroke-linecap="round"/></svg>`,
  nghe:`<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M28 56a32 32 0 0 1 64 0" fill="none" stroke="#4b5fc0" stroke-width="9" stroke-linecap="round"/><rect x="20" y="50" width="20" height="30" rx="9" fill="#5f74d6"/><rect x="80" y="50" width="20" height="30" rx="9" fill="#5f74d6"/><rect x="25" y="55" width="10" height="20" rx="5" fill="#8fa0ea"/><rect x="85" y="55" width="10" height="20" rx="5" fill="#8fa0ea"/></svg>`
};
const TIPS=['Học đều đặn mỗi ngày 15 phút hiệu quả hơn học dồn hai tiếng một lần.','Ôn từ đến hạn trước, rồi mới học từ mới.','Đọc to từ mới ba lần, mỗi lần chú ý một thanh điệu.','Học từ trong câu ví dụ sẽ nhớ lâu hơn học từ đơn lẻ.','Viết tay chữ Hán giúp nhớ hình chữ và thứ tự nét.','Nghe lại bài khóa khi đi đường để quen ngữ điệu.','Bấm Cần ôn lại thật lòng; web sẽ hẹn bạn ôn đúng lúc.','Luyện nói với ghi âm rồi nghe lại, so với giọng mẫu.','Gặp từ khó, hãy đặt một câu của riêng bạn với từ đó.','Nghỉ ngắn sau mỗi 10 từ mới để não kịp ghi nhớ.'];

register('home',root=>{
  const D=A.dash, P=window.ART||{}; A.setMain(root);
  document.body.classList.add('home-on'); A.onCleanup(()=>document.body.classList.remove('home-on'));
  const o=D?D.overview():null, pct=o?o.pct:0, R=2*Math.PI*52;
  /* chỉ đếm bài khóa của cấp đang học (window.KHOA có cả bài HSK 2 từ bước 2) */
  const khoa=A.UNITS.reduce((a,u)=>a+(((window.KHOA||{})[u.n]||{}).texts||[]).length,0), gram=A.gram?A.gram.list.length:(window.GRAMMAR||[]).length;
  const best=(S.exams||[]).length?Math.max(...S.exams.map(e=>Math.round(e.s*100/(e.max||100)))):null;
  const fmt=m=>m<60?`${m} phút`:`${Math.floor(m/60)} giờ${m%60?` ${m%60}p`:''}`;
  const tip=TIPS[Math.floor(Date.now()/864e5)%TIPS.length];
  const ns=D&&D.nextStep?D.nextStep():null;
  /* ---- bố cục theo bản demo editorial: mở đầu · 4 ô số liệu · các cấp HSK · bài học + hôm nay học gì · lối tắt ---- */
  const L=A.lesson, cur=A.clampU(S.unit), ix=Math.max(0,UNITS.findIndex(u=>u.n===cur)), from=Math.max(0,Math.min(ix,UNITS.length-4));
  const recent=UNITS.slice(from,from+4);
  const uStat=n=>{if(!L)return ['pending','Chưa học'];if(L.completed(n))return ['','Hoàn thành'];if(L.finished(n))return ['','Đã qua'];if(L.started(n))return ['now','Đang học'];return ['pending','Chưa học']};
  const uSub=u=>{if(!L)return `${u.words.length} từ`;const rq=L.required(u.n),d=rq.filter(s=>s.st==='done'||s.st==='skip').length;return `${u.words.length} từ · ${d}/${rq.length} phần`};
  const LVD={1:['Nền tảng','Sơ cấp','Làm quen chữ Hán, pinyin và những mẫu câu đầu tiên.'],2:['Mở rộng','Sơ cấp','Mở rộng vốn từ và diễn đạt các tình huống quen thuộc.'],3:['Phát triển','Trung cấp đầu','Đọc hiểu dài hơn, giao tiếp và dùng ngữ pháp linh hoạt.'],4:['Vững vàng','Trung cấp','Nói rõ ý kiến, dùng câu ghép và hiểu bài dài về đời sống, công việc.'],5:['Thành thạo','Trung cấp cao','Vốn từ rộng về công việc, xã hội, khoa học; đọc và diễn đạt mạch lạc.'],6:['Tinh thông','Cao cấp','Từ ngữ văn viết, văn hóa, kinh tế, khoa học; hiểu và trình bày ý sâu.']};
  const lvs=(A.LEVELS||[]).filter(x=>A.hasLevel&&A.hasLevel(x.L));
  const lvCard=x=>{const us=A.ALL_UNITS.filter(u=>u.L===x.L), nw=us.reduce((a,u)=>a+u.words.length,0), on=x.L===A.LEVEL, d=LVD[x.L]||['','',''];
    return `<button type="button" class="hlv${on?' on':''}" data-lvc="${x.L}"${on?' aria-current="true"':''}><span class="hlv-top"><span class="hlv-tag">${on?'Đang học':d[0]}</span><span class="hlv-num">0${x.L}</span></span>
      <b class="hlv-t">${esc(x.name)} · ${d[1]}</b><span class="hlv-d">${d[2]}</span>
      ${on&&o?`<span class="hlv-pr"><span>Bài hoàn thành</span><strong>${o.unitsDone}/${o.units}</strong></span><span class="hlv-bar"><i style="width:${o.units?Math.round(o.unitsDone*100/o.units):0}%"></i></span>`:''}
      <span class="hlv-ft"><span>${us.length} bài học · ${nw} thẻ từ</span><strong>${on?'Tiếp tục':'Chuyển sang'} →</strong></span></button>`};
  const QL=[['bai','词汇','Học từ vựng','Theo bài, từng bước'],['hoc:khoa','课文','Bài khóa',khoa?`${khoa} bài khóa`:'Đang biên soạn'],['nguphap','语法','Ngữ pháp',gram?`${gram} thẻ ngữ pháp`:'Đang biên soạn'],['quiz','练习','Luyện tập','Quiz, trò chơi, kiểm tra'],
    ['shadow','听力','Luyện nghe','Nghe và nói đuổi theo'],['noi','口语','Luyện nói','Ghi âm, so giọng mẫu'],['dochieu','阅读','Đọc hiểu','Đoạn văn theo cấp'],['chinhta','听写','Chép chính tả','Nghe rồi viết lại']];
  /* cấp chưa có bài đọc hiểu riêng (HSK 5 lúc này): lối tắt đó dẫn tới bài tập tổng hợp, có phần đọc hiểu */
  const BT=A.baitap?A.baitap.D:[];
  if(BT.length&&!(window['READINGS'+A.LEVEL]||[]).length)QL.splice(QL.findIndex(x=>x[0]==='dochieu'),1,['baitap','习题','Bài tập tổng hợp',`${BT.reduce((t,b)=>t+b.q.length,0)} câu có giải thích`]);
  root.innerHTML=`<div class="hed-home">
   ${S.name?'':`<div class="hnamebar">${A.helloBlock?A.helloBlock():''}</div>`}
   <section class="hhero hed">
      <div class="hhero-txt">
        <p class="hhi">Chào ${S.name?esc(S.name):'bạn'}!${S.name?' <button class="linkbtn" id="rename" type="button">Đổi tên</button>':''}</p>
        <p class="eyebrow hed-eb"><span class="hz">学习</span> · Hán Ngữ 3.0 · ${esc(A.thiName||'HSK 1')}</p>
        <h1 class="hh1">Học tiếng Trung,<br><em>từng bước vững vàng.</em></h1>
        <p class="hslogan">Từ vựng, ngữ pháp, bài khóa, nghe, đọc và nói theo lộ trình HSK 1–${lvs.length||1}, học đều mỗi ngày một chút.</p>
        <div class="hacts"><button class="hcta" id="hgo" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg><span>Bắt đầu học ngay</span>${ico('arrow')}</button><a class="btn h2nd" href="#bai">Xem bài học</a></div>
      </div>
      <div class="hed-art" aria-hidden="true"><span class="hed-stamp hz">汉语 · 学习</span><div class="hed-cap"><span class="hed-zi hz">你好<br>世界</span><p>Một hành trình · ${['','Một','Hai','Ba','Bốn','Năm','Sáu'][lvs.length]||lvs.length} cấp độ</p></div></div>
   </section>
   ${o?`<section class="hkpis" aria-label="Tiến độ học tập">
     <div class="hst1"><span class="hst-l">Ngày học liên tiếp</span><span class="hst-v">${o.streak} <small>ngày</small></span><span class="hst-n">${S.xp||0} XP tích lũy</span></div>
     <div class="hst1"><span class="hst-l">Từ đã học</span><span class="hst-v">${o.intro} <small>/ ${o.total}</small></span><span class="hst-n">${pct}% · ${o.mastered} từ nhớ dài hạn</span></div>
     <div class="hst1"><span class="hst-l">Bài hoàn thành</span><span class="hst-v">${o.unitsDone}<small>/${o.units}</small></span><span class="hst-n">${best!=null?`Điểm kiểm tra cao nhất ${best}`:esc(A.thiName||'HSK 1')}</span></div>
     <div class="hst1"><span class="hst-l">Tổng thời gian</span><span class="hst-v">${fmt(o.minutes)}</span><span class="hst-n"><a href="#lichsu">Xem chi tiết →</a></span></div>
   </section>`:''}
   ${lvs.length?`<section class="hsecx" aria-labelledby="hlvh"><div class="hsh"><div><p class="eyebrow">Lộ trình của bạn</p><h2 id="hlvh">Chọn cấp độ học</h2></div><a href="#bai">Xem tất cả bài học →</a></div>
     <div class="hlvs" data-n="${lvs.length}">${lvs.map(lvCard).join('')}</div></section>`:''}
   <section class="hgrid">
     <div class="hpanel" aria-labelledby="hlsh"><div class="hsh"><div><p class="eyebrow">Học tiếp</p><h2 id="hlsh">Bài học của bạn</h2></div><a href="#bai">Tất cả →</a></div>
       <div class="hlessons">${recent.map(u=>{const [c,t]=uStat(u.n);return `<button type="button" class="hles${u.n===cur?' on':''}" data-hu="${u.n}"><span class="hles-no">${String(u.k).padStart(2,'0')}</span><span class="hles-tx"><b><span class="hz">${u.hz}</span> · ${esc(u.t)}</b><small>${uSub(u)}</small></span><span class="hles-st ${c}">${t}</span></button>`}).join('')}</div>
       <p class="htipx"><span class="eyebrow">Mẹo học</span> “${esc(tip)}”</p></div>
     <aside class="hpanel hnext" aria-labelledby="hnxh"><div class="hsh"><div><p class="eyebrow">Hôm nay</p><h2 id="hnxh">Hôm nay học gì?</h2></div></div>
       <div class="hrev">${D?D.ctaBlock()||'<p>Bạn đã đi hết các bước gợi ý. Hãy ôn tập hoặc làm bài kiểm tra.</p>':''}</div>
       <div class="hql">${QL.map(([r,z,t,d])=>`<a class="hqlk" href="#${r.split(':')[0]}"${r.includes(':')?` data-tab="${r.split(':')[1]}"`:''}><b><span class="hz">${z}</span> · ${t}</b><small>${esc(d)}</small></a>`).join('')}${(window.TRUYEN||[]).length?`<a class="hqlk hqltr" href="#truyen"><b><span class="hz">故事</span> · Truyện thiếu nhi</b><small>${window.TRUYEN.length} truyện tranh có phụ đề và pinyin</small></a>`:''}</div>
     </aside>
   </section>
   ${D?`<details class="homemore"><summary>Việc cần làm hôm nay, lộ trình chi tiết, điểm cần cải thiện</summary>${D.todayBlock()}${D.pathBlock()}${D.weakBlock()}${A.curBlock?A.curBlock():''}</details>`:''}
  </div>`;
  /* thẻ cấp: cấp đang học thì mở Học theo bài, cấp khác thì đổi cấp như nút HSK ở thanh trên (App.setLevel) */
  $$('[data-lvc]',root).forEach(b=>b.onclick=()=>{const n=+b.dataset.lvc; if(n===A.LEVEL)location.hash='#bai'; else A.setLevel(n)});
  /* bấm một bài: giống danh sách ở trang Học theo bài (js/lesson.js) */
  $$('[data-hu]',root).forEach(b=>b.onclick=()=>{const n=+b.dataset.hu;S.unit=n;A.save();if(L&&!L.finished(n))L.resume(n);else location.hash='#bai'});
  $$('.hqlk[data-tab]',root).forEach(a=>a.onclick=()=>{S.tab=a.dataset.tab;A.save()});
  /* nút ở banner dùng chung logic với nút "bước tiếp theo" (#dgo) trong ô Hôm nay học gì */
  const hg=$('#hgo',root), dg=$('#dgo',root);
  if(hg){ if(dg&&dg.textContent.trim()!=='Bắt đầu bài học tiếp theo')$('span',hg).textContent=dg.textContent.trim();
    hg.onclick=()=>{const b=$('#dgo',root); if(b){b.click();return}
      const t=$('.hnext',root)||$('.hgrid',root); t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});
      const f=$('.hnext [data-track], .hnext button, #nm',root); if(f)f.focus({preventScroll:true}); else location.hash='#bai'}}
  if(A.bindHello)A.bindHello(root);
  if(D)D.bind(root);
});
})();
