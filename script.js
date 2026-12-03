/* ===============================================================
   YOUR MEDIA. Each line is  nickname:"path to the file".
   Put files in the media folder, add a line here, then use the
   nickname as an app's icon or in a gallery / video / shake tab.
   =============================================================== */
const MEDIA={dorito:"media/SpinningDorito_pixel.gif",browser:"media/Browser_icon.png",nugget:"media/Alone_nugget.png",cmd:"media/Dorito_cmd.png",chat:"media/Dorito_chat.png",plaza:"media/plaza_icon.png",folder:"media/Dorito_folder_icon.png",nuggetVideo:"media/alone_nugget.mp4",galleryIcon:"media/Gallery_icon.png",doritoStill:"media/Dorito_still.png",reset:"media/Dorito_reset.png",update:"media/Dorito_update.png"};

/* ===============================================================
   YOUR APPS. Add one object here to add an icon + popup.
     id, title, icon (a key from MEDIA), address (shown in the bar)
     w / h: window size in px (h is optional)    open:true = opens on load
     pos:[x,y]  where the icon sits on the desktop, as fractions of the screen
                (0 = left / top edge, 1 = right / bottom edge). Example [0.45,0.08]
     wpos:[x,y] OPTIONAL: where the WINDOW opens; x is where its RIGHT edge sits, y its top, as fractions of the screen ([.97,.04] = upper right)
     template:'site', url:'https://...'  a tab that shows that web page inside the window (the site must allow being shown in a frame)
     template:'plaza', url:'https://...'  like 'site' but made for radio/music pages: tries to autoplay and has an "Open in new tab" button
     (any window can be dragged by its title bar onto the browser's tab strip to become a tab; tabs can be dragged off the strip to become windows again)
     multi:true OPTIONAL: lets the window open extra tabs with a + button (each tab is its own Dorito Search)
     fw / fh    OPTIONAL: the window opens this big as a fraction of the screen
                (fw:.73 = 73% of the screen width) and its content scales to fit
     tabs: each tab has a label and a template:
        'html'   -> html:'<h2>Hi</h2><p>text or <img src=…></p>'
        'search' -> a web search box
        'video'  -> src:'a video URL or MEDIA key'
        'shake'  -> count:28   (doritos that fall and bounce when you shake the window)
        'gallery'-> folders:[{name:'Pictures', folder:'media/gallery/pictures/', images:['a.png']}]  (see GALLERY HOW-TO below)
   One tab = no tab strip is shown.
   =============================================================== */
/* UPDATE LOG: write your news here. While this text is not empty the Update Log window opens by default; empty it ('') and the window no longer opens by itself (its icon stays on the desktop). */
const UPDATE_LOG="03/12/2026: Browser now saves whatever you left open and also I created a database and theres a simple anonymous little chatbox to make use of now. This is not local and routes through my dorito laptop :D";
const APPS=[
  {id:'browser',title:'Dorito OS Browser',icon:'browser',address:'dorito.net://HIIIII.html/',w:620,open:true,multi:true,wpos:[.796,.151],pos:[.432,.386],fw:.571,fh:.742,tabs:[
    {label:'Search',template:'search'}
    ,{label:'TheZiver.com',template:'site',url:'https://theziver.com'}]},
  {id:'plaza',title:'Plaza.one',label:'Plaza',icon:'plaza',address:'dorito.net://plaza.one',w:480,h:390,open:true,wpos:[.256,.026],fw:.244,fh:.361,pos:[.12,.62],tabs:[
    {label:'Plaza.one',template:'plaza',url:'https://plaza.one'}]},
  {id:'console',title:'Console',icon:'cmd',address:'dorito.net://console',w:520,h:390,open:true,wpos:[.923,.032],fw:.202,fh:.299,pos:[.66,.56],tabs:[
    {label:'Console',template:'console'}]},
  {id:'chat',title:'Dorito chat',icon:'chat',address:'dorito.net://chat',w:480,h:520,open:true,wpos:[.217,.45],fw:.187,fh:.4,pos:[.517,.386],tabs:[
    {label:'Chat',template:'chat'}]},
  {id:'update',title:'Update Log',label:'Update log',icon:'update',address:'dorito.net://update-log',w:380,open:!!UPDATE_LOG.trim(),wpos:[.56,.2],fw:.26,fh:.3,pos:[.347,.386],tabs:[
    {label:'Updates',template:'update'}]},
  {id:'reset',title:'Reset Settings',label:'Reset',icon:'reset',address:'dorito.net://reset',w:380,pos:[.012,.9],tabs:[
    {label:'Reset',template:'reset'}]},
  {id:'dorito',title:'Spinning Dorito',icon:'dorito',address:'dorito.net://spinning',w:340,pos:[.32,.541],tabs:[
    {label:'Dorito',html:'<div class="c"><img src="media/SpinningDorito_pixel.gif" width="200" alt="Spinning dorito"></div>'}]},
  {id:'nugget',title:'Alone nugget (he is very lonely)',label:'Alone nugget',icon:'nugget',address:'dorito.net://alone-nugget',w:420,pos:[.641,.235],tabs:[
    {label:'Nugget',template:'video',src:'nuggetVideo'}]},
  {id:'folder',title:'Dorito Folder',icon:'folder',address:'dorito.net://my-files',w:480,h:420,pos:[.456,.084],tabs:[
    {label:'Contents',template:'shake',count:35},
    {label:'Why?',html:'<h2>Doritos :D</h2><p>pls dont steal >:(</p>'}]},

  /* ===============================================================
     GALLERY HOW-TO  (more in DORITO-DESKTOP-HOWTO.txt)

     The Gallery opens on a set of FOLDERS. Click a folder to see the
     pictures inside it; click a picture to see it big.

     ADD A PICTURE TO A FOLDER
       1. Upload the picture to that folder in your GitHub repo.
          (For the "Pictures" folder below that is media/gallery/pictures/
          : on GitHub open it > Add file > Upload files > Commit.)
       2. Add its file name to that folder's images list:
            'my-photo.png',
          or with a caption shown in the big view:
            {file:'my-photo.png', title:'Me at the beach'},
       3. Commit script.js. Your site updates after a minute or so.
       Use simple names: lowercase, no spaces (my-photo.png). Capitals
       matter: Photo.PNG and photo.png are different files.

     ADD A NEW FOLDER
       Copy a whole  {name:'...', folder:'...', images:[...]}  block,
       put a comma after the block before it, then change:
         name   = the label shown under the folder icon
         folder = where its pictures live in your repo (end with a slash)
         images = the list of file names

     FOLDERS INSIDE FOLDERS
       Put  folders:[ {name:..., folder:..., images:[...]} ]  inside a
       folder block, the same way the Gallery itself holds folders.

     OPTIONS (on any folder)
       pixelated:true   keeps pixel art crisp when enlarged (not for photos)
       icon:'key'       use a different folder icon (a key from MEDIA)

     The four sample pictures use nicknames from the MEDIA list so the gallery works out of the box.
     Delete them when you add your own.
     =============================================================== */
  {id:'gallery',title:'Gallery',label:'Gallery',icon:'galleryIcon',address:'dorito.net://gallery',w:560,h:430,fw:.62,fh:.8,pos:[.231,.195],tabs:[
    {label:'Gallery',template:'gallery',folders:[

      {name:'Dorito things',folder:'media/gallery/dorito-things/',pixelated:true,images:[
        {file:'dorito',title:'Spinning dorito'},
        {file:'nugget',title:'Lonely nugget :C'},
        {file:'browser',title:'Dorito OS Browser icon'},
        {file:'folder',title:'Dorito folder icon'}
      ]},

      {name:'Misc',folder:'media/',images:[
        {file:'plaza',title:'Plaza.one icon'}
      ]}

      /* Folders below are managed by add_to_gallery.py. Do not edit between the AUTO-GALLERY markers
         by hand (you can, but the script rewrites that part). */
    ].concat(/*AUTO-GALLERY-START*/[{"name": "Pictures", "folder": "media/gallery/pictures/", "images": []}]/*AUTO-GALLERY-END*/)}
  ]}
];

