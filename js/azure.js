/* ================= Chấm phát âm bằng Azure AI Speech (tùy chọn, dùng khóa của chính người học) =================
   - Khóa và vùng CHỈ nằm ở localStorage 'hanngu30-azure' của máy này: không vào S, không đồng bộ Firebase, không vào file sao lưu, không có trong kho.
   - Số giây đã gửi chấm trong tháng nằm ở localStorage 'hanngu30-azure-use' (cũng chỉ ở máy này).
   - Âm thanh: micro → PCM 16 kHz trong bộ nhớ → Azure. Không lưu lại.
   - S.pron chỉ giữ điểm: {câu:{t, n, s:[tổng, chính xác, trôi chảy, đầy đủ], c:[điểm từng chữ hoặc null]}}.
   - Speech SDK chỉ tải khi đã có khóa và bấm ghi âm lần đầu.
   - Không có khóa, lỗi khóa, hết lượt, mất mạng: A.azure.hear() tự quay về nhận dạng của trình duyệt. */
(function(){
const A=window.App, {S,save,$,$$,esc,ICON,speak,toneOf}=A;
const LS='hanngu30-azure', LU='hanngu30-azure-use', FREE=300, MAXSEC=25;
const SDK_URL='https://cdn.jsdelivr.net/npm/microsoft-cognitiveservices-speech-sdk@1.50.0/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js';
const SDK_SRI='sha384-LT1pMWCeMrmJ73cnvWWDRoJTl4VzDcxUH6CQnJpImMX0xXnSMM62vPF5UKmVqwHF';

/* ---------- khóa và bộ đếm (chỉ ở máy này) ---------- */
function cfg(){try{const c=JSON.parse(localStorage.getItem(LS)||'null');return c&&c.key&&c.region?c:null}catch(e){return null}}
const cleanRegion=r=>String(r||'').toLowerCase().replace(/[^a-z0-9]/g,'');
function setCfg(key,region){try{localStorage.setItem(LS,JSON.stringify({key,region}));return true}catch(e){return false}}
function clearCfg(){try{localStorage.removeItem(LS)}catch(e){} tok=null;blockUntil=0}
const month=()=>A.dayStr(new Date()).slice(0,7);
function used(){try{const u=JSON.parse(localStorage.getItem(LU)||'null');return u&&u.m===month()?+u.s||0:0}catch(e){return 0}}
function addUse(sec){try{localStorage.setItem(LU,JSON.stringify({m:month(),s:Math.round((used()+sec)*10)/10}))}catch(e){} const el=$('#azuse');if(el)el.innerHTML=useText()}
const fmt=s=>(Math.round(s/6)/10).toLocaleString('vi-VN');
const useText=()=>`Đã dùng <b>${fmt(used())}</b> phút / ${FREE} phút miễn phí tháng này <span class="meta">(đếm trên máy này, số chính thức xem ở cổng Azure)</span>`;

/* ---------- lỗi ---------- */
const MSG={
  key:'Azure báo sai khóa hoặc sai vùng (401). Kiểm tra lại Key và Region ở ô cài đặt; Region phải đúng vùng của tài nguyên Speech, ví dụ eastasia, southeastasia.',
  quota:'Đã hết lượt miễn phí hoặc gửi quá nhanh (429). Đợi một lúc, hoặc chờ sang tháng sau nếu đã dùng hết 5 giờ của gói F0.',
  forbidden:'Azure từ chối (403): có thể đã hết hạn mức tháng này hoặc tài nguyên đang bị khóa.',
  mic:'',
  net:'Không kết nối được tới Azure. Kiểm tra mạng.',
  region:'Không tìm thấy vùng này trên Azure. Kiểm tra lại Region (ví dụ eastasia, southeastasia) hoặc kết nối mạng.',
  nospeech:'Azure không nghe thấy tiếng nói. Hãy đọc to, rõ và gần micro hơn.',
  sdk:'Không tải được bộ chấm của Azure. Kiểm tra mạng.',
  unsupported:'Trình duyệt này không thu được âm thanh từ micro.',
  cancel:'Đã dừng.',
  other:'Azure chưa chấm được câu này. Hãy thử lại.'};
const err=(code,extra)=>Object.assign(new Error(MSG[code]||MSG.other),{az:code,extra});
const errText=e=>e.az==='mic'?A.speech.errorHelp(e.extra||'not-allowed'):(e.az?MSG[e.az]||MSG.other:MSG.other);

/* ---------- mã truy cập ngắn hạn (kiểm tra luôn khóa và vùng) ---------- */
let tok=null, blockUntil=0, blockNote='';
async function fetchToken(key,region){
  if(!navigator.onLine)throw err('net');
  let r; const ctl=new AbortController(), to=setTimeout(()=>ctl.abort(),10000);
  try{r=await fetch(`https://${region}.api.cognitive.microsoft.com/sts/v1.0/issueToken`,{method:'POST',headers:{'Ocp-Apim-Subscription-Key':key},signal:ctl.signal,referrerPolicy:'no-referrer'})}
  catch(e){throw err(navigator.onLine&&e.name!=='AbortError'?'region':'net')}
  finally{clearTimeout(to)}
  if(r.status===401)throw err('key'); if(r.status===429)throw err('quota'); if(r.status===403)throw err('forbidden'); if(!r.ok)throw err('other');
  return r.text();
}
async function token(){
  const c=cfg(); if(!c)throw err('key');
  if(tok&&tok.k===c.key+c.region&&Date.now()<tok.until)return tok.v;
  const v=await fetchToken(c.key,c.region); tok={v,k:c.key+c.region,until:Date.now()+9*60000}; return v;
}

/* ---------- tải Speech SDK ---------- */
let sdkP=null;
function loadSDK(){
  if(window.SpeechSDK)return Promise.resolve(window.SpeechSDK);
  if(sdkP)return sdkP;
  sdkP=new Promise((res,rej)=>{const s=document.createElement('script');s.src=SDK_URL;s.integrity=SDK_SRI;s.crossOrigin='anonymous';s.async=true;
    const to=setTimeout(()=>{fail()},20000), fail=()=>{clearTimeout(to);sdkP=null;s.remove();rej(err('sdk'))};
    s.onload=()=>{clearTimeout(to);if(!window.SpeechSDK)return fail();try{SpeechSDK.Recognizer.enableTelemetry(false)}catch(e){} res(window.SpeechSDK)};
    s.onerror=fail; document.head.appendChild(s)});
  return sdkP;
}

/* ---------- thu micro thành PCM 16 kHz, tự dừng khi im lặng ---------- */
const AC=window.AudioContext||window.webkitAudioContext;
const CAN=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&AC);
let cur=null;                                            // lượt đang thu / chấm
function down16(buf,rate){
  if(rate===16000)return buf;
  const k=rate/16000,n=Math.floor(buf.length/k),o=new Float32Array(n);
  for(let i=0;i<n;i++){const a=Math.floor(i*k),b=Math.max(a+1,Math.min(buf.length,Math.floor((i+1)*k)));let s=0;for(let j=a;j<b;j++)s+=buf[j];o[i]=s/(b-a)}
  return o;
}
function capture(ctx,job){
  return new Promise(async(res,rej)=>{
    let stream; try{stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}})}catch(e){return rej(err('mic',e.name))}
    const stopTracks=()=>stream.getTracks().forEach(t=>t.stop());
    if(job.dead){stopTracks();return rej(err('cancel'))}
    try{await ctx.resume()}catch(e){}
    const src=ctx.createMediaStreamSource(stream), node=ctx.createScriptProcessor(4096,1,1), mute=ctx.createGain(); mute.gain.value=0;
    const parts=[]; let len=0,spoke=0,quiet=0,floor=0.01,done=false;
    const end=(cancel)=>{if(done)return;done=true;node.onaudioprocess=null;try{src.disconnect();node.disconnect();mute.disconnect()}catch(e){} stopTracks(); if(cancel)return rej(err('cancel'));
      const all=new Float32Array(len);let p=0;parts.forEach(x=>{all.set(x,p);p+=x.length});const d=down16(all,ctx.sampleRate),pcm=new Int16Array(d.length);
      for(let i=0;i<d.length;i++){const v=Math.max(-1,Math.min(1,d[i]));pcm[i]=v<0?v*32768:v*32767} res({pcm,sec:pcm.length/16000,spoke})};
    job.finish=()=>end(false); job.abort=()=>end(true);
    node.onaudioprocess=e=>{const b=new Float32Array(e.inputBuffer.getChannelData(0));parts.push(b);len+=b.length;
      let s=0;for(let i=0;i<b.length;i++)s+=b[i]*b[i];const rms=Math.sqrt(s/b.length),dt=b.length/ctx.sampleRate;
      if(rms<floor*1.5)floor=floor*.95+rms*.05;
      if(rms>Math.max(.015,floor*3)){spoke+=dt;quiet=0}else quiet+=dt;
      const t=len/ctx.sampleRate; if(t>MAXSEC||(spoke>.25&&quiet>1.6)||(spoke<=.25&&t>8))end(false)};
    src.connect(node);node.connect(mute);mute.connect(ctx.destination);
    if(job.onState)job.onState('rec');
  });
}

