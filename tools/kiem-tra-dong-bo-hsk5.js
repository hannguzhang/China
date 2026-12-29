/* Kiểm tra đồng bộ hai máy với dữ liệu HSK 1 đến HSK 5 (bước 8 HSK 5, 25/12/2026): nạp code thật (srs, lesson, lesson-vocab, sync) với Firebase giả trong bộ nhớ.
   Chạy trên macOS:  osascript -l JavaScript tools/kiem-tra-dong-bo-hsk5.js
   Chạy bằng node :  node tools/kiem-tra-dong-bo-hsk5.js
   Không gọi mạng, không chạm dữ liệu thật. Khung "máy giả" chép từ tools/kiem-tra-dong-bo-hsk4.js, máy A học HSK 5, máy B học HSK 4.
   "Máy bản cũ" nạp code và dữ liệu của bản đang chạy trên mạng (thư mục ../China-repo, lúc viết chỉ có HSK 1–4) nếu thư mục đó có; không có thì bỏ qua phần đó và ghi rõ. */
var G=typeof globalThis!=='undefined'?globalThis:this, NODE=typeof require==='function'&&typeof process!=='undefined';
function read(p,opt){
  try{
    if(NODE)return require('fs').readFileSync(require('path').join(__dirname,'..',p),'utf8');
    ObjC.import('Foundation'); var args=$.NSProcessInfo.processInfo.arguments, self=ObjC.unwrap(args.objectAtIndex(args.count-1)), dir=self.indexOf('tools/')>=0?self.replace(/tools\/[^\/]*$/,''):'';
    var s=$.NSString.stringWithContentsOfFileEncodingError(dir+p,4,null); if(!s||s.isNil&&s.isNil())throw new Error('không đọc được '+p); return s.js;
  }catch(e){if(opt)return null;throw e}
}
var FILES=['data-hsk1','data-hsk2','data-hsk3','data-hsk4','data-hsk5','srs','lesson','lesson-vocab','sync'];
var SRC={}, OLD={}; FILES.forEach(function(f){SRC[f]=read('js/'+f+'.js')});
var HAS_OLD=true; FILES.filter(function(f){return f!=='data-hsk5'}).forEach(function(f){var s=read('../China-repo/js/'+f+'.js',true);if(s==null)HAS_OLD=false;OLD[f]=s});
var clock=1800000000000, RealDate=Date;
function FakeDate(){var a=Array.prototype.slice.call(arguments);return a.length?new (Function.prototype.bind.apply(RealDate,[null].concat(a)))():new RealDate(clock)}
FakeDate.now=function(){return clock}; FakeDate.prototype=RealDate.prototype;
var tick=function(ms){clock+=ms};
/* một "máy": nạp code thật với trang giả. old=true: code và dữ lieu của bản đang chạy (HSK 1–4) */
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
  ['data-hsk1','data-hsk2','data-hsk3','data-hsk4'].concat(old?[]:['data-hsk5']).forEach(function(f){new Function('window','Date',C[f])(W,FakeDate)});
  var mkU=function(raw,off,L){return raw.map(function(r,i){var n=off+i+1;return {n:n,k:i+1,L:L,t:r[0],hz:r[1],words:r[2].trim().split('\n').map(function(l){var c=l.split('|');var w={h:c[0].trim(),p:c[1].trim(),m:c[2].trim(),U:n};if(L>1)w.L=L;return w}),sents:[]}})};
  var n1=W.HSK1_RAW.length, n2=W.HSK2_RAW.length, n3=W.HSK3_RAW.length, n4=W.HSK4_RAW.length;
  var ALLU=mkU(W.HSK1_RAW,0,1).concat(mkU(W.HSK2_RAW,n1,2),mkU(W.HSK3_RAW,n1+n2,3),mkU(W.HSK4_RAW,n1+n2+n3,4),old?[]:mkU(W.HSK5_RAW,n1+n2+n3+n4,5));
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
  var c, a, b, old, H5, H4, H1, p=Promise.resolve();
  var t=device(); H5=t.A.ALL_UNITS.filter(function(u){return u.L===5}); H4=t.A.ALL_UNITS.filter(function(u){return u.L===4}); H1=t.A.ALL_UNITS.filter(function(u){return u.L===1});
  ok('Dữ liệu: HSK 1 bài 1–22, HSK 4 bài 51–90, HSK 5 bài 91–150 (đánh số toàn cục)',H1.length===22&&H4.length===40&&H5.length===60&&H5[0].n===91&&H5[59].n===150,[H1.length,H4.length,H5.length]);
  var dup=[]; H5.forEach(function(u){u.words.forEach(function(w){t.A.ALL_WORDS.forEach(function(x){if(x.h===w.h&&x!==w)dup.push(w.h+'@'+w.U+'/'+x.U)})})});
  ok('Khóa SRS là chữ Hán: từ HSK 5 không trùng từ HSK 1, HSK 4 hay từ HSK 5 bài khác',!dup.length,dup.slice(0,8));
  var X1=H5[0].words.map(function(w){return w.h}), X2=H5[1].words.map(function(w){return w.h}), Y1=H4[0].words.map(function(w){return w.h}), w1=H1[0].words.map(function(w){return w.h});
  c={doc:null,writes:0};
  /* máy A học HSK 5, máy B học HSK 4; cả hai đã có tiến độ HSK 1 chung từ trước */
  var common={schemaVersion:2,xp:100,review:{'谢谢':rv('mastered',30,20)},lesson:{1:{st:'end',vi:0,seen:{},mark:{},vdone:1,fin:1,t:10}},exams:[{d:'01/12/2026 09:00',l:15,r:16,s:155,mode:'hsk',max:200,pass:120}]};
  a=device(c,Object.assign(JSON.parse(JSON.stringify(common)),{level:5,unitBy:{1:5,4:52},unit:91}),'mayaa',5);
  b=device(c,Object.assign(JSON.parse(JSON.stringify(common)),{level:4,unitBy:{1:3},unit:51}),'maybb',4);
  return p.then(function(){return a.login()}).then(function(){return b.login()}).then(function(){
    ok('Máy A ở HSK 5 (bài 91–150), máy B ở HSK 4',a.A.LEVEL===5&&a.A.FIRST===91&&a.A.LASTN===150&&b.A.LEVEL===4,[a.A.LEVEL,a.A.FIRST,a.A.LASTN,b.A.LEVEL]);
    a.A.lesson.put(91,{vi:2}); a.mark(91,X1[0],1); a.mark(91,X1[1],2); a.mark(92,X2[0],1);
    a.S.exams=a.S.exams.concat({d:'13/12/2026 10:00',l:30,r:30,w:20,s:200,mode:'hsk5',lv:5,max:300,pass:180,parts:[1,2,3]});
    tick(1000); a.S.h2l={hk5:'h5hk-05',doc5:'h5doc-12',sd5:'h5sd-04',py:true,sp:{'h5sd-04':[0,2]},nw:{'换':1},at:{hk5:clock,doc5:clock,sd5:clock}}; a.A.save();
    b.A.lesson.put(51,{vi:4}); b.mark(51,Y1[2],1); b.mark(51,Y1[3],2);
    tick(1000); b.S.h2l={hk4:'h4hk-07',sd4:'h4sd-03',py:false,sp:{'h4sd-03':[1]},nw:{},at:{hk4:clock,sd4:clock}}; b.A.save();
    return a.flush()}).then(function(){return b.flush()}).then(function(){return a.login()}).then(function(){ /* A mở lại trang: kéo bản trên mây */
    var s=c.doc.state;
    ok('Mây giữ bài HSK 5 (91, 92) của máy A và bài HSK 4 (51) của máy B',!!s.lesson[91]&&s.lesson[91].mark[X1[0]]===1&&s.lesson[91].mark[X1[1]]===2&&!!s.lesson[92]&&s.lesson[51].mark[Y1[2]]===1,Object.keys(s.lesson));
    ok('Mây giữ lịch ôn từ HSK 5, HSK 4 và HSK 1, không mất từ cũ',!!s.review[X1[0]]&&!!s.review[X1[1]]&&!!s.review[X2[0]]&&!!s.review[Y1[2]]&&s.review['谢谢'].interval===30);
    ok('Hai máy nhận đủ tiến độ của nhau',!!b.S.lesson[91]&&!!b.S.review[X1[0]]&&a.S.lesson[51].mark[Y1[2]]===1&&!!a.S.review[Y1[3]]);
    ok('Cấp đang học theo từng máy: A vẫn HSK 5, B vẫn HSK 4',a.S.level===5&&b.S.level===4,[a.S.level,b.S.level]);
    ok('Bài đang học và bài nhớ theo cấp (unitBy) theo từng máy',a.S.unit===91&&b.S.unit===51&&a.S.unitBy[4]===52&&b.S.unitBy[1]===3,[a.S.unit,b.S.unit,a.S.unitBy,b.S.unitBy]);
    var h=s.h2l||{};
    ok('Luyện HSK 5 (hk5/doc5/sd5) của A và luyện HSK 4 (hk4/sd4) của B cùng có trên mây',h.hk5==='h5hk-05'&&h.doc5==='h5doc-12'&&h.sd5==='h5sd-04'&&h.hk4==='h4hk-07'&&h.sd4==='h4sd-03',h);
    ok('Câu shadowing đã luyện của hai cấp hợp lại; tùy chọn hiển thị (py) theo máy',JSON.stringify(h.sp['h5sd-04'])==='[0,2]'&&JSON.stringify(h.sp['h4sd-03'])==='[1]'&&a.S.h2l.py===true&&b.S.h2l.py===false);
    var ex=s.exams; ok('Lịch sử làm bài: giữ bài HSK 1 cũ và bài HSK 5 (lv 5), không trùng',ex.length===2&&ex.some(function(e){return e.mode==='hsk'&&!e.lv})&&ex.some(function(e){return e.lv===5}),ex.length);
    /* máy B chuyển sang HSK 5 (đổi cấp thì trang tải lại = nạp lại với dữ liệu đã lưu) */
    b=device(c,Object.assign(JSON.parse(JSON.stringify(b.A.saved)),{level:5}),'maybb',5); return b.login()}).then(function(){
    ok('Máy B đổi sang HSK 5: vẫn đủ tiến độ của năm cấp và vị trí luyện HSK 5 của A',b.A.LEVEL===5&&!!b.S.lesson[91]&&b.S.lesson[51].mark[Y1[2]]===1&&b.S.lesson[1].vdone===1&&b.S.h2l.sd5==='h5sd-04');
    tick(60000); b.mark(91,X1[2],2); tick(60000); a.mark(91,X1[2],1);
    tick(1000); b.S.h2l.sd5='h5sd-09'; b.S.h2l.at.sd5=clock; b.A.save();
    return b.flush()}).then(function(){return a.flush()}).then(function(){return b.login()}).then(function(){return a.login()}).then(function(){
    ok('Cùng một từ HSK 5 chấm ở hai máy: lần mới hơn thắng ở cả mây và hai máy',c.doc.state.lesson[91].mark[X1[2]]===1&&b.S.lesson[91].mark[X1[2]]===1&&c.doc.state.review[X1[2]].lastReviewedAt===a.S.review[X1[2]].lastReviewedAt);
    ok('Bài shadowing HSK 5 đang học: máy có lần học gần hơn thắng (h5sd-09 của B)',c.doc.state.h2l.sd5==='h5sd-09'&&a.S.h2l.sd5==='h5sd-09',[c.doc.state.h2l.sd5,a.S.h2l.sd5]);
    /* máy B mất mạng khi học HSK 5, có mạng lại */
    b.net.on=false; b.mark(92,X2[1],1); return b.flush()}).then(function(){
    ok('Ngoại tuyến: tiến độ HSK 5 vẫn lưu ở máy',b.A.saved.lesson[92].mark[X2[1]]===1); b.net.on=true; return b.hide()}).then(function(){
    ok('Có mạng lại: gửi lên, không mất dấu HSK 5 của máy kia',c.doc.state.lesson[92].mark[X2[1]]===1&&c.doc.state.lesson[92].mark[X2[0]]===1);
    if(!HAS_OLD){out.push('  BỎ QUA  máy bản cũ: không thấy ../China-repo/js (bản đang chạy)');return}
    /* máy chạy bản đang có trên mạng (chỉ HSK 1–4, sync.js chưa biết hk5/doc5/sd5), lưu sẵn level 5 vì từng mở bản mới rồi trình duyệt nạp lại bản cũ */
    old=device(c,{schemaVersion:2,xp:90,level:5,unitBy:{5:100},unit:100,review:{'谢谢':rv('mastered',30,20)},lesson:{1:{st:'end',vi:0,seen:{},mark:{},vdone:1,fin:1,t:10}},exams:[]},'maycu',null,true);
    return old.login().then(function(){
      var s=c.doc.state;
      ok('Máy bản cũ có level 5 trong máy: tự về HSK 1, không lỗi',old.A.LEVEL===1&&old.A.FIRST===1,[old.A.LEVEL]);
      ok('Máy bản cũ đăng nhập: không xóa bài HSK 5, lịch ôn HSK 5, bài làm HSK 5, vị trí luyện HSK 5',!!s.lesson[91]&&!!s.lesson[92]&&!!s.review[X1[0]]&&s.exams.some(function(e){return e.lv===5})&&s.h2l.hk5==='h5hk-05'&&s.h2l.sd5==='h5sd-09');
      old.mark(1,w1[5],1); return old.flush()}).then(function(){return a.login()}).then(function(){
      ok('Máy bản cũ học tiếp HSK 1: máy HSK 5 nhận được, vẫn ở HSK 5',a.S.lesson[1].mark[w1[5]]===1&&a.S.level===5&&a.A.LEVEL===5);
      ok('Sau khi máy bản cũ ghi lên mây: lịch ôn và dấu HSK 5 trên mây còn nguyên',c.doc.state.lesson[91].mark[X1[0]]===1&&!!c.doc.state.review[X2[0]]&&c.doc.state.lesson[92].mark[X2[1]]===1);
      ok('Cấp của máy bản cũ không đè cấp HSK 5 của máy A',a.S.level===5&&b.S.level===5);
    });
  }).then(function(){
    /* gộp lặp lại không đổi kết quả */
    var M=a.A.mergeState, s=c.doc.state, once=M(a.S,s), twice=M(once,s);
    ok('Gộp lặp lại cho cùng kết quả (không cộng dồn, không nhân bản)',JSON.stringify(once)===JSON.stringify(twice));
    /* máy mới tinh đăng nhập */
    var fresh=device(c,{level:1,unitBy:{}},'maymoi',1); a.y=fresh; return fresh.login()}).then(function(){
    var f=a.y.S; ok('Máy mới tinh đăng nhập: nhận đủ bài, lịch ôn, lịch sử của năm cấp; cấp của máy mới là HSK 1 (mặc định)',!!f.lesson[91]&&!!f.lesson[51]&&!!f.lesson[1]&&!!f.review[X1[0]]&&f.exams.length===2&&f.level===1&&f.h2l.hk5==='h5hk-05');
    /* tải lại trang = đọc lại dữ liệu đã lưu */
    var re=device(null,a.A.saved,'mayaa',5), n=re.A.lesson.get(91); ok('Tải lại máy A: bài 91 đúng vị trí và dấu, vẫn ở HSK 5',n.vi===2&&n.mark[X1[0]]===1&&re.S.level===5&&re.A.LEVEL===5);
  });
}
var fin='';
var done=tests().then(function(){fin=out.join('\n')+'\n'+(bad?bad+' LỖI':'OK: '+out.filter(function(l){return /đạt/.test(l)}).length+' kiểm tra đều đạt.')},function(e){fin=out.join('\n')+'\nLỖI chạy: '+(e&&e.message)+' '+(e&&e.stack||'');bad++});
if(NODE)done.then(function(){console.log(fin);process.exit(bad?1:0)});
function run(){var t=0;while(!fin&&t++<200)$.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(.02));if(bad)throw new Error('\n'+fin);return fin||'không xong'}
