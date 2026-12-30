const oldSections = ['#compare', '#snapshot', '#records', '#methods', '#local-review'];
if (oldSections.includes(location.hash)) location.replace('compare.html' + location.search + location.hash);

const measure = document.getElementById('overviewMeasure');
const year = document.getElementById('overviewYear');
const cohort = Object.keys(atlas.cities).filter(name => {
  const city = atlas.cities[name];
  return city.group === 'United States' && city.rank >= 1 && city.rank <= 10;
});

function renderOverview() {
  const missing = [];
  const results = [];
  for (const city of cohort) {
    const row = atlas.rows.find(r => r.year === Number(year.value) && r.city === city);
    const fields = measure.value === 'both' ? ['h', 't'] : [measure.value];
    if (!row || !(row.p > 0) || fields.some(key => !Number.isFinite(row[key]))) {
      missing.push(city);
      continue;
    }
    const count = fields.reduce((total, key) => total + row[key], 0);
    results.push({city, rate: count * 100000 / row.p});
  }
  results.sort((a, b) => a.rate - b.rate);
  const ny = results.findIndex(r => r.city === 'New York City');
  const gap = missing.length ? ' Missing a comparable annual count: ' + missing.join(', ') + '.' : ' All ten cities have comparable annual counts.';
  document.getElementById('rankSummary').textContent = 'New York City ranks ' + (ny + 1) + ' of ' + results.length + ' (lowest rate first).' + gap;
  const ceiling = Math.max(...results.map(r => r.rate));
  document.getElementById('league').innerHTML = results.map(({city, rate}, i) =>
    '<div class="leagueRow' + (city === 'New York City' ? ' ny' : '') + '"><span class="place">' + (i + 1) + '</span><span>' + city + '</span><span class="rail"><i style="width:' + (rate / ceiling * 100) + '%"></i></span><b>' + rate.toFixed(2) + '</b></div>'
  ).join('');
}
measure.addEventListener('change', renderOverview);
year.addEventListener('change', renderOverview);
renderOverview();
