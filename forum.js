/* forum.js - the functions the Forum window uses to talk to your API (forum_api.py on the laptop).
   DoritoForum.announcement(board)       -> { message, updated }          the box at the top (board = 'main' or 'suggestions')
   DoritoForum.topics({board,q,user,from,to,page}) -> { topics:[...], page, more }  search / list
   DoritoForum.topic(id, page)           -> { title, posts:[...], page, pages }   (page 0 = the last page)
   DoritoForum.newTopic({title,body,anon,nickname,board}) -> { id }
   DoritoForum.reply(id,{body,anon,nickname})
   DoritoForum.deleteTopic(id) / deletePost(id)   admins only (the server checks)
   When you are logged in (Account program) your login key is sent along automatically. Errors are thrown with a readable message. */
(function () {
  const API = window.DoritoAuth ? window.DoritoAuth.API : 'https://api.dorito.net';
  async function call(path, method, body) {
    const headers = { 'Content-Type': 'application/json' };
    const t = window.DoritoAuth ? window.DoritoAuth.token() : '';
    if (t) headers.Authorization = 'Bearer ' + t;
    let r;
    try { r = await fetch(API + path, { method, headers, body: body ? JSON.stringify(body) : undefined }); }
    catch (e) { const err = new Error('Could not reach the server right now.'); err.status = 0; throw err; }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) { const err = new Error(data.error || ('Server error ' + r.status)); err.status = r.status; throw err; }
    return data;
  }
  const clean = o => { const p = {}; Object.keys(o).forEach(k => { if (o[k] !== '' && o[k] != null) p[k] = o[k]; }); return new URLSearchParams(p).toString(); };
  window.DoritoForum = {
    announcement: board => call('/api/forum/announcement?board=' + (board || 'main'), 'GET'),
    topics: p => call('/api/forum/topics?' + clean(p || {}), 'GET'),
    topic: (id, page) => call('/api/forum/topics/' + id + '?page=' + (page == null ? 1 : page), 'GET'),
    newTopic: o => call('/api/forum/topics', 'POST', o),
    reply: (id, o) => call('/api/forum/topics/' + id + '/posts', 'POST', o),
    latest: board => call('/api/forum/latest?board=' + (board || 'main'), 'GET'),                                /* newest topic id: the window asks every few seconds */
    topicAfter: (id, after) => call('/api/forum/topics/' + id + '?after=' + after, 'GET'),  /* only the posts newer than `after` */
    pinTopic: (id, pinned) => call('/api/forum/topics/' + id + '/pin', 'POST', { pinned: !!pinned }),  /* admins only */
    users: (q, page) => call('/api/auth/users?' + clean({ q: q || '', page: page || 1 }), 'GET'),   /* creators only */
    setAdmin: (id, admin) => call('/api/auth/users/' + id + '/admin', 'POST', { admin: !!admin }), /* creators only */
    log: (kind, page) => call('/api/forum/log?kind=' + (kind === 'all' ? 'all' : 'admin') + '&page=' + (page || 1), 'GET'),  /* admins: kind=admin, creators: kind=all */
    deleteTopic: id => call('/api/forum/topics/' + id + '/delete', 'POST', {}),   /* admins only */
    deletePost: id => call('/api/forum/posts/' + id + '/delete', 'POST', {}),     /* admins only */
  };
})();
