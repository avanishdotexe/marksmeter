// "Waking up the server" progress bar. Free hosting puts the server to sleep when nobody visits.
(() => {
  const FRESH = 10 * 60 * 1000;   // the server stays awake for about 15 minutes
  const SHOW_AFTER = 1500;        // no bar when the server answers quickly
  const GIVE_UP = 150000;
  const API = String(window.API_BASE || '').trim().replace(/\/+$/, '');
  window.apiUrl = path => API + path;
  let lastOk = 0, pending = null;

  const box = document.createElement('div');
  box.id = 'wake'; box.hidden = true; box.setAttribute('role', 'status');
  box.innerHTML = '<div class="wakeTop"><b id="wakeTitle"></b><span id="wakePct"></span></div>'
    + '<div id="wakeBar" role="progressbar" aria-label="Server wake-up progress" aria-valuemin="0" aria-valuemax="100"><i></i></div>'
    + '<small id="wakeNote"></small><button type="button" id="wakeRetry" hidden>Try again</button>';
  document.body.append(box);
  const part = id => box.querySelector('#' + id);

  function paint(title, note, pct) {
    part('wakeTitle').textContent = title; part('wakeNote').textContent = note;
    part('wakePct').textContent = Math.floor(pct) + '%';
    part('wakeBar').firstChild.style.width = pct + '%';
    part('wakeBar').setAttribute('aria-valuenow', Math.floor(pct));
  }

  async function ping() {
    try {
      const r = await fetch(apiUrl('/api/health'), { cache: 'no-store', signal: AbortSignal.timeout(10000) });
      return r.ok && (await r.json()).app === 'marksmeter';
    } catch { return false; } // asleep, offline, or the host is still showing its loading page
  }

  function wake() {
    const start = Date.now();
    let pct = 0, done = false;
    box.classList.remove('ok', 'fail'); part('wakeRetry').hidden = true;
    const tick = () => {
      const ms = Date.now() - start;
      if (done || ms < SHOW_AFTER) return;
      // estimated progress: it only reaches 100% when the server really answers
      pct = 95 * (1 - Math.exp(-ms / 28000));
      box.hidden = false;
      paint(navigator.onLine ? '☕ Waking up the server…' : '📡 You are offline',
        navigator.onLine ? `This can take about a minute. ${Math.floor(ms / 1000)}s` : 'Connect to the internet to continue.', pct);
    };
    const timer = setInterval(tick, 250);
    return (async () => {
      while (Date.now() - start < GIVE_UP) {
        if (await ping()) {
          done = true; clearInterval(timer); lastOk = Date.now();
          if (!box.hidden) { box.classList.add('ok'); paint('✅ Server is ready', 'You can calculate your score now.', 100); setTimeout(() => { if (box.classList.contains('ok')) box.hidden = true; }, 1800); }
          return;
        }
        await new Promise(r => setTimeout(r, 3000));
      }
      done = true; clearInterval(timer);
      box.hidden = false; box.classList.add('fail'); part('wakeRetry').hidden = false;
      paint('⚠️ Server did not respond', 'Check your internet and try again.', pct);
      throw new Error('The server did not wake up. Please check your internet and try again.');
    })();
  }

  window.serverReady = () => {
    if (Date.now() - lastOk < FRESH) return Promise.resolve();
    pending = pending || wake().finally(() => { pending = null; });
    return pending;
  };
  const check = () => { serverReady().catch(() => {}); };
  // when this server also serves the page, keep a copy so it opens even while the server sleeps
  if ('serviceWorker' in navigator && (!API || API === location.origin)) navigator.serviceWorker.register('/sw.js').catch(() => {});
  part('wakeRetry').onclick = check;
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  check();
})();
