/* forum.js - the functions the Forum window uses to talk to your API (forum_api.py on the laptop).
   DoritoForum.announcement(board)       -> { message, updated }          the box at the top (board = 'main' or 'suggestions')
   DoritoForum.topics({board,q,user,reply,sort,from,to,page}) -> { topics:[...], page, more }  search / list
   DoritoForum.topic(id, page)           -> { title, posts:[...], page, pages }   (page 0 = the last page)
   DoritoForum.newTopic({title,body,anon,nickname,board}) -> { id }
   DoritoForum.reply(id,{body,anon,nickname,reply_to})  and  DoritoForum.editPost(postId, body)
   DoritoForum.following() / DoritoForum.follow(id, true|false)   topics I follow (the side panel next to the chat)
   DoritoForum.deleteTopic(id) / deletePost(id)   admins only (the server checks)
   When you are logged in (Account program) your login key is sent along automatically. Errors are thrown with a readable message. */
(function () {
  const API = window.DoritoAuth ? window.DoritoAuth.API : 'https://api.dorito.net';
  /* the human check (see human.js): a pass is sent along with writes. '' when the check is switched off on the server. */
  const humanPass = async () => {
    if (!window.DoritoHuman) { try { await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'human.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); } catch (e) { return ''; } }
    return window.DoritoHuman ? window.DoritoHuman.get() : '';
  };
  const humanWrite = path => path === '/api/forum/topics' || /^\/api\/forum\/topics\/\d+\/posts$/.test(path);
  async function call(path, method, body, again) {
    const headers = { 'Content-Type': 'application/json' };
    const t = window.DoritoAuth ? window.DoritoAuth.token() : '';
    if (t) headers.Authorization = 'Bearer ' + t;
    const human = method === 'POST' && humanWrite(path);
    if (human) body = Object.assign({}, body, { human: await humanPass() });
    let r;
    try { r = await fetch(API + path, { method, headers, body: body ? JSON.stringify(body) : undefined }); }
    catch (e) { const err = new Error('Could not reach the server right now.'); err.status = 0; throw err; }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      if (human && data.code === 'human' && !again && window.DoritoHuman) { window.DoritoHuman.forget(); return call(path, method, body, true); }
      const err = new Error(data.error || ('Server error ' + r.status)); err.status = r.status; err.code = data.code; throw err;
    }
    return data;
  }
  const clean = o => { const p = {}; Object.keys(o).forEach(k => { if (o[k] !== '' && o[k] != null) p[k] = o[k]; }); return new URLSearchParams(p).toString(); };
  window.DoritoForum = {
    announcement: board => call('/api/forum/announcement?board=' + (board || 'main'), 'GET'),
    topics: p => call('/api/forum/topics?' + clean(p || {}), 'GET'),
    topic: (id, page) => call('/api/forum/topics/' + id + '?page=' + (page == null ? 1 : page), 'GET'),
    newTopic: o => call('/api/forum/topics', 'POST', o),
    reply: (id, o) => call('/api/forum/topics/' + id + '/posts', 'POST', o),
    editPost: (id, body) => call('/api/forum/posts/' + id + '/edit', 'POST', { body }),   /* change one of YOUR posts (accounts only): answers {ok, body, edited} */
    latest: board => call('/api/forum/latest?board=' + (board || 'main'), 'GET'),                                /* newest topic id: the window asks every few seconds */
    topicAfter: (id, after) => call('/api/forum/topics/' + id + '?after=' + after, 'GET'),  /* only the posts newer than `after` */
    following: () => call('/api/forum/following', 'GET'),                                                  /* topics I follow (the side panel next to the chat) */
    follow: (id, on) => call('/api/forum/topics/' + id + '/follow', 'POST', { follow: !!on }),             /* follow / stop following a topic */
    lockTopic: (id, locked) => call('/api/forum/topics/' + id + '/lock', 'POST', { locked: !!locked }),     /* admins only: a locked topic takes no replies and shows a red (locked) */
    pinTopic: (id, pinned) => call('/api/forum/topics/' + id + '/pin', 'POST', { pinned: !!pinned }),  /* admins only */
    users: (q, page) => call('/api/auth/users?' + clean({ q: q || '', page: page || 1 }), 'GET'),   /* creators only */
    setAdmin: (id, admin) => call('/api/auth/users/' + id + '/admin', 'POST', { admin: !!admin }), /* creators only */
    log: (kind, page) => call('/api/forum/log?kind=' + (kind === 'all' ? 'all' : 'admin') + '&page=' + (page || 1), 'GET'),  /* admins: kind=admin, creators: kind=all */
    removals: () => call('/api/auth/removals', 'GET'),                                          /* creators only: the waiting list + history of account removal requests */
    requestRemoval: id => call('/api/auth/removals', 'POST', { id }),                           /* creators only: only ASKS - process_removals.py on the laptop does the real removing */
    cancelRemoval: id => call('/api/auth/removals/' + id + '/cancel', 'POST', {}),              /* creators only: takes back a request that is still waiting */
    accounts: (q, page, v) => call('/api/auth/accounts?' + clean({ q: q || '', page: page || 1, v: v || '' }), 'GET'),  /* admins + creators: read-only account list */
    bulkRemoval: (days, dry) => call('/api/auth/removals/bulk', 'POST', { days, dry: !!dry }),  /* creators only: queue every empty account older than N days (dry = only count) */
    archive: () => call('/api/auth/archive', 'GET'),                                            /* creators only: removed accounts */
    requestRestore: id => call('/api/auth/archive/' + id + '/restore', 'POST', {}),             /* creators only: only ASKS - process_removals.py puts the account back */
    cancelRestore: id => call('/api/auth/archive/' + id + '/cancel', 'POST', {}),
    restoreTopic: id => call('/api/forum/deleted/' + id + '/restore', 'POST', {}),                /* admins: put a deleted topic back in the forum */
    verify: (username, on) => call('/api/auth/verify', 'POST', { username, verified: !!on }),   /* admins + creators: approve (or un-approve) an account */
    bots: () => call('/api/bots', 'GET'),                                                          /* admins: the bot list, the bad words and the blocked messages */
    botNicks: names => call('/api/bots/nicks', 'POST', { nicknames: names }),                       /* admins: put nicknames on the bot list */
    botPhrases: words => call('/api/bots/words', 'POST', { kind: 'text', words }),                  /* admins: many bad phrases at once */
    botNickRemove: id => call('/api/bots/nick/' + id + '/delete', 'POST', {}),
    botWord: (kind, word) => call('/api/bots/word', 'POST', { kind, word }),
    botWordRemove: id => call('/api/bots/word/' + id + '/delete', 'POST', {}),
    updates: () => call('/api/updates', 'GET'),                                                  /* everybody: the update log {entries:[{id,created,text}], latest} */
    logBody: id => call('/api/forum/log/' + id + '/body', 'GET'),                                 /* admins: the text of a grouped log line (mass chat deletion) */
    deletedTopic: id => call('/api/forum/deleted/' + id, 'GET'),                                 /* admins: a deleted topic with all its replies (kept 30 days) */
    deleteTopic: id => call('/api/forum/topics/' + id + '/delete', 'POST', {}),   /* admins only */
    deletePost: id => call('/api/forum/posts/' + id + '/delete', 'POST', {}),     /* admins only */
  };
})();