/* ---------- gửi chấm ---------- */
function assessPCM(sdk,tk,region,ref,pcm,job){
  return new Promise((res,rej)=>{
    const sc=sdk.SpeechConfig.fromAuthorizationToken(tk,region); sc.speechRecognitionLanguage='zh-CN';
    try{sc.setProperty(sdk.PropertyId.Speech_SegmentationSilenceTimeoutMs,'3000')}catch(e){}
    const push=sdk.AudioInputStream.createPushStream(sdk.AudioStreamFormat.getWaveFormatPCM(16000,16,1));
    const rec=new sdk.SpeechRecognizer(sc,sdk.AudioConfig.fromStreamInput(push));
    const pa=new sdk.PronunciationAssessmentConfig(ref,sdk.PronunciationAssessmentGradingSystem.HundredMark,sdk.PronunciationAssessmentGranularity.Phoneme,true);
    pa.applyTo(rec);
    let done=false; const fin=f=>{if(done)return;done=true;clearTimeout(to);try{rec.close()}catch(e){} f()};
    const to=setTimeout(()=>fin(()=>rej(err('net'))),30000);
    job.abort=()=>fin(()=>rej(err('cancel')));
    rec.recognizeOnceAsync(r=>fin(()=>{
      if(r.reason===sdk.ResultReason.Canceled){const c=sdk.CancellationDetails.fromResult(r),d=String(c.errorDetails||''),C=sdk.CancellationErrorCode||{};
        if(/401|authenticat/i.test(d)||c.ErrorCode===C.AuthenticationFailure)return rej(err('key'));
        if(/429|quota|too many/i.test(d)||c.ErrorCode===C.TooManyRequests)return rej(err('quota'));
        if(/403|forbidden/i.test(d))return rej(err('forbidden'));
        return rej(err('net'))}
      if(r.reason===sdk.ResultReason.NoMatch)return rej(err('nospeech'));
      try{const j=JSON.parse(r.properties.getProperty(sdk.PropertyId.SpeechServiceResponse_JsonResult)),n=j.NBest&&j.NBest[0];if(!n||!(n.PronunciationAssessment||n.PronScore!=null))throw 0;res(n)}catch(e){rej(err('other'))}
    }),e=>fin(()=>rej(err(/401/.test(e)?'key':/429/.test(e)?'quota':'net'))));
    push.write(pcm.buffer); push.close();
  });
}
const PUNCT=/[\s，。？！、：；,.?!:;“”"'…·（）()]/g;
/* chấm một câu: it={h,p,tokens}. Trả về kết quả đã ghép theo từng chữ của câu mẫu */
async function assess(it,onState){
  if(!CAN)throw err('unsupported');
  cancel(); const job=cur={onState,dead:false};
  const ctx=new AC(); const rs=ctx.resume&&ctx.resume(); if(rs&&rs.catch)rs.catch(()=>{});   // trong cử chỉ bấm, cần cho Safari
  A.onCleanup(()=>{if(cur===job)cancel()});
  if('speechSynthesis' in window)speechSynthesis.cancel();
  try{
    const c=cfg(); if(!c)throw err('key');
    if(onState)onState('prep');
    const [sdk,tk]=await Promise.all([loadSDK(),token()]);
    if(job.dead)throw err('cancel');
    const a=await capture(ctx,job);
    if(job.dead)throw err('cancel');
    if(a.spoke<.1)throw err('nospeech');
    if(onState)onState('send'); addUse(a.sec);
    const n=await assessPCM(sdk,tk,c.region,it.h.replace(/\s+/g,''),a.pcm,job);
    if(job.dead)throw err('cancel');
    return build(it,n);
  }finally{try{ctx.close()}catch(e){} if(cur===job)cur=null}
}
function finish(){if(cur&&cur.finish){cur.finish();return true}return false}
function cancel(){const j=cur;if(!j)return;j.dead=true;cur=null;if(j.abort)j.abort()}
const oldStop=A.stopListen; A.stopListen=()=>{cancel();oldStop()};

/* ---------- pinyin theo từng chữ, lấy từ pinyin của câu ---------- */
const SYL=/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ui|ao|ou|iu|ie|ve|ue|er|an|en|in|un|vn|ia|ua|uo|a|o|e|i|u|v)r?$/;
const plainV=s=>[...s].map(c=>{const b=A.baseSyl(c);return b||''}).join('');
function sylsOf(word){
  const out=[]; for(const chunk of word.split("'")){const c=[...chunk].filter(x=>/[a-züÀ-ɏ]/i.test(x)),n=c.length,best=new Array(n+1).fill(null);best[0]=[];
    for(let i=0;i<n;i++){if(!best[i])continue;for(let L=1;L<=Math.min(7,n-i);L++){const s=c.slice(i,i+L).join(''),b=plainV(s);if(!SYL.test(b)||(i>0&&/^[aoeiuv]/.test(b)))continue;const z=[...best[i],s];if(!best[i+L]||z.length<best[i+L].length)best[i+L]=z}}
    if(!best[n])return null; out.push(...best[n])}
  return out;
}
function pyChars(it){
  const ch=[...it.h.replace(PUNCT,'')]; let sy=[];
  for(const w of String(it.p||'').split(/\s+/)){const x=sylsOf(w.replace(/[.,?!:;]/g,''));if(!x){sy=null;break}sy.push(...x)}
  if(sy){const out=[];let k=0;for(const c of ch){const pv=k?sy[k-1]:'';if(c==='儿'&&/r$/.test(plainV(pv))&&plainV(pv)!=='er')out.push('');else out.push(sy[k++])}
    if(k===sy.length&&out.every(x=>x!=null))return out}
  return ch.map(c=>A.charPinyin?A.charPinyin(c)||'':'');
}
A.pyChars=pyChars;

