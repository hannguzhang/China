/* Kiểm tra tiến độ luồng học theo bài, ánh xạ SRS và gộp / đồng bộ hai máy (js/lesson.js, lesson-vocab.js, srs.js, sync.js).
   Chạy trên macOS:  osascript -l JavaScript tools/kiem-tra-tien-do.js
   Chạy bằng node :  node tools/kiem-tra-tien-do.js
   Firebase được giả lập trong bộ nhớ; không gọi mạng. */
var G=typeof globalThis!=='undefined'?globalThis:this, NODE=typeof require==='function'&&typeof process!=='undefined';
function read(p){
  if(NODE)return require('fs').readFileSync(require('path').join(__dirname,'..',p),'utf8');
  ObjC.import('Foundation'); var args=$.NSProcessInfo.processInfo.arguments, self=ObjC.unwrap(args.objectAtIndex(args.count-1)), dir=self.indexOf('tools/')>=0?self.replace(/tools\/[^\/]*$/,''):'';
  return $.NSString.stringWithContentsOfFileEncodingError(dir+p,4,null).js;
}
var SRC={}; ['data-hsk1','srs','lesson','lesson-vocab','sync'].forEach(function(f){SRC[f]=read('js/'+f+'.js')});
var clock=1800000000000, RealDate=Date;
function FakeDate(){var a=Array.prototype.slice.call(arguments);return a.length?new (Function.prototype.bind.apply(RealDate,[null].concat(a)))():new RealDate(clock)}
FakeDate.now=function(){return clock}; FakeDate.prototype=RealDate.prototype;
var tick=function(ms){clock+=ms};
/* một "máy": nạp code thật với trang giả */
function device(cloud,state){
  var W={addEventListener:function(){},GRAMMAR:[],KHOA:{}}, S=JSON.parse(JSON.stringify(state||{})), net={on:true};
  S=Object.assign({box:{},best:{},speak:{},wrote:{},days:{},log:[],exams:[],unit:1},S);
  var el={innerHTML:'',classList:{toggle:function(){}}};
  var firebase=cloud?{initializeApp:function(){},auth:Object.assign(function(){return {onAuthStateChanged:function(f){W._auth=f},getRedirectResult:function(){return Promise.resolve()}}},{}),
    firestore:Object.assign(function(){return {collection:function(){return {doc:function(){return REF}}},runTransaction:function(fn){
      if(!net.on)return Promise.reject({code:'unavailable network'});
      return fn({get:function(){return Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}})},set:function(r,v){cloud.doc=JSON.parse(JSON.stringify({state:v.state}));cloud.writes++}})}}},{FieldValue:{serverTimestamp:function(){return 0}}})}:null;
  var REF={get:function(){return net.on?Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}}):Promise.reject({code:'network'})}};
  W.FIREBASE_CONFIG=cloud?{}:null; W.firebase=firebase;
  new Function('window','Date',SRC['data-hsk1'])(W,FakeDate);
  var UNITS=W.HSK1_RAW.map(function(r,i){return {n:i+1,t:r[0],hz:r[1],words:r[2].trim().split('\n').map(function(l){var c=l.split('|');return {h:c[0],p:c[1],m:c[2],U:i+1}}),sents:[]}});
  UNITS.forEach(function(u){W.KHOA[u.n]={texts:[1],qs:[1]}});
  var A=W.App={S:S,UNITS:UNITS,ALLWORDS:[].concat.apply([],UNITS.map(function(u){return u.words})),ALLSENTS:[],save:function(){W.App.saved=JSON.parse(JSON.stringify(S));if(W.onAppSave)W.onAppSave()},
    $:function(){return null},$$:function(){return []},esc:String,ICON:{},toast:function(){},ago:String,KEY:'k',dayStr:function(d){return d.toISOString().slice(0,10)},renderStats:function(){},route:function(){},register:function(){},addTimer:function(t){return t},
    toneOf:function(){return 1},cleanup:function(){},onCleanup:function(){},srs:null};
  var doc={createElement:function(){return {classList:{toggle:function(){}},remove:function(){}}},addEventListener:function(){},body:{classList:el.classList},documentElement:{classList:el.classList},visibilityState:'visible'}, nav={platform:'test',onLine:true}, loc={hash:'#bai'}, timers=[];
  var run=function(k){new Function('window','document','navigator','location','firebase','Date','setTimeout','clearTimeout',SRC[k])(W,doc,nav,loc,firebase,FakeDate,function(f,ms){timers.push(f);return timers.length},function(i){if(i)timers[i-1]=null})};
  ['srs','lesson','lesson-vocab','sync'].forEach(run);
  return {A:A,S:S,net:net,login:function(){W._auth({uid:'u',email:''});return settle()},flush:function(){var t=timers.splice(0);t.forEach(function(f){if(f)f()});return settle()},w:function(h){return A.ALLWORDS.filter(function(x){return x.h===h})[0]},
    mark:function(n,h,k){tick(5000);var ok=null;A.lesson.mark(n,this.w(h),k,function(r){ok=r});return ok}};
}
function settle(){var p=Promise.resolve();for(var i=0;i<30;i++)p=p.then(function(){});return p}
var out=[], bad=0;
function ok(name,c,extra){out.push((c?'  đạt  ':'  LỖI  ')+name+(c||extra===undefined?'':' → '+JSON.stringify(extra)));if(!c)bad++}
var DAY=86400000;
function rv(st,iv,due,last){return {state:st,interval:iv,ease:2.5,repetitions:3,lapses:0,lastReviewedAt:last||clock-DAY,dueAt:clock+due*DAY,lastRating:'good',totalReviews:4}}
function tests(){
  var L,d,d2,c,p=Promise.resolve();
  /* --- vị trí và đánh dấu --- */
  d=device(); L=d.A.lesson;
  L.put(1,{st:'vocab',vi:3}); ok('Thoát giữa từ thứ 4: vị trí lưu là 3',d.A.saved.lesson[1].vi===3);
  var t0=d.S.lesson[1].t; tick(60000); L.put(1,{st:'vocab',vi:3}); ok('Chỉ mở lại, không đổi gì: không ghi thời điểm mới',d.S.lesson[1].t===t0);
  ok('Đánh dấu rồi thoát, chưa bấm tiếp: dấu đã lưu',d.mark(1,'你们',1)&&d.A.saved.lesson[1].mark['你们']===1&&!!d.A.saved.review['你们']);
  ok('Đã nhớ với từ mới: hẹn 1 ngày, không phải nhớ dài hạn',d.S.review['你们'].interval===1&&d.S.review['你们'].state==='review');
  d.mark(1,'您',2); ok('Cần ôn với từ mới: học lại',d.S.review['您'].state==='learning');
  var n1=d.S.review['您'].totalReviews; d.mark(1,'您',2); ok('Bấm lại cùng đánh giá: không ghi thêm lần ôn',d.S.review['您'].totalReviews===n1);
  ok('Chỉ xem từ: không vào SRS',!d.S.review['他']);
  /* --- SRS cũ --- */
  d=device(null,{schemaVersion:2,review:{'谢谢':rv('mastered',30,20),'再见':rv('review',8,5)}}); var before=JSON.stringify(d.S.review['谢谢']);
  d.mark(1,'谢谢',1); ok('Đã nhớ với từ đang nhớ dài hạn chưa đến hạn: giữ nguyên lịch',JSON.stringify(d.S.review['谢谢'])===before);
  d.mark(1,'再见',2); ok('Cần ôn với từ đang ôn: vào hàng ôn, giữ khoảng ôn',d.S.review['再见'].interval===8&&d.S.review['再见'].dueAt<=clock&&d.S.review['再见'].flagged===1);
  /* --- thứ tự các phần --- */
  d=device(); L=d.A.lesson; var st=function(){return L.stages(1).map(function(s){return s.k+':'+s.st}).join(' ')};
  ok('Bài mới: từ vựng mở, phần sau chưa đến lượt',/vocab:none khoa:lock/.test(st())&&/end:lock/.test(st()),st());
  L.skipStages(1,['vocab']); ok('Bỏ qua từ vựng: ghi bỏ qua (không phải hoàn thành), bài khóa đến lượt',/vocab:skip khoa:none/.test(st()),st());
  L.put(1,{vdone:5}); ok('Học lại phần đã bỏ qua: thành hoàn thành',/vocab:done/.test(st()),st());
  /* --- gộp hai máy --- */
  var m=d.A.mergeState;
  var r=m({lesson:{1:{st:'vocab',vi:9,seen:{a:1},mark:{a:1},mt:{a:50},t:50}}},{lesson:{1:{st:'vocab',vi:4,seen:{b:1},mark:{b:2},mt:{b:40},t:40}}}).lesson[1];
  ok('Hai máy đánh dấu từ khác nhau: giữ cả hai',r.mark.a===1&&r.mark.b===2&&r.seen.a&&r.seen.b&&r.vi===9,r);
  var x={lesson:{1:{st:'vocab',vi:9,seen:{},mark:{a:1},mt:{a:10},t:90}}}, y={lesson:{1:{st:'vocab',vi:4,seen:{},mark:{a:2},mt:{a:60},t:60}}};
  ok('Cùng một từ, dấu khác nhau: theo lần đánh dấu mới hơn của từ đó',m(x,y).lesson[1].mark.a===2&&m(y,x).lesson[1].mark.a===2,[m(x,y).lesson[1],m(y,x).lesson[1]]);
  ok('Gộp hai chiều cho cùng kết quả về dấu và vị trí',JSON.stringify(m(x,y).lesson)===JSON.stringify(m(y,x).lesson));
  ok('Bản cũ chưa có mt vẫn gộp được',m({lesson:{1:{mark:{a:1},t:5}}},{lesson:{1:{mark:{a:2},t:9}}}).lesson[1].mark.a===2);
  ok('Máy chưa có S.lesson: giữ của máy kia',!!m({},{lesson:{3:{vi:2,t:1}}}).lesson[3]);
  var f1={review:{w:Object.assign(rv('review',8,5,7),{flagged:1,dueAt:1})}}, f0={review:{w:rv('review',8,5,7)}};
  ok('Từ được đưa vào hàng ôn ở một máy không bị bản cũ của máy kia xóa',m(f0,f1).review.w.flagged===1&&m(f1,f0).review.w.flagged===1);
  ok('SRS: giữ lần ôn mới hơn',m({review:{w:rv('review',3,1,100)}},{review:{w:rv('mastered',30,9,50)}}).review.w.interval===3);
  /* --- đồng bộ qua mây giả --- */
  c={doc:null,writes:0}; d=device(c); d2=device(c,{review:{'谢谢':rv('mastered',30,20)},schemaVersion:2});
  return p.then(function(){return d.login()}).then(function(){return d2.login()}).then(function(){
    d.A.lesson.put(1,{vi:5}); d.mark(1,'你',1); d2.mark(1,'他',2); d2.mark(1,'她',1);
    return d.flush()}).then(function(){return d2.flush()}).then(function(){
    var s=c.doc.state; ok('Hai máy cùng mở, đẩy lần lượt: mây giữ dấu của cả hai',s.lesson[1].mark['你']===1&&s.lesson[1].mark['他']===2&&s.lesson[1].mark['她']===1,s.lesson[1].mark);
    ok('Mây giữ SRS cũ và SRS mới của cả hai máy',!!s.review['谢谢']&&!!s.review['你']&&!!s.review['她']&&s.review['谢谢'].interval===30);
    ok('Máy thứ hai nhận luôn phần của máy kia sau khi đẩy',d2.S.lesson[1].mark['你']===1);
    /* ngoại tuyến */
    d.net.on=false; d.mark(1,'我们',1); d2.mark(1,'我们',2); return d.flush()}).then(function(){
    ok('Máy ngoại tuyến: dữ liệu vẫn ở máy',d.S.lesson[1].mark['我们']===1&&d.A.saved.lesson[1].mark['我们']===1); return d2.flush()}).then(function(){
    d.net.on=true; d.A.lesson.put(1,{vi:7}); return d.flush()}).then(function(){
    var s=c.doc.state; ok('Có mạng lại: gộp, dấu mới hơn thắng, không mất dấu khác',s.lesson[1].mark['我们']===2&&s.lesson[1].mark['她']===1&&s.lesson[1].vi===7,s.lesson[1]);
    ok('Máy từng ngoại tuyến nhận dấu mới hơn',d.S.lesson[1].mark['我们']===2); return d2.flush()}).then(function(){
    ok('SRS cũ không mất sau mọi lượt đồng bộ',c.doc.state.review['谢谢'].interval===30&&d.S.review['谢谢'].interval===30&&d2.S.review['谢谢'].interval===30);
    ok('Từ có trong SRS không trùng, không thừa',Object.keys(c.doc.state.review).sort().join()===['我们','他','她','你','谢谢'].sort().join(),Object.keys(c.doc.state.review));
  });
}
var fin='';
var done=tests().then(function(){fin=out.join('\n')+'\n'+(bad?bad+' LỖI':'OK: '+out.length+' kiểm tra đều đạt.')},function(e){fin=out.join('\n')+'\nLỖI chạy: '+(e&&e.message)+' '+(e&&e.stack||'');bad++});
if(NODE)done.then(function(){console.log(fin);process.exit(bad?1:0)});
function run(){var t=0;while(!fin&&t++<200)$.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(.02));if(bad)throw new Error('\n'+fin);return fin||'không xong'}
