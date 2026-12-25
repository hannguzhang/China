/* Kiểm tra đồng bộ hai máy với dữ liệu HSK 1 đến HSK 4 (bước 8 HSK 4, 24/12/2026): nạp code thật (srs, lesson, lesson-vocab, sync) với Firebase giả trong bộ nhớ.
   Chạy trên macOS:  osascript -l JavaScript tools/kiem-tra-dong-bo-hsk4.js
   Chạy bằng node :  node tools/kiem-tra-dong-bo-hsk4.js
   Không gọi mạng, không chạm dữ liệu thật. Khung "máy giả" chép từ tools/kiem-tra-dong-bo-hsk3.js, máy A học HSK 4, máy B học HSK 3.
   "Máy bản cũ" nạp code và dữ liệu của bản đang chạy trên mạng (thư mục ../China-repo, chỉ có HSK 1–3) nếu thư mục đó có; không có thì bỏ qua phần đó và ghi rõ. */
var G=typeof globalThis!=='undefined'?globalThis:this, NODE=typeof require==='function'&&typeof process!=='undefined';
function read(p,opt){
  try{
    if(NODE)return require('fs').readFileSync(require('path').join(__dirname,'..',p),'utf8');
    ObjC.import('Foundation'); var args=$.NSProcessInfo.processInfo.arguments, self=ObjC.unwrap(args.objectAtIndex(args.count-1)), dir=self.indexOf('tools/')>=0?self.replace(/tools\/[^\/]*$/,''):'';
    var s=$.NSString.stringWithContentsOfFileEncodingError(dir+p,4,null); if(!s||s.isNil&&s.isNil())throw new Error('không đọc được '+p); return s.js;
  }catch(e){if(opt)return null;throw e}
}
var FILES=['data-hsk1','data-hsk2','data-hsk3','data-hsk4','srs','lesson','lesson-vocab','sync'];
var SRC={}, OLD={}; FILES.forEach(function(f){SRC[f]=read('js/'+f+'.js')});
var HAS_OLD=true; FILES.filter(function(f){return f!=='data-hsk4'}).forEach(function(f){var s=read('../China-repo/js/'+f+'.js',true);if(s==null)HAS_OLD=false;OLD[f]=s});
var clock=1800000000000, RealDate=Date;
function FakeDate(){var a=Array.prototype.slice.call(arguments);return a.length?new (Function.prototype.bind.apply(RealDate,[null].concat(a)))():new RealDate(clock)}
FakeDate.now=function(){return clock}; FakeDate.prototype=RealDate.prototype;
var tick=function(ms){clock+=ms};
/* một "máy": nạp code thật với trang giả. old=true: code và dữ lieu của bản đang chạy (HSK 1–3) */
function device(cloud,state,dev,want,old){
  var C=old?OLD:SRC;
  var W={addEventListener:function(){},GRAMMAR:[],localStorage:{getItem:function(){return dev||null},setItem:function(){}},KHOA:{}}, S=JSON.parse(JSON.stringify(state||{})), net={on:true};
  S=Object.assign({box:{},best:{},speak:{},wrote:{},days:{},log:[],exams:[],unit:1,level:1,unitBy:{}},S);
  var el={innerHTML:'',classList:{toggle:function(){}}};
  var firebase=cloud?{initializeApp:function(){},auth:Object.assign(function(){return {onAuthStateChanged:function(f){W._auth=f},getRedirectResult:function(){return Promise.resolve()}}},{}),
    firestore:Object.assign(function(){return {collection:function(){return {doc:function(){return REF}}},runTransaction:function(fn){
      if(!net.on)return Promise.reject({code:'unavailable network'});
      return fn({get:function(){return Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}})},set:function(r,v){cloud.doc=JSON.parse(JSON.stringify({state:v.state}));cloud.writes++}})}}},{FieldValue:{serverTimestamp:function(){return 0}}})}:null;
  var REF={get:function(){return net.on?Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}}):Promise.reject({code:'network'})}};
  W.FIREBASE_CONFIG=cloud?{}:null; W.firebase=firebase;
  ['data-hsk1','data-hsk2','data-hsk3'].concat(old?[]:['data-hsk4']).forEach(function(f){new Function('window','Date',C[f])(W,FakeDate)});
  var mkU=function(raw,off,L){return raw.map(function(r,i){var n=off+i+1;return {n:n,k:i+1,L:L,t:r[0],hz:r[1],words:r[2].trim().split('\n').map(function(l){var c=l.split('|');var w={h:c[0].trim(),p:c[1].trim(),m:c[2].trim(),U:n};if(L>1)w.L=L;return w}),sents:[]}})};
  var n1=W.HSK1_RAW.length, n2=W.HSK2_RAW.length, n3=W.HSK3_RAW.length;
  var ALLU=mkU(W.HSK1_RAW,0,1).concat(mkU(W.HSK2_RAW,n1,2),mkU(W.HSK3_RAW,n1+n2,3),old?[]:mkU(W.HSK4_RAW||[],n1+n2+n3,4));
  var hasLevel=function(L){return ALLU.some(function(u){return u.L===L})};
  var LV=hasLevel(+S.level)?+S.level:1;          /* cùng quy tắc với js/core.js dòng 33 (cả bản cũ lẫn bản mới) */
  if(want&&want!==LV)throw new Error('máy '+dev+' muốn HSK '+want+' nhưng ra HSK '+LV);
  var UNITS=ALLU.filter(function(u){return u.L===LV});
  ALLU.forEach(function(u){W.KHOA[u.n]={texts:[{id:'b'+u.n+'-k1',qs:[1]}]}});
  var A=W.App={S:S,UNITS:UNITS,ALLWORDS:[].concat.apply([],UNITS.map(function(u){return u.words})),ALLSENTS:[],save:function(){W.App.saved=JSON.parse(JSON.stringify(S));if(W.onAppSave)W.onAppSave()},
    $:function(){return null},$$:function(){return []},esc:String,ICON:{},toast:function(m){W.toasted=m},gram:{forUnit:function(n){return [{g:{t:'g1',q:[1]}},{g:{t:'g2',q:[1]}}]}},ago:String,KEY:'k',dayStr:function(d){return d.toISOString().slice(0,10)},renderStats:function(){},route:function(){},register:function(k,f){W.routes=W.routes||{};W.routes[k]=f},setMain:function(){},addTimer:function(t){return t},
    cleanup:function(){},onCleanup:function(){},srs:null};
  var inL=function(n){return UNITS.some(function(u){return u.n===+n})}, AW=[].concat.apply([],ALLU.map(function(u){return u.words}));
  Object.assign(A,{LEVEL:LV,ALL_UNITS:ALLU,ALL_WORDS:AW,KNOWN_WORDS:AW.filter(function(w){return (w.L||1)<=LV}),FIRST:UNITS[0].n,LASTN:UNITS[UNITS.length-1].n,
    uOf:function(n){return ALLU[+n-1]},inLevel:inL,clampU:function(n){return inL(n)?+n:UNITS[0].n},bn:function(n){return n},
    bTag:function(n){return 'Bài '+n},hasLevel:hasLevel,levelName:function(L){return 'HSK '+L}});
  var onvis=[]; var doc={createElement:function(){return {classList:{toggle:function(){}},remove:function(){}}},addEventListener:function(k,f){if(k==='visibilitychange')onvis.push(f)},body:{classList:el.classList},documentElement:{classList:el.classList},visibilityState:'visible'}, nav={platform:'test',onLine:true}, loc={hash:'#bai'}, timers=[];
  var run=function(k){new Function('window','document','navigator','location','firebase','Date','localStorage','setTimeout','clearTimeout',C[k])(W,doc,nav,loc,firebase,FakeDate,W.localStorage,function(f,ms){timers.push(f);return timers.length},function(i){if(i)timers[i-1]=null})};
  ['srs','lesson','lesson-vocab','sync'].forEach(run);
  return {A:A,S:S,net:net,W:W,hide:function(){doc.visibilityState='hidden';onvis.forEach(function(f){f()});doc.visibilityState='visible';return settle()},
    login:function(){W._auth({uid:'u',email:''});return settle()},flush:function(){var t=timers.splice(0);t.forEach(function(f){if(f)f()});return settle()},
    w:function(h){return A.ALLWORDS.filter(function(x){return x.h===h})[0]},
    mark:function(n,h,k){tick(5000);var ok=null;A.lesson.mark(n,this.w(h),k,function(r){ok=r});return ok}};
}
function settle(){var p=Promise.resolve();for(var i=0;i<30;i++)p=p.then(function(){});return p}
var out=[], bad=0;
function ok(name,c,extra){out.push((c?'  đạt  ':'  LỖI  ')+name+(c||extra===undefined?'':' → '+JSON.stringify(extra)));if(!c)bad++}
var DAY=86400000;
function rv(st,iv,due,last){return {state:st,interval:iv,ease:2.5,repetitions:3,lapses:0,lastReviewedAt:last||clock-DAY,dueAt:clock+due*DAY,lastRating:'good',totalReviews:4}}
function tests(){
  var c, a, b, old, H4, H3, H1, p=Promise.resolve();
  var t=device(); H4=t.A.ALL_UNITS.filter(function(u){return u.L===4}); H3=t.A.ALL_UNITS.filter(function(u){return u.L===3}); H1=t.A.ALL_UNITS.filter(function(u){return u.L===1});
  ok('Dữ liệu: HSK 1 bài 1–22, HSK 3 bài 33–50, HSK 4 bài 51–90 (đánh số toàn cục)',H1.length===22&&H3.length===18&&H4.length===40&&H4[0].n===51&&H4[39].n===90,[H1.length,H3.length,H4.length]);
  var dup=[]; H4.forEach(function(u){u.words.forEach(function(w){t.A.ALL_WORDS.forEach(function(x){if(x.h===w.h&&x!==w)dup.push(w.h+'@'+w.U+'/'+x.U)})})});
  ok('Khóa SRS là chữ Hán: từ HSK 4 không trùng từ HSK 1, HSK 3 hay từ HSK 4 bài khác',!dup.length,dup.slice(0,8));
  var w51=H4[0].words.map(function(w){return w.h}), w52=H4[1].words.map(function(w){return w.h}), w33=H3[0].words.map(function(w){return w.h}), w1=H1[0].words.map(function(w){return w.h});
  c={doc:null,writes:0};
  /* máy A học HSK 4, máy B học HSK 3; cả hai đã có tiến độ HSK 1 chung từ trước */
  var common={schemaVersion:2,xp:100,review:{'谢谢':rv('mastered',30,20)},lesson:{1:{st:'end',vi:0,seen:{},mark:{},vdone:1,fin:1,t:10}},exams:[{d:'01/12/2026 09:00',l:15,r:16,s:155,mode:'hsk',max:200,pass:120}]};
  a=device(c,Object.assign(JSON.parse(JSON.stringify(common)),{level:4,unitBy:{1:5,3:34},unit:51}),'mayaa',4);
  b=device(c,Object.assign(JSON.parse(JSON.stringify(common)),{level:3,unitBy:{1:3},unit:33}),'maybb',3);
  return p.then(function(){return a.login()}).then(function(){return b.login()}).then(function(){
    ok('Máy A ở HSK 4 (bài 51–90), máy B ở HSK 3',a.A.LEVEL===4&&a.A.FIRST===51&&a.A.LASTN===90&&b.A.LEVEL===3,[a.A.LEVEL,a.A.FIRST,a.A.LASTN,b.A.LEVEL]);
    a.A.lesson.put(51,{vi:2}); a.mark(51,w51[0],1); a.mark(51,w51[1],2); a.mark(52,w52[0],1);
    a.S.exams=a.S.exams.concat({d:'13/12/2026 10:00',l:30,r:30,w:20,s:200,mode:'hsk4',lv:4,max:300,pass:180,parts:[1,2,3]});
    tick(1000); a.S.h2l={hk4:'h4hk-05',doc4:'h4doc-12',sd4:'h4sd-04',py:true,sp:{'h4sd-04':[0,2]},nw:{'换':1},at:{hk4:clock,doc4:clock,sd4:clock}}; a.A.save();
    b.A.lesson.put(33,{vi:4}); b.mark(33,w33[2],1); b.mark(33,w33[3],2);
    tick(1000); b.S.h2l={hk3:'h3hk-07',sd3:'h3sd-03',py:false,sp:{'h3sd-03':[1]},nw:{},at:{hk3:clock,sd3:clock}}; b.A.save();
    return a.flush()}).then(function(){return b.flush()}).then(function(){return a.login()}).then(function(){ /* A mở lại trang: kéo bản trên mây */
    var s=c.doc.state;
    ok('Mây giữ bài HSK 4 (51, 52) của máy A và bài HSK 3 (33) của máy B',!!s.lesson[51]&&s.lesson[51].mark[w51[0]]===1&&s.lesson[51].mark[w51[1]]===2&&!!s.lesson[52]&&s.lesson[33].mark[w33[2]]===1,Object.keys(s.lesson));
    ok('Mây giữ lịch ôn từ HSK 4, HSK 3 và HSK 1, không mất từ cũ',!!s.review[w51[0]]&&!!s.review[w51[1]]&&!!s.review[w52[0]]&&!!s.review[w33[2]]&&s.review['谢谢'].interval===30);
    ok('Hai máy nhận đủ tiến độ của nhau',!!b.S.lesson[51]&&!!b.S.review[w51[0]]&&a.S.lesson[33].mark[w33[2]]===1&&!!a.S.review[w33[3]]);
    ok('Cấp đang học theo từng máy: A vẫn HSK 4, B vẫn HSK 3',a.S.level===4&&b.S.level===3,[a.S.level,b.S.level]);
    ok('Bài đang học và bài nhớ theo cấp (unitBy) theo từng máy',a.S.unit===51&&b.S.unit===33&&a.S.unitBy[3]===34&&b.S.unitBy[1]===3,[a.S.unit,b.S.unit,a.S.unitBy,b.S.unitBy]);
    var h=s.h2l||{};
    ok('Luyện HSK 4 (hk4/doc4/sd4) của A và luyện HSK 3 (hk3/sd3) của B cùng có trên mây',h.hk4==='h4hk-05'&&h.doc4==='h4doc-12'&&h.sd4==='h4sd-04'&&h.hk3==='h3hk-07'&&h.sd3==='h3sd-03',h);
    ok('Câu shadowing đã luyện của hai cấp hợp lại; tùy chọn hiển thị (py) theo máy',JSON.stringify(h.sp['h4sd-04'])==='[0,2]'&&JSON.stringify(h.sp['h3sd-03'])==='[1]'&&a.S.h2l.py===true&&b.S.h2l.py===false);
    var ex=s.exams; ok('Lịch sử làm bài: giữ bài HSK 1 cũ và bài HSK 4 (lv 4), không trùng',ex.length===2&&ex.some(function(e){return e.mode==='hsk'&&!e.lv})&&ex.some(function(e){return e.lv===4}),ex.length);
    /* máy B chuyển sang HSK 4 (đổi cấp thì trang tải lại = nạp lại với dữ liệu đã lưu) */
    b=device(c,Object.assign(JSON.parse(JSON.stringify(b.A.saved)),{level:4}),'maybb',4); return b.login()}).then(function(){
    ok('Máy B đổi sang HSK 4: vẫn đủ tiến độ của bốn cấp và vị trí luyện HSK 4 của A',b.A.LEVEL===4&&!!b.S.lesson[51]&&b.S.lesson[33].mark[w33[2]]===1&&b.S.lesson[1].vdone===1&&b.S.h2l.sd4==='h4sd-04');
    tick(60000); b.mark(51,w51[2],2); tick(60000); a.mark(51,w51[2],1);
    tick(1000); b.S.h2l.sd4='h4sd-09'; b.S.h2l.at.sd4=clock; b.A.save();
    return b.flush()}).then(function(){return a.flush()}).then(function(){return b.login()}).then(function(){return a.login()}).then(function(){
    ok('Cùng một từ HSK 4 chấm ở hai máy: lần mới hơn thắng ở cả mây và hai máy',c.doc.state.lesson[51].mark[w51[2]]===1&&b.S.lesson[51].mark[w51[2]]===1&&c.doc.state.review[w51[2]].lastReviewedAt===a.S.review[w51[2]].lastReviewedAt);
    ok('Bài shadowing HSK 4 đang học: máy có lần học gần hơn thắng (h4sd-09 của B)',c.doc.state.h2l.sd4==='h4sd-09'&&a.S.h2l.sd4==='h4sd-09',[c.doc.state.h2l.sd4,a.S.h2l.sd4]);
    /* máy B mất mạng khi học HSK 4, có mạng lại */
    b.net.on=false; b.mark(52,w52[1],1); return b.flush()}).then(function(){
    ok('Ngoại tuyến: tiến độ HSK 4 vẫn lưu ở máy',b.A.saved.lesson[52].mark[w52[1]]===1); b.net.on=true; return b.hide()}).then(function(){
    ok('Có mạng lại: gửi lên, không mất dấu HSK 4 của máy kia',c.doc.state.lesson[52].mark[w52[1]]===1&&c.doc.state.lesson[52].mark[w52[0]]===1);
    if(!HAS_OLD){out.push('  BỎ QUA  máy bản cũ: không thấy ../China-repo/js (bản đang chạy)');return}
    /* máy chạy bản đang có trên mạng (chỉ HSK 1–3, sync.js chưa biết hk4/doc4/sd4), lưu sẵn level 4 vì từng mở bản mới rồi trình duyệt nạp lại bản cũ */
    old=device(c,{schemaVersion:2,xp:90,level:4,unitBy:{4:60},unit:60,review:{'谢谢':rv('mastered',30,20)},lesson:{1:{st:'end',vi:0,seen:{},mark:{},vdone:1,fin:1,t:10}},exams:[]},'maycu',null,true);
    return old.login().then(function(){
      var s=c.doc.state;
      ok('Máy bản cũ có level 4 trong máy: tự về HSK 1, không lỗi',old.A.LEVEL===1&&old.A.FIRST===1,[old.A.LEVEL]);
      ok('Máy bản cũ đăng nhập: không xóa bài HSK 4, lịch ôn HSK 4, bài làm HSK 4, vị trí luyện HSK 4',!!s.lesson[51]&&!!s.lesson[52]&&!!s.review[w51[0]]&&s.exams.some(function(e){return e.lv===4})&&s.h2l.hk4==='h4hk-05'&&s.h2l.sd4==='h4sd-09');
      old.mark(1,w1[5],1); return old.flush()}).then(function(){return a.login()}).then(function(){
      ok('Máy bản cũ học tiếp HSK 1: máy HSK 4 nhận được, vẫn ở HSK 4',a.S.lesson[1].mark[w1[5]]===1&&a.S.level===4&&a.A.LEVEL===4);
      ok('Sau khi máy bản cũ ghi lên mây: lịch ôn và dấu HSK 4 trên mây còn nguyên',c.doc.state.lesson[51].mark[w51[0]]===1&&!!c.doc.state.review[w52[0]]&&c.doc.state.lesson[52].mark[w52[1]]===1);
      ok('Cấp của máy bản cũ không đè cấp HSK 4 của máy A',a.S.level===4&&b.S.level===4);
    });
  }).then(function(){
    /* gộp lặp lại không đổi kết quả */
    var M=a.A.mergeState, s=c.doc.state, once=M(a.S,s), twice=M(once,s);
    ok('Gộp lặp lại cho cùng kết quả (không cộng dồn, không nhân bản)',JSON.stringify(once)===JSON.stringify(twice));
    /* máy mới tinh đăng nhập */
    var fresh=device(c,{level:1,unitBy:{}},'maymoi',1); a.y=fresh; return fresh.login()}).then(function(){
    var f=a.y.S; ok('Máy mới tinh đăng nhập: nhận đủ bài, lịch ôn, lịch sử của bốn cấp; cấp của máy mới là HSK 1 (mặc định)',!!f.lesson[51]&&!!f.lesson[33]&&!!f.lesson[1]&&!!f.review[w51[0]]&&f.exams.length===2&&f.level===1&&f.h2l.hk4==='h4hk-05');
    /* tải lại trang = đọc lại dữ liệu đã lưu */
    var re=device(null,a.A.saved,'mayaa',4), n=re.A.lesson.get(51); ok('Tải lại máy A: bài 51 đúng vị trí và dấu, vẫn ở HSK 4',n.vi===2&&n.mark[w51[0]]===1&&re.S.level===4&&re.A.LEVEL===4);
  });
}
var fin='';
var done=tests().then(function(){fin=out.join('\n')+'\n'+(bad?bad+' LỖI':'OK: '+out.filter(function(l){return /đạt/.test(l)}).length+' kiểm tra đều đạt.')},function(e){fin=out.join('\n')+'\nLỖI chạy: '+(e&&e.message)+' '+(e&&e.stack||'');bad++});
if(NODE)done.then(function(){console.log(fin);process.exit(bad?1:0)});
function run(){var t=0;while(!fin&&t++<200)$.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(.02));if(bad)throw new Error('\n'+fin);return fin||'không xong'}