const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e},
      desk=document.getElementById('desk'),box=document.getElementById('icons'),wins={};
let z=10,count=0;
/* the Console program: one line per thing you do ("Click -> 'Gallery'", "Opening -> 'Gallery'", "Viewing -> 'a.png'") */
const CLOGS=[],CSINK=[];
let QUIET=false;
function LOG(kind,what){if(QUIET)return;const line=kind+' -> '+what;CLOGS.push(line);if(CLOGS.length>200)CLOGS.shift();CSINK.forEach(f=>f(line))}
const Q=t=>"'"+t+"'";
const fmtBytes=n=>n>=1073741824?(n/1073741824).toFixed(2)+' GB':n>=1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest||t.closest('.cpage,.cclear'))return;
  const x=t.closest('button,a,input,select,.th,.tab,.icon,.cell'),nm=x&&((x.getAttribute('aria-label')||x.title||x.innerText||(x.querySelector&&x.querySelector('img')&&x.querySelector('img').alt)||x.value||'').trim().replace(/\s+/g,' ').slice(0,40));
  LOG('Click',nm?Q(nm):'position '+Math.round(e.clientX)+', '+Math.round(e.clientY))},true);

/* tab templates */
/* Google results shown INSIDE the window (an iframe). The window grows while results are open and goes back to its size afterwards. */
const isSiteText=v=>/^https?:\/\/\S+$/i.test(v)||/^[^\s\/]+\.[a-z]{2,}(\/\S*)?$/i.test(v);
const siteUrl=v=>/^https?:/i.test(v)?v:'https://'+v;
const tabName=v=>{if(!isSiteText(v))return v;try{return new URL(siteUrl(v)).hostname.replace(/^www\./,'')}catch(e){return v}};
function resultsView(x,q,back){
  const w=x.w,d=el('div','sres media'),bar=el('div','sbar'),bk=el('button','btn'),qi=el('input'),nt=el('a','btn'),fr=el('iframe');
  bk.type='button';bk.textContent='Back';qi.type='search';qi.value=q;qi.setAttribute('aria-label','Search');
  nt.textContent='Open in new tab';nt.target='_blank';nt.rel='noopener';nt.title='If the results below stay blank, open them on google.com instead';
  const go=v=>{if(isSiteText(v)){const l=siteUrl(v);nt.href=l;fr.src=l;LOG('Visiting',Q(l));if(x.title)x.title(v);return}
    const l='https://www.google.com/search?q='+encodeURIComponent(v);nt.href=l;fr.src=l+'&igu=1&hl=en';LOG('Search',Q(v));if(x.title)x.title(v)};
  fr.title='Search results';fr.referrerPolicy='no-referrer';fr.setAttribute('sandbox','allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox');
  bar.append(...(back?[bk]:[]),qi,nt);d.append(bar,fr);
  if(innerWidth>=700&&!w._restore){const p={l:w.style.left,t:w.style.top,w:w.style.width,h:w.style.height},W=Math.max(w.offsetWidth,Math.min(innerWidth-24,1000)),H=Math.max(w.offsetHeight,Math.min(innerHeight-24,700));
    w.style.width=W+'px';w.style.height=H+'px';if(W>w.offsetWidth||H>w.offsetHeight){w.style.left=Math.max(6,(innerWidth-W)/2)+'px';w.style.top=Math.max(6,(innerHeight-H)/2)+'px'}
    w._prev=p;w._restore=()=>{w.style.width=p.w;w.style.height=p.h;w.style.left=p.l;w.style.top=p.t;w._restore=null;w._prev=null}}
  x.view.classList.add('sv');front(w);
  bk.onclick=()=>{LOG('Closing',"'search results'");x.view.classList.remove('sv');if(w._restore)w._restore();if(back)back()};
  qi.onkeydown=e=>{if(e.key==='Enter'&&qi.value.trim())go(qi.value.trim())};
  go(q);return d}