/* ---------- ghép kết quả Azure vào từng chữ ---------- */
const PA=x=>x.PronunciationAssessment||x;
function build(it,n){
  const ref=[...it.h.replace(PUNCT,'')], py=pyChars(it), chars=ref.map((c,i)=>({c,p:py[i]||'',s:null,e:'None',ph:[]})), extra=[]; let pos=0;
  (n.Words||[]).forEach(w=>{const et=PA(w).ErrorType||'None', cs=[...String(w.Word||'').replace(PUNCT,'')], acc=PA(w).AccuracyScore;
    if(et==='Insertion'){extra.push(cs.join(''));return}
    let at=-1; for(let i=pos;i+cs.length<=ref.length;i++){if(cs.every((c,k)=>ref[i+k]===c)){at=i;break}}
    if(at<0||!cs.length)return;
    const sy=w.Syllables||[], solid=cs.filter((c,k)=>!(c==='儿'&&k>0));
    let k=0; cs.forEach((c,j)=>{const t=chars[at+j], er=c==='儿'&&j>0&&sy.length===solid.length;if(!er||j===0)k++;
      const s=sy.length===cs.length?sy[j]:sy.length===solid.length?sy[Math.max(0,k-1)]:null;
      t.e=et; if(et==='Omission'){t.s=0;return}
      t.s=Math.round(s?PA(s).AccuracyScore:acc); t.syl=s?s.Syllable||'':'';
      const ps=w.Phonemes||[]; if(s&&ps.length&&s.Duration!=null)t.ph=ps.filter(q=>q.Offset>=s.Offset&&q.Offset<s.Offset+s.Duration).map(q=>[q.Phoneme,Math.round(PA(q).AccuracyScore)]); else if(cs.length===1)t.ph=ps.map(q=>[q.Phoneme,Math.round(PA(q).AccuracyScore)])});
    pos=at+cs.length});
  chars.forEach(t=>{if(t.s==null){t.e='Omission';t.s=0}});              // chữ của câu mẫu không có trong kết quả: bỏ sót
  const a=PA(n), r=x=>Math.round(+x||0);
  return {pron:r(a.PronScore),acc:r(a.AccuracyScore),flu:r(a.FluencyScore),comp:r(a.CompletenessScore),chars,extra,heard:n.Display||n.Lexical||''};
}

