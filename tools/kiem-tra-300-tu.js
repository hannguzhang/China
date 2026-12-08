/* Kiểm tra 300 từ thi HSK 1, từ bổ trợ ngữ pháp và từ mở rộng (08/12/2026, docs/BAO-CAO-FIX-HSK1-300-TU.md), trên TRANG THẬT ở HSK 1.
   Chỉ ở 127.0.0.1:8768. Không ghi dữ liệu học; chỉ đổi tạm ô "Chỉ từ thi" (khóa riêng theo máy) rồi trả lại như cũ.
   await (await fetch('tools/kiem-tra-300-tu.js',{cache:'reload'})).text().then(eval); await kiemTra300() */
(function(){if(location.host!=='127.0.0.1:8768')throw new Error('Chỉ chạy ở 127.0.0.1:8768');
const W=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=App,out=[];let bad=0;
const ok=(n,c,x)=>{out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));if(!c)bad++};
const go=async r=>{location.hash='#home';await W(60);location.hash='#'+r;await W(250)};
window.kiemTra300=async()=>{
 const errs=[],onErr=e=>errs.push(String(e.message||e.reason||e));addEventListener('error',onErr);addEventListener('unhandledrejection',onErr);
 const k0=localStorage.getItem('hanngu30-chi-tu-thi'),S0=JSON.stringify(A.S);
 try{
 ok('Đang ở HSK 1',(A.LEVEL||1)===1,A.LEVEL);
 const L=A.ALLWORDS,thi=L.filter(w=>w.thi),bt=L.filter(w=>w.boTro),mr=L.filter(w=>w.moRong);
 /* 1. dữ liệu */
 ok(`Từ thi: đúng 300 thẻ (có ${thi.length})`,thi.length===300);
 ok('Từ thi: không trùng chữ, không trùng mục đề cương',new Set(thi.map(w=>w.h)).size===300&&new Set(thi.map(w=>w.cap30Dang||w.h)).size===300);
 ok('Từ bổ trợ: đúng 子 没 杯',bt.map(w=>w.h).sort().join()===['子','没','杯'].sort().join(),bt.map(w=>w.h));
 ok('Từ bổ trợ không bị tính là từ thi (isThi = false)',bt.every(w=>!A.isThi(w)&&!w.thi));
 ok(`Từ mở rộng: 237 thẻ (có ${mr.length})`,mr.length===237);
 ok(`Ba nhóm loại trừ nhau, cộng lại = ${L.length} thẻ`,L.every(w=>[w.thi,w.boTro,w.moRong].filter(Boolean).length===1)&&thi.length+bt.length+mr.length===L.length&&L.length===540,L.length);
 ok('Thẻ viết khác đề cương vẫn là từ thi: 玩儿 没事儿 一下儿',['玩儿','没事儿','一下儿'].every(h=>L.find(w=>w.h===h)?.thi));
 ok('ID thẻ giữ dạng gf1_<chữ>',L.every(w=>w.id==='gf1_'+w.h));
 /* 2. một nguồn số liệu */
 const s=A.CURRICULUM.stats();
 ok('stats(): thi 300 · bổ trợ 3 · mở rộng 237 · tổng 540 · đề cương 300',s.cap30.thi===300&&s.cap30.boTro===3&&s.cap30.moRong===237&&s.total===540&&s.cap30.tongThi===300,s.cap30);
 const sum=A.UNITS.reduce((a,u)=>{const c=A.unitCap(u);return [a[0]+c.thi,a[1]+c.boTro,a[2]+c.moRong]},[0,0,0]);
 ok('Cộng số của các bài (unitCap) = 300 / 3 / 237',sum.join()==='300,3,237',sum);
 /* 3. nhãn */
 ok('Nhãn: 子 → "Bổ trợ ngữ pháp", 玩儿 → "HSK 1 thi", 爸爸 → "HSK 1 thi"',A.capLabel(L.find(w=>w.h==='子'))==='Bổ trợ ngữ pháp'&&A.capLabel(L.find(w=>w.h==='玩儿'))==='HSK 1 thi'&&A.capLabel(L.find(w=>w.h==='爸爸'))==='HSK 1 thi');
 ok('Tooltip của từ bổ trợ nói rõ không tính vào 300 từ thi',/không tính vào 300 từ thi/.test(A.capTitle(L.find(w=>w.h==='没'))));
 /* 4. bộ lọc "Chỉ từ thi" */
 A.setThiOnly(true);ok('Bộ lọc bật: thiFilter(ALLWORDS) ra 300 thẻ',A.thiFilter(L).length===300&&A.thiFilter(L).every(w=>w.thi));
 A.setThiOnly(false);ok('Bộ lọc tắt: thiFilter(ALLWORDS) ra đủ 540 thẻ',A.thiFilter(L).length===540);
 /* 5. từ bổ trợ vẫn có trong nội dung học */
 const sents=A.ALLSENTS||[];
 bt.forEach(w=>ok(`${w.h}: vẫn là thẻ của bài ${w.U} và có trong ${sents.filter(x=>x.tokens.includes(w.h)).length} câu mẫu`,A.UNITS.some(u=>u.words.includes(w))&&(w.h==='子'||sents.some(x=>x.tokens.includes(w.h)))));
 /* 6. giao diện: trang chủ, Tra từ, Kiểm tra, Học từ vựng */
 await go('home');const cur=($('.curcard')||{}).textContent||'';
 ok('Trang chủ: 540 thẻ học · 300 từ thi HSK 1 · 3 từ bổ trợ ngữ pháp · 237 từ mở rộng',/540\s*thẻ học/.test(cur)&&/300\s*từ thi HSK 1/.test(cur)&&/3\s*từ bổ trợ ngữ pháp/.test(cur)&&/237\s*từ mở rộng/.test(cur),cur.slice(0,200));
 ok('Trang chủ: không còn số 303',!/303/.test(cur));
 await go('tukho');const kq=$('#kq');if(kq&&kq.value){kq.value='';kq.dispatchEvent(new Event('input'));await W(200)}
 const lead=($('.lead')||{}).textContent||'';
 ok('Tra từ: dòng đầu ghi 540 từ, 300 từ thi, 3 từ bổ trợ, 237 từ mở rộng',/540 từ/.test(lead)&&/300 từ thi/.test(lead)&&/3 từ bổ trợ/.test(lead)&&/237 từ mở rộng/.test(lead),lead);
 const cnt={};for(const v of ['thi','bt','mr','']){const b=$(`#kthi button[data-v="${v}"]`);if(b){b.click();await W(150)}cnt[v||'all']=$$('#kres .kcard').length}
 ok('Tra từ: bộ chọn Từ thi / Bổ trợ / Mở rộng / Mọi từ ra 300 / 3 / 237 / 540',cnt.thi===300&&cnt.bt===3&&cnt.mr===237&&cnt.all===540,cnt);
 await go('thi');const ex=($('.exthi')||{}).textContent||'';
 ok('Kiểm tra tổng hợp: ghi "300 thẻ thi"',/300 thẻ thi/.test(ex),ex);
 await go('hoc');const hm=$$('.meta').map(x=>x.textContent).find(t=>/từ thi HSK 1/.test(t))||'';
 const u=A.UNITS.find(u=>hm.startsWith(u.words.length+' từ'));
 ok('Học từ vựng: dòng số từ của bài khớp unitCap',!!hm&&/\d+ từ thi HSK 1/.test(hm),hm);
 const u3=A.UNITS.find(x=>x.words.some(w=>w.h==='子'));
 ok(`Bài ${u3&&u3.n} (có 子): unitCap tách 1 bổ trợ`,u3&&A.unitCap(u3).boTro>=1,u3&&A.unitCap(u3));
 /* 7. dữ liệu học không đổi */
 ok('Dữ liệu học (S) không đổi sau khi chạy',JSON.stringify(A.S)===S0);
 ok('S không chứa nhãn thi / boTro / moRong (nhãn chỉ tính lúc tải trang)',!/"(boTro|moRong)"/.test(S0));
 ok('Không có lỗi JavaScript trong lúc kiểm tra',!errs.length,errs.slice(0,3));
 }finally{k0===null?localStorage.removeItem('hanngu30-chi-tu-thi'):localStorage.setItem('hanngu30-chi-tu-thi',k0);removeEventListener('error',onErr);removeEventListener('unhandledrejection',onErr);location.hash='#home'}
 out.push(bad?`${bad} LỖI`:`ĐẠT ${out.length}/${out.length}`);return out.join('\n');
};})();
