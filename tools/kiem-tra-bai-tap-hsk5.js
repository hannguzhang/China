/* Kiểm tra trang Bài tập tổng hợp HSK 5 (#baitap, bước 3 của HSK 5, 25/12/2026) trên trang thật.
   Chạy ở bản sao thử 127.0.0.1 (cổng 8768 hoặc 8769), trang đang ở HSK 5:
     await fetch('tools/kiem-tra-bai-tap-hsk5.js').then(r=>r.text()).then(t=>(0,eval)(t)); await kiemTraBaiTap5()
   Bấm hết 200 câu hai lượt (đúng hết, sai hết), thử làm dở rồi làm tiếp, làm lại câu sai; xong thì trả dữ liệu học như cũ. */
(function(){
if(!/^127\.0\.0\.1:876[89]$/.test(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769 (bản sao thử).');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.kiemTraBaiTap5=async()=>{
  const A=window.App,S=A.S,out=[],errs=[];let bad=0;
  if(A.LEVEL!==5||!A.baitap)return 'Trang chưa ở HSK 5 hoặc chưa có bài tập';
  const ok=(n,c,i)=>{if(!c)bad++;out.push((c?'đạt  ':'LỖI  ')+n+(c||i===undefined?'':' · '+i))};
  const luu=JSON.stringify(S),D=A.baitap.D,h=e=>errs.push(e.message||String(e.reason||e)),tran=[],xau=[];
  addEventListener('error',h);addEventListener('unhandledrejection',h);
  const root=()=>$('#root'),mo=async id=>{history.replaceState(null,'','#baitap');A.route();if(id)$(`[data-bt="${id}"]`).click()};
  const soi=l=>{const t=root().innerText;if(/undefined|NaN|\[object|null/.test(t))xau.push(l);const w=document.documentElement.scrollWidth-innerWidth;if(w>1)tran.push(l+' +'+w)};
  const go=(b,q,dung)=>{  /* trả lời câu (hoặc khung) đang mở; trả về nội dung sau khi chấm */
    if(b.k==='nhom'){const Q=b.q.filter(x=>x.g===q.g);Q.forEach((x,i)=>{$$('.btrow')[i].click();const j=dung?x.a:Q[(i+1)%Q.length].a;$(`[data-j="${j}"]`).click()});soi('câu '+q.n);$('#btcham').click()}
    else if(b.k==='chon'||b.k==='ds'){soi('câu '+q.n);const n=b.k==='ds'?2:4;$$('.opt')[dung?q.a:(q.a+1)%n].click()}
    else if(b.k==='xep'){const s=q.a[0].replace(/[。，]/g,''),ch=q.o.map((o,i)=>[o.replace(/，/g,''),i]),tt=[];
      const tim=r=>{if(!r)return true;for(const [o,i] of ch)if(!tt.includes(i)&&r.startsWith(o)){tt.push(i);if(tim(r.slice(o.length)))return true;tt.pop()}return false};
      if(!tim(s))xau.push('không ghép được câu '+q.n);if(!dung)tt.reverse();tt.forEach(i=>$(`[data-i="${i}"]`).click());soi('câu '+q.n);$('#btcham').click()}
    else{soi('câu '+q.n);if(dung){$('#btt').value=q.a[0];$('#btcham').click()}else{$('#btt').value='我不知道';$('#btcham').click();if(!$('#btsai'))xau.push('câu '+q.n+' không cho tự chấm')}}
    soi('sau câu '+q.n);return root().innerText;
  };
  const luot=b=>b.k==='nhom'?b.kh.map((_,g)=>b.q.find(q=>q.g===g)):b.q;
  const tiep=()=>($('#btnext')||$('#btsai')).click(), gon=t=>t.replace(/\s/g,'');
  try{
    delete S.h2l;S.best={};S.done={};
    await mo();ok('danh sách: 17 bài, có ghi nguồn',$$('[data-bt]').length===17&&/cô Trần Mỹ Hạnh/.test(root().innerText)&&/meidaychinese\.com/.test(root().innerText));soi('danh sách');
    ok('có trong menu Luyện',!!$('#nav a[data-r="baitap"]'));
    ok('200 câu đánh số liền nhau',D.flatMap(b=>b.q.map(q=>q.n)).join()===Array.from({length:200},(_,i)=>i+1).join());
    for(const dung of [true,false]){const thieu=[],diem=[];
      for(const b of D){await mo(b.id);
        for(const q of luot(b)){const t=go(b,q,dung),cung=b.k==='nhom'?b.q.filter(x=>x.g===q.g):[q];
          for(const c of cung){if(c.v&&!t.includes(c.v))thieu.push(c.n+' nghĩa');if(c.x&&!gon(t).includes(gon(c.x)))thieu.push(c.n+' giải thích')}
          if(dung?/Chưa đúng|Chưa khớp/.test(t):!/Chưa đúng|Chưa khớp/.test(t))thieu.push(q.n+' chấm sai');
          tiep()}
        const m=root().innerText.match(/Đúng (\d+)\/(\d+) câu/);if(!m||+m[1]!==(dung?b.q.length:0)||+m[2]!==b.q.length)diem.push(b.id+': '+(m&&m[0]));soi('kết quả bài '+b.id);
        if(!dung&&!/Câu sai: /.test(root().innerText))diem.push(b.id+' thiếu danh sách câu sai')}
      ok(`${dung?'đúng hết':'sai hết'}: 200 câu chấm đúng, hiện đủ nghĩa và giải thích`,!thieu.length,thieu.slice(0,8).join(' | '));
      ok(`${dung?'đúng hết':'sai hết'}: điểm cuối 17 bài đúng`,!diem.length,diem.join(' | '));
    }
    ok('giữ điểm cao nhất, đếm đủ 2 lần làm',D.every(b=>S.best['bt5-'+b.id]===100&&S.done['bt5-'+b.id]===2));
    /* làm dở rồi làm tiếp */
    await mo(6);for(const q of D[5].q.slice(0,3)){go(D[5],q,q.n!==82);tiep()}
    const d=(S.h2l||{}).bt5['bt5-6'];ok('làm dở: nhớ câu, điểm, câu sai',d&&d.k===3&&d.c===2&&d.sai.join()==='82',JSON.stringify(d));
    await mo();ok('danh sách ghi "Đang làm dở · 3/25 câu"',/Đang làm dở · 3\/25 câu/.test(root().innerText));
    $('[data-bt="6"]').click();ok('mở lại vào đúng câu 84',/Câu 84 · 4\/25/.test(root().innerText)&&!!$('#btre'));
    $('#btre').click();ok('làm lại từ đầu về câu 81',/Câu 81 · 1\/25/.test(root().innerText)&&!S.h2l.bt5['bt5-6']);
    /* làm lại câu sai: không ghi kết quả */
    await mo(13);D[12].q.forEach((q,i)=>{go(D[12],q,i!==1&&i!==3);tiep()});const n0=S.done['bt5-13'];$('#btls').click();
    ok('làm lại câu sai: chỉ 2 câu 177, 179',/Câu 177 · 1\/2/.test(root().innerText));
    [1,3].forEach(i=>{go(D[12],D[12].q[i],true);tiep()});ok('làm lại câu sai không tính vào kết quả',/Đúng 2\/2/.test(root().innerText)&&S.done['bt5-13']===n0);
    /* so câu gõ */
    const cau=n=>D.flatMap(b=>b.q).find(x=>x.n===n),K=([n,s])=>A.baitap.khop(cau(n),s),
      dg=[[151,'我们应该避免再发生这样的事故'],[152,'大家选他为班长'],[153,'这次活动让我学到了很多东西。'],[154,'一有消息，我就会告诉你'],[155,'他的身体比以前更健康了'],[155,'他的身体比以前健康得多'],[156,'我们应该养成早睡早起的好习惯'],[158,'他不但没有帮我，反而还影响我的工作'],[159,'大概有三十人参加了会议'],[160,'他的普通话进步了'],[161,'一旦做出决定，就别再犹豫了'],[162,'人人都应该遵守交通法规'],[163,'他不但没有帮助我，反而还责怪我'],[164,'毕竟这是他第一次参加比赛'],[165,'据报道，房价仍然在继续上涨。'],[166,'无论遇到多么大的困难，我都会坚持下去'],[166,'就算困难再大，我也要坚持到底'],[167,'天慢慢地暗下来了'],[168,'从她来到中国以后，她的中文进步非常快'],[169,'为了降低成本，公司采取了一些新措施'],[170,'他想来想去，最后还是决定不离职'],[146,'请把简历尽快发到我的邮箱'],[147,'房间突然安静下来了'],[150,'运动对压力缓解很有帮助']],
      sa=[[151,'我们要避免不发生这样的事故'],[152,'他被大家选班长'],[152,'他被大家选为了当班长'],[153,'通过这次活动使我学到了很多'],[154,'一旦有消息，我才告诉你'],[155,'他的身体比以前很健康'],[155,'他的身体比以前更健康多了'],[156,'我们要养成早睡早起'],[157,'这个方案由五个部分组成的'],[158,'他不但没帮忙，而且影响我工作'],[159,'大约有三十个人左右参加了会议'],[160,'他的普通话水平增加了'],[163,'他不但没帮我，反而怪他'],[165,'据报道，房价还在继续下降'],[167,'天渐渐黑了了'],[170,'他想来想去，还是决定辞职'],[142,'二十名专家由这个代表团组成'],[161,'']];
    ok('cách viết khác được chấm đúng',dg.every(K),dg.filter(x=>!K(x)).join(' | '));
    ok('câu sai, câu thiếu không được chấm đúng',!sa.some(K),sa.filter(K).join(' | '));
    const py=[['她脸上露出了微笑。','lùchū le wēixiào'],['请大家遵守交通规则。','zūnshǒu'],['我得找个地方充电。','wǒ děi zhǎo'],['躺下也睡不着，常常失眠。','shuì bu zháo'],['这种现象存在于农村地区。','cúnzài yú'],['他每天打两份工，','dǎ liǎng fèn gōng'],['他气得晕过去了。','yūn guòqù le'],['他被大家选为班长。','xuǎn wéi bānzhǎng'],['孩子哭着哭着睡着了。','shuì zháo le'],['一位画家','huàjiā'],['请路人把觉得画得不好的地方圈出来。','huà de bù hǎo'],['这次请路人把','zhè cì']].filter(([s,p])=>!A.explain.pyOf(s).includes(p));
    ok('pinyin chữ nhiều âm',!py.length,py.map(([s])=>A.explain.pyOf(s)).join(' | '));
    ok(`không tràn ngang (${innerWidth}px)`,!tran.length,tran.slice(0,6).join(' | '));
    ok('không có chữ lỗi',!xau.length,xau.slice(0,6).join(' | '));ok('không có lỗi JS',!errs.length,errs.slice(0,4).join(' | '));
  }catch(e){ok('chạy hết bài kiểm tra',false,e.stack)}
  finally{removeEventListener('error',h);removeEventListener('unhandledrejection',h);
    const cu=JSON.parse(luu);Object.keys(S).forEach(k=>delete S[k]);Object.assign(S,cu);A.save();history.replaceState(null,'','#home');A.route()}
  ok('trả lại dữ liệu học như cũ',Object.keys(JSON.parse(luu)).every(k=>k==='_t'||JSON.stringify(S[k])===JSON.stringify(JSON.parse(luu)[k])));
  return (bad?`CÓ LỖI: ${bad}/${out.length}\n`:`OK: ${out.length}/${out.length}\n`)+out.join('\n');
};
})();