/* ---------- lưu điểm vào S (chỉ điểm) ---------- */
function record(it,r){
  if(!S.pron||typeof S.pron!=='object')S.pron={};
  const o=S.pron[it.h]||{n:0};
  S.pron[it.h]={t:Date.now(),n:(o.n||0)+1,s:[r.pron,r.acc,r.flu,r.comp],c:r.chars.map(x=>x.e==='Omission'?null:x.s)};
  const ks=Object.keys(S.pron); if(ks.length>400)ks.sort((a,b)=>S.pron[a].t-S.pron[b].t).slice(0,ks.length-400).forEach(k=>delete S.pron[k]);
  /* phần trăm chữ đọc đạt (≥ 60): cùng ý nghĩa với "độ khớp" cũ, để bước Đọc to câu mẫu vẫn tính là đã luyện */
  const ok=Math.round(r.chars.filter(x=>x.s>=60).length/Math.max(1,r.chars.length)*100);
  if(S.speak&&(S.speak[it.h]==null||ok>S.speak[it.h]))S.speak[it.h]=ok;
  save(); return ok;
}
/* chữ hay bị điểm thấp: trung bình điểm ở lần chấm gần nhất của từng câu; bỏ chữ bị bỏ sót */
function weakChars(n=5){
  const m=new Map();
  for(const [h,x] of Object.entries(S.pron||{})){const cs=[...h.replace(PUNCT,'')];(x.c||[]).forEach((v,i)=>{if(v==null||!cs[i])return;const o=m.get(cs[i])||{c:cs[i],sum:0,n:0,low:0,ex:''};o.sum+=v;o.n++;if(v<60){o.low++;o.ex=o.ex||h}m.set(cs[i],o)})}
  return [...m.values()].map(o=>({...o,avg:Math.round(o.sum/o.n)})).filter(o=>o.avg<75&&o.low>0).sort((a,b)=>a.avg-b.avg||b.n-a.n).slice(0,n);
}

