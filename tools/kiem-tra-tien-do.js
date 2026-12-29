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
function device(cloud,state,dev){
  var W={addEventListener:function(){},GRAMMAR:[],localStorage:{getItem:function(){return dev||null},setItem:function(){}},KHOA:{}}, S=JSON.parse(JSON.stringify(state||{})), net={on:true};
  S=Object.assign({box:{},best:{},speak:{},wrote:{},days:{},log:[],exams:[],unit:1},S);
  var el={innerHTML:'',classList:{toggle:function(){}}};
  var firebase=cloud?{initializeApp:function(){},auth:Object.assign(function(){return {onAuthStateChanged:function(f){W._auth=f},getRedirectResult:function(){return Promise.resolve()}}},{}),
    firestore:Object.assign(function(){return {collection:function(){return {doc:function(){return REF}}},runTransaction:function(fn){
      if(!net.on)return Promise.reject({code:'unavailable network'});
      return fn({get:function(){return Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}})},set:function(r,v){cloud.doc=JSON.parse(JSON.stringify({state:v.state}));cloud.writes++;if(hook){var h=hook;hook=null;h()}}})}}},{FieldValue:{serverTimestamp:function(){return 0}}})}:null;
  var hook=null;
  var REF={get:function(){return net.on?Promise.resolve({exists:!!cloud.doc,data:function(){return JSON.parse(JSON.stringify(cloud.doc))}}):Promise.reject({code:'network'})}};
  W.FIREBASE_CONFIG=cloud?{}:null; W.firebase=firebase;
  new Function('window','Date',SRC['data-hsk1'])(W,FakeDate);
  var UNITS=W.HSK1_RAW.map(function(r,i){return {n:i+1,k:i+1,L:1,t:r[0],hz:r[1],words:r[2].trim().split('\n').map(function(l){var c=l.split('|');return {h:c[0],p:c[1],m:c[2],U:i+1}}),sents:[]}});
  UNITS.forEach(function(u){W.KHOA[u.n]={texts:[{id:'b'+u.n+'-k1',qs:[1]}]}});
  var A=W.App={S:S,UNITS:UNITS,ALLWORDS:[].concat.apply([],UNITS.map(function(u){return u.words})),ALLSENTS:[],save:function(){W.App.saved=JSON.parse(JSON.stringify(S));if(W.onAppSave)W.onAppSave()},
    $:function(){return null},$$:function(){return []},esc:String,ICON:{},toast:function(m){W.toasted=m},gram:{forUnit:function(n){return n===2?[]:[{g:{t:'g1',q:[1]}},{g:{t:'g2',q:[1]}}]}},ago:String,KEY:'k',dayStr:function(d){return d.toISOString().slice(0,10)},renderStats:function(){},route:function(){},register:function(k,f){W.routes=W.routes||{};W.routes[k]=f},setMain:function(){},addTimer:function(t){return t},
    cleanup:function(){},onCleanup:function(){},srs:null};
  /* các hàm cấp độ của core.js (bước 1a của HSK 2), ở đây chỉ có HSK 1: bài 1–22 */
  var inL=function(n){return +n>=1&&+n<=UNITS.length};
  Object.assign(A,{LEVEL:1,ALL_UNITS:UNITS,ALL_WORDS:A.ALLWORDS,KNOWN_WORDS:A.ALLWORDS,FIRST:1,LASTN:UNITS.length,
    uOf:function(n){return UNITS[+n-1]},inLevel:inL,clampU:function(n){return inL(n)?+n:1},bn:function(n){return n},
    bTag:function(n){return 'Bài '+n},hasLevel:function(L){return L===1},levelName:function(L){return 'HSK '+L}});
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
  /* --- vòng 3: khóa thứ tự (lớp điều khiển thật; màn hình thật ở tools/kiem-tra-trinh-duyet.js) --- */
  function G(n){d=device();L=d.A.lesson;return n||1}
  var sof=function(n,k){return L.stages(n).filter(function(s){return s.k===k})[0].st};
  G(); ok('V3-1 Chưa học từ vựng: openStage bài khóa bị đưa về từ vựng',L.openStage(1,'khoa')==='vocab'&&L.get(1).st==='vocab'&&sof(1,'khoa')==='lock');
  ['gram','prac','game','listen','speak','final','end'].forEach(function(k){ok('V3-1 Bài mới: openStage '+k+' bị đưa về từ vựng',L.openStage(1,k)==='vocab',k)});
  ok('V3-1 Trạng thái lưu sẵn st=gram / end (máy cũ, máy khác) cũng bị chặn',L.guard(1,'gram')==='vocab'&&L.guard(1,'end')==='vocab'&&L.guard(1,'prac')==='vocab');
  L.aim(1,'gram'); ok('V3-1 Nút trang chủ không đi tắt được',L.get(1).st==='vocab');
  L.put(1,{vdone:1}); ok('V3-2 Học xong từ vựng: mở được bài khóa',L.allowed(1,'khoa')&&L.openStage(1,'khoa')==='khoa'&&sof(1,'khoa')==='none');
  ok('V3-3 Chưa xong bài khóa: không mở được ngữ pháp',!L.allowed(1,'gram')&&L.openStage(1,'gram')==='khoa'&&sof(1,'gram')==='lock');
  L.put(1,{gi:1}); ok('V3-3 Ngữ pháp học dở nhưng bài khóa chưa xong: hiện khóa, không phải Đang học',sof(1,'gram')==='lock');
  d.S.done={'khoa-1':1}; ok('V3-5 Chưa xong ngữ pháp: không tổng kết, không vào luyện tập',!L.allowed(1,'end')&&L.openStage(1,'end')==='gram'&&L.openStage(1,'prac')==='gram'&&sof(1,'end')==='lock');
  L.put(1,{fin:9}); ok('V3-5 Từng xem tổng kết mà phần bắt buộc chưa xong: vẫn khóa',sof(1,'end')==='lock'&&!L.allowed(1,'end')); L.put(1,{fin:0});
  d.S.done['gram-1']=1; ok('V3-6 Xong phần bắt buộc: mở được tổng kết, không cần làm game và nghe',L.allowed(1,'end')&&L.openStage(1,'end')==='end'&&L.completed(1)&&sof(1,'game')==='none');
  ok('V3-6 Phần đã hoàn thành mở lại được',L.openStage(1,'vocab')==='vocab'&&L.openStage(1,'khoa')==='khoa'&&L.openStage(1,'gram')==='gram');
  G(); L.put(1,{vdone:1}); L.skipStages(1,['khoa']);
  ok('V3-4 Bỏ qua bài khóa: trạng thái skip, khác done; ngữ pháp đến lượt',sof(1,'khoa')==='skip'&&sof(1,'gram')==='none'&&!d.S.done);
  L.skipStages(1,['gram']); ok('V3-4 Bỏ qua từng phần: tổng kết mở nhưng bài không tính hoàn thành',L.allowed(1,'end')&&L.finished(1)&&!L.completed(1));
  G(); d.S.done={'khoa-1':1}; ok('Bài khóa đã xong (học tự do) mở lại được dù từ vựng chưa xong',L.allowed(1,'khoa')&&!L.allowed(1,'gram'));
  d.S.done={'match-1':1,'speed-1':1}; ok('Trò chơi đã xong (2 trò) mở lại được, tổng kết thì không',L.allowed(1,'game')&&!L.allowed(1,'end'));
  G(); ok('Bài không có ngữ pháp: st=gram còn sót không làm kẹt',L.guard(2,'gram')==='vocab'&&(L.put(2,{vdone:1}),d.S.done={'khoa-2':1},L.guard(2,'gram')==='prac'));
  /* --- vòng 3: đưa từ vào ôn tập --- */
  var now=clock, keep=['state','interval','ease','lapses','repetitions','lastReviewedAt','totalReviews'], pick=function(c){return JSON.stringify(keep.map(function(k){return c[k]}))};
  d=device(null,{schemaVersion:2,review:{'再见':rv('review',8,5),'谢谢':rv('mastered',30,20),'请':rv('review',3,-1),'老师':{state:'learning',interval:0,ease:2.5,repetitions:0,lapses:0,lastReviewedAt:clock-60000,dueAt:clock+540000,lastRating:'again',totalReviews:1}},lesson:{}}); L=d.A.lesson;
  var w=function(h){return d.w(h)}, R=d.A.srs, b4={}; ['再见','谢谢','请','老师'].forEach(function(h){b4[h]=pick(d.S.review[h])});
  var due0=R.counts().dueTotal, res=L.addReview(1,['你们','再见','谢谢','请','老师'].map(w));
  ok('Ôn-1 Từ mới: vào học lại',d.S.review['你们'].state==='learning'&&d.S.review['你们'].totalReviews===1&&res.learn===1,res);
  ok('Ôn-2 Từ đang học: giữ nguyên hẹn, không ghi thêm lần ôn',pick(d.S.review['老师'])===b4['老师']&&d.S.review['老师'].dueAt===now+540000&&res.learning===1);
  ok('Ôn-3 Từ có lịch, chưa đến hạn: vào hàng ôn ngay',R.isDue(R.status('再见'))&&R.isDue(R.status('谢谢'))&&res.queued===2,res);
  ok('V3-9 Từ đã có SRS vào ôn: khoảng ôn, độ dễ, số lần quên, mức nhớ không đổi',pick(d.S.review['再见'])===b4['再见']&&pick(d.S.review['谢谢'])===b4['谢谢']);
  ok('Ôn-4 Từ đã đến hạn: không đổi gì',pick(d.S.review['请'])===b4['请']&&res.due===1&&!d.S.review['请'].flagged);
  ok('Ôn-5 Thống kê theo lịch tăng đúng 2 từ, hàng đợi có đủ và không trùng',R.counts().dueTotal===due0+2&&(function(q){return q.filter(function(h){return h==='再见'}).length===1})(R.queue('all').items.map(function(x){return x.w.h})),R.counts());
  var snap=JSON.stringify(d.S.review); tick(5000); var r2=L.addReview(1,['再见','谢谢','请'].map(w));
  ok('Ôn-6 Bấm lại lần nữa: không đổi lịch, không tạo mục trùng',JSON.stringify(d.S.review)===snap&&r2.queued===0&&r2.due===3,r2);
  ok('Ôn-7 Đánh dấu hiện đúng: cả 5 từ là cần ôn',['你们','再见','谢谢','请','老师'].every(function(h){return d.S.lesson[1].mark[h]===2}));
  d.mark(1,'谢谢',1); ok('Ôn-8 Vừa tự đưa vào rồi bấm Đã nhớ: không được tăng khoảng ôn sớm',pick(d.S.review['谢谢'])===b4['谢谢']&&d.S.lesson[1].mark['谢谢']===1);
  /* --- vòng 3: số phút --- */
  var M=d.A.mergeState, day=function(x){return {days:{'2027-01-15':x}}}, get=function(x){return x.days['2027-01-15']}, add=function(r,dev,n){for(var i=0;i<n;i++)d.A.addMin(r,dev);return r};
  var a1=add({xp:0,min:0,k0:0,k:0},'mayaa',10), b1=add({xp:0,min:0,k0:0,k:0},'maybb',15), ab=get(M(day(a1),day(b1)));
  ok('Phút: hai máy học 10 và 15 phút cùng ngày → 25',ab.min===25&&get(M(day(b1),day(a1))).min===25,ab);
  ok('Phút: gộp lại nhiều lần vẫn 25',get(M(day(ab),day(M(day(a1),day(ab)).days['2027-01-15']))).min===25);
  var a2=add(JSON.parse(JSON.stringify(ab)),'mayaa',5); ok('Phút: học tiếp 5 phút rồi gộp với bản cũ → 30',get(M(day(ab),day(a2))).min===30&&get(M(day(a2),day(b1))).min===30);
  ok('Phút: hai bản dữ liệu cũ giữ như trước (lớn hơn)',get(M(day({min:20}),day({min:12}))).min===20&&!get(M(day({min:20}),day({min:12}))).dv);
  var o1=add({min:20,xp:0},'mayaa',3), o2=add({min:20,xp:0},'maybb',4); ok('Phút: đang có 20 phút cũ, mỗi máy học thêm 3 và 4 → 27',get(M(day(o1),day(o2))).min===27,get(M(day(o1),day(o2))));
  ok('Phút: máy còn bản cũ làm mất dv → không cộng trùng',get(M(day(ab),day({min:25,xp:0,k:0,k0:0}))).min===25);
  ok('Phút: máy còn bản cũ học thêm 5 phút → 30',get(M(day(ab),day({min:30,xp:0,k:0,k0:0}))).min===30);
  ok('Phút: bản cũ đọc được (min là tổng)',ab.min===Object.keys(ab.dv).reduce(function(s,k){return s+ab.dv[k]},0)+(ab.b||0));
  /* --- vòng 3: xung đột SRS / dấu --- */
  var base=rv('review',8,5,100), fl=Object.assign({},base,{dueAt:500,flagged:1,flaggedAt:500}), rated=Object.assign({},base,{lastReviewedAt:300,interval:16,dueAt:9e12,totalReviews:5});
  var mc=function(x,y){return M({review:{w:x}},{review:{w:y}}).review.w};
  ok('SRS: ôn lúc 300 ở máy A, đưa vào hàng ôn lúc 500 ở máy B → giữ khoảng ôn mới và vẫn ở hàng ôn',[mc(fl,rated),mc(rated,fl)].every(function(x){return x.interval===16&&x.dueAt===500&&x.flagged===1}));
  var later=Object.assign({},rated,{lastReviewedAt:700}); ok('SRS: ôn lúc 700, sau khi đưa vào hàng ôn lúc 500 → lần ôn mới hơn thắng',mc(fl,later).dueAt===9e12&&mc(later,fl).dueAt===9e12);
  var xo={lesson:{1:{mark:{a:1},t:90}}}, yo={lesson:{1:{mark:{a:2},mt:{a:60},t:60}}};
  ok('Dấu: một bên là dữ liệu cũ không ghi giờ → bên có giờ thắng',M(xo,yo).lesson[1].mark.a===2&&M(yo,xo).lesson[1].mark.a===2);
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
  /* --- luyện HSK 2: điểm theo giá trị lớn nhất, câu shadowing và từ đánh dấu hợp lại, tùy chọn theo máy hiện tại --- */
  var hA={best:{'h2hk-01':60},done:{'h2hk-01':1},h2l:{hk:'h2hk-01',sd:'h2sd-04',rate:'0.6',at:{hk:200,sd:900},nw:{'鱼':1},sp:{'h2sd-04':[2,0]}}},
      hB={best:{'h2hk-01':86,'h2sd-04':40},done:{'h2hk-01':2},h2l:{hk:'h2hk-09',sd:'h2sd-02',rate:'1',at:{hk:500,sd:100},nw:{'超市':1},sp:{'h2sd-04':[0,1],'h2sd-02':[3]}}};
  var g=m(JSON.parse(JSON.stringify(hA)),JSON.parse(JSON.stringify(hB))), gh=g.h2l;
  ok('HSK 2: điểm và số lần làm theo giá trị lớn nhất',g.best['h2hk-01']===86&&g.best['h2sd-04']===40&&g.done['h2hk-01']===2,g.best);
  ok('HSK 2: câu shadowing đã luyện ở hai máy được hợp lại, không mất câu nào',JSON.stringify(gh.sp['h2sd-04'])==='[2,0,1]'&&JSON.stringify(gh.sp['h2sd-02'])==='[3]',gh.sp);
  ok('HSK 2: từ đánh dấu ở hai máy được giữ cả hai',gh.nw['鱼']===1&&gh.nw['超市']===1,gh.nw);
  ok('HSK 2: tùy chọn theo máy hiện tại, lần học gần nhất lấy mốc mới hơn',gh.rate==='0.6'&&gh.at.hk===500&&gh.at.sd===900,gh);
  ok('HSK 2: bài đang học theo máy có lần học gần hơn của từng module',gh.hk==='h2hk-09'&&gh.sd==='h2sd-04',gh);
  ok('HSK 2: máy chưa có S.h2l nhận đủ dữ liệu của máy kia',JSON.stringify(m({},JSON.parse(JSON.stringify(hB))).h2l)===JSON.stringify(Object.assign({},hB.h2l,{at:hB.h2l.at})),m({},hB).h2l);
  /* --- luyện HSK 3: cùng S.h2l, bài đang học ở khóa hk3/doc3/sd3, không đè bài đang học của HSK 2 --- */
  var tA={h2l:{hk:'h2hk-01',hk3:'h3hk-02',at:{hk:200,hk3:100}},best:{'h3hk-02':50}}, tB={h2l:{hk:'h2hk-05',hk3:'h3hk-04',at:{hk:100,hk3:900}},best:{'h3hk-02':80}};
  var t3=m(JSON.parse(JSON.stringify(tA)),JSON.parse(JSON.stringify(tB)));
  ok('HSK 3: bài đang học HSK 3 theo máy có lần học HSK 3 gần hơn, HSK 2 theo mốc riêng',t3.h2l.hk3==='h3hk-04'&&t3.h2l.hk==='h2hk-01'&&t3.h2l.at.hk3===900&&t3.h2l.at.hk===200,t3.h2l);
  ok('HSK 3: điểm bài HSK 3 theo giá trị lớn nhất',t3.best['h3hk-02']===80,t3.best);
  /* --- luyện HSK 4: khóa hk4/doc4/sd4, không đè bài đang học của HSK 3 --- */
  var t4=m({h2l:{hk3:'h3hk-02',doc4:'h4doc-01',at:{hk3:900,doc4:100}},best:{'h4doc-01':50}},{h2l:{hk3:'h3hk-04',doc4:'h4doc-07',at:{hk3:100,doc4:800}},best:{'h4doc-01':83}});
  ok('HSK 4: bài đang học theo máy có lần học HSK 4 gần hơn, HSK 3 theo mốc riêng',t4.h2l.doc4==='h4doc-07'&&t4.h2l.hk3==='h3hk-02'&&t4.h2l.at.doc4===800,t4.h2l);
  ok('HSK 4: điểm bài HSK 4 theo giá trị lớn nhất',t4.best['h4doc-01']===83,t4.best);
  /* --- luyện HSK 5: khóa hk5/doc5/sd5, không đè bài đang học của HSK 4 --- */
  var t5=m({h2l:{hk4:'h4hk-02',doc5:'h5doc-01',sd5:'h5sd-03',at:{hk4:900,doc5:100,sd5:700}},best:{'h5doc-01':50}},{h2l:{hk4:'h4hk-04',doc5:'h5doc-07',sd5:'h5sd-09',at:{hk4:100,doc5:800,sd5:200}},best:{'h5doc-01':83}});
  ok('HSK 5: bài đang học theo máy có lần học HSK 5 gần hơn, HSK 4 theo mốc riêng',t5.h2l.doc5==='h5doc-07'&&t5.h2l.sd5==='h5sd-03'&&t5.h2l.hk4==='h4hk-02'&&t5.h2l.at.doc5===800,t5.h2l);
  ok('HSK 5: điểm bài HSK 5 theo giá trị lớn nhất',t5.best['h5doc-01']===83,t5.best);
  /* --- luyện HSK 6: khóa hk6/doc6/sd6, không đè bài đang học của HSK 5 --- */
  var t6=m({h2l:{hk5:'h5hk-02',doc6:'h6doc-01',sd6:'h6sd-03',at:{hk5:900,doc6:100,sd6:700}},best:{'h6doc-01':50}},{h2l:{hk5:'h5hk-04',doc6:'h6doc-07',sd6:'h6sd-09',at:{hk5:100,doc6:800,sd6:200}},best:{'h6doc-01':83}});
  ok('HSK 6: bài đang học theo máy có lần học HSK 6 gần hơn, HSK 5 theo mốc riêng',t6.h2l.doc6==='h6doc-07'&&t6.h2l.sd6==='h6sd-03'&&t6.h2l.hk5==='h5hk-02'&&t6.h2l.at.doc6===800,t6.h2l);
  ok('HSK 6: điểm bài HSK 6 theo giá trị lớn nhất',t6.best['h6doc-01']===83,t6.best);
  /* --- Gõ từ theo nghĩa: mỗi từ giữ lần sai và lần đúng mới nhất của hai máy; chế độ theo máy hiện tại --- */
  var gA={gotu:{mode:'chon',n:20,sai:{'老师':[100,50],'学生':[10,80]}}}, gB={gotu:{mode:'han',n:10,sai:{'老师':[90,200],'朋友':[30,0]}}};
  var gm=m(JSON.parse(JSON.stringify(gA)),JSON.parse(JSON.stringify(gB))).gotu;
  ok('Gõ từ: lần sai và lần đúng của từng từ lấy mốc mới nhất ở hai máy',JSON.stringify(gm.sai['老师'])==='[100,200]'&&JSON.stringify(gm.sai['学生'])==='[10,80]'&&JSON.stringify(gm.sai['朋友'])==='[30,0]',gm.sai);
  ok('Gõ từ: chế độ và số từ theo máy hiện tại',gm.mode==='chon'&&gm.n===20,gm);
  ok('Gõ từ: gộp hai chiều cho cùng danh sách từ cần ôn',JSON.stringify(m(gB,gA).gotu.sai)===JSON.stringify(gm.sai)||Object.keys(gm.sai).every(function(h){return JSON.stringify(m(gB,gA).gotu.sai[h])===JSON.stringify(gm.sai[h])}));
  ok('Gõ từ: máy chưa có S.gotu nhận đủ danh sách của máy kia',JSON.stringify(m({},JSON.parse(JSON.stringify(gB))).gotu.sai)===JSON.stringify(gB.gotu.sai));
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
    ok('V3-8 hai máy (đồng bộ xong): từ đã xem và dấu giống nhau',JSON.stringify(Object.keys(d.S.lesson[1].seen).sort())===JSON.stringify(Object.keys(d2.S.lesson[1].seen).sort()));
    ok('Từ có trong SRS không trùng, không thừa',Object.keys(c.doc.state.review).sort().join()===['我们','他','她','你','谢谢'].sort().join(),Object.keys(c.doc.state.review));
    /* thay đổi xảy ra đúng lúc đang ghi lên mây */
    d.mark(1,'老师',1); d.cloudHook(function(){d.mark(1,'学生',2)}); return d.flush()}).then(function(){
    ok('V3-8 Học thêm trong lúc đang gửi: bản vừa gộp không đè lên dấu mới ở máy',d.S.lesson[1].mark['学生']===2&&d.S.lesson[1].mark['老师']===1); return d.hide()}).then(function(){
    ok('V3-8 Ẩn trang ngay sau đó: dấu mới vẫn được gửi',c.doc.state.lesson[1].mark['学生']===2);
    /* máy giữ ảnh chụp cũ, mở lại sau */
    var stale=device(c,{schemaVersion:2,lesson:{1:{st:'vocab',vi:1,seen:{'你':1},mark:{'你':2},mt:{'你':10},t:10}}}); d.x=stale; return stale.login()}).then(function(){
    var s=c.doc.state.lesson[1]; ok('V3-8 Máy có ảnh chụp cũ đăng nhập: không đè thao tác mới, không mất từ',s.mark['你']===1&&s.vi===7&&s.mark['学生']===2&&d.x.S.lesson[1].vi===7&&d.x.S.lesson[1].mark['你']===1,s);
    d.net.on=false; d.mark(1,'同学',1); return d.flush()}).then(function(){ d.net.on=true; return d.hide()}).then(function(){
    ok('Gửi lỗi vì mất mạng rồi ẩn trang: tự gửi lại',c.doc.state.lesson[1].mark['同学']===1);
    /* V3-10 tải lại trang = máy mới đọc đúng dữ liệu đã lưu */
    var re=device(null,d.A.saved), n=re.A.lesson.get(1); ok('V3-10 Tải lại: đúng giai đoạn và đúng từ',n.st==='vocab'&&n.vi===7&&re.A.lesson.guard(1,n.st)==='vocab');
  });
}
var fin='';
var done=tests().then(function(){fin=out.join('\n')+'\n'+(bad?bad+' LỖI':'OK: '+out.length+' kiểm tra đều đạt.')},function(e){fin=out.join('\n')+'\nLỖI chạy: '+(e&&e.message)+' '+(e&&e.stack||'');bad++});
if(NODE)done.then(function(){console.log(fin);process.exit(bad?1:0)});
function run(){var t=0;while(!fin&&t++<200)$.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(.02));if(bad)throw new Error('\n'+fin);return fin||'không xong'}
