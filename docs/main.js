(function(){
  var D = window.TA_DATA;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var AMBER='#F5B301', AMBER2='#FFC845', BLUE='#2C66C4', BLUE2='#7FA6E6', INK='#A9B8D0', GRID='rgba(231,238,249,.10)';
  function fmt(el,v){
    var f=el.dataset.fmt;
    if(f==='int'){el.textContent=Math.round(v).toLocaleString('en-US');}
    else if(f==='plus'){el.textContent=Math.round(v).toLocaleString('en-US')+'+';}
    else{el.textContent=D.peso(v,2);}
  }
  function count(el){var target=D[el.dataset.count]; if(reduce){fmt(el,target);return;}
    var t0=performance.now(),dur=1600;(function step(t){var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);fmt(el,p<1?target*e:target);if(p<1)requestAnimationFrame(step);})(t0);}
  function show(el){el.classList.add('in');
    el.querySelectorAll('[data-count]').forEach(function(c){if(!c.dataset.done){c.dataset.done=1;count(c);}});
    if(el.matches('[data-count]')&&!el.dataset.done){el.dataset.done=1;count(el);}}
  var els=document.querySelectorAll('.rv, .stat, .kpi');
  if(!('IntersectionObserver' in window)||reduce){els.forEach(show);}
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target);}});},{threshold:.15,rootMargin:'0px 0px -5% 0px'});els.forEach(function(el){io.observe(el);});}
  window.__revealAll=function(){els.forEach(show);};

  function p0(n){return D.peso(n,0);}
  function p2(n){return D.peso(n,2);}

  /* ---------- Charts ---------- */
  var charts={};
  if(window.Chart){
    Chart.defaults.color=INK;
    Chart.defaults.font.family="'Inter',system-ui,sans-serif";
    Chart.defaults.borderColor=GRID;
    if(reduce){Chart.defaults.animation=false;}
    var tip={backgroundColor:'rgba(6,27,60,.96)',borderColor:'rgba(245,179,1,.5)',borderWidth:1,padding:12,titleColor:'#fff',bodyColor:'#EEF3FA',displayColors:true};
    var moneyAxis={ticks:{callback:function(v){return '\u20B1'+(v/1e6).toFixed(0)+'M';}},grid:{color:GRID},border:{display:false}};
    function mk(id,cfg){var c=document.getElementById(id); if(!c)return null; var ch=new Chart(c,cfg); charts[id]=ch; return ch;}

    mk('chSales',{type:'bar',data:{labels:['2025 (full year)','2026 YTD (Jan 1 to Dec 12)'],datasets:[
      {label:'Main branch gross sales (owner reported)',data:[D.main2025,D.main2026ytd],backgroundColor:BLUE,borderRadius:6,stack:'s'},
      {label:'Est. franchise royalties (estimate)',data:[D.fee2025,D.fee2026ytd],backgroundColor:AMBER,borderRadius:6,stack:'s'}]},
      options:{responsive:true,maintainAspectRatio:false,scales:{x:{stacked:true,grid:{display:false}},y:Object.assign({stacked:true,beginAtZero:true},moneyAxis)},
        plugins:{legend:{position:'bottom',labels:{boxWidth:12,usePointStyle:true}},tooltip:Object.assign({},tip,{callbacks:{label:function(c){return ' '+c.dataset.label+': '+p2(c.parsed.y);},footer:function(items){var s=0;items.forEach(function(i){s+=i.parsed.y;});return 'Combined: '+p2(s);}}})}}});

    mk('chMix',{type:'doughnut',data:{labels:['Main branch sales, 2025 + 2026 YTD (reported)','Est. royalties, 2025 + 2026 YTD (estimate)','Potential annual renewals, 9 branches (per year)'],
      datasets:[{data:[D.mainTotal,D.feeTotal,D.renewalsAll],backgroundColor:[BLUE,AMBER,'rgba(245,179,1,.35)'],borderColor:'#0A1F42',borderWidth:3,hoverOffset:8}]},
      options:{responsive:true,maintainAspectRatio:false,cutout:'62%',plugins:{legend:{position:'bottom',labels:{boxWidth:12,usePointStyle:true,padding:12}},tooltip:Object.assign({},tip,{callbacks:{label:function(c){return ' '+p2(c.parsed);}}})}}});

    mk('chProj',{type:'bar',data:{labels:['2026 est. royalties (pro-rated)','2027 royalties + 4 renewals','2028 onward royalties + renewals'],datasets:[
      {label:'Est. royalties',data:[0,0,0],backgroundColor:AMBER,borderRadius:6,stack:'p'},
      {label:'Renewal fees (if renewed)',data:[0,0,0],backgroundColor:BLUE2,borderRadius:6,stack:'p'}]},
      options:{responsive:true,maintainAspectRatio:false,scales:{x:{stacked:true,grid:{display:false}},y:{stacked:true,beginAtZero:true,ticks:{callback:function(v){return '\u20B1'+(v/1000).toLocaleString('en-US')+'k';}},grid:{color:GRID},border:{display:false}}},
        plugins:{legend:{position:'bottom',labels:{boxWidth:12,usePointStyle:true}},tooltip:Object.assign({},tip,{callbacks:{label:function(c){return ' '+c.dataset.label+': '+p0(c.parsed.y);},footer:function(items){var s=0;items.forEach(function(i){s+=i.parsed.y;});return 'Total: '+p0(s);}}})}}});

    mk('chReach',{type:'bar',data:{labels:['Facebook Page followers','Students enrolled since 2024'],datasets:[{data:[D.fbFollowers,D.students],backgroundColor:[BLUE,AMBER],borderRadius:8}]},
      options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,scales:{x:{beginAtZero:true,grid:{color:GRID},border:{display:false}},y:{grid:{display:false}}},plugins:{legend:{display:false},tooltip:Object.assign({},tip,{displayColors:false,callbacks:{label:function(c){return ' '+c.parsed.x.toLocaleString('en-US')+'+';}}})}}});

    mk('chInv',{type:'bar',data:{labels:['Chairs','CCTV cameras','Air conditioners (2.5 HP)','Desktop computers','Laptops','Tables','TV (42 in)'],datasets:[{data:[50,8,2,2,2,2,1],backgroundColor:AMBER2,borderRadius:6}]},
      options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,scales:{x:{beginAtZero:true,ticks:{precision:0},grid:{color:GRID},border:{display:false}},y:{grid:{display:false}}},plugins:{legend:{display:false},tooltip:Object.assign({},tip,{displayColors:false,callbacks:{label:function(c){return ' '+c.parsed.x+' pcs';}}})}}});
  }

  /* ---------- Calculator ---------- */
  var slS=document.getElementById('sl-sales'), slR=document.getElementById('sl-ren');
  function calc(){
    if(!slS||!slR)return;
    var sales=+slS.value, ren=+slR.value;
    var roy=D.branches*sales*D.royaltyRate; var royYear=roy*12;
    var renIncome=ren*D.renewalFee;
    document.getElementById('v-sales').textContent=p0(sales);
    document.getElementById('v-ren').textContent=ren;
    document.getElementById('o-month').textContent=p0(roy);
    document.getElementById('o-year').textContent=p0(royYear);
    document.getElementById('o-ren').textContent=p0(renIncome);
    document.getElementById('o-total').textContent=p0(royYear+renIncome);
    var ch=charts.chProj; if(ch){
      ch.data.datasets[0].data=[royYear*D.days2026/365,royYear,royYear];
      ch.data.datasets[1].data=[0,Math.min(ren,D.renew2027)*D.renewalFee,renIncome];
      ch.update(reduce?'none':undefined);}
  }
  if(slS&&slR){slS.addEventListener('input',calc);slR.addEventListener('input',calc);calc();}

  /* ---------- Map ---------- */
  var mapEl=document.getElementById('leaflet'), map=null, groups={}, markers={}, current='hubs', boundsPts={};
  function pin(n,cls){return L.divIcon({className:'',html:'<div class="pin '+(cls||'')+'"><span>'+n+'</span></div>',iconSize:[30,30],iconAnchor:[15,30],popupAnchor:[0,-28]});}
  function hull(pts){
    pts=pts.slice().sort(function(a,b){return a[1]-b[1]||a[0]-b[0];});
    function cr(o,a,b){return (a[1]-o[1])*(b[0]-o[0])-(a[0]-o[0])*(b[1]-o[1]);}
    var lo=[],up=[],i;
    for(i=0;i<pts.length;i++){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],pts[i])<=0)lo.pop();lo.push(pts[i]);}
    for(i=pts.length-1;i>=0;i--){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],pts[i])<=0)up.pop();up.push(pts[i]);}
    up.pop();lo.pop();return lo.concat(up);}
  function legend(set){
    var lg=document.getElementById('legend'); if(!lg)return;
    lg.innerHTML=set==='hubs'?'<span><i style="background:#F5B301"></i>Operating hub</span><span><i style="background:rgba(245,179,1,.35);border:1px solid #F5B301"></i>Indicative coverage zone</span>':'<span><i style="background:#F5B301"></i>2027 renewal (4)</span><span><i style="background:#2C66C4"></i>2028 renewal (5)</span>';}
  function openLoc(set,id){
    var m=markers[set+':'+id]; if(!m||!map)return;
    map.flyTo(m.getLatLng(),set==='hubs'?13:9,{duration:reduce?0:1.1});
    setTimeout(function(){m.openPopup();},reduce?0:900);
    document.querySelectorAll('.loc').forEach(function(b){b.classList.toggle('on',b.dataset.set===set&&b.dataset.id===id);});
  }
  function setTab(set){
    current=set;
    document.getElementById('tab-hubs').classList.toggle('on',set==='hubs');
    document.getElementById('tab-fr').classList.toggle('on',set==='fr');
    document.getElementById('tab-hubs').setAttribute('aria-selected',set==='hubs');
    document.getElementById('tab-fr').setAttribute('aria-selected',set==='fr');
    document.getElementById('list-hubs').hidden=set!=='hubs';
    document.getElementById('list-fr').hidden=set!=='fr';
    document.querySelectorAll('.loc.on').forEach(function(b){b.classList.remove('on');});
    legend(set);
    if(!map)return;
    map.closePopup();
    Object.keys(groups).forEach(function(k){if(k===set){groups[k].addTo(map);}else{map.removeLayer(groups[k]);}});
    map.invalidateSize();
    map.fitBounds(L.latLngBounds(boundsPts[set]).pad(set==='hubs'?0.3:0.12),{animate:!reduce});
  }
  if(mapEl&&window.L){
    map=L.map(mapEl,{scrollWheelZoom:false,dragging:!L.Browser.mobile,tap:false}).setView([13.88,121.08],10);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
    map.on('click',function(){map.scrollWheelZoom.enable();});
    map.on('mouseout',function(){map.scrollWheelZoom.disable();});
    var gh=L.featureGroup(), gf=L.featureGroup();
    var pts=D.hubs.map(function(h){return [h.lat,h.lng];});
    var cen=[pts.reduce(function(s,p){return s+p[0];},0)/pts.length,pts.reduce(function(s,p){return s+p[1];},0)/pts.length];
    var zone=hull(pts).map(function(p){return [cen[0]+(p[0]-cen[0])*1.3,cen[1]+(p[1]-cen[1])*1.3];});
    L.polygon(zone,{color:AMBER,weight:2,dashArray:'6 6',fillColor:AMBER,fillOpacity:.12}).addTo(gh);
    D.hubs.forEach(function(h,i){
      L.circle([h.lat,h.lng],{radius:3000,color:AMBER,weight:1,fillColor:AMBER,fillOpacity:.18}).addTo(gh);
      var m=L.marker([h.lat,h.lng],{icon:pin(i+1,i===0?'main':''),title:h.name,keyboard:true}).bindPopup('<b>'+h.name+'</b><br>'+h.where+(i===0?'<br>Head office, 36 sqm':'<br>Covered by the sale of operations')).addTo(gh);
      markers['hubs:'+h.id]=m;});
    D.franchise.forEach(function(b,i){
      var m=L.marker([b.lat,b.lng],{icon:pin(i+1,b.renewal===2027?'':'blue'),title:b.where,keyboard:true}).bindPopup('<b>'+b.where+'</b><br>First renewal: '+b.renewal+'<br>5% royalty, '+p0(D.renewalFee)+' per year after the first 3-year contract').addTo(gf);
      markers['fr:'+b.id]=m;});
    groups={hubs:gh,fr:gf};
    gh.addTo(map);
        boundsPts={hubs:pts,fr:D.franchise.map(function(b){return [b.lat,b.lng];})};
    map.fitBounds(L.latLngBounds(boundsPts.hubs).pad(0.3),{animate:false});
    document.querySelectorAll('.loc').forEach(function(b){b.addEventListener('click',function(){openLoc(b.dataset.set,b.dataset.id);});});
    document.getElementById('tab-hubs').addEventListener('click',function(){setTab('hubs');});
    document.getElementById('tab-fr').addEventListener('click',function(){setTab('fr');});
    legend('hubs');
    window.addEventListener('resize',function(){map.invalidateSize();});
    window.__map=map; window.__markers=markers;
  }else if(mapEl){
    mapEl.innerHTML='<div class="mapfail">The interactive map could not load. The covered areas are listed beside it.</div>';
  }

  /* ---------- LOI form ---------- */
  var f=document.getElementById('inq'), msg=document.getElementById('formmsg');
  function val(id){return (document.getElementById(id).value||'').trim();}
  function pick(name){var el=f?f.querySelector('input[name="'+name+'"]:checked'):null;return el?el.value:'';}
  function loiText(){
    var d=new Date(); var ds=d.toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'});
    return ['LETTER OF INTENT ('+'\u20B1'+'10M+ Qualification)','Re: Acquisition of TEAMACES DRIVING ACADEMY INC.','Date: '+ds,'',
      'To: Mark Rhein Lester Pulido, Founder & President','',
      'I hereby express my serious interest in acquiring TEAMACES DRIVING ACADEMY INC. and confirm that I am ready to sign an NDA to receive the confidential financial pack.','',
      'Buyer details',
      'Name: '+val('f-name'),
      'Business / Industry: '+(val('f-biz')||'(not provided)'),
      'Email: '+val('f-email'),
      'Phone / Viber: '+val('f-phone'),
      'Investment Capacity: '+pick('cap'),
      'Buyer Profile: '+pick('type'),
      'Target Timeline: '+pick('time'),
      'Preferred Next Step: '+pick('next'),
      'Notes: '+(val('f-msg')||'(none)'),'','Sincerely,',val('f-name')].join('\n');}
  function validate(){
    var name=val('f-name'),email=val('f-email'),phone=val('f-phone');
    if(!name){return 'Please enter your full name.';}
    if(!pick('cap')){return 'Please select your investment capacity.';}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){return 'Please enter a valid email address.';}
    if(phone.replace(/[^0-9]/g,'').length<7){return 'Please enter your phone or Viber number.';}
    return '';}
  function say(t,err){msg.textContent=t;msg.classList.toggle('err',!!err);}
  if(f){
    f.addEventListener('submit',function(ev){ev.preventDefault();
      var e=validate(); if(e){say(e,true);return;}
      var url='mailto:president@teamacesdriving.com?subject='+encodeURIComponent('Letter of Intent ('+'\u20B1'+'10M+ Qualification) - TEAMACES DRIVING ACADEMY INC.')+'&body='+encodeURIComponent(loiText());
      f.dataset.lastMailto=url;
      say('Opening your email app with the Letter of Intent. If nothing opens, use Copy LOI Text and paste it into your email.');
      window.location.href=url;});
    document.getElementById('btn-copy').addEventListener('click',function(){
      var e=validate(); if(e){say(e,true);return;}
      var t=loiText();
      function ok(){say('LOI text copied. Paste it into an email to president@teamacesdriving.com.');}
      function fallback(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok();}catch(x){say('Copy was blocked by your browser. Please select the text manually.',true);}document.body.removeChild(ta);}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fallback);}else{fallback();}
    });
  }

  /* ---------- Facility gallery lightbox ---------- */
  (function(){
    var lb=document.getElementById('lb'); if(!lb)return;
    var items=[].slice.call(document.querySelectorAll('.gitem')); if(!items.length)return;
    var img=document.getElementById('lb-img'), cap=document.getElementById('lb-cap'), idx=0, last=null;
    function showAt(i){
      idx=(i+items.length)%items.length;
      var it=items[idx], th=it.querySelector('img');
      img.src=it.dataset.full; img.alt=th.alt; cap.textContent=(idx+1)+' / '+items.length+'  '+th.alt;
    }
    function open(i){last=document.activeElement; showAt(i); lb.hidden=false; document.body.classList.add('lb-open'); document.getElementById('lb-close').focus();}
    function close(){lb.hidden=true; document.body.classList.remove('lb-open'); if(last&&last.focus)last.focus();}
    items.forEach(function(it,i){it.addEventListener('click',function(){open(i);});});
    document.getElementById('lb-close').addEventListener('click',close);
    document.getElementById('lb-prev').addEventListener('click',function(){showAt(idx-1);});
    document.getElementById('lb-next').addEventListener('click',function(){showAt(idx+1);});
    lb.addEventListener('click',function(e){if(e.target===lb)close();});
    document.addEventListener('keydown',function(e){
      if(lb.hidden)return;
      if(e.key==='Escape')close(); else if(e.key==='ArrowLeft')showAt(idx-1); else if(e.key==='ArrowRight')showAt(idx+1);
    });
    var tx=null;
    lb.addEventListener('touchstart',function(e){tx=e.changedTouches[0].clientX;},{passive:true});
    lb.addEventListener('touchend',function(e){if(tx===null)return; var dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>50){showAt(idx+(dx<0?1:-1));} tx=null;},{passive:true});
  })();
})();
