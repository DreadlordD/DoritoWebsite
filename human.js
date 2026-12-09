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
