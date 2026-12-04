/* Kiểm tra luồng học trên TRANG THẬT (bấm nút thật). Dán vào bảng điều khiển của trình duyệt, hoặc:
     await (await fetch('tools/kiem-tra-trinh-duyet.js')).text().then(eval)
   CHỈ chạy ở http://127.0.0.1:8768 vì test XÓA dữ liệu học của địa chỉ đang mở. Có 2 phần: kiemTra('1') rồi tự tải lại, sau đó kiemTra('2'). */
(function(){
if(location.host!=='127.0.0.1:8768')throw new Error('Chỉ chạy ở 127.0.0.1:8768, địa chỉ này có thể chứa dữ liệu học thật.');
const A=window.App,S=A.S,L=A.lesson,$=s=>document.querySelector(s),wait=ms=>new Promise(r=>setTimeout(r,ms)), out=[]; let bad=0;
const ok=(n,c,x)=>{out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));if(!c)bad++};
const go=async h=>{if(location.hash===h)A.route();else location.hash=h;await wait(60)};
const reset=async st=>{A.cleanup();for(const k of Object.keys(S))delete S[k];Object.assign(S,{xp:0,streak:0,last:'',box:{},unit:1,prev:false,rate:.85,fmode:'hv',best:{},exams:[],speak:{},wrote:{},tab:'vocab',name:'T',log:[],days:{},done:{},stats:{},track:'pinyin',lvMute:true,schemaVersion:2,review:{},srsCfg:{newPerDay:10}},st||{});A.save();await go('#bai')};
const btn=k=>$(`[data-st="${k}"]`), row=k=>btn(k).closest('li').className, dlg=()=>$('.lcf'), click=async s=>{const e=typeof s==='string'?$(s):s;e.click();await wait(60)};
const where=()=>($('.lvpg span')||{}).textContent||'', W1=A.UNITS[0].words, vdone={1:{vdone:1,seen:Object.fromEntries(W1.map(w=>[w.h,1])),mark:{},mt:{},t:1}}, NG=A.gram.forUnit(1).length;
const box=()=>['.frame','body','html','#root','.top','.foot','#nav'].map(s=>{const c=getComputedStyle($(s));return [s,c.display,c.margin,c.padding,c.borderWidth,c.borderRadius,c.boxShadow,c.maxWidth,c.minHeight,c.backgroundColor,c.overflowX].join('|')}).join('\n')+$('.frame').getBoundingClientRect().width;
async function p1(){
  await reset(); const home0=(await go('#home'),box()); await go('#bai');
  ok('1 Bài khóa hiện khóa',row('khoa')==='st-lock'&&btn('khoa').getAttribute('aria-disabled')==='true');
  await click(btn('khoa')); ok('1 Bấm bài khóa: hỏi lại, chưa mở',!!dlg()&&location.hash==='#bai');
  await click('.lcf [data-c="no"]'); ok('1 "Học Từ vựng trước": vào từ vựng',/Từ 1\//.test(where()),where());
  for(const st of ['khoa','gram','prac','end']){await reset({lesson:{1:{st,vi:0,seen:{},mark:{},mt:{},t:1}}});await go('#baihoc');ok(`1 Mở thẳng #baihoc khi đang lưu st=${st}: vẫn ra từ vựng`,/Từ \d+\//.test(where()),where())}
  await reset(); await go('#baihoc'); for(let i=0;i<W1.length+5&&!$('#lvkhoa');i++){if($('#lvcont'))await click('#lvcont');else await click('#lvnext')}
  ok('2 Đi hết các từ: tổng kết từ vựng, ghi hoàn thành',!!$('#lvkhoa')&&L.stages(1)[0].st==='done'); await click('#lvkhoa'); ok('2 Mở được bài khóa, không hỏi',!dlg()&&/Bài khóa 1\//.test(where()),where());
  await reset({lesson:JSON.parse(JSON.stringify(vdone))}); ok('3 Ngữ pháp hiện khóa',row('gram')==='st-lock'); await click(btn('gram')); ok('3 Bấm ngữ pháp: hỏi lại',!!dlg()); await click('.lcf [data-c="no"]'); ok('3 Về bài khóa',/Bài khóa 1\//.test(where()));
  await go('#bai'); await click(btn('gram')); await click('.lcf [data-c="ok"]'); ok('4 Xác nhận bỏ qua: mở ngữ pháp',/Ngữ pháp 1\//.test(where()),where());
  await go('#bai'); ok('4 Bài khóa hiện "Đã bỏ qua", không phải hoàn thành',row('khoa')==='st-skip'&&/Đã bỏ qua/.test(btn('khoa').textContent)&&!(S.done['khoa-1']>0));
  await reset({lesson:JSON.parse(JSON.stringify(vdone)),done:{'khoa-1':1}}); ok('5 Tổng kết hiện khóa',row('end')==='st-lock'); await click(btn('end'));
  ok('5 Bấm tổng kết: báo còn thiếu, không có nút bỏ qua',!!dlg()&&!/Bỏ qua/.test(dlg().querySelector('.row').textContent),dlg()&&dlg().textContent); await click('.lcf [data-c="ok"]'); ok('5 Đóng: vẫn ở lộ trình',location.hash==='#bai'&&!dlg());
  S.done['match-1']=S.done['speed-1']=1; await go('#bai'); await click(btn('game')); ok('5 Trò chơi đã xong mở lại được',/Luyện tập/.test(where())); await click('#pend'); ok('5 Nút Tổng kết trong màn luyện tập cũng bị chặn',!!dlg()&&/Luyện tập/.test(where())); await click('.lcf [data-c="ok"]');
  S.done['gram-1']=1; delete S.done['match-1']; delete S.done['speed-1']; await go('#bai'); ok('6 Game và nghe vẫn là tùy chọn',row('game')==='st-none'&&/Tùy chọn/.test(btn('game').textContent)); await click(btn('end')); ok('6 Mở được tổng kết, tính hoàn thành',/Kết thúc bài/.test(where())&&!!L.get(1).fin&&!!$('#enx'));
  await reset({lesson:JSON.parse(JSON.stringify(vdone)),skipSteps:{'u1-khoa':1,'u1-gram':1}}); await click(btn('end')); ok('6 Bỏ qua từng phần: mở được tổng kết, ghi rõ chưa hoàn thành, không thưởng XP',/chưa tính là hoàn thành/.test($('#lvbody').textContent)&&!L.get(1).fin&&S.xp===0);
  await go('#baihoc'); ok('7 Đang học: ẩn đầu trang, menu, chân trang',['.top','.foot','#nav'].every(s=>getComputedStyle($(s)).display==='none')||getComputedStyle($('.top')).display==='none');
  await click('#lvx'); ok('7 Thoát: hết chế độ học',!document.body.classList.contains('lesson-on')&&!document.documentElement.classList.contains('lesson-on')); await go('#home'); const h1=box(); ok('7 Trang chủ giống hệt trước khi học (bố cục, lề, viền, nền)',h1===home0,[home0,h1]);
  const t=Date.now(),D=864e5,rv=(i,s)=>({state:s,interval:i,ease:2.5,repetitions:3,lapses:0,lastReviewedAt:t-D,dueAt:t+i*D,lastRating:'good',totalReviews:4}), h=W1.slice(0,3).map(w=>w.h);
  await reset({review:{[h[0]]:rv(8,'review'),[h[1]]:rv(30,'mastered')},lesson:{1:{...vdone[1],mark:Object.fromEntries(W1.slice(3).map(w=>[w.h,1]))}}}); A.lessonView='sum'; await go('#baihoc'); const b0=$('#lvsrs b').textContent; await click('#lvadd');
  ok('9 Bấm "Đưa từ này vào ôn tập": 3 từ vào hàng ôn / học lại, khoảng ôn và mức nhớ không đổi',S.review[h[0]].interval===8&&S.review[h[1]].state==='mastered'&&S.review[h[0]].dueAt<=Date.now()&&S.review[h[2]].state==='learning',S.review);
  ok('9 Số liệu trên màn hình đổi đúng',b0==='0'&&$('#lvsrs b').textContent==='2'&&/3/.test(document.querySelectorAll('.rstats b')[2].textContent)&&document.querySelectorAll('.rstats b')[3].textContent==='0');
  await go('#hoc'); ok('9 Hàng ôn có đủ 2 từ, không trùng',A.srs.queue('all').items.filter(x=>h.slice(0,2).includes(x.w.h)).length===2);
  /* 11–14: mỗi bài khóa có bộ câu hỏi riêng (js/khoa.js, js/lesson-study.js) */
  const KD=A.khoa.data, qtext=()=>[...document.querySelectorAll('#kqs .qtext')].map(x=>(x.querySelector('.hz')||x).textContent.trim()), mine=(n,t)=>KD[n].texts[t].qs.map(q=>(q.q.h||q.q.m).trim());
  const answerAll=async(n,t,right=true)=>{const Q=KD[n].texts[t].qs;for(const [i,el] of [...document.querySelectorAll('#kqs .qitem')].entries()){const b=[...el.querySelectorAll('.opt')].find(o=>(o.querySelector('.hz').textContent===Q[i].o[0].h)===right);await click(b)}};
  await reset({lesson:JSON.parse(JSON.stringify(vdone))}); S.tab='khoa'; S.unit=3; await go('#hoc');
  ok('11 Trang Bài khóa: bài khóa 1 chỉ hiện câu hỏi của bài khóa 1',JSON.stringify(qtext())===JSON.stringify(mine(3,0)),[qtext(),mine(3,0)]);
  await click(document.querySelector('#kqs .opt')); await click('#kt [data-v="1"]');
  ok('11 Chuyển sang bài khóa 2: câu hỏi đổi hoàn toàn, không giữ đáp án cũ',JSON.stringify(qtext())===JSON.stringify(mine(3,1))&&!qtext().some(x=>mine(3,0).includes(x))&&!document.querySelector('#kqs .opt:disabled'),qtext());
  await click('#kt [data-v="0"]'); ok('11 Quay lại bài khóa 1: đúng bộ câu hỏi của bài khóa 1',JSON.stringify(qtext())===JSON.stringify(mine(3,0)));
  await click('#kt [data-v="2"]'); await click(document.querySelector('#kq0 .opt')); ok('11 Chọn đáp án: giải thích nói đúng bài khóa 3',/Bài khóa 3, câu \d+/.test($('#kx0').textContent)&&/Vì sao đúng/.test($('#kx0').textContent),$('#kx0').textContent.slice(0,80));
  const T1=KD[1].texts.length;
  await reset({lesson:{1:{...vdone[1],st:'khoa',ti:0,ks:0}}}); await go('#baihoc'); ok('12 Luồng học: mở bài khóa 1',/Bài khóa 1\//.test(where()),where());
  await click('#knx'); ok('12 Đọc xong bài khóa 1: câu hỏi riêng của bài khóa 1',/Câu hỏi bài khóa 1\//.test(where())&&JSON.stringify(qtext())===JSON.stringify(mine(1,0)),[where(),qtext()]);
  const x0=S.xp; await answerAll(1,0); ok('12 Làm xong bài khóa 1: ghi riêng khoa-1-1, cộng XP, chưa tính xong cả bài',S.done['khoa-1-1']===1&&S.best['khoa-1-1']===100&&S.xp===x0+1+KD[1].texts[0].qs.length&&!(S.done['khoa-1']>0)&&!$('#knx').disabled,[S.done,S.xp-x0]);
  await click('#knx'); ok('12 Sang bài khóa 2 (đọc), không dính câu hỏi cũ',/Bài khóa 2\//.test(where())&&!document.querySelector('#kqs .qitem'),where());
  await click('#knx'); ok('12 Câu hỏi bài khóa 2 khác bài khóa 1',JSON.stringify(qtext())===JSON.stringify(mine(1,1)));
  for(let t=1;t<T1;t++){if(t>1){await click('#knx');await click('#knx')} await answerAll(1,t,t!==1)}
  ok('13 Làm xong bài khóa cuối: cả bài khóa hoàn thành, nút sang xếp câu',S.done['khoa-1']===1&&/Câu hỏi bài khóa \d+\//.test(where())&&/xếp câu/.test($('#knx').textContent)&&L.stages(1)[1].st==='done',[S.done,where()]);
  ok('13 Kết quả từng bài khóa tách riêng (bài khóa 2 làm sai hết)',S.best['khoa-1-2']===0&&S.best['khoa-1-1']===100&&S.best['khoa-1']===Math.round((100*(T1-1))/T1),S.best);
  const x1=S.xp; S.tab='khoa'; S.unit=1; A.cleanup(); await go('#hoc'); await click('#kt [data-v="0"]'); await answerAll(1,0);
  ok('13 Làm lại bài khóa 1: không cộng XP lần hai, số lần tăng, điểm cũ giữ nguyên',S.xp===x1&&S.done['khoa-1-1']===2&&S.best['khoa-1-2']===0&&S.done['khoa-1']===1,[S.xp-x1,S.done]);
  await reset({lesson:JSON.parse(JSON.stringify(vdone)),done:{'khoa-1':3},best:{'khoa-1':80}}); ok('14 Dữ liệu cũ (chỉ có khoa-1): vẫn tính bài khóa đã hoàn thành',L.stages(1)[1].st==='done'&&S.best['khoa-1']===80);
  await reset({lesson:{1:{...vdone[1],st:'khoa',ti:2,ks:1}}}); await go('#baihoc'); ok('14 Mở lại khi đang làm câu hỏi bài khóa 3: đúng câu hỏi bài khóa 3',/Câu hỏi bài khóa 3\//.test(where())&&JSON.stringify(qtext())===JSON.stringify(mine(1,2)),where());
  await reset(); await go('#baihoc'); for(let i=0;i<4;i++)await click('#lvnext'); sessionStorage.kt=where();
  return done('Phần 1');
}
async function p2(){ok('10 Tải lại trang: đúng từ đang học',where()===sessionStorage.kt&&/Từ 5\//.test(where())&&document.body.classList.contains('lesson-on'),[where(),sessionStorage.kt]);
  await reset({lesson:{1:{...vdone[1],st:'gram',gi:1,t:2}},done:{'khoa-1':1}}); await go('#baihoc'); ok('10 Học dở ngữ pháp điểm 2: mở lại đúng điểm 2',NG<2||/Ngữ pháp 2\//.test(where()),where()); return done('Phần 2')}
const done=t=>`${t}: ${bad?bad+' LỖI':'OK '+out.length+' đều đạt'}\n`+out.join('\n');
window.kiemTra=p=>p==='2'?p2():p1();
})();
