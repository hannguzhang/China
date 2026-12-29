/* Kiểm tra lưu tiến độ dạng nén lên mây (29/12/2026): code thật của js/sync.js với Firebase giả có đúng hai giới hạn của Firestore: 1 MiB và 40.000 mục chỉ mục mỗi tài liệu.
   Chạy trên macOS:  osascript -l JavaScript tools/kiem-tra-dong-bo-nen.js     Chạy bằng node:  node tools/kiem-tra-dong-bo-nen.js
   Không gọi mạng, không chạm dữ liệu thật. Khung "máy giả" chép từ tools/kiem-tra-dong-bo-hsk6.js.
   "Máy bản cũ" là js trong ../China-repo; khi bản trên mạng đã có dạng nén thì phần đó tự bỏ qua. */
/* cách tính theo tài liệu Firestore: chuỗi = số byte UTF-8 + 1, số 8, đúng/sai và rỗng 1, tên trường = byte + 1; mỗi trường 2 mục chỉ mục, mỗi phần tử mảng 1 mục */
function u8(s){var n=0;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);n+=c<128?1:c<2048?2:(c>=0xd800&&c<0xe000)?2:3}return n+1}
function cost(o){var size=0,index=0;(function f(v){if(v===null||typeof v==='boolean')size+=1;else if(typeof v==='number')size+=8;else if(typeof v==='string')size+=u8(v);
  else if(Array.isArray(v))v.forEach(function(x){index+=1;f(x)});else Object.keys(v).forEach(function(k){size+=u8(k);index+=2;f(v[k])})})(o);return {size:size,index:index}}