const TEMPLATES={
  site:(t,x)=>resultsView(x,t.url,null),
  /* CHATROOM. This is only the window. The functions that talk to your API are in chat.js (DoritoChat.send / DoritoChat.fetchNew),
     and the database code is in chat_api.py on your laptop. */
  chat:(t,x)=>{
    const d=el('div','sres media chat'),top=el('div','chtop'),who=el('span'),chg=el('button','btn'),list=el('div','chlist'),stat=el('div','chstat'),form=el('form','chform'),inp=el('input'),sb=el('button','btn'),online=el('div','chonline'),foot=el('div','chfoot'),mute=el('button','btn chmute'),joinbox=el('form','chjoin');
    let nick='',lastId=0,timer=0,polling=false,ptimer=0;
    let last='';try{last=localStorage.getItem('dorito-chat-nick')||''}catch(e){} /* the nickname used last time: offered again, but never joined automatically */
    inp.maxLength=500;inp.placeholder='Type a message...';inp.autocomplete='off';inp.setAttribute('aria-label','Message');
    sb.type='submit';sb.textContent='Send';chg.type='button';chg.textContent='Change name';
    online.hidden=true;top.append(who,chg);form.append(inp,sb);d.append(top,online,joinbox,list,stat,form,foot);
    /* the nickname box. It sits ABOVE the live chat, so people can lurk and read along without joining */
    const jr=el('div','chjr'),ji=el('input'),jb=el('button','btn');
    ji.maxLength=20;ji.placeholder='Nickname (max 20 characters)';ji.setAttribute('aria-label','Nickname');jb.type='submit';jb.textContent='Join chat';jr.append(ji,jb);joinbox.append(jr);joinbox.hidden=true;x.view.classList.add('sv');
    const say=(m,bad)=>{stat.textContent=m||'';stat.classList.toggle('bad',!!bad)};
    /* every nickname gets its own colour, worked out from the name itself (capitals ignored), so it is the same for everyone */
    const colorOf=n=>{let h=2166136261;const s=String(n).toLowerCase();for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
      h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;return 'hsl('+((h>>>0)%360)+',85%,72%)'};
    const nameSpan=n=>{const sp=el('span','cnm');sp.textContent=n;sp.style.color=colorOf(n);return sp};
    /* new-message sound: plays when somebody ELSE writes something while the chat is open (not for the history loaded at the start) */
    const ding=new Audio('sfx/dorito_chat_notification_skype_edit.ogg');ding.volume=.4;let primed=false;
    let muted=false;try{muted=localStorage.getItem('dorito-chat-muted')==='1'}catch(e){} /* the mute choice is remembered in this browser */
    mute.type='button';const paintMute=()=>{mute.textContent=muted?'Notification sfx: off':'Notification sfx: on';mute.classList.toggle('off',muted);mute.title=muted?'Click to turn the message sound on':'Click to mute the message sound'};paintMute();foot.append(mute);
    mute.onclick=()=>{muted=!muted;try{localStorage.setItem('dorito-chat-muted',muted?'1':'0')}catch(e){}paintMute();if(!muted)beep()};
    const beep=()=>{if(muted)return;try{ding.currentTime=0;const p=ding.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}; /* browsers may block sound until you have clicked on the page once: then it just stays silent */
    const near=()=>list.scrollHeight-list.scrollTop-list.clientHeight<60;
    const add=r=>{const e=el('div','cme'),h=el('div','cmh'),b=el('div','cmb');
      const nm=nameSpan(r.nickname),tm=el('span');tm.textContent='  \u00b7  '+String(r.created).slice(11,16);h.append(nm,tm);e.style.borderLeft='3px solid '+colorOf(r.nickname);b.textContent=r.message_text; /* textContent only: visitors' text can never run as code */
      e.dataset.nick=String(r.nickname).toLowerCase();if(nick&&e.dataset.nick===nick.toLowerCase())e.classList.add('mine'); /* the database ignores capitals in nicknames, so we do too */e.append(h,b);list.appendChild(e)};
    const remark=()=>list.querySelectorAll('.cme').forEach(e=>e.classList.toggle('mine',!!nick&&e.dataset.nick===nick.toLowerCase())); /* re-mark which messages are yours after joining or renaming */
    const tick=async()=>{ /* ask the server for anything newer than lastId, then ask again in a moment */
      if(!d.isConnected||polling)return;polling=true;let wait=window.DoritoChat.POLL_MS; /* runs for lurkers too: reading needs no nickname */
      try{const rows=await window.DoritoChat.fetchNew(lastId);const stick=near();
        let heard=false;rows.forEach(r=>{if(r.message_id>lastId){add(r);lastId=r.message_id;if(primed&&!(nick&&String(r.nickname).toLowerCase()===nick.toLowerCase()))heard=true}});if(heard)beep();primed=true;if(rows.length&&stick)list.scrollTop=list.scrollHeight;say('')}
      catch(err){say(err.message||'Could not reach the chat right now.',true);wait=6000}
      polling=false;if(d.isConnected)timer=setTimeout(tick,document.hidden?10000:wait)};
    /* WHO IS ONLINE: every few seconds we tell the server "I am here" and it answers with everybody seen recently (see ping in chat.js) */
    const showOnline=people=>{online.replaceChildren();
      const lab=el('span');lab.textContent='Online ('+people.length+'): ';online.appendChild(lab);
      people.forEach((p,i)=>{if(i)online.appendChild(document.createTextNode(', '));online.appendChild(nameSpan(p.nickname))});online.hidden=false};
    const pulse=async()=>{
      if(!d.isConnected||!nick)return;let wait=window.DoritoChat.PING_MS||8000;
      try{showOnline(await window.DoritoChat.ping(nick))}
      catch(err){
        if(err.status===409){ask();say(err.message,true);return} /* somebody else took our nickname while we were away */
        if(err.status===429)wait=3000; /* just too quick: try again soon, keep the bar */
        else{online.hidden=true;wait=20000} /* presence is optional: if the server cannot do it yet, just hide the bar */}
      if(d.isConnected&&nick)ptimer=setTimeout(pulse,document.hidden?20000:wait)};
    const enter=people=>{clearTimeout(ptimer);top.hidden=false;joinbox.hidden=true;online.hidden=true;remark();who.textContent='';who.append('You are: ',nameSpan(nick));
      if(people){showOnline(people);ptimer=setTimeout(pulse,window.DoritoChat.PING_MS||8000)}else pulse(); /* the join check already returned the online list: use it, ping again later */
      inp.disabled=sb.disabled=false;inp.placeholder='Type a message...';list.scrollTop=list.scrollHeight;inp.focus()};
    const ask=()=>{clearTimeout(ptimer);top.hidden=true;online.hidden=true;nick='';remark();who.textContent='';inp.disabled=sb.disabled=true;inp.placeholder='Type a message...';say('');joinbox.hidden=false;ji.focus()};
    joinbox.onsubmit=async e=>{e.preventDefault();const v=ji.value.trim();
      if(!/^[A-Za-z0-9_\- ]{1,20}$/.test(v)){say('Use 1-20 letters, numbers, spaces, _ or -',true);return}
      jb.disabled=true;
      let people=null;
      try{people=await window.DoritoChat.ping(v)} /* asks the server: is this nickname free? (409 = somebody else is using it right now) */
      catch(err){if(err.status===409){say(err.message,true);jb.disabled=false;ji.focus();return}} /* any other error: presence is not available, let them in anyway */
      jb.disabled=false;nick=v;try{localStorage.setItem('dorito-chat-nick',nick)}catch(_){}LOG('Chat',Q('joined as '+nick));say('');enter(people)};
    chg.onclick=()=>{LOG('Chat',Q('changing name'));ask()};
    form.onsubmit=async e=>{e.preventDefault();const text=inp.value.trim();if(!nick||!text)return;sb.disabled=true;
      try{await window.DoritoChat.send(nick,text);LOG('Chat',Q('sent a message'));inp.value='';if(!polling){clearTimeout(timer);tick()}}
      catch(err){if(err.status===409){ask();say(err.message,true);return}say(err.message||'Could not send that.',true)}finally{sb.disabled=false;if(nick)inp.focus()}};
    const start=()=>{if(!d.isConnected)return; /* skipped for the throw-away measuring copy made at start-up */
      say('Loading\u2026');tick();ask();if(last)ji.value=last};
    const ready=window.DoritoChat?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='chat.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(start,0)).catch(()=>say('Could not load chat.js - is it in the same folder as index.html?',true));
    return d},
  update:(t,x)=>{const d=el('div','page'),h=el('h2'),p=el('p');h.textContent='Update log';p.textContent=UPDATE_LOG.trim()||'Nothing new right now.';p.style.maxWidth='none';d.append(h,p);return d},
  reset:(t,x)=>{const d=el('div','page'),h=el('h2'),p=el('p'),b=el('button','btn rbtn');
    h.textContent='Reset settings';p.textContent='Reset the websites saved cache; opened programs, program positions, tabs and window sizes';
    b.textContent='Reset?';b.type='button';
    b.onclick=()=>{if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Reset? confirm? LIKE REALLY SURE?';setTimeout(()=>{b.dataset.sure='';b.textContent='Reset?'},4000);return}
      restoring=true;clearTimeout(saveTimer);try{localStorage.removeItem(LAYOUT_KEY);localStorage.removeItem('dorito-icons-2')}catch(e){}
      LOG('Reset','saved settings cleared');location.href=location.pathname};
    d.append(h,p,b);return d},
  plaza:(t,x)=>{const d=el('div','sres media'),bar=el('div','sbar'),nt=el('a','btn'),fr=el('iframe');
    nt.textContent='Open '+tabName(t.url)+' in a new tab';nt.href=t.url;nt.target='_blank';nt.rel='noopener';nt.title='Opens the real site in your browser (not on this website)';
    fr.title=t.label||'Player';fr.setAttribute('allow','autoplay; encrypted-media; fullscreen');
    fr.setAttribute('sandbox','allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox');
    bar.append(nt);d.append(bar,fr);x.view.classList.add('sv');
    setTimeout(()=>{if(fr.isConnected){fr.src=t.url;LOG('Visiting',Q(t.url))}},0); /* skipped for the throw-away measuring copy made at start-up */
    return d},
  console:(t,x)=>{x.view.classList.add('flush');
    const d=el('div','cpage'),clr=el('button','btn cclear');clr.type='button';clr.textContent='Clear';
    const add=l=>{if(!d.isConnected){const i=CSINK.indexOf(add);if(i>=0)CSINK.splice(i,1);return}
      const stick=d.scrollHeight-d.scrollTop-d.clientHeight<24,r=el('div');r.textContent=l;d.appendChild(r);while(d.children.length>200)d.firstChild.remove();if(stick)d.scrollTop=d.scrollHeight};
    clr.onclick=()=>{d.replaceChildren();CLOGS.length=0};x.ex.appendChild(clr);
    CLOGS.forEach(l=>{const r=el('div');r.textContent=l;d.appendChild(r)});CSINK.push(add);setTimeout(()=>{d.scrollTop=d.scrollHeight},0);return d},
  html:t=>{const d=el('div','page');d.innerHTML=t.html||'';return d},
  search:(t,x)=>{
    const home=()=>{const d=el('div','search');
      d.innerHTML='<img alt="" src="'+MEDIA.browser+'"><h2>Dorito Search</h2><div class="sbox"><input type="search" aria-label="Search" autocomplete="off"><span class="ph" aria-hidden="true">Search...</span></div><button class="btn" type="button">Search</button>';
      const i=d.querySelector('input'),go=()=>{const q=i.value.trim();if(!q)return;if(x.title)x.title(q);const res=resultsView(x,q,()=>{res.replaceWith(home());if(x.refit)x.refit()});d.replaceWith(res)};
      const ph=d.querySelector('.ph');i.oninput=()=>{ph.hidden=!!i.value};d.querySelector('button').onclick=go;i.onkeydown=e=>{if(e.key==='Enter')go()};setTimeout(()=>i.focus(),30);return d};
    return home()},
  gallery:(t,x)=>{
    x.view.classList.add('flush','galv');
    const root={name:t.name||'Gallery',folder:t.folder||'',images:t.images||[],folders:t.folders||[],pixelated:t.pixelated},
      norm=i=>typeof i==='string'?{file:i}:i,src=(n,f)=>MEDIA[f]||(n.folder||'')+f,d=el('div');
    let path=[root],cur=-1;
    /* gallery-size.txt is written by the gallery manager (one line: "Gallery size: 812.4 MB") */
    if(x.st)x.st.classList.add('gsize');let gsz='';fetch('gallery-size.txt',{cache:'no-cache'}).then(r=>r.ok?r.text():'').then(t=>{t=(t||'').trim();if(/^Gallery size:/.test(t)){gsz=t;if(x.st)x.st.textContent=t}}).catch(()=>{});
    const node=()=>path[path.length-1],cls=()=>'gal'+(path.some(n=>n.pixelated)?' px':'');
    const up=()=>{if(path.length>1){LOG('Closing folder',Q(node().name));path.pop();show()}};
    const show=()=>{cur=-1;const n=node(),subs=n.folders||[],imgs=(n.images||[]).map(norm);d.className=cls();d.innerHTML='';
      const bar=el('div','gbar'),crumb=el('span','gcrumb');
      if(path.length>1){const b=el('button','btn');b.type='button';b.textContent='Back';b.onclick=up;bar.appendChild(b)}
      crumb.textContent=path.map(p=>p.name).join(' / ');bar.appendChild(crumb);d.appendChild(bar);
      if(!subs.length&&!imgs.length){const p=el('p','empty');p.textContent='Empty :(';d.appendChild(p);d.focus();return}
      if(imgs.length){ /* every picture's direct link in this folder, one per line (e.g. for a VRChat script) */
        const row=el('div','glinks'),lab=el('span','glab'),sel=el('select'),cp=el('button','btn'),dl=el('button','btn'),sz=[];
        imgs.forEach(it=>(it.sizes||[]).forEach(N=>{if(sz.indexOf(N)<0)sz.push(N)}));sz.sort((x,y)=>y-x);
        lab.textContent='Links:';const o0=el('option');o0.value='0';o0.textContent='Original';sel.append(o0);
        sz.forEach(N=>{const o=el('option');o.value=N;o.textContent=N+' px';sel.append(o)});sel.setAttribute('aria-label','Which size to link');
        cp.type=dl.type='button';cp.textContent='Copy all links';dl.textContent='Download .txt';cp.title='Copies one direct link per line, in gallery order';
        const enc=p=>p.split('/').map(encodeURIComponent).join('/');
        const lines=()=>{const N=+sel.value;return imgs.map(it=>{const f=it.file;if(MEDIA[f])return new URL(MEDIA[f],location.href).href;
          let p=(n.folder||'')+f;if(N&&(it.sizes||[]).indexOf(N)>=0){const ext=(f.match(/\.[^.]+$/)||[''])[0].toLowerCase();p=(n.folder||'')+'size-copies/'+N+'/'+(/^\.(png|jpe?g|webp)$/.test(ext)?f:f+'.png')}
          return new URL(enc(p),location.href).href})};
        cp.onclick=()=>{const t=lines().join('\n'),ok=()=>{LOG('Copying links',imgs.length+' links from '+Q(n.name)+(+sel.value?' ('+sel.value+' px)':''));cp.textContent='Copied!';setTimeout(()=>cp.textContent='Copy all links',1500)};
          const ta=el('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0';d.appendChild(ta);ta.select();
          if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,()=>{document.execCommand('copy');ok()});else{document.execCommand('copy');ok()}ta.remove()};
        dl.onclick=()=>{LOG('Downloading',Q(n.name+'-links.txt')+' ('+imgs.length+' links)');const u=URL.createObjectURL(new Blob([lines().join('\n')+'\n'],{type:'text/plain'})),a=document.createElement('a');a.href=u;a.download=(n.name||'gallery').replace(/[^\w\- ]+/g,'_')+'-links.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
        row.append(lab,sel,cp,dl);d.appendChild(row)}
      const g=el('div','gg');
      subs.forEach(f=>{const b=el('button','th fd'),im=el('img'),lb=el('span');b.type='button';b.title=f.name;im.src=MEDIA[f.icon||'folder'];im.alt='';lb.textContent=f.name;
        b.append(im,lb);b.onclick=()=>{LOG('Opening folder',Q(f.name));path.push(f);show()};g.appendChild(b)});
      imgs.forEach((it,i)=>{const b=el('button','th'),im=el('img');b.type='button';b.title=it.title||it.file;im.src=src(n,it.file);im.alt=it.title||it.file;im.loading='lazy';
        im.onerror=()=>{b.classList.add('miss');b.textContent=it.file};b.appendChild(im);b.onclick=()=>open(i);g.appendChild(b)});
      d.appendChild(g);d.focus()};
    /* downscaled download: the browser shrinks the picture so its longest side is N px (never enlarges) */
    const SIZES=[2048,1024,512,256];
    const resizeDl=(url,N,name)=>{const i=new Image();i.onload=()=>{const w=i.naturalWidth||N,h=i.naturalHeight||N,k=Math.min(1,N/Math.max(w,h)),cw=Math.max(1,Math.round(w*k)),ch=Math.max(1,Math.round(h*k)),c=document.createElement('canvas');
      c.width=cw;c.height=ch;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(i,0,0,cw,ch);
      const ext=(name.match(/\.([^.]+)$/)||[0,'png'])[1].toLowerCase(),jpg=/^jpe?g$/.test(ext),webp=ext==='webp',type=jpg?'image/jpeg':webp?'image/webp':'image/png',
        out=name.replace(/\.[^.]+$/,'')+'_'+N+(jpg?'.jpg':webp?'.webp':'.png');
      c.toBlob(bl=>{if(!bl)return;const u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=out;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)},type,.92)};i.src=url};
    const open=i=>{const n=node(),list=(n.images||[]).map(norm);cur=(i+list.length)%list.length;const it=list[cur],fnm=(MEDIA[it.file]||it.file).split('/').pop();LOG('Viewing',Q(fnm));d.className=cls()+' gv';d.innerHTML='';
      const bar=el('div','gbar'),back=el('button','btn'),pv=el('button','btn'),nx=el('button','btn'),c=el('span','gn'),im=el('img','big'),cap=el('div','gcap');
      back.type=pv.type=nx.type='button';back.textContent='Back';pv.textContent='<';nx.textContent='>';pv.setAttribute('aria-label','Previous');nx.setAttribute('aria-label','Next');
      c.textContent=(cur+1)+' / '+list.length;const closeView=()=>{LOG('Closing',Q((MEDIA[it.file]||it.file).split('/').pop()));show()};back.onclick=closeView;pv.onclick=()=>open(cur-1);nx.onclick=()=>open(cur+1);
      im.src=src(n,it.file);im.alt=it.title||it.file;im.onerror=()=>{cap.textContent='Could not load '+it.file+'. Check the file name and folder.'};
      cap.textContent=it.title||'';const dim=el('span','gdim');cap.append(dim);let bytes=0;const upd=()=>{const p=[];if(im.naturalWidth)p.push(im.naturalWidth+' \u00d7 '+im.naturalHeight+' px');if(bytes)p.push(fmtBytes(bytes));dim.textContent=p.length?(it.title?'  \u00b7  ':'')+p.join('  \u00b7  '):''};
      im.addEventListener('load',()=>{upd();LOG('Loaded',Q(fnm)+' '+im.naturalWidth+' \u00d7 '+im.naturalHeight+' px');
        /* file size: ask the server (works on the live site / a local server; a plain file:// page cannot) */
        fetch(im.currentSrc||im.src,{method:'HEAD'}).then(r=>{const l=+r.headers.get('content-length');if(l){bytes=l;upd();LOG('Size',Q(fnm)+' '+fmtBytes(l))}}).catch(()=>{})});bar.append(back,pv,nx,c);
      /* direct download + copyable link for this picture (e.g. to load it in other programs) */
      const url=new URL(src(n,it.file),location.href).href,dl=el('div','gdl'),a=el('a','btn'),row=el('div','gcopy'),inp=el('input'),cp=el('button','btn');
      a.href=url;a.download=url.split('/').pop().split('?')[0];a.textContent='Download';a.addEventListener('click',()=>LOG('Downloading',Q(a.download)+' (original size)'));
      inp.readOnly=true;inp.value=url;inp.setAttribute('aria-label','Direct link to this picture');inp.onclick=()=>inp.select();
      /* size chooser (like Unity's Max Size): the resized copies made by the gallery manager, if any */
      const szs=(!MEDIA[it.file]&&it.sizes)||[],pick=el('select');
      if(szs.length){const o=el('option');o.value='';o.textContent='Original';pick.append(o);
        szs.forEach(N=>{const o=el('option'),f=it.file,ext=(f.match(/\.[^.]+$/)||[''])[0].toLowerCase(),nm=/^\.(png|jpe?g|webp)$/.test(ext)?f:f+'.png';o.value=new URL((n.folder||'')+'size-copies/'+N+'/'+nm,location.href).href;o.textContent=N+' px';pick.append(o)});
        pick.setAttribute('aria-label','Choose the size of the linked picture');pick.onchange=()=>{inp.value=pick.value||url;LOG('Link size',Q(fnm)+' set to '+(pick.value?pick.options[pick.selectedIndex].textContent:'Original'))};}
      cp.type='button';cp.textContent='Copy link';
      cp.onclick=()=>{LOG('Copying link',inp.value);const ok=()=>{cp.textContent='Copied!';setTimeout(()=>cp.textContent='Copy link',1500)};
        inp.select();if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(inp.value).then(ok,()=>{document.execCommand('copy');ok()});else{document.execCommand('copy');ok()}};
      if(szs.length)row.append(pick);row.append(inp,cp);
      const top=el('div','gdr'),lab=el('span','glab'),fname=a.download,sb=SIZES.map(N=>{const b=el('button','btn');b.type='button';b.textContent=N;b.title='Download resized: longest side '+N+' px';b.onclick=()=>{LOG('Downloading',Q(fname)+' resized to '+N+' px');resizeDl(url,N,fname)};return b});
      lab.textContent='Resized:';top.append(a,lab,...sb);
      im.addEventListener('load',()=>{const m=Math.max(im.naturalWidth,im.naturalHeight);sb.forEach((b,j)=>{if(m&&m<=SIZES[j]){b.disabled=true;b.title='This picture is already '+m+' px or smaller'}})});
      dl.append(top,row);d.append(bar,im,cap,dl);d.focus()};
    d.onkeydown=e=>{const k=e.key;
      if(cur>=0){if(k==='ArrowLeft')open(cur-1);else if(k==='ArrowRight')open(cur+1);else if(k==='Escape'){e.stopPropagation();const im0=(node().images||[])[cur],f0=im0&&(typeof im0==='string'?im0:im0.file);if(f0)LOG('Closing',Q((MEDIA[f0]||f0).split('/').pop()));show()}else return}
      else if(k==='Escape'&&path.length>1){e.stopPropagation();up()}else return;
      e.preventDefault()};
    d.tabIndex=0;show();return d},
  shake:(t,x)=>{
    x.view.classList.add('flush','galv');
    const box=el('div','media'),cv=el('canvas'),cx=cv.getContext('2d'),img=new Image(),D=[],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    box.style.position='relative';box.append(cv);img.src=MEDIA[t.src||'doritoStill'];
    let W=0,H=0,S=1,dpr=1,last=0,wx=NaN,wy=0,vwx=0,vwy=0,moved=0,ready=false;
    new ResizeObserver(()=>{W=box.clientWidth;H=box.clientHeight;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;S=Math.max(.4,Math.min(4,W/460))}).observe(box);
    const rad=d=>d.k*21*S;
    const phys=dt=>{
      D.forEach(d=>{const r=rad(d);d.vy+=2200*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.a+=d.va*dt;d.vx*=.9985;d.vy*=.9985;d.va*=.995;
        if(d.x<r){d.x=r;d.vx=Math.abs(d.vx)*.45}if(d.x>W-r){d.x=W-r;d.vx=-Math.abs(d.vx)*.45}
        if(d.y<r){d.y=r;d.vy=Math.abs(d.vy)*.45}
        if(d.y>H-r){d.y=H-r;d.vy=-Math.abs(d.vy)*.4;d.vx*=.985;d.va+=(d.vx/r-d.va)*.08}});
      for(let k=0;k<2;k++){
        for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){const a=D[i],b=D[j],R=rad(a)+rad(b);let dx=b.x-a.x,dy=b.y-a.y;const q=dx*dx+dy*dy;
          if(q>=R*R||q===0)continue;const dist=Math.sqrt(q),nx=dx/dist,ny=dy/dist,o=(R-dist)/2;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;
          const vn=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(vn>0){const m=vn*.675;a.vx-=m*nx;a.vy-=m*ny;b.vx+=m*nx;b.vy+=m*ny;a.va+=(Math.random()-.5)*vn*.004;b.va-=(Math.random()-.5)*vn*.004}}
        D.forEach(d=>{const r=rad(d);d.x=Math.max(r,Math.min(W-r,d.x));d.y=Math.max(r,Math.min(H-r,d.y))})}};
    const frame=ts=>{
      if(!cv.isConnected)return;requestAnimationFrame(frame);
      if(!W||!H||!img.complete||!img.naturalWidth){last=ts;return}
      if(!ready){ready=true;for(let i=0;i<(t.count||28);i++)D.push({k:.9+Math.random()*.2,x:Math.random()*W,y:Math.random()*H*.45,vx:(Math.random()-.5)*200,vy:0,a:Math.random()*6.28,va:(Math.random()-.5)*4});
        if(still)for(let i=0;i<240;i++)phys(1/60)}
      const dt=Math.max(1/120,Math.min((ts-last)/1000,1/30));last=ts;
      const r=x.w.getBoundingClientRect();
      if(!isNaN(wx)){const vx=(r.left-wx)/dt,vy=(r.top-wy)/dt,ax=Math.max(-3500,Math.min(3500,vx-vwx)),ay=Math.max(-3500,Math.min(3500,vy-vwy));
        if(ax||ay)D.forEach(d=>{d.vx-=ax*.55;d.vy-=ay*.55;d.va+=(Math.random()-.5)*Math.hypot(ax,ay)*.0015});
        vwx=vx;vwy=vy}
      wx=r.left;wy=r.top;
      phys(dt/2);phys(dt/2);
      cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);cx.imageSmoothingEnabled=false;
      D.forEach(d=>{const w=d.k*52*S,h=w*img.naturalHeight/img.naturalWidth;cx.save();cx.translate(d.x,d.y);cx.rotate(d.a);cx.drawImage(img,-w/2,-h/2,w,h);cx.restore()})};
    requestAnimationFrame(frame);return box},
  video:(t,x)=>{const d=el('div','media'),m=el('button','btn'),v=el('video');
    m.type='button';m.textContent='\uD83D\uDD0A';m.setAttribute('aria-label','Mute');
    v.src=MEDIA[t.src]||t.src;v.loop=true;v.autoplay=true;v.playsInline=true;
    m.onclick=()=>{v.muted=!v.muted;m.textContent=v.muted?'\uD83D\uDD07':'\uD83D\uDD0A'};
    x.ex.replaceChildren(m);x.view.classList.add('flush');
    v.onloadedmetadata=()=>{x.view.style.minHeight='0';if(x.w._user)return;const chrome=x.w.offsetHeight-x.view.clientHeight;
      x.w.style.height=Math.min(innerHeight-12,Math.round(chrome+x.view.clientWidth*v.videoHeight/v.videoWidth))+'px'};
    d.appendChild(v);v.play().catch(()=>{});return d}
};

