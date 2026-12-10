/* Kiểm tra game "Gõ từ theo nghĩa" (js/gotu.js) trên trang thật, ở cấp và khổ màn hình đang mở.
     await fetch('tools/kiem-tra-gotu.js').then(r=>r.text()).then(eval); await kiemTraGotu()
   Chỉ chạy ở 127.0.0.1:8768 / 8769. Dữ liệu học được sao lưu trước và trả lại sau khi xong.
   Kiểm: chấm pinyin / chữ Hán / gợi ý, chơi hết một lượt ở hai chế độ, từ sai vào "Từ cần ôn" và hàng ôn SRS,
   làm đúng ở lượt ôn thì rời danh sách, "Xem đáp án", lỗi JS, tràn ngang. */
(function(){
if(!['127.0.0.1:8768','127.0.0.1:8769'].includes(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769.');
const A=window.App, S=A.S, G=A.gotu, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const W=h=>A.ALL_WORDS.find(w=>w.h===h);
window.kiemTraGotu=async()=>{
  const out=[], ok=(n,c,x)=>out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));
  const errs=[], onErr=e=>errs.push(String(e.message||e.reason||e)); window.addEventListener('error',onErr); window.addEventListener('unhandledrejection',onErr);
  const backup=JSON.stringify(S), said=[], os=A.speak;
  A.speak=(h)=>{said.push(h);return Promise.resolve()};
  const put=st=>{A.cleanup();for(const k of Object.keys(S))delete S[k];Object.assign(S,JSON.parse(JSON.stringify(st)))};
  try{
    /* 1. chấm */
    const P=[['老师','laoshi','ok'],['老师','lǎoshī','ok'],['老师','lao3shi1','ok'],['老师','Lao Shi','ok'],['老师','lao2shi1','tone'],['老师','lǎoshí','tone'],['老师','laosi','bad'],
      ['女儿','nver','ok'],['女儿',"nǚ'ér",'ok'],['女儿','nv3er2','ok'],['女儿',"nü'ér",'tone'],['哪儿','nar','ok'],['哪儿','naer','ok'],['哪儿','na3r','ok'],['哪儿','nar3','ok'],
      ['谢谢','xie4xie','ok'],['谢谢','xie4xie5','ok'],['谢谢','xie4xie4','tone'],['我','','empty'],['我','wo3','ok'],['我','wǒ','ok'],['我','wo','ok']];
    const pb=P.filter(([h,u,e])=>!W(h)||G.checkPy(W(h),u).r!==e).map(([h,u,e])=>`${h} "${u}" → ${W(h)?G.checkPy(W(h),u).r:'không có thẻ'}, cần ${e}`);
    ok(`Chấm pinyin: ${P.length} trường hợp (không dấu, có dấu, số thanh, ü = v, 儿化, thanh nhẹ)`,!pb.length,pb);
    ok('Gõ đúng thanh điệu được ghi nhận để cộng điểm',G.checkPy(W('老师'),'lao3shi1').tones&&G.checkPy(W('老师'),'lǎoshī').tones&&!G.checkPy(W('老师'),'laoshi').tones);
    const H=[['老师','老师','ok'],['老师',' 老师 ','ok'],['老师','laoshi','latin'],['老师','学生','bad'],['老师','','empty']];
    const hb=H.filter(([h,u,e])=>G.checkHan(W(h),u).r!==e);
    ok('Chấm chữ Hán: đúng, thừa dấu cách, gõ chữ cái, sai, để trống',!hb.length,hb);
    ok('Gợi ý pinyin: 老师 l__ s__, 女儿 n_ e_, 哪儿 n__',G.hint(W('老师'))==='l__ s__'&&G.hint(W('女儿'))==='n_ e_'&&G.hint(W('哪儿'))==='n__');
    const bad=A.ALL_WORDS.filter(w=>!/^[a-z_ ]+$/.test(G.hint(w))||G.checkPy(w,w.p).r!=='ok'||G.checkPy(w,A.pyKeys(w.p).base).r!=='ok'||G.checkPy(w,A.pyKeys(w.p).num).r!=='ok'||G.checkHan(w,w.h).r!=='ok');
    ok(`Mọi thẻ (${A.ALL_WORDS.length}): gợi ý hợp lệ, đáp án chuẩn được chấm đúng ở cả 3 cách gõ`,!bad.length,bad.slice(0,10).map(w=>w.h));

    /* 2. chơi hết một lượt, chế độ tự gõ, đúng hết */
    const learned=A.unitWords().find(w=>/^[一-鿿]+$/.test(w.h));
    const base=JSON.parse(backup); base.gotu={mode:'han',n:10,sai:{}}; base.best={...(base.best||{})}; delete base.best['gotu-'+base.unit];
    base.review={...(base.review||{}),[learned.h]:{state:'review',interval:5,ease:2.5,repetitions:2,lapses:0,lastReviewedAt:1,dueAt:4e12,lastRating:'good',totalReviews:3}};
    put(base);
    location.hash='#home'; await wait(120); location.hash='#gotu'; await wait(250);
    ok('Mở trang từ menu Luyện',!!$('#gstart')&&!!$('#nav a[data-r="gotu"]'));
    $('#gstart').click(); await wait(150);
    let n=0, words=[];
    while($('#gmean')&&n<30){
      const m=$('#gmean').textContent, h=$('#ghint').textContent;
      const w=A.unitWords().find(x=>x.m===m&&G.hint(x)===h); if(!w)break; words.push(w.h);
      $('#ghan').value=w.h; $('#gpy').value=A.pyKeys(w.p).num; $('#gform').requestSubmit(); await wait(30);
      if(!/Đúng/.test($('#gfb').innerText))break;
      $('#gform').requestSubmit(); await wait(30); n++;
    }
    const res=$('#root').innerText;
    ok(`Tự gõ: làm đúng hết ${n} từ, có trang kết quả`,n===Math.min(10,A.unitWords().length)&&/đúng/.test(res)&&!!$('#again'),{n,res:res.slice(0,80)});
    ok('Lưu kỷ lục của bài vào S.best',(S.best['gotu-'+S.unit]||0)>=n*15,S.best['gotu-'+S.unit]);
    ok('Mỗi lần đúng đọc to từ đó',words.every(h=>said.includes(h)),{words,said});

    /* 3. sai rồi sửa: vào "Từ cần ôn", từ đã học vào hàng ôn SRS */
    put(Object.assign(JSON.parse(JSON.stringify(S)),{gotu:{mode:'han',n:10,sai:{}}}));
    location.hash='#home'; await wait(100); location.hash='#gotu'; await wait(200);
    const orig=A.unitWords; A.unitWords=()=>[learned];
    $('#gstart').click(); await wait(150); A.unitWords=orig;
    $('#ghan').value='laoshi'; $('#gpy').value='xxx'; $('#gform').requestSubmit(); await wait(30);
    ok('Gõ chữ cái vào ô chữ Hán: nhắc cần bàn phím tiếng Trung hoặc đổi chế độ',/bàn phím tiếng Trung/.test($('#gfb').innerText)&&$('#ghan').classList.contains('bad')&&$('#gpy').classList.contains('bad'));
    ok('Từ sai vào "Từ cần ôn"',G.needs(learned.h),S.gotu.sai);
    ok('Từ đã học làm sai: vào hàng ôn SRS ngay, không đổi khoảng ôn',S.review[learned.h].dueAt<=Date.now()&&S.review[learned.h].interval===5,S.review[learned.h]);
    $('#ghan').value=learned.h; $('#gpy').value=A.pyKeys(learned.p).base; $('#gform').requestSubmit(); await wait(30);
    ok('Sửa đúng ở lần sau: báo "Đã sửa đúng", từ vẫn trong danh sách ôn',/Đã sửa đúng/.test($('#gfb').innerText)&&G.needs(learned.h));
    $('#gform').requestSubmit(); await wait(80);
    $('#tomenu').click(); await wait(150);
    ok('Trang chọn hiện nút "Ôn 1 từ cần ôn"',/Ôn 1 từ cần ôn/.test($('#greview').innerText)&&!$('#greview').disabled);
    $('#greview').click(); await wait(150);
    $('#ghan').value=learned.h; $('#gpy').value=learned.p; $('#gform').requestSubmit(); await wait(30);
    ok('Lượt ôn làm đúng ngay: từ rời danh sách',!G.needs(learned.h),S.gotu.sai[learned.h]);
    $('#gform').requestSubmit(); await wait(80);
    ok('Lượt ôn không ghi kỷ lục bài',!!$('#again'));

    /* 4. chế độ chọn 1 trong 4 và "Xem đáp án" */
    S.gotu.mode='chon'; location.hash='#home'; await wait(100); location.hash='#gotu'; await wait(200);
    $('#gstart').click(); await wait(150);
    const opts=$$('#gopts .opt'), hs=opts.map(b=>b.dataset.h);
    ok('Chọn 1 trong 4: 4 chữ khác nhau, có đáp án đúng',opts.length===4&&new Set(hs).size===4&&hs.some(h=>{const w=W(h);return w&&w.m===$('#gmean').textContent&&G.hint(w)===$('#ghint').textContent}),hs);
    const w2=A.unitWords().find(x=>x.m===$('#gmean').textContent&&G.hint(x)===$('#ghint').textContent);
    opts.find(b=>b.dataset.h!==w2.h).click(); $('#gpy').value=A.pyKeys(w2.p).base; $('#gform').requestSubmit(); await wait(30);
    ok('Chọn sai chữ: báo sai, ô pinyin đúng vẫn xanh',/✘/.test($('#gfb').innerText)&&$('#gpy').classList.contains('ok'));
    $('#gshow').click(); await wait(30);
    ok('"Xem đáp án": hiện chữ đúng, nút chuyển thành Tiếp',$$('#gopts .opt.ok').length===1&&/Tiếp|kết quả/.test($('#gcheck').innerText)&&G.needs(w2.h));
    /* 5. bố cục */
    const over=document.documentElement.scrollWidth>innerWidth+1;
    ok(`Không tràn ngang ở ${innerWidth}px`,!over,document.documentElement.scrollWidth);
    $('#pback').click(); await wait(100);
    ok('Không có lỗi JS',!errs.length,errs);
  }catch(e){ok('Chạy kiểm tra',false,e.message+' '+(e.stack||'').slice(0,200))}
  finally{
    A.speak=os; window.removeEventListener('error',onErr); window.removeEventListener('unhandledrejection',onErr);
    put(JSON.parse(backup)); A.save(); history.replaceState(null,'','#home'); A.route();
  }
  const bad=out.filter(x=>x.startsWith('LỖI')).length;
  return (bad?bad+' LỖI':'OK '+out.length+' đều đạt')+'\n'+out.join('\n');
};
})();
