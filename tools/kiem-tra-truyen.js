/* Kiểm tra js/data-truyen.js. Chạy trong thư mục web: node tools/kiem-tra-truyen.js (thoát mã 1 nếu có lỗi)
   - mã truyện không trùng; số từ của chữ và pinyin khớp nhau; số âm tiết pinyin khớp số chữ Hán; có nghĩa;
   - mọi từ tra được trong thẻ HSK 1–6, data-mo-rong.js hoặc mục tu của truyện; pinyin trong câu khớp pinyin của thẻ (khác thì chỉ nhắc);
   - ít nhất 70% số từ thuộc cấp của truyện trở xuống (không tính tên riêng, là từ có pinyin viết hoa trong mục tu); số tranh bằng số trang. */
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..');global.window={};
for(const f of ['data-hsk1','data-hsk2','data-hsk3','data-hsk4','data-hsk5','data-hsk6','data-mo-rong','data-cap30','data-truyen','tranh-truyen']){const p=R+'/js/'+f+'.js';if(fs.existsSync(p))(0,eval)(fs.readFileSync(p,'utf8'))}
const W=window, CAP=new Map(W.CAP30.LV.trim().split('\n').map(l=>{const c=l.split('|');return [c[0],+c[1]]})), D=new Map();
for(let L=1;L<=6;L++)for(const u of W['HSK'+L+'_RAW'])u[2].trim().split('\n').forEach(l=>{const c=l.split('|');if(!D.has(c[0]))D.set(c[0],{p:c[1],m:c[2],L})});
W.EXT_WORDS.trim().split('\n').forEach(l=>{const c=l.split('|');if(!D.has(c[0]))D.set(c[0],{p:c[1],m:c[2],L:9})});
const C=new Map(),key=(w,p)=>w+'|'+p.replace(/[\s_'’-]/g,'').toLowerCase();W.TRUYEN_TU.trim().split('\n').forEach(l=>{const c=l.split('|');C.set(key(c[0],c[1]),{p:c[1],m:c[2],L:9})});const dung=new Set();
const T='āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ',B='aeiouü',base=s=>[...s.toLowerCase()].map(c=>{const i=T.indexOf(c);return i<0?c:B[i>>2]}).join('');
const SY=/(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ueng|ang|eng|ing|ong|iao|ian|uai|uan|üan|ai|ei|ao|ou|an|en|in|un|ün|er|ia|ie|iu|ua|uo|ui|üe|ue|a|o|e|i|u|ü)(?:r(?![aeiouü]))?/g;
const syl=(p,n)=>{/* đếm nhóm nguyên âm có thể ghép: chỉ báo khi lệch rõ */const s=base(p).replace(/[^a-zü]/g,'');const memo={};const f=(i,k)=>{if(i===s.length)return k===n;if(k>n)return false;const q=i+','+k;if(q in memo)return memo[q];for(let L=1;L<=6&&i+L<=s.length;L++){const x=s.slice(i,i+L);SY.lastIndex=0;const m=x.match(new RegExp('^(?:'+SY.source.replace('(?![aeiouü])','')+')$'));if(m&&f(i+L,k+1))return memo[q]=true}return memo[q]=false};return f(0,0)};
let bad=0;const err=(...a)=>{bad++;console.log('LỖI',...a)},ids=new Set(),nhac=new Set();
for(const t of W.TRUYEN){
  if(ids.has(t.id))err('trùng mã',t.id);ids.add(t.id);
  const G=new Map(t.tu.map(x=>{const c=x.split('|');return [c[0],{p:c[1],m:c[2],L:9}]})),used=new Set();let n=0,inl=0,han=0;const out=new Set();
  t.pages.forEach((pg,i)=>pg.forEach((l,j)=>{
    const c=l.split('|'),at=`${t.id} trang ${i+1} câu ${j+1}`; if(c.length!==3||!c[2].trim())return err(at,'thiếu cột');
    const h=c[0].trim().split(/\s+/).map(x=>x.replace(/[“”，。？！、：；…]/g,'')).filter(Boolean),p=c[1].trim().split(/\s+/).map(x=>x.replace(/[.,?!:;]/g,''));
    if(h.length!==p.length)return err(at,`chữ ${h.length} từ, pinyin ${p.length} từ`);
    h.forEach((w,k)=>{const ten=G.has(w)&&/^\p{Lu}/u.test(G.get(w).p);if(!ten)n++;han+=[...w].length;const ck=C.get(key(w,p[k]));if(ck)dung.add(key(w,p[k]));const x=G.get(w)||ck||D.get(w);if(G.has(w))used.add(w);
      if(!x)return err(at,'chưa có nghĩa:',w,p[k]);
      const nn=[...w].length;if(!syl(p[k],nn)&&!(w.endsWith('儿')&&syl(p[k],nn-1)))err(at,'lệch âm tiết',w,p[k]);
      const a=x.p.replace(/[\s_'’-]/g,'').toLowerCase(),b=p[k].replace(/[_'’-]/g,'').toLowerCase();if(a!==b)nhac.add(`${w}: thẻ ${x.p} / câu ${p[k]}`);
      const L=CAP.get(w);if(ten)return;if(L>=1&&L<=t.lv||w.length===1&&'零一二三四五六七八九十'.includes(w))inl++;else out.add(w+(L>=1&&L<=6?L:''))});
  }));
  const pc=Math.round(inl/n*100);if(pc<70)err(t.id,`chỉ ${pc}% từ trong cấp`);
  for(const w of G.keys()){if(!used.has(w))err(t.id,'tu thừa:',w);if(D.has(w)&&D.get(w).p.replace(/\s/g,'')===G.get(w).p.replace(/\s/g,'')&&!t.goc)err(t.id,'tu trùng thẻ có sẵn:',w)}
  if(t.goc){if(t.tranh&&t.tranh.length!==t.pages.length)err(t.id,'tranh khác số trang');const c=t.pages.flat().length;t.pages.forEach((_,i)=>{if(!fs.existsSync(`${R}/img/truyen/${t.id}-${t.tranh?t.tranh[i]:i+1}.jpg`))err(t.id,'thiếu tranh trang',i+1)});for(let i=1;i<=c;i++)if(fs.existsSync(`${R}/audio/truyen/${t.id}-${i}.m4a`)===(t.khong||[]).includes(i))err(t.id,'bản ghi không khớp khai báo, câu',i)}
  else if(W.TRANH&&(!W.TRANH[t.id]||W.TRANH[t.id].length!==t.pages.length))err(t.id,'số tranh khác số trang');
  console.log(`${t.id} HSK${t.lv}: ${t.pages.length} trang, ${han} chữ, ${pc}% từ trong cấp; ngoài: ${[...out].join(' ')}`);
}
for(const k of C.keys())if(!dung.has(k))err('TRUYEN_TU thừa:',k);
console.log('\nPinyin khác thẻ (xem lại bằng mắt):\n'+[...nhac].join('\n'));
console.log(bad?`\n${bad} lỗi`:'\nKhông có lỗi');process.exit(bad?1:0);
