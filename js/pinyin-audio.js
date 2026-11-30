/* ================= Ghi âm người thật cho phần Pinyin =================
   File: audio/pinyin/<pinyin có số thanh>.mp3 (ü viết là v: nv3 = nǚ). Nguồn: audio-cmn (github.com/hugolpz/audio-cmn),
   giọng đọc Chen Wang, giấy phép CC-BY-SA. Có 408 âm tiết × 4 thanh (1.632 file); chỉ tải khi bấm nghe.
   playSyllable(pinyin, btn, {h, slow, noTTS}): (noTTS: không dùng giọng máy, dùng cho bảng ghép âm)
   - có file thì phát file; không có file (vd. thanh nhẹ ma5) hoặc phát lỗi thì quay về speak(h) như cũ;
   - file đã nghe được lưu vào Cache Storage của trình duyệt, nên khi mất mạng vẫn phát được;
   - một phần tử <audio> dùng chung, phát cái mới thì dừng cái cũ.
   Không thay speak(): các phần khác của web vẫn dùng giọng trình duyệt. */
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
async function source(name){
  if(blobs.has(name))return blobs.get(name);
  const url=DIR+name+'.mp3';
  let res=null;
  try{if('caches' in W){const c=await caches.open(CACHE);res=await c.match(url);if(!res){const r=await fetch(url);if(!r.ok)throw new Error(r.status);await c.put(url,r.clone());res=r}}}catch(e){res=null}
  if(!res){try{const r=await fetch(url);if(r.ok)res=r}catch(e){}}
  if(!res)return null;
  const u=URL.createObjectURL(await res.blob()); blobs.set(name,u); return u;
}
function stop(){if(el&&!el.paused)try{el.pause()}catch(e){}; if(cur){const c=cur;cur=null;c()}}

function playSyllable(p,btn,{h,slow,noTTS}={}){
  const name=pyNum(p), fallback=()=>noTTS?(A.toast('Chưa tải được ghi âm này, hãy kiểm tra mạng'),Promise.resolve()):A.speak(h||p,!!slow,btn);
  if(!HAVE.has(name))return fallback();
  if('speechSynthesis' in W)speechSynthesis.cancel();
  stop();
  return new Promise(resolve=>{
    let over=false; const tok={};
    const end=(useFallback)=>{if(over)return;over=true;if(btn)btn.classList.remove('playing');if(cur===tok.f)cur=null;
      if(useFallback)fallback().then(resolve);else resolve()};
    tok.f=()=>end(false); cur=tok.f;
    if(btn)btn.classList.add('playing');
    source(name).then(u=>{
      if(over)return; if(!u)return end(true);
      const a=audio(); a.onended=()=>end(false); a.onerror=()=>end(true);
      a.muted=false; a.src=u; a.playbackRate=slow?0.75:1; try{a.preservesPitch=true;a.webkitPreservesPitch=true}catch(e){}
      const pr=a.play(); if(pr&&pr.catch)pr.catch(err=>{if(err&&err.name==='AbortError')end(false);else end(true)});
      setTimeout(()=>end(false),8000);
    });
  });
}

/* nút Nghe / Nghe chậm của bài luyện nghe phần Pinyin (giống A.bindListen nhưng phát ghi âm) */
function bindListenPy(h,p,auto=true){
  const pl=A.$('#play'),sl=A.$('#slow');
  pl.onclick=()=>playSyllable(p,pl,{h}); sl.onclick=()=>playSyllable(p,sl,{h,slow:true});
  if(auto)A.addTimer(setTimeout(()=>playSyllable(p,pl,{h}),250));
}
A.playSyllable=playSyllable; A.pyNum=pyNum; A.hasSyllable=has; A.bindListenPy=bindListenPy; A.stopSyllable=stop;
})();
