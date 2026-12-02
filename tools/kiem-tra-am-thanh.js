/* Kiểm tra bộ phát âm thanh trên TRANG THẬT (Audio thật của trình duyệt, giọng máy giả lập). Chỉ chạy ở 127.0.0.1:8768 vì xóa dữ liệu học của địa chỉ đó.
     await fetch('tools/kiem-tra-am-thanh.js').then(r=>r.text()).then(eval); await kiemTraAm() */
(function(){
if(location.host!=='127.0.0.1:8768')throw new Error('Chỉ chạy ở 127.0.0.1:8768');
const A=App,S=A.S,out=[];let bad=0;const ok=(n,c,x)=>{out.push((c?'đạt  ':'LỖI  ')+n+(c||x===undefined?'':' → '+JSON.stringify(x)));if(!c)bad++},wait=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s);
window.kiemTraAm=async()=>{
  const said=[],plays=[]; let live=0,max=0;
  const oSpeak=speechSynthesis.speak.bind(speechSynthesis), oPlay=HTMLMediaElement.prototype.play, oFetch=window.fetch;
  speechSynthesis.speak=u=>{if(u.text)said.push(u.text);setTimeout(()=>u.onend&&u.onend({}),60)};
  let deny=null; HTMLMediaElement.prototype.play=function(){if(deny)return Promise.reject(new DOMException('x',deny));plays.push({r:this.playbackRate,src:this.currentSrc||this.src});this.volume=0;return oPlay.call(this)};
  const el=()=>plays.length;
  try{
    A.cleanup(); for(const c of ['hanngu-tu-audio-v1'])await caches.delete(c);
    const st=[]; A.onAudioState=(x,k)=>st.push(x+':'+k);
    const b=document.createElement('button'); const p=A.speak('今天',false,b); ok('Bấm nghe: hiện đang tải ngay',b.classList.contains('loading')); await p; ok('Từ nhiều âm tiết: phát ghi âm, không dùng giọng máy',el()===1&&!said.length,[el(),said]); ok('Trạng thái: tải → phát → xong',st.join()==='loading:w:今天,playing:w:今天,end:w:今天',st); ok('Xong thì nút trở lại bình thường',!b.className);
    const t0=performance.now(); await A.speak('今天'); ok('Nghe lại: lấy từ bộ nhớ, tổng thời gian dưới 2 giây',performance.now()-t0<2000,performance.now()-t0);
    plays.length=0; await A.wordAudio.play('今天',null,{slow:true}); ok('Nghe chậm: tốc độ 0,75',plays[0].r===.75,plays); plays.length=0; await A.speak('今天'); ok('Nghe thường sau nghe chậm: tốc độ 1',plays[0].r===1,plays);
    plays.length=0; await A.speak('北京'); ok('File AAC (.m4a) của người đọc khác: phát được, không dùng giọng máy',el()===1&&/blob:/.test(plays[0].src)&&!said.length,[plays,said]);
    for(const h of ['你','的','不客气','电视机']){plays.length=0;await A.speak(h);ok(`${h}: ghi âm cả từ (m4a)`,A.wordAudio.kind(h)==='word'&&el()===1&&!said.length)}
    plays.length=0; await A.speak('还'); ok('Chữ nhiều âm đọc 还: dùng bản ghi đọc đúng hái',el()===1&&A.wordAudio.kind('还')==='word'&&!said.length);
    await A.speak('请坐'); ok('Từ chưa có ghi âm: giọng máy đọc cả từ một lần',said.join()==='请坐',said); said.length=0;
    await A.speak('我今天很忙。'); ok('Câu: giọng máy',said.length===1); said.length=0;
    /* phát liên tiếp */
    plays.length=0; const a1=A.speak('今天'),a2=A.speak('明天'),a3=A.speak('昨天'); await Promise.race([a1,wait(50)]); let done1=false; a1.then(()=>done1=true); await wait(20); ok('Bấm liên tiếp: lần trước kết thúc ngay',done1); await a3; ok('Bấm liên tiếp 3 từ: chỉ từ cuối được phát',el()===1,el());
    const c1=A.speak('学习'); await wait(250); const c2=A.speak('我今天很忙。'); await c2; ok('Giọng máy bắt đầu thì ghi âm dừng',said.length===1); said.length=0; await c1;
    const d=A.speak('老师'); await wait(200); A.cleanup(); let dd=false; d.then(()=>dd=true); await wait(30); ok('Chuyển màn: ghi âm dừng ngay',dd);
    /* lỗi */
    A.onAudioState=(x,k)=>st.push(x+':'+k); st.length=0; await caches.delete('hanngu-tu-audio-v1'); window.fetch=u=>/audio\/tu/.test(u)?Promise.reject(new TypeError('net')):oFetch(u);
    await A.speak('医生'); ok('Mất mạng: báo lỗi và chuyển sang giọng máy',st.includes('error:w:医生')&&said.join()==='医生',[st,said]); said.length=0;
    window.fetch=u=>/audio\/tu/.test(u)?Promise.resolve(new Response('',{status:404})):oFetch(u); await A.speak('学校'); ok('Thiếu file (404): chuyển sang giọng máy',said.join()==='学校'); said.length=0; window.fetch=oFetch;
    await A.speak('学校'); ok('Có mạng lại: dùng lại ghi âm',!said.length);
    deny='NotAllowedError'; st.length=0; await A.speak('今天'); ok('Trình duyệt chặn tự phát: im lặng, không bật giọng máy',st.includes('blocked:w:今天')&&!said.length,[st,said]); deny=null;
    /* màn học từ */
    for(const k of Object.keys(S))delete S[k]; Object.assign(S,{xp:0,unit:5,box:{},best:{},exams:[],speak:{},wrote:{},log:[],days:{},done:{},stats:{},track:'pinyin',name:'T',lvMute:false,schemaVersion:2,review:{},srsCfg:{newPerDay:10},rate:.85,lesson:{}}); A.save();
    plays.length=0; said.length=0; location.hash='#bai'; await wait(60); location.hash='#baihoc'; await wait(900); const h=$('.lvhz').textContent;
    ok('Màn học từ: có nút Nghe, Chậm và dòng nguồn giọng',!!$('#lvsay')&&!!$('#lvslow')&&$('#lvsrc').textContent===(A.wordAudio.has(h)?'Ghi âm người thật':'Giọng máy (chưa có ghi âm)'),[h,$('#lvsrc').textContent]);
    plays.length=0; $('#lvslow').click(); await wait(400); ok('Nút Chậm phát ghi âm ở 0,75',plays.length===1&&plays[0].r===.75,plays);
    plays.length=0; for(let i=0;i<6;i++){$('#lvnext').click();await wait(90)} await wait(1500); ok('Chuyển nhanh 6 từ: chỉ phát từ đang mở',plays.length<=1,plays.length);
    S.lvMute=true; plays.length=0; $('#lvnext').click(); await wait(700); ok('Tắt tự phát âm: không phát',plays.length===0);
    const pv=$('#lvprev'); pv.click(); await wait(60); $('[data-mk="1"]').click(); await wait(60); ok('Đánh dấu Đã nhớ vẫn hoạt động, SRS ghi đúng',S.review[$('.lvhz').textContent].interval===1);
    /* trạng thái lỗi trên màn hình */
    await caches.delete('hanngu-tu-audio-v1'); window.fetch=u=>/audio\//.test(u)?Promise.reject(new TypeError('net')):oFetch(u);
    for(let i=0;i<20&&!(A.wordAudio.kind($('.lvhz').textContent)==='word'&&i>4);i++){$('#lvnext').click();await wait(30);if($('#lvcont'))$('#lvcont').click()} $('#lvsay').click(); await wait(400); ok('Màn học từ báo khi không tải được ghi âm',/Chưa tải được/.test($('#lvsrc').textContent)&&getComputedStyle($('#lvsrc')).display!=='none',$('#lvsrc').textContent); window.fetch=oFetch;
  }finally{speechSynthesis.speak=oSpeak;HTMLMediaElement.prototype.play=oPlay;window.fetch=oFetch;A.onAudioState=null}
  return `${bad?bad+' LỖI':'OK '+out.length+' đều đạt'}\n`+out.join('\n')};
})();
