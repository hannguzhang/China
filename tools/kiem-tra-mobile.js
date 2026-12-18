/* Đo giao diện mobile của trang đang mở (bản sao thử 127.0.0.1:8769). Chỉ đọc, không ghi dữ liệu học.
     await (await fetch('tools/kiem-tra-mobile.js',{cache:'reload'})).text().then(eval); doMobile()
   Trả về: số dòng tiêu đề hero và chữ ở dòng cuối, chiều cao ô minh họa, ô số liệu có tràn không,
   header có chồng/tràn không, thanh dưới có che nội dung cuối trang không, vùng chạm nhỏ, tràn ngang. */
(function(){
if(location.host!=='127.0.0.1:8769')throw new Error('Chỉ chạy ở 127.0.0.1:8769');
const R=e=>e.getBoundingClientRect();
/* tách tiêu đề thành từng dòng theo vị trí từng từ */
function lines(el){
  const out=[]; const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let n;
  while((n=w.nextNode())){const re=/\S+/g;let m;while((m=re.exec(n.data))){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);
    const top=Math.round(r.getClientRects()[0].top); let L=out.find(l=>Math.abs(l.top-top)<4); if(!L){L={top,w:[]};out.push(L)} L.w.push(m[0])}}
  return out.sort((a,b)=>a.top-b.top).map(l=>l.w.join(' '));
}
const over=e=>e.scrollWidth>e.clientWidth+1;
window.doMobile=()=>{
  const res={vw:innerWidth};
  const h1=document.querySelector('.hed .hh1');
  if(h1){const ls=lines(h1);res.h1={dong:ls.length,cac_dong:ls,coChu:getComputedStyle(h1).fontSize,font:getComputedStyle(h1).fontFamily.split(',')[0],mau:getComputedStyle(h1.querySelector('em')||h1).color}}
  const art=document.querySelector('.hed-art'); if(art){const a=R(art),zi=R(document.querySelector('.hed-zi')),st=R(document.querySelector('.hed-stamp')),cap=R(document.querySelector('.hed-cap p'));
    res.banner={cao:Math.round(a.height),rong:Math.round(a.width),chuHanTrongKhung:zi.top>=a.top&&zi.bottom<=a.bottom&&zi.left>=a.left,dauDocTrongKhung:st.top>=a.top&&st.bottom<=a.bottom&&st.right<=a.right,
      chuThichTrongKhung:cap.bottom<=a.bottom+0.5,chongChuHan_dauDoc:!(zi.right<=st.left||st.bottom<=zi.top||zi.bottom<=st.top)}}
  const k=document.querySelector('.hkpis'); if(k){const cols=new Set([...k.children].map(c=>Math.round(R(c).left))).size;
    const tran=[...k.querySelectorAll('.hst1,.hst1 *')].filter(over).map(e=>e.className);
    const ngoai=[...k.querySelectorAll('.hst-v,.hst-n,.hst-l')].filter(e=>R(e).right>R(e.closest('.hst1')).right-1).map(e=>e.className+':'+e.textContent.trim());
    res.thongKe={cot:cols,tran,raNgoaiO:ngoai}}
  const top=document.querySelector('.top'); if(top){const kids=[...top.querySelectorAll('.brand,.mark,.stat,.syncchip,#lvsw,.lvsw')].filter(e=>R(e).width);
    let chong=[]; for(let i=0;i<kids.length;i++)for(let j=i+1;j<kids.length;j++){if(kids[i].contains(kids[j])||kids[j].contains(kids[i]))continue;const a=R(kids[i]),b=R(kids[j]);
      if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)chong.push(kids[i].className+' × '+kids[j].className)}
    res.header={cao:Math.round(R(top).height),tran:over(top)||[...top.querySelectorAll('*')].some(e=>R(e).right>innerWidth+1),chong}}
  const nav=document.querySelector('.nav'); if(nav&&getComputedStyle(nav).position==='fixed'){const nb=R(nav), pb=parseFloat(getComputedStyle(document.body).paddingBottom);
    const last=[...document.querySelectorAll('#root > *, .foot')].filter(e=>R(e).height).pop();
    scrollTo(0,document.documentElement.scrollHeight); const lb=last?R(last).bottom:0;
    res.thanhDuoi={cao:Math.round(nb.height),padBody:pb,cuoiTrangBiChe:lb>nb.top+1,nutNhoNhat:Math.min(...[...nav.querySelectorAll('a,button')].filter(e=>R(e).width).map(e=>Math.round(Math.min(R(e).width,R(e).height))))};scrollTo(0,0)}
  res.tranNgang=document.documentElement.scrollWidth>innerWidth;
  return res;
};
/* thử chữ dài: đặt tạm số liệu lớn vào ô số liệu và thanh trên (chỉ sửa chữ trên màn hình, không ghi dữ liệu), đo, rồi trả lại */
window.thuChuDai=muc=>{
  const set=[], put=(sel,txt,html)=>{const e=document.querySelector(sel);if(!e)return;set.push([e,e.innerHTML]);if(html)e.innerHTML=txt;else e.textContent=txt};
  const v=[...document.querySelectorAll('.hst-v')], n=[...document.querySelectorAll('.hst-n')];
  const BIG=muc==='lon'?['365 <small>ngày</small>','1488 <small>/ 1488</small>','18<small>/18</small>','128 giờ 45p']:['45 <small>ngày</small>','320 <small>/ 540</small>','12<small>/22</small>','6 giờ 30p'];
  v.forEach((e,i)=>{set.push([e,e.innerHTML]);e.innerHTML=BIG[i]});
  if(muc==='lon')n.forEach((e,i)=>{set.push([e,e.innerHTML]);e.textContent=['12 450 XP tích lũy','100% · 1488 từ nhớ dài hạn','Điểm kiểm tra cao nhất 100','Xem chi tiết →'][i]});
  const c=document.querySelector('#syncChip'); if(c){set.push([c,c.innerHTML]);c.innerHTML=c.innerHTML.replace(/Đồng bộ|Đã đồng bộ/,muc==='lon'?'Đang đồng bộ…':'Đã đồng bộ')}
  put('#sStreak',muc==='lon'?'365':'45'); put('#sKnown',muc==='lon'?'1488':'320');
  const r=doMobile(); set.reverse().forEach(([e,h])=>e.innerHTML=h);
  return {thongKe:r.thongKe,header:r.header,tranNgang:r.tranNgang};
};
/* các trang chính: tràn ngang, cuối trang có bị thanh dưới che không */
window.doTrang=async()=>{const out={};
  for(const route of ['#home','#bai','#hoc','#nguphap','#quiz','#shadow','#hoithoai','#tukho','#thi','#lichsu']){
    location.hash=route; await new Promise(z=>setTimeout(z,400));
    const nav=document.querySelector('.nav'); scrollTo(0,document.documentElement.scrollHeight); await new Promise(z=>setTimeout(z,80));
    const foot=document.querySelector('.foot'), fb=foot?foot.getBoundingClientRect().bottom:0, nt=nav.getBoundingClientRect().top;
    out[route]={tran:document.documentElement.scrollWidth>innerWidth,che:fb>nt+0.5}; scrollTo(0,0)}
  location.hash='#home'; return out};
/* ảnh chụp bố cục desktop (vị trí, cỡ, màu, khoảng cách của mọi phần tử đang hiện) trên vài trang, để so trước/sau */
const ROUTES=['#home','#bai','#hoc','#nguphap','#hoithoai','#lichsu','#thi'];
window.chupBoCuc=async()=>{
  const out={};
  for(const route of ROUTES){
    location.hash=route; await new Promise(z=>setTimeout(z,450)); scrollTo(0,0);
    out[route]=[...document.querySelectorAll('body *')].filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);
      return [e.tagName,typeof e.className==='string'?e.className:'',Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height),c.fontFamily,c.fontSize,c.fontWeight,c.lineHeight,c.color,c.backgroundColor,c.padding,c.margin].join('|')});
  }
  location.hash='#home'; return out;
};
window.soBoCuc=(a,b)=>Object.keys(a).map(k=>{const x=a[k],y=b[k]||[];let khac=0,mau=[];
  for(let i=0;i<Math.max(x.length,y.length);i++)if(x[i]!==y[i]){khac++;if(mau.length<3)mau.push([x[i],y[i]])}
  return {trang:k,phanTu:x.length,khac,mau}});
})();