/* ---------- hiển thị ---------- */
const EN={Mispronunciation:'đọc sai',Omission:'bỏ sót',Insertion:'thừa'};
const col=s=>s>=80?'g':s>=60?'y':'r';
const NOTE='Điểm do Azure chấm, chỉ để tham khảo; điểm âm tiết là tổng hợp, không phải điểm thanh điệu riêng.';
function resultHTML(it,r){
  const bad=r.chars.map((x,i)=>({...x,i})).filter(x=>x.e==='Omission'||x.e==='Mispronunciation');
  const ball=(l,v)=>`<div class="azs az-${col(v)}"><b>${v}</b><small>${l}</small></div>`;
  return `<div class="sfb azres"><div class="azscores">${ball('Điểm tổng',r.pron)}${ball('Chính xác (Accuracy)',r.acc)}${ball('Trôi chảy (Fluency)',r.flu)}${ball('Đầy đủ (Completeness)',r.comp)}</div>
    <div class="azchars" role="list">${r.chars.map((x,i)=>`<button type="button" class="azc az-${x.e==='Omission'?'o':col(x.s)}" data-az="${i}" aria-label="${esc(x.c)} ${esc(x.p)}, ${x.e==='Omission'?'bỏ sót':x.s+' điểm'}"><span class="hz">${esc(x.c)}</span><span class="azp">${esc(x.p)||'&nbsp;'}</span><small>${x.e==='Omission'?'bỏ sót':x.e==='Mispronunciation'?x.s+' đọc sai':x.s}</small></button>`).join('')}</div>
    <p class="azinfo" aria-live="polite">Chạm vào một chữ để nghe mẫu và xem điểm âm tiết.</p>
    ${bad.length||r.extra.length?`<p class="sfmiss">${bad.some(x=>x.e==='Mispronunciation')?`<b>Đọc sai:</b> <span class="hz">${bad.filter(x=>x.e==='Mispronunciation').map(x=>esc(x.c)).join(' ')}</span>. `:''}${bad.some(x=>x.e==='Omission')?`<b>Bỏ sót:</b> <span class="hz">${bad.filter(x=>x.e==='Omission').map(x=>esc(x.c)).join(' ')}</span>. `:''}${r.extra.length?`<b>Thừa:</b> <span class="hz">${r.extra.map(esc).join(' ')}</span>. `:''}</p>`:''}
    <p class="azleg"><i class="az-g"></i>từ 80 <i class="az-y"></i>60–79 <i class="az-r"></i>dưới 60</p>
    <p class="meta">${NOTE}</p></div>`;
}
function bindResult(el,it,r){
  $$('[data-az]',el).forEach(b=>b.onclick=e=>{e.stopPropagation();const x=r.chars[+b.dataset.az];speak(x.c,true);
    const inf=$('.azinfo',el);inf.innerHTML=x.e==='Omission'?`<span class="hz">${esc(x.c)}</span> ${esc(x.p)}: bỏ sót, chưa có điểm.`
      :`<span class="hz">${esc(x.c)}</span> ${esc(x.p)}: <b>${x.s}</b> điểm âm tiết${x.e==='Mispronunciation'?' (đọc sai)':''}${x.ph.length?` · âm: ${x.ph.map(([p,s])=>`${esc(p)} ${s}`).join(', ')}`:''}`});
}

