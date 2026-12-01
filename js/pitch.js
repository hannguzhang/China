/* ================= So cao độ giọng đọc với thanh điệu chuẩn =================
   Chạy hoàn toàn trên máy người dùng: micro → cao độ (F0) → so dáng thanh. Âm thanh chỉ nằm trong trang, không lưu, không gửi đi đâu.
   Mô hình thanh điệu (MODEL) là trung bình và độ lệch của 7 điểm đặc trưng cho mỗi thanh, tính từ 7 giọng máy tiếng Trung (chuẩn đại lục) và 48 ghi âm người thật
   của phần Pinyin: mono = âm đơn, p1 / p2 = âm thứ nhất / thứ hai của từ hai chữ. Số liệu kiểm chứng ở README.
   Cần hiệu chỉnh theo giọng người học một lần (đọc mā má mǎ mà): localStorage 'hanngu30-giong' {c: giữa giọng, r: độ rộng} tính bằng nửa cung, chỉ ở máy này.
   Giới hạn: chỉ chấm thanh điệu của từ 1–2 âm tiết; không chấm phụ âm, nguyên âm; thanh nhẹ không chấm. */
(function(){
const A=window.App, {S,save,$,$$,esc,ICON,speak,toneOf}=A;
const SR=16000, HOP=160, LAGMAX=230, LAGMIN=32, WIN=480, NPT=24;        // 70–500 Hz, mỗi khung 10 ms
/* YIN nhiều ứng viên + Viterbi để tránh nhảy quãng tám: trả về [{f:Hz hoặc 0, e:năng lượng}] mỗi 10 ms */
function track(x){
  const n=Math.max(0,Math.floor((x.length-WIN-LAGMAX)/HOP)+1), F=[], d=new Float32Array(LAGMAX+2);
  for(let k=0;k<n;k++){const o=k*HOP; let e=0; for(let i=0;i<WIN;i++)e+=x[o+i]*x[o+i]; e=Math.sqrt(e/WIN);
    const cand=[];
    if(e>=.0012){let run=0; d[0]=1;
      for(let L=1;L<=LAGMAX;L++){let s=0; for(let i=0;i<WIN;i++){const v=x[o+i]-x[o+i+L]; s+=v*v} run+=s; d[L]=run>0?s*L/run:1}
      for(let L=LAGMIN;L<LAGMAX;L++)if(d[L]<d[L-1]&&d[L]<=d[L+1]&&d[L]<.7){const a=d[L-1],b=d[L],c=d[L+1],q=a+c-2*b;cand.push({f:SR/(L+(q>0?(a-c)/(2*q):0)),v:b})}
      cand.sort((a,b)=>a.v-b.v); cand.length=Math.min(cand.length,5)}
    F.push({e,cand})}
  const pk=Math.max(...F.map(v=>v.e),1e-6);
  /* trạng thái: ứng viên hoặc vô thanh (f=0) */
  let prev=[{c:0,f:0,p:null}]; const all=[];
  for(const fr of F){const loud=fr.e>pk*.05, S=[{f:0,cost:loud?.6:.02}];
    if(loud)fr.cand.forEach(c=>S.push({f:c.f,cost:c.v+.012*Math.log2(500/c.f)}));
    const cur=S.map(s=>{let b=null;prev.forEach(p=>{let t=0;if(p.f&&s.f)t=Math.min(1.2,Math.abs(Math.log2(s.f/p.f))*1.6);else if(!!p.f!==!!s.f)t=.12;const c=p.c+t+s.cost;if(!b||c<b.c)b={c,f:s.f,p,e:fr.e}});return b});
    prev=cur; all.push(cur)}
  let s=prev.reduce((a,b)=>b.c<a.c?b:a,prev[0]); const out=[]; while(s&&s.p){out.push({f:s.f,e:s.e});s=s.p} return out.reverse();
}
const st=f=>12*Math.log2(f/100);
function runs(tr){
  let v=tr.map(x=>x.f?st(x.f):NaN);
  v=v.map((x,i)=>{if(isNaN(x))return x;const w=v.slice(Math.max(0,i-2),i+3).filter(y=>!isNaN(y)).sort((a,b)=>a-b);return w[w.length>>1]});
  const R=[]; let a=-1;
  for(let i=0;i<=v.length;i++){const on=i<v.length&&!isNaN(v[i]);if(on&&a<0)a=i;if(!on&&a>=0){R.push({a,b:i});a=-1}}
  return R.filter(r=>r.b-r.a>=4).map(r=>({...r,s:v.slice(r.a,r.b),e:tr.slice(r.a,r.b).reduce((m,x)=>Math.max(m,x.e),0)}));
}
/* một âm tiết: gộp các đoạn hữu thanh cách nhau ≤ 250 ms (thanh 3 hay bị khàn giữa chừng), nội suy chỗ trống */
function syllable(tr){
  const R=runs(tr); if(!R.length)return null; const pk=Math.max(...R.map(r=>r.e)); const K=R.filter(r=>r.e>pk*.12);
  const main=K.reduce((a,b)=>b.s.length*b.e>a.s.length*a.e?b:a), i=K.indexOf(main); let lo=i,hi=i;
  while(lo>0&&K[lo].a-K[lo-1].b<=25)lo--; while(hi<K.length-1&&K[hi+1].a-K[hi].b<=25)hi++;
  const s=[]; let gap=0; for(let k=lo;k<=hi;k++){if(k>lo){const g=K[k].a-K[k-1].b,p=s[s.length-1],q=K[k].s[0];gap+=g;for(let j=1;j<=g;j++)s.push(p+(q-p)*j/(g+1))}s.push(...K[k].s)}
  return s.length>=7?{a:K[lo].a,b:K[hi].b,s,gap}:null;
}
function resample(s,n=NPT){const o=[];for(let i=0;i<n;i++){const t=i*(s.length-1)/(n-1),k=Math.floor(t),r=t-k;o.push(s[k]*(1-r)+(s[Math.min(k+1,s.length-1)])*r)}return o}

const MODEL=JSON.parse(`{"mono":{"mu":[[0.478,0.493,0.503,0.519,0.551,0.059,0.442],[-0.302,-0.333,-0.199,0.067,0.271,0.089,0.494],[-0.287,-0.44,-0.534,-0.348,-0.17,0.215,0.408],[0.424,0.256,-0.036,-0.351,-0.451,0.475,0.034]],"S":[[32.54,-7.08,-1.56,-0.77,-4.28,-4.29,4.86,36.49,-7.91,-3.35,-4.63,-0.95,1.34,34.73,-8.54,-5.01,1.42,-0.49,31.34,-11.33,1.65,-1.56,26.85,0.24,-3.15,37.04,4.42,27.27],[26.42,-11.06,-1.12,0.18,-5.58,-5.53,4.04,33.35,-8.66,-2.53,-4.69,-1.09,0.71,32.17,-9.09,-4.09,2.44,-1.17,29.71,-11.42,1.04,-1.97,23.51,-0.44,-3.49,39.46,2.14,35.21],[27.83,-6.83,-0.03,0.04,-5.35,-4.34,6.79,28.37,-8.47,-1.71,-2.99,-0.34,1.89,26.3,-5.51,-2.91,2.61,-1.81,22.89,-10.01,2.34,-2.58,22.9,-0.12,-5.12,37.99,0.93,26.01],[29.82,-9.08,-0.93,0.88,-2.88,-2.86,2.88,32.63,-10.42,-2.21,-2.87,-0.57,0.04,28.42,-10.61,-2.12,-0.17,-0.21,24.42,-10.7,0.26,-0.69,16.59,2.49,-4.77,40.89,2.7,33.8]],"det":[-23.532,-22.837,-22.17,-21.996]},
"p1":{"mu":[[0.519,0.522,0.53,0.52,0.449,0.232,0.323],[-0.006,-0.038,0.022,0.212,0.279,0.128,0.431],[-0.169,-0.256,-0.349,-0.416,-0.438,0.42,0.038],[0.468,0.355,0.109,-0.149,-0.297,0.478,0.013]],"S":[[32.85,-12.12,-6.18,-2.36,-0.94,-2.25,3.32,37.09,-9.73,-4.8,-1.03,-1.76,2.04,36.16,-9.65,-3.12,-1.74,0.65,33.05,-11.61,-1.34,-1.41,20.3,5.68,-2.32,22.48,8.42,27.75],[31.09,-12.17,-5.61,-2.08,-1.21,-3.28,1.99,36.67,-9.62,-4.74,-2.05,-1.75,1.57,35.12,-10.77,-4.36,0.47,0.79,30.89,-12.61,1.71,-1.02,23.93,3.79,-5.21,30.03,5.8,30.98],[25.33,-14.25,-4.43,-1.15,-0.82,-1.46,2.51,34.78,-9.74,-3.95,-1.51,-1.24,1.41,35.02,-10.44,-4.81,-0.64,-1.39,32.05,-13.68,1.31,-3.59,24.92,5.98,-3.99,31.8,8.17,34.85],[27.58,-14.04,-4.03,-0.3,0.04,-1.3,2.3,33.49,-9.78,-3.71,-0.88,-1.94,1.34,32.76,-10.18,-4.79,-1.38,-0.97,30.29,-14.9,-0.22,-1.15,21.97,4.32,-2.23,33.53,7.2,36.06]],"det":[-22.383,-22.638,-22.34,-22.19]},
"p2":{"mu":[[0.411,0.412,0.431,0.457,0.484,0.06,0.446],[-0.426,-0.536,-0.464,-0.245,-0.117,0.138,0.384],[-0.391,-0.511,-0.656,-0.702,-0.607,0.305,0.126],[0.237,0.121,-0.145,-0.482,-0.588,0.477,0.022]],"S":[[25.59,-12.45,-5.36,0.64,-0.77,-2.23,4.15,33.42,-11.73,-3.34,-0.81,-1.42,0.84,34.48,-8.86,-4.74,0.47,-0.81,31.39,-15.65,1.49,-1.61,29.19,1.95,-2.33,34.73,5.76,26.94],[18.53,-11.53,-2.41,2.07,-3.23,-3.42,6.89,29.17,-13.15,-2.55,1.75,-2.43,1.96,30.73,-9.37,-2.18,1.25,-1.59,29.92,-15.37,1.71,-2.5,24.61,3.52,-2.95,34.89,5.93,27.26],[19.42,-10.58,-4.31,1.14,-1.77,-1.19,4.19,30.31,-13.5,-3.43,0.14,-2.88,1.41,29.53,-7.32,-2.01,0.21,-1.82,27.71,-16.4,2.43,-2.95,25.08,3.95,-2.27,34.6,4.12,23.29],[20.79,-12.81,-4.07,1.85,0.78,-0.76,3.8,30.41,-12.87,-2.07,0.42,-1.53,0.3,30.16,-8.95,-3.89,-0.69,-1.8,27.35,-17.54,0,-1.21,24.55,3.09,-1.43,37.34,6.54,32.46]],"det":[-22.578,-21.24,-21.011,-21.229]}}`);
/* ---------- tách hai âm tiết theo chỗ năng lượng trũng ---------- */
function two(tr){
  const R=runs(tr); if(!R.length)return null; const pk=Math.max(...R.map(r=>r.e)), K=R.filter(r=>r.e>pk*.1), a=K[0].a, b=K[K.length-1].b, n=b-a; if(n<16)return null;
  const e=tr.slice(a,b).map(v=>Math.log(v.e+1e-5)), es=e.map((_,i)=>{const w=e.slice(Math.max(0,i-2),i+3);return w.reduce((p,c)=>p+c,0)/w.length});
  let best=-1,bv=1e9; for(let k=Math.floor(n*.25);k<=Math.floor(n*.75);k++){const uv=tr[a+k].f?0:1,l=Math.max(...es.slice(0,k+1)),r=Math.max(...es.slice(k)),v=es[k]-Math.min(l,r)-uv*.8+Math.abs(k/n-.47)*2.2;if(v<bv){bv=v;best=k}}
  const seg=(p,w)=>{const s=[];let last=-99;for(const r of K)for(let i=Math.max(r.a,p);i<Math.min(r.b,w);i++){if(s.length&&i-last>1&&i-last<25){const pv=s[s.length-1],nv=r.s[i-r.a];for(let j=1;j<i-last;j++)s.push(pv+(nv-pv)*j/(i-last))}s.push(r.s[i-r.a]);last=i}return s.length>=5?s:null};
  return [seg(a,a+best),seg(a+best,b)];
}
const trim=s=>{const a=Math.floor(s.length*.06),b=Math.ceil(s.length*.96);return s.slice(a,Math.max(a+5,b))};
const norm=(s,cal)=>resample(trim(s),24).map(v=>(v-cal.c)/cal.r);
function feats(s,cal){const c=resample(trim(s),9).map(v=>(v-cal.c)/cal.r),im=c.indexOf(Math.min(...c))/8,ix=c.indexOf(Math.max(...c))/8;return [c[0],c[2],c[4],c[6],c[8],im*.5,ix*.5]}
/* khoảng cách tới từng thanh (càng nhỏ càng giống) */
function classify(kind,s,cal){const m=MODEL[kind],f=feats(s,cal),d={};
  for(let t=1;t<=4;t++){const v=f.map((x,i)=>x-m.mu[t-1][i]);let q=m.det[t-1],k=0;for(let i=0;i<7;i++)for(let j=i;j<7;j++)q+=v[i]*v[j]*m.S[t-1][k++]*(i===j?1:2);d[t]=q}
  return d}

/* ---------- giọng người học ---------- */
const LV='hanngu30-giong';
function voice(){try{const v=JSON.parse(localStorage.getItem(LV)||'null');return v&&isFinite(v.c)&&v.r>=3?v:null}catch(e){return null}}
function setVoice(v){try{localStorage.setItem(LV,JSON.stringify(v))}catch(e){}}
/* L: {1:[nửa cung],2:…} của bốn âm đã đọc */
function calibrate(L,force){
  const q=(a,p)=>{const b=[...a].sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.floor(b.length*p))]};
  const hi=q(trim(L[1]),.5), lo=q(trim(L[3]),.2); if(hi-lo>=3.5){const r=Math.max(4,hi-lo);return {c:hi-r/2,r}}
  if(!force)return null; const all=[1,2,3,4].flatMap(t=>trim(L[t])),h=q(all,.92),l=q(all,.08),r=Math.max(5,h-l);return {c:(h+l)/2,r};
}

