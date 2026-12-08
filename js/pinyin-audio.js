/* ================= Ghi âm người thật: âm tiết Pinyin và từ vựng =================
   File: audio/pinyin/<pinyin có số thanh>.mp3 (ü viết là v: nv3 = nǚ). Nguồn: audio-cmn (github.com/hugolpz/audio-cmn),
   giọng đọc Chen Wang, giấy phép CC-BY-SA. Có 408 âm tiết × 4 thanh (1.632 file); chỉ tải khi bấm nghe.
   playSyllable(pinyin, btn, {h, slow, noTTS}): (noTTS: không dùng giọng máy, dùng cho bảng ghép âm)
   - có file thì phát file; không có file (vd. thanh nhẹ ma5) hoặc phát lỗi thì quay về speak(h) như cũ;
   - file đã nghe được lưu vào Cache Storage của trình duyệt, nên khi mất mạng vẫn phát được;
   - một phần tử <audio> dùng chung, phát cái mới thì dừng cái cũ.
   A.speak (js/core.js) tự dùng ghi âm khi văn bản là đúng một từ có ghi âm; câu vẫn dùng giọng máy. */
(function(){
const A=window.App, W=window, DIR='audio/pinyin/', CACHE='hanngu-pinyin-audio-v1';
/* 408 âm tiết, mỗi âm đủ thanh 1–4 (408 × 4 = 1.632 file) */
const HAVE=new Set(`
a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen
ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong
cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui
dun duo e ei en eng er fa fan fang fe fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu
gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun
huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou
ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu
long lou lu luan lun luo lv lve ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na
nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nun nuo nv nve o ou pa
pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong
qiu qu quan que qun ran rang rao re ren reng ri rong rou ru ruan rui run ruo sa sai san sang sao se sen seng
sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou
su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan
wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi
yin ying yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhen zheng
zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo
`.trim().split(/\s+/).flatMap(s=>[1,2,3,4].map(t=>s+t)));

/* pinyin có dấu → có số thanh: mǎ → ma3, nǚ → nv3, ma (thanh nhẹ) → ma5 */
const MARK={}; Object.entries({a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù',v:'ǖǘǚǜ'}).forEach(([b,s])=>[...s].forEach((c,i)=>MARK[c]=[b,i+1]));
function pyNum(p){
  p=String(p).trim().toLowerCase(); if(/[1-5]$/.test(p))return p.replace(/ü/g,'v');
  let t=0,o=''; for(const c of p){if(MARK[c]){o+=MARK[c][0];t=MARK[c][1]}else o+=c==='ü'?'v':c}
  return o+(t||5);
}
const has=p=>HAVE.has(pyNum(p));

let el=null, cur=null;
function audio(){if(!el){el=new Audio();el.preload='auto'}return el}
/* iPhone/iPad: phần tử audio phải được "mở khóa" trong một lần chạm, sau đó mới phát được từ code (bài nghe tự phát) */
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
let unlocked=false;
function unlock(){if(unlocked)return;unlocked=true;try{const a=audio();a.muted=true;a.src=SILENT;const p=a.play();if(p)p.then(()=>{if(a.src===SILENT)a.pause();a.muted=false}).catch(()=>{a.muted=false})}catch(e){}}
['pointerdown','touchend','keydown'].forEach(ev=>W.addEventListener(ev,unlock,{capture:true,passive:true}));

/* lấy file: ưu tiên bản đã lưu (chạy được khi mất mạng), chưa có thì tải và lưu lại */
const blobs=new Map();
async function source(key,url,cache){
  if(blobs.has(key))return blobs.get(key);
  let res=null;
  try{if('caches' in W){const c=await caches.open(cache);res=await c.match(url);if(!res){const r=await fetch(url);if(!r.ok)throw new Error(r.status);await c.put(url,r.clone());res=r}}}catch(e){res=null}
  if(!res){try{const r=await fetch(url);if(r.ok)res=r}catch(e){}}
  if(!res)return null;
  /* ghi rõ kiểu theo đuôi file: máy chủ có thể trả kiểu lạ cho .m4a (audio/mp4a-latm) mà Safari iOS không chắc nhận */
  const u=URL.createObjectURL(new Blob([await res.arrayBuffer()],{type:url.endsWith('.m4a')?'audio/mp4':'audio/mpeg'})); blobs.set(key,u); return u;
}
function stop(){if(el&&!el.paused)try{el.pause()}catch(e){}; if(cur){const c=cur;cur=null;c()}}

/* phát một file (âm tiết hoặc từ). Một phần tử <audio> dùng chung nên không bao giờ chồng tiếng; bấm cái mới thì cái cũ dừng và promise của nó xong ngay.
   btn: lớp 'loading' khi đang tải, 'playing' khi đang phát. Lỗi hoặc tải quá lâu → fallback(). Trình duyệt chặn vì chưa có thao tác chạm → im lặng, không thay bằng giọng máy. */
function clip(key,url,btn,{rate=1,cache=CACHE,fallback}={}){
  if('speechSynthesis' in W)speechSynthesis.cancel();
  stop();
  return new Promise(resolve=>{
    let over=false, t=0; const tok={}, state=x=>{if(btn){btn.classList.toggle('loading',x==='loading');btn.classList.toggle('playing',x==='loading'||x==='playing')}if(A.onAudioState)A.onAudioState(x,key)};
    const end=x=>{if(over)return;over=true;clearTimeout(t);state(x);if(cur===tok.f)cur=null;
      if(x==='error'&&fallback)fallback().then(resolve);else resolve()};
    tok.f=()=>end('end'); cur=tok.f; state('loading'); t=setTimeout(()=>end('error'),6000);
    source(key,url,cache).then(u=>{
      if(over)return; if(!u)return end('error');
      const a=audio(); if(A.audioSession)A.audioSession('playback');
      a.onended=()=>end('end'); a.onerror=()=>end('error'); a.onplaying=()=>{if(!over){clearTimeout(t);t=setTimeout(()=>end('end'),8000);state('playing')}};
      a.muted=false; a.src=u; a.defaultPlaybackRate=rate; a.playbackRate=rate; try{a.preservesPitch=true;a.webkitPreservesPitch=true}catch(e){}
      const pr=a.play(); if(pr&&pr.catch)pr.catch(err=>{const n=err&&err.name;end(n==='AbortError'?'end':n==='NotAllowedError'?'blocked':'error')});
    });
  });
}
function playSyllable(p,btn,{h,slow,noTTS}={}){
  const name=pyNum(p), fallback=()=>noTTS?(A.toast('Chưa tải được ghi âm này, hãy kiểm tra mạng'),Promise.resolve()):A.tts(h||p,!!slow,btn);
  if(!HAVE.has(name))return fallback();
  return clip(name,DIR+name+'.mp3',btn,{rate:slow?0.75:1,fallback});
}

/* ---------- ghi âm người thật cho từ vựng ----------
   audio/tu/<mã Unicode từng chữ, nối bằng gạch>.mp3 (hoặc .m4a với từ trong WORD_AUDIO_M4A). Người đọc, nguồn, giấy phép từng file: audio/tu/KIEM-KE.csv.
   Không có trong danh sách (window.WORD_AUDIO, js/data-am.js) thì: từ một âm tiết dùng ghi âm Pinyin, còn lại dùng giọng máy. Không ghép từng âm. */
const WORDS=new Set((W.WORD_AUDIO||'').trim().split(/\s+/)), M4A=new Set((W.WORD_AUDIO_M4A||'').trim().split(/\s+/)), WDIR='audio/tu/', WCACHE='hanngu-tu-audio-v1';
const WP=new Map((A.ALL_WORDS||A.ALLWORDS).map(w=>[w.h,w.p.trim()]));
const wfile=h=>[...h].map(c=>c.codePointAt(0).toString(16)).join('-')+(M4A.has(h)?'.m4a':'.mp3');
/* nguồn phát của một từ: 'word' ghi âm cả từ · 'syl' ghi âm âm tiết · 'tts' giọng máy */
function kind(h){if(WORDS.has(h))return 'word';const p=WP.get(h);return p&&!p.includes(' ')&&A.toneOf(p)>0&&has(p)?'syl':'tts'}
function playWord(h,btn,{slow}={}){
  const rate=typeof slow==='number'?Math.max(.55,Math.min(1.15,slow/.85)):slow?.75:1, fb=()=>A.tts(h,slow||false,btn), k=kind(h);
  if(k==='word')return clip('w:'+h,WDIR+wfile(h),btn,{rate,cache:WCACHE,fallback:fb});
  if(k==='syl'){const n=pyNum(WP.get(h));return clip(n,DIR+n+'.mp3',btn,{rate,fallback:fb})}
  return fb();
}
function prefetch(h){const k=kind(h);if(k==='word')source('w:'+h,WDIR+wfile(h),WCACHE).catch(()=>{});else if(k==='syl'){const n=pyNum(WP.get(h));source(n,DIR+n+'.mp3',CACHE).catch(()=>{})}}
A.wordAudio={has:h=>kind(h)!=='tts',kind,play:playWord,prefetch,file:wfile,count:()=>WORDS.size};

/* nút Nghe / Nghe chậm của bài luyện nghe phần Pinyin (giống A.bindListen nhưng phát ghi âm) */
function bindListenPy(h,p,auto=true){
  const pl=A.$('#play'),sl=A.$('#slow');
  pl.onclick=()=>playSyllable(p,pl,{h}); sl.onclick=()=>playSyllable(p,sl,{h,slow:true});
  if(auto)A.addTimer(setTimeout(()=>playSyllable(p,pl,{h}),250));
}
A.playSyllable=playSyllable; A.pyNum=pyNum; A.hasSyllable=has; A.bindListenPy=bindListenPy; A.stopSyllable=stop;
})();
