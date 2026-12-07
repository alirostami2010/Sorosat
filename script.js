window.addEventListener('error',function(e){try{var d=document.getElementById('_err');if(!d){d=document.createElement('div');d.id='_err';d.style.cssText='position:fixed;bottom:0;right:0;left:0;background:#fee2e2;color:#991b1b;padding:12px;z-index:99999;font-family:tahoma;direction:rtl;font-size:13px;border-top:3px solid #ef4444';document.body.appendChild(d)}d.textContent='خطا: '+e.message+' (خط '+(e.lineno||'?')+')'}catch(x){}});
(function(){
'use strict';
if(typeof Chart==='undefined'){throw new Error('Chart.js لود نشد')}
var Q=document.querySelectorAll('.tab-btn'),P=document.querySelectorAll('.tab-panel');
var SI=0,AI=0,FI=0;
Q.forEach(function(b){b.addEventListener('click',function(){
Q.forEach(function(x){x.classList.remove('active')});
P.forEach(function(p){p.classList.remove('active')});
b.classList.add('active');
document.getElementById(b.dataset.tab).classList.add('active');
if(b.dataset.tab==='sales'&&!SI){SI=1;setTimeout(iS,50)}
if(b.dataset.tab==='advanced'&&!AI){AI=1;setTimeout(iA,50)}
if(b.dataset.tab==='forecast'&&!FI){FI=1;setTimeout(iF,50)}
})});

Chart.defaults.font.family='Vazirmatn,Tahoma,sans-serif';
Chart.defaults.color='#64748b';
Chart.defaults.font.size=12;

function fN(n,d){d=d||1;var v=Number(n);return v.toLocaleString('fa-IR',{minimumFractionDigits:v%1===0?0:d,maximumFractionDigits:d})}
function stat(p){if(p>=100)return['b-green','عالی'];if(p>=90)return['b-blue','خوب'];if(p>=80)return['b-yellow','قابل قبول'];return['b-red','نیاز به توجه']}
function progC(p){return p>=100?'':p>=85?'warn':'danger'}
function dlC(d){return d>0.5?'delta-up':d<-0.5?'delta-down':'delta-flat'}
function dlT(d){return (d>0.5?'▲':d<-0.5?'▼':'●')+' '+fN(Math.abs(d),1)+'٪'}

var SP=[
{n:'علی رضایی',r:'ساری',ro:'مسیر ۱',t:35,a:38.2,c:96,re:1.6,v:356,pv:102,so:36.2,pf:{s:96,l:92,p:88,d:90}},
{n:'حسین موسوی',r:'بابل',ro:'مسیر ۲',t:32,a:30.1,c:94,re:2.2,v:322,pv:91,so:29.5,pf:{s:90,l:86,p:82,d:82}},
{n:'محمد کریمی',r:'آمل و لاریجان',ro:'مسیر ۳',t:30,a:25.8,c:89,re:3.4,v:289,pv:88,so:22.8,pf:{s:78,l:72,p:65,d:74}},
{n:'رضا احمدی',r:'قائم‌شهر و جویبار',ro:'مسیر ۴',t:28,a:24.9,c:87,re:3.1,v:298,pv:92,so:23.2,pf:{s:82,l:78,p:75,d:78}},
{n:'امیر حسینی',r:'چالوس و نوشهر',ro:'مسیر ۵',t:26,a:22.4,c:92,re:2.7,v:276,pv:85,so:21.6,pf:{s:92,l:88,p:84,d:88}},
{n:'سعید نوری',r:'رامسر و تنکابن',ro:'مسیر ۶',t:24,a:19.2,c:83,re:4.1,v:251,pv:86,so:17.9,pf:{s:72,l:68,p:60,d:72}}
];
var RT=[
{r:'مسیر ۱',rg:'ساری',o:'علی رضایی',c:68,cv:94},
{r:'مسیر ۲',rg:'بابل',o:'حسین موسوی',c:62,cv:91},
{r:'مسیر ۳',rg:'آمل و لاریجان',o:'محمد کریمی',c:58,cv:86},
{r:'مسیر ۴',rg:'قائم‌شهر و جویبار',o:'رضا احمدی',c:54,cv:88},
{r:'مسیر ۵',rg:'چالوس و نوشهر',o:'امیر حسینی',c:49,cv:89},
{r:'مسیر ۶',rg:'رامسر و تنکابن',o:'سعید نوری',c:45,cv:82}
];
var CO=[
{tr:'A — VIP',c:42,s:92.5,co:2.1,g:22},
{tr:'B — توسعه‌پذیر',c:89,s:49.8,co:2.8,g:18},
{tr:'C — خرد/تنوع',c:156,s:18.3,co:1.9,g:12}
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
var PR=[
{n:'پسته احمدآقایی',u:'کیلوگرم',fl:4200000,cu:4850000,ce:5400000},
{n:'بادام درختی',u:'کیلوگرم',fl:2800000,cu:3100000,ce:3500000},
{n:'گردو',u:'کیلوگرم',fl:1900000,cu:2150000,ce:2400000},
{n:'میوه خشک مخلوط',u:'کیلوگرم',fl:850000,cu:920000,ce:1050000}
];
var SE=[
{m:'فروردین',mt:2.2},{m:'اردیبهشت',mt:1},{m:'خرداد',mt:1},
{m:'تیر',mt:1.8},{m:'مرداد',mt:1.8},{m:'شهریور',mt:1.8},
{m:'مهر',mt:1},{m:'آبان',mt:1},{m:'آذر',mt:1.5},
{m:'دی',mt:1},{m:'بهمن',mt:1},{m:'اسفند',mt:2.2}
];
var FN=[
{s:'سرنخ',c:240,r:100},{s:'تماس اول',c:180,r:75},
{s:'مذاکره',c:120,r:66.7},{s:'ارسال نمونه',c:85,r:70.8},
{s:'سفارش اول',c:58,r:68.2},{s:'مشتری فعال',c:47,r:81}
];

try{new Chart(document.getElementById('salesChart'),{type:'line',data:{labels:['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],datasets:[{label:'فروش',data:[820,910,880,1040,980,1120],borderColor:'#0d9488',backgroundColor:function(c){var g=c.chart.ctx.createLinearGradient(0,0,0,280);g.addColorStop(0,'rgba(13,148,136,.22)');g.addColorStop(1,'rgba(13,148,136,0)');return g},fill:!0,tension:.4,borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#0d9488',pointBorderColor:'#fff',pointBorderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{rtl:!0,textDirection:'rtl',labels:{boxWidth:10,boxHeight:10,usePointStyle:!0}}},scales:{y:{ticks:{callback:function(v){return v.toLocaleString('fa-IR')}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{ticks:{maxRotation:0},grid:{display:!1},border:{display:!1}}}}})}catch(e){console.warn(e)}

try{new Chart(document.getElementById('channelChart'),{type:'doughnut',data:{labels:['خشکبارفروشی','سوپرمارکت','عمده‌فروش','آنلاین'],datasets:[{data:[42,28,20,10],backgroundColor:['#0d9488','#14b8a6','#f59e0b','#3b82f6'],borderWidth:4,borderColor:'#fff',hoverOffset:6}]},options:{responsive:!0,maintainAspectRatio:!1,cutout:'65%',plugins:{legend:{position:'bottom',rtl:!0,textDirection:'rtl',labels:{padding:12,boxWidth:10,boxHeight:10,usePointStyle:!0}}}}})}catch(e){console.warn(e)}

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
try{new Chart(document.getElementById('targetChart'),{type:'bar',data:{labels:s.map(function(p){return p.n}),datasets:[{label:'هدف',data:s.map(function(p){return p.t}),backgroundColor:'rgba(148,163,184,.55)',borderRadius:6},{label:'فروش',data:s.map(function(p){return p.a}),backgroundColor:s.map(function(p){return p.a>=p.t?'#0d9488':'#5eead4'}),borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{rtl:!0,textDirection:'rtl',labels:{boxWidth:10,boxHeight:10,usePointStyle:!0}}},scales:{y:{ticks:{callback:function(v){return fN(v,0)+'B'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1},ticks:{maxRotation:30}}}}})}catch(e){console.warn(e)}
try{new Chart(document.getElementById('trendSalesChart'),{type:'line',data:{labels:['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],datasets:[{label:'فروش',data:[118,124,135,148,152,160.6],borderColor:'#0d9488',backgroundColor:function(c){var g=c.chart.ctx.createLinearGradient(0,0,0,280);g.addColorStop(0,'rgba(13,148,136,.25)');g.addColorStop(1,'rgba(13,148,136,0)');return g},fill:!0,tension:.4,borderWidth:3,pointRadius:5,pointBackgroundColor:'#0d9488',pointBorderColor:'#fff',pointBorderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{rtl:!0,textDirection:'rtl',labels:{boxWidth:10,boxHeight:10,usePointStyle:!0}}},scales:{y:{ticks:{callback:function(v){return fN(v,0)+'B'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1}}}}})}catch(e){console.warn(e)}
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
var av=(p.pf.s+p.pf.l+p.pf.p+p.pf.d)/4;
var cls=av>=85?'excellent':av>=75?'warning':'critical';
var sc=av>=85?'#10b981':av>=75?'#f59e0b':'#ef4444';
return '<div class="perfect-card '+cls+'"><div class="perfect-head"><div><div class="perfect-name">'+p.n+'</div><div class="perfect-city">'+p.r+'</div></div><div class="perfect-score" style="color:'+sc+'">'+fN(av,1)+'</div></div><div class="perfect-rows"><div class="perfect-row"><span class="label">عکس قفسه</span><div class="bar"><span style="width:'+p.pf.s+'%"></span></div><span class="val">'+p.pf.s+'</span></div><div class="perfect-row"><span class="label">چیدمان</span><div class="bar"><span style="width:'+p.pf.l+'%"></span></div><span class="val">'+p.pf.l+'</span></div><div class="perfect-row"><span class="label">POSM</span><div class="bar"><span style="width:'+p.pf.p+'%"></span></div><span class="val">'+p.pf.p+'</span></div><div class="perfect-row"><span class="label">تخفیف</span><div class="bar"><span style="width:'+p.pf.d+'%"></span></div><span class="val">'+p.pf.d+'</span></div></div></div>';
}).join('');
document.getElementById('costBody').innerHTML=CO.map(function(c){
var pct=(c.co/c.s)*100;
var b=pct<3?'b-green':pct<6?'b-yellow':'b-red';
var l=pct<3?'بازده بالا':pct<6?'قابل قبول':'نیاز به بهینه';
var nt=c.g-pct;
return '<tr><td><strong>'+c.tr+'</strong></td><td>'+c.c.toLocaleString('fa-IR')+'</td><td class="money">'+fN(c.s,1)+'</td><td class="money">'+fN(c.co,1)+'</td><td><span style="font-weight:700;color:'+(pct>5?'#dc2626':'#0f172a')+'">'+fN(pct,1)+'٪</span></td><td><strong style="color:'+(nt>15?'#166534':nt>8?'#92400e':'#991b1b')+'">'+fN(nt,1)+'٪</strong></td><td><span class="badge '+b+'">'+l+'</span></td></tr>';
}).join('');
document.getElementById('churnBody').innerHTML=CH.map(function(c){
var rt=c.lo/c.av,b,l,a;
if(rt>=1.7){b='b-red';l='خطر بالا';a='تماس فوری + پیشنهاد تخفیف'}
else if(rt>=1.2){b='b-yellow';l='خطر متوسط';a='ویزیت اضافه + بررسی دلیل'}
else{b='b-green';l='سالم';a='ادامه برنامه عادی'}
return '<tr><td><strong>'+c.n+'</strong></td><td>'+c.ct+'</td><td>'+fN(c.lo,0)+' روز</td><td>هر '+fN(c.av,0)+' روز</td><td><span style="font-weight:700;color:'+(rt>=1.7?'#dc2626':rt>=1.2?'#92400e':'#166534')+'">'+fN(rt,2)+'×</span></td><td><span class="badge '+b+'">'+l+'</span></td><td>'+a+'</td></tr>';
}).join('');
document.getElementById('pricingList').innerHTML=PR.map(function(p){
var pos=((p.cu-p.fl)/(p.ce-p.fl))*100;
var fm=function(n){return (n/1000000).toLocaleString('fa-IR',{minimumFractionDigits:1,maximumFractionDigits:1})+'M'};
return '<div class="pricing-item"><div class="pricing-head"><span class="pricing-name">'+p.n+' <small style="color:#64748b;font-size:11px">/'+p.u+'</small></span><span class="pricing-now">'+fm(p.cu)+' ریال</span></div><div class="pricing-track"><div class="pricing-pointer" style="right:'+pos+'%"></div></div><div class="pricing-labels"><span>کف <strong>'+fm(p.fl)+'</strong></span><span>سقف <strong>'+fm(p.ce)+'</strong></span></div></div>';
}).join('');
}catch(e){console.warn('advanced',e)}
}
function iA(){rAdv()}

function iF(){
try{new Chart(document.getElementById('seasonChart'),{type:'bar',data:{labels:SE.map(function(s){return s.m}),datasets:[{label:'ضریب',data:SE.map(function(s){return s.mt}),backgroundColor:SE.map(function(s){return s.mt>=2?'#f59e0b':s.mt>=1.5?'#14b8a6':'#94a3b8'}),borderRadius:6}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{display:!1}},scales:{y:{beginAtZero:!0,ticks:{callback:function(v){return fN(v,1)+'×'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1},ticks:{maxRotation:45,font:{size:10}}}}}})}catch(e){console.warn(e)}
try{new Chart(document.getElementById('forecastChart'),{type:'line',data:{labels:['فرو','ارد','خرد','تیر','مرد','شهر','مهر','آبا','آذر','دی','بهم','اسف'],datasets:[{label:'واقعی',data:[118,124,135,148,152,160.6,null,null,null,null,null,null],borderColor:'#0d9488',backgroundColor:function(c){var g=c.chart.ctx.createLinearGradient(0,0,0,280);g.addColorStop(0,'rgba(13,148,136,.25)');g.addColorStop(1,'rgba(13,148,136,0)');return g},fill:!0,tension:.4,borderWidth:3,pointRadius:5,pointBackgroundColor:'#0d9488',pointBorderColor:'#fff',pointBorderWidth:2},{label:'پیش‌بینی',data:[null,null,null,null,null,160.6,112,108,155,102,105,220],borderColor:'#f59e0b',backgroundColor:'rgba(245,158,11,.08)',fill:!0,tension:.4,borderWidth:3,borderDash:[6,4],pointRadius:5,pointBackgroundColor:'#f59e0b',pointBorderColor:'#fff',pointBorderWidth:2}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{rtl:!0,textDirection:'rtl',labels:{boxWidth:10,boxHeight:10,usePointStyle:!0}}},scales:{y:{ticks:{callback:function(v){return fN(v,0)+'B'}},grid:{color:'#f1f5f9'},border:{display:!1}},x:{grid:{display:!1},border:{display:!1},ticks:{maxRotation:45,font:{size:10}}}}}})}catch(e){console.warn(e)}
try{document.getElementById('funnelBody').innerHTML=FN.map(function(f,i){var w=Math.max(35,(f.c/240)*100);return '<div class="funnel-stage" style="width:'+w+'%"><span>'+f.s+'</span><small>'+f.c.toLocaleString('fa-IR')+(i>0?' <span class="rate">'+fN(f.r,0)+'٪</span>':'')+'</small></div>'}).join('')}catch(e){console.warn(e)}
}

var KEY='ajil_crm_v1';
var SEED=[
{id:1,name:'فروشگاه آجیل یاس',type:'خشکبارفروشی',city:'ساری',phone:'0912...',status:'فعال',potential:80,next:'پیگیری سفارش نوروز',notes:'خوش‌حساب'},
{id:2,name:'سوپرمارکت البرز',type:'سوپرمارکت',city:'بابل',phone:'0935...',status:'در مذاکره',potential:60,next:'ارسال پیش‌فاکتور',notes:'بسته کوچک'},
{id:3,name:'عمده‌فروش بازار آمل',type:'عمده‌فروش',city:'آمل',phone:'0121...',status:'بدهکار',potential:90,next:'وصول چک',notes:'کنترل اعتبار'},
{id:4,name:'کافه رستوران ساحل',type:'رستوران/کافه',city:'چالوس',phone:'0919...',status:'فعال',potential:55,next:'بسته تابستانه',notes:'تیر-شهریور'},
{id:5,name:'هایپر شهر',type:'هایپر',city:'قائم‌شهر',phone:'0123...',status:'جدید',potential:70,next:'جلسه معرفی',notes:'پتانسیل بالا'},
{id:6,name:'سوپرمارکت کاسپین',type:'سوپرمارکت',city:'بابلسر',phone:'0936...',status:'فعال',potential:65,next:'کمپین نوروز',notes:'خرید منظم'},
{id:7,name:'خشکبار سوغات رامسر',type:'خشکبارفروشی',city:'رامسر',phone:'0911...',status:'فعال',potential:85,next:'بسته سوغات',notes:'فصلی قوی'},
{id:8,name:'بازار روز تنکابن',type:'عمده‌فروش',city:'تنکابن',phone:'0914...',status:'در مذاکره',potential:55,next:'ارسال نمونه',notes:'بازار عمده'}
];

var CU;
try{CU=JSON.parse(localStorage.getItem(KEY))||SEED}catch(e){CU=SEED}
function save(){try{localStorage.setItem(KEY,JSON.stringify(CU))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]})}
function sc(s){return{'فعال':'b-green','در مذاکره':'b-yellow','بدهکار':'b-red','جدید':'b-blue','غیرفعال':'b-gray'}[s]||'b-gray'}

function rC(){
try{
document.getElementById('crmBody').innerHTML=CU.map(function(c){
return '<tr><td><strong>'+esc(c.name)+'</strong><div class="muted" style="font-size:11.5px">'+esc(c.notes||'')+'</div></td><td>'+esc(c.type)+'</td><td>'+esc(c.city)+'</td><td>'+esc(c.phone)+'</td><td><span class="badge '+sc(c.status)+'">'+esc(c.status)+'</span></td><td>'+esc(c.potential)+'٪</td><td>'+esc(c.next)+'</td><td><button class="btn-link" data-d="'+c.id+'">حذف</button></td></tr>';
}).join('');
document.getElementById('crmTotal').textContent=CU.length.toLocaleString('fa-IR');
document.getElementById('crmActive').textContent=CU.filter(function(c){return c.status==='فعال'}).length.toLocaleString('fa-IR');
document.getElementById('crmHigh').textContent=CU.filter(function(c){return Number(c.potential)>=70}).length.toLocaleString('fa-IR');
document.getElementById('crmOverdue').textContent=CU.filter(function(c){return c.status==='بدهکار'}).length.toLocaleString('fa-IR');
}catch(e){console.warn('crm',e)}
}

document.getElementById('customerForm').addEventListener('submit',function(e){
e.preventDefault();
var f=new FormData(e.target);
var c={id:Date.now(),name:String(f.get('name')||'').trim(),type:f.get('type'),city:String(f.get('city')||'').trim(),phone:String(f.get('phone')||'').trim(),status:f.get('status'),potential:Number(f.get('potential')||0),next:String(f.get('next')||'').trim(),notes:String(f.get('notes')||'').trim()};
if(!c.name)return;
CU.unshift(c);save();rC();e.target.reset();
});

document.getElementById('crmBody').addEventListener('click',function(e){
var id=e.target.dataset.d;
if(!id)return;
CU=CU.filter(function(c){return String(c.id)!==String(id)});
save();rC();
});

rC();
})();
