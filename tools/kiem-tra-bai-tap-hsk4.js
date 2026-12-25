/* Kiểm tra trang Bài tập tổng hợp HSK 4 (#baitap, bước 3 của HSK 4, 24/12/2026) trên trang thật.
   Chạy ở bản sao thử 127.0.0.1 (cổng 8768 hoặc 8769), trang đang ở HSK 4:
     await fetch('tools/kiem-tra-bai-tap-hsk4.js').then(r=>r.text()).then(t=>(0,eval)(t)); await kiemTraBaiTap()
   Bấm hết 180 câu hai lượt (đúng hết, sai hết), thử làm dở rồi làm tiếp, làm lại câu sai; xong thì trả dữ liệu học như cũ. */
(function(){
if(!/^127\.0\.0\.1:876[89]$/.test(location.host))throw new Error('Chỉ chạy ở 127.0.0.1:8768 hoặc 8769 (bản sao thử).');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.kiemTraBaiTap=async()=>{
  const A=window.App,S=A.S,out=[],errs=[];let bad=0;
  if(A.LEVEL!==4||!A.baitap)return 'Trang chưa ở HSK 4 hoặc chưa có bài tập';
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
    await mo();ok('danh sách: 15 bài, có ghi nguồn',$$('[data-bt]').length===15&&/cô Trần Mỹ Hạnh/.test(root().innerText)&&/meidaychinese\.com/.test(root().innerText));soi('danh sách');
    ok('có trong menu Luyện',!!$('#nav a[data-r="baitap"]'));
    ok('180 câu đánh số liền nhau',D.flatMap(b=>b.q.map(q=>q.n)).join()===Array.from({length:180},(_,i)=>i+1).join());
    for(const dung of [true,false]){const thieu=[],diem=[];
      for(const b of D){await mo(b.id);
        for(const q of luot(b)){const t=go(b,q,dung),cung=b.k==='nhom'?b.q.filter(x=>x.g===q.g):[q];
          for(const c of cung){if(c.v&&!t.includes(c.v))thieu.push(c.n+' nghĩa');if(c.x&&!gon(t).includes(gon(c.x)))thieu.push(c.n+' giải thích')}
          if(dung?/Chưa đúng|Chưa khớp/.test(t):!/Chưa đúng|Chưa khớp/.test(t))thieu.push(q.n+' chấm sai');
          tiep()}
        const m=root().innerText.match(/Đúng (\d+)\/(\d+) câu/);if(!m||+m[1]!==(dung?b.q.length:0)||+m[2]!==b.q.length)diem.push(b.id+': '+(m&&m[0]));soi('kết quả bài '+b.id);
        if(!dung&&!/Câu sai: /.test(root().innerText))diem.push(b.id+' thiếu danh sách câu sai')}
      ok(`${dung?'đúng hết':'sai hết'}: 180 câu chấm đúng, hiện đủ nghĩa và giải thích`,!thieu.length,thieu.slice(0,8).join(' | '));
      ok(`${dung?'đúng hết':'sai hết'}: điểm cuối 15 bài đúng`,!diem.length,diem.join(' | '));
    }
    ok('giữ điểm cao nhất, đếm đủ 2 lần làm',D.every(b=>S.best['bt4-'+b.id]===100&&S.done['bt4-'+b.id]===2));
    /* làm dở rồi làm tiếp */
    await mo(6);for(const q of D[5].q.slice(0,3)){go(D[5],q,q.n!==87);tiep()}
    const d=(S.h2l||{}).bt4['bt4-6'];ok('làm dở: nhớ câu, điểm, câu sai',d&&d.k===3&&d.c===2&&d.sai.join()==='87',JSON.stringify(d));
    await mo();ok('danh sách ghi "Đang làm dở · 3/35 câu"',/Đang làm dở · 3\/35 câu/.test(root().innerText));
    $('[data-bt="6"]').click();ok('mở lại vào đúng câu 89',/Câu 89 · 4\/35/.test(root().innerText)&&!!$('#btre'));
    $('#btre').click();ok('làm lại từ đầu về câu 86',/Câu 86 · 1\/35/.test(root().innerText)&&!S.h2l.bt4['bt4-6']);
    /* làm lại câu sai: không ghi kết quả */
    await mo(12);D[11].q.forEach((q,i)=>{go(D[11],q,i!==1&&i!==3);tiep()});const n0=S.done['bt4-12'];$('#btls').click();
    ok('làm lại câu sai: chỉ 2 câu 162, 164',/Câu 162 · 1\/2/.test(root().innerText));
    [1,3].forEach(i=>{go(D[11],D[11].q[i],true);tiep()});ok('làm lại câu sai không tính vào kết quả',/Đúng 2\/2/.test(root().innerText)&&S.done['bt4-12']===n0);
    /* so câu gõ */
    const cau=n=>D.flatMap(b=>b.q).find(x=>x.n===n),K=([n,s])=>A.baitap.khop(cau(n),s),
      dg=[[136,'不管天气冷不冷，他都去游泳'],[136,'虽然天气很冷，但是他还是去游泳。'],[139,'他没有把作业做完'],[143,'我稍微有点累'],[146,'即使很累，她也没有放弃'],[147,'他不但聪明，而且还很努力'],[148,'我把钥匙忘在办公室了'],[149,'你应该早一点儿走，不然会堵车'],[150,'我从来没有喝过白酒'],[151,'这座城市的发展越来越快'],[152,'既然你来了，就吃了饭再走吧'],[153,'连孩子都能听懂这个故事'],[154,'她紧张得忘了自己的名字'],[155,'谁负责这个工作？'],[127,'这么漂亮的风景我从来没见过'],[128,'由我们共同完成这个任务']],
      sa=[[136,'不管天气很冷，他都去游泳'],[139,'他把作业没做完'],[141,'这件衣服很合适你'],[145,'我是在北京认识他了'],[146,'即使很累，他也不放弃'],[147,'他不仅聪明'],[149,'你最好早点儿走'],[155,'这个工作'],[134,'你提前最好半个小时到机场'],[150,'']];
    ok('cách viết khác được chấm đúng',dg.every(K),dg.filter(x=>!K(x)).join(' | '));
    ok('câu sai, câu thiếu không được chấm đúng',!sa.some(K),sa.filter(K).join(' | '));
    const py=[['楼下种着两棵苹果树。','zhòng zhe'],['他的病很严重，得马上住院。','děi mǎshàng'],['他高兴得一晚上没睡着。','shuì zháo'],['打扫得干干净净。','gāngānjìngjìng'],['所有的烟','suǒyǒu de'],['他的话使我很感动。','tā de huà'],['这种花','zhè zhǒng'],['一分钟也坐不住。','zuò bu zhù']].filter(([s,p])=>!A.explain.pyOf(s).includes(p));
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