/* ---------- nghe một lượt đọc: Azure nếu được, không thì trình duyệt ----------
   Trả về {az:kết quả} hoặc {alts:[…], note:'lý do quay về'}. Lỗi micro, hủy, không có tiếng nói thì ném lỗi. */
const ready=()=>CAN&&!!cfg()&&Date.now()>blockUntil;
async function hear(it,onState){
  if(ready()){
    try{const r=await assess(it,onState);r.ok=record(it,r);return {az:r}}
    catch(e){
      if(e.az==='cancel'||e.az==='mic'||e.az==='nospeech')throw e;
      blockUntil=Date.now()+(e.az==='key'||e.az==='quota'||e.az==='forbidden'?10*60000:60000); if(e.az==='key')tok=null;
      const note=blockNote=errText(e); if(!A.SR)throw e;
      if(onState)onState('fallback',note);
      const alts=await A.listen(); return {alts,note};
    }
  }
  if(!A.SR)throw Object.assign(new Error('unsupported'),{});
  if(onState)onState('sr');
  const paused=cfg()&&Date.now()<=blockUntil?blockNote+' Web sẽ thử lại Azure sau ít phút; bấm “Kiểm tra kết nối” ở trang Luyện nói để thử ngay.':'';
  return {alts:await A.listen(),note:paused};
}
const stateText=(st,note)=>st==='prep'?'<span class="listening">Đang chuẩn bị bộ chấm Azure…</span>':st==='rec'?'<span class="listening">● Đang ghi… đọc to. Tự dừng khi bạn ngừng nói, hoặc bấm <b>Dừng</b>.</span>'
  :st==='send'?'<span class="listening">Azure đang chấm…</span>':st==='fallback'?`<div class="note warn">${esc(note)} Tạm dùng nhận dạng của trình duyệt: hãy <b>đọc lại</b> câu này.</div>`:'<span class="listening">● Đang nghe… hãy đọc to. Bấm <b>Dừng</b> khi đọc xong.</span>';