/* ---------- thu micro ---------- */
const AC=window.AudioContext||window.webkitAudioContext, OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
const CAN=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&AC);
let cur=null;
function down16(buf,rate){if(rate===SR)return buf;const k=rate/SR,n=Math.floor(buf.length/k),o=new Float32Array(n);for(let i=0;i<n;i++){const a=Math.floor(i*k),b=Math.max(a+1,Math.min(buf.length,Math.floor((i+1)*k)));let s=0;for(let j=a;j<b;j++)s+=buf[j];o[i]=s/(b-a)}return o}
const fail=(code,extra)=>Object.assign(new Error(code),{pc:code,extra});
function stop(){if(cur&&cur.finish){cur.finish();return true}return false}
function cancel(){const j=cur;cur=null;if(j&&j.abort)j.abort()}
const oldStop=A.stopListen; A.stopListen=()=>{cancel();oldStop()};
/* thu một lượt đọc, tự dừng khi im lặng; trả về mẫu 16 kHz */
async function record(onRec){
  if(!CAN)throw fail('unsupported');
  cancel(); const job=cur={}; A.onCleanup(()=>{if(cur===job)cancel()});
  const ctx=new AC(); try{const p=ctx.resume&&ctx.resume();if(p&&p.catch)p.catch(()=>{})}catch(e){}      // trong cử chỉ bấm (Safari)
  if('speechSynthesis' in window)speechSynthesis.cancel(); if(A.stopSyllable)A.stopSyllable();
  try{
    A.audioSession('play-and-record'); let stream; try{stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:false}})}catch(e){throw fail('mic',e.name)}
    const tracks=()=>stream.getTracks().forEach(t=>t.stop()); if(cur!==job){tracks();throw fail('cancel')}
    try{await ctx.resume()}catch(e){}
    return await new Promise((res,rej)=>{
      const src=ctx.createMediaStreamSource(stream),node=ctx.createScriptProcessor(2048,1,1),mute=ctx.createGain(); mute.gain.value=0;
      const parts=[];let len=0,spoke=0,quiet=0,floor=.004,done=false;
      const end=c=>{if(done)return;done=true;node.onaudioprocess=null;try{src.disconnect();node.disconnect();mute.disconnect()}catch(e){}tracks();if(c)return rej(fail('cancel'));if(spoke<.06)return rej(fail('quiet'));
        const all=new Float32Array(len);let p=0;parts.forEach(x=>{all.set(x,p);p+=x.length});res(down16(all,ctx.sampleRate))};
      job.finish=()=>end(false);job.abort=()=>end(true);
      node.onaudioprocess=e=>{const b=new Float32Array(e.inputBuffer.getChannelData(0));parts.push(b);len+=b.length;let s=0;for(let i=0;i<b.length;i++)s+=b[i]*b[i];const rms=Math.sqrt(s/b.length),dt=b.length/ctx.sampleRate,t=len/ctx.sampleRate;
        if(t<.25||rms<floor*1.4)floor=Math.min(.02,Math.max(.002,floor*.9+rms*.1)); if(rms>Math.max(.007,floor*3)&&t>.12){spoke+=dt;quiet=0}else quiet+=dt;
        if(t>6||(spoke>.12&&quiet>.85)||(spoke<=.12&&t>5))end(false)};
      src.connect(node);node.connect(mute);mute.connect(ctx.destination); if(onRec)onRec();
    });
  }finally{try{ctx.close()}catch(e){} A.audioSession('auto'); if(cur===job)cur=null}
}
function loud(x){let m=0;for(let i=0;i<x.length;i++){const v=Math.abs(x[i]);if(v>m)m=v}if(m<.002)return x;const k=.8/m,o=new Float32Array(x.length);for(let i=0;i<x.length;i++)o[i]=x[i]*k;return o}
/* bản ghi để tự nghe lại: chỉ trong bộ nhớ trang */
let urls=[]; function wavUrl(x){const n=x.length,b=new DataView(new ArrayBuffer(44+n*2)),w=(o,s)=>[...s].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');b.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,SR,true);b.setUint32(28,SR*2,true);b.setUint16(32,2,true);b.setUint16(34,16,true);w(36,'data');b.setUint32(40,n*2,true);for(let i=0;i<n;i++)b.setInt16(44+i*2,Math.max(-1,Math.min(1,x[i]))*32767,true);const u=URL.createObjectURL(new Blob([b.buffer],{type:'audio/wav'}));urls.push(u);return u}
function freeUrls(){urls.forEach(u=>URL.revokeObjectURL(u));urls=[]}

/* ---------- đường mẫu từ ghi âm người thật ---------- */
const REFCAL={c:13.09,r:12.49}, REF=new Map();
async function decode(buf){
  try{const b=await new Promise((r,j)=>{const p=new OAC(1,SR,SR).decodeAudioData(buf.slice(0),r,j);if(p&&p.then)p.then(r,j)});return down16(b.getChannelData(0),b.sampleRate)}
  catch(e){const b=await new Promise((r,j)=>{const p=new OAC(1,44100,44100).decodeAudioData(buf,r,j);if(p&&p.then)p.then(r,j)});return down16(b.getChannelData(0),b.sampleRate)}
}
async function refContour(name){
  if(REF.has(name))return REF.get(name);
  try{const r=await fetch('audio/pinyin/'+name+'.mp3');if(!r.ok)throw 0;const y=syllable(track(loud(await decode(await r.arrayBuffer()))));const c=y?norm(y.s,REFCAL):null;REF.set(name,c);return c}catch(e){return null}
}

/* ---------- âm tiết cần đọc ---------- */
const bare=s=>A.baseSyl(s);
/* syl: pinyin có dấu từng âm tiết. Trả về [{p,t,name}] theo cách đọc thực tế (hai thanh 3 đi liền: âm trước đọc thanh 2) */
function target(syl){
  const L=syl.map(p=>({p,t:toneOf(p)})); if(L.length===2&&L[0].t===3&&L[1].t===3){L[0]={p:A.retone(L[0].p,2),t:2,sandhi:true}}
  return L.map(x=>{let b=bare(x.p);if(/r$/.test(b)&&b!=='er')b=b.slice(0,-1);return {...x,name:x.t?b+x.t:''}});
}
const okFor=syl=>syl.length>=1&&syl.length<=2&&syl.some(p=>toneOf(p)>0);

/* ---------- nhận xét ---------- */
const SHAPE={1:'cao và giữ ngang',2:'đi từ giữa lên cao',3:'thấp, chạm đáy giọng',4:'rơi nhanh từ cao xuống thấp'};
const TIP={'1>2':'Vào giọng ngay ở mức cao rồi giữ ngang, đừng bắt đầu thấp.','1>3':'Nâng cả âm lên mức cao và giữ ngang.','1>4':'Giữ ngang tới hết âm, đừng để giọng rơi ở cuối.',
 '2>1':'Bắt đầu thấp hơn, rồi kéo lên.','2>3':'Đừng trầm xuống lâu; đi lên sớm và lên cao ở cuối.','2>4':'Giọng bạn đang đi xuống; hãy đi lên như khi hỏi lại "hả?".',
 '3>1':'Hạ giọng xuống thấp hẳn.','3>2':'Giữ thấp lâu hơn, chạm đáy giọng rồi mới hơi lên (hoặc không lên).','3>4':'Bắt đầu đã thấp sẵn, đừng vào cao rồi rơi.',
 '4>1':'Vào cao rồi cho giọng rơi hẳn xuống, dứt khoát.','4>2':'Giọng bạn đang đi lên; hãy rơi từ cao xuống.','4>3':'Vào giọng cao hơn rồi mới rơi.'};
/* kind: mono | p1 | p2 */
function judge(kind,s,t,cal){
  const d=classify(kind,s,cal), best=+Object.keys(d).sort((a,b)=>d[a]-d[b])[0], gap=d[t]-d[best];
  /* quá xa cả bốn thanh (nhiễu, đo hỏng): không ép thành một thanh */
  if(d[best]-MODEL[kind].det[best-1]>60)return {t,best,gap,lv:'unk',c:norm(s,cal)};
  return {t,best,gap,lv:gap<=1?'ok':gap<=4?'mid':'off',c:norm(s,cal)};
}
function analyse(x,tg,cal){
  const tr=track(loud(x));
  if(tg.length===1){const y=syllable(tr);return y?[judge('mono',y.s,tg[0].t,cal)]:null}
  const y=two(tr); if(!y)return null; const out=tg.map((g,i)=>g.t&&y[i]?judge(i?'p2':'p1',y[i],g.t,cal):y[i]?{t:0,c:norm(y[i],cal),lv:'none'}:null);
  return out.some(o=>o&&o.t)&&out.every((o,i)=>o||!tg[i].t)?out:null;
}
const LVT={ok:'Đúng dáng',mid:'Gần đúng',off:'Lệch thanh',none:'Không chấm',unk:'Chưa đủ dữ liệu'};
function comment(o,g){
  if(!g.t)return 'Thanh nhẹ: đọc ngắn và nhẹ, web không chấm.';
  if(o.lv==='unk')return 'Chưa đủ dữ liệu, hãy thử lại: đọc rõ, kéo âm dài hơn một chút, ở chỗ yên tĩnh.';
  if(o.lv==='ok')return `Thanh ${g.t} (${SHAPE[g.t]}): dáng giọng khớp.`;
  const tip=TIP[g.t+'>'+(o.best===g.t?'':o.best)]||'';
  return o.lv==='mid'?`Thanh ${g.t}: gần đúng, hơi lẫn sang thanh ${o.best}. ${tip}`:`Thanh ${g.t} (${SHAPE[g.t]}): giọng bạn giống <b>thanh ${o.best}</b> hơn (${SHAPE[o.best]}). ${tip}`;
}
function chart(o,ref,g,i){
  const W=150,H=110,X=k=>8+k*(W-16)/23,Y=v=>H/2-Math.max(-1.05,Math.min(1.05,v))*(H/2-8), path=c=>c.map((v,k)=>(k?'L':'M')+X(k).toFixed(1)+' '+Y(v).toFixed(1)).join('');
  return `<figure class="tcf tc-${o?o.lv:'none'}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Đường cao độ của ${esc(g.p)}"><line x1="8" x2="${W-8}" y1="${Y(.5)}" y2="${Y(.5)}" class="tcg"/><line x1="8" x2="${W-8}" y1="${Y(0)}" y2="${Y(0)}" class="tcg"/><line x1="8" x2="${W-8}" y1="${Y(-.5)}" y2="${Y(-.5)}" class="tcg"/>
    ${ref?`<path d="${path(ref)}" class="tcr"/>`:''}${o?`<path d="${path(o.c)}" class="tcu"/>`:''}</svg><figcaption><b class="py t${g.t}">${esc(g.p)}</b> <span class="tcl">${o?LVT[o.lv]:''}</span></figcaption></figure>`;
}
/* ---------- khung luyện một từ ---------- */
const HELP={quiet:'Không nghe thấy tiếng nói. Hãy đọc to, rõ và gần micro hơn.',none:'Chưa đủ dữ liệu, hãy thử lại. Hãy đọc to, rõ, kéo âm dài hơn một chút, ở chỗ yên tĩnh.',cancel:'Đã dừng.',unsupported:'Trình duyệt này không thu được âm thanh từ micro.'};
const helpFor=e=>e.pc==='mic'?A.speech.errorHelp(e.extra||'not-allowed'):HELP[e.pc]||HELP.none;
const NOTE='So dáng cao độ trên máy bạn, chỉ để tham khảo. Không chấm phụ âm, nguyên âm. Âm thanh không được lưu hay gửi đi.';
function bump(k){if(!S.stats||typeof S.stats!=='object')S.stats={};S.stats[k]=(S.stats[k]||0)+1}
/* ghi số liệu thanh và chữ đọc lệch */
function note(it,tg,r){
  const cs=[...it.h].filter(c=>/[\u3400-\u9fff]/.test(c)&&c!=='儿');
  tg.forEach((g,i)=>{if(!g.t||!r[i]||r[i].lv==='unk')return;bump('va:'+g.t);if(cs.length===tg.length)bump('vd:'+cs[i]);if(r[i].lv==='off'){bump(`vw:${g.t}>${r[i].best}`);if(cs.length===tg.length)bump('vc:'+cs[i])}});
  save();
}
/* it={h,syl:[pinyin có dấu],key,label} */
function open(box,it){
  if(box.dataset.open===it.key){box.dataset.open='';box.innerHTML='';return}
  box.dataset.open=it.key; const tg=target(it.syl); let url='';
  /* từ nhiều âm tiết: giọng máy đọc cả từ, không ghép từng âm (sai biến điệu, ngắt nhịp) */
  const model=b=>tg.length===1&&A.hasSyllable(tg[0].p)?A.playSyllable(tg[0].p,b,{h:it.h}):speak(it.h,false,b);
  const draw=()=>{const cal=voice();
    box.innerHTML=`<div class="tone"><div class="tonehd"><span class="hz">${esc(it.h)}</span> <span class="py">${tg.map(g=>`<span class="t${g.t}">${esc(g.p)}</span>`).join(' ')}</span>${tg.some(g=>g.sandhi)?'<span class="meta">hai thanh 3 đi liền: âm trước đọc thanh 2</span>':''}</div>
      ${cal?`<div class="row l"><button class="btn sm" data-t="model" type="button">${ICON.spk} Nghe mẫu</button><button class="btn sm primary" data-t="rec" type="button">${ICON.mic} Ghi âm</button><button class="btn sm" data-t="mine" type="button" disabled>Giọng bạn</button></div>
      <div class="tonest meta" aria-live="polite">Nghe mẫu rồi ghi âm. Đường nét đứt là người bản xứ, đường liền là bạn.</div><div class="tonech"></div>
      <p class="meta">${NOTE} <button class="linkbtn" data-t="cal" type="button">Hiệu chỉnh lại giọng</button></p>`:'<div class="tonecal"></div>'}</div>`;
    if(!cal){calUI($('.tonecal',box),draw);return}
    const q=k=>$(`[data-t="${k}"]`,box), st=$('.tonest',box), ch=$('.tonech',box);
    Promise.all(tg.map((g,i)=>g.name?refContour(g.name).then(c=>c&&i===0&&tg.length===2&&g.t===3?resample(c.slice(0,13),24):c):null)).then(refs=>{if(!ch.isConnected||ch.dataset.done)return;box._refs=refs;ch.innerHTML=tg.map((g,i)=>chart(null,refs[i],g,i)).join('')});
    q('model').onclick=e=>model(e.currentTarget); q('cal').onclick=()=>{box.innerHTML='<div class="tone"><div class="tonecal"></div></div>';calUI($('.tonecal',box),draw)};
    q('mine').onclick=async e=>{e.currentTarget.disabled=true;await A.speech.playUrl(url);if(q('mine'))q('mine').disabled=false};
    const rb=q('rec'); rb.onclick=async()=>{
      if(rb.classList.contains('on')){stop();return}
      rb.classList.add('on');rb.innerHTML='■ Dừng';st.textContent='Đang mở micro…';
      try{const x=await record(()=>{st.innerHTML='<span class="listening">● Đang ghi… đọc theo mẫu, tự dừng khi bạn ngừng.</span>'});
        if(!box.isConnected)return; url=wavUrl(x); q('mine').disabled=false;
        const r=analyse(x,tg,cal); if(!r)throw fail('none');
        ch.dataset.done=1; const refs=box._refs||[]; ch.innerHTML=tg.map((g,i)=>chart(r[i],refs[i],g,i)).join('');
        st.innerHTML=tg.map((g,i)=>`<div class="tcm tc-${r[i]?r[i].lv:'none'}"><b>${esc(g.p)}</b> ${r[i]?comment(r[i],g):comment({},{...g,t:0})}</div>`).join('');
        note(it,tg,r); A.speech.credit('tone',it.key,'So cao độ',`${it.h} ${tg.map(g=>g.p).join(' ')}`)}
      catch(e){if(box.isConnected)st.textContent=helpFor(e)}
      finally{if(rb.isConnected){rb.classList.remove('on');rb.innerHTML=`${ICON.mic} Ghi lại`}}
    };
  };
  draw();
}
/* khung gọn nhúng trong thẻ từ: luôn ghi âm và nghe lại được; chấm thanh khi từ được hỗ trợ và đã hiệu chỉnh giọng.
   it={h,syl,key,model(btn)} */
function embed(box,it){
  const can=CAN&&okFor(it.syl), tg=can?target(it.syl):[]; let url='';
  const draw=()=>{const cal=voice(), q=k=>$(`[data-t="${k}"]`,box);
    box.innerHTML=`<div class="tonemb"><div class="row l"><button class="btn sm" data-t="model" type="button">${ICON.spk} Nghe mẫu</button><button class="btn sm tonrec" data-t="rec" type="button" ${CAN?'':'disabled'}>${ICON.mic} Ghi âm</button><button class="btn sm" data-t="mine" type="button" disabled>▶ Giọng bạn</button></div>
      <div class="tonest meta" aria-live="polite">${!CAN?HELP.unsupported+' Bạn vẫn nghe mẫu và đọc theo được.':!can&&it.unsup?it.unsup:!can?'<b>Ghi âm, nghe lại.</b> Từ này chưa kiểm tra được thanh điệu (chỉ hỗ trợ từ 1–2 âm tiết).':cal?'<b>Ghi âm, nghe lại và kiểm tra thanh điệu.</b> Không bắt buộc.':'<b>Ghi âm, nghe lại.</b> Muốn kiểm tra thanh điệu thì hiệu chỉnh giọng một lần.'}</div><div class="tonech"></div>
      ${can?`<p class="meta"><span class="tonnote" hidden>${NOTE}</span> <button class="linkbtn" data-t="cal" type="button">${cal?'Hiệu chỉnh lại giọng':'Hiệu chỉnh giọng (4 âm, một lần)'}</button></p>`:''}</div>`;
    const st=$('.tonest',box), ch=$('.tonech',box);
    q('model').onclick=e=>it.model(e.currentTarget);
    q('mine').onclick=async e=>{const b=e.currentTarget;b.disabled=true;await A.speech.playUrl(url);b.disabled=false};
    const cb=q('cal'); if(cb)cb.onclick=()=>ask(()=>{box.innerHTML='<div class="tone"><div class="tonecal"></div></div>';calUI($('.tonecal',box),draw)});
    /* xin phép dùng micro một lần, ngay tại thẻ */
    const ask=f=>{if(!A.speech.consentNeeded())return f();st.innerHTML=A.speech.consentHTML();A.speech.bindConsent(f)};
    const rb=q('rec'); rb.onclick=()=>ask(go);
    async function go(){
      if(rb.classList.contains('on')){stop();return}
      rb.classList.add('on');rb.innerHTML='■ Dừng';st.textContent='Đang mở micro…';
      try{const x=await record(()=>{st.innerHTML='<span class="listening">● Đang ghi… tự dừng khi bạn ngừng.</span>'});
        if(!box.isConnected||!rb.isConnected)return; url=wavUrl(x); q('mine').disabled=false; A.speech.credit('tone',it.key,'Đọc theo mẫu',it.h);
        if(!can||!cal){st.textContent='Đã ghi. Bấm “Giọng bạn” để nghe lại rồi so với mẫu.';return}
        const r=analyse(x,tg,cal); if(!r)throw fail('none');
        const refs=await Promise.all(tg.map((g,i)=>g.name?refContour(g.name).then(c=>c&&i===0&&tg.length===2&&g.t===3?resample(c.slice(0,13),24):c):null)); if(!rb.isConnected)return;
        const nt=$('.tonnote',box); if(nt)nt.hidden=false;
        ch.innerHTML=tg.map((g,i)=>chart(r[i],refs[i],g,i)).join(''); st.innerHTML='<b>Kiểm tra thanh điệu</b>'+tg.map((g,i)=>`<div class="tcm tc-${r[i]?r[i].lv:'none'}"><b>${esc(g.p)}</b> ${r[i]?comment(r[i],g):comment({},{...g,t:0})}</div>`).join('');
        note(it,tg,r)}
      catch(e){if(rb.isConnected){st.textContent=helpFor(e)}}
      finally{if(rb.isConnected){rb.classList.remove('on');rb.innerHTML=`${ICON.mic} Ghi lại`}}
    }
  };
  draw();
}
/* ---------- hiệu chỉnh giọng: đọc bốn thanh của "ma" ---------- */
function calUI(box,onDone){
  const P=['mā','má','mǎ','mà'], L={}; let k=0, tries=0;
  const draw=msg=>{box.innerHTML=`<b>Hiệu chỉnh theo giọng bạn (làm một lần)</b><p class="meta" style="margin:4px 0">Nghe mẫu rồi đọc lại bốn âm để web biết giọng cao, thấp của bạn. Chỉ lưu hai con số trên máy này.</p>
    <div class="tonech">${P.map((p,i)=>`<span class="calp ${i<k?'done':i===k?'on':''}"><b class="py t${i+1}">${p}</b></span>`).join('')}</div>
    <div class="row l"><button class="btn sm" data-c="m" type="button">${ICON.spk} Nghe ${P[k]}</button><button class="btn sm primary" data-c="r" type="button">${ICON.mic} Ghi ${P[k]}</button></div><p class="meta" data-c="s" aria-live="polite">${msg||`Âm ${k+1}/4: ${SHAPE[k+1]}.`}</p>`;
    const g=x=>$(`[data-c="${x}"]`,box); g('m').onclick=e=>A.playSyllable(P[k],e.currentTarget,{h:'妈'});
    const rb=g('r'); rb.onclick=async()=>{if(rb.classList.contains('on')){stop();return} rb.classList.add('on');rb.innerHTML='■ Dừng';g('s').textContent='Đang mở micro…';
      try{const x=await record(()=>{g('s').innerHTML='<span class="listening">● Đang ghi…</span>'});const y=syllable(track(loud(x)));if(!box.isConnected)return;if(!y)throw fail('none');L[k+1]=y.s;k++;
        if(k<4)return draw();
        const v=calibrate(L,tries>=1); if(v){setVoice(v);A.toast('Đã hiệu chỉnh theo giọng bạn');return onDone()}
        tries++;k=0;draw('Thanh 1 và thanh 3 chưa chênh nhau rõ. Đọc lại: mā thật cao và ngang, mǎ thật thấp.')}
      catch(e){if(box.isConnected)draw(helpFor(e))}};
  };
  draw();
}
/* ---------- thanh và chữ hay đọc lệch (trang chủ) ---------- */
function weak(){
  const s=S.stats||{}, tones=[],chars=[];
  for(const [k,n] of Object.entries(s)){if(k.startsWith('vw:')){const [a,b]=k.slice(3).split('>').map(Number);if(n>=2)tones.push({a,b,n,of:s['va:'+a]||n})}
    if(k.startsWith('vc:')&&n>=2){const c=k.slice(3);chars.push({c,n,of:s['vd:'+c]||n})}}
  return {tones:tones.sort((x,y)=>y.n-x.n).slice(0,3),chars:chars.sort((x,y)=>y.n/y.of-x.n/x.of||y.n-x.n).slice(0,5)};
}
/* pinyin của một từ trong danh sách → âm tiết; pinyin ghi cách bằng dấu cách */
A.tone={CAN,open,embed,okFor,weak,NOTE,track,syllable,two,classify,judge,analyse,calibrate,target,voice,setVoice,loud,freeUrls,cancel};
/* dọn dữ liệu của bản chấm Azure đã gỡ (khóa nếu từng nhập trên máy này) */
try{localStorage.removeItem('hanngu30-azure');localStorage.removeItem('hanngu30-azure-use')}catch(e){}
if(S.pron){delete S.pron}
})();
