/* ======================================================================
   auth.js  -  the part of ACCOUNTS that talks to your API.

   The Account window (script.js) and, later, the forum use these:
      DoritoAuth.user()              -> the logged-in username, or '' if nobody is logged in
      DoritoAuth.token()             -> the secret that proves who you are (the forum sends it with every post)
      DoritoAuth.register(name, pw, secret, email)  -> make an account and log in (secret and email are optional)
      DoritoAuth.login(name, pw)     -> log in
      DoritoAuth.changePassword(old, new) -> change the password (must be logged in)
      DoritoAuth.logoutAll(password)      -> log out every device, including this one (asks for the password)
      DoritoAuth.logout()            -> log out
      DoritoAuth.me()                -> asks the server "am I still logged in?" and returns the username (or '')
   Whenever the login state changes, the page fires a  'dorito-auth'  event so windows can update themselves.
   When the server hands out a new SUPER SECRET TOKEN (at sign-up, then every 30 days) the page fires a
   'dorito-recovery'  event and script.js shows the popup. Until the person confirms they saved it, the token also
   waits in localStorage ('dorito-pending-token') so a refresh cannot make it disappear.

   The password is only ever sent once, over https, and is never stored here.
   After logging in the browser keeps a random TOKEN (localStorage) - the server stores only its fingerprint.
   The database code lives in auth_api.py on your laptop.
   ====================================================================== */
window.DoritoAuth = (() => {
  const API = 'https://api.dorito.net';
  const KEY = 'dorito-auth-token';
  const PENDING = 'dorito-pending-token';
  let name = '';
  let color = ''; // the display colour this account picked (like '#3aa0ff'), '' = none
  let role = ''; // 'creator', 'admin' or '' (the server says; it is only used to show or hide admin programs - the server checks again on every action)

  const token = () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const keep = t => { try { t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY); } catch (e) {} };
  const fire = () => window.dispatchEvent(new CustomEvent('dorito-auth', { detail: { username: name } }));

  /* the human check (see human.js): a pass is sent along with writes. '' when the check is switched off on the server. */
  const humanPass = async (purpose) => {
    if (!window.DoritoHuman) { try { await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'human.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); } catch (e) { return ''; } }
    return window.DoritoHuman ? window.DoritoHuman.get(false, purpose) : '';
  };
  const NEEDS_HUMAN = ['/api/auth/register', '/api/auth/login'];
  async function call(path, method, body, again) {
    const headers = { 'Content-Type': 'application/json' };
    const t = token();
    if (t) headers.Authorization = 'Bearer ' + t;
    const human = NEEDS_HUMAN.indexOf(path) >= 0;
    if (human) body = Object.assign({}, body, { human: await humanPass(path === '/api/auth/register' ? 'register' : '') }); /* creating an account always shows a fresh check */
    let r;
    try {
      r = await fetch(API + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
    } catch (e) {
      const err = new Error('Could not reach the server right now.');
      err.status = 0;
      throw err;
    }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      if (human && data.code === 'human' && !again && window.DoritoHuman) { window.DoritoHuman.forget(); return call(path, method, body, true); }
      const err = new Error(data.error || ('Server error ' + r.status));
      err.status = r.status;
      throw err;
    }
    return data;
  }

  /* The server sends  recovery_token  only when it just handed out a new one. */
  function gotRecovery(d) {
    if (!d.recovery_token) return;
    const info = { u: d.username || name, t: d.recovery_token, d: new Date().toISOString().slice(0, 10) };
    try { localStorage.setItem(PENDING, JSON.stringify(info)); } catch (e) {}
    window.dispatchEvent(new CustomEvent('dorito-recovery', { detail: info }));
  }

  async function enter(path, body) {
    const d = await call(path, 'POST', body);
    keep(d.token);
    name = d.username;
    role = d.role || '';
    color = d.color || '';
    fire();
    gotRecovery(d);
    return name;
  }

  return {
    API,
    user: () => name,
    role: () => role,
    color: () => color,
    /* Pick the colour of your name. Everybody sees it in the forum. Pass '' to go back to the normal colour. */
    async setColor(c) {
      const d = await call('/api/auth/color', 'POST', { color: c || '' });
      color = d.color || '';
      fire();
      return color;
    },
    token,
    register: (u, p, secret, email) => enter('/api/auth/register', { username: u, password: p, secret: secret || '', email: email || '' }),
    login: (u, p) => enter('/api/auth/login', { username: u, password: p }),
    /* Needs the current password as well. The server then logs every OTHER device out. Throws an Error with a readable message. */
    changePassword: async (current, next) => { await call('/api/auth/password', 'POST', { current, new: next }); },
    /* Logs out EVERY device, this one too. Needs the password. Throws (and keeps you logged in) if the password is wrong. */
    async logoutAll(password) {
      await call('/api/auth/logout-all', 'POST', { password });
      keep('');
      name = '';
      role = '';
      color = '';
      fire();
    },
    async logout() {
      try { await call('/api/auth/logout', 'POST', {}); } catch (e) {}
      keep('');
      name = '';
      role = '';
      color = '';
      fire();
    },
    /* If the server says the token is no longer valid we forget it. If the server just cannot be reached
       we keep it (you are probably still logged in) and report that with an Error. */
    async me() {
      if (!token()) { name = ''; role = ''; color = ''; return ''; }
      try {
        const d = await call('/api/auth/me', 'GET');
        name = d.username;
        role = d.role || '';
        color = d.color || '';
        gotRecovery(d);
      } catch (e) {
        if (e.status === 401) { keep(''); name = ''; role = ''; color = ''; } else throw e;
      }
      fire();
      return name;
    }
  };
})();
