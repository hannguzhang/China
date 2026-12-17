/* Chụp font, cỡ, độ đậm, giãn dòng của mọi phần tử có chữ Hán (redesign 12/2026: so trước/sau để giữ nguyên chữ Hán).
   Chỉ chạy ở bản sao thử http://127.0.0.1:8769; trả dữ liệu học như cũ.
   await (await fetch('tools/kiem-tra-font-chu-han.js',{cache:'reload'})).text().then(eval); await fontCap() */
(function(){if(location.host!=='127.0.0.1:8769')throw new Error('Chỉ chạy ở bản sao thử 127.0.0.1:8769');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=App,S=A.S;
const CJK=/[一-鿿]/;
const ROUTES=['home','bai','baihoc','hoc','nguphap','pinyin','gotu','viet','noi','shadow','quiz','chinhta','tukho','sodo','bothu','thi','hoithoai','dochieu','lichsu'];
const go=async r=>{history.replaceState(null,'','#'+r);A.route();await W(150)};
function grab(tag,map){
  for(const e of $$('#root *, .top *, #toast, .modal *, dialog *')){
    const own=[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('');
    const isInput=(e.tagName==='INPUT'||e.tagName==='TEXTAREA');
    if(!CJK.test(own)&&!(isInput&&e.classList.contains('hz')))continue;
    const c=getComputedStyle(e); if(c.display==='none')continue;
    const sig=(e.tagName.toLowerCase()+'.'+[...e.classList].sort().join('.'))+' < '+(e.parentElement?(e.parentElement.tagName.toLowerCase()+'.'+[...e.parentElement.classList].sort().join('.')):'');
    const key=tag+' | '+sig;
    const v=[c.fontFamily,c.fontWeight,c.fontSize,c.lineHeight,c.letterSpacing,c.fontStyle].join(' ; ');
    if(!map[key])map[key]={v:new Set(),ex:own.trim().slice(0,12)};
    map[key].v.add(v);
  }
}
window.fontCap=async(opts={})=>{
  const s0=JSON.stringify(S), map={}, lv=A.LEVEL;
  try{
    for(const r of ROUTES){await go(r);grab('L'+lv+' #'+r,map)}
    if(lv>=2){
      const US=A.UNITS.slice(0,opts.units||2);
      S.skipSteps=Object.assign({},S.skipSteps,...US.flatMap(u=>['vocab','khoa','gram'].map(k=>({[`u${u.n}-${k}`]:1}))));
      for(const u of US){
        for(const k of ['vocab','khoa','gram','prac','end']){S.unit=u.n;S.prev=false;A.lesson.put(u.n,{st:k});await go('baihoc');grab('L'+lv+' bai:'+k,map)}
        S.unit=u.n;A.lesson.put(u.n,{st:'prac'});await go('baihoc');const n=$$('[data-g],[data-l],[data-s],[data-f]').length;
        for(let i=0;i<n;i++){S.unit=u.n;A.lesson.put(u.n,{st:'prac'});await go('baihoc');const b=$$('[data-g],[data-l],[data-s],[data-f]')[i];if(!b)break;b.click();await W(200);grab('L'+lv+' prac',map)}
        A.cleanup&&A.cleanup();A.stopSpeak&&A.stopSpeak();
      }
    }
  }finally{A.cleanup&&A.cleanup();A.stopSpeak&&A.stopSpeak();const s=JSON.parse(s0);for(const k of Object.keys(S))delete S[k];Object.assign(S,s);A.save();await go('home')}
  const out={};for(const [k,o] of Object.entries(map))out[k]={v:[...o.v].sort(),ex:o.ex};
  return {restored:JSON.stringify(S)===s0,n:Object.keys(out).length,out};
};
})();