/* desktop icons: drag them anywhere; positions are remembered */
const ROW=142,COL=124;
const SAVE_LAYOUT=true;      /* true = every visitor's browser remembers open programs, positions, sizes, tabs and icon positions; false = the site always opens the way you set it up below */
const LAYOUT_VERSION=3;     /* CHANGE THIS NUMBER (2, 3, ...) after you change the default layout, so everybody's old saved layout is dropped and they see your new one */
const LAYOUT_KEY='dorito-layout';
if(/[?&]reset\b/.test(location.search)){try{localStorage.removeItem(LAYOUT_KEY);localStorage.removeItem('dorito-icons-2')}catch(e){}} /* index.html?reset wipes the saved layout */
const REMEMBER=SAVE_LAYOUT; /* icon positions follow the same switch */
let saved={};if(REMEMBER){try{saved=JSON.parse(localStorage.getItem('dorito-icons-2')||'{}')}catch(e){}}
const rows=Math.max(1,Math.floor((innerHeight-24)/ROW));
APPS.forEach((a,i)=>{
  const c=el('div','cell'),b=el('button','icon'+(a.id==='chat'?' hot':a.id==='reset'?' dred':''));b.type='button';b.innerHTML='<img alt=""><span></span>';
  b.firstChild.src=MEDIA[a.icon];b.lastChild.textContent=a.label||a.title;c.appendChild(b);
  const place=(x,y)=>{c.style.left=Math.max(0,Math.min(innerWidth-104,x))+'px';c.style.top=Math.max(0,Math.min(innerHeight-122,y))+'px'};
  const p=saved[a.id]||(a.pos&&innerWidth>=700?{x:a.pos[0]*innerWidth,y:a.pos[1]*innerHeight}:{x:12+Math.floor(i/rows)*COL,y:18+(i%rows)*ROW});place(p.x,p.y);
  let last=0;
  c.addEventListener('pointerdown',e=>{
    const sx=e.clientX,sy=e.clientY,ox=c.offsetLeft,oy=c.offsetTop;let moved=false;c.setPointerCapture(e.pointerId);
    const mv=v=>{if(!moved&&Math.hypot(v.clientX-sx,v.clientY-sy)<6)return;moved=true;c.classList.add('drag');place(ox+v.clientX-sx,oy+v.clientY-sy)};
    const up=()=>{c.removeEventListener('pointermove',mv);c.removeEventListener('pointerup',up);c.removeEventListener('pointercancel',up);c.classList.remove('drag');
      if(moved){if(REMEMBER){saved[a.id]={x:c.offsetLeft,y:c.offsetTop};try{localStorage.setItem('dorito-icons-2',JSON.stringify(saved))}catch(e){}}return}
      const n=Date.now();if(n-last<450||matchMedia('(pointer:coarse)').matches)launch(a);last=n};
    c.addEventListener('pointermove',mv);c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)});
  b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();launch(a)}};
  box.appendChild(c);
});

