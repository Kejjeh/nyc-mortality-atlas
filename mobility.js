
const $=id=>document.getElementById(id);
const cities=atlas.rows.filter(r=>r.year===2025 && atlas.cities[r.city].group==="United States" && r.h!=null && r.p>0).map(r=>[r.city,r.h,r.p]);
const traditional=[19,22,18,12,20,14,18,24,9,23,15,8,10,7,6,4];
const electric=[0,0,0,0,1,1,3,2,3,5,11,11,9,23,17,17];
const murders=[2,1,2,1,2,2,2,0,1,3,6,8,10,5,10,4];
const entries=[1604000000,1640000000,1655000000,1707555714,1751287621,1762565419,1756814800,1727366607,1680060402,1697787002,639541029,759976721,1013425465,1151998158,1194866357,1281883362];
const rows=traditional.map((bike,i)=>{
 const year=i+2010,e=electric[i],n=entries[i],h=murders[i];
 return [year,bike,e,e==null?null:bike+e,h,({2018:68,2023:97})[year],n?h*1e9/n:null,n];
});
function bars(id,data,decimal){
 const max=Math.max(...data.map(d=>d[1]??0),1);
 $(id).innerHTML=data.map(([name,v])=>'<div class="row '+(['Subway','New York City','New York City Transit'].includes(name)?'accent':'')+'"><span>'+name+'</span><i style="width:'+((v??0)*100/max)+'%"></i><b>'+(v==null?'—':decimal?v.toFixed(2):v.toLocaleString('en-US'))+'</b></div>').join('');
}
function rank(){
 const m=Number($('mode').value), useService=$('minutes').value==='service';
 const {passengerMiles,trainMiles,trainHours,boardings}=nyRailService;
 const onboardHours=passengerMiles*trainHours/trainMiles;
 const totalHours=onboardHours+boardings*Number($('wait').value)/60;
 const custom = $('minutes').value === 'custom';
 $('customClock').hidden = m !== 0 || !custom;
 $('minuteValue').textContent = $('minuteSlider').value;
 const fixedMinutes = custom ? Number($('minuteSlider').value) : Number($('minutes').value);
 const minutes = useService ? totalHours*60/entries.at(-1) : fixedMinutes;
 const years=entries.at(-1)*minutes/525600;
 const deaths=Number($('count').value);
 $('waiting').style.display=m===0&&useService?'inline-block':'none';
 $('countLabel').style.display=m===2?'none':'inline-block';
 $('duration').hidden=m!==0;
 $('duration').style.display=m?'none':'inline-block';
 $('dayLabel').style.display=m===2?'inline-block':'none';
 $('cityScope').hidden=m===3;
 if(m===3){
   $('countLabel').style.display='none';
   const recent=rows.slice(-3);
   const deaths=recent.reduce((sum,r)=>sum+r[4],0);
   const trips=recent.reduce((sum,r)=>sum+r[7],0);
   $('answer').textContent=deaths+' reported subway murders in 2023–25, or '+(deaths*1e9/trips).toFixed(2)+' per billion MTA entries. The bars show each year separately.';
   bars('rank',recent.map(r=>[r[0],r[6]]),true);
   return;
 }
 const day=$('day');
 const data=cities.map(([name,h,p])=>[name,[h*1e5/p,h,p][m]]);
 data.push(['Subway',[deaths*1e5/years,deaths,Number(day.value)][m]]);
 data.sort((a,b)=>m===0?a[1]-b[1]:b[1]-a[1]);
 if(m===0){
   const position=1+data.filter(d=>d[1]<deaths*1e5/years).length;
   $('answer').textContent='Subway ranks '+position+' of '+data.length+' (lowest rate first): '+(deaths*1e5/years).toFixed(2)+' homicides per 100,000 estimated person-years. '+minutes.toFixed(1)+' equivalent minutes per entry; '+Math.round(years).toLocaleString('en-US')+' estimated person-years.';
   const below=data.filter(d=>d[0]!=='Subway' && d[1]<deaths*1e5/years).map(d=>d[0]);
   $('answer').textContent+=' '+(below.length?'Cities with lower rates here: '+below.join(', ')+'.':'No comparison city has a lower point estimate here.');
 }else{
   const position=data.findIndex(d=>d[0]==='Subway')+1;
   const basis=m===1?'recorded homicides':day.selectedOptions[0].text.toLowerCase()+' entries alongside city populations';
   $('answer').textContent='Subway ranks '+position+' of '+data.length+' by '+basis+' (highest first).';
 }
 bars('rank',data,!m);
}
const options=(select,items)=>{select.replaceChildren(...items.map(([value,label])=>new Option(label,value)))};
function updateAnnualUnits(){
 const col=$('series').selectedIndex+1;
 const items=[['count','Fatalities']];
 if(col<=3)items.push(['resident','Per 100,000 residents']);
 if(col===3)items.push(['bikeTrip','Per 100 million estimated bike trips']);
 if(col===4||col===5)items.push(['entry','Per billion subway entries']);
 if(col===6)items.splice(0,1,['entry','Per billion subway entries']);
 options($('annualUnits'),items);
 if(col<=3)$('annualUnits').value='resident';
 if(col===4)$('annualUnits').value='entry';
}
function plot(){
 const col=$('series').selectedIndex+1;
 const unit=$('annualUnits').value;
 $('annualNote').textContent={count:'Annual fatalities. A dash marks a missing observation.',resident:'Annual NYC population from the city data series. A dash marks a missing count or denominator.',bikeTrip:'Both bike types combined. NYC DOT estimates trips using a multiplier on ACS commuter counts. Values are missing for 2020 and after 2023.',entry:'Annual fatalities per billion MTA subway entries where both are verified. Fatal train strikes can include people outside the fare-entry population.'}[unit];
 trendChart(rows.map((r,i)=>{
   let value=r[col];
   if(col!==6 && unit!=='count'){
     const population=atlas.rows.find(x=>x.year===r[0]&&x.city==='New York City')?.p;
     const denominator={resident:population,bikeTrip:cycleTripMillions[i],entry:r[7]}[unit];
     value=value!=null&&denominator>0?value*({resident:1e5,bikeTrip:100,entry:1e9}[unit])/denominator:null;
   }
   return [r[0],value];
 }),unit);
}
function configurePeers(cycling){
 $('surveyCheck').hidden=!cycling;
 $('peerBasis').textContent=cycling?'The default shows the two-year death toll per resident-year, the most consistently measured denominator across these cities. For the risk of a ride, choose modeled trips and open Travel surveys to inspect the assumptions.':'The default pools three years of federally reported events and boardings. Transfers count as new boardings. Pooling reduces year-to-year swings.';
 $('railMethods').hidden=cycling;
 $('bikeMethods').hidden=!cycling;
 $('peerHeading').textContent=cycling?'Compare cycling deaths across cities':'Compare heavy-rail systems';
 options($('peerYear'),cycling?[['pool','2023–2024 pooled'],['2024','2024'],['2023','2023']]:[['pool','2023–2025 pooled'],...railYears.slice().reverse().map(y=>[y,y])]);
 const units=[['rate',cycling?'Per 100,000 residents':'Per billion boardings'],['count','Fatalities']];
 if(cycling)units.push(['trips','Per 100 million modeled bike trips']);
 options($('peerUnits'),units);
 renderPeers();
}
function renderPeers(){
 const cycling=activeTopic==='cycling',year=$('peerYear').value;
 const trips=$('peerUnits').value==='trips',rate=$('peerUnits').value!=='count';
 const label=trips?'Deaths / 100M modeled trips':cycling?'Per 100,000 residents':'Per billion boardings';
 $('tripEvidence').hidden=!trips;
 const results=[];
 for(const [name,annual] of Object.entries(cycling?cyclePeers:railPeers)){
   if(trips&&!bicycleCommuters[name])continue;
   let deaths=0,denom=0;
   annual.forEach(([count,exposure],i)=>{
     if(year!=='pool'&&Number(year)!==2023+i)return;
     deaths+=count;
     denom+=trips?bicycleCommuters[name][i][0]*2*5*(i===0?365:366):exposure;
   });
   results.push({name,deaths,denom,rate:deaths*(trips?1e8:cycling?1e5:1e9)/denom});
 }
 results.sort((a,b)=>(rate?a.rate-b.rate:a.deaths-b.deaths)||a.name.localeCompare(b.name));
 $('peerDenom').textContent=trips?'Modeled trips (millions)':cycling?(year==='pool'?'Resident person-years':'Resident population'):'Unlinked boardings';
 $('peerRate').textContent=label;
 $('peerTable').innerHTML=results.map(r=>'<tr><th scope="row">'+r.name+'</th><td>'+r.deaths+'</td><td>'+(trips?(r.denom/1e6).toFixed(1):r.denom.toLocaleString('en-US'))+'</td><td>'+r.rate.toFixed(2)+'</td></tr>').join('');
 if(trips)$('commuterRows').innerHTML=Object.entries(bicycleCommuters).map(([city,years])=>'<tr><th scope="row">'+city+'</th>'+years.map(([n,moe])=>'<td>'+n.toLocaleString('en-US')+' ± '+moe.toLocaleString('en-US')+'</td>').join('')+'</tr>').join('');
 if(!cycling && rate) railIntervals(results);
 else bars('peerChart',results.map(r=>[r.name,rate?r.rate:r.deaths]),rate);
}
const headers=['Year','Pedal bike','E-bike','Both bikes','Murders in transit','Train strikes (fatal)','Murders per billion entries','Entries'];
$('records').innerHTML=[headers,...rows].map((row,i)=>'<tr>'+row.map((v,j)=>i?'<td>'+(v==null?'—':j===6?v.toFixed(2):v)+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('');
$('csv').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([[headers,...rows].map(r=>r.join(',')).join('\n')],{type:'text/csv'}));
 a.download='nyc-mobility.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$('mode').onchange=$('minutes').onchange=$('wait').onchange=$('count').onchange=$('day').onchange=rank;
$('annualUnits').onchange=plot;
$('series').onchange=()=>{updateAnnualUnits();plot()};
$('peerYear').onchange=$('peerUnits').onchange=renderPeers;
$('minuteSlider').oninput=rank;
const routes = {
  annualMobility: ['subway','trends'], subway: ['subway','peers'], railEvidence: ['subway','peers'],
  cityModel: ['subway','model'], subwayTrends: ['subway','trends'],
  cycling: ['cycling','peers'], surveyCheck: ['cycling','survey'],
  cyclingTrends: ['cycling','trends']
};
const sections = {
  subway: [['subway','Compare systems'],['cityModel','Subway as a city'],['subwayTrends','Annual trend']],
  cycling: [['cycling','Compare cities'],['surveyCheck','Travel surveys'],['cyclingTrends','Annual trend']]
};
let activeTopic;
function showTopic(){
 if(location.hash==='#main' && activeTopic) return;
 const [topic, view] = routes[location.hash.slice(1)] || routes.subway;
 const cycling = topic === 'cycling';
 const changed = activeTopic !== topic;
 activeTopic = topic;
 document.title=(cycling?'Cycling on city streets':'How safe is the NYC subway?')+' | NYC Mortality Atlas';
 $('subwayIntro').hidden=cycling;
 $('cycling').hidden=!cycling;
 $('unitGuide').hidden=cycling;
 $('topicNav').innerHTML=sections[topic].map(([id,name])=>
   '<a href="#'+id+'"'+(routes[id][1]===view?' aria-current="page"':'')+'>'+name+'</a>').join('');
 document.querySelectorAll('.sitehead nav a').forEach(a=>{
   if(a.hash==='#'+topic)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 if(changed){
   $('annualHeading').textContent=cycling?'Bicycle deaths by year':'Subway deaths by year';
   const select=$('series');
   Array.from(select.options).forEach((o,i)=>{o.hidden=cycling?i>2:i<3;o.disabled=o.hidden});
   select.selectedIndex=cycling?2:5;
   updateAnnualUnits();configurePeers(cycling);rank();plot();
 }
 if(location.hash==='#railEvidence') $('federalNotes').open=true;
 $('cityModel').hidden=view!=='model';
 $('surveyCheck').hidden=view!=='survey';
 $('peerPanel').hidden=view!=='peers';
 $('annualMobility').hidden=view!=='trends';
}
window.addEventListener('hashchange',showTopic);
showTopic();
