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
  /* nhãn chữ Hán nhỏ trên thẻ chuyên mục (giao diện editorial; hình minh họa nhiều màu ẩn bằng css/editorial.css) */
  const ZH={vocab:'词汇',khoa:'课文',gram:'语法',prac:'练习',nghe:'听力'};
  const card=(href,cls,t,sub,art)=>`<a class="hcardx ${cls}" href="${href}">${ART[art]}<span class="hcz hz" aria-hidden="true">${ZH[art]||''}</span><b>${t}</b><small>${sub}</small><span class="hgo">${ico('arrow')}</span></a>`;
  root.innerHTML=`<div class="hwrap">
  <aside class="hside" aria-label="Truy cập nhanh"><nav>${SIDE.map(([r,t,i])=>`<a href="#${r.split(':')[0]}" ${r.includes(':')?`data-tab="${r.split(':')[1]}"`:''} class="${r==='home'?'on':''}" ${r==='home'?'aria-current="page"':''}>${ico(i)}<span>${t}</span></a>`).join('')}</nav>
    <div class="hside-art" aria-hidden="true">${P.LANTERNS||''}</div></aside>
  <div class="hmain">
   ${S.name?'':`<div class="hnamebar">${A.helloBlock?A.helloBlock():''}</div>`}
   <div class="htop">
    <section class="hhero hed">
      <div class="hhero-txt">
        <p class="hhi">Chào ${S.name?esc(S.name):'bạn'}!${S.name?' <button class="linkbtn" id="rename" type="button">Đổi tên</button>':''}</p>
        <p class="eyebrow hed-eb"><span class="hz">学习</span> · Hán Ngữ 3.0 · ${esc(A.thiName||'HSK 1')}</p>
        <h1 class="hh1">Học tiếng Trung,<br><em>từng bước vững vàng.</em></h1>
        <p class="hslogan">Từ vựng, ngữ pháp, bài khóa, nghe, đọc và nói theo lộ trình HSK 1–3, học đều mỗi ngày một chút.</p>
        <div class="hacts"><button class="hcta" id="hgo" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg><span>Bắt đầu học ngay</span>${ico('arrow')}</button><a class="btn h2nd" href="#bai">Xem bài học</a></div>
      </div>
      <div class="hed-art" aria-hidden="true"><span class="hed-stamp hz">汉语 · 学习</span><div class="hed-cap"><span class="hed-zi hz">你好<br>世界</span><p>Một hành trình · Ba cấp độ</p></div></div>
    </section>
    ${o?`<aside class="hprog" aria-labelledby="hpt"><h2 id="hpt">${ico('stat')} Tiến độ học tập</h2>
      <div class="hring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" fill="none" stroke="#f1e4dc" stroke-width="11"/><circle class="hring-v" cx="60" cy="60" r="52" fill="none" stroke="#3f9f86" stroke-width="11" stroke-linecap="round" stroke-dasharray="${(R*pct/100).toFixed(1)} ${R.toFixed(1)}" transform="rotate(-90 60 60)"/></svg>
        <div><b>${pct}%</b><small>${o.intro}/${o.total} từ đã học</small></div></div>
      <dl class="hstat"><div><dt>Nhớ dài hạn</dt><dd>${o.mastered} <small>từ</small></dd></div><div><dt>Bài hoàn thành</dt><dd>${o.unitsDone}/${o.units}</dd></div>
        <div><dt>Chuỗi ngày học</dt><dd>${o.streak} <small>ngày</small></dd></div><div><dt>Tổng thời gian</dt><dd>${fmt(o.minutes)}</dd></div></dl>
      <a class="btn hmore" href="#lichsu">Xem chi tiết ${ico('arrow')}</a></aside>`:''}
   </div>
   <section class="hsec" aria-labelledby="hst"><div class="hsech"><h2 id="hst">Bắt đầu học ngay</h2><a href="#bai">Học theo bài ${ico('arrow')}</a></div>
    <div class="hcards">
     ${card('#bai','c1','Học từ vựng',`${ALLWORDS.length} từ ${A.thiName||'HSK 1'}, ${UNITS.length} bài`,'vocab')}
     ${card('#hoc','c2','Bài khóa',`${khoa} bài khóa`,'khoa')}
     ${card('#nguphap','c3','Ngữ pháp',`${gram} thẻ ngữ pháp`,'gram')}
     ${card('#quiz','c4','Luyện tập','Quiz, trò chơi, kiểm tra','prac')}
     ${card('#shadow','c5','Luyện nghe','Nghe và nói đuổi theo','nghe')}
    </div></section>
   <section class="hrow3">
    <div class="hbox"><div class="hboxh"><h2>Thành tích của bạn</h2><a href="#lichsu">Xem chi tiết ${ico('arrow')}</a></div>
      <ul class="hach"><li><b>${S.xp||0}</b><small>XP</small></li><li><b>${S.streak||0}</b><small>ngày liên tiếp</small></li><li><b>${o?o.mastered:0}</b><small>từ nhớ dài hạn</small></li>${best!=null?`<li><b>${best}</b><small>điểm kiểm tra cao nhất</small></li>`:''}</ul></div>
    <div class="hbox htip"><div class="hboxh"><h2>Mẹo học hiệu quả</h2></div><p>“${esc(tip)}”</p></div>
    <div class="hbox hnext"><div class="hboxh"><h2>Hôm nay học gì?</h2></div>
      ${D?D.ctaBlock()||'<p>Bạn đã đi hết các bước gợi ý. Hãy ôn tập hoặc làm bài kiểm tra.</p>':''}</div>
   </section>
   ${D?`<details class="homemore"><summary>Việc cần làm hôm nay, lộ trình chi tiết, điểm cần cải thiện</summary>${D.todayBlock()}${D.pathBlock()}${D.weakBlock()}${A.curBlock?A.curBlock():''}</details>`:''}
  </div></div>`;
  $$('.hside a[data-tab]',root).forEach(a=>a.onclick=()=>{S.tab=a.dataset.tab;A.save()});
  const c2=$('.hcardx.c2',root); if(c2)c2.onclick=()=>{S.tab='khoa';A.save()};
  /* nút ở banner dùng chung logic với nút "bước tiếp theo" (#dgo) trong ô Hôm nay học gì */
  const hg=$('#hgo',root), dg=$('#dgo',root);
  if(hg){ if(dg&&dg.textContent.trim()!=='Bắt đầu bài học tiếp theo')$('span',hg).textContent=dg.textContent.trim();
    hg.onclick=()=>{const b=$('#dgo',root); if(b){b.click();return}
      const t=$('.hnext',root)||$('#hst',root); t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'center'});
      const f=$('.hnext [data-track], .hnext button, #nm',root); if(f)f.focus({preventScroll:true}); else location.hash='#bai'}}
  if(A.bindHello)A.bindHello(root);
  if(D)D.bind(root);
});
})();
