(() => {
  const base='https://raw.githubusercontent.com/Kejjeh/nyc-mortality-atlas/city-data/';
  const el=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const roads=params.get('measure')==='road';
  el(roads?'roadLink':'homLink').setAttribute('aria-current','page');
  el('measureNote').textContent=roads?'Deaths by crash location, ordered by state and place. FARS includes places with at least one recorded fatality.':'Reported murders and nonnegligent manslaughters, ordered by the population covered by each agency.';
  if(roads){
    el('popFilter').hidden=true;
    el('column3').textContent='FARS city code';el('column4').textContent='Road deaths';el('column5').hidden=true;
    el('deathLabel').textContent='Road deaths';document.querySelectorAll('.homicide').forEach(n=>n.hidden=true);
    el('scope').textContent='Annual counts for the selected state and FARS city code. A dash means no matching record.';
  }
  const pageSize=30;
  let datasets=new Map(), page=0, selected=null;
  const num=n=>n.toLocaleString('en-US');
  const rate=r=>(100000*r[3]/r[2]).toFixed(2);
  async function fetchJson(file){
    const r=await fetch(base+file);
    if(!r.ok)throw Error('Data unavailable');
    return r.json();
  }
  function cell(row,value){
    const td=document.createElement('td');
    td.textContent=value;row.append(td);
  }
  function history(){
    if(!selected)return;
    el('history').hidden=false;
    el('place').textContent=selected[1]+', '+selected[0]+(roads?' · road deaths':' compared with NYC');
    el('trend').replaceChildren();
    for(const [year,rows] of datasets){
      const city=rows.find(r=>r[0]===selected[0]&&(roads?r[2]===selected[2]:r[1]===selected[1]));
      const ny=rows.find(r=>r[0]==='New York'&&/^(new york|new york city)$/i.test(r[1]));
      const tr=document.createElement('tr');
      for(const value of (roads?[year,city?num(city[3]):'—']:[year,city?num(city[3]):'—',city?num(city[2]):'—',city?rate(city):'—',ny?rate(ny):'—']))cell(tr,value);
      el('trend').append(tr);
    }
  }
  function render(){
    const rows=datasets.get(+el('release').value)||[];
    const query=el('searchCity').value.toLowerCase().trim(), state=el('state').value;
    const matches=rows.filter(r=>(!state||r[0]===state)&&(r[1].toLowerCase().includes(query)||(!roads && r[0]==='New York' && r[1]==='New York' && ['nyc','new york city'].includes(query)))&&r[2]>=+el('size').value);
    const start=page*pageSize;
    el('status').textContent=matches.length?'Showing '+num(start+1)+'–'+num(Math.min(matches.length,start+pageSize))+' of '+num(matches.length)+' matching places in '+el('release').value+'.':'No eligible records match these filters.';
    el('cityRows').replaceChildren();
    for(const r of matches.slice(start,start+pageSize)){
      const tr=document.createElement('tr'),td=document.createElement('td'),btn=document.createElement('button');
      btn.textContent=r[1];btn.onclick=()=>{selected=r;history();el('place').tabIndex=-1;el('place').focus();};
      td.append(btn);tr.append(td);(roads?[r[0],r[2],num(r[3])]:[r[0],num(r[2]),num(r[3]),rate(r)]).forEach(v=>cell(tr,v));el('cityRows').append(tr);
    }
    el('prev').disabled=page===0;el('next').disabled=start+pageSize>=matches.length;
  }
  async function load(){
    const manifest=await fetchJson(roads?'roads.json':'manifest.json');
    const entries=await Promise.all(manifest.years.map(async m=>[m.year,(await fetchJson(m.file)).sort((a,b)=>roads?a[0].localeCompare(b[0])||a[1].localeCompare(b[1]):b[2]-a[2]||a[1].localeCompare(b[1]))]));
    datasets=new Map(entries.sort((a,b)=>b[0]-a[0]));
    if(!roads) initializeNationalRanks(datasets);
    for(const year of datasets.keys())el('release').add(new Option(year,year));
    const states=new Set(entries.flatMap(([,rows])=>rows.map(r=>r[0])));
    for(const st of Array.from(states).sort())el('state').add(new Option(st,st));
    if(states.has(params.get('state')))el('state').value=params.get('state');
    el('searchCity').value=params.get('city')||'';
    el('provenance').textContent=(manifest.checked?'Source files checked '+manifest.checked+'. ':'NHTSA national files. ')+entries.map(([y,r])=>y+': '+num(r.length)+' eligible places').join(' · ')+'.';
    render();
    for(const id of ['state','release','size','searchCity'])el(id).addEventListener('input',()=>{page=0;selected=null;el('history').hidden=true;render();});
    el('prev').onclick=()=>{page--;render();};el('next').onclick=()=>{page++;render();};
  }
  load().catch(()=>{el('status').textContent='The national data could not be loaded. Reload this page or use the versioned data link below.';});
})();
