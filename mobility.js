
const $=id=>document.getElementById(id);
const cities=atlas.rows.filter(r=>r.year===2025 && atlas.cities[r.city].group==="United States" && r.h!=null && r.p>0).map(r=>[r.city,r.h,r.p]);
const traditional=[19,22,18,12,20,14,18,24,9,23,15,8,10,7,6,4];
const electric=[0,0,0,0,1,1,3,2,3,5,11,11,9,23,17,17];
const murders=[2,1,2,1,2,2,2,0,1,3,6,8,10,5,10,4];
const entries=[639541029,759976721,1013425465,1151998158,1194866357,1281883362];
const rows=traditional.map((bike,i)=>{
 const year=i+2010,e=electric[i],n=entries[i-10],h=murders[i];
 return [year,bike,e,e==null?null:bike+e,h,({2018:68,2023:97})[year],n?h*1e9/n:null,n];
});
function bars(id,data,decimal){
 const max=Math.max(...data.map(d=>d[1]??0),1);
 $(id).innerHTML=data.map(([name,v])=>'<div class="row '+(name==='Subway'?'accent':'')+'"><span>'+name+'</span><i style="width:'+((v??0)*100/max)+'%"></i><b>'+(v==null?'—':decimal?v.toFixed(2):v.toLocaleString('en-US'))+'</b></div>').join('');
}
function rank(){
 const m=Number($('mode').value),years=entries.at(-1)*Number($('minutes').value)/525600;
 $('duration').hidden=m!==0;
 $('duration').style.display=m?'none':'inline-block';
 $('dayLabel').style.display=m===2?'inline-block':'none';
 const day=$('day');
 const data=cities.map(([name,h,p])=>[name,[h*1e5/p,h,p][m]]);
 data.push(['Subway',[murders.at(-1)*1e5/years,murders.at(-1),Number(day.value)][m]]);
 data.sort((a,b)=>b[1]-a[1]);
 $('answer').textContent='Subway · #'+(data.findIndex(d=>d[0]==='Subway')+1)+' of '+data.length+(m===0?' at '+Math.round(years).toLocaleString('en-US')+' estimated person-years · '+(murders.at(-1)*1e5/years).toFixed(2)+' per 100,000 (modeled)':m===1?' by recorded murders':' by '+day.selectedOptions[0].text.toLowerCase()+' entries alongside city populations');
 bars('rank',data,!m);
}
function plot(){
 const col=$('series').selectedIndex+1;
 bars('plot',rows.map(r=>[r[0],r[col]]),col===6);
}
const headers=['Year','Pedal bike','E-bike','Both bikes','Murders in transit','Train strikes (fatal)','Murders per billion entries','Entries'];
$('records').innerHTML=[headers,...rows].map((row,i)=>'<tr>'+row.map((v,j)=>i?'<td>'+(v==null?'—':j===6?v.toFixed(2):v)+'</td>':'<th>'+v+'</th>').join('')+'</tr>').join('');
$('csv').onclick=()=>{
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([[headers,...rows].map(r=>r.join(',')).join('\n')],{type:'text/csv'}));
 a.download='nyc-mobility.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$('mode').onchange=$('minutes').onchange=$('day').onchange=rank;
$('series').onchange=plot;
function showTopic(){
 const cycling=location.hash==='#cycling';
 document.title=(cycling?'Cycling on city streets':'If the subway were a city')+' | NYC Mortality Atlas';
 $('subway').hidden=cycling;
 $('cycling').hidden=!cycling;
 $('annualHeading').textContent=cycling?'Bicycle deaths by year':'Subway deaths by year';
 const select=$('series');
 Array.from(select.options).forEach((o,i)=>{o.hidden=cycling?i>2:i<3;o.disabled=o.hidden});
 select.selectedIndex=cycling?2:5;
 document.querySelectorAll('.sitehead nav a').forEach(a=>{
   if(a.hash===(cycling?'#cycling':'#subway'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 rank();plot();
}
window.addEventListener('hashchange',showTopic);
showTopic();
