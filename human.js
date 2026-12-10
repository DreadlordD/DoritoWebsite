/* ======================================================================
   human.js  -  the "are you human?" check (Cloudflare Turnstile).

   Nothing to edit here. It is switched on by the SERVER (turnstile.txt on the laptop, see INSTALL.txt); until then the website behaves as before.
   DoritoHuman.get()  ->  a "human pass" (text) to send along with a write, or '' when the check is switched off.
   The first time somebody writes (sign up, log in, chat, forum) a small box "Checking that you are human" appears, usually for about a second.
   The pass is kept for an hour in this browser, so it is not asked again for every message. Reading never needs it.
   ====================================================================== */
window.DoritoHuman = (function () {
  const API = window.DoritoAuth ? window.DoritoAuth.API : 'https://api.dorito.net';
  const KEY = 'dorito-human-pass';
  let cfg = null, busy = null, scriptP = null;

  const stored = () => { try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); return o && o.exp * 1000 > Date.now() + 60000 ? o.pass : ''; } catch (e) { return ''; } };
  const keep = (pass, exp) => { try { pass ? localStorage.setItem(KEY, JSON.stringify({ pass, exp })) : localStorage.removeItem(KEY); } catch (e) {} };
  const fail = m => { const e = new Error(m); e.status = 0; return e; };

  async function config() {
    if (cfg) return cfg;
    try { const r = await fetch(API + '/api/human'); cfg = await r.json(); }
    catch (e) { cfg = { enabled: false }; } /* server not reachable / old server without the check: do not block anything */
    return cfg;
  }

  function loadScript() {
    if (window.turnstile) return Promise.resolve();
    if (scriptP) return scriptP;
    scriptP = new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      s.async = true; s.onload = () => ok(); s.onerror = () => { scriptP = null; no(fail('Could not load the human check. Is an ad blocker blocking challenges.cloudflare.com?')); };
      document.head.appendChild(s);
    });
    return scriptP;
  }

  /* the little box in the middle of the screen (Dorito style). The widget only becomes visible when Cloudflare really needs you to click something. */
  function box() {
    const o = document.createElement('div');
    o.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:#0006';
    const p = document.createElement('div');
    p.style.cssText = 'background:#14083a;border:2px solid #7df9ff;box-shadow:0 0 30px #3aa0ff88,6px 6px 0 #000a;padding:14px 18px;color:#7df9ff;font:20px VT323,monospace;text-align:center;max-width:90vw';
    const t = document.createElement('div'); t.textContent = 'Checking that you are human…';
    const w = document.createElement('div'); w.style.cssText = 'margin-top:8px;min-height:2px';
    const c = document.createElement('button'); c.type = 'button'; c.textContent = 'Cancel';
    c.style.cssText = 'margin-top:10px;font:inherit;font-size:16px;color:#7df9ff;background:#0003cf40;border:2px solid #0157c9;padding:0 12px;cursor:pointer';
    p.append(t, w, c); o.append(p); document.body.appendChild(o);
    return { widget: w, title: t, cancel: c, close: () => o.remove() };
  }

  async function solve(c, purpose) {
    await loadScript();
    return new Promise((ok, no) => {
      const b = box(); let id = null, done = false;
      const end = (fn, v) => { if (done) return; done = true; try { if (id != null) window.turnstile.remove(id); } catch (e) {} b.close(); fn(v); };
      b.cancel.onclick = () => end(no, fail('Cancelled. The check is needed before you can write.'));
      try {
        id = window.turnstile.render(b.widget, {
          sitekey: c.sitekey, appearance: 'interaction-only', theme: 'dark',
          callback: async token => {
            b.title.textContent = 'Almost done…';
            try {
              const r = await fetch(API + '/api/human', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, purpose: purpose || '' }) });
              const d = await r.json().catch(() => ({}));
              if (!r.ok) return end(no, fail(d.error || 'The human check failed.'));
              if (!purpose) keep(d.pass, d.expires); end(ok, d.pass);
            } catch (e) { end(no, fail('Could not reach the server right now.')); }
          },
          'error-callback': () => end(no, fail('The human check failed. Reload the page and try again.')),
          'timeout-callback': () => end(no, fail('The human check timed out. Try again.')),
        });
      } catch (e) { end(no, fail('Could not start the human check.')); }
    });
  }

  return {
    /* '' = no check needed (switched off) or the pass for this write */
    async get(quiet, purpose) {
      const c = await config();
      if (!c.enabled) return '';
      if (purpose) return solve(c, purpose); /* a one-time pass for this one action: always a new check, never kept */
      const s = stored();
      if (s) return s;
      if (quiet) return ''; /* background jobs (the chat's "I am here" signal) never pop up the check; they just wait until you write something */
      if (!busy) busy = solve(c).finally(() => { busy = null; });
      return busy;
    },
    /* the server said the pass is not valid (expired / server restarted): forget it so get() asks again */
    forget() { keep('', 0); },
  };
})();

/* ======================================================================
   HONEYPOT + PROOF OF WORK (nothing to edit). Both only touch ANONYMOUS writes (sign up, anonymous chat, anonymous forum topics/replies).
   - honeypot: an invisible field is added to every window. A person never sees or fills it; a program that fills every field does, and its write is thrown away.
   - proof of work: before such a write the browser solves a small puzzle in the background (a fraction of a second; a bot posting hundreds of messages pays for each).
     The server switches it on with the file pow-on.txt; until then nothing happens and the website behaves as before.
   Implemented by wrapping fetch(): the other website files do not need to know about it.
   ====================================================================== */
