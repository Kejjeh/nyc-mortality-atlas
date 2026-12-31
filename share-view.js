(() => {
  const button = document.getElementById('shareView');
  const status = document.getElementById('shareStatus');
  const fallback = document.getElementById('shareFallback');
  const isCity = !!document.getElementById('cohort');
  function controls() {
    if (isCity) return ['first','second','third','measure','units','cohort','from','through','cut'];
    switch (location.hash) {
      case '#cityModel': return ['mode','minutes','wait','minuteSlider','count','day'];
      case '#cyclingTrends':
      case '#subwayTrends': return ['series','annualUnits'];
      case '#surveyCheck': return [];
      default: return ['peerYear','peerUnits'];
    }
  }
  function restore() {
    const query = new URLSearchParams(location.search);
    if (query.get('view') !== (isCity ? 'cities' : location.hash.slice(1) || 'subway')) return;
    for (const id of controls()) {
      const el = document.getElementById(id), value = query.get(id);
      if (value === null) continue;
      if (el.tagName === 'SELECT' && !Array.from(el.options).some(o => o.value === value && !o.disabled)) continue;
      if (el.type === 'range' && (!/^\d+$/.test(value) || +value < +el.min || +value > +el.max)) continue;
      el.value = value;
      el.dispatchEvent(new Event(el.type === 'range' ? 'input' : 'change'));
    }
  }
  function clearFeedback() { status.textContent = ''; fallback.hidden = true; }
  button.onclick = async () => {
    const url = new URL(location.href);
    url.search = '';
    url.searchParams.set('view',isCity ? 'cities' : location.hash.slice(1) || 'subway');
    controls().forEach(id => url.searchParams.set(id,document.getElementById(id).value));
    try {
      await navigator.clipboard.writeText(url.href);
      status.textContent = 'Link copied.';
    } catch {
      fallback.value = url.href;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = 'Copy the selected link.';
    }
  };
  document.addEventListener('change',clearFeedback);
  window.addEventListener('hashchange',() => {clearFeedback();restore();});
  restore();
})();
