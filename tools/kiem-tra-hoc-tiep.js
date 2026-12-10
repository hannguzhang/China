/* Kiểm tra nút "Học tiếp" ở trang chủ (dash.nextStep, js/dashboard.js) theo từng tình huống học.
     await fetch('tools/kiem-tra-hoc-tiep.js').then(r=>r.text()).then(eval); await kiemTraHocTiep()
   Chỉ chạy ở 127.0.0.1:8768 / 8769, ở cấp HSK 1. Dữ liệu học được sao lưu trước và trả lại sau khi xong. */
(function(){
if(!['127.0.0.1:8768','127.0.0.1:8769'].includes(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769.');
const A=window.App, S=A.S, $=s=>document.querySelector(s);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
window.kiemTraHocTiep=async()=>{
  const out=[], ok=(n,c,x)=>out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));
  if(A.LEVEL!==1)return 'Hãy chuyển sang HSK 1 rồi chạy lại.';
  const errs=[], onErr=e=>errs.push(String(e.message||e.reason||e)); window.addEventListener('error',onErr);
  const backup=JSON.stringify(S), D=A.dash, U=A.UNITS, u1=U[0], u2=U[1], far=Date.now()+30*864e5;
  const put=st=>{A.cleanup();for(const k of Object.keys(S))delete S[k];Object.assign(S,JSON.parse(JSON.stringify(st)))};
  /* từ bài 1 đã học, chưa đến hạn ôn */
  const learned=Object.fromEntries(u1.words.map(w=>[w.h,{state:'review',interval:5,ease:2.5,repetitions:2,lapses:0,lastReviewedAt:Date.now()-864e5,dueAt:far,lastRating:'good',totalReviews:2}]));
  const base=(o)=>Object.assign({name:'Thử',unit:u1.n,prev:false,schemaVersion:2,review:{},done:{},best:{},skipSteps:{},lesson:{},days:{},log:[],xp:0},o);
  const doneU1={['khoa-'+u1.n]:1,['gram-'+u1.n]:1};
  const step=st=>{put(st);return D.nextStep()};
  try{
    let s=step(base({}));
    ok('Người mới chưa chọn điểm xuất phát: chưa có bước',s===null,s);
    s=step(base({track:'zero'}));
    ok('Chọn "chưa biết gì", chưa học bài nào: vào Pinyin trước',s&&s.route==='pinyin',s&&s.id);
    s=step(base({track:'zero',lesson:{[u1.n]:{st:'vocab',vi:2,seen:{[u1.words[0].h]:1,[u1.words[1].h]:1},mark:{},mt:{},t:Date.now()}}}));
    ok('Chọn "chưa biết gì", đã bắt đầu từ vựng bài 1: tiếp tục từ vựng bài 1, không quay về Pinyin',s&&s.id===`u${u1.n}-vocab`,s&&s.id);
    const prac=base({track:'zero',review:learned,done:doneU1,lesson:{[u1.n]:{st:'prac',vi:0,seen:{},mark:{},mt:{},vdone:Date.now(),t:Date.now()}}});
    s=step(prac);
    ok('Chọn "chưa biết gì", đang ở Luyện tập bài 1: nút dẫn tới Luyện tập bài 1',s&&s.id===`u${u1.n}-prac`&&s.route==='baihoc',s&&s.id);
    location.hash='#home'; await wait(150); A.route(); await wait(150);
    const btn=$('#hgo')||$('#dgo');
    ok('Nút ở trang chủ ghi "Học tiếp"',!!btn&&/Học tiếp/i.test(($('#dgo')||{}).innerText||''),($('#dgo')||{}).innerText);
    ($('#dgo')).click(); await wait(300);
    ok('Bấm nút: mở màn học bài 1 ở phần Luyện tập',location.hash==='#baihoc'&&S.unit===u1.n&&A.lesson.get(u1.n).st==='prac'&&/Luyện tập/i.test($('#root').innerText),{hash:location.hash,unit:S.unit,st:A.lesson.get(u1.n).st});
    location.hash='#home'; await wait(150);
    s=step(Object.assign(JSON.parse(JSON.stringify(prac)),{track:'pinyin'}));
    ok('Chọn "đã biết pinyin", đang ở Luyện tập bài 1: nút dẫn tới Luyện tập bài 1',s&&s.id===`u${u1.n}-prac`,s&&s.id);
    const fin=JSON.parse(JSON.stringify(prac)); fin.lesson[u1.n].fin=Date.now(); fin.lesson[u1.n].st='end';
    s=step(fin);
    ok('Đã xem tổng kết bài 1: sang từ vựng bài 2',s&&s.id===`u${u2.n}-vocab`,s&&s.id);
    const sk=JSON.parse(JSON.stringify(prac)); sk.skipSteps[`u${u1.n}-prac`]=1;
    s=step(sk);
    ok('Bỏ qua Luyện tập bài 1 (nút "Bỏ qua"): sang từ vựng bài 2',s&&s.id===`u${u2.n}-vocab`,s&&s.id);
    const due=JSON.parse(JSON.stringify(prac)); due.review[u1.words[0].h].dueAt=Date.now()-1000;
    s=step(due);
    ok('Có từ đến hạn ôn: vẫn ôn trước như cũ',s&&s.k==='review',s&&s.id);
    const half=base({track:'zero',review:learned,done:{['khoa-'+u1.n]:1},lesson:{[u1.n]:{st:'gram',vi:0,seen:{},mark:{},mt:{},vdone:Date.now(),t:Date.now()}}});
    s=step(half);
    ok('Bài 1 còn phần bắt buộc chưa xong: dẫn tới phần đó',s&&s.id===`u${u1.n}-gram`,s&&s.id);
    ok('Không có lỗi JS',!errs.length,errs);
  }catch(e){ok('Chạy kiểm tra',false,e.message+' '+(e.stack||'').slice(0,200))}
  finally{window.removeEventListener('error',onErr);put(JSON.parse(backup));A.save();history.replaceState(null,'','#home');A.route()}
  const bad=out.filter(x=>x.startsWith('LỖI')).length;
  return (bad?bad+' LỖI':'OK '+out.length+' đều đạt')+'\n'+out.join('\n');
};
})();
