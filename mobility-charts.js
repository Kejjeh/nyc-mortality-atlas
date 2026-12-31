/* Mobility graphics share their input series with the accessible data tables. */
function trendChart(points, unit) {
  const values = points.map(point => point[1]).filter(Number.isFinite);
  const max = Math.max(...values, 1);
  const width = 640, left = 48, right = 620, top = 20, bottom = 168;
  const x = i => left + i * (right - left) / Math.max(1, points.length - 1);
  const y = value => bottom - value / max * (bottom - top);
  const format = value => unit === 'count' ? String(value) : value.toFixed(2);
  const ticks = [0, max / 2, max].map(v =>
    '<line x1="'+left+'" x2="'+right+'" y1="'+y(v)+'" y2="'+y(v)+'" class="gridline"/><text x="40" y="'+(y(v)+4)+'" text-anchor="end">'+Number(v.toFixed(2))+'</text>');
  const paths = [], dots = [];
  let segment = '';
  points.forEach(([year, value], i) => {
    if (!Number.isFinite(value)) {
      segment = '';
      return;
    }
    if (segment) paths.push('<line x1="'+x(i-1)+'" y1="'+y(points[i-1][1])+'" x2="'+x(i)+'" y2="'+y(value)+'" class="trendline"/>');
    segment = 'valid';
    dots.push('<circle cx="'+x(i)+'" cy="'+y(value)+'" r="4"><title>'+year+' · '+format(value)+'</title></circle>');
  });
  const years = points.map(([year], i) => i % 5 === 0 || i === points.length - 1 ?
    '<text x="'+x(i)+'" y="193" text-anchor="middle">'+year+'</text>' : '');
  document.getElementById('plot').innerHTML = '<svg class="trendgraphic" viewBox="0 0 '+width+' 204" role="img" aria-label="Annual trend. Exact values follow in the table.">'+ticks.join('')+paths.join('')+dots.join('')+years.join('')+'</svg>';
  document.getElementById('trendUnit').textContent = document.getElementById('annualUnits').selectedOptions[0].text;
  document.getElementById('trendValues').innerHTML = points.map(([year,v]) =>
    '<tr><th scope="row">'+year+'</th><td>'+(Number.isFinite(v)?format(v):'Unavailable')+'</td></tr>').join('');
}

// Invert the Poisson CDF for the exact central 95% interval on a count.
function poissonMeanAt(count, probability) {
  let low = 0, high = 4 * (count + 10);
  for (let i = 0; i < 55; i++) {
    const mean = (low + high) / 2;
    let term = Math.exp(-mean), cumulative = term;
    for (let k = 1; k <= count; k++) {
      term *= mean / k;
      cumulative += term;
    }
    if (cumulative > probability) low = mean;
    else high = mean;
  }
  return (high + low) / 2;
}

function railIntervals(results) {
  const rows = results.map(r => ({
    ...r, lo: r.deaths ? poissonMeanAt(r.deaths - 1, .975) * 1e9 / r.denom : 0,
    hi: poissonMeanAt(r.deaths, .025) * 1e9 / r.denom
  }));
  const end = Math.ceil(Math.max(...rows.map(r => r.hi)) / 10) * 10;
  const chart = document.getElementById('peerChart');
  chart.innerHTML = '<p class="chartkey"><strong>Homicide fatalities per billion boardings</strong><br>Each dot marks a rate. The line shows its 95% interval given the reported boardings. Wider lines mean less precision.</p>' +
    rows.map(r => '<div class="intervalrow '+(r.name==='New York City Transit'?'highlight':'')+'"><span>'+r.name+'</span><span class="intervaltrack" aria-hidden="true"><i style="left:'+100*r.lo/end+'%;width:'+100*(r.hi-r.lo)/end+'%"></i><b style="left:'+100*r.rate/end+'%"></b></span><span><strong>'+r.rate.toFixed(2)+'</strong> <small>'+r.lo.toFixed(2)+'–'+r.hi.toFixed(2)+'</small></span></div>').join('')+
    '<div class="intervalrow axis" aria-hidden="true"><span></span><span><b>0</b><b>'+end/2+'</b><b>'+end+'</b></span><span></span></div>';
}
