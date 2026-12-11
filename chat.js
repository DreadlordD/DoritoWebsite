/* ======================================================================
   chat.js  -  the part of the chat that TALKS TO YOUR API (over the internet).

   The chat WINDOW lives in script.js and calls the two functions below:
      DoritoChat.send(nickname, text)   -> called when you press Send
      DoritoChat.fetchNew(afterId)      -> called every POLL_MS to get new messages

   Neither function touches the database. They send a web request to your API
   (the Python program on your laptop), and THAT is where your SQL lives:
      chat_api.py   <- write your database code there

   Real time:  the window asks "anything newer than message number N?" every
   couple of seconds. Simple, works everywhere, and plenty for a small chatroom.
   ====================================================================== */
window.DoritoChat = {
  API: 'https://api.dorito.net',   // your Cloudflare Tunnel address
  POLL_MS: 2000,                   // how often to check for new messages (milliseconds)
  PING_MS: 8000,                   // how often to say "I am still here" (milliseconds)
  acct: false,                     // true while somebody is in the chat WITH THEIR ACCOUNT (the login token is then sent along)

  /* A random secret that identifies THIS browser (kept in localStorage). The server uses it to tell
     "same person refreshing the page" apart from "somebody else trying to take my nickname". */
  token() {
    if (this.acct) { /* account: the same on every device, so you can chat from two devices at once. The server checks the login, not this. */
      const n = String(this.acctName || '').toLowerCase(); let a = 2166136261, b = 5381;
      for (let i = 0; i < n.length; i++) { a = Math.imul(a ^ n.charCodeAt(i), 16777619); b = Math.imul(b, 33) ^ n.charCodeAt(i); }
      return 'acct-' + (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0');
    }
    let t = '';
    try { t = localStorage.getItem('dorito-chat-token') || ''; } catch (e) {}
    if (!t) {
      t = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
        : 'x' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      try { localStorage.setItem('dorito-chat-token', t); } catch (e) {}
    }
    return t;
  },

  /* The headers every request sends. In account mode the login token goes along so the server knows the name is really yours. */
  _headers() {
    const h = { 'Content-Type': 'application/json' };
    if (this.acct) { try { const t = localStorage.getItem('dorito-auth-token'); if (t) h.Authorization = 'Bearer ' + t; } catch (e) {} }
    return h;
  },

  /* Headers with the login always included (reading a room, DMs, and admins seeing the verified marks need to say who is asking). */
  _authHeaders() {
    const h = { 'Content-Type': 'application/json' };
    try { const t = localStorage.getItem('dorito-auth-token'); if (t) h.Authorization = 'Bearer ' + t; } catch (e) {}
    return h;
  },
  /* admins and creators send their login even when reading the public room (that is how they get to see the Verified marks); everybody else only when a room needs it */
  _staff() { const A = window.DoritoAuth, r = A && A.role && A.role(); return r === 'admin' || r === 'creator'; },
  async _get(path, auth) {
    const r = await fetch(this.API + path, auth ? { headers: this._authHeaders() } : undefined);
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw this._fail(r, data);
    return data;
  },

  /* Turn a failed answer into an Error that also carries the HTTP status (409 = "nickname taken"). */
  _fail(r, data) {
    const e = new Error(data.error || ('Server error ' + r.status));
    e.status = r.status;
    e.code = data.code;
    e.mode = data.mode;
    return e;
  },

  /* the human check (see human.js): a pass is sent along with the message / the ping. '' when the check is switched off on the server. */
  async _human(quiet, purpose) {
    if (!window.DoritoHuman) { try { await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'human.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); } catch (e) { return ''; } }
    return window.DoritoHuman ? window.DoritoHuman.get(quiet, purpose) : '';
  },
  /* POST with the human pass in the body; if the server says the pass is no good (expired), ask for a new one once and try again */
  async _post(path, payload, quiet, auth, purpose) {
    for (let n = 0; n < 2; n++) {
      const body = Object.assign({}, payload, { human: await this._human(quiet, purpose) });
      const r = await fetch(this.API + path, { method: 'POST', headers: auth ? this._authHeaders() : this._headers(), body: JSON.stringify(body) });
      const data = await r.json().catch(() => ({}));
      if (r.ok) return data;
      if (data.code === 'human' && n === 0 && !quiet && window.DoritoHuman) { if (!purpose) window.DoritoHuman.forget(); continue; }
      throw this._fail(r, data);
    }
  },

  /* Send one message. Returns when the server has saved it, throws an Error with a readable message if not. */
  async send(nickname, text, room, replyTo) {
    const o = { nickname: nickname, message: text, token: this.token(), room: room || 'public' };
    if (replyTo) o.reply_to = replyTo;   /* the id of the message this one answers */
    return this._post('/api/chat/messages', o, false, false, this.acct ? '' : 'chat'); /* anonymous: a fresh human check for every message */
  },

  /* Edit one of YOUR messages (accounts only; the server checks it is yours). Answers {ok, text, edited}. */
  async edit(id, text) { return this._post('/api/chat/messages/' + encodeURIComponent(id) + '/edit', { message: text }, true, true); },

  /* Get messages with message_id GREATER than afterId (0 = "the latest ones").
     Returns an array like: [{message_id, nickname, message_text, created}, ...] oldest first. */
  async fetchNew(afterId, room) {
    return this._get('/api/chat/messages?after=' + encodeURIComponent(afterId) + '&room=' + (room || 'public'), (room || 'public') !== 'public' || this._staff());
  },

  /* Live removal: which of these message ids no longer exist (an admin removed them)? Answers a list of ids. */
  async gone(ids) {
    if (!ids || !ids.length) return [];
    const r = await this._get('/api/chat/gone?ids=' + ids.join(','), false);
    return r.gone || [];
  },

  /* Live removal AND live edits in one question: answers {gone: [ids], edits: [{id, text, edited}]} for the shown message ids of this room. */
  async sweepInfo(ids, room) {
    if (!ids || !ids.length) return { gone: [], edits: [] };
    const rm = room || 'public';
    const r = await this._get('/api/chat/gone?room=' + rm + '&ids=' + ids.join(','), rm !== 'public' || this._staff());
    return { gone: r.gone || [], edits: r.edits || [] };
  },

  /* The "Load previous day" button: the messages of the closest earlier day, older than message number beforeId. */
  async fetchBefore(beforeId, room) {
    return this._get('/api/chat/messages?before=' + encodeURIComponent(beforeId) + '&room=' + (room || 'public'), (room || 'public') !== 'public' || this._staff());
  },

  /* Locks: which rooms are locked ({locks:{public:'anon'|'all'}}), and (admins and creators only) lock / unlock one room: mode = 'off' | 'anon' | 'all'. */
  async locks() { return this._get('/api/chat/locks', false); },
  async setLock(room, mode) { return this._post('/api/chat/lock', { room: room, mode: mode }, true, true); },

  /* Remove one chat message (admins and creators only - the server checks the login). */
  async deleteMessage(id) {
    const h = { 'Content-Type': 'application/json' };
    try { const t = localStorage.getItem('dorito-auth-token'); if (t) h.Authorization = 'Bearer ' + t; } catch (e) {}
    const r = await fetch(this.API + '/api/chat/messages/' + encodeURIComponent(id) + '/delete', { method: 'POST', headers: h, body: '{}' });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw this._fail(r, data);
    return data;
  },

  /* Remove many chat messages at once (admins and creators only): the Chat moderation program. */
  async deleteMessages(ids) {
    const h = { 'Content-Type': 'application/json' };
    try { const t = localStorage.getItem('dorito-auth-token'); if (t) h.Authorization = 'Bearer ' + t; } catch (e) {}
    const r = await fetch(this.API + '/api/chat/messages/delete', { method: 'POST', headers: h, body: JSON.stringify({ ids: ids }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw this._fail(r, data);
    return data;
  },

  /* Put the nicknames of the selected messages on the bot list (admins and creators only): the Chat moderation program. */
  async tagBots(names) {
    const h = { 'Content-Type': 'application/json' };
    try { const t = localStorage.getItem('dorito-auth-token'); if (t) h.Authorization = 'Bearer ' + t; } catch (e) {}
    const r = await fetch(this.API + '/api/bots/nicks', { method: 'POST', headers: h, body: JSON.stringify({ nicknames: names }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw this._fail(r, data);
    return data;
  },

  /* Put chat messages (their text) on the bot list as bad phrases (admins and creators only). */
  async tagPhrases(texts) {
    const h = { 'Content-Type': 'application/json' };
    try { const t = localStorage.getItem('dorito-auth-token'); if (t) h.Authorization = 'Bearer ' + t; } catch (e) {}
    const words = texts.map(function (t) { return String(t).trim().slice(0, 60); }).filter(function (t) { return t.length >= 4; });
    const r = await fetch(this.API + '/api/bots/words', { method: 'POST', headers: h, body: JSON.stringify({ kind: 'text', words: words }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw this._fail(r, data);
    return data;
  },

  /* Say "this nickname is here right now". The server remembers it and answers with everybody
     seen recently: [{nickname}, ...]. Called every PING_MS by the window (that is the "who is online" list). */
  async ping(nickname, quiet, room) {
    return this._post('/api/chat/ping', { nickname: nickname, token: this.token(), room: room || 'public' }, quiet);
  },

  /* DMs (direct messages between two ACCOUNTS; never anonymous; the server only shows you your own). */
  async dmOnline(username) { return this._get('/api/dm/online/' + encodeURIComponent(username), true); },
  async notify() { return this._get('/api/notify', true); },
  async markRead(room, id) { return this._post('/api/chat/read', { room: room, id: id }, true, true); },
  async dmUnread() { return this._get('/api/dm/unread', true); },
  async dmUsers(q) { return this._get('/api/dm/users?q=' + encodeURIComponent(q || ''), true); },
  async dmThreads() { return this._get('/api/dm/threads', true); },
  async dmWith(username, after) { return this._get('/api/dm/with/' + encodeURIComponent(username) + '?after=' + (after || 0), true); },
  async dmSend(to, text, replyTo) { const d = { to: to, message: text }; if (replyTo) d.reply_to = replyTo; return this._post('/api/dm/send', d, false, true); },
  async dmEdit(id, text) { return this._post('/api/dm/' + id + '/edit', { message: text }, true, true); },
  /* reports: a user reports chosen DM messages; admins and creators read them in the Reports center (creators may open the whole DM) */
  async dmClose(user, id) { return this._post('/api/dm/close', { user: user, id: id }, false, true); },
  async dmReport(user, reason, ids) { return this._post('/api/dm/report', { user: user, reason: reason, ids: ids }, false, true); },
  async reports(status) { return this._get('/api/reports?status=' + (status === 'closed' ? 'closed' : 'open'), true); },
  async reportClose(id, closed) { return this._post('/api/reports/' + id + '/status', { closed: !!closed }, true, true); },
  async reportFull(id) { return this._get('/api/reports/' + id + '/full', true); },
  async reportGet(id) { return this._get('/api/reports/' + id, true); },
  /* penalty on the reported account: kind = mute | tempban | ban (amount + unit are for mute and tempban) */
  async reportAction(id, kind, amount, unit) { return this._post('/api/reports/' + id + '/action', { kind: kind, amount: amount, unit: unit }, true, true); },
  async offenses(all) { return this._get('/api/offenses?show=' + (all ? 'all' : 'active'), true); },
  async offenseLift(id) { return this._post('/api/offenses/' + id + '/lift', {}, true, true); }
};
