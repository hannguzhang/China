/* ================= Nền động: cảnh sơn thủy (vẽ bằng SVG, cánh hoa đào rơi bằng canvas) =================
   Tự vẽ cho web này, lấy cảm hứng từ cảnh tiên hiệp: trời tím lam, trăng, núi mờ sương, thác, mái đình, cầu vòm, sen, cành đào.
   - Nằm sau mọi nội dung (position: fixed, z-index âm), không nhận chạm.
   - Máy bật "Giảm chuyển động": cảnh đứng yên, không có cánh hoa rơi.
   - Tab ẩn hoặc trình duyệt tiết kiệm pin: dừng vẽ. Số cánh hoa ít hơn trên điện thoại. */
(function(){
const W=window, D=document;
const reduce=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)');
const SVG=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<defs>
 <linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aeb9e3"/><stop offset=".45" stop-color="#cdc6e6"/><stop offset=".75" stop-color="#ead6e6"/><stop offset="1" stop-color="#f6e7ea"/></linearGradient>
 <radialGradient id="nmoon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffaf3"/><stop offset=".55" stop-color="#fbf1ec"/><stop offset="1" stop-color="#f3e6ee"/></radialGradient>
 <radialGradient id="nglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6ee" stop-opacity=".75"/><stop offset="1" stop-color="#fff6ee" stop-opacity="0"/></radialGradient>
 <linearGradient id="nmist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="nwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cfe9"/><stop offset="1" stop-color="#a9b6d8"/></linearGradient>
 <linearGradient id="nfall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".3" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
 <filter id="nblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14"/></filter>
 <filter id="nsoft" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3"/></filter>
</defs>
<rect width="1600" height="900" fill="url(#nsky)"/>
<g class="n-moon"><circle cx="1230" cy="175" r="190" fill="url(#nglow)"/><circle cx="1230" cy="175" r="78" fill="url(#nmoon)"/><circle cx="1205" cy="160" r="12" fill="#efe2ea" opacity=".5"/><circle cx="1252" cy="196" r="8" fill="#efe2ea" opacity=".45"/></g>
<g class="n-cloud n-c1" fill="#fff" opacity=".55" filter="url(#nblur)"><ellipse cx="300" cy="190" rx="260" ry="34"/><ellipse cx="900" cy="250" rx="320" ry="30"/><ellipse cx="1500" cy="140" rx="240" ry="28"/></g>
<path d="M0 520 L120 430 L210 470 L330 330 L430 420 L520 380 L640 300 L760 400 L860 350 L980 420 L1090 320 L1200 380 L1320 290 L1440 380 L1600 330 L1600 900 L0 900Z" fill="#a3acd4" opacity=".55" filter="url(#nsoft)"/>
<g class="n-cloud n-c2" fill="#fff" opacity=".6" filter="url(#nblur)"><ellipse cx="600" cy="400" rx="380" ry="40"/><ellipse cx="1300" cy="430" rx="340" ry="36"/></g>
<path d="M0 640 C120 560 200 520 290 470 C360 430 420 470 470 520 C520 470 590 400 680 380 C760 362 820 430 880 500 L940 560 L940 900 L0 900Z" fill="#8f98c4" opacity=".78"/>
<path d="M880 600 C960 520 1040 430 1130 400 C1220 372 1290 440 1360 470 C1440 500 1520 470 1600 430 L1600 900 L880 900Z" fill="#8790bd" opacity=".8"/>
<g class="n-fall"><rect x="1101" y="420" width="22" height="200" fill="url(#nfall)" rx="8"/><path class="n-fl" d="M1106 425 V615 M1112 425 V615 M1118 425 V615" stroke="#fff" stroke-width="2" stroke-dasharray="14 22" opacity=".7"/></g>
<rect class="n-mist" x="-100" y="560" width="1800" height="140" fill="url(#nmist)"/>
<rect x="0" y="720" width="1600" height="180" fill="url(#nwater)"/>
<g class="n-ripple" stroke="#eef0fb" stroke-width="2" opacity=".6" fill="none"><path d="M120 770 h120 M400 800 h160 M760 760 h90 M1000 820 h140 M1320 780 h120"/></g>
<g fill="#5f6789" opacity=".92">
 <path d="M60 720 L60 640 L220 640 L220 720Z"/>
 <path d="M30 648 Q140 600 250 648 L238 636 Q140 596 42 636Z"/><path d="M20 652 C70 640 110 612 140 590 C170 612 210 640 260 652 C220 646 180 640 140 628 C100 640 60 646 20 652Z"/>
 <path d="M95 640 L95 600 L185 600 L185 640Z" opacity=".9"/>
 <path d="M70 604 C100 596 125 576 140 560 C155 576 180 596 210 604 C180 600 160 596 140 590 C120 596 100 600 70 604Z"/>
</g>
<g fill="none" stroke="#666c90" stroke-width="10" opacity=".9"><path d="M1080 735 Q1240 600 1400 735"/></g>
<g stroke="#666c90" stroke-width="4" opacity=".85"><path d="M1110 712 V735 M1150 682 V735 M1190 662 V735 M1240 652 V735 M1290 662 V735 M1330 682 V735 M1370 712 V735"/><path d="M1100 700 Q1240 572 1380 700" fill="none"/></g>
<path d="M1080 740 Q1240 780 1400 740" stroke="#dfe3f6" stroke-width="4" fill="none" opacity=".55"/>
<g class="n-lotus">
 <g fill="#7fae98" opacity=".9"><ellipse cx="300" cy="830" rx="70" ry="14"/><ellipse cx="520" cy="860" rx="55" ry="11"/><ellipse cx="760" cy="840" rx="48" ry="10"/><ellipse cx="1500" cy="850" rx="60" ry="12"/></g>
 <g fill="#f4a9bf"><path d="M300 820 C290 800 292 785 300 772 C308 785 310 800 300 820Z"/><path d="M300 822 C278 812 270 798 270 786 C285 790 296 802 300 822Z"/><path d="M300 822 C322 812 330 798 330 786 C315 790 304 802 300 822Z"/>
  <path d="M1500 840 C1491 822 1493 808 1500 796 C1507 808 1509 822 1500 840Z"/><path d="M1500 842 C1480 833 1473 820 1473 809 C1486 813 1496 824 1500 842Z"/><path d="M1500 842 C1520 833 1527 820 1527 809 C1514 813 1504 824 1500 842Z"/></g>
</g>
<g class="n-branch n-bl"><path d="M-10 60 C80 90 150 70 230 120 C290 155 330 150 380 175" stroke="#6d5560" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M150 92 C175 60 200 50 225 40 M260 135 C270 175 300 195 330 205" stroke="#6d5560" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g fill="#f7b7c9"><circle cx="70" cy="80" r="11"/><circle cx="120" cy="88" r="9"/><circle cx="200" cy="58" r="10"/><circle cx="230" cy="44" r="8"/><circle cx="250" cy="125" r="11"/><circle cx="300" cy="150" r="9"/><circle cx="330" cy="205" r="10"/><circle cx="360" cy="168" r="8"/><circle cx="180" cy="100" r="7"/></g>
 <g fill="#fbd3df"><circle cx="95" cy="75" r="6"/><circle cx="215" cy="110" r="6"/><circle cx="280" cy="140" r="5"/><circle cx="345" cy="185" r="5"/></g></g>
<g class="n-branch n-br"><path d="M1610 250 C1540 260 1500 300 1440 300 C1400 300 1370 330 1340 345" stroke="#6d5560" stroke-width="6" fill="none" stroke-linecap="round"/>
 <g fill="#f7b7c9"><circle cx="1560" cy="258" r="10"/><circle cx="1500" cy="290" r="9"/><circle cx="1450" cy="296" r="11"/><circle cx="1395" cy="315" r="8"/><circle cx="1350" cy="340" r="9"/></g><g fill="#fbd3df"><circle cx="1525" cy="272" r="5"/><circle cx="1420" cy="305" r="5"/></g></g>
</svg>`;
function build(){
  if(D.getElementById('nen'))return;
  const n=D.createElement('div'); n.id='nen'; n.setAttribute('aria-hidden','true'); n.innerHTML=SVG+'<canvas id="nen-hoa"></canvas>';
  D.body.prepend(n); petals(n.querySelector('canvas'));
}
/* cánh hoa đào rơi */
function petals(cv){
  const ctx=cv.getContext&&cv.getContext('2d'); if(!ctx)return;
  let P=[], w=0, h=0, dpr=1, raf=0, last=0, on=false;
  const N=()=>Math.round(Math.min(26,Math.max(10,w*h/60000)));
  const mk=y=>({x:Math.random()*w,y:y??Math.random()*h,s:6+Math.random()*7,vy:18+Math.random()*24,vx:-8+Math.random()*22,a:Math.random()*6.28,va:-1+Math.random()*2,ph:Math.random()*6.28,c:Math.random()<.6?'244,169,191':'250,205,218'});
  function size(){dpr=Math.min(1.5,W.devicePixelRatio||1);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr;cv.style.width=w+'px';cv.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);const n=N();while(P.length<n)P.push(mk());P.length=n}
  function draw(t){
    raf=requestAnimationFrame(draw); if(t-last<33)return; const dt=Math.min(.1,(t-last)/1000); last=t;
    ctx.clearRect(0,0,w,h);
    for(const p of P){p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(t/1400+p.ph)*14)*dt;p.a+=p.va*dt;
      if(p.y>h+20||p.x<-30||p.x>w+30)Object.assign(p,mk(-20));
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.scale(1,.55+.45*Math.abs(Math.sin(t/900+p.ph)));
      ctx.fillStyle=`rgba(${p.c},.85)`;ctx.beginPath();ctx.moveTo(0,-p.s);ctx.bezierCurveTo(p.s*.8,-p.s*.6,p.s*.6,p.s*.6,0,p.s);ctx.bezierCurveTo(-p.s*.6,p.s*.6,-p.s*.8,-p.s*.6,0,-p.s);ctx.fill();ctx.restore()}
  }
  const start=()=>{if(on||D.hidden||(reduce&&reduce.matches))return;on=true;last=performance.now();raf=requestAnimationFrame(draw)};
  const stop=()=>{on=false;cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h)};
  size(); start();
  W.addEventListener('resize',()=>{size()},{passive:true});
  D.addEventListener('visibilitychange',()=>D.hidden?stop():start());
  if(reduce&&reduce.addEventListener)reduce.addEventListener('change',()=>reduce.matches?stop():start());
}
if(D.body)build(); else D.addEventListener('DOMContentLoaded',build);
})();
