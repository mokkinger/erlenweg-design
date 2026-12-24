// Kacheln: Beispieldaten erfunden
const tilePage=(()=>{
const days=['Mo','Di','Mi','Do','Fr','Sa','So'],tot=[37,44,44,37,42,34,36],wp=[17,20,24,17,19,14,17],boil=[5,6,4,5,6,4,5],pv=[9,7,4,11,8,10,6],own=[8,6,4,9,8,8,6],temp=[2,0,-3,3,1,4,2],starts=[6,7,14,6,7,5,6];
const sum=a=>a.reduce((x,y)=>x+y,0);
// Linie in ein 700x100 Feld
const pts=(a,max,min=0,w=700,n=a.length)=>a.map((v,i)=>[(i+.5)*w/n,96-(v-min)/(max-min)*90]);
const path=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
const line=(p,c,extra='')=>`<path d="${path(p)}" style="stroke:var(--data-${c})" ${extra}/>`;
const area=(p,c,id)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--data-${c});stop-opacity:.35"/><stop offset="1" style="stop-color:var(--data-${c});stop-opacity:0"/></linearGradient></defs><path class="area" style="fill:url(#${id})" d="${path(p)}L${p.at(-1)[0]} 100L${p[0][0]} 100Z"/>`;
const hits=tips=>tips.map((t,i)=>`<rect class="hit" x="${i*700/tips.length}" y="0" width="${700/tips.length}" height="100" data-tip="${t}"/>`).join('');
const chart=(h,body,label)=>`<svg class="lc" viewBox="0 0 700 100" preserveAspectRatio="none" style="height:${h}px" role="img" aria-label="${label}">${[6,51,96].map(y=>`<line x1="0" x2="700" y1="${y}" y2="${y}" style="stroke:var(--hairline)"/>`).join('')}${body}</svg>`;
const xdays=`<div class="xax">${days.map(d=>`<span>${d}</span>`).join('')}</div>`;
const key=a=>`<div class="legend">${a.map(([c,t])=>`<span style="--k:var(--data-${c})">${t}</span>`).join('')}</div>`;
// Heute, je Stunde in kW, bis 12 Uhr gemessen
const sonne=[0,0,0,0,0,0,0,0,.4,1.3,2.2,2.8,3.1],haus=[1.4,1.3,1.3,1.2,1.3,1.6,2.4,2.9,2.2,1.8,1.7,1.8,1.9];
const P=a=>a.map((v,i)=>[i/24*700,96-v/3.6*90]);
// Verbrauch je Stunde, Woche
const heat=days.map((d,i)=>{const s=Array.from({length:24},(_,h)=>.7+(h>5&&h<9?1.4:0)+(h>16&&h<22?1.6:0)+(h>11&&h<14?.6:0)+(i==2&&h<6?3.2:0)+((h*7+i*5)%5)*.12);const f=tot[i]/sum(s);return s.map(v=>v*f)});
const hmax=Math.max(...heat.flat());
// Laufphasen des Kompressors je Tag
const runs=starts.map((n,i)=>{const on=wp[i]/24*.95;return Array.from({length:n},(_,k)=>{const slot=700/n,l=slot*on*(.8+((k*3+i)%4)*.12);return[k*slot+((k*5+i)%3)*slot*.06,l]})});

const T={
now:['s8','Jetzt',()=>`<div class="say">Die Pumpe läuft, und trotzdem gehen 1,2 kW ins Netz. Ein guter Moment für den Boiler.</div>
<div class="now"><div><div class="kpi">3,1<small>kW</small></div><div class="cap">Sonne</div></div><i></i><div><div class="kpi">1,9<small>kW</small></div><div class="cap">Haus</div></div><i></i><div><div class="kpi">1,2<small>kW</small></div><div class="cap">ins Netz</div></div></div>
${chart(96,area(P(sonne),'solar','gs')+line(P(sonne),'solar')+line(P(haus),'house')+`<line x1="350" x2="350" y1="0" y2="100" style="stroke:var(--muted);stroke-dasharray:2 4"/>`+hits(Array.from({length:24},(_,h)=>h<13?`${h} Uhr: Sonne ${sonne[h]} kW, Haus ${haus[h]} kW`:`${h} Uhr: noch nicht gemessen`)),'Sonne und Hausverbrauch heute')}
<div class="xax between"><span>0 Uhr</span><span>6</span><span>jetzt</span><span>18</span><span>24</span></div>${key([['solar','Sonne'],['house','Haus']])}`],
roof:['s4','Vom eigenen Dach',()=>`<div class="pair"><div><div class="kpi" style="color:var(--data-solar)">18<small>%</small></div><div class="cap">des Verbrauchs gedeckt</div></div><div><div class="kpi" style="color:var(--data-pool)">89<small>%</small></div><div class="cap">der Sonne selbst genutzt</div></div></div>
${chart(90,line(pts(own.map((v,i)=>v/tot[i]*100),105),'solar')+line(pts(own.map((v,i)=>v/pv[i]*100),105),'pool')+hits(days.map((d,i)=>`${d}: gedeckt ${Math.round(own[i]/tot[i]*100)} %, genutzt ${Math.round(own[i]/pv[i]*100)} %`)),'Deckung und Eigenverbrauch je Tag')}${xdays}
<div class="cap">Im Winter wird fast alles selbst genutzt. Es kommt nur zu wenig.</div>`],
when:['s8','Verbrauch: wann ist er passiert',()=>`<div class="pair"><div class="kpi">274<small>kWh diese Woche</small></div><div class="cap" style="align-self:flex-end">7 % mehr als letzte Woche.<br>Auffällig: Mittwoch zwischen 0 und 6 Uhr.</div></div>
<div class="heat">${heat.map((r,i)=>`<span>${days[i]}</span>`+r.map((v,h)=>`<i style="--v:${Math.round(v/hmax*100)}%" data-tip="${days[i]} ${h} Uhr: ${v.toFixed(1)} kWh"></i>`).join('')).join('')}</div>
<div class="xax between" style="margin:-4px 0 0 24px"><span>0 Uhr</span><span>6</span><span>12</span><span>18</span><span>24</span></div>`],
who:['s4','Wer braucht ihn',()=>`<div>${[['Wärmepumpe','heatpump',wp],['Boiler','boiler',boil],['Alles andere','grid',tot.map((v,i)=>v-wp[i]-boil[i])]].map(([n,c,a])=>`<div class="srow"><div>${n}<div class="cap">${Math.round(sum(a)/2.74)} %</div></div>${chart(26,line(pts(a,Math.max(...a),Math.min(...a)-1),c)+hits(a.map((v,i)=>`${n} ${days[i]}: ${v} kWh`)),n)}<div class="n">${sum(a)}</div></div>`).join('')}
<div class="srow"><div>Pool<div class="cap">Winterpause</div></div><div></div><div class="n sub">0</div></div></div>`],
takt:['s6','Wärmepumpe: Takt',()=>`<div class="pair"><div class="kpi">14<small>Starts am Mittwoch</small></div><div class="cap" style="align-self:flex-end">Sonst etwa 6.<br>Kurze Läufe kosten Strom und Verschleiss.</div></div>
<div>${runs.map((r,i)=>`<div class="run${i==2?' hot':''}" data-tip="${days[i]}: ${starts[i]} Starts"><span>${days[i]}</span><svg class="lc" viewBox="0 0 700 12" preserveAspectRatio="none" style="height:12px" aria-hidden="true"><line x1="0" x2="700" y1="6" y2="6" style="stroke:var(--hairline)"/>${r.map(([x,l])=>`<rect x="${x}" y="2" width="${l}" height="8" rx="2" style="fill:var(--${i==2?'boiler':'heatpump'})"/>`).join('')}</svg><b>${starts[i]}</b></div>`).join('')}</div>
<div class="xax between" style="margin:-4px 32px 0"><span>0 Uhr</span><span>12</span><span>24</span></div>`],
cold:['s6','Kälte und Heizstrom',()=>`<div class="pair"><div><div class="kpi">−3<small>°C am Mittwoch</small></div></div><div><div class="kpi">24<small>kWh Pumpe</small></div></div></div>
<div class="cap">Aussentemperatur</div>${chart(56,line(pts(temp,5,-4),'solar')+hits(temp.map((v,i)=>`${days[i]}: ${v} °C`)),'Aussentemperatur je Tag')}
<div class="cap">Strom der Wärmepumpe</div>${chart(56,wp.map((v,i)=>`<rect x="${i*100+46}" y="${96-v*3.6}" width="8" height="${v*3.6}" rx="3" style="fill:var(--data-heatpump)"/>`).join('')+hits(wp.map((v,i)=>`${days[i]}: ${v} kWh`)),'Stromverbrauch der Wärmepumpe je Tag')}${xdays}`],
hk:['s4','Vorlauf und Rücklauf',()=>{const v=[31,32,34,35,34,33,32,31,33,35,34,33],r=[27,27,29,30,30,29,28,28,29,30,30,29];return`<div class="pair"><div><div class="kpi">33<small>°C hin</small></div></div><div><div class="kpi">29<small>°C zurück</small></div></div></div>
${chart(80,line(pts(v,37,25),'boiler')+line(pts(r,37,25),'solar')+hits(v.map((x,i)=>`${i} Uhr: ${x} °C hin, ${r[i]} °C zurück`)),'Vorlauf und Rücklauf heute')}<div class="xax between"><span>0 Uhr</span><span>jetzt</span></div>${key([['boiler','Vorlauf'],['solar','Rücklauf']])}
<div class="cap" style="margin-top:4px">Gradminuten −45. Bei −60 startet die Pumpe.</div><div class="gauge"><em style="left:40%"></em><i style="left:55%"></i></div>`}],
cost:['s4','Kosten Netzstrom',()=>{const a=[8,18,28,35,45,52,61],b=[9,17,24,33,41,49,57];return`<div class="kpi">61<small>CHF, letzte Woche 57</small></div>${chart(90,area(pts(a,66),'heatpump','gc')+line(pts(a,66),'heatpump')+line(pts(b,66),'grid','stroke-dasharray="3 4"')+hits(days.map((d,i)=>`bis ${d}: ${a[i]} CHF, Vorwoche ${b[i]}`)),'Kosten aufsummiert')}${xdays}${key([['heatpump','diese Woche'],['grid','letzte Woche']])}`}],
next:['s4','Morgen',()=>`<span class="chip" style="align-self:flex-start">braucht noch eine Wetterquelle</span><div class="kpi">−5<small>°C, etwas Sonne ab 11 Uhr</small></div><div class="say" style="font-size:16px">Wärme lieber zwischen 11 und 14 Uhr in Boiler und Speicher laden. Dann springt die Pumpe abends seltener an.</div>`]};
const def=Object.keys(T);let order=[...def],hidden=[];
const vis=()=>order.filter(k=>!hidden.includes(k));
const inner=()=>vis().map((k,i)=>`<section class="card ${T[k][0]}" data-k="${k}"><div class="tools"><button class="btn sec s" data-a="up" aria-label="${T[k][1]} nach oben" ${i?'':'disabled'}>↑</button><button class="btn sec s" data-a="down" aria-label="${T[k][1]} nach unten" ${i<vis().length-1?'':'disabled'}>↓</button><button class="btn sec s" data-a="hide">Zurückstellen</button></div><h3 class="th"><span>${T[k][1]}</span><output></output></h3>${T[k][2]()}</section>`).join('');
const tray=()=>hidden.length?'<span class="cap">Zurückgestellt:</span>'+hidden.map(k=>`<button class="chip" data-back="${k}">+ ${T[k][1]}</button>`).join(''):'';
const draw=()=>{document.getElementById('dash').innerHTML=inner();document.getElementById('tray').innerHTML=tray()};
const tip=e=>{const t=e.target.closest&&e.target.closest('.dash [data-tip]');if(t)t.closest('.card').querySelector('output').textContent=t.dataset.tip};
document.addEventListener('pointerover',tip);
document.addEventListener('click',e=>{tip(e);const b=e.target.closest('button');if(!b)return;
if(b.id=='arrange'){const on=document.getElementById('dash').classList.toggle('edit');b.textContent=on?'Fertig':'Anordnen'}
else if(b.dataset.back){hidden=hidden.filter(k=>k!=b.dataset.back);draw()}
else if(b.dataset.a){const k=b.closest('[data-k]').dataset.k,v=vis(),i=v.indexOf(k);if(b.dataset.a=='hide')hidden.push(k);else{const o=v[i+(b.dataset.a=='up'?-1:1)],x=order.indexOf(k),y=order.indexOf(o);[order[x],order[y]]=[order[y],order[x]]}draw()}});
return()=>`<h1>Kacheln</h1><p class="lead">Jede Kachel verbindet Momentwert und Verlauf in eigener Form. Alle Werte sind erfunden.</p><div class="row" style="margin-top:var(--s4)"><button class="btn sec s" id="arrange">Anordnen</button></div><div class="dash" id="dash">${inner()}</div><div class="tray" id="tray">${tray()}</div><div class="askbar"><span>Frag dein Haus</span><button class="btn" aria-label="Fragen">↑</button></div>`;
})();
