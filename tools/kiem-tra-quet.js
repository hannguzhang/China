/* Quét nhanh mọi trang ở cấp hiện tại: lỗi JS, chữ undefined/NaN/null/[object, ảnh hỏng, tràn ngang, phần tử ra ngoài màn hình,
   trang trống. Chỉ đọc, không bấm nút, không ghi tiến độ. Chỉ chạy ở 127.0.0.1:8769 (bản thử).
   Dùng: await (await fetch('tools/kiem-tra-quet.js',{cache:'reload'})).text().then(eval); await quetTrang() */
(function(){
  if(location.host!=='127.0.0.1:8769'){console.warn('kiem-tra-quet: chỉ chạy ở 127.0.0.1:8769');return}
  const TRANG=['home','bai','pinyin','hoc','nguphap','gotu','viet','noi','shadow','hoithoai','quiz','dochieu','truyen','chinhta','sodo','tukho','bothu','thi','lichsu'];
  const ngu=ms=>new Promise(r=>setTimeout(r,ms));
  window.quetTrang=async function(ds){
    ds=ds||TRANG; const loi=[]; const oe=window.onerror, ce=console.error;
    window.onerror=(m,s,l,c)=>{loi.push({t:'js',m:String(m)+' @'+(s||'').split('/').pop()+':'+l})};
    const rej=e=>loi.push({t:'promise',m:String(e.reason&&e.reason.message||e.reason)});
    window.addEventListener('unhandledrejection',rej);
    console.error=(...a)=>{loi.push({t:'console',m:a.map(String).join(' ').slice(0,200)});ce.apply(console,a)};
    const kq={};
    try{
      for(const r of ds){
        const n0=loi.length; location.hash='#'+r; await ngu(700);
        const root=document.querySelector('#root'), vw=document.documentElement.clientWidth, out=[];
        if(!root||root.innerText.trim().length<20) out.push('trang trống');
        const txt=root?root.innerText:'';
        const bad=txt.match(/[^\n]{0,30}\b(undefined|NaN|null)\b[^\n]{0,30}|\[object [A-Za-z]+\][^\n]{0,20}/g);
        if(bad) out.push('chữ lạ: '+[...new Set(bad)].slice(0,4).join(' ‖ '));
        if(document.documentElement.scrollWidth>vw+1) out.push('tràn ngang '+document.documentElement.scrollWidth+'>'+vw);
        const anh=[...root.querySelectorAll('img')].filter(i=>i.complete&&i.naturalWidth===0&&i.getClientRects().length).map(i=>i.getAttribute('src'));
        if(anh.length) out.push('ảnh hỏng: '+anh.slice(0,3).join(', '));
        const ra=[...root.querySelectorAll('*')].filter(e=>{const b=e.getBoundingClientRect();if(!b.width||!b.height)return false;
          let p=e.parentElement;while(p&&p!==root){const o=getComputedStyle(p).overflowX;if(o!=='visible')return false;p=p.parentElement}
          return b.right>vw+1||b.left<-1}).filter(e=>!e.closest('[hidden],.sr-only,.vh'));
        if(ra.length) out.push('ra ngoài màn: '+ra.slice(0,3).map(e=>e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+Math.round(e.getBoundingClientRect().right)).join(', '));
        /* chữ tràn khỏi khung có viền/nền gần nhất (thẻ, nút) */
        const khung=e=>{let p=e.parentElement;while(p&&p!==root){const c=getComputedStyle(p);if(c.borderLeftWidth!=='0px'||c.backgroundColor!=='rgba(0, 0, 0, 0)')return p;p=p.parentElement}return null};
        const trk=[...root.querySelectorAll('span,b,i,em,small,a,button,p,div,label')].filter(e=>{
          if(!e.childNodes.length||![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return false;
          const b=e.getBoundingClientRect(); if(!b.width)return false; const cs=getComputedStyle(e); if(cs.position==='absolute'||cs.position==='fixed')return false;
          const k=khung(e); if(!k)return false; const kb=k.getBoundingClientRect(); if(getComputedStyle(k).overflowX!=='visible')return false;
          return b.right>kb.right+2||b.left<kb.left-2}).filter(e=>!e.closest('[hidden]'));
        if(trk.length) out.push('tràn khung: '+[...new Set(trk.map(e=>e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' "'+e.textContent.trim().slice(0,28)+'"'))].slice(0,4).join(' ‖ ')+(trk.length>4?' (+'+(trk.length-4)+')':''));
        /* chữ bị cắt trong hộp overflow hidden không có dấu … */
        const cat=[...root.querySelectorAll('*')].filter(e=>{const cs=getComputedStyle(e);return cs.overflowX==='hidden'&&cs.textOverflow!=='ellipsis'&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&e.innerText.trim()&&!e.querySelector('svg,canvas,img')});
        if(cat.length) out.push('chữ bị cắt: '+cat.slice(0,3).map(e=>e.tagName.toLowerCase()+'.'+[...e.classList].join('.')+' '+e.scrollWidth+'>'+e.clientWidth).join(', '));
        const lk=[...root.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href').slice(1).split('?')[0]).filter(h=>h&&!window.__routes.includes(h));
        if(lk.length) out.push('liên kết lạ: '+[...new Set(lk)].join(', '));
        if(loi.length>n0) out.push('lỗi: '+loi.slice(n0).map(x=>x.t+' '+x.m).join(' | '));
        kq[r]=out.length?out:'ổn';
      }
    } finally {window.onerror=oe; console.error=ce; window.removeEventListener('unhandledrejection',rej)}
    location.hash='#home';
    return {lv:App.LEVEL,vw:innerWidth,loi:Object.fromEntries(Object.entries(kq).filter(([k,v])=>v!=='ổn')),on:Object.keys(kq).filter(k=>kq[k]==='ổn').length+'/'+ds.length};
  };
  /* Chơi thử một màn đang mở: bấm đáp án (.opt / [data-k] / .choice) ngẫu nhiên, bấm Tiếp/Kiểm tra/Xong cho tới khi hết.
     Ghi lỗi JS, chữ lạ, tràn ngang ở mỗi bước. Có ghi tiến độ: chỉ dùng trên bản thử, sao lưu localStorage trước. */
  window.choiThu=async function(max){
    max=max||120; const loi=[], oe=window.onerror, ce=console.error; window.onerror=(m,s,l)=>{loi.push('js '+m+' @'+(s||'').split('/').pop()+':'+l)};
    console.error=(...a)=>{loi.push('console '+a.map(String).join(' ').slice(0,160));ce.apply(console,a)};
    const ve=[], vw=document.documentElement.clientWidth; let buoc=0, dung=0;
    const thay=e=>e&&e.getClientRects().length&&!e.disabled&&!e.closest('[hidden]');
    try{
      for(;buoc<max;buoc++){
        await ngu(250);
        const root=document.querySelector('#root'), txt=root.innerText;
        const bad=txt.match(/[^\n]{0,25}\b(undefined|NaN|null)\b[^\n]{0,25}|\[object [A-Za-z]+\]/g); if(bad)ve.push('b'+buoc+' chữ lạ: '+bad[0]);
        if(document.documentElement.scrollWidth>vw+1)ve.push('b'+buoc+' tràn ngang');
        const opts=[...root.querySelectorAll('.opt,.choice,.mopt,[data-k]:not(input)')].filter(thay);
        const nut=[...root.querySelectorAll('button')].filter(thay);
        const tiep=nut.find(b=>/^(Tiếp|Câu tiếp|Kiểm tra|Xong|Nộp bài|Xem kết quả|Hoàn thành)/.test(b.innerText.trim()));
        const inp=[...root.querySelectorAll('input[type=text],input:not([type]),textarea')].find(thay);
        if(opts.length){opts[Math.floor(Math.random()*opts.length)].click();dung=0;continue}
        if(inp&&!inp.value){inp.value='我';inp.dispatchEvent(new Event('input',{bubbles:true}));}
        if(tiep){tiep.click();dung=0;continue}
        if(inp){inp.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));if(++dung>2)break;continue}
        if(++dung>2)break;
      }
    } finally {window.onerror=oe;console.error=ce}
    return {buoc,loi:[...new Set(loi)],ve:[...new Set(ve)].slice(0,6),cuoi:document.querySelector('#root').innerText.replace(/\s+/g,' ').slice(0,160)};
  };
  window.__routes=TRANG.concat(['baihoc']);
})();