var G=typeof globalThis!=='undefined'?globalThis:this, NODE=typeof require==='function'&&typeof process!=='undefined';
function read(p,opt){
  try{
    if(NODE)return require('fs').readFileSync(require('path').join(__dirname,'..',p),'utf8');
    ObjC.import('Foundation'); var args=$.NSProcessInfo.processInfo.arguments, self=ObjC.unwrap(args.objectAtIndex(args.count-1)), dir=self.indexOf('tools/')>=0?self.replace(/tools\/[^\/]*$/,''):'';
    var s=$.NSString.stringWithContentsOfFileEncodingError(dir+p,4,null); if(!s||s.isNil&&s.isNil())throw new Error('không đọc được '+p); return s.js;
  }catch(e){if(opt)return null;throw e}
}
var FILES=['data-hsk1','data-hsk2','data-hsk3','data-hsk4','data-hsk5','data-hsk6','srs','lesson','lesson-vocab','sync'];
var SRC={}, OLD={}; FILES.forEach(function(f){SRC[f]=read('js/'+f+'.js')});
var HAS_OLD=true; FILES.filter(function(f){return f!=='data-hsk5'&&f!=='data-hsk6'}).forEach(function(f){var s=read('../China-repo/js/'+f+'.js',true);if(s==null)HAS_OLD=false;OLD[f]=s});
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
      return fn({get:function(){return Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}})},set:function(r,v){var d=JSON.parse(JSON.stringify(v)), k=cost(d); cloud.cost=k; if(k.size>1048576||k.index>40000)throw {code:'invalid-argument',message:'vượt giới hạn'}; cloud.doc=d; cloud.writes++}})}}},{FieldValue:{serverTimestamp:function(){return 0}}})}:null;
  var REF={get:function(){return net.on?Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}}):Promise.reject({code:'network'})}};
  W.FIREBASE_CONFIG=cloud?{}:null; W.firebase=firebase;
  ['data-hsk1','data-hsk2','data-hsk3','data-hsk4'].concat(old?[]:['data-hsk5','data-hsk6']).forEach(function(f){new Function('window','Date',C[f])(W,FakeDate)});
  var mkU=function(raw,off,L){return raw.map(function(r,i){var n=off+i+1;return {n:n,k:i+1,L:L,t:r[0],hz:r[1],words:r[2].trim().split('\n').map(function(l){var c=l.split('|');var w={h:c[0].trim(),p:c[1].trim(),m:c[2].trim(),U:n};if(L>1)w.L=L;return w}),sents:[]}})};
  var n1=W.HSK1_RAW.length, n2=W.HSK2_RAW.length, n3=W.HSK3_RAW.length, n4=W.HSK4_RAW.length, n5=old?0:W.HSK5_RAW.length;
  var ALLU=mkU(W.HSK1_RAW,0,1).concat(mkU(W.HSK2_RAW,n1,2),mkU(W.HSK3_RAW,n1+n2,3),mkU(W.HSK4_RAW,n1+n2+n3,4),old?[]:mkU(W.HSK5_RAW,n1+n2+n3+n4,5),old?[]:mkU(W.HSK6_RAW,n1+n2+n3+n4+n5,6));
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
function rv(st,iv,due,last){return {state:st,interval:iv,ease:2.5,repetitions:3,lapses:0,lastReviewedAt:last||clock-DAY,dueAt:clock+due*DAY,lastRating:'good',totalReviews:4}}/* tiến độ giả: học n từ đầu tiên của mọi cấp, số liệu lộn xộn như thật (không lặp đều, để không nén đẹp hơn thực tế) */
function big(t,n){
  var seed=7,rnd=function(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}, s={schemaVersion:2,xp:n*20,box:{},best:{},speak:{},wrote:{},review:{},lesson:{},days:{},log:[],exams:[],level:1,unitBy:{},unit:1};
  t.A.ALL_WORDS.slice(0,n).forEach(function(w){var last=clock-Math.floor(rnd()*300*DAY), iv=Math.floor(rnd()*200);
    s.box[w.h]=1+Math.floor(rnd()*5); s.speak[w.h]=Math.floor(rnd()*100); if(rnd()<.6)s.wrote[w.h]=1;
    s.review[w.h]={state:['learning','review','mastered'][Math.floor(rnd()*3)],interval:iv,ease:Math.round((1.3+rnd()*1.5)*100)/100,repetitions:Math.floor(rnd()*9),lapses:Math.floor(rnd()*4),lastReviewedAt:last,dueAt:last+iv*DAY,lastRating:['again','hard','good','easy'][Math.floor(rnd()*4)],totalReviews:1+Math.floor(rnd()*20)};
    var l=s.lesson[w.U]=s.lesson[w.U]||{st:'end',vi:3,seen:{},mark:{},mt:{},vdone:1,fin:last,t:last}; l.seen[w.h]=1; l.mark[w.h]=1+Math.floor(rnd()*2); l.mt[w.h]=last});
  for(var i=0;i<500;i++)s.log.push({t:clock-Math.floor(rnd()*300*DAY),a:'Ôn flashcard '+Math.floor(rnd()*40)+' từ',xp:Math.floor(rnd()*50)}); s.log.sort(function(a,b){return a.t-b.t});
  for(i=0;i<365;i++)s.days[new RealDate(clock-i*DAY).toISOString().slice(0,10)]={xp:Math.floor(rnd()*300),min:20,b:0,dv:{mayaa:20},k0:0,k:0};
  return s;
}
function tests(){
  var c,a,b,old,H,p=Promise.resolve(), t=device(), P=t.A.syncPack, U=t.A.syncUnpack, all=t.A.ALL_WORDS.length;
  H=t.A.ALL_WORDS.map(function(w){return w.h});
  ['','a','aaaaaaa','abababab','你好','{"名":"Tiến độ 🎉"}','\u0000\uffff\ud800'].forEach(function(s,i){ok('Nén rồi giải nén ra đúng như cũ (mẫu '+(i+1)+')',U(P(s))===s)});
  var r='',sd=3; for(var i=0;i<400000;i++){sd=(sd*1103515245+12345)%2147483648;r+=String.fromCharCode(sd>>>15)} ok('Chuỗi 400.000 ký tự ngẫu nhiên (đầy bảng cụm từ): đúng như cũ',U(P(r))===r);
  var throws=function(z){try{U(z);return false}catch(e){return true}}, z=P('{"a":1,"b":[1,2,3],"a2":1}');
  ok('Dữ liệu bị cắt, bị sửa hoặc phiên bản lạ: báo lỗi, không trả về rác',throws(z.slice(0,-3))&&throws(z.slice(0,-1))&&throws('2'+z.slice(1))&&throws('abc')&&throws(z.slice(0,8)+'*'+z.slice(9)));
  var full=big(t,all), js=JSON.stringify(full), t0=RealDate.now(), zz=P(js), t1=RealDate.now(), back=U(zz), t2=RealDate.now();
  out.push('  số liệu  '+all+' từ: gốc '+Math.round(js.length/1024)+' K ký tự, nén '+Math.round(zz.length/1024)+' KB; nén '+(t1-t0)+' ms, giải nén '+(t2-t1)+' ms; dạng cũ '+JSON.stringify(cost({state:full})));
  ok('Đủ '+all+' từ của sáu cấp: đúng như cũ và dưới 1 MiB',back===js&&zz.length<1000000,zz.length);
  c={doc:null,writes:0}; a=device(c,full,'mayaa',1);
  return p.then(function(){return a.login()}).then(function(){
    ok('Học hết sáu cấp: lưu lên mây được, còn xa hai giới hạn',c.writes>0&&a.A.SY.status==='ok'&&c.cost.index<100,[c.writes,a.A.SY.status,c.cost]);
    out.push('  số liệu  tài liệu trên mây: '+JSON.stringify(c.cost));
    b=device(c,{level:6,unitBy:{}},'maybb',6); return b.login()}).then(function(){
    ok('Máy mới đăng nhập: nhận đủ '+all+' lịch ôn, giữ cấp của mình',Object.keys(b.S.review).length===all&&b.S.level===6,Object.keys(b.S.review).length);
    b.mark(151,b.A.UNITS[0].words[0].h,1); return b.flush()}).then(function(){a.mark(1,H[3],2);return a.flush()}).then(function(){return b.login()}).then(function(){
    var h=b.A.UNITS[0].words[0].h; ok('Hai máy học tiếp: mỗi máy nhận phần của máy kia',a.S.lesson[151].mark[h]===b.S.lesson[151].mark[h]&&b.S.lesson[1].mark[H[3]]===2);
    /* z hỏng */
    var good=c.doc, w=c.writes; c.doc=Object.assign({},good,{z:good.z.slice(0,-7)}); a.mark(1,H[4],1);
    return a.flush().then(function(){return a.login()}).then(function(){
      ok('Bản trên mây hỏng: báo lỗi, không ghi đè, dữ liệu máy còn nguyên',c.writes===w&&a.A.SY.status==='error'&&Object.keys(a.S.review).length===all,[c.writes-w,a.A.SY.status,a.A.SY.err]);
      c.doc=good; return a.login()}).then(function(){ok('Bản trên mây đọc lại được: tự gửi tiếp',a.A.SY.status==='ok'&&c.writes>w)})}).then(function(){
    /* tài liệu do bản cũ ghi (chỉ có state) */
    c={doc:{state:JSON.parse(JSON.stringify(big(t,300)))},writes:0}; a=device(c,{level:1,unitBy:{}},'mayaa',1); return a.login()}).then(function(){
    ok('Mây còn dạng cũ: đọc đủ 300 từ, rồi lưu lại bằng dạng mới',Object.keys(a.S.review).length===300&&!!c.doc.z&&Object.keys(JSON.parse(U(c.doc.z)).review).length===300);
    ok('Tiến độ còn nhỏ: ghi kèm dạng cũ, nội dung giống bản nén',!!c.doc.state&&JSON.stringify(c.doc.state)===U(c.doc.z)&&c.cost.index<40000,c.cost);
    var worst=[0,'']; [300,500,700,900,1100,1400,2060,3000,all].forEach(function(n){var q={doc:null,writes:0},d=device(q,big(t,n),'mayqq',1);worst.push([n,q,d])});
    return worst.slice(2).reduce(function(pr,x){return pr.then(function(){return x[2].login()})},Promise.resolve()).then(function(){
      ok('Mọi mức từ 300 đến '+all+' từ: lần ghi nào cũng dưới hai giới hạn',worst.slice(2).every(function(x){return x[1].writes>0&&x[2].A.SY.status==='ok'}),worst.slice(2).map(function(x){return [x[0],x[1].cost]}));
      out.push('  số liệu  '+worst.slice(2).map(function(x){return x[0]+' từ: '+Math.round(x[1].cost.size/1024)+' KB, '+x[1].cost.index+' mục'+(x[1].doc&&x[1].doc.state?' (kèm dạng cũ)':'')}).join('; '))})}).then(function(){
    if(!HAS_OLD||/syncPack/.test(OLD.sync)){out.push('  BỎ QUA  máy bản cũ: ../China-repo không có, hoặc đã là bản có dạng nén');return}
    /* máy mở bản web cũ, tiến độ nhỏ */
    old=device(c,{level:1,unitBy:{}},'maycu',1,true); return old.login().then(function(){
      ok('Máy bản cũ, tiến độ nhỏ: đọc được mây, không mất từ nào',Object.keys(old.S.review).length===300&&Object.keys(c.doc.state.review).length===300);
      old.mark(1,H[5],1); return old.flush()}).then(function(){return a.login()}).then(function(){
      ok('Máy bản cũ học thêm: máy mới nhận được và lưu lại dạng nén',a.S.lesson[1].mark[H[5]]===1&&!!c.doc.z);
      /* tiến độ lớn: bản cũ không đọc được z nên ghi đè bằng phần của nó */
      c={doc:null,writes:0}; a=device(c,big(t,2060),'mayaa',1); return a.login()}).then(function(){
      ok('2.060 từ (hết HSK 4): bản mới lưu được',c.writes>0&&!c.doc.state);
      old=device(c,{level:1,unitBy:{},review:{'谢谢':rv('mastered',30,20)}},'maycu',1,true); return old.login()}).then(function(){
      ok('Máy bản cũ gặp bản nén: chạy bình thường, dữ liệu của nó không bị lẫn rác',!old.S[0]&&!!old.S.review['谢谢']&&old.A.SY.status==='ok');
      return a.login()}).then(function(){
      ok('Máy bản cũ đã ghi đè mây: máy mới gửi lại đủ 2.060 từ ngay lần mở sau',Object.keys(JSON.parse(U(c.doc.z)).review).length===2060);
      /* bản cũ với tiến độ lớn: tái hiện lỗi gốc */
      var q={doc:null,writes:0}, o2=device(q,big(t,2060),'maycu',1,true); return o2.login().then(function(){ok('Tái hiện lỗi gốc: bản cũ với 2.060 từ bị từ chối vì quá 40.000 mục',q.writes===0&&o2.A.SY.status==='error'&&q.cost.index>40000,q.cost)})})});
}
var fin='';
var done=tests().then(function(){fin=out.join('\n')+'\n'+(bad?bad+' LỖI':'OK: '+out.filter(function(l){return /đạt/.test(l)}).length+' kiểm tra đều đạt.')},function(e){fin=out.join('\n')+'\nLỖI chạy: '+(e&&e.message)+' '+(e&&e.stack||'');bad++});
if(NODE)done.then(function(){console.log(fin);process.exit(bad?1:0)});
function run(){var t=0;while(!fin&&t++<200)$.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(.02));if(bad)throw new Error('\n'+fin);return fin||'không xong'}
