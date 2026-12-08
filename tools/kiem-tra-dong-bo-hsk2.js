/* Kiểm tra đồng bộ hai máy với dữ liệu HSK 1 + HSK 2 (bước 7 HSK 2): nạp code thật (srs, lesson, lesson-vocab, sync) với Firebase giả trong bộ nhớ.
   Chạy trên macOS:  osascript -l JavaScript tools/kiem-tra-dong-bo-hsk2.js
   Chạy bằng node :  node tools/kiem-tra-dong-bo-hsk2.js
   Không gọi mạng, không chạm dữ liệu thật. Phần khung "máy giả" chép từ tools/kiem-tra-tien-do.js, thêm dữ liệu HSK 2 và cấp theo máy. */
var G=typeof globalThis!=='undefined'?globalThis:this, NODE=typeof require==='function'&&typeof process!=='undefined';
function read(p){
  if(NODE)return require('fs').readFileSync(require('path').join(__dirname,'..',p),'utf8');
  ObjC.import('Foundation'); var args=$.NSProcessInfo.processInfo.arguments, self=ObjC.unwrap(args.objectAtIndex(args.count-1)), dir=self.indexOf('tools/')>=0?self.replace(/tools\/[^\/]*$/,''):'';
  return $.NSString.stringWithContentsOfFileEncodingError(dir+p,4,null).js;
}
var SRC={}; ['data-hsk1','data-hsk2','srs','lesson','lesson-vocab','sync'].forEach(function(f){SRC[f]=read('js/'+f+'.js')});
var clock=1800000000000, RealDate=Date;
function FakeDate(){var a=Array.prototype.slice.call(arguments);return a.length?new (Function.prototype.bind.apply(RealDate,[null].concat(a)))():new RealDate(clock)}
FakeDate.now=function(){return clock}; FakeDate.prototype=RealDate.prototype;
var tick=function(ms){clock+=ms};
/* một "máy": nạp code thật với trang giả */
function device(cloud,state,dev,LV,oldCore){LV=LV||1;
  var W={addEventListener:function(){},GRAMMAR:[],localStorage:{getItem:function(){return dev||null},setItem:function(){}},KHOA:{}}, S=JSON.parse(JSON.stringify(state||{})), net={on:true};
  S=Object.assign(oldCore?{box:{},best:{},speak:{},wrote:{},days:{},log:[],exams:[],unit:1}:{box:{},best:{},speak:{},wrote:{},days:{},log:[],exams:[],unit:1,level:1,unitBy:{}},S);
  var el={innerHTML:'',classList:{toggle:function(){}}};
  var firebase=cloud?{initializeApp:function(){},auth:Object.assign(function(){return {onAuthStateChanged:function(f){W._auth=f},getRedirectResult:function(){return Promise.resolve()}}},{}),
    firestore:Object.assign(function(){return {collection:function(){return {doc:function(){return REF}}},runTransaction:function(fn){
      if(!net.on)return Promise.reject({code:'unavailable network'});
      return fn({get:function(){return Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}})},set:function(r,v){cloud.doc=JSON.parse(JSON.stringify({state:v.state}));cloud.writes++;if(hook){var h=hook;hook=null;h()}}})}}},{FieldValue:{serverTimestamp:function(){return 0}}})}:null;
  var hook=null;
  var REF={get:function(){return net.on?Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}}):Promise.reject({code:'network'})}};
  W.FIREBASE_CONFIG=cloud?{}:null; W.firebase=firebase;
  new Function('window','Date',SRC['data-hsk1'])(W,FakeDate); new Function('window','Date',SRC['data-hsk2'])(W,FakeDate);
  var mkU=function(raw,off,L){return raw.map(function(r,i){var n=off+i+1;return {n:n,k:i+1,L:L,t:r[0],hz:r[1],words:r[2].trim().split('\n').map(function(l){var c=l.split('|');var w={h:c[0].trim(),p:c[1].trim(),m:c[2].trim(),U:n};if(L>1)w.L=L;return w}),sents:[]}})};
  var ALLU=mkU(W.HSK1_RAW,0,1).concat(oldCore?[]:mkU(W.HSK2_RAW,W.HSK1_RAW.length,2)), UNITS=ALLU.filter(function(u){return u.L===LV});
  ALLU.forEach(function(u){W.KHOA[u.n]={texts:[{id:'b'+u.n+'-k1',qs:[1]}]}});
  var A=W.App={S:S,UNITS:UNITS,ALLWORDS:[].concat.apply([],UNITS.map(function(u){return u.words})),ALLSENTS:[],save:function(){W.App.saved=JSON.parse(JSON.stringify(S));if(W.onAppSave)W.onAppSave()},
    $:function(){return null},$$:function(){return []},esc:String,ICON:{},toast:function(m){W.toasted=m},gram:{forUnit:function(n){return n===2?[]:[{g:{t:'g1',q:[1]}},{g:{t:'g2',q:[1]}}]}},ago:String,KEY:'k',dayStr:function(d){return d.toISOString().slice(0,10)},renderStats:function(){},route:function(){},register:function(k,f){W.routes=W.routes||{};W.routes[k]=f},setMain:function(){},addTimer:function(t){return t},
    cleanup:function(){},onCleanup:function(){},srs:null};
  /* các hàm cấp độ của core.js (bước 1a của HSK 2), ở đây chỉ có HSK 1: bài 1–22 */
  var inL=function(n){return UNITS.some(function(u){return u.n===+n})}, AW=[].concat.apply([],ALLU.map(function(u){return u.words}));
  Object.assign(A,{LEVEL:LV,ALL_UNITS:ALLU,ALL_WORDS:AW,KNOWN_WORDS:AW.filter(function(w){return (w.L||1)<=LV}),FIRST:UNITS[0].n,LASTN:UNITS[UNITS.length-1].n,
    uOf:function(n){return ALLU[+n-1]},inLevel:inL,clampU:function(n){return inL(n)?+n:UNITS[0].n},bn:function(n){return n},
    bTag:function(n){return 'Bài '+n},hasLevel:function(L){return ALLU.some(function(u){return u.L===L})},levelName:function(L){return 'HSK '+L}});
  var onvis=[]; var doc={createElement:function(){return {classList:{toggle:function(){}},remove:function(){}}},addEventListener:function(k,f){if(k==='visibilitychange')onvis.push(f)},body:{classList:el.classList},documentElement:{classList:el.classList},visibilityState:'visible'}, nav={platform:'test',onLine:true}, loc={hash:'#bai'}, timers=[];
  var run=function(k){new Function('window','document','navigator','location','firebase','Date','localStorage','setTimeout','clearTimeout',SRC[k])(W,doc,nav,loc,firebase,FakeDate,W.localStorage,function(f,ms){timers.push(f);return timers.length},function(i){if(i)timers[i-1]=null})};
  ['srs','lesson','lesson-vocab','sync'].forEach(run);
  return {A:A,S:S,net:net,W:W,hide:function(){doc.visibilityState='hidden';onvis.forEach(function(f){f()});doc.visibilityState='visible';return settle()},loc:loc,cloudHook:function(f){hook=f},login:function(){W._auth({uid:'u',email:''});return settle()},flush:function(){var t=timers.splice(0);t.forEach(function(f){if(f)f()});return settle()},w:function(h){return A.ALLWORDS.filter(function(x){return x.h===h})[0]},
    mark:function(n,h,k){tick(5000);var ok=null;A.lesson.mark(n,this.w(h),k,function(r){ok=r});return ok}};
}
function settle(){var p=Promise.resolve();for(var i=0;i<30;i++)p=p.then(function(){});return p}
var out=[], bad=0;
function ok(name,c,extra){out.push((c?'  đạt  ':'  LỖI  ')+name+(c||extra===undefined?'':' → '+JSON.stringify(extra)));if(!c)bad++}
var DAY=86400000;
function rv(st,iv,due,last){return {state:st,interval:iv,ease:2.5,repetitions:3,lapses:0,lastReviewedAt:last||clock-DAY,dueAt:clock+due*DAY,lastRating:'good',totalReviews:4}}
/* ===== HSK 2: đồng bộ hai máy với dữ liệu hai cấp (bước 7) ===== */
function tests(){
  var c, a, b, old, H2, H1, p=Promise.resolve();
  var mk=function(){return device()}; var t=mk(); H2=t.A.ALL_UNITS.filter(function(u){return u.L===2}); H1=t.A.ALL_UNITS.filter(function(u){return u.L===1});
  ok('Dữ liệu: HSK 1 bài 1–22, HSK 2 bài 23–32 (đánh số toàn cục)',H1.length===22&&H2.length===10&&H2[0].n===23&&H2[9].n===32);
  var w23=H2[0].words.map(function(w){return w.h}), w24=H2[1].words.map(function(w){return w.h}), w1=H1[0].words.map(function(w){return w.h});
  ok('Khóa SRS là chữ Hán, từ HSK 2 không trùng từ HSK 1',!H2.some(function(u){return u.words.some(function(w){return t.A.ALL_WORDS.some(function(x){return x.h===w.h&&x.U!==w.U})})}));
  c={doc:null};
  /* máy A học HSK 2, máy B học HSK 1; cả hai đã có tiến độ HSK 1 chung từ trước */
  var common={schemaVersion:2,xp:100,review:{'谢谢':rv('mastered',30,20)},lesson:{1:{st:'end',vi:0,seen:{},mark:{},vdone:1,fin:1,t:10}},exams:[{d:'01/12/2026 09:00',l:15,r:16,s:155,mode:'hsk',max:200,pass:120}]};
  a=device(c,Object.assign(JSON.parse(JSON.stringify(common)),{level:2,unitBy:{1:5},unit:23}),'mayaa',2);
  b=device(c,Object.assign(JSON.parse(JSON.stringify(common)),{level:1,unitBy:{2:24},unit:3}),'maybb',1);
  return p.then(function(){return a.login()}).then(function(){return b.login()}).then(function(){
    ok('Máy A ở HSK 2, máy B ở HSK 1',a.A.LEVEL===2&&b.A.LEVEL===1);
    a.A.lesson.put(23,{vi:2}); a.mark(23,w23[0],1); a.mark(23,w23[1],2); a.mark(24,w24[0],1);
    a.S.exams=a.S.exams.concat({d:'07/12/2026 10:00',l:20,r:18,w:7,s:45,mode:'hsk2',lv:2,max:60,pass:36,parts:[5,8,7,4,4,7,3,4,3]}); a.A.save();
    b.A.lesson.put(1,{vi:4}); b.mark(1,w1[2],1); b.mark(1,w1[3],2);
    return a.flush()}).then(function(){return b.flush()}).then(function(){return a.login()}).then(function(){ /* A mở lại trang: kéo bản trên mây */
    var s=c.doc.state;
    ok('Mây giữ bài HSK 2 (23, 24) của máy A và bài HSK 1 của máy B',!!s.lesson[23]&&s.lesson[23].mark[w23[0]]===1&&s.lesson[23].mark[w23[1]]===2&&!!s.lesson[24]&&s.lesson[1].mark[w1[2]]===1,Object.keys(s.lesson));
    ok('Mây giữ lịch ôn của từ HSK 2 và HSK 1, không mất từ cũ',!!s.review[w23[0]]&&!!s.review[w23[1]]&&!!s.review[w24[0]]&&!!s.review[w1[2]]&&s.review['谢谢'].interval===30);
    ok('Hai máy nhận đủ tiến độ của nhau',!!b.S.lesson[23]&&!!b.S.review[w23[0]]&&a.S.lesson[1].mark[w1[2]]===1&&!!a.S.review[w1[3]],[!!b.S.lesson[23],!!b.S.review[w23[0]],a.S.lesson[1].mark,!!a.S.review[w1[3]]]);
    ok('Cấp đang học theo từng máy: A vẫn HSK 2, B vẫn HSK 1',a.S.level===2&&b.S.level===1,[a.S.level,b.S.level]);
    ok('Bài đang học và bài nhớ theo cấp (unitBy) theo từng máy',a.S.unit===23&&b.S.unit===3&&a.S.unitBy[1]===5&&b.S.unitBy[2]===24,[a.S.unit,b.S.unit,a.S.unitBy,b.S.unitBy]);
    var ex=s.exams; ok('Lịch sử làm bài: giữ bài HSK 1 cũ và bài HSK 2 (lv 2, điểm Viết, điểm từng phần), không trùng',ex.length===2&&ex.some(function(e){return e.mode==='hsk'&&!e.lv})&&ex.some(function(e){return e.lv===2&&e.w===7&&e.parts.length===9}),ex);
    ok('XP lấy giá trị lớn nhất, không cộng trùng phần chung',s.xp>=100&&s.xp===Math.max(a.S.xp,b.S.xp));
    /* cùng một từ HSK 2 được ôn ở cả hai máy */
    /* máy B chuyển sang HSK 2 (đổi cấp thì trang tải lại = nạp lại với dữ liệu đã lưu) */
    b=device(c,Object.assign(JSON.parse(JSON.stringify(b.A.saved)),{level:2}),'maybb',2); return b.login()}).then(function(){
    ok('Máy B đổi sang HSK 2: vẫn đủ tiến độ của hai cấp',b.A.LEVEL===2&&!!b.S.lesson[23]&&b.S.lesson[1].mark[w1[2]]===1);
    tick(60000); b.mark(23,w23[2],2); tick(60000); a.mark(23,w23[2],1);
    return b.flush()}).then(function(){return a.flush()}).then(function(){return b.login()}).then(function(){
    ok('Cùng một từ HSK 2 chấm ở hai máy: lần mới hơn thắng ở cả mây và hai máy',c.doc.state.lesson[23].mark[w23[2]]===1&&b.S.lesson[23].mark[w23[2]]===1&&c.doc.state.review[w23[2]].lastReviewedAt===a.S.review[w23[2]].lastReviewedAt);
    /* máy B mất mạng khi học HSK 2 (chuyển cấp trên máy đó), có mạng lại */
    b.net.on=false; b.mark(24,w24[1],1); return b.flush()}).then(function(){
    ok('Ngoại tuyến: tiến độ HSK 2 vẫn lưu ở máy',b.A.saved.lesson[24].mark[w24[1]]===1); b.net.on=true; return b.hide()}).then(function(){
    ok('Có mạng lại: gửi lên, không mất dấu HSK 2 của máy kia',c.doc.state.lesson[24].mark[w24[1]]===1&&c.doc.state.lesson[24].mark[w24[0]]===1);
    /* máy chạy bản web cũ (chưa có HSK 2) đăng nhập cùng tài khoản */
    old=device(c,{schemaVersion:2,xp:90,review:{'谢谢':rv('mastered',30,20)},lesson:{1:{st:'end',vi:0,seen:{},mark:{},vdone:1,fin:1,t:10}},exams:[]},'maycu',1,true);
    return old.login()}).then(function(){
    var s=c.doc.state;
    ok('Máy chạy bản cũ (không có S.level) đăng nhập: không xóa bài HSK 2, lịch ôn HSK 2, bài làm HSK 2',!!s.lesson[23]&&!!s.lesson[24]&&!!s.review[w23[0]]&&s.exams.some(function(e){return e.lv===2}));
    old.mark(1,w1[5],1); return old.flush()}).then(function(){return a.login()}).then(function(){
    ok('Máy bản cũ học tiếp HSK 1: máy HSK 2 nhận được, vẫn ở HSK 2',a.S.lesson[1].mark[w1[5]]===1&&a.S.level===2);
    /* gộp lặp lại không đổi kết quả */
    var M=a.A.mergeState, s=c.doc.state, once=M(a.S,s), twice=M(once,s);
    ok('Gộp lặp lại cho cùng kết quả (không cộng dồn, không nhân bản)',JSON.stringify(once)===JSON.stringify(twice));
    /* máy mới tinh đăng nhập */
    var fresh=device(c,{level:1,unitBy:{}},'maymoi',1); a.y=fresh; return fresh.login()}).then(function(){
    var f=a.y.S; ok('Máy mới tinh đăng nhập: nhận đủ bài, lịch ôn, lịch sử của hai cấp; cấp của máy mới là HSK 1 (mặc định)',!!f.lesson[23]&&!!f.lesson[1]&&!!f.review[w23[0]]&&f.exams.length===2&&f.level===1);
    /* tải lại trang = đọc lại dữ liệu đã lưu */
    var re=device(null,a.A.saved,'mayaa',2), n=re.A.lesson.get(23); ok('Tải lại máy A: bài 23 đúng vị trí và dấu',n.vi===2&&n.mark[w23[0]]===1&&re.S.level===2);
  });
}
var fin='';
var done=tests().then(function(){fin=out.join('\n')+'\n'+(bad?bad+' LỖI':'OK: '+out.length+' kiểm tra đều đạt.')},function(e){fin=out.join('\n')+'\nLỖI chạy: '+(e&&e.message)+' '+(e&&e.stack||'');bad++});
if(NODE)done.then(function(){console.log(fin);process.exit(bad?1:0)});
function run(){var t=0;while(!fin&&t++<200)$.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(.02));if(bad)throw new Error('\n'+fin);return fin||'không xong'}
