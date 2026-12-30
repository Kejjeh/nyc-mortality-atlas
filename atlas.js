(function dashboard(){
"use strict";
const el=id=>document.getElementById(id);
const allNames=Object.keys(atlas.cities);
const years=[...new Set(atlas.rows.map(r=>r.year))].sort((a,b)=>a-b);
const colors=["#166a60","#bb5a2e","#6553a0"];
const metricNames={both:"Homicide + road deaths",h:"Homicide",t:"Road deaths"};
const opts=items=>items.map(v=>`<option value="${v}">${v}</option>`).join("");
const byCity=new Map(allNames.map(city=>[city,atlas.rows.filter(r=>r.city===city)]));
const selected=()=>[el("first").value,el("second").value,el("third").value].filter(Boolean);
const report=(n,rate=false)=>n==null?"—":rate?n.toFixed(2):n.toLocaleString("en-US");
const link=(key,label)=>key?`<a href="${atlas.sources[key].url}" title="${atlas.sources[key].title}">${label||atlas.sources[key].title}</a>`:"";
const area=(r)=>r.area||atlas.cities[r.city].area;
const cityColor=name=>colors[["first","second","third"].findIndex(id=>el(id).value===name)];
function measure(row,key,units){
 if(!row)return null;
 if(key==="both"){
   if(row.noSum)return null;
   const h=measure(row,"h",units),t=measure(row,"t",units);
   return h==null||t==null?null:h+t;
 }
 if(row[key]==null)return null;
 if(units==="count")return row[key];
 if(key==="h"&&row.noHRate)return null;
 if(key==="h"&&row.hr!=null)return row.hr;
 if(key==="t"&&row.tr!=null)return row.tr;
 return row.p>0?row[key]*100000/row.p:null;
}
function changedBasis(row,metric){
 if(row.year===2025&&atlas.cities[row.city].rank&&atlas.cities[row.city].group==="United States"&&row.city!=="New York City"&&metric!=="h")return true;
 if(row.city==="Dhaka"&&row.year===2024)return true;
 return row.city==="New Haven"&&row.year===2025;
}
function pointsFor(city,from,to,key,units){
 return byCity.get(city).filter(r=>r.year>=from&&r.year<=to&&measure(r,key,units)!=null);
}
const activeRows=()=>selected().flatMap(city=>byCity.get(city).filter(r=>r.year>=+el("from").value&&r.year<=+el("through").value)).sort((a,b)=>b.year-a.year||a.city.localeCompare(b.city));
function graph(names,from,to,key,units){
 const svg=el("trend"),series=names.map(city=>pointsFor(city,from,to,key,units));
 const values=series.flatMap(rs=>rs.map(r=>measure(r,key,units)));
 const isRate=units==="rate",label=metricNames[key]+(isRate?" per 100,000 residents":" · reported count");
 el("lineTitle").textContent=label;svg.setAttribute("aria-label",label+" by year for "+names.join(", ")+". Exact values follow in the annual table.");
 const small=window.matchMedia("(max-width:680px)").matches,width=small?450:840,height=small?244:280;
 svg.setAttribute("viewBox",`0 0 ${width} ${height}`);
 const left=small?48:58,right=width-19,top=22,bottom=height-37;
 const order=10**Math.floor(Math.log10(Math.max(1,...values)/4));
 const step=([1,2,2.5,5,10].find(n=>n*order>=Math.max(1,...values)/4)||10)*order;
 const ceiling=4*step,x=y=>from===to?(left+right)/2:left+(right-left)*(y-from)/(to-from),y=v=>bottom-v/ceiling*(bottom-top);
 let content=`<title>${label}</title>`;
 for(let i=0;i<=4;i++){const v=step*i;content+=`<line class="gridline" x1="${left}" x2="${right}" y1="${y(v)}" y2="${y(v)}"/><text class="chartlabel" x="${left-8}" y="${y(v)+4}" text-anchor="end">${v.toLocaleString("en-US",{maximumFractionDigits:2})}</text>`}
 const axisYears=new Set(Array.from({length:Math.min(small?5:8,to-from+1)},(_,i)=>Math.round(from+i*(to-from)/Math.max(1,Math.min(small?5:8,to-from+1)-1))));
 for(const year of axisYears)content+=`<text class="chartlabel" text-anchor="middle" x="${x(year)}" y="${bottom+23}">${year}</text>`;
 series.forEach((rs,j)=>{
   rs.forEach((r,i)=>{const prev=rs[i-1],v=measure(r,key,units);if(prev&&prev.year===r.year-1){content+=`<line x1="${x(prev.year)}" y1="${y(measure(prev,key,units))}" x2="${x(r.year)}" y2="${y(v)}" stroke="${cityColor(names[j])}" stroke-width="3" ${changedBasis(r,key)?'stroke-dasharray="4 5"':''}/>`}});
 });
 series.forEach((rs,j)=>rs.forEach(r=>{const v=measure(r,key,units),caption=`${r.city}, ${r.year}: ${report(v,isRate)}${isRate?" per 100,000":""}`;content+=`<circle class="point" cx="${x(r.year)}" cy="${y(v)}" r="4.5" fill="${cityColor(names[j])}" stroke="white" stroke-width="1.4"><title>${caption}</title></circle>`}));
 if(!values.length)content+=`<text class="chartlabel" text-anchor="middle" x="${(left+right)/2}" y="${height/2}">No eligible observations in this window</text>`;
 svg.innerHTML=content;
 el("legend").innerHTML=names.map((n,j)=>`<span><i class="sq" style="background:${cityColor(names[j])}"></i>${n}${series[j].length?"":" · no values"}</span>`).join("");
 let common=series[0].map(r=>r.year).filter(yr=>series.every(rs=>rs.some(r=>r.year===yr))).at(-1);
 const shared=names.length>1&&common?`Latest shared year, ${common}. `+series.map((rs,j)=>`${names[j]} ${report(measure(rs.find(r=>r.year===common),key,units),isRate)}`).join(" · ")+". ":"";
 el("trendNote").textContent=shared+"Gaps mark missing years. Dotted segments mark a change in reporting source or coverage."+(!values.length?" Try counts, a single cause or a wider year range.":"");
}
function heatmap(group,from,to,key,units){
 const columns=Array.from({length:to-from+1},(_,i)=>from+i);
 const values=group.map(city=>columns.map(year=>measure(byCity.get(city).find(r=>r.year===year),key,units)));
 const max=Math.max(0,...values.flat().filter(v=>v!=null));
 el("heatHead").innerHTML='<tr><th scope="col">City</th>'+columns.map(year=>'<th scope="col">'+year+'</th>').join("")+'</tr>';
 el("heatNote").textContent=metricNames[key]+" · "+(units==="rate"?"per 100,000 residents":"reported count")+". Darker cells indicate higher values on one scale across the displayed cities and years. A dash marks missing data.";
 el("heatBody").innerHTML=group.map((city,i)=>{
   const cells=values[i].map((v,j)=>{
     if(v==null)return '<td class="unavailable" aria-label="No observation">—</td>';
     const level=max?Math.sqrt(v/max):0;
     const rgb=[237-211*level,245-147*level,223-141*level].map(Math.round);
     const color=level>.67?"#fff":"#10251d";
     return '<td style="background:rgb('+rgb.join(",")+');color:'+color+'" title="'+city+', '+columns[j]+'">'+report(v,units==="rate")+'</td>';
   });
   return '<tr><th scope="row">'+city+'</th>'+cells.join("")+'</tr>';
 }).join("");
}
function snapshot(names,from,to,key,units){
 const cohort=el("cohort").value,mode=el("cut").value;
 const group=allNames.filter(c=>cohort==="All cities"||atlas.cities[c].group===cohort);
 heatmap(group,from,to,key,units);
 const shared=Array.from({length:to-from+1},(_,i)=>to-i).find(yr=>group.every(c=>pointsFor(c,yr,yr,key,units).length));
 const candidates=Array.from({length:to-from+1},(_,i)=>to-i);
 const coverage=yr=>group.filter(c=>pointsFor(c,yr,yr,key,units).length).length;
 const best=candidates.reduce((a,b)=>coverage(b)>coverage(a)?b:a);
 const target=mode==="best"?best:mode==="common"?shared:to;
 const get=c=>mode==="latest"?pointsFor(c,from,to,key,units).at(-1):target==null?null:pointsFor(c,target,target,key,units)[0];
 const picked=group.map(get).filter(Boolean).sort((a,b)=>measure(b,key,units)-measure(a,key,units)||a.city.localeCompare(b.city));
 const rate=units==="rate";const yearsUsed=[...new Set(picked.map(r=>r.year))];
 el("rankInfo").textContent=`${metricNames[key]} · ${rate?"per 100,000 residents":"reported count"} · ${picked.length} of ${group.length} cities. `+(mode==="latest"?(yearsUsed.length>1?"Years differ across cities and appear beside each value.":yearsUsed.length?"All displayed readings are from "+yearsUsed[0]+".":""):target?"Calendar year "+target+".":"No year in this window covers every city for this measure. Try a single cause or select an end year.");
 const max=picked.length?Math.max(1,measure(picked[0],key,units)):1;
 el("ranking").innerHTML=picked.map(r=>`<div class="rankRow ${names.includes(r.city)?"selected":""}"><span>${r.city}</span><span class="track"><i style="width:${100*measure(r,key,units)/max}%"></i></span><b>${report(measure(r,key,units),rate)}</b><small>${r.year}</small></div>`).join("")||'<p class="empty">No comparable readings.</p>';
 const missing=group.filter(c=>!picked.some(r=>r.city===c));
 el("missingPanel").hidden=!missing.length;
 el("missingTitle").textContent=`${missing.length} ${missing.length===1?"city without a reading":"cities without a reading"}`;
 el("missing").textContent=missing.join(", ")+". Counts can be available when a matched population is missing.";
 el("mixNote").textContent=mode==="latest"?"Latest year with both counts for each selected city.":"Both counts in the snapshot year for each selected city.";
 el("mix").innerHTML=names.map(c=>{const r=mode==="latest"?pointsFor(c,from,to,"both","count").at(-1):target==null?null:pointsFor(c,target,target,"both","count")[0];if(!r)return `<div class="mixitem">${c}<br><small>Both counts unavailable for this period.</small></div>`;let sum=r.h+r.t;return `<div class="mixitem"><div class="mixhead"><b>${c}</b><span>${r.year}</span></div><div class="mixbar"><i class="homicide" style="width:${sum?100*r.h/sum:0}%"></i><i class="road" style="width:${sum?100*r.t/sum:0}%"></i></div><small>${report(r.h)} homicide · ${report(r.t)} road</small></div>`}).join("");
}
function rangeLabel(city,key){
 const yrs=byCity.get(city).filter(r=>r[key]!=null).map(r=>r.year);if(!yrs.length)return "—";
 const ranges=[];for(const y of yrs){const last=ranges.at(-1);if(last&&last[1]+1===y)last[1]=y;else ranges.push([y,y])}return ranges.map(([a,b])=>a===b?a:a+"–"+b).join(", ");
}
function render(){
 const names=selected(),from=+el("from").value,to=+el("through").value,key=el("measure").value,units=el("units").value;
 el("spanYears").textContent=from===to?from:`${from}–${to}`;
 for(const field of ["first","second","third"])for(const o of el(field).options)o.disabled=!!o.value&&o.value!==el(field).value&&names.includes(o.value);
 graph(names,from,to,key,units);snapshot(names,from,to,key,units);
 el("annual").innerHTML=activeRows().map(r=>`<tr><td>${r.city}</td><td>${r.year}</td><td>${report(r.h)}</td><td>${report(r.t)}</td><td>${report(r.p)}</td>${["h","t","both"].map(k=>`<td>${report(measure(r,k,"rate"),true)}</td>`).join("")}<td>${[[r.hs,"Homicide"],[r.ts,"Road"],[r.ps,"Pop."]].filter(([s])=>s).map(([s,l])=>link(s,l)).join(" ")}</td></tr>`).join("")||'<tr><td colspan="9">No records in the selected period.</td></tr>';
 el("cityNotes").innerHTML=names.map(c=>`<p class="sourceNote"><strong>${c}</strong> · ${atlas.cities[c].area}. ${atlas.cities[c].note||""} ${(atlas.cities[c].refs||[]).map(k=>link(k)).join(" · ")}</p>`).join("");
}
const groupOptions=["United States","World top ten","Original peers"].map(g=>`<optgroup label="${g}">${opts(allNames.filter(c=>atlas.cities[c].group===g))}</optgroup>`).join("");
for(const id of ["first","second","third"])el(id).innerHTML=(id==="first"?"":'<option value="">None</option>')+groupOptions;
for(const id of ["from","through"])el(id).innerHTML=opts(years);
const presets={home:["New York City","New Haven","","United States","both","rate"],us:["New York City","Los Angeles","Chicago","United States","both","rate"],world:["Jakarta","Dhaka","Tokyo","World top ten","t","rate"],peers:["New York City","London","Toronto","Original peers","both","rate"]};
function preset(name){const p=presets[name];["first","second","third","cohort","measure","units"].forEach((id,i)=>el(id).value=p[i]);el("from").value=2021;el("through").value=years.at(-1);el("cut").value="best";document.querySelectorAll("[data-preset]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.preset===name)));render()}
document.querySelectorAll("[data-preset]").forEach(b=>b.onclick=()=>preset(b.dataset.preset));
document.querySelectorAll("select").forEach(s=>s.onchange=()=>{if(s.id==="from"&&+el("from").value>+el("through").value)el("through").value=s.value;if(s.id==="through"&&+el("through").value<+el("from").value)el("from").value=s.value;document.querySelectorAll("[data-preset]").forEach(b=>b.setAttribute("aria-pressed","false"));render()});
el("coverage").innerHTML=allNames.map(c=>{const g=atlas.cities[c];return `<tr><td>${c}</td><td>${g.group}</td><td>${g.rank??"—"}</td><td>${report(g.pop)}</td><td>${g.area}</td><td>${rangeLabel(c,"h")}</td><td>${rangeLabel(c,"t")}</td></tr>`}).join("");
el("reviewRows").innerHTML=atlas.localReview.map(([city,result,finding,refs])=>
 `<tr><th scope="row">${city}</th><td>${result}</td><td>${finding}</td><td>${refs.map(ref=>link(ref)).join("<br>")}</td></tr>`
).join("");
el("poplinks").innerHTML=link("US","U.S. Census, 2025 estimates")+" · "+link("UN","United Nations, 2025 ranking");
el("csv").onclick=()=>{
 const fields=["city","reporting_area","year","homicide","road_deaths","population","homicide_per_100k","road_per_100k","combined_per_100k","homicide_source","road_source","population_source","coverage_note"];
 const records=activeRows().map(r=>[r.city,area(r),r.year,r.h,r.t,r.p,...["h","t","both"].map(k=>measure(r,k,"rate")?.toFixed(4)),...[r.hs,r.ts,r.ps].map(k=>k?new URL(atlas.sources[k].url,location.href).href:null),atlas.cities[r.city].note]);
 const csv=[fields,...records].map(row=>row.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",")).join("\r\n");
 const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="city-mortality-"+el("from").value+"-"+el("through").value+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
};
window.matchMedia("(max-width:680px)").addEventListener("change",render);
preset("home");
})();