function front(w){document.querySelectorAll('.win').forEach(x=>x.classList.remove('top'));w.classList.add('top');w.style.zIndex=++z;saveSoon()}

function launch(a){
  if(wins[a.id]){const o=wins[a.id];LOG('Focus',Q(a.title));if(o._dockTab&&wins.browser){front(wins.browser);o._dockTab.sel()}else front(o);return}
  LOG('Opening',Q(a.title));
  const w=el('div','win'+(a.id==='reset'?' redwin':a.id==='update'?' orangewin':''));
  w.innerHTML='<div class="tb"><img alt=""><b></b><button class="btn x" type="button" aria-label="Close">X</button></div><div class="addr"><span>Address:</span><input class="url" type="text" spellcheck="false" autocomplete="off" aria-label="Address"></div><div class="tabs" role="tablist"></div><div class="view"><div class="load"><img alt="" src="'+MEDIA.dorito+'"><div>Loading\u2026</div><div class="bar"><u></u></div></div><div class="pg"></div></div><div class="stat"><span class="stt"></span><span>Dorito OS</span><span class="ex"></span><i class="grip" title="Resize"></i></div>';
  let curTab;const $=s=>w.querySelector(s),pg=$('.pg'),load=$('.load'),st=$('.stt'),tabsEl=$('.tabs');
  $('.tb img').src=MEDIA[a.icon];$('.tb b').textContent=a.title;const url=$('.url'),home=a.address||'dorito.net://';url.value=home;
  url.onkeydown=e=>{if(e.key!=='Enter')return;const q=url.value.trim();if(!q||q===home)return;
    const isSite=/^https?:\/\/\S+$/i.test(q)||/^[^\s\/]+\.[a-z]{2,}(\/\S*)?$/i.test(q);
    if(w._newTab){w._newTab(q)}
    else if(isSite){window.open(siteUrl(q),'_blank','noopener')}
    else{clearTimeout(timer);load.classList.remove('on');st.textContent='';pg.innerHTML='';if(w._restore)w._restore();const res=resultsView(ctx,q,()=>show(curTab));pg.appendChild(res)}
    url.value=home;url.blur()};
  url.addEventListener('focus',()=>url.select());
  const W=Math.min(a.w||420,innerWidth-12);w.style.width=W+'px';if(a.h)w.style.height=Math.min(a.h,innerHeight-12)+'px';
  desk.appendChild(w);wins[a.id]=w;
  const off=(count++%5)*28,H=w.offsetHeight;
  w.style.left=Math.max(6,Math.min((innerWidth-W)/2+off-30,innerWidth-W-6))+'px';
  w.style.top=Math.max(6,Math.min((innerHeight-H)/2+off-30,innerHeight-H-6))+'px';
  if(a.wpos&&innerWidth>=700){const ww=w.offsetWidth,wh=w.offsetHeight;w.style.left=Math.max(6,Math.min(innerWidth-ww-6,a.wpos[0]*innerWidth-ww))+'px';w.style.top=Math.max(6,Math.min(innerHeight-wh-6,a.wpos[1]*innerHeight))+'px'}
  front(w);w.addEventListener('pointerdown',()=>front(w));
  let timer;const ctx={w,view:$('.view'),ex:$('.ex'),st};
  w._app=a;w._parts={addr:$('.addr'),tabs:tabsEl,view:ctx.view,stat:$('.stat')};
  /* scale the window's contents with the window (set once you start resizing) */
  const fit=()=>{const c=(pgx.hidden?pg:(w._pane||pg)).firstElementChild;if(!c||c.classList.contains('media')||!w._base)return;
    const v=ctx.view;c.style.zoom=Math.max(.35,Math.min(6,Math.min(v.clientWidth/w._base.w,v.clientHeight/w._base.h)))};
  ctx.refit=fit;new ResizeObserver(fit).observe(ctx.view);
  const pgx=el('div','pgx');pgx.hidden=true;$('.view').appendChild(pgx);const dyn=[];
  const pick=b=>[...tabsEl.querySelectorAll('.tab')].forEach(c=>c.setAttribute('aria-selected',c===b));
  const show=t=>{curTab=t;pg.hidden=false;pgx.hidden=true;if(w._restore)w._restore();clearTimeout(timer);ctx.view.classList.remove('flush','galv','sv');ctx.view.style.minHeight='';ctx.ex.replaceChildren();load.classList.remove('on');void load.offsetWidth;load.classList.add('on');pg.innerHTML='';$('.view').scrollTop=0;st.textContent='Loading '+t.label+'\u2026';
    saveSoon();timer=setTimeout(()=>{load.classList.remove('on');st.textContent='';st.classList.remove('gsize');pg.appendChild((TEMPLATES[t.template||'html']||TEMPLATES.html)(t,ctx));fit()},820)};
  /* DRAG TABS OUT: pull a tab away from the strip and it becomes its own window (a window can be dragged back onto the strip to become a tab) */
  const dragTab=(btn,onOut)=>btn.addEventListener('pointerdown',e=>{
    if(e.button||e.target.closest('.tx'))return;const sx=e.clientX,sy=e.clientY;let ghost=null;try{btn.setPointerCapture(e.pointerId)}catch(_){}
    const outside=v=>{const r=tabsEl.getBoundingClientRect();return v.clientY<r.top-24||v.clientY>r.bottom+24||v.clientX<r.left-24||v.clientX>r.right+24};
    const mv=v=>{if(!ghost&&Math.hypot(v.clientX-sx,v.clientY-sy)>10&&outside(v)){ghost=el('div','dghost');ghost.textContent=btn.textContent.replace('\u00d7','').trim();document.body.appendChild(ghost)}
      if(ghost){ghost.style.left=v.clientX+12+'px';ghost.style.top=v.clientY+12+'px';ghost.style.display=outside(v)?'':'none'}};
    const up=v=>{btn.removeEventListener('pointermove',mv);btn.removeEventListener('pointerup',up);btn.removeEventListener('pointercancel',up);
      if(ghost){ghost.remove();if(outside(v))onOut(v.clientX,v.clientY)}};
    btn.addEventListener('pointermove',mv);btn.addEventListener('pointerup',up);btn.addEventListener('pointercancel',up)});
  const place=(nw,x,y)=>{nw.style.left=Math.max(6,Math.min(innerWidth-nw.offsetWidth-6,x-nw.offsetWidth/2))+'px';nw.style.top=Math.max(6,Math.min(innerHeight-nw.offsetHeight-6,y-14))+'px';front(nw)};
  const spawn=(t,x,y)=>{const id='tab'+Date.now();launch({id,title:t.label,icon:a.icon,address:'dorito.net://'+String(t.label).toLowerCase().replace(/\W+/g,'-'),w:Math.min(1000,innerWidth-24),h:Math.min(700,innerHeight-24),tabs:[t]});if(wins[id])place(wins[id],x,y)};
  if(a.tabs.length>1)a.tabs.forEach((t,i)=>{const b=el('button','tab');b.type='button';b.role='tab';b.textContent=t.label;b.setAttribute('aria-selected',i===0);
    b.onclick=()=>{pick(b);LOG('Tab',Q(t.label));show(t)};tabsEl.appendChild(b);
    if(a.multi)dragTab(b,(x,y)=>{const all=[...tabsEl.querySelectorAll('.tab:not(.plus)')];if(all.length<2)return;const was=b.getAttribute('aria-selected')==='true';b.remove();if(was)all.find(c=>c!==b).click();LOG('Tab out',Q(t.label));spawn(t,x,y)})});
  if(a.multi&&a.tabs.length>1){tabsEl.classList.add('multi'); /* extra tabs: a + button; every new tab is its own Dorito Search and keeps its results while you switch */
    const plus=el('button','tab plus');plus.type='button';plus.textContent='+ New tab';plus.title='Open a new tab';plus.setAttribute('aria-label','New tab');let active=null;
    const select=tb=>{saveSoon();active=tb;pick(tb.btn);clearTimeout(timer);load.classList.remove('on');st.textContent='';ctx.ex.replaceChildren();pg.hidden=true;pgx.hidden=false;dyn.forEach(d=>d.pane.hidden=d!==tb);w._pane=tb.pane;ctx.view.classList.toggle('sv',!!tb.pane.querySelector('.sres')||!!tb.aw);fit()};
    const close=tb=>{LOG('Closing tab',Q(tb.lab.textContent));if(tb.aw){tb.aw._docked=false;tb.aw._dockTab=null;tb.aw.querySelector('.x').click()}const i=dyn.indexOf(tb);dyn.splice(i,1);tb.btn.remove();tb.pane.remove();if(active===tb){active=null;if(dyn.length)select(dyn[dyn.length-1]);else tabsEl.querySelector('.tab').click()}};
    const newTab=q=>{const tb={btn:el('button','tab'),pane:el('div','pane'),lab:el('span'),x:el('span','tx')};tb.btn._dyn=1;tb.btn.type='button';tb.btn.role='tab';tb.lab.textContent=q?tabName(q).slice(0,10):'New';tb.x.textContent='\u00d7';tb.x.title='Close tab';tb.btn.append(tb.lab,tb.x);
      const c2=Object.assign({},ctx,{title:v=>{tb.lab.textContent=tabName(v).slice(0,10)}}),home=()=>TEMPLATES.search({},c2);
      tb.pane.appendChild(q?resultsView(c2,q,()=>{tb.pane.replaceChildren(home());fit()}):home());
      tb.btn.onclick=e=>{if(e.target===tb.x)close(tb);else{LOG('Tab',Q(tb.lab.textContent));select(tb)}};
      dragTab(tb.btn,(x,y)=>popDyn(tb,x,y));
      dyn.push(tb);tabsEl.insertBefore(tb.btn,plus);pgx.appendChild(tb.pane);select(tb);LOG('New tab',Q(q||'empty'))};
    const undock=(tb,x,y)=>{const aw=tb.aw,p=aw._parts;dyn.splice(dyn.indexOf(tb),1);p.addr.after(p.tabs);p.tabs.after(p.view);p.view.after(p.stat);
      tb.btn.remove();tb.pane.remove();aw._docked=false;aw._dockTab=null;aw.style.display='';place(aw,x,y);
      if(active===tb){active=null;if(dyn.length)select(dyn[dyn.length-1]);else(tabsEl.querySelector('.tab:not(.plus)')||plus).click()}LOG('Window out',Q(aw._app.title))};
    const popDyn=(tb,x,y)=>{if(tb.aw){undock(tb,x,y);return}const fr=tb.pane.querySelector('iframe'),src=fr&&fr.getAttribute('src'),nm=tb.lab.textContent;close(tb);spawn(src?{label:nm,template:'site',url:src}:{label:'Search',template:'search'},x,y)};
    w._dock=aw=>{if(aw._docked||aw===w)return;const p=aw._parts,wrap=el('div','dockwrap'),tb={btn:el('button','tab'),pane:el('div','pane'),lab:el('span'),x:el('span','tx'),aw};
      tb.btn._dyn=1;tb.btn.type='button';tb.btn.role='tab';tb.lab.textContent=String(aw._app.label||aw._app.title).slice(0,14);tb.x.textContent='\u00d7';tb.x.title='Close';tb.btn.append(tb.lab,tb.x);
      wrap.append(p.tabs,p.view,p.stat);tb.pane.appendChild(wrap);aw.style.display='none';aw._docked=true;aw._dockTab=tb;tb.sel=()=>select(tb);
      tb.btn.onclick=e=>{if(e.target===tb.x)close(tb);else{LOG('Tab',Q(tb.lab.textContent));select(tb)}};
      dragTab(tb.btn,(x,y)=>undock(tb,x,y));
      dyn.push(tb);tabsEl.insertBefore(tb.btn,plus);pgx.appendChild(tb.pane);select(tb);front(w);LOG('Window in',Q(aw._app.title))};
    w._tabsEl=tabsEl;
    /* what a saved layout needs to remember about this window's tabs */
    w._state=()=>({fixed:[...tabsEl.querySelectorAll(':scope>.tab:not(.plus)')].filter(b=>!b._dyn).map(b=>b.textContent),
      dyn:dyn.map(tb=>{if(tb.aw)return{k:'dock',id:tb.aw._app.id};const fr=tb.pane.querySelector('iframe');return{k:'new',url:fr&&fr.getAttribute('src')||''}})});
    plus.onclick=()=>newTab('');tabsEl.appendChild(plus);w._newTab=newTab}
  if(a.fw&&innerWidth>=700){ /* open big: measure the normal size first so the content can scale up from it */
    pg.appendChild((TEMPLATES[a.tabs[0].template||'html']||TEMPLATES.html)(a.tabs[0],ctx));
    w._base={w:ctx.view.clientWidth,h:ctx.view.clientHeight};pg.innerHTML='';
    const BW=Math.min(innerWidth-12,Math.round(a.fw*innerWidth)),BH=Math.min(innerHeight-12,Math.round((a.fh||a.fw)*innerHeight));
    w.style.width=BW+'px';w.style.height=BH+'px';w.style.left=(a.wpos?Math.max(6,Math.min(innerWidth-BW-6,Math.round(a.wpos[0]*innerWidth-BW))):Math.round((innerWidth-BW)/2))+'px';w.style.top=(a.wpos?Math.max(6,Math.min(innerHeight-BH-6,Math.round(a.wpos[1]*innerHeight))):Math.round((innerHeight-BH)/2))+'px';w._user=1;w.classList.add('sized')}
  show(a.tabs[0]);
  $('.x').onclick=()=>{LOG('Closing',Q(a.title));clearTimeout(timer);w.remove();delete wins[a.id];saveSoon()};
  ['nw','ne','sw'].forEach(d=>{const h=el('i','rz '+d);h.dataset.dir=d;w.appendChild(h)});
  $('.grip').dataset.dir='se';
  w.querySelectorAll('.rz,.grip').forEach(h=>h.addEventListener('pointerdown',e=>{
    e.preventDefault();e.stopPropagation();const d=h.dataset.dir,r=w.getBoundingClientRect(),sx=e.clientX,sy=e.clientY;h.setPointerCapture(e.pointerId);if(!w._base)w._base={w:ctx.view.clientWidth,h:ctx.view.clientHeight};w.style.width=r.width+'px';w.style.height=r.height+'px';w._user=1;w.classList.add('sized');
    const mv=v=>{const dx=v.clientX-sx,dy=v.clientY-sy;
      if(d.includes('e'))w.style.width=Math.max(260,Math.min(innerWidth-r.left-2,r.width+dx))+'px';
      if(d.includes('w')){const nw=Math.max(260,Math.min(r.right,r.width-dx));w.style.width=nw+'px';w.style.left=(r.right-nw)+'px'}
      if(d.includes('s'))w.style.height=Math.max(200,Math.min(innerHeight-r.top-2,r.height+dy))+'px';
      if(d.includes('n')){const nh=Math.max(200,Math.min(r.bottom,r.height-dy));w.style.height=nh+'px';w.style.top=(r.bottom-nh)+'px'}};
    const up=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);saveSoon()};h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up)}));
  const tb=$('.tb');tb.addEventListener('pointerdown',e=>{
    if(e.target.closest('button'))return;const r=w.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;tb.setPointerCapture(e.pointerId);
    const zone=v=>{const b=wins.browser;if(!b||!b._dock||b===w||b.style.display==='none')return null;const z=b._tabsEl.getBoundingClientRect();return v.clientX>=z.left&&v.clientX<=z.right&&v.clientY>=z.top-8&&v.clientY<=z.bottom+8?b:null};
    const mv=v=>{w.style.left=Math.max(-r.width+80,Math.min(innerWidth-80,v.clientX-dx))+'px';w.style.top=Math.max(0,Math.min(innerHeight-30,v.clientY-dy))+'px';
      const b=wins.browser;if(b&&b._tabsEl)b._tabsEl.classList.toggle('dropzone',!!zone(v))};
    const up=v=>{tb.removeEventListener('pointermove',mv);tb.removeEventListener('pointerup',up);const b=zone(v);if(wins.browser&&wins.browser._tabsEl)wins.browser._tabsEl.classList.remove('dropzone');if(b)b._dock(w);saveSoon()};tb.addEventListener('pointermove',mv);tb.addEventListener('pointerup',up)});
}
addEventListener('keydown',e=>{if(e.key==='Escape'){const t=document.querySelector('.win.top .x');if(t)t.click()}});

