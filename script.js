window.addEventListener('error',function(e){try{var d=document.getElementById('_err');if(!d){d=document.createElement('div');d.id='_err';d.style.cssText='position:fixed;bottom:0;right:0;left:0;background:#fee2e2;color:#991b1b;padding:12px;z-index:99999;font-family:tahoma;direction:rtl;font-size:13px;border-top:3px solid #ef4444';document.body.appendChild(d)}d.textContent='خطا: '+e.message+' (خط '+(e.lineno||'?')+')'}catch(x){}});
(function(){
'use strict';
if(typeof Chart==='undefined'){throw new Error('کتابخانه نمودار لود نشد')}

var Q=document.querySelectorAll('.tab-btn'),P=document.querySelectorAll('.tab-panel');
var SI=0,AI=0,FI=0,WI=0,KI=0;
var MANIACS_PASS='1';
var MANIACS_UNLOCKED=false;

function goTab(name){
Q.forEach(function(x){x.classList.toggle('active',x.dataset.tab===name)});
P.forEach(function(p){p.classList.toggle('active',p.id===name)});
if(name==='sales'&&!SI){SI=1;setTimeout(iS,50)}
if(name==='advanced'&&!AI){AI=1;setTimeout(iA,50)}
if(name==='forecast'&&!FI){FI=1;setTimeout(iF,50)}
if(name==='warehouse'&&!WI){WI=1;setTimeout(iW,50)}
if(name==='kpi'){setTimeout(iK,50)}
}

function openManiacsModal(){
var m=document.getElementById('maniacsModal');
var i=document.getElementById('maniacsPassword');
var e=document.getElementById('maniacsError');
if(!m)return;
m.classList.add('open');
if(e)e.classList.remove('show');
if(i){i.value='';setTimeout(function(){i.focus()},60)}
}
function closeManiacsModal(){
var m=document.getElementById('maniacsModal');
if(m)m.classList.remove('open');
}
function tryManiacsUnlock(){
var i=document.getElementById('maniacsPassword');
var e=document.getElementById('maniacsError');
var v=i?i.value.trim():'';
if(v===MANIACS_PASS){
MANIACS_UNLOCKED=true;
closeManiacsModal();
goTab('maniacs');
}else{
if(e)e.classList.add('show');
if(i){i.value='';i.focus()}
}
}

Q.forEach(function(b){b.addEventListener('click',function(){
var t=b.dataset.tab;
if(t==='maniacs'&&!MANIACS_UNLOCKED){openManiacsModal();return}
goTab(t);
})});
document.querySelectorAll('[data-nav]').forEach(function(el){el.addEventListener('click',function(){goTab(el.dataset.nav)})});

var mUnlock=document.getElementById('maniacsUnlock');
if(mUnlock)mUnlock.addEventListener('click',tryManiacsUnlock);
var mCancel=document.getElementById('maniacsCancel');
if(mCancel)mCancel.addEventListener('click',closeManiacsModal);
var mModal=document.getElementById('maniacsModal');
if(mModal)mModal.addEventListener('click',function(e){if(e.target===mModal)closeManiacsModal()});
var mInput=document.getElementById('maniacsPassword');
if(mInput)mInput.addEventListener('keydown',function(e){if(e.key==='Enter')tryManiacsUnlock()});

var printBtn=document.getElementById('execPrintBtn');
if(printBtn){printBtn.addEventListener('click',function(){goTab('executive');setTimeout(function(){window.print()},150)})}

Chart.defaults.font.family='Vazirmatn,Tahoma,sans-serif';
Chart.defaults.color='#64748b';
Chart.defaults.font.size=12;

function fN(n,d){d=d||1;var v=Number(n);return v.toLocaleString('fa-IR',{minimumFractionDigits:v%1===0?0:d,maximumFractionDigits:d})}
function fMoney(n){n=Number(n)||0;if(n>=1000000000)return fN(n/1000000000,1)+' میلیارد';if(n>=1000000)return fN(n/1000000,0)+' میلیون';return fN(n,0)+' ریال'}
function stat(p){if(p>=100)return['b-green','عالی'];if(p>=90)return['b-blue','خوب'];if(p>=80)return['b-yellow','قابل قبول'];return['b-red','نیاز به توجه']}
function progC(p){return p>=100?'':p>=85?'warn':'danger'}
function dlC(d){return d>0.5?'delta-up':d<-0.5?'delta-down':'delta-flat'}
function dlT(d){return (d>0.5?'▲':d<-0.5?'▼':'●')+' '+fN(Math.abs(d),1)+'٪'}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]})}

var SP=[
{n:'علی رضایی',r:'ساری',ro:'مسیر ۱',t:35,a:38.2,c:96,re:1.6,v:356,pv:102,so:36.2,pf:{s:96,l:92,p:88}},
{n:'حسین موسوی',r:'بابل',ro:'مسیر ۲',t:32,a:30.1,c:94,re:2.2,v:322,pv:91,so:29.5,pf:{s:90,l:86,p:82}},
{n:'محمد کریمی',r:'آمل و لاریجان',ro:'مسیر ۳',t:30,a:25.8,c:89,re:3.4,v:289,pv:88,so:22.8,pf:{s:78,l:72,p:65}},
{n:'رضا احمدی',r:'قائم‌شهر و جویبار',ro:'مسیر ۴',t:28,a:24.9,c:87,re:3.1,v:298,pv:92,so:23.2,pf:{s:82,l:78,p:75}},
{n:'امیر حسینی',r:'چالوس و نوشهر',ro:'مسیر ۵',t:26,a:22.4,c:92,re:2.7,v:276,pv:85,so:21.6,pf:{s:92,l:88,p:84}},
{n:'سعید نوری',r:'رامسر و تنکابن',ro:'مسیر ۶',t:24,a:19.2,c:83,re:4.1,v:251,pv:86,so:17.9,pf:{s:72,l:68,p:60}}
];
var RT=[
{r:'مسیر ۱',rg:'ساری',o:'علی رضایی',c:68,cv:94},
{r:'مسیر ۲',rg:'بابل',o:'حسین موسوی',c:62,cv:91},
{r:'مسیر ۳',rg:'آمل و لاریجان',o:'محمد کریمی',c:58,cv:86},
{r:'مسیر ۴',rg:'قائم‌شهر و جویبار',o:'رضا احمدی',c:54,cv:88},
{r:'مسیر ۵',rg:'چالوس و نوشهر',o:'امیر حسینی',c:49,cv:89},
{r:'مسیر ۶',rg:'رامسر و تنکابن',o:'سعید نوری',c:45,cv:82}
];
var CH=[
{n:'سوپرمارکت البرز',ct:'بابل',lo:22,av:12},
{n:'عمده‌فروش بازار آمل',ct:'آمل',lo:18,av:10},
{n:'فروشگاه آجیل یاس',ct:'ساری',lo:10,av:8},
{n:'بازار روز تنکابن',ct:'تنکابن',lo:25,av:14},
{n:'هایپر شهر',ct:'قائم‌شهر',lo:16,av:11},
{n:'سوپرمارکت کاسپین',ct:'بابلسر',lo:6,av:9},
{n:'خشکبار و سوغات رامسر',ct:'رامسر',lo:8,av:10},
{n:'کافه رستوران ساحل',ct:'چالوس',lo:5,av:7}
];
var SE=[
{m:'فروردین',mt:2.2},{m:'اردیبهشت',mt:1},{m:'خرداد',mt:1},
{m:'تیر',mt:1.8},{m:'مرداد',mt:1.8},{m:'شهریور',mt:1.8},
{m:'مهر',mt:1},{m:'آبان',mt:1},{m:'آذر',mt:1.5},
{m:'دی',mt:1},{m:'بهمن',mt:1},{m:'اسفند',mt:2.2}
];