(function () {
  if (window.__doritoGuard) return;
  window.__doritoGuard = true;
  const API = window.DoritoAuth ? window.DoritoAuth.API : 'https://api.dorito.net';
  const PATHS = /^\/api\/(auth\/register|chat\/messages|forum\/topics|forum\/topics\/\d+\/posts)$/;
  const origFetch = window.fetch.bind(window);

  /* ---------- honeypot ---------- */
  window.__dhp = '';
  const trap = () => {
    document.querySelectorAll('.win').forEach(w => {
      if (w.querySelector(':scope > input.dhp')) return;
      const i = document.createElement('input');
      i.type = 'text'; i.name = 'dh_extra_' + Math.floor(Math.random() * 1e6); i.className = 'dhp'; i.tabIndex = -1;
      i.autocomplete = 'off'; i.placeholder = 'leave this empty'; i.setAttribute('aria-hidden', 'true');
      i.style.cssText = 'position:absolute;left:-6000px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
      const mark = () => { if (i.value) window.__dhp = i.value; };
      i.addEventListener('input', mark); i.addEventListener('change', mark);
      w.appendChild(i);
    });
  };
  try {
    new MutationObserver(trap).observe(document.documentElement, { childList: true, subtree: true });
    trap();
  } catch (e) {}

  /* ---------- proof of work: sha256 with the first 64 bytes done once (a worker, so the page never freezes) ---------- */
  function workerCode() {
    const K = new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);
    const W = new Uint32Array(64);
    const ror = (x, n) => (x >>> n) | (x << (32 - n));
    function compress(H, w) {
      for (let i = 16; i < 64; i++) {
        const a = w[i - 15], b = w[i - 2];
        w[i] = (w[i - 16] + (ror(a, 7) ^ ror(a, 18) ^ (a >>> 3)) + w[i - 7] + (ror(b, 17) ^ ror(b, 19) ^ (b >>> 10))) | 0;
      }
      let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    onmessage = ev => {
      const c = ev.data.c, bits = ev.data.bits;
      const H0 = new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
      for (let i = 0; i < 16; i++) W[i] = (c.charCodeAt(4 * i) << 24) | (c.charCodeAt(4 * i + 1) << 16) | (c.charCodeAt(4 * i + 2) << 8) | c.charCodeAt(4 * i + 3);
      compress(H0, W);                                  /* the first 64 bytes are the same for every try */
      const H = new Uint32Array(8), buf = new Uint8Array(64);
      for (let n = 0; ; n++) {
        const s = String(n), L = s.length;
        buf.fill(0);
        for (let i = 0; i < L; i++) buf[i] = s.charCodeAt(i);
        buf[L] = 0x80;
        const total = (64 + L) * 8;                      /* message length in bits (fits in 32 bits) */
        for (let i = 0; i < 14; i++) W[i] = (buf[4 * i] << 24) | (buf[4 * i + 1] << 16) | (buf[4 * i + 2] << 8) | buf[4 * i + 3];
        W[14] = 0; W[15] = total;
        H.set(H0);
        compress(H, W);
        if (Math.clz32(H[0]) >= bits) { postMessage(n); return; }
      }
    };
  }
  function solve(c, bits) {
    return new Promise((ok, no) => {
      let w;
      try { w = new Worker(URL.createObjectURL(new Blob(['(' + workerCode.toString() + ')()'], { type: 'text/javascript' }))); } catch (e) { return no(e); }
      const t = setTimeout(() => { w.terminate(); no(new Error('timeout')); }, 60000);
      w.onmessage = e => { clearTimeout(t); w.terminate(); ok(e.data); };
      w.onerror = e => { clearTimeout(t); w.terminate(); no(e); };
      w.postMessage({ c, bits });
    });
  }
  let off = 0; /* the server said "not needed": do not ask again for a minute */
  async function puzzle() {
    if (Date.now() < off) return '';
    try {
      const r = await origFetch(API + '/api/pow');
      const d = await r.json();
      if (!d.enabled) { off = Date.now() + 60000; return ''; }
      const n = await solve(d.c, d.bits);
      return d.c + ':' + n;
    } catch (e) { return ''; }
  }

  /* ---------- the fetch wrapper ---------- */
  const hasAuth = h => {
    if (!h) return false;
    if (typeof h.get === 'function') return !!h.get('Authorization');
    return Object.keys(h).some(k => k.toLowerCase() === 'authorization' && h[k]);
  };
  window.fetch = async function (input, init) {
    try {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      if (init && String(init.method || '').toUpperCase() === 'POST' && typeof init.body === 'string' && url.indexOf(API) === 0) {
        const path = url.slice(API.length).split('?')[0];
        if (PATHS.test(path) && !hasAuth(init.headers)) {
          let body; try { body = JSON.parse(init.body); } catch (e) { body = null; }
          if (body && typeof body === 'object') {
            const send = async fresh => {
              const b = Object.assign({}, body, { hp: window.__dhp || '' });
              const p = await puzzle();
              if (p) b.pow = p;
              return origFetch(input, Object.assign({}, init, { body: JSON.stringify(b) }));
            };
            const res = await send();
            if (res.status === 403) { /* an out-of-date puzzle: get a new one and try once more */
              const d = await res.clone().json().catch(() => ({}));
              if (d && d.code === 'pow') { off = 0; return send(true); }
            }
            return res;
          }
        }
      }
    } catch (e) {}
    return origFetch(input, init);
  };
})();