/* ===================== REMEMBER THE LAYOUT =====================
   Every visitor's browser remembers: which programs are open, where, how big, which tab is selected,
   which tabs the browser has (including programs docked into it) and the icon positions.
   Settings are at the top of this block. Add  ?reset  to the address to wipe the saved layout.   */
let saveTimer=0,lastSaved='',restoring=false;
function selIndex(w){return [...w._parts.tabs.querySelectorAll(':scope>.tab:not(.plus)')].findIndex(b=>b.getAttribute('aria-selected')==='true')}
function snapshot(){const iw=innerWidth,ih=innerHeight,px=v=>parseFloat(v)||0,list=[];
  Object.keys(wins).forEach(id=>{const w=wins[id];if(!w||!w._app)return;
    const r=w._prev||{l:w.style.left,t:w.style.top,w:w.style.width,h:w.style.height};
    const e={id,z:+w.style.zIndex||0,rect:{l:px(r.l)/iw,t:px(r.t)/ih,w:px(r.w)/iw,h:px(r.h)/ih},sel:selIndex(w),docked:!!w._docked};
    if(!APPS.some(x=>x.id===id))e.app=w._app; /* a window that was pulled out of a tab: remember what it shows */
    if(w._state)e.bt=w._state();list.push(e)});
  return{v:LAYOUT_VERSION,wins:list}}