try{new Chart(document.getElementById('salesChart'),{type:'line',data:{labels:['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],datasets:[{label:'فروش',data:[820,910,880,1040,980,1120],borderColor:'#0d9488',backgroundColor:function(c){var g=c.chart.ctx.createLinearGradient(0,0,0,280);g.addColorStop(0,'rgba(13,148,136,.22)');g.addColorStop(1,'rgba(13,148,136,0)');return g},fill:!0,tension:.4,borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#0d9488',pointBorderColor:'#fff',pointBorderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{rtl:!0,textDirection:'rtl',callbacks:{label:function(c){return ' '+fN(c.parsed.y,0)+' میلیارد ریال'}}}},scales:{y:{ticks:{callback:function(v){return fN(v,0)}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{ticks:{maxRotation:0},grid:{display:!1},border:{display:!1}}}}})}catch(e){console.warn(e)}

try{new Chart(document.getElementById('dashTargetChart'),{type:'doughnut',data:{labels:['محقق شده','باقی‌مانده'],datasets:[{data:[160.6,14.4],backgroundColor:['#0d9488','#e2e8f0'],borderWidth:0,cutout:'78%'}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1},tooltip:{rtl:!0,textDirection:'rtl',callbacks:{label:function(c){return ' '+c.label+': '+fN(c.parsed,1)+' میلیارد'}}}}}})}catch(e){console.warn(e)}

function rSP(){
var s=SP.slice().sort(function(a,b){return (b.a/b.t)-(a.a/a.t)});
document.getElementById('salesBody').innerHTML=s.map(function(p,i){
var pct=(p.a/p.t)*100,dl=pct-p.pv,st=stat(pct),rk=i+1;
var rc='rank-other';if(rk===1)rc='rank-1';else if(rk===2)rc='rank-2';else if(rk===3)rc='rank-3';
var cls=rk===1?'top-row':'';
var cr=rk===1?'<svg class="crown-icon" viewBox="0 0 24 24"><path d="M2 6l5 5 5-7 5 7 5-5-2 13H4L2 6z"/></svg>':'';
return '<tr class="'+cls+'"><td><span class="rank-badge '+rc+'">'+fN(rk,0)+'</span></td><td><div class="salesperson-name">'+cr+p.n+'</div><div class="salesperson-region">'+p.r+' · '+p.ro+'</div></td><td class="money">'+fN(p.t,0)+'</td><td class="money">'+fN(p.a,1)+'</td><td style="min-width:120px"><div style="display:flex;align-items:center;gap:8px"><span style="font-weight:700;font-size:12.5px;min-width:42px">'+fN(pct,1)+'٪</span><div class="progress '+progC(pct)+'"><span style="width:'+Math.min(100,pct)+'%"></span></div></div></td><td><span class="'+dlC(dl)+'">'+dlT(dl)+'</span></td><td><span style="font-weight:700">'+fN(p.c,0)+'٪</span></td><td><span style="font-weight:700;color:'+(p.re>3?'#dc2626':'#0f172a')+'">'+fN(p.re,1)+'٪</span></td><td>'+p.v.toLocaleString('fa-IR')+'</td><td><span class="badge '+st[0]+'">'+st[1]+'</span></td></tr>';
}).join('');
}
function rRT(){document.getElementById('routesList').innerHTML=RT.map(function(r){return '<div class="route-card"><div class="route-icon"><svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div><div class="route-info"><strong>'+r.r+' · '+r.rg+'</strong><span>'+r.o+' · '+r.c+' مشتری</span></div><span class="route-pct">'+fN(r.cv,0)+'٪</span></div>'}).join('')}

function iS(){
try{rSP();rRT()}catch(e){console.warn('render',e)}
var s=SP.slice().sort(function(a,b){return b.a-a.a});
try{new Chart(document.getElementById('targetChart'),{type:'bar',data:{labels:s.map(function(p){return p.n}),datasets:[{label:'هدف',data:s.map(function(p){return p.t}),backgroundColor:'rgba(148,163,184,.55)',borderRadius:6},{label:'فروش',data:s.map(function(p){return p.a}),backgroundColor:s.map(function(p){return p.a>=p.t?'#0d9488':'#5eead4'}),borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{rtl:!0,textDirection:'rtl',labels:{boxWidth:10,boxHeight:10,usePointStyle:!0}}},scales:{y:{ticks:{callback:function(v){return fN(v,0)+' میلیارد'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1},ticks:{maxRotation:30}}}}})}catch(e){console.warn(e)}
try{new Chart(document.getElementById('trendSalesChart'),{type:'line',data:{labels:['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],datasets:[{label:'فروش',data:[118,124,135,148,152,160.6],borderColor:'#0d9488',backgroundColor:function(c){var g=c.chart.ctx.createLinearGradient(0,0,0,280);g.addColorStop(0,'rgba(13,148,136,.25)');g.addColorStop(1,'rgba(13,148,136,0)');return g},fill:!0,tension:.4,borderWidth:3,pointRadius:5,pointBackgroundColor:'#0d9488',pointBorderColor:'#fff',pointBorderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{rtl:!0,textDirection:'rtl',labels:{boxWidth:10,boxHeight:10,usePointStyle:!0}}},scales:{y:{ticks:{callback:function(v){return fN(v,0)+' میلیارد'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1}}}}})}catch(e){console.warn(e)}
try{new Chart(document.getElementById('productChart'),{type:'doughnut',data:{labels:['پسته','بادام','گردو','میوه خشک','تخمه','سایر'],datasets:[{data:[28,22,18,16,10,6],backgroundColor:['#0d9488','#14b8a6','#f59e0b','#f97316','#3b82f6','#94a3b8'],borderWidth:4,borderColor:'#fff',hoverOffset:6}]},options:{responsive:!0,maintainAspectRatio:!1,cutout:'62%',plugins:{legend:{position:'bottom',rtl:!0,textDirection:'rtl',labels:{padding:12,boxWidth:10,boxHeight:10,usePointStyle:!0}}}}})}catch(e){console.warn(e)}
}

function rAdv(){
try{
document.getElementById('sellinBody').innerHTML=SP.map(function(p){
var gp=p.a-p.so,gpct=(gp/p.a)*100;
var b=gpct>10?'b-red':gpct>5?'b-yellow':'b-green';
var l=gpct>10?'رسوب بالا':gpct>5?'نیاز به بهبود':'سالم';
return '<tr><td><div class="salesperson-name">'+p.n+'</div><div class="salesperson-region">'+p.r+'</div></td><td>'+p.r+'</td><td class="money">'+fN(p.a,1)+'</td><td class="money">'+fN(p.so,1)+'</td><td class="money" style="color:'+(gpct>8?'#dc2626':'#0f172a')+'">'+fN(gp,1)+'</td><td><span style="font-weight:700;color:'+(gpct>8?'#dc2626':'#0f172a')+'">'+fN(gpct,1)+'٪</span></td><td><span class="badge '+b+'">'+l+'</span></td></tr>';
}).join('');
document.getElementById('perfectGrid').innerHTML=SP.map(function(p){
var av=(p.pf.s+p.pf.l+p.pf.p)/3;
var cls=av>=85?'excellent':av>=75?'warning':'critical';
var sc=av>=85?'#10b981':av>=75?'#f59e0b':'#ef4444';
return '<div class="perfect-card '+cls+'"><div class="perfect-head"><div><div class="perfect-name">'+p.n+'</div><div class="perfect-city">'+p.r+'</div></div><div class="perfect-score" style="color:'+sc+'">'+fN(av,1)+'</div></div><div class="perfect-rows"><div class="perfect-row"><span class="label">عکس قفسه</span><div class="bar"><span style="width:'+p.pf.s+'%"></span></div><span class="val">'+p.pf.s+'</span></div><div class="perfect-row"><span class="label">چیدمان</span><div class="bar"><span style="width:'+p.pf.l+'%"></span></div><span class="val">'+p.pf.l+'</span></div><div class="perfect-row"><span class="label">ابزار فروش</span><div class="bar"><span style="width:'+p.pf.p+'%"></span></div><span class="val">'+p.pf.p+'</span></div></div></div>';
}).join('');
document.getElementById('churnBody').innerHTML=CH.map(function(c){
var rt=c.lo/c.av,b,l,a;
if(rt>=1.7){b='b-red';l='خطر بالا';a='تماس فوری + پیشنهاد ویژه'}
else if(rt>=1.2){b='b-yellow';l='خطر متوسط';a='ویزیت اضافه + بررسی دلیل'}
else{b='b-green';l='سالم';a='ادامه برنامه عادی'}
return '<tr><td><strong>'+c.n+'</strong></td><td>'+c.ct+'</td><td>'+fN(c.lo,0)+' روز</td><td>هر '+fN(c.av,0)+' روز</td><td><span style="font-weight:700;color:'+(rt>=1.7?'#dc2626':rt>=1.2?'#92400e':'#166534')+'">'+fN(rt,2)+'×</span></td><td><span class="badge '+b+'">'+l+'</span></td><td>'+a+'</td></tr>';
}).join('');
}catch(e){console.warn('advanced',e)}
}
function iA(){rAdv()}

function iF(){
try{new Chart(document.getElementById('seasonChart'),{type:'bar',data:{labels:SE.map(function(s){return s.m}),datasets:[{label:'ضریب فصلی',data:SE.map(function(s){return s.mt}),backgroundColor:SE.map(function(s){return s.mt>=2?'#f59e0b':s.mt>=1.5?'#14b8a6':'#94a3b8'}),borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},scales:{y:{beginAtZero:!0,ticks:{callback:function(v){return fN(v,1)+'×'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1},ticks:{maxRotation:45,font:{size:10}}}}}})}catch(e){console.warn(e)}
try{new Chart(document.getElementById('forecastChart'),{type:'line',data:{labels:['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'],datasets:[{label:'واقعی',data:[118,124,135,148,152,160.6,null,null,null,null,null,null],borderColor:'#0d9488',backgroundColor:function(c){var g=c.chart.ctx.createLinearGradient(0,0,0,280);g.addColorStop(0,'rgba(13,148,136,.25)');g.addColorStop(1,'rgba(13,148,136,0)');return g},fill:!0,tension:.4,borderWidth:3,pointRadius:5,pointBackgroundColor:'#0d9488',pointBorderColor:'#fff',pointBorderWidth:2},{label:'پیش‌بینی',data:[null,null,null,null,null,160.6,112,108,155,102,105,220],borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,.08)',fill:!0,tension:.4,borderWidth:3,borderDash:[6,4],pointRadius:5,pointBackgroundColor:'#f59e0b',pointBorderColor:'#fff',pointBorderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{rtl:!0,textDirection:'rtl',labels:{boxWidth:10,boxHeight:10,usePointStyle:!0}}},scales:{y:{ticks:{callback:function(v){return fN(v,0)+' میلیارد'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1},ticks:{maxRotation:45,font:{size:10}}}}}})}catch(e){console.warn(e)}
}

function iW(){
try{
var al=[
{t:'danger',x:'۳ قلم کالای راکد بالای ۶۰ روز — ارزش ۱۲.۵ میلیارد ریال. پیشنهاد: تخفیف یا تخلیه عمده'},
{t:'warn',x:'۲ بچ در آستانه انقضا (زیر ۳۰ روز) — پسته و گردو. باید سریع به فروش برسد'},
{t:'warn',x:'۲ قلم زیر نقطه سفارش مجدد — گردو و میوه خشک. سفارش فوری به تأمین‌کننده'},
{t:'info',x:'ظرفیت انبار ۷۸٪ — فضای کافی برای اوج نوروز'},
{t:'success',x:'دقت موجودی ۹۸.۲٪ و پیروی FEFO ۹۶٪ — بالاتر از استاندارد صنعت'}
];
document.getElementById('whAlerts').innerHTML=al.map(function(a){return '<div class="insight '+a.t+'">'+a.x+'</div>'}).join('');
var ro=[
{p:'پسته احمدآقایی',c:850,r:600,d:4,s:'warn'},
{p:'بادام درختی',c:1200,r:500,d:8,s:'ok'},
{p:'گردو',c:280,r:400,d:2,s:'danger'},
{p:'تخمه آفتابگردان',c:950,r:600,d:5,s:'ok'},
{p:'میوه خشک مخلوط',c:150,r:300,d:1,s:'danger'}
];
document.getElementById('whReorderBody').innerHTML=ro.map(function(x){
var bc=x.s==='ok'?'b-green':x.s==='warn'?'b-yellow':'b-red';
var lb=x.s==='ok'?'سالم':x.s==='warn'?'نزدیک نقطه سفارش':'فوری — زیر نقطه';
return '<tr><td><strong>'+x.p+'</strong></td><td class="money">'+fN(x.c,0)+' کیلو</td><td class="money">'+fN(x.r,0)+' کیلو</td><td><span style="font-weight:700">'+fN(x.d,0)+'</span> روز</td><td><span class="badge '+bc+'">'+lb+'</span></td></tr>';
}).join('');
var fe=[
{p:'پسته',b:'B-1402-08',pr:'۱۴۰۲/۰۸/۱۵',ex:22,q:280},
{p:'بادام',b:'B-1402-09',pr:'۱۴۰۲/۰۹/۰۵',ex:45,q:520},
{p:'گردو',b:'B-1402-07',pr:'۱۴۰۲/۰۷/۲۰',ex:18,q:180},
{p:'میوه خشک',b:'B-1402-06',pr:'۱۴۰۲/۰۶/۱۰',ex:75,q:95},
{p:'تخمه',b:'B-1402-10',pr:'۱۴۰۲/۱۰/۰۱',ex:210,q:640}
];
document.getElementById('whFefoBody').innerHTML=fe.map(function(x){
var bc=x.ex<=30?'b-red':x.ex<=60?'b-yellow':'b-green';
var lb=x.ex<=30?'انقضای نزدیک':x.ex<=60?'هشدار':'سالم';
var col=x.ex<=30?'#dc2626':x.ex<=60?'#92400e':'#0f172a';
return '<tr><td><strong>'+x.p+'</strong></td><td style="font-family:monospace;font-size:11.5px">'+x.b+'</td><td>'+x.pr+'</td><td><span style="font-weight:700;color:'+col+'">'+fN(x.ex,0)+'</span> روز</td><td class="money">'+fN(x.q,0)+'</td><td><span class="badge '+bc+'">'+lb+'</span></td></tr>';
}).join('');
var rt=[
{r:'مسیر ۱ — ساری',c:68,o:96,co:180},
{r:'مسیر ۲ — بابل',c:62,o:93,co:210},
{r:'مسیر ۳ — آمل و لاریجان',c:58,o:88,co:250},
{r:'مسیر ۴ — قائم‌شهر و جویبار',c:54,o:91,co:220},
{r:'مسیر ۵ — چالوس و نوشهر',c:49,o:94,co:280},
{r:'مسیر ۶ — رامسر و تنکابن',c:45,o:85,co:310}
];
document.getElementById('whRouteBody').innerHTML=rt.map(function(x){
var bc=x.o>=93?'b-green':x.o>=88?'b-yellow':'b-red';
var costCls=x.co<=200?'#166534':x.co<=260?'#92400e':'#dc2626';
var ef=Math.min(100,Math.round((x.o/100)*(220/x.co)*100));
return '<tr><td><strong>'+x.r+'</strong></td><td>'+x.c+'</td><td><span class="badge '+bc+'">'+fN(x.o,0)+'٪</span></td><td><span style="color:'+costCls+';font-weight:700;font-size:12.5px">'+fN(x.co,0)+' هزار تومان</span></td><td><div class="progress"><span style="width:'+ef+'%"></span></div></td></tr>';
}).join('');
new Chart(document.getElementById('whTurnoverChart'),{type:'line',data:{labels:['مهر','آبان','آذر','دی','بهمن','اسفند'],datasets:[{label:'گردش موجودی',data:[4.8,5.0,5.1,5.4,5.2,5.2],borderColor:'#0d9488',backgroundColor:function(c){var g=c.chart.ctx.createLinearGradient(0,0,0,280);g.addColorStop(0,'rgba(13,148,136,.22)');g.addColorStop(1,'rgba(13,148,136,0)');return g},fill:!0,tension:.4,borderWidth:2.5,pointRadius:5,pointBackgroundColor:'#0d9488',pointBorderColor:'#fff',pointBorderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},scales:{y:{beginAtZero:!0,ticks:{callback:function(v){return fN(v,1)}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1}}}}});
new Chart(document.getElementById('whDeliveryChart'),{type:'bar',data:{labels:['مسیر ۱','مسیر ۲','مسیر ۳','مسیر ۴','مسیر ۵','مسیر ۶'],datasets:[{label:'تحویل به‌موقع',data:[96,93,88,91,94,85],backgroundColor:[96,93,88,91,94,85].map(function(v){return v>=93?'#0d9488':v>=88?'#f59e0b':'#ef4444'}),borderRadius:6,borderSkipped:!1}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},scales:{y:{beginAtZero:!0,max:100,ticks:{callback:function(v){return fN(v,0)+'٪'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1}}}}});
}catch(e){console.warn('warehouse',e)}
}

/* ================= KPI ================= */
var kpiCategories=[
{icon:'💼',title:'شاخص‌های فروش',sub:'عملکرد فروش و تحقق هدف منطقه',color:'#ccfbf1',icolor:'#0f766e',items:[
{n:'تحقق هدف فروش',t:'۱۰۰٪',c:91.8,w:25},
{n:'رشد فروش',t:'+۱۵٪',c:14,w:15},
{n:'مشتری فعال',t:'۲۲۰',c:84.5,w:10},
{n:'ویزیت موفق',t:'۲,۰۰۰',c:89.6,w:10},
{n:'تحقق هدف ویزیتور برتر',t:'۱۰۰٪',c:109,w:10}
]},
{icon:'💰',title:'شاخص‌های مالی',sub:'وصول مطالبات، مرجوعی و اعتبار',color:'#fef3c7',icolor:'#92400e',items:[
{n:'وصول مطالبات',t:'۹۵٪',c:91,w:20},
{n:'نرخ مرجوعی',t:'زیر ۲٪',c:71.4,w:15},
{n:'نسبت بدهی به فروش',t:'زیر ۸٪',c:88,w:10},
{n:'کالای راکد',t:'زیر ۵٪',c:59,w:10}
]},
{icon:'📦',title:'شاخص‌های عملیاتی',sub:'انبار، پخش و تحویل',color:'#dbeafe',icolor:'#1e40af',items:[
{n:'تحویل به‌موقع',t:'۹۵٪',c:96,w:15},
{n:'دقت موجودی',t:'۹۸٪',c:98.2,w:15},
{n:'پیروی FEFO',t:'۹۵٪',c:96,w:10},
{n:'گردش موجودی',t:'۶ بار',c:86.7,w:10},
{n:'تکمیل سفارش',t:'۹۵٪',c:94.3,w:10}
]},
{icon:'❤️',title:'شاخص‌های مشتری',sub:'رضایت، وفاداری و نگه‌داشت',color:'#fce7f3',icolor:'#9d174d',items:[
{n:'نرخ نگه‌داشت مشتری',t:'۹۵٪',c:93.8,w:15},
{n:'استاندارد قفسه',t:'۸۵',c:94.8,w:10},
{n:'نرخ ریزش',t:'زیر ۵٪',c:81,w:10},
{n:'مشتریان در خطر',t:'زیر ۱۰',c:60,w:10}
]},
{icon:'👥',title:'شاخص‌های تیم',sub:'عملکرد و انگیزش ویزیتورها',color:'#ede9fe',icolor:'#5b21b6',items:[
{n:'ویزیتور بالای هدف',t:'۸۰٪',c:66.7,w:15},
{n:'رضایت تیم',t:'۸۰+',c:78,w:10},
{n:'نرخ ترک تیم',t:'زیر ۱۰٪',c:92,w:10},
{n:'آموزش تکمیل‌شده',t:'۱۰۰٪',c:85,w:10}
]}
];

function kpiStatus(c){if(c>=95)return['excellent','عالی'];if(c>=85)return['good','خوب'];if(c>=70)return['warn','قابل قبول'];return['danger','نیاز به اقدام']}
function kpiBadge(c){if(c>=95)return'b-green';if(c>=85)return'b-blue';if(c>=70)return'b-yellow';return'b-red'}

function iK(){
var totalItems=0;
for(var ci=0;ci<kpiCategories.length;ci++){totalItems+=kpiCategories[ci].items.length}

var catsHtml='';
var totals={excellent:0,good:0,warn:0,danger:0};
var wsum=0;
var wtot=0;

try{
for(var ci=0;ci<kpiCategories.length;ci++){
var cat=kpiCategories[ci];
var catSum=0;
var catW=0;
var rowsHtml='';
for(var ii=0;ii<cat.items.length;ii++){
var it=cat.items[ii];
var st=kpiStatus(it.c);
totals[st[0]]++;
catSum+=it.c*it.w;
catW+=it.w;
wsum+=it.c*it.w;
wtot+=it.w;
rowsHtml+='<tr><td><strong>'+it.n+'</strong></td><td>'+it.t+'</td><td style="font-weight:700">'+fN(it.c,1)+'٪</td><td><div class="progress '+progC(it.c)+'"><span style="width:'+Math.min(100,it.c)+'%"></span></div></td><td>'+fN(it.w,0)+'٪</td><td><span class="badge '+kpiBadge(it.c)+'">'+st[1]+'</span></td></tr>';
}
var catScore=catW>0?Math.round(catSum/catW):0;
var catSt=kpiStatus(catScore);
catsHtml+='<div class="kpi-category"><div class="kpi-category-header"><div class="kpi-category-icon" style="background:'+cat.color+';color:'+cat.icolor+'">'+cat.icon+'</div><div class="kpi-category-info"><div class="kpi-category-title">'+cat.title+'</div><div class="kpi-category-sub">'+cat.sub+'</div></div><div class="kpi-category-badge '+catSt[0]+'">'+fN(catScore,0)+'</div></div><div class="card table-wrap"><table><thead><tr><th>شاخص</th><th>هدف</th><th>عملکرد فعلی</th><th>پیشرفت</th><th>وزن</th><th>وضعیت</th></tr></thead><tbody>'+rowsHtml+'</tbody></table></div></div>';
}
}catch(e){console.warn('kpi-build',e)}

try{
var catDiv=document.getElementById('kpiCategories');
if(catDiv){catDiv.innerHTML=catsHtml}
}catch(e){console.warn('kpi-insert',e)}

var totalScore=wtot>0?Math.round(wsum/wtot):0;

try{
var scoreNum=document.querySelector('.kpi-score-num');
if(scoreNum){scoreNum.textContent=fN(totalScore,0)}
}catch(e){console.warn('kpi-score',e)}

try{
var scoreSub=document.querySelector('.kpi-score-sub');
if(scoreSub){scoreSub.textContent='میانگین وزنی '+fN(totalItems,0)+' شاخص کلیدی'}
}catch(e){console.warn('kpi-sub',e)}

try{
var sumVals=document.querySelectorAll('.kpi-summary-item .val');
if(sumVals.length>=3){
sumVals[0].textContent=fN(totals.excellent,0);
sumVals[1].textContent=fN(totals.good+totals.warn,0);
sumVals[2].textContent=fN(totals.danger,0);
}
}catch(e){console.warn('kpi-summary',e)}

try{
var circles=document.querySelectorAll('.kpi-score-ring circle');
if(circles.length>=2){
var c=circles[circles.length-1];
var dash=345.6*(1-totalScore/100);
c.setAttribute('stroke-dashoffset',dash);
}
}catch(e){console.warn('kpi-ring',e)}

try{
if(!window._kpiChartDone){
window._kpiChartDone=1;
new Chart(document.getElementById('kpiTrendChart'),{type:'line',data:{labels:['مهر','آبان','آذر','دی','بهمن','اسفند'],datasets:[
{label:'فروش',data:[78,82,88,85,83,91.8],borderColor:'#0d9488',backgroundColor:'rgba(13,148,136,.08)',fill:!0,tension:.4,borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#0d9488',pointBorderColor:'#fff',pointBorderWidth:2},
{label:'وصول',data:[85,86,88,89,89,91],borderColor:'#3b82f6',backgroundColor:'transparent',fill:!1,tension:.4,borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#3b82f6',pointBorderColor:'#fff',pointBorderWidth:2},
{label:'تحویل',data:[86,88,89,90,90,91.2],borderColor:'#10b981',backgroundColor:'transparent',fill:!1,tension:.4,borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#10b981',pointBorderColor:'#fff',pointBorderWidth:2},
{label:'رضایت',data:[70,73,75,76,74,78],borderColor:'#f59e0b',backgroundColor:'transparent',fill:!1,tension:.4,borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#f59e0b',pointBorderColor:'#fff',pointBorderWidth:2}
]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{rtl:!0,textDirection:'rtl',labels:{boxWidth:10,boxHeight:10,usePointStyle:!0,padding:14}},tooltip:{rtl:!0,textDirection:'rtl',callbacks:{label:function(c){return ' '+c.dataset.label+': '+fN(c.parsed.y,1)+'٪'}}}},scales:{y:{beginAtZero:!0,max:100,ticks:{callback:function(v){return fN(v,0)+'٪'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1}}}}});
}
}catch(e){console.warn('kpi-chart',e)}
}

/* ================= CRM ================= */
var CKEY='ajil_crm_v2';
var LKEY='ajil_loss_v1';
var CITIES=['ساری','بابل','آمل','قائم‌شهر','چالوس','نوشهر','رامسر','تنکابن','بابلسر','جویبار','بهشهر','نکا','لاریجان','کلاردشت'];
var CSEED=[
{id:1,name:'فروشگاه آجیل یاس',type:'خشکبارفروشی',city:'ساری',phone:'09121111111',owner:'علی رضایی',status:'فعال',potential:80,creditLimit:500000000,debt:120000000,monthlyAvg:12000000000,lastOrderDays:5,avgInterval:10,nextAction:'پیگیری سفارش نوروز',nextDate:'۱۴۰۳/۱۲/۲۵',notes:'خوشحساب',history:[{date:'۱۴۰۳/۱۲/۲۰',type:'سفارش',note:'سفارش ۵ میلیارد ریال'},{date:'۱۴۰۳/۱۲/۱۸',type:'تماس',note:'پیگیری سفارش عید'}]},
{id:2,name:'سوپرمارکت البرز',type:'سوپرمارکت',city:'بابل',phone:'09352222222',owner:'حسین موسوی',status:'در مذاکره',potential:60,creditLimit:200000000,debt:0,monthlyAvg:3000000000,lastOrderDays:22,avgInterval:12,nextAction:'ارسال پیشفاکتور',nextDate:'۱۴۰۳/۱۲/۲۸',notes:'بسته کوچک',history:[{date:'۱۴۰۳/۱۲/۱۵',type:'تماس',note:'علاقه به بسته نوروزی'}]},
{id:3,name:'عمدهفروش بازار آمل',type:'عمدهفروش',city:'آمل',phone:'01213333333',owner:'محمد کریمی',status:'بدهکار',potential:90,creditLimit:800000000,debt:750000000,monthlyAvg:15000000000,lastOrderDays:18,avgInterval:10,nextAction:'وصول چک',nextDate:'۱۴۰۳/۱۲/۲۲',notes:'کنترل اعتبار',history:[{date:'۱۴۰۳/۱۲/۲۰',type:'یادداشت',note:'چک ۵۰۰ میلیون با تاریخ ۲۲'}]},
{id:4,name:'کافه رستوران ساحل',type:'رستوران/کافه',city:'چالوس',phone:'09194444444',owner:'امیر حسینی',status:'فعال',potential:55,creditLimit:150000000,debt:0,monthlyAvg:2000000000,lastOrderDays:5,avgInterval:7,nextAction:'بسته تابستانه',nextDate:'۱۴۰۳/۱۲/۳۰',notes:'تیر-شهریور',history:[]},
{id:5,name:'هایپر شهر',type:'هایپر',city:'قائمشهر',phone:'01235555555',owner:'رضا احمدی',status:'جدید',potential:70,creditLimit:100000000,debt:0,monthlyAvg:0,lastOrderDays:0,avgInterval:0,nextAction:'جلسه معرفی',nextDate:'۱۴۰۳/۱۲/۲۵',notes:'پتانسیل بالا',history:[]},
{id:6,name:'سوپرمارکت کاسپین',type:'سوپرمارکت',city:'بابلسر',phone:'09366666666',owner:'حسین موسوی',status:'فعال',potential:65,creditLimit:200000000,debt:50000000,monthlyAvg:4500000000,lastOrderDays:6,avgInterval:9,nextAction:'کمپین نوروز',nextDate:'۱۴۰۴/۰۱/۰۵',notes:'خرید منظم',history:[]},
{id:7,name:'خشکبار و سوغات رامسر',type:'خشکبارفروشی',city:'رامسر',phone:'09117777777',owner:'سعید نوری',status:'فعال',potential:85,creditLimit:400000000,debt:0,monthlyAvg:8000000000,lastOrderDays:8,avgInterval:10,nextAction:'بسته سوغات',nextDate:'۱۴۰۴/۰۱/۰۳',notes:'فصلی قوی',history:[]},
{id:8,name:'بازار روز تنکابن',type:'عمدهفروش',city:'تنکابن',phone:'09148888888',owner:'سعید نوری',status:'در مذاکره',potential:55,creditLimit:100000000,debt:0,monthlyAvg:1000000000,lastOrderDays:25,avgInterval:14,nextAction:'ارسال نمونه',nextDate:'۱۴۰۳/۱۲/۲۶',notes:'بازار عمده',history:[]},
{id:9,name:'میوه خشک ساری',type:'خشکبارفروشی',city:'ساری',phone:'09129999999',owner:'علی رضایی',status:'فعال',potential:70,creditLimit:300000000,debt:0,monthlyAvg:6000000000,lastOrderDays:3,avgInterval:10,nextAction:'پیگیری',nextDate:'۱۴۰۴/۰۱/۰۲',notes:'',history:[]},
{id:10,name:'رستوران دریا',type:'رستوران/کافه',city:'نوشهر',phone:'09191234567',owner:'امیر حسینی',status:'جدید',potential:45,creditLimit:0,debt:0,monthlyAvg:0,lastOrderDays:0,avgInterval:0,nextAction:'تماس اول',nextDate:'۱۴۰۳/۱۲/۲۷',notes:'',history:[]},
{id:11,name:'هایپر خزر',type:'هایپر',city:'بابلسر',phone:'01142345678',owner:'حسین موسوی',status:'غیرفعال',potential:30,creditLimit:100000000,debt:0,monthlyAvg:0,lastOrderDays:90,avgInterval:15,nextAction:'بررسی مجدد',nextDate:'',notes:'از دست رفته',history:[]}
];
var CU;
try{CU=JSON.parse(localStorage.getItem(CKEY))||CSEED}catch(e){CU=CSEED}
function cSave(){try{localStorage.setItem(CKEY,JSON.stringify(CU))}catch(e){}}

var LOSS_SEED=[
{id:1001,customerId:2,reason:'قیمت بالا',notes:'مشتری معتقد بود قیمت پسته از رقیب ۱۵٪ بالاتر است',by:'حسین موسوی',date:'۱۴۰۳/۱۲/۱۵',lostValue:1500000000},
{id:1002,customerId:3,reason:'مشکل پرداخت',notes:'به دلیل چک برگشتی قبلی، سفارش جدید را رد کرد',by:'محمد کریمی',date:'۱۴۰۳/۱۲/۱۸',lostValue:5000000000},
{id:1003,customerId:5,reason:'رقیب قویتر',notes:'رقیب با تخفیف ویژه و اعتبار ۳۰ روزه وارد شده',by:'رضا احمدی',date:'۱۴۰۳/۱۲/۲۰',lostValue:800000000},
{id:1004,customerId:8,reason:'تحویل دیر',notes:'دو بار سفارش با تأخیر ۳ روزه رسید',by:'سعید نوری',date:'۱۴۰۳/۱۲/۲۲',lostValue:1200000000},
{id:1005,customerId:10,reason:'عدم پیگیری',notes:'هیچکس بعد از تماس اول پیگیری نکرد',by:'امیر حسینی',date:'۱۴۰۳/۱۲/۲۳',lostValue:600000000},
{id:1006,customerId:11,reason:'کیفیت پایین',notes:'شکایت از رطوبت و بوی نامطبوع گردو',by:'حسین موسوی',date:'۱۴۰۳/۱۲/۱۰',lostValue:2000000000},
{id:1007,customerId:2,reason:'تنوع کم',notes:'بستهبندیهای کوچک و تکنفره نداشتیم',by:'حسین موسوی',date:'۱۴۰۳/۱۲/۲۴',lostValue:900000000}
];
var LR;
try{LR=JSON.parse(localStorage.getItem(LKEY))||LOSS_SEED}catch(e){LR=LOSS_SEED}
function lSave(){try{localStorage.setItem(LKEY,JSON.stringify(LR))}catch(e){}}

function gradeTier(v){if(v>=10000000000)return 'الف';if(v>=4000000000)return 'ب';return 'ج'}
function churnOf(c){if(!c.avgInterval||c.avgInterval<=0)return{r:0,label:'جدید',cls:'b-blue',ratio:'—'};var r=c.lastOrderDays/c.avgInterval;var cls=r>=1.7?'b-red':r>=1.2?'b-yellow':'b-green';var lab=r>=1.7?'خطر بالا':r>=1.2?'خطر متوسط':'سالم';return{r:r,label:lab,cls:cls,ratio:fN(r,2)+'×'}}
function tierCls(t){return{'الف':'crm-tier-الف','ب':'crm-tier-ب','ج':'crm-tier-ج'}[t]||'crm-tier-ج'}

function cFilter(){
var q=(document.getElementById('crmSearch').value||'').trim().toLowerCase();
var tf=document.getElementById('crmTierFilter').value;
var cf=document.getElementById('crmCityFilter').value;
var sf=document.getElementById('crmStatusFilter').value;
var sort=document.getElementById('crmSortBy').value;
var arr=CU.filter(function(c){
if(q&&!(c.name.toLowerCase().indexOf(q)>-1||(c.phone||'').indexOf(q)>-1))return false;
if(tf&&gradeTier(c.monthlyAvg)!==tf)return false;
if(cf&&c.city!==cf)return false;
if(sf&&c.status!==sf)return false;
return true;
});
arr.sort(function(a,b){
if(sort==='value')return b.monthlyAvg-a.monthlyAvg;
if(sort==='risk')return churnOf(b).r-churnOf(a).r;
if(sort==='debt')return b.debt-a.debt;
if(sort==='recent')return a.lastOrderDays-b.lastOrderDays;
if(sort==='name')return a.name.localeCompare(b.name,'fa');
return 0;
});
return arr;
}

function cKPIs(){
document.getElementById('crmTotal').textContent=CU.length.toLocaleString('fa-IR');
document.getElementById('crmActive').textContent=CU.filter(function(c){return c.status==='فعال'}).length.toLocaleString('fa-IR');
document.getElementById('crmAtRisk').textContent=CU.filter(function(c){return churnOf(c).r>=1.2}).length.toLocaleString('fa-IR');
document.getElementById('crmDebtor').textContent=CU.filter(function(c){return c.debt>0}).length.toLocaleString('fa-IR');
var sum=CU.reduce(function(s,c){return s+c.monthlyAvg},0);
document.getElementById('crmPortfolio').textContent=sum>=1000000000?fN(sum/1000000000,1)+' میلیارد':fN(sum/1000000,0)+' میلیون';
}

function cRenderTable(){
var arr=cFilter();
var body=document.getElementById('crmBody');
var empty=document.getElementById('crmEmpty');
if(arr.length===0){body.innerHTML='';empty.style.display='block';return}
empty.style.display='none';
body.innerHTML=arr.map(function(c){
var tier=gradeTier(c.monthlyAvg);var ch=churnOf(c);
var debtCls=c.debt>c.creditLimit?'crm-debt-warn':'';
var debtPct=c.creditLimit>0?Math.min(100,(c.debt/c.creditLimit)*100):0;
return '<tr data-id="'+c.id+'"><td><strong>'+esc(c.name)+'</strong><div class="muted" style="font-size:11px">'+esc(c.type)+' · '+esc(c.city)+'</div></td><td><div style="font-size:12px">'+esc(c.owner||'—')+'</div></td><td><span class="crm-tier-badge '+tierCls(tier)+'">'+tier+'</span></td><td><div class="money">'+fMoney(c.monthlyAvg)+'</div></td><td><div style="font-size:12px">'+fN(c.lastOrderDays,0)+' روز پیش</div><div class="muted" style="font-size:11px">عادت: هر '+fN(c.avgInterval,0)+' روز</div></td><td><span class="badge '+ch.cls+'">'+ch.label+'</span><div class="muted" style="font-size:11px;margin-top:2px">'+ch.ratio+'</div></td><td><div class="'+debtCls+'" style="font-size:12px;font-weight:700">'+fMoney(c.debt)+'</div><div class="progress '+(debtPct>85?'danger':debtPct>60?'warn':'')+'" style="margin-top:4px;height:4px"><span style="width:'+debtPct+'%"></span></div><div class="muted" style="font-size:10.5px;margin-top:1px">سقف: '+fMoney(c.creditLimit)+'</div></td><td><div style="font-size:12px">'+esc(c.nextAction||'—')+'</div><div class="muted" style="font-size:11px">'+esc(c.nextDate||'')+'</div></td><td><button class="btn-link" data-del="'+c.id+'">حذف</button></td></tr>';
}).join('');
}

function cRenderPipeline(){
var statuses=['جدید','در مذاکره','فعال','بدهکار','غیرفعال'];
var arr=cFilter();
var cols=statuses.map(function(st){
var list=arr.filter(function(c){return c.status===st});
var cards=list.length?list.map(function(c){
var tier=gradeTier(c.monthlyAvg);
return '<div class="crm-card" data-id="'+c.id+'"><div class="crm-card-name">'+esc(c.name)+'</div><div class="crm-card-meta"><span>'+esc(c.city)+'</span><span class="crm-tier-badge '+tierCls(tier)+'" style="width:22px;height:22px;font-size:10px">'+tier+'</span></div><div class="crm-card-value">'+fMoney(c.monthlyAvg)+'</div></div>';
}).join(''):'<div class="crm-empty" style="padding:14px;font-size:11px">خالی</div>';
return '<div class="crm-pipeline-col"><h4>'+st+'<span class="count">'+list.length+'</span></h4><div class="crm-pipeline-cards">'+cards+'</div></div>';
}).join('');
document.getElementById('crmPipelineView').innerHTML=cols;
}

function cRenderAll(){cKPIs();cRenderTable();cRenderPipeline()}

var EDIT_ID=null;
var DRAWER=document.getElementById('crmDrawer');
function openDrawer(id){
EDIT_ID=id==='new'?null:id;
var d=id==='new'?null:CU.find(function(x){return x.id===id});
var title=d?d.name:'مشتری جدید';
var sub=d?(d.type+' · '+d.city):'فرم افزودن مشتری';
document.getElementById('crmDrawerTitle').textContent=title;
document.getElementById('crmDrawerSubtitle').textContent=sub;
var h=d?(d.history||[]):[];
var timeline=h.length?h.map(function(x){return '<div class="crm-timeline-item"><div class="crm-timeline-head"><span class="crm-timeline-type">'+esc(x.type)+'</span><span class="crm-timeline-date">'+esc(x.date)+'</span></div><div class="crm-timeline-note">'+esc(x.note)+'</div></div>'}).join(''):'<div class="crm-empty" style="padding:12px;font-size:11.5px">هنوز تعاملی ثبت نشده</div>';
document.getElementById('crmDrawerBody').innerHTML=
'<div class="crm-section"><div class="crm-section-title">اطلاعات اصلی</div><div class="crm-form-grid">'+
'<div><label>نام</label><input id="f_name" value="'+esc(d?d.name:'')+'"></div>'+
'<div><label>نوع</label><select id="f_type"><option>خشکبارفروشی</option><option>سوپرمارکت</option><option>هایپر</option><option>عمدهفروش</option><option>رستوران/کافه</option><option>آنلاین</option></select></div>'+
'<div><label>شهر</label><select id="f_city">'+CITIES.map(function(ct){return '<option'+(d&&d.city===ct?' selected':'')+'>'+ct+'</option>'}).join('')+'</select></div>'+
'<div><label>تلفن</label><input id="f_phone" value="'+esc(d?d.phone:'')+'"></div>'+
'<div><label>ویزیتور مالک</label><input id="f_owner" value="'+esc(d?d.owner:'')+'" placeholder="مثلاً علی رضایی"></div>'+
'<div><label>وضعیت</label><select id="f_status">'+['جدید','در مذاکره','فعال','بدهکار','غیرفعال'].map(function(st){return '<option'+(d&&d.status===st?' selected':'')+'>'+st+'</option>'}).join('')+'</select></div>'+
'</div></div>'+
'<div class="crm-section"><div class="crm-section-title">اعتبار و خرید</div><div class="crm-form-grid">'+
'<div><label>سقف اعتبار (ریال)</label><input id="f_creditLimit" type="number" value="'+(d?d.creditLimit:0)+'"></div>'+
'<div><label>بدهی فعلی (ریال)</label><input id="f_debt" type="number" value="'+(d?d.debt:0)+'"></div>'+
'<div><label>فروش ماهانه (ریال)</label><input id="f_monthlyAvg" type="number" value="'+(d?d.monthlyAvg:0)+'"></div>'+
'<div><label>آخرین خرید (روز پیش)</label><input id="f_lastOrderDays" type="number" value="'+(d?d.lastOrderDays:0)+'"></div>'+
'<div><label>چرخه خرید (روز)</label><input id="f_avgInterval" type="number" value="'+(d?d.avgInterval:0)+'"></div>'+
'<div><label>پتانسیل (۰-۱۰۰)</label><input id="f_potential" type="number" min="0" max="100" value="'+(d?d.potential:50)+'"></div>'+
'</div></div>'+
'<div class="crm-section"><div class="crm-section-title">تسک بعدی</div><div class="crm-form-grid">'+
'<div class="full"><label>اقدام بعدی</label><input id="f_nextAction" value="'+esc(d?d.nextAction:'')+'"></div>'+
'<div><label>تاریخ</label><input id="f_nextDate" value="'+esc(d?d.nextDate:'')+'" placeholder="۱۴۰۳/۱۲/۲۵"></div>'+
'<div></div>'+
'<div class="full"><label>یادداشت</label><textarea id="f_notes">'+esc(d?d.notes:'')+'</textarea></div>'+
'</div></div>'+
(d?'<div class="crm-section"><div class="crm-section-title">اقدامات سریع</div><div class="crm-quick-actions"><button data-act="تماس">ثبت تماس</button><button data-act="سفارش">ثبت سفارش</button><button data-act="پرداخت">ثبت پرداخت</button><button data-act="ویزیت">ثبت ویزیت</button></div></div>':'')+
'<div class="crm-section"><div class="crm-section-title">تاریخچه تعاملات</div><div class="crm-timeline">'+timeline+'</div></div>';
if(d){var sel=document.getElementById('f_type');for(var i=0;i<sel.options.length;i++)if(sel.options[i].value===d.type)sel.selectedIndex=i}
document.getElementById('crmDeleteBtn').style.display=d?'inline-flex':'none';
DRAWER.classList.add('open');
}
function closeDrawer(){DRAWER.classList.remove('open');EDIT_ID=null}
document.getElementById('crmDrawerOverlay').addEventListener('click',closeDrawer);
document.getElementById('crmDrawerClose').addEventListener('click',closeDrawer);

document.getElementById('crmSaveBtn').addEventListener('click',function(){
var data={name:document.getElementById('f_name').value.trim(),type:document.getElementById('f_type').value,city:document.getElementById('f_city').value,phone:document.getElementById('f_phone').value.trim(),owner:document.getElementById('f_owner').value.trim(),status:document.getElementById('f_status').value,creditLimit:Number(document.getElementById('f_creditLimit').value)||0,debt:Number(document.getElementById('f_debt').value)||0,monthlyAvg:Number(document.getElementById('f_monthlyAvg').value)||0,lastOrderDays:Number(document.getElementById('f_lastOrderDays').value)||0,avgInterval:Number(document.getElementById('f_avgInterval').value)||0,potential:Number(document.getElementById('f_potential').value)||0,nextAction:document.getElementById('f_nextAction').value.trim(),nextDate:document.getElementById('f_nextDate').value.trim(),notes:document.getElementById('f_notes').value.trim()};
if(!data.name){alert('نام مشتری الزامی است');return}
if(EDIT_ID){var c=CU.find(function(x){return x.id===EDIT_ID});if(c){Object.keys(data).forEach(function(k){c[k]=data[k]})}}
else{data.id=Date.now();data.history=[];CU.unshift(data)}
cSave();cRenderAll();closeDrawer();
refreshLossForms();
});
document.getElementById('crmDeleteBtn').addEventListener('click',function(){
if(!EDIT_ID)return;if(!confirm('این مشتری حذف شود؟'))return;
CU=CU.filter(function(c){return c.id!==EDIT_ID});cSave();cRenderAll();closeDrawer();
refreshLossForms();
});
document.getElementById('crmDrawerBody').addEventListener('click',function(e){
var act=e.target.dataset.act;if(!act)return;
var note=prompt('توضیح ('+act+'):');if(!note)return;
var c=CU.find(function(x){return x.id===EDIT_ID});if(!c)return;
if(!c.history)c.history=[];
var today=new Date();var jd=today.toLocaleDateString('fa-IR');
c.history.unshift({date:jd,type:act,note:note});
cSave();openDrawer(EDIT_ID);
});

document.getElementById('crmBody').addEventListener('click',function(e){
if(e.target.dataset.del){var id=Number(e.target.dataset.del);if(!confirm('حذف شود؟'))return;CU=CU.filter(function(c){return c.id!==id});cSave();cRenderAll();refreshLossForms();return}
var tr=e.target.closest('tr');if(tr&&tr.dataset.id)openDrawer(Number(tr.dataset.id));
});
document.getElementById('crmPipelineView').addEventListener('click',function(e){
var card=e.target.closest('.crm-card');if(card&&card.dataset.id)openDrawer(Number(card.dataset.id));
});
document.getElementById('crmAddBtn').addEventListener('click',function(){openDrawer('new')});

['crmSearch','crmTierFilter','crmCityFilter','crmStatusFilter','crmSortBy'].forEach(function(id){document.getElementById(id).addEventListener('input',cRenderTable)});
['crmSearch','crmTierFilter','crmCityFilter','crmStatusFilter','crmSortBy'].forEach(function(id){document.getElementById(id).addEventListener('input',cRenderPipeline)});

document.querySelectorAll('.crm-view-toggle button').forEach(function(b){b.addEventListener('click',function(){
document.querySelectorAll('.crm-view-toggle button').forEach(function(x){x.classList.remove('active')});
b.classList.add('active');
var v=b.dataset.view;
document.getElementById('crmTableView').style.display=v==='table'?'block':'none';
document.getElementById('crmPipelineView').style.display=v==='pipeline'?'grid':'none';
})});

document.getElementById('crmExportBtn').addEventListener('click',function(){
var arr=cFilter();
var rows=[['نام','نوع','شهر','مالک','دسته','وضعیت','فروش ماهانه','بدهی','سقف اعتبار','آخرین خرید (روز)','چرخه خرید','ریسک','اقدام بعدی','تاریخ']];
arr.forEach(function(c){rows.push([c.name,c.type,c.city,c.owner||'',gradeTier(c.monthlyAvg),c.status,c.monthlyAvg,c.debt,c.creditLimit,c.lastOrderDays,c.avgInterval,churnOf(c).label,c.nextAction||'',c.nextDate||''])});
var csv=rows.map(function(r){return r.map(function(x){return '"'+String(x).replace(/"/g,'""')+'"'}).join(',')}).join('\n');
var blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});
var url=URL.createObjectURL(blob);var a=document.createElement('a');a.href=url;a.download='مشتریان.csv';document.body.appendChild(a);a.click();document.body.removeChild(a);URL.revokeObjectURL(url);
});

var citySel=document.getElementById('crmCityFilter');
CITIES.forEach(function(ct){var o=document.createElement('option');o.value=ct;o.textContent=ct;citySel.appendChild(o)});

/* ================= LOSS ================= */
var lossReasonChart=null,lossByChart=null;

function refreshLossForms(){
var sel=document.getElementById('lossCustomer');
if(!sel)return;
sel.innerHTML='<option value="">انتخاب مشتری...</option>'+CU.map(function(c){return '<option value="'+c.id+'">'+esc(c.name)+' — '+esc(c.city)+'</option>'}).join('');
var bySel=document.getElementById('lossBy');
if(bySel){
var owners={};
CU.forEach(function(c){if(c.owner)owners[c.owner]=1});
['علی رضایی','حسین موسوی','محمد کریمی','رضا احمدی','امیر حسینی','سعید نوری'].forEach(function(o){owners[o]=1});
bySel.innerHTML=Object.keys(owners).map(function(o){return '<option>'+esc(o)+'</option>'}).join('');
}
var d=document.getElementById('lossDate');
if(d&&!d.value){var today=new Date();d.value=today.toLocaleDateString('fa-IR')}
}

function renderLossTable(){
var body=document.getElementById('lossBody');
var empty=document.getElementById('lossEmpty');
if(!body)return;
var sorted=LR.slice().sort(function(a,b){return b.id-a.id});
if(sorted.length===0){body.innerHTML='';empty.style.display='block'}
else{
empty.style.display='none';
body.innerHTML=sorted.map(function(r){
var c=CU.find(function(x){return x.id===r.customerId});
var cname=c?c.name:'—';
var ccity=c?c.city:'—';
return '<tr><td><strong>'+esc(cname)+'</strong></td><td>'+esc(ccity)+'</td><td><span class="badge b-red">'+esc(r.reason)+'</span></td><td style="font-size:12px;max-width:260px">'+esc(r.notes||'')+'</td><td><span class="badge b-blue">'+esc(r.by||'—')+'</span></td><td style="font-size:12px">'+esc(r.date||'—')+'</td><td class="money" style="color:#dc2626;font-weight:700">'+fMoney(r.lostValue||0)+'</td><td><button class="btn-link" data-loss-del="'+r.id+'">حذف</button></td></tr>';
}).join('');
}
}

function renderLossKPIs(){
if(!document.getElementById('lrTotal'))return;
document.getElementById('lrTotal').textContent=LR.length.toLocaleString('fa-IR');
var uniq={};LR.forEach(function(r){uniq[r.customerId]=1});
document.getElementById('lrUnique').textContent=Object.keys(uniq).length.toLocaleString('fa-IR');
var counts={};LR.forEach(function(r){counts[r.reason]=(counts[r.reason]||0)+1});
var top='—',max=0;
Object.keys(counts).forEach(function(k){if(counts[k]>max){max=counts[k];top=k}});
document.getElementById('lrTop').textContent=top;
var lostSum=LR.reduce(function(s,r){return s+(Number(r.lostValue)||0)},0);
document.getElementById('lrValue').textContent=lostSum>=1000000000?fN(lostSum/1000000000,1)+' میلیارد':fN(lostSum/1000000,0)+' میلیون';
}

function renderLossCharts(){
if(!document.getElementById('lossReasonChart'))return;
var counts={};LR.forEach(function(r){counts[r.reason]=(counts[r.reason]||0)+1});
var labels=Object.keys(counts);var data=labels.map(function(k){return counts[k]});
var palette=['#ef4444','#f59e0b','#3b82f6','#8b5cf6','#0d9488','#f97316','#14b8a6','#ec4899','#64748b'];
if(lossReasonChart)lossReasonChart.destroy();
lossReasonChart=new Chart(document.getElementById('lossReasonChart'),{type:'doughnut',data:{labels:labels,datasets:[{data:data,backgroundColor:palette.slice(0,labels.length),borderWidth:4,borderColor:'#fff',hoverOffset:6}]},options:{responsive:!0,maintainAspectRatio:!1,cutout:'55%',plugins:{legend:{position:'bottom',rtl:!0,textDirection:'rtl',labels:{padding:10,boxWidth:10,boxHeight:10,usePointStyle:!0}},tooltip:{rtl:!0,textDirection:'rtl',callbacks:{label:function(c){return ' '+c.label+': '+fN(c.parsed,0)+' مورد'}}}}}});
var byCounts={};LR.forEach(function(r){byCounts[r.by||'نامشخص']=(byCounts[r.by||'نامشخص']||0)+1});
var byLabels=Object.keys(byCounts);var byData=byLabels.map(function(k){return byCounts[k]});
var byPalette=['#0d9488','#14b8a6','#f59e0b','#3b82f6','#8b5cf6','#f97316'];
if(lossByChart)lossByChart.destroy();
lossByChart=new Chart(document.getElementById('lossByChart'),{type:'bar',data:{labels:byLabels,datasets:[{label:'تعداد ثبت',data:byData,backgroundColor:byPalette.slice(0,byLabels.length),borderRadius:6,borderSkipped:!1}]},options:{responsive:!0,maintainAspectRatio:!1,indexAxis:'y',plugins:{legend:{display:!1},tooltip:{rtl:!0,textDirection:'rtl',callbacks:{label:function(c){return ' '+fN(c.parsed.x,0)+' مورد'}}}},scales:{x:{beginAtZero:!0,ticks:{callback:function(v){return fN(v,0)}},grid:{color:'#f1f5f9'},border:{display:!1}},y:{grid:{display:!1},border:{display:!1}}}}});
}

function renderLossAll(){renderLossKPIs();renderLossTable();renderLossCharts()}

var lossForm=document.getElementById('lossForm');
if(lossForm){
lossForm.addEventListener('submit',function(e){
e.preventDefault();
var f=new FormData(e.target);
var cid=Number(f.get('customerId'));
if(!cid){alert('مشتری را انتخاب کنید');return}
var reason=f.get('reason');
var by=f.get('by');
var date=(f.get('date')||'').trim();
var notes=(f.get('notes')||'').trim();
var cust=CU.find(function(c){return c.id===cid});
var lostValue=cust?Number(cust.monthlyAvg)||0:0;
var rec={id:Date.now(),customerId:cid,reason:reason,by:by,date:date||new Date().toLocaleDateString('fa-IR'),notes:notes,lostValue:lostValue};
LR.unshift(rec);lSave();renderLossAll();
e.target.reset();refreshLossForms();
});
document.getElementById('lossBody').addEventListener('click',function(e){
var id=e.target.dataset.lossDel;if(!id)return;
if(!confirm('این دلیل حذف شود؟'))return;
LR=LR.filter(function(r){return String(r.id)!==String(id)});
lSave();renderLossAll();
});
}

refreshLossForms();
cRenderAll();
renderLossAll();

setTimeout(function(){
try{
var d=document.getElementById('kpiCategories');
if(!d)return;
if(d.innerHTML.replace(/\s/g,'').length<50){iK();}
}catch(e){console.warn('kpi-fallback',e)}
},600);

})();
