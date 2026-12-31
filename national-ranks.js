function initializeNationalRanks(datasets) {
  const get = id => document.getElementById(id);
  const period = get('rankPeriod'), size = get('rankSize');
  const minutes = get('rankMinutes'), count = get('rankDeaths');
  const query = new URLSearchParams(location.search);
  const format = n => n.toLocaleString('en-US');
  const years = [...datasets.keys()].filter(y => entries[y-2010] > 0 && Number.isInteger(murders[y-2010]));
  if (!years.length) return;
  years.forEach(y => period.add(new Option(y, y)));
  const pooledYears = [2023, 2024, 2025];
  if (pooledYears.every(y => datasets.has(y))) period.add(new Option('2023–25 pooled', 'pool'));
  for (const [select,key] of [[period,'period'],[size,'minPop']]) {
    if ([...select.options].some(o => o.value === query.get(key))) select.value = query.get(key);
  }
  const periods = () => period.value === 'pool' ? pooledYears : [Number(period.value)];
  const referenceDeaths = () => periods().reduce((sum,y) => sum + murders[y-2010],0);
  minutes.value = query.get('minutes') ?? '32.8';
  count.value = query.get('deaths') ?? referenceDeaths();
  const summaries = new Map();
  function records() {
    if (summaries.has(period.value)) return summaries.get(period.value);
    const selectedYears = periods(), grouped = new Map();
    for (const year of selectedYears) {
      for (const [state,name,pop,deaths] of datasets.get(year)) {
        const key = JSON.stringify([state,name]);
        const r = grouped.get(key) || {state,name,pop:0,deaths:0,years:0};
        r.pop += pop; r.deaths += deaths; r.years++;
        grouped.set(key,r);
      }
    }
    const rows = [...grouped.values()].filter(r => r.years===selectedYears.length);
    summaries.set(period.value,rows);
    return rows;
  }
  function render() {
    const selectedYears = periods(), tripMinutes = minutes.valueAsNumber, deaths = count.valueAsNumber;
    const rows = records().filter(r => r.pop/r.years >= Number(size.value));
    const ny = rows.find(r => r.state==='New York' && /^(New York|New York City)$/i.test(r.name));
    const result = get('rankResult'), tests = get('rankSensitivity');
    const totalEntries=selectedYears.reduce((sum,y)=>sum+entries[y-2010],0);
    const personYearsPerMinute = selectedYears.reduce((sum,y) => {
      const days = (Date.UTC(y+1,0,1)-Date.UTC(y,0,1))/86400000;
      return sum + entries[y-2010]/(days*1440);
    },0);
    get('rankBasis').textContent = format(rows.length)+' eligible FBI jurisdictions; '+format(rows.filter(r=>r.deaths===0).length)+' reported zero. Subway reference: '+referenceDeaths()+' year-end murders across '+format(totalEntries)+' entries.';
    tests.replaceChildren();
    const share=get('rankLink');
    if (!Number.isFinite(tripMinutes)||tripMinutes<1||tripMinutes>180||!Number.isSafeInteger(deaths)||deaths<0) {
      result.textContent='Enter a trip time from 1 to 180 minutes and a whole homicide count of zero or more.';
      share.hidden=true;return;
    }
    share.hidden=false;
    const url=new URL(location.href);
    url.search=new URLSearchParams({period:period.value,minPop:size.value,minutes:String(tripMinutes),deaths:String(deaths)}).toString();
    url.hash='nationRank';share.href=url.href;
    const position = (events,exposure) => {
      let below=0,equal=0;
      for (const r of rows) {
        const difference=r.deaths*exposure-events*r.pop;
        if (difference<0) below++;
        if (difference===0) equal++;
      }
      return {rank:format(1+below),equal,rate:(events*100000/exposure).toFixed(2)};
    };
    const city = ny && position(ny.deaths,ny.pop);
    const subway = position(deaths,personYearsPerMinute*tripMinutes);
    function row(label,estimate,n,ties) {
      return '<tr><th scope="row">'+label+'</th><td><strong>'+estimate.rank+' of '+format(n)+'</strong></td><td>'+estimate.rate+'</td><td>'+format(ties)+'</td></tr>';
    }
    result.innerHTML='<div class="scroll"><table><caption>Lowest homicide rate first · per 100,000 person-years</caption><thead><tr><th>Place</th><th>Rank</th><th>Rate</th><th>Other places tied</th></tr></thead><tbody>'+
      (city?row('NYC · FBI',city,rows.length,city.equal-1):'<tr><th>NYC</th><td colspan="3">No eligible NYC record.</td></tr>')+
      row('Subway · modeled',subway,rows.length+1,subway.equal)+'</tbody></table></div>';
    const exposure = personYearsPerMinute * tripMinutes;
    const detail = document.createElement('p');
    detail.textContent = 'The selected time gives '+format(Math.round(exposure))+' modeled subway person-years.';
    if (ny) {
      detail.textContent += ' NYC reported '+format(ny.deaths)+' homicides over '+format(ny.pop)+' resident person-years.';
      if (ny.deaths > 0 && deaths > 0) {
        const crossing = deaths * ny.pop / (ny.deaths * personYearsPerMinute);
        detail.textContent += ' At '+format(deaths)+' subway homicides, the two rates match at '+crossing.toFixed(1)+' minutes per entry. Longer trips put the modeled subway rate below NYC.';
      }
    }
    result.append(detail);
    const times=[...new Set([25,tripMinutes,40.5])].sort((a,b)=>a-b);
    tests.innerHTML='<h3>How sensitive is the subway rank?</h3><p>Keep the same jurisdictions and change one assumption at a time. Each position is out of '+format(rows.length+1)+'.</p><div class="scroll"><table><thead><tr><th>Minutes per entry</th><th>'+format(deaths)+' homicides</th><th>'+format(deaths+1)+' homicides</th></tr></thead><tbody>'+times.map(t=>'<tr><th scope="row">'+t+'</th><td>'+position(deaths,t*personYearsPerMinute).rank+'</td><td>'+position(deaths+1,t*personYearsPerMinute).rank+'</td></tr>').join('')+'</tbody></table></div>';
  }
  period.onchange=()=>{count.value=referenceDeaths();render();};
  size.onchange=minutes.oninput=count.oninput=render;
  get('restoreRank').onclick=()=>{minutes.value='32.8';count.value=referenceDeaths();render();};
  get('nationRank').hidden=false;render();
  if (location.hash==='#nationRank') get('nationRank').scrollIntoView();
}