function saveNow(){if(!SAVE_LAYOUT||restoring||innerWidth<700)return;try{const j=JSON.stringify(snapshot());if(j!==lastSaved){localStorage.setItem(LAYOUT_KEY,j);lastSaved=j}}catch(e){}}
function saveSoon(){if(!SAVE_LAYOUT||restoring)return;clearTimeout(saveTimer);saveTimer=setTimeout(saveNow,400)}
function applyRect(w,r){if(!r)return;const iw=innerWidth,ih=innerHeight,v=w.querySelector('.view');
  if(!w._base)w._base={w:v.clientWidth,h:v.clientHeight}; /* the normal size, so the contents can scale from it */
  if(r.w>.05)w.style.width=Math.min(iw-12,Math.round(r.w*iw))+'px';
  if(r.h>.05){w.style.height=Math.min(ih-12,Math.round(r.h*ih))+'px';w._user=1;w.classList.add('sized')}
  w.style.left=Math.max(0,Math.min(iw-80,Math.round(r.l*iw)))+'px';w.style.top=Math.max(0,Math.min(ih-30,Math.round(r.t*ih)))+'px'}
function restoreLayout(){let L;try{L=JSON.parse(localStorage.getItem(LAYOUT_KEY)||'null')}catch(e){L=null}
  if(!L||L.v!==LAYOUT_VERSION||!Array.isArray(L.wins)||innerWidth<700)return false;
  const done=[];
  L.wins.slice().sort((a,b)=>a.z-b.z).forEach(e=>{const a=e.app||APPS.find(x=>x.id===e.id);if(!a)return;
    launch(a);const w=wins[a.id];if(!w)return;applyRect(w,e.rect);done.push([w,e])});
  QUIET=true;
  done.forEach(([w,e])=>{if(!w._state||!e.bt)return; /* the browser: put its tabs back */
    [...w._tabsEl.querySelectorAll(':scope>.tab:not(.plus)')].filter(b=>!b._dyn&&!e.bt.fixed.includes(b.textContent)).forEach(b=>b.remove());
    e.bt.dyn.forEach(d=>{if(d.k==='dock'){if(wins[d.id])w._dock(wins[d.id])}else w._newTab(d.url||'')})});
  done.forEach(([w,e])=>{const all=[...w._parts.tabs.querySelectorAll(':scope>.tab:not(.plus)')];if(all[e.sel]&&(e.sel>0||w._state))all[e.sel].click()});
  QUIET=false;done.forEach(([w,e])=>{if(!e.docked)front(w)});
  return true}
if(SAVE_LAYOUT){
  restoring=true;let ok=false;
  try{ok=restoreLayout()}catch(err){console.error('layout restore failed',err);QUIET=false;
    try{localStorage.removeItem(LAYOUT_KEY)}catch(_){}Object.keys(wins).forEach(id=>{try{wins[id].querySelector('.x').click()}catch(_){}})}
  if(!ok){APPS.filter(a=>a.open).forEach(launch);if(wins.browser)front(wins.browser);if(wins.update)front(wins.update)} /* nothing saved yet: open the programs marked open:true */
  restoring=false;saveNow();
  setInterval(saveNow,4000);addEventListener('pagehide',saveNow);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
}else APPS.filter(a=>a.open).forEach(launch); /* the Dorito OS Browser opens first */
