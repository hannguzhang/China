/* Kiểm tra trang Bài tập tổng hợp HSK 6 (#baitap, bước 3 của HSK 6, 25/12/2026) trên trang thật.
   Chạy ở bản sao thử 127.0.0.1 (cổng 8768 hoặc 8769), trang đang ở HSK 6:
     await fetch('tools/kiem-tra-bai-tap-hsk6.js').then(r=>r.text()).then(t=>(0,eval)(t)); await kiemTraBaiTap6()
   Bấm hết 220 câu hai lượt (đúng hết, sai hết), thử làm dở rồi làm tiếp, làm lại câu sai; xong thì trả dữ liệu học như cũ. */
(function(){
if(!/^127\.0\.0\.1:876[89]$/.test(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769 (bản sao thử).');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.kiemTraBaiTap6=async()=>{
  const A=window.App,S=A.S,out=[],errs=[];let bad=0;
  if(A.LEVEL!==6||!A.baitap)return 'Trang chưa ở HSK 6 hoặc chưa có bài tập';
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
    await mo();ok('danh sách: 18 bài, có ghi nguồn',$$('[data-bt]').length===18&&/cô Trần Mỹ Hạnh/.test(root().innerText)&&/meidaychinese\.com/.test(root().innerText));soi('danh sách');
    const lo=D.filter(b=>b.doc&&!b.q[0].q).flatMap(b=>b.q.filter((q,i)=>{const c=A.baitap.dien(b,q);return !c||!c.includes(q.o[q.a])||/\(\d+\)|undefined/.test(c)||b.q.slice(i+1).some(x=>c.includes(x.o[x.a]))})).map(q=>q.n);
    ok('đoạn điền từ: câu hiện sau khi chấm không lộ đáp án câu sau',!lo.length,lo.join(' '));
    ok('có trong menu Luyện',!!$('#nav a[data-r="baitap"]'));
    ok('220 câu đánh số liền nhau',D.flatMap(b=>b.q.map(q=>q.n)).join()===Array.from({length:220},(_,i)=>i+1).join());
    for(const dung of [true,false]){const thieu=[],diem=[];
      for(const b of D){await mo(b.id);
        for(const q of luot(b)){const t=go(b,q,dung),cung=b.k==='nhom'?b.q.filter(x=>x.g===q.g):[q];
          for(const c of cung){if(c.v&&!t.includes(c.v))thieu.push(c.n+' nghĩa');if(c.x&&!gon(t).includes(gon(c.x)))thieu.push(c.n+' giải thích')}
          if(dung?/Chưa đúng|Chưa khớp/.test(t):!/Chưa đúng|Chưa khớp/.test(t))thieu.push(q.n+' chấm sai');
          tiep()}
        const m=root().innerText.match(/Đúng (\d+)\/(\d+) câu/);if(!m||+m[1]!==(dung?b.q.length:0)||+m[2]!==b.q.length)diem.push(b.id+': '+(m&&m[0]));soi('kết quả bài '+b.id);
        if(!dung&&!/Câu sai: /.test(root().innerText))diem.push(b.id+' thiếu danh sách câu sai')}
      ok(`${dung?'đúng hết':'sai hết'}: 220 câu chấm đúng, hiện đủ nghĩa và giải thích`,!thieu.length,thieu.slice(0,8).join(' | '));
      ok(`${dung?'đúng hết':'sai hết'}: điểm cuối 18 bài đúng`,!diem.length,diem.join(' | '));
    }
    ok('giữ điểm cao nhất, đếm đủ 2 lần làm',D.every(b=>S.best['bt6-'+b.id]===100&&S.done['bt6-'+b.id]===2));
    /* làm dở rồi làm tiếp */
    await mo(6);for(const q of D[5].q.slice(0,3)){go(D[5],q,q.n!==92);tiep()}
    const d=(S.h2l||{}).bt6['bt6-6'];ok('làm dở: nhớ câu, điểm, câu sai',d&&d.k===3&&d.c===2&&d.sai.join()==='92',JSON.stringify(d));
    await mo();ok('danh sách ghi "Đang làm dở · 3/31 câu"',/Đang làm dở · 3\/31 câu/.test(root().innerText));
    $('[data-bt="6"]').click();ok('mở lại vào đúng câu 94',/Câu 94 · 4\/31/.test(root().innerText)&&!!$('#btre'));
    $('#btre').click();ok('làm lại từ đầu về câu 91',/Câu 91 · 1\/31/.test(root().innerText)&&!S.h2l.bt6['bt6-6']);
    /* làm lại câu sai: không ghi kết quả */
    await mo(13);D[12].q.forEach((q,i)=>{go(D[12],q,i!==1&&i!==3);tiep()});const n0=S.done['bt6-13'];$('#btls').click();
    ok('làm lại câu sai: chỉ 2 câu 192, 194',/Câu 192 · 1\/2/.test(root().innerText));
    [1,3].forEach(i=>{go(D[12],D[12].q[i],true);tiep()});ok('làm lại câu sai không tính vào kết quả',/Đúng 2\/2/.test(root().innerText)&&S.done['bt6-13']===n0);
    /* so câu gõ */
    const cau=n=>D.flatMap(b=>b.q).find(x=>x.n===n),K=([n,s])=>A.baitap.khop(cau(n),s),
      dg=[[176,'贵的东西不一定是最好的'],[176,'贵的不一定就是最好的东西'],[177,'除非你亲自去邀请她，不然她不会来的'],[177,'除非你亲自去请，否则她是不会来的'],[178,'他一直很守信用'],[178,'他向来说到做到'],[179,'看见这一幕，我忍不住流下了眼泪'],[179,'看到这种场景，我忍不住哭了'],[180,'请小声点儿，免得打扰到别人'],[180,'为了不打扰别人，请说话小声一点'],[181,'这件事情受到了社会的广泛关注'],[182,'即使失败，我们也学到了宝贵的经验'],[182,'哪怕失败了，我们也能获得宝贵经验'],[183,'到现在为止，已经有一千多人报名'],[183,'截至目前已有一千多人报了名'],[184,'身体健康比钱更重要'],[185,'既然已经来不及了，那就干脆别去了'],[185,'既然来不及，干脆就不要去了'],[157,'在激烈的竞争中这家公司取得了明显的优势']],
      sa=[[176,'贵的东西一定是最好的'],[176,'未必贵的东西就是最好的'],[177,'除非你亲自去请，她不会来'],[177,'除非你亲自去请，否则她会来'],[178,'他一向信守'],[179,'看到这个场面，我不禁哭眼泪'],[179,'看到这个场面，我不禁'],[180,'请小声一点儿，以便打扰别人'],[181,'这件事引起了社会广泛的'],[182,'就算失败了，我们才能学到宝贵的经验'],[183,'到目前为止，已经有一千人报名了'],[184,'健康比金钱很重要'],[184,'金钱比健康更重要'],[185,'既然来得及了，干脆别去了'],[158,'他的真诚被大家打动了'],[161,'']];
    ok('cách viết khác được chấm đúng',dg.every(K),dg.filter(x=>!K(x)).join(' | '));
    ok('câu sai, câu thiếu không được chấm đúng',!sa.some(K),sa.filter(K).join(' | '));
    const py=[['请把照片粘贴在这里。','zhāntiē'],['他胳膊下夹着一卷地图。','yì juǎn dìtú'],['这两扇窗户坏了，关不上。','liǎng shàn chuānghu'],['他在公司担任重要职务。','dānrèn zhòngyào zhíwù'],['请把这张照片放大一点儿，我看不清。','fàngdà'],['他的建议为大家所接受。','wéi dàjiā suǒ jiēshòu'],['长城始建于两千多年前。','shǐjiàn yú'],['你看把他高兴得！','gāoxìng de'],['我只负责写文章，','zhǐ fùzé'],['忙了一个星期，今天总算可以休息了。','xiūxi'],['账要算清楚。','zhàng yào suàn'],['当年的秦始皇却早已不在了。','dāngnián de Qínshǐhuáng'],['清朝有个叫张英的大官。','Zhāng Yīng de dà guān'],['因为三尺宽的地发生了争吵','de dì fāshēng'],['与其争来争去，不如各退一步。','yǔqí'],['也能使疲劳的身心得到放松。','dédào fàngsōng'],['人们把茶叶当作药物来使用','dàngzuò'],['我们应该给予弱者更多的关怀。','jǐyǔ'],['总得见一面。','zǒng děi'],['现代科技极大地改变了人们的生活方式。','jí dà de'],['还有待进一步讨论。','hái yǒudài'],['参观尽可能多的景点','jǐn kěnéng'],['取得了明显的优势。','qǔdé le'],['张家和吴家为什么争吵？','Zhāng jiā'],['集中精神，','jīngshén']].filter(([s,p])=>!A.explain.pyOf(s).includes(p));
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
