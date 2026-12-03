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

  /* A random secret that identifies THIS browser (kept in localStorage). The server uses it to tell
     "same person refreshing the page" apart from "somebody else trying to take my nickname". */
  token() {
    let t = '';
    try { t = localStorage.getItem('dorito-chat-token') || ''; } catch (e) {}
    if (!t) {
      t = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
        : 'x' + Math.random().toString(36).slice(2) + Date.now().toString(36);
      try { localStorage.setItem('dorito-chat-token', t); } catch (e) {}
    }
    return t;
  },

  /* Turn a failed answer into an Error that also carries the HTTP status (409 = "nickname taken"). */
  _fail(r, data) {
    const e = new Error(data.error || ('Server error ' + r.status));
    e.status = r.status;
    return e;
  },

  /* Send one message. Returns when the server has saved it, throws an Error with a readable message if not. */
  async send(nickname, text) {
    const r = await fetch(this.API + '/api/chat/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nickname: nickname, message: text, token: this.token() })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw this._fail(r, data);
    return data;
  },

  /* Get messages with message_id GREATER than afterId (0 = "the latest ones").
     Returns an array like: [{message_id, nickname, message_text, created}, ...] oldest first. */
  async fetchNew(afterId) {
    const r = await fetch(this.API + '/api/chat/messages?after=' + encodeURIComponent(afterId));
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw this._fail(r, data);
    return data;
  },

  /* Say "this nickname is here right now". The server remembers it and answers with everybody
     seen recently: [{nickname}, ...]. Called every PING_MS by the window (that is the "who is online" list). */
  async ping(nickname) {
    const r = await fetch(this.API + '/api/chat/ping', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nickname: nickname, token: this.token() })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw this._fail(r, data);
    return data;
  }
};