const helpFor=e=>e.az?(e.az==='cancel'?'Đã dừng.':errText(e)):A.speech.errorHelp(e.message);

/* ---------- ô cài đặt (trang Luyện nói) ---------- */
function settingsHTML(){
  const c=cfg();
  return `<details class="azset" ${c?'':''}><summary>Chấm phát âm bằng AI (Azure) <span class="xtag ${c?'k-core':''}">${c?'đã có khóa':'chưa bật'}</span></summary>
    <p class="meta">Tùy chọn. Cần tài nguyên Azure Speech của riêng bạn; chọn bậc giá <b>F0 (miễn phí)</b> để không phát sinh tiền. Khi bật, âm thanh bạn đọc được gửi tới Microsoft Azure để chấm; web không lưu âm thanh.
      Khóa chỉ lưu trên máy này, không đồng bộ và không nằm trong file sao lưu. Ai dùng chung trình duyệt này có thể dùng khóa, nên đừng nhập trên máy lạ.</p>
    <form id="azform" class="azform" autocomplete="off">
      <label>Key <input id="azkey" type="password" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="${c?'Đã lưu khóa. Nhập để thay khóa khác':'Dán khóa Azure Speech'}"></label>
      <label>Region <input id="azreg" type="text" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="eastasia" value="${c?esc(c.region):''}"></label>
      <div class="row l"><button class="btn primary sm" type="submit" id="aztest">Kiểm tra kết nối</button><button class="btn sm" type="button" id="azdel" ${c?'':'disabled'}>Xóa khóa</button></div></form>
    <p id="azmsg" class="meta" aria-live="polite"></p><p id="azuse">${useText()}</p><p class="meta">${NOTE}</p></details>`;
}
function bindSettings(refresh){
  const f=$('#azform'); if(!f)return; const msg=(t,ok)=>{const m=$('#azmsg');if(m){m.textContent=t;m.style.color=ok===true?'var(--ok)':ok===false?'var(--cinnabar)':''}};
  f.onsubmit=async e=>{e.preventDefault();const c=cfg(),key=$('#azkey').value.trim()||(c&&c.key)||'',region=cleanRegion($('#azreg').value);
    if(!key||!region)return msg('Hãy nhập đủ Key và Region.',false);
    const b=$('#aztest');b.disabled=true;msg('Đang kiểm tra…');
    try{const v=await fetchToken(key,region);
      if(!setCfg(key,region))throw err('other'); blockUntil=0; tok={v,k:key+region,until:Date.now()+9*60000}; $('#azkey').value=''; refresh(true); msg('Kết nối được. Đã lưu khóa trên máy này.',true)}
    catch(x){msg(errText(x)+(c?' Khóa đã lưu trước đó không đổi.':' Khóa chưa được lưu.'),false)}
    finally{const b2=$('#aztest');if(b2)b2.disabled=false}};
  $('#azdel').onclick=()=>{clearCfg();refresh(true);msg('Đã xóa khóa khỏi máy này.',true)};
}
A.azure={ready,has:()=>!!cfg(),CAN,hear,finish,cancel,resultHTML,bindResult,stateText,helpFor,settingsHTML,bindSettings,weakChars,build,NOTE};
})();
