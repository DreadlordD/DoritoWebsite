/* ===============================================================
   YOUR MEDIA. Each line is  nickname:"path to the file".
   Put files in the media folder, add a line here, then use the
   nickname as an app's icon or in a gallery / video / shake tab.
   =============================================================== */
const MEDIA={dorito:"media/SpinningDorito_pixel.gif",browser:"media/Browser_icon.png",nugget:"media/Alone_nugget.png",cmd:"media/Dorito_cmd.png",chat:"media/Dorito_chat.png",chatGrey:"media/Dorito_chat_grey.png",logIcon:"media/Dorito_log.png",adminIcon:"media/Dorito_admin.png",creatorIcon:"media/Dorito_creator.png",folderCreator:"media/Dorito_folder_creator.png",folderAdmin:"media/Dorito_folder_admin.png",forum:"media/Dorito_forum.png",plaza:"media/plaza_icon.png",folder:"media/Dorito_folder_icon.png",nuggetVideo:"media/alone_nugget.mp4",galleryIcon:"media/Gallery_icon.png",doritoStill:"media/Dorito_still.png",reset:"media/Dorito_reset.png",update:"media/Dorito_update.png",account:"media/Dorito_account.png",notify:"media/Dorito_notification.png"};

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
/* UPDATE LOG: write your news here, one line per update (\n starts a new line, newest first). While this text is not empty the Update Log window opens by default; empty it ('') and the window no longer opens by itself (its icon stays on the desktop). */
const UPDATE_LOG="05/12/2026: Added accounts and a simple forum.\n03/12/2026: Browser now saves whatever you left open and also I created a database and theres a simple anonymous little chatbox to make use of now. This is not local and routes through my dorito laptop :D";
const APPS=[
  {id:'browser',title:'Dorito OS Browser',icon:'browser',address:'dorito.net://HIIIII.html/',w:620,open:true,multi:true,wpos:[0.777,0.136],pos:[0.4335,0.3891],fw:0.571,fh:0.745,tabs:[
    {label:'Search',template:'search'}
    ,{label:'TheZiver.com',template:'site',url:'https://theziver.com'}]},
  {id:'plaza',title:'Plaza.one',label:'Plaza',icon:'plaza',address:'dorito.net://plaza.one',w:480,h:390,open:true,wpos:[0.25,0.019],fw:0.244,fh:0.361,pos:[0.1192,0.6194],tabs:[
    {label:'Plaza.one',template:'plaza',url:'https://plaza.one'}]},
  {id:'console',title:'Console',icon:'cmd',address:'dorito.net://console',w:520,h:390,wpos:[.923,.032],fw:.202,fh:.299,pos:[0.6595,0.5593],tabs:[
    {label:'Console',template:'console'}]},
  {id:'chat',title:'Dorito chat',icon:'chat',address:'dorito.net://chat',w:660,h:520,open:true,wpos:[0.38,0.199],fw:0.378,fmin:560,fh:0.703,pos:[0.2807,0.198],tabs:[
    {label:'Chat',template:'chat'}]},
  {id:'update',title:'Update Log',label:'Update log',icon:'update',address:'dorito.net://update-log',w:400,h:400,wpos:[.56,.2],fw:.26,fh:.3,pos:[0.0622,0.8906],tabs:[
    {label:'Updates',template:'update'}]},
  {id:'account',title:'Account',label:'Account',icon:'account',address:'dorito.net://account',w:440,h:540,pos:[0.2787,0.1055],tabs:[
    {label:'Account',template:'account'}]},
  {id:'notify',title:'Notification center',label:'Notification center',icon:'notify',address:'dorito.net://notification-center',w:560,h:640,pos:[0.24,0.1014],tabs:[
    {label:'Notification center',template:'notify'}]},
  {id:'forum',title:'Dorito Forum',label:'Dorito Forum',icon:'forum',address:'dorito.net://forum',w:800,h:600,open:true,wpos:[0.998,0.185],fw:0.5125,fh:0.705,pos:[0.2385,0.1965],tabs:[
    {label:'Forum',template:'forum'}]},
  /* The two tool FOLDERS (purple = creators, red = admins). Opening one shows the programs inside; every program opens in its own window. */
  {id:'creatortools',need:'creator',title:'Creator tools',label:'Creator tools',icon:'folderCreator',address:'dorito.net://creator-tools',w:520,h:360,pos:[.115,.889],tabs:[
    {label:'Creator tools',template:'toolsfolder',items:['creatorpanel','verify','acctclean','acctrestore','creatorlog','chatmod','botlist','reports','offenders']}]},
  {id:'admintools',need:'admin',title:'Admin tools',label:'Admin tools',icon:'folderAdmin',address:'dorito.net://admin-tools',w:520,h:300,pos:[.161,.889],tabs:[
    {label:'Admin tools',template:'toolsfolder',items:['adminpanel','verify','adminlog','chatmod','botlist','reports','offenders']}]},
  /* the programs inside the folders (hidden:true = no icon on the desktop) */
  {id:'chatmod',hidden:true,need:'admin',title:'Chat moderation',label:'Chat moderation',icon:'adminIcon',address:'dorito.net://chat-moderation',w:720,h:560,tabs:[{label:'Chat moderation',template:'chatmod'}]},
  {id:'botlist',hidden:true,need:'admin',title:'Bot list',label:'Bot list',icon:'adminIcon',address:'dorito.net://bot-list',w:760,h:600,tabs:[{label:'Bot list',template:'botlist'}]},
  {id:'follows',hidden:true,title:'Followed threads',label:'Followed threads',icon:'forum',address:'dorito.net://followed-topics',w:340,h:520,tabs:[{label:'Followed threads',template:'follows'}]},
  {id:'dms',hidden:true,title:'Direct messages',label:'Direct messages',icon:'chat',address:'dorito.net://dms',w:340,h:580,tabs:[{label:'Direct messages',template:'dms'}]},
  {id:'offenders',hidden:true,need:'admin',title:'Offenders',label:'Offenders',icon:'adminIcon',address:'dorito.net://offenders',w:700,h:560,tabs:[{label:'Offenders',template:'offenders'}]},
  {id:'reports',hidden:true,need:'admin',title:'Reports center',label:'Reports center',icon:'adminIcon',address:'dorito.net://reports-center',w:760,h:600,tabs:[{label:'Reports center',template:'reports'}]},
  {id:'verify',hidden:true,need:'admin',title:'Verify accounts',label:'Verify accounts',icon:'adminIcon',address:'dorito.net://verify-accounts',w:640,h:540,tabs:[{label:'Verify accounts',template:'verifyacct'}]},
  {id:'creatorpanel',hidden:true,need:'creator',title:'Creator account viewer',label:'Creator account viewer',icon:'creatorIcon',address:'dorito.net://creator-account-viewer',w:620,h:520,tabs:[{label:'Creator account viewer',template:'adminpanel',mode:'full'}]},
  {id:'acctclean',hidden:true,need:'creator',title:'Account removal',label:'Account removal',icon:'creatorIcon',address:'dorito.net://account-removal',w:700,h:540,tabs:[{label:'Account removal',template:'acctclean'}]},
  {id:'acctrestore',hidden:true,need:'creator',title:'Account restore',label:'Account restore',icon:'creatorIcon',address:'dorito.net://account-restore',w:700,h:520,tabs:[{label:'Account restore',template:'acctrestore'}]},
  {id:'creatorlog',hidden:true,need:'creator',title:'Creator log',label:'Creator log',icon:'creatorIcon',address:'dorito.net://creator-log',w:700,h:540,tabs:[{label:'Creator log',template:'forumlog',kind:'all'}]},
  {id:'adminpanel',hidden:true,need:'admin',title:'Admin account viewer',label:'Admin account viewer',icon:'adminIcon',address:'dorito.net://admin-account-viewer',w:600,h:500,tabs:[{label:'Admin account viewer',template:'adminpanel',mode:'view'}]},
  {id:'adminlog',hidden:true,need:'admin',title:'Admin log',label:'Admin log',icon:'adminIcon',address:'dorito.net://admin-log',w:700,h:540,tabs:[{label:'Admin log',template:'forumlog',kind:'admin'}]},
  {id:'reset',title:'Reset Settings',label:'Reset dorito.net to default',icon:'reset',address:'dorito.net://reset',w:380,pos:[0.0113,0.9031],tabs:[
    {label:'Reset',template:'reset'}]},
  {id:'dorito',title:'Spinning Dorito',icon:'dorito',address:'dorito.net://spinning',w:340,pos:[0.2764,0.5593],tabs:[
    {label:'Dorito',html:'<div class="c"><img src="media/SpinningDorito_pixel.gif" width="200" alt="Spinning dorito"></div>'}]},
  {id:'nugget',title:'Alone nugget (he is very lonely)',label:'Alone nugget',icon:'nugget',address:'dorito.net://alone-nugget',w:420,pos:[0.6415,0.2242],tabs:[
    {label:'Nugget',template:'video',src:'nuggetVideo'}]},
  {id:'folder',title:'Dorito Folder',icon:'folder',address:'dorito.net://my-files',w:480,h:420,pos:[0.4554,0.0801],tabs:[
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
  {id:'gallery',title:'Gallery',label:'Gallery',icon:'galleryIcon',address:'dorito.net://gallery',w:560,h:430,fw:.62,fh:.8,pos:[0.502,0.1479],tabs:[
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

/* Delete prompt for admins/creators: asks whether to also put the nickname(s), the message text(s) or both on the bot list.
   Resolves to {nick:bool,text:bool} (both false = just delete) or null (cancel). */
const botAsk=(host,nicks,texts,where)=>new Promise(res=>{
  const b=document.createElement('div');b.className='botask';
  const q=document.createElement('div');q.className='botq';q.textContent='Also add to the bot list?';b.append(q);
  const mkb=(t,v,cls)=>{const x=document.createElement('button');x.type='button';x.className='btn '+(cls||'');x.textContent=t;x.onclick=()=>{b.remove();res(v)};b.append(x);return x};
  mkb('Just delete',{nick:false,text:false},'red');
  if(nicks.length)mkb(nicks.length>1?'+ Nicknames ('+nicks.length+')':'+ Nickname',{nick:true,text:false});
  if(texts.length)mkb(texts.length>1?'+ Messages ('+texts.length+')':'+ Message',{nick:false,text:true});
  if(nicks.length&&texts.length)mkb('+ Both',{nick:true,text:true});
  mkb('Cancel',null);
  where==='after'?host.after(b):host.append(b)});
const botApply=async(pick,nicks,texts)=>{ /* returns a short note; never throws, so the delete still goes ahead */
  const C=window.DoritoChat,out=[];
  if(pick.nick&&nicks.length){try{const r=await C.tagBots(nicks);out.push(r.added+' nickname'+(r.added===1?'':'s')+' added')}catch(e){out.push('nicknames failed: '+(e.message||'error'))}}
  if(pick.text&&texts.length){try{const r=await C.tagPhrases(texts);out.push((r.added!=null?r.added:texts.length)+' message'+((r.added!=null?r.added:texts.length)===1?'':'s')+' added')}catch(e){out.push('messages failed: '+(e.message||'error'))}}
  return out.join(', ')};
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
/* NOTIFICATION CENTER: what is new since you were gone (accounts only; the server keeps what you have seen). Asked every 30 s while you are logged in. The numbers go on the Notification center icon,
   on the chat room buttons and into the Notification center window. When you come back and something is new, the window opens by itself (once per visit). */
const NT={data:null,auto:false,t:0};
function openNotify(){const a=APPS.find(v=>v.id==='notify');if(a){launch(a);if(wins.notify)front(wins.notify)}}
function ntSum(n){if(!n)return{rooms:0,dms:0,threads:0,all:0};const r=Object.values(n.rooms||{}).reduce((a,v)=>a+(v.unread||0),0),d=(n.dms||[]).reduce((a,v)=>a+(v.unread||0),0),h=(n.threads||[]).reduce((a,v)=>a+(v.new||0),0);return{rooms:r,dms:d,threads:h,all:r+d+h}} /* what is new, counted in messages / DMs / comments */
function ntFmt(k){return k>=100?'99+':String(k)}
function ntRender(){const n=NT.data,tot=ntSum(n).all,b=document.querySelector('.cell[data-app="notify"] .dmbadge');if(b){b.textContent=tot>99?'99+':String(tot);b.hidden=!tot}
  window.dispatchEvent(new CustomEvent('dorito-notify'))}
function ntPoll(){const A=window.DoritoAuth;if(!A||!A.user()||!window.DoritoChat||!window.DoritoChat.notify){if(NT.data||NT.auto){NT.data=null;NT.auto=false;ntRender()}return}
  window.DoritoChat.notify().then(r=>{NT.data=r;ntRender();if(!NT.auto){NT.auto=true;if(ntSum(r).all>0)openNotify()}}).catch(()=>{})}
function ntSoon(ms){clearTimeout(NT.t);NT.t=setTimeout(ntPoll,ms||800)}
/* DIRECT MESSAGES: a page inside the chat window (DMs button in the left panel). openDM('bob') opens it on the conversation with bob; openDM('') shows the list. */
let DM_TARGET='',CHAT_WANT=null;
function openChat(w){const open=wins.chat&&wins.chat.isConnected,a=APPS.find(v=>v.id==='chat');CHAT_WANT=w;if(a){launch(a);if(wins.chat)front(wins.chat)}if(open&&window.DoritoChatUI)window.DoritoChatUI.take()}
/* The number of unread DMs: shown on the chat icon (bottom right), on the DMs button and in the DM panel. Asked every 15 seconds while you are logged in. */
const DMBADGE={n:0};
function setDM(n){DMBADGE.n=n;window.dispatchEvent(new CustomEvent('dorito-dm',{detail:n}))}
function dmPoll(){const A=window.DoritoAuth;if(!A||!A.user()||!window.DoritoChat){if(DMBADGE.n)setDM(0);setPen(null);return}
  window.DoritoChat.dmUnread().then(r=>{const n=r.unread||0;if(n!==DMBADGE.n)setDM(n);setPen(r.penalty||null)}).catch(()=>{})}
/* PENALTY (mute / temp ban / ban): the server tells us with the DM check (every 15 s). A penalised account keeps its login, but the typing fields in the chat, the DMs and the forum are
   replaced by a red bar: "BANNED FROM CHAT", "BANNED FROM FORUM FOR 23 DAYS" or "MUTED". */
const PEN={kind:'',end:0};let penLast='';
function penSpan(ms){const S=Math.max(1,Math.round(ms/1000)),U=[['YEAR',31536000],['DAY',86400],['HOUR',3600],['MINUTE',60],['SECOND',1]];
  for(const [n,v] of U){if(S>=v||n==='SECOND'){const k=Math.max(1,Math.round(S/v));return k+' '+n+(k===1?'':'S')}}return ''}
function penText(where){if(!PEN.kind)return '';if(PEN.kind==='bot')return 'THIS ACCOUNT HAS BEEN AUTO-MARKED AS A BOT ACCOUNT.';if(PEN.kind==='mute')return 'MUTED';if(PEN.kind==='ban'||!PEN.end)return 'BANNED FROM '+where;return 'BANNED FROM '+where+' FOR '+penSpan(PEN.end-Date.now())}
function penFire(){penLast=penText('C')+penText('F');window.dispatchEvent(new CustomEvent('dorito-pen'))}
function setPen(p){const k=p&&p.kind?p.kind:'',end=k&&p.left!=null?Date.now()+p.left*1000:0;if(k!==PEN.kind||Math.abs(end-PEN.end)>3000){PEN.kind=k;PEN.end=end;penFire()}}
setInterval(()=>{if(PEN.kind&&PEN.end&&Date.now()>=PEN.end){PEN.kind='';PEN.end=0;penFire();if(typeof dmPoll==='function')dmPoll();return}if(PEN.kind&&penText('C')+penText('F')!==penLast)penFire()},1000);
/* put a red bar inside a form: while the account is penalised the bar shows and the rest of the form is hidden. where = 'CHAT' or 'FORUM' */
function penGate(f,where){const b=el('div','penbar'),upd=()=>{const t=penText(where);b.textContent=t;f.classList.toggle('penned',!!t)};upd();
  window.addEventListener('dorito-pen',function h(){if(!f.isConnected){window.removeEventListener('dorito-pen',h);return}upd()});f.prepend(b);return b}
function openDM(name){if(window.DoritoChatUI)window.DoritoChatUI.openDM(name||'')} /* DMs are a page inside the chat window now */
/* FOLLOWED TOPICS: a page inside the chat window (green "Followed" button in the left panel). */
let FORUM_WANT=null; /* [topic id, board] the Followed topics panel wants the forum to open */
function openFollows(){if(window.DoritoChatUI)window.DoritoChatUI.openFollows()}
const TEMPLATES={
  site:(t,x)=>resultsView(x,t.url,null),
  /* CHATROOM. This is only the window. The functions that talk to your API are in chat.js (DoritoChat.send / DoritoChat.fetchNew),
     and the database code is in chat_api.py on your laptop. */
  chat:(t,x)=>{
    const d=el('div','sres media chat'),top=el('div','chtop'),who=el('span'),chg=el('button','btn'),list=el('div','chlist'),stat=el('div','chstat'),form=el('form','chform'),inp=el('input'),sb=el('button','btn'),online=el('div','chonline'),foot=el('div','chfoot'),mute=el('button','btn chmute'),joinbox=el('form','chjoin');
    let nick='',lastId=0,timer=0,polling=false,ptimer=0,acctMode=false,lastDay='',oldest=0,room='public';
    const rt=el('div','fboards'),wrap=el('div','sres media chatwrap'),nav=el('div','chnav'),gate=el('div','chgate'),dmb=el('button','btn pink dmb');dmb.type='button';dmb.textContent='DMs';
    const authName=()=>window.DoritoAuth?window.DoritoAuth.user().replace(/ \(Not the real dorito\)$/,''):'';
    let last='';try{last=localStorage.getItem('dorito-chat-nick')||''}catch(e){} /* the nickname used last time: offered again, but never joined automatically */
    inp.maxLength=500;inp.placeholder='Type a message...';inp.autocomplete='off';inp.setAttribute('aria-label','Message');
    sb.type='submit';sb.textContent='Send';chg.type='button';chg.textContent='Change name';
    online.hidden=true;const tbar=el('div','chbtns'),folb=el('button','btn grn');folb.type='button';folb.textContent='Followed forum threads';folb.title='Forum threads you follow';folb.onclick=()=>showPane(pane==='follows'?'chat':'follows');tbar.append(chg);const side=el('div','chside');side.append(dmb,folb);side.hidden=!authName();chg.classList.add('red');top.append(who,tbar);form.append(inp,sb);penGate(form,'CHAT');d.append(top,online,joinbox,gate,list,stat,form,foot);nav.append(rt,side);wrap.append(nav,d);
    /* the LEFT PANEL (like the forum's): the chat rooms (Verified, Unverified, Public), DMs, Followed and Username color. DMs and Followed open as a page in the main part of this window. */
    let pane='chat',pv=null;const rtt=el('div','fbtitle');rtt.textContent='Chat rooms';rt.append(rtt);
    const paintNav=()=>{rt.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(pane==='chat'&&b.dataset.room===room)));dmb.setAttribute('aria-pressed',String(pane==='dms'));folb.setAttribute('aria-pressed',String(pane==='follows'))};
    const showPane=(w,target)=>{if(!wrap._fz){wrap._fz=1;const r=wrap.getBoundingClientRect();if(r.width&&r.height&&!wrap.closest('.win.sized')){wrap.style.width=r.width+'px';wrap.style.height=r.height+'px';wrap.style.flex='none'}} /* a window that sizes itself to its content keeps its size when the page inside changes */
      if(pv){pv.remove();pv=null}pane=w;if(w==='chat')d.classList.remove('chhid');else{colorClose();DM_TARGET=target||'';pv=TEMPLATES[w]({},{view:el('div')});pv.classList.add('chpane');wrap.append(pv);d.classList.add('chhid')}paintNav()};
    /* the nickname box. It sits ABOVE the live chat, so people can lurk and read along without joining */
    const jr=el('div','chjr'),ji=el('input'),jb=el('button','btn');
    ji.maxLength=20;ji.placeholder='Nickname (max 20 characters)';ji.setAttribute('aria-label','Nickname');jb.type='submit';jb.textContent='Join chat';jr.append(ji,jb);const ja=el('button','btn pink'),jar=el('div','chjar');ja.type='button';jar.append(ja);joinbox.append(jar,jr);joinbox.hidden=true;x.view.classList.add('sv');
    const say=(m,bad)=>{stat.textContent=m||'';stat.classList.toggle('bad',!!bad)};
    /* every nickname gets its own colour, worked out from the name itself (capitals ignored), so it is the same for everyone */
    const colorOf=n=>{let h=2166136261;const s=String(n).toLowerCase();for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}
      h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;return 'hsl('+((h>>>0)%360)+',85%,72%)'};
    const RC={admin:['adminIcon','(Admin)','#ff4d4d'],creator:['creatorIcon','(Creator)','#e3a8ff']}; /* same icons and colours as the forum */
    const nameSpan=(n,i)=>{const sp=el('span','cnm');sp.textContent=n;sp.style.color=colorOf(n);i=i||{};if(i.removed||/^\(Removed\)/.test(n)){sp.textContent='(Removed)';sp.className='cnm removed';sp.style.color='';return sp}const anon=i.anon;if(anon!==true&&anon!==false)return sp;
      const w=el('span');if(anon){const g=el('span','canon');g.textContent=' (anonymous)';w.append(sp,g)} /* anonymous nicknames get a grey (anonymous) next to them */
      else{const rc=RC[i.role],im=el('img','cico');im.src=MEDIA[rc?rc[0]:'chat'];im.alt='';w.append(im,sp); /* accounts: the Dorito chat icon (red for admins, purple for creators) */
        if(rc){sp.style.color=rc[2];const tg=el('span','canon');tg.textContent=' '+rc[1];tg.style.color=rc[2];w.append(tg)}
        if(/^#[0-9a-f]{6}$/i.test(i.color||''))sp.style.color=i.color} /* the colour they picked wins for the name */
      if(i.verified){const ck=el('span','cver');ck.textContent=' \u2713';ck.title='Verified';w.append(ck)} /* a green check for verified accounts */
      return w};
    /* new-message sound: plays when somebody ELSE writes something while the chat is open (not for the history loaded at the start) */
    const ding=new Audio('sfx/dorito_chat_notification_skype_edit.ogg');ding.volume=.4;let primed=false;
    let muted=false;try{muted=localStorage.getItem('dorito-chat-muted')==='1'}catch(e){} /* the mute choice is remembered in this browser */
    mute.type='button';const paintMute=()=>{mute.textContent=muted?'Notification sfx: off':'Notification sfx: on';mute.classList.toggle('off',muted);mute.title=muted?'Click to turn the message sound on':'Click to mute the message sound'};paintMute();foot.append(mute);
    mute.onclick=()=>{muted=!muted;try{localStorage.setItem('dorito-chat-muted',muted?'1':'0')}catch(e){}paintMute();if(!muted)beep()};
    /* Username color: only when logged in. Opens the colour picker in place of the messages. */
    const cb=el('button','btn pink'),cbox=el('div','chcolorbox');cb.type='button';cb.hidden=true;cbox.hidden=true;nav.append(cb);d.insertBefore(cbox,list); /* the button lives in the left panel (shown when you are logged in) */
    const colorOpen=()=>!cbox.hidden;
    const colorClose=()=>{cbox.hidden=true;cbox.replaceChildren();list.hidden=false;stat.hidden=false;form.hidden=false;d.classList.remove('pickcol');cb.textContent='Username color'};
    cb.textContent='Username color';
    cb.onclick=()=>{if(pane!=='chat')showPane('chat');if(colorOpen()){colorClose();return}const bk=el('button','btn pink');bk.type='button';bk.textContent='Back to chat';bk.onclick=colorClose;cbox.replaceChildren(bk,colorPanel());cbox.hidden=false;list.hidden=true;stat.hidden=true;form.hidden=true;d.classList.add('pickcol')};
    const beep=()=>{if(muted)return;try{ding.currentTime=0;const p=ding.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}; /* browsers may block sound until you have clicked on the page once: then it just stays silent */
    const near=()=>list.scrollHeight-list.scrollTop-list.clientHeight<60;
    const sepFor=day=>{const sp=el('div','cday'),sl=el('span');sl.textContent=day;sp.append(sl);return sp}; /* a faint dated line whenever a new day starts */
    /* admins and creators get a Delete button on every message (two clicks: Delete, then Sure?). The server checks again. */
    const isMod=()=>{const A=window.DoritoAuth,r=A&&A.role&&A.role();return r==='admin'||r==='creator'};
    const decorate=e=>{e.querySelectorAll('.cacts').forEach(x=>x.remove());if(!e.dataset.mid)return;const hd0=e.querySelector('.cmh'),acts=el('span','cacts');hd0.append(acts);
      const rp=el('button','cact');rp.type='button';rp.textContent='Reply';rp.onclick=()=>startReply(e);acts.append(rp); /* everybody can reply to a message */
      const u0=authName();if(u0&&e.dataset.nick===u0.toLowerCase()){const eb=el('button','cact');eb.type='button';eb.textContent='Edit';eb.onclick=()=>startEdit(e);acts.append(eb)} /* accounts can edit their own messages (the server checks again) */
      if(!isMod())return;
      const bt=el('button','cdel');bt.type='button';bt.textContent='Delete';let sure=0,t0=0;
      bt.onclick=async()=>{if(sure)return;sure=1;bt.disabled=true;
        const nk=/^\(Removed\)/.test(e.dataset.nick||'')?[]:[e.dataset.nick],tx=[(e.querySelector('.cmb')||{}).textContent||''].filter(t=>t.trim().length>=4);
        const pick=await botAsk(e,nk,tx,'append');if(!pick){sure=0;bt.disabled=false;return}
        let note='';try{note=await botApply(pick,nk,tx);await window.DoritoChat.deleteMessage(e.dataset.mid);LOG('Chat',Q('message removed'));e.remove();if(note)say('Message removed. '+note+'.')}
        catch(err){bt.disabled=false;sure=0;say(err.message||'Could not remove that message.',true)}};
      acts.append(bt)};
    /* "Edit 14:05" (grey, small) next to the time of a message that was edited */
    const setEdited=(e,iso)=>{const ed=e.querySelector('.cedit');if(!ed)return;if(!iso){ed.textContent='';delete e.dataset.edited;return}e.dataset.edited=iso;
      const c=String(e.dataset.created||''),t=String(iso);ed.textContent='  \u00b7  Edit '+(c.slice(0,10)===t.slice(0,10)?t.slice(11,16):t.slice(0,16).replace('T',' '))};
    /* the little quote above a reply: who and what it answers (click it to jump to that message) */
    const quoteEl=rp=>{const q=el('div','cmq');if(rp.gone){q.textContent='\u21aa Original message was deleted';q.classList.add('gone');return q}
      const b=el('b');b.textContent=rp.name;q.append('\u21aa ',b,': '+rp.text+(String(rp.text).length>=120?'\u2026':''));q.title='Show that message';
      q.onclick=()=>{const t=list.querySelector('.cme[data-mid="'+rp.id+'"]');if(t){t.scrollIntoView({block:'center'});t.classList.add('cflash');setTimeout(()=>t.classList.remove('cflash'),1200)}};return q};
    const mk=r=>{const e=el('div','cme'),h=el('div','cmh'),b=el('div','cmb');
      const nm=nameSpan(r.nickname,r),tm=el('span');tm.textContent='  \u00b7  '+String(r.created).slice(11,16);h.append(nm,tm,el('span','cedit'));e.style.borderLeft='3px solid '+colorOf(r.nickname);b.textContent=r.message_text; /* textContent only: visitors' text can never run as code */
      e.dataset.nick=String(r.nickname).toLowerCase();if(nick&&e.dataset.nick===nick.toLowerCase())e.classList.add('mine'); /* the database ignores capitals in nicknames, so we do too */e.dataset.mid=r.message_id;e.dataset.name=r.nickname;e.dataset.created=r.created;e.append(h,b);if(r.reply)b.before(quoteEl(r.reply));setEdited(e,r.edited);dmable(nm,r);decorate(e);return e};
    const add=r=>{if(!oldest)oldest=r.message_id;const day=String(r.created).slice(0,10);if(day!==lastDay){lastDay=day;list.appendChild(sepFor(day))}list.appendChild(mk(r))};
    /* the button at the very top of the list: loads the day before the oldest one shown, keeping your scroll position */
    const more=el('button','btn cmore');more.type='button';more.textContent='Load previous day';more.hidden=true;list.appendChild(more);
    more.onclick=async()=>{if(!oldest)return;more.disabled=true;more.textContent='Loading\u2026';
      try{const rows=await window.DoritoChat.fetchBefore(oldest,room);
        if(!rows.length){more.textContent='No older messages';setTimeout(()=>{more.hidden=true},2500);return}
        const h0=list.scrollHeight,t0=list.scrollTop,fr=document.createDocumentFragment();let dd='';
        rows.forEach(r=>{const day=String(r.created).slice(0,10);if(day!==dd){dd=day;fr.appendChild(sepFor(day))}fr.appendChild(mk(r))});
        list.insertBefore(fr,more.nextSibling);oldest=rows[0].message_id;list.scrollTop=t0+(list.scrollHeight-h0);more.textContent='Load previous day'}
      catch(err){more.textContent='Load previous day';say(err.message||'Could not load older messages.',true)}
      finally{more.disabled=false}};
    const remark=()=>list.querySelectorAll('.cme').forEach(e=>e.classList.toggle('mine',!!nick&&e.dataset.nick===nick.toLowerCase())); /* re-mark which messages are yours after joining or renaming */
    /* LIVE REMOVAL: ask which of the shown messages are gone (an admin removed them) and take them off the screen */
    const sweep=async()=>{const els=[...list.querySelectorAll('.cme[data-mid]')].slice(-150);if(!els.length)return;
      try{const info=await window.DoritoChat.sweepInfo(els.map(e=>e.dataset.mid),room),gone=new Set((info.gone||[]).map(String));
        (info.edits||[]).forEach(x=>{const t=list.querySelector('.cme[data-mid="'+x.id+'"]');if(!t||t.classList.contains('editing')||t.dataset.edited===x.edited)return;const b=t.querySelector('.cmb');if(b)b.textContent=x.text;setEdited(t,x.edited)}); /* edited by their writer (maybe on another device) */
        if(!gone.size)return;
        els.forEach(e=>{if(gone.has(e.dataset.mid))e.remove()});list.querySelectorAll('.cday').forEach(h=>{const n=h.nextElementSibling;if(!n||n.classList.contains('cday'))h.remove()})}catch(e){}};
    /* tell the server (accounts only) which messages of this room you have now seen: that is what the Notification center and the number on the room buttons count from */
    const sentRead={};const markRead=()=>{if(!lastId||document.hidden||!d.isConnected||pane!=='chat'||!window.DoritoAuth||!window.DoritoAuth.user()||!window.DoritoChat.markRead)return;const k=room;if((sentRead[k]||0)>=lastId)return;sentRead[k]=lastId;
      window.DoritoChat.markRead(k,lastId).then(()=>ntSoon()).catch(()=>{sentRead[k]=0})};
    const tick=async()=>{ /* ask the server for anything newer than lastId, then ask again in a moment */
      if(!d.isConnected||polling)return;polling=true;let wait=window.DoritoChat.POLL_MS; /* runs for lurkers too: reading needs no nickname */
      try{const rows=await window.DoritoChat.fetchNew(lastId,room);const stick=near();
        let heard=false;rows.forEach(r=>{if(r.message_id>lastId){add(r);lastId=r.message_id;if(primed&&!(nick&&String(r.nickname).toLowerCase()===nick.toLowerCase()))heard=true}});if(heard)beep();primed=true;if(rows.length&&stick)list.scrollTop=list.scrollHeight;if(oldest)more.hidden=false;say('');await sweep()}
      catch(err){if(roomDenied(err)){polling=false;return}say(err.message||'Could not reach the chat right now.',true);wait=6000}
      polling=false;markRead();if(d.isConnected)timer=setTimeout(tick,document.hidden?10000:wait)};
    /* WHO IS ONLINE: every few seconds we tell the server "I am here" and it answers with everybody seen recently (see ping in chat.js) */
    const showOnline=people=>{online.replaceChildren();
      const lab=el('span');lab.textContent='Online ('+people.length+'): ';online.appendChild(lab);
      people.forEach((p,i)=>{if(i)online.appendChild(document.createTextNode(', '));const nm=nameSpan(p.nickname,p);dmable(nm,p);online.appendChild(nm)});online.hidden=false};
    const pulse=async()=>{
      if(!d.isConnected||!nick)return;let wait=window.DoritoChat.PING_MS||8000;
      try{showOnline(await window.DoritoChat.ping(nick,true,room));dmCount()} /* true = quiet: this background signal never shows the human check */
      catch(err){
        if(roomDenied(err))return;
        if(err.code==='human'){wait=20000} /* the pass ran out: the next message you send asks for a new one, nothing else happens */
        else if(err.status===409||err.status===403){ask();say(err.message,true);return} /* somebody else took our nickname while we were away (or the login ran out) */
        else if(err.status===429)wait=3000; /* just too quick: try again soon, keep the bar */
        else{online.hidden=true;wait=20000} /* presence is optional: if the server cannot do it yet, just hide the bar */}
      if(d.isConnected&&nick)ptimer=setTimeout(pulse,document.hidden?20000:wait)};
    const enter=people=>{clearTimeout(ptimer);chg.textContent=acctMode?'Disconnect':'Change name(disconnect)';top.hidden=false;joinbox.hidden=true;online.hidden=true;remark();who.textContent='';{const A=window.DoritoAuth;who.append('You are: ',nameSpan(nick,acctMode?{anon:false,role:A&&A.role(),color:A&&A.color()}:{anon:true}))}
      if(people){showOnline(people);ptimer=setTimeout(pulse,window.DoritoChat.PING_MS||8000)}else pulse(); /* the join check already returned the online list: use it, ping again later */
      inp.disabled=sb.disabled=false;inp.placeholder='Type a message...';list.scrollTop=list.scrollHeight;inp.focus()};
    const paintJoin=()=>{list.querySelectorAll('.cme').forEach(decorate);const u=authName();side.hidden=!u;cb.hidden=!u;if(!u&&pane!=='chat')showPane('chat');if(!u&&colorOpen())colorClose();ja.hidden=!u;ja.textContent=u?'Join as '+u:'';jb.textContent=u?'Join anonymously':'Join chat'};
    const ask=()=>{if(room!=='public'){accountEnter();return}clearTimeout(ptimer);acctMode=false;window.DoritoChat.acct=false;paintJoin();top.hidden=true;online.hidden=true;nick='';remark();who.textContent='';inp.disabled=sb.disabled=true;inp.placeholder='Type a message...';say('');joinbox.hidden=false;ji.focus()};
    joinbox.onsubmit=async e=>{e.preventDefault();const v=ji.value.trim();
      if(!/^[A-Za-z0-9_\- ]{1,20}$/.test(v)){say('Use 1-20 letters, numbers, spaces, _ or -',true);return}
      jb.disabled=true;acctMode=false;window.DoritoChat.acct=false;
      let people=null;
      try{people=await window.DoritoChat.ping(v)} /* asks the server: is this nickname free? (409 = somebody else is using it right now) */
      catch(err){if(err.status===409||err.status===403){say(err.message,true);jb.disabled=false;ji.focus();return}} /* any other error: presence is not available, let them in anyway */
      jb.disabled=false;nick=v;try{localStorage.setItem('dorito-chat-nick',nick)}catch(_){}LOG('Chat',Q('joined as '+nick));say('');enter(people)};
    ja.onclick=async()=>{const u=authName();if(!u)return;ja.disabled=jb.disabled=true;
      window.DoritoChat.acct=true;window.DoritoChat.acctName=u;acctMode=true;let people=null;
      try{people=await window.DoritoChat.ping(u)}
      catch(err){if(err.status===409||err.status===403||err.status===401){acctMode=false;window.DoritoChat.acct=false;say(err.status===409?err.message:'Log in again with the Account program to chat as '+u+'.',true);ja.disabled=jb.disabled=false;return}}
      ja.disabled=jb.disabled=false;nick=u;LOG('Chat',Q('joined as '+u+' (account)'));say('');enter(people)};
    chg.onclick=()=>{LOG('Chat',Q(acctMode?'disconnected':'changing name'));ask()};
    const onAuthChat=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuthChat);return}
      if(authName())autoDM();else dmAuto=false;
      if(room!=='public'){paintJoin();accountEnter();return} /* in an account room a login or logout means: check again whether you may be here */
      if(acctMode&&authName().toLowerCase()!==nick.toLowerCase()){ask();say('You logged out, so you were disconnected from the chat.',true)}else paintJoin()};
    window.addEventListener('dorito-auth',onAuthChat);
    form.onsubmit=async e=>{e.preventDefault();const text=inp.value.trim();if(!nick||!text)return;sb.disabled=true;
      try{await window.DoritoChat.send(nick,text,room,replyTo&&replyTo.id);LOG('Chat',Q('sent a message'));inp.value='';clearReply();if(!polling){clearTimeout(timer);tick()}}
      catch(err){if(roomDenied(err))return;if(replyTo&&/replying to/i.test(err.message||'')){clearReply();say(err.message,true);return}if(err.code==='locked'){locks[room]=err.mode||'all';paintLock();return}if(err.code==='muted'||err.code==='banned'){dmPoll();say(err.message,true);return}if(err.status===409||err.status===403){ask();say(err.message,true);return}say(err.message||'Could not send that.',true)}finally{sb.disabled=false;if(nick)inp.focus()}};
    /* ROOMS: Public chat (everybody) -> Unverified chat (accounts) -> Verified chat (verified accounts). The server decides who may enter; this is only what is shown. */
    const GATE={unverified:'Not logged into an account.',verified:'You are not logged into an account and/or a verified user. Contact me or submit an application'};
    const stopAll=()=>{clearTimeout(timer);clearTimeout(ptimer);polling=false};
    const gateShow=m=>{stopAll();gate.textContent=m;d.classList.add('gated')};
    const roomDenied=err=>{if(room==='public')return false;
      if(err.code==='verified'||err.code==='login'||err.status===401){gateShow(room==='verified'||err.code==='verified'?GATE.verified:GATE.unverified);return true}
      if(err.code==='anon'||err.code==='setup'){gateShow(err.message);return true}return false};
    const accountEnter=async()=>{ /* going into (or checking) an account room */
      const u=authName();if(!u){if(acctMode){const r0=room;room='public';ask();room=r0} /* you logged out: back to the "join" box of the public chat */gateShow(GATE[room]);return}
      if(acctMode&&nick.toLowerCase()===u.toLowerCase()){d.classList.remove('gated');stopAll();tick();pulse();dmCount(true);return}
      const prev=window.DoritoChat.acct;window.DoritoChat.acct=true;window.DoritoChat.acctName=u;let people=null;stopAll();gateShow('Loading…');
      try{people=await window.DoritoChat.ping(u,false,room)}
      catch(err){window.DoritoChat.acct=prev;if(!roomDenied(err))gateShow(err.status===409?err.message:(err.message||'Could not reach the chat right now.'));return}
      acctMode=true;nick=u;d.classList.remove('gated');LOG('Chat',Q('joined '+room+' chat as '+u));say('');enter(people);tick();dmCount(true)};
    const setRoom=r=>{if(r===room)return;colorClose();clearReply();stopAll();room=r;
      rt.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.room===room)));d.classList.toggle('acctroom',room!=='public');
      list.querySelectorAll('.cme,.cday').forEach(e=>e.remove());lastId=0;oldest=0;lastDay='';primed=false;more.hidden=true;say('');LOG('Chat',Q('room: '+room));
      if(room==='public'){d.classList.remove('gated');tick();if(nick)pulse();return}
      accountEnter()};
    [['verified','Verified chat'],['unverified','Unverified chat'],['public','Public chat']].forEach(([id,lab])=>{const b=el('button','btn');b.type='button';b.dataset.room=id;b.textContent=lab;b.setAttribute('aria-pressed',String(id===room));b.onclick=()=>{if(pane!=='chat')showPane('chat');setRoom(id)};rt.append(b)});
    /* LOCKS: an admin or creator locks this room for everybody, or only for anonymous users (admins and creators can still write). Everybody sees the red bar; admins and creators also get the selector. */
    const lockbar=el('div','lockbar'),lkrow=el('div','chlockrow'),lks=el('select'),lkl=el('span');let locks={},lkT=0;
    lkl.textContent='Chat lock';[['off','Unlocked'],['anon','Locked for anonymous users'],['all','Locked for everyone']].forEach(([v,t])=>{const o=el('option');o.value=v;o.textContent=t;lks.append(o)});lks.setAttribute('aria-label','Chat lock');lkrow.append(lkl,lks);lkrow.hidden=true;
    lockbar.textContent='This chat has been locked...';form.prepend(lockbar);
    const lockst=el('div','chlockst'),lkbar=el('div','chlockbar');lkbar.hidden=true;lkbar.append(lockst,lkrow);d.prepend(lkbar);
    /* REPLY + EDIT */
    let replyTo=null;const rbar=el('div','crbar');rbar.hidden=true;d.insertBefore(rbar,form);
    const clearReply=()=>{replyTo=null;rbar.hidden=true;rbar.replaceChildren()};
    const startReply=e=>{if(!nick){say('Not active in chat...',true);return}const b=e.querySelector('.cmb');replyTo={id:+e.dataset.mid};rbar.replaceChildren();
      const t=el('span'),nm=el('b'),cx=el('button','cact');nm.textContent=e.dataset.name;t.append('Replying to ',nm,': '+(b?b.textContent.replace(/\s+/g,' ').slice(0,100):''));cx.type='button';cx.textContent='Cancel';cx.onclick=clearReply;rbar.append(t,cx);rbar.hidden=false;inp.focus()};
    const startEdit=e=>{if(e.classList.contains('editing'))return;const b=e.querySelector('.cmb'),old=b.textContent;e.classList.add('editing');b.hidden=true;
      const w=el('div','cedwrap'),ti=el('input','chex'),sv=el('button','btn'),cn=el('button','btn');ti.maxLength=500;ti.value=old;ti.setAttribute('aria-label','Edit message');sv.type=cn.type='button';sv.textContent='Save';cn.textContent='Cancel';w.append(ti,sv,cn);b.after(w);ti.focus();
      const done=()=>{w.remove();b.hidden=false;e.classList.remove('editing')};
      const save=async()=>{const v=ti.value.trim();if(!v||v===old){done();return}sv.disabled=cn.disabled=true;
        try{const r=await window.DoritoChat.edit(e.dataset.mid,v);b.textContent=r.text;setEdited(e,r.edited||new Date().toISOString().slice(0,19));LOG('Chat',Q('edited a message'));done()}
        catch(err){sv.disabled=cn.disabled=false;say(err.message||'Could not edit that message.',true)}};
      sv.onclick=save;cn.onclick=done;ti.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();save()}else if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();done()}}}; /* admins and creators: lock status + lock selector above the chat window */
    const paintLock=()=>{const m=locks[room]||'off',staff=window.DoritoChat._staff(),blocked=!staff&&(m==='all'||(m==='anon'&&!acctMode)); /* only the people the lock stops see the bar: anonymous users when it is for anonymous users, everybody (but admins and creators) when it is for everyone */
      form.classList.toggle('lockedf',blocked);lkrow.hidden=!staff;lkbar.hidden=!staff;lockst.className='chlockst '+(m==='all'?'lk-all':m==='anon'?'lk-anon':'lk-off');lockst.textContent='';if(m==='off'){lockst.textContent='Chat open for everyone'}else{const a=el('span'),b=el('b');a.textContent='Chat lock: ';b.textContent=m==='all'?'everyone':'anonymous';lockst.append(a,b)}if(document.activeElement!==lks)lks.value=m;lks.options[1].disabled=lks.options[1].hidden=room!=='public'}; /* in the account rooms nobody is anonymous, so "anonymous users" is not offered */
    const lockPoll=async()=>{clearTimeout(lkT);if(!d.isConnected)return;try{const r=await window.DoritoChat.locks();locks=r.locks||{};paintLock()}catch(e){}lkT=setTimeout(lockPoll,10000)};
    lks.onchange=async()=>{const m=lks.value;lks.disabled=true;try{const r=await window.DoritoChat.setLock(room,m);locks=r.locks||{};LOG('Chat',Q(m==='off'?'unlocked the '+room+' chat':'locked the '+room+' chat'));say('')}catch(err){say(err.message||'Could not change the lock.',true)}finally{lks.disabled=false;paintLock()}};
    lkT=setTimeout(lockPoll,400);let lkSeen=false;const lkI=setInterval(()=>{if(d.isConnected){lkSeen=true;paintLock()}else if(lkSeen){clearInterval(lkI);clearTimeout(lkT)}},1000); /* repaint now and then: joining, leaving, logging in or out changes who the lock stops */
    /* DIRECT MESSAGES open in their own side panel window (see the dms program): only between accounts, only from the two account rooms. Click a name in the chat or in the Online list, or press the DMs button. */
    let dmT=0;
    const paintDM=n=>{dmb.replaceChildren('DMs')}; /* no number here: only the Notification center icon shows numbers */paintDM(DMBADGE.n);
    const onDM=e=>{if(!d.isConnected){window.removeEventListener('dorito-dm',onDM);return}paintDM(e.detail)};window.addEventListener('dorito-dm',onDM);
    const dmCount=force=>{if(room==='public'||!acctMode)return;const t=Date.now();if(!force&&t-dmT<12000)return;dmT=t;dmPoll()};
    /* open the DM side panel together with the chat when you are logged in with an account (once per opening; closing it keeps it closed) */
    let dmAuto=false;const autoDM=()=>{}; /* the DM page no longer opens by itself */
    const dmable=(nm,r)=>{if(room==='public'||r.anon!==false||r.removed||/^\(Removed\)/.test(String(r.nickname))||String(r.nickname).toLowerCase()===nick.toLowerCase())return;
      nm.classList.add('dmable');nm.title='Click to send '+r.nickname+' a DM';nm.onclick=ev=>{ev.stopPropagation();openDM(r.nickname)}};
    dmb.onclick=()=>showPane(pane==='dms'?'chat':'dms');
    const start=()=>{if(!d.isConnected)return; /* skipped for the throw-away measuring copy made at start-up */
      window.DoritoChatUI={openDM:n=>showPane('dms',n),openFollows:()=>showPane('follows'),
        take:()=>{const w=CHAT_WANT;CHAT_WANT=null;if(!w)return;if(w.dm!==undefined)showPane('dms',w.dm);else{if(pane!=='chat')showPane('chat');setRoom(w.room)}}};say('Loading\u2026');tick();ask();if(last)ji.value=last;if(CHAT_WANT)window.DoritoChatUI.take()};
    const loadJs=(g,f)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=f;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    const ready=loadJs('DoritoChat','chat.js');
    loadJs('DoritoAuth','auth.js').then(()=>window.DoritoAuth.me().catch(()=>{})).then(()=>{paintJoin();autoDM()}).catch(()=>{}); /* is somebody logged in? then "Join as <name>" appears */
    ready.then(()=>setTimeout(start,0)).catch(()=>say('Could not load chat.js - is it in the same folder as index.html?',true));
    return wrap},
  /* FORUM. Only the window is here; the functions that talk to the API are in forum.js, the database code is forum_api.py on the laptop. */
  forum:(t,x)=>{
    const d=el('div','sres media forum'),ann=el('div','fann'),bar=el('div','fbar'),ttl=el('div','ftitle'),main=el('div','fmain'),left=el('div','fleft'),right=el('div','fright'),foot=el('div','ffoot'),mute=el('button','btn chmute');
    ann.hidden=true;ttl.textContent='Dorito Forum';mute.type='button';foot.append(mute);
    bar.append(ttl);main.append(left,right);d.append(ann,bar,main,foot);x.view.classList.add('sv');
    const fmt=s=>s?String(s).replace('T',' ').slice(0,16):'',idents=new Set();
    let NICK='';try{NICK=localStorage.getItem('dorito-forum-nick')||''}catch(e){}
    /* the posts I wrote on this browser (so anonymous ones can sit on my side too) */
    let MINE=[];try{MINE=JSON.parse(localStorage.getItem('dorito-forum-mine')||'[]')}catch(e){}
    const addMine=id=>{if(!id)return;MINE.push(id);MINE=MINE.slice(-300);try{localStorage.setItem('dorito-forum-mine',JSON.stringify(MINE))}catch(e){}};
    const isMine=po=>{const u=window.DoritoAuth?window.DoritoAuth.user():'';return MINE.includes(po.id)||(!!u&&!po.author.anon&&po.author.name===u)};
    /* notification sound + mute (remembered in this browser) */
    const ding=new Audio('sfx/dorito_chat_notification_skype_edit.ogg');ding.volume=.4;
    let muted=false;try{muted=localStorage.getItem('dorito-forum-muted')==='1'}catch(e){}
    const beep=()=>{if(muted)return;try{ding.currentTime=0;const p=ding.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}};
    const paintMute=()=>{mute.textContent='Notification sfx: '+(muted?'off':'on');mute.classList.toggle('off',muted);mute.setAttribute('aria-pressed',String(!muted))};paintMute();
    mute.onclick=()=>{muted=!muted;try{localStorage.setItem('dorito-forum-muted',muted?'1':'0')}catch(e){}paintMute();if(!muted)beep()};
    let mode='list',poll=0,curParams={},curPage=1,known=-1,openId=0,board='main';
    const stopPoll=()=>{clearTimeout(poll);poll=0};
    const btn=(txt,fn,cls)=>{const b=el('button','btn'+(cls?' '+cls:''));b.type='button';b.textContent=txt;b.onclick=fn;return b};
    const inp=(ph,len,type)=>{const i=el('input');i.type=type||'text';i.placeholder=ph;i.maxLength=len||100;i.setAttribute('aria-label',ph);return i};
    const lab=txt=>{const l=el('div','flab');l.textContent=txt;return l};
    /* left box: the search fields */
    const qin=inp('Search for thread',100),d1=inp('From',10,'date'),d2=inp('To',10,'date'),ui=inp('Username or nickname',40);d1.title='From (first day)';d2.title='To (last day)';
    /* all the search fields and the two sort dropdowns work together: every change searches again with everything that is filled in */
    const rin=inp('Search replies',200),rhint=el('div','fhint'),stl=el('select'),sdt=el('select');rin.title='Threads with a reply that contains one of these words or sentences. Separate them with a comma.';rhint.textContent='Separate words with a comma.';
    [['','Sort by title'],['az','Title A-Z'],['za','Title Z-A']].forEach(([v,t])=>{const o=el('option');o.value=v;o.textContent=t;stl.append(o)});[['','Sort by date'],['new','Newest first'],['old','Oldest first']].forEach(([v,t])=>{const o=el('option');o.value=v;o.textContent=t;sdt.append(o)});stl.setAttribute('aria-label','Sort by title');sdt.setAttribute('aria-label','Sort by date');
    const params=()=>{const p={},q=qin.value.trim(),u=ui.value.trim(),r=rin.value.trim(),sort=stl.value||sdt.value;if(q)p.q=q;if(u)p.user=u;if(r.replace(/,/g,'').trim())p.reply=r;if(d1.value)p.from=d1.value;if(d2.value)p.to=d2.value;if(sort)p.sort=sort;return p};
    const run=()=>showList(params());
    let qt=0;const byTopic=()=>run();
    stl.onchange=()=>{if(stl.value)sdt.value='';run()};sdt.onchange=()=>{if(sdt.value)stl.value='';run()}; /* one sort order at a time */
    const any=()=>{qin.value=d1.value=d2.value=ui.value=rin.value=stl.value=sdt.value='';showList({})};
    /* the little "Forum threads" box: which forum you are in */
    const bx=el('div','fboards'),bt=el('div','fbtitle'),bMain=btn('Main forum',()=>setBoard('main')),bSug=btn('Suggestions',()=>setBoard('suggestions'));bt.textContent='Forum topics'; /* NAMES: the left panel says topics (Forum topics, New topic); the forum posts themselves are threads */bx.append(bt,bMain,bSug);
    const paintBoard=()=>{bMain.setAttribute('aria-pressed',String(board==='main'));bSug.setAttribute('aria-pressed',String(board==='suggestions'));ttl.textContent=board==='main'?'Dorito Forum':'Dorito Forum - Suggestions'};paintBoard();
    const colB=btn('Username color',()=>showColor());colB.classList.add('pink');
    left.append(bx,btn('New topic',()=>showNew()),el('hr'),qin,ui,btn('Search users',()=>openUsers(),'fcen'),rin,rhint,el('hr'),stl,sdt,el('hr'),btn('Any date',any,'fact'),lab('From day'),d1,lab('To day'),d2);
    left.append(el('hr'),colB); /* the colour button sits at the very bottom */
    qin.oninput=()=>{clearTimeout(qt);qt=setTimeout(byTopic,350)};qin.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(qt);byTopic()}};
    d1.onchange=d2.onchange=run;
    let ut=0;const byUser=()=>run();
    let rt2=0;rin.oninput=()=>{clearTimeout(rt2);rt2=setTimeout(run,600)};rin.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(rt2);run()}};
    ui.oninput=()=>{clearTimeout(ut);ut=setTimeout(byUser,600)};ui.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(ut);byUser()}}; /* the username search runs as you type, like the thread search */
    /* "Search for user": the side bar turns into a list of users (like the DM user search). Click a name to search the forum for them, Cancel goes back. */
    const openUsers=()=>{const saved=[...left.childNodes],cx=btn('Cancel',()=>left.replaceChildren(...saved),'red fcen'),si=inp('Search users',30),lb=el('div','fupick');let st=0,seq=0;
      const back=name=>{left.replaceChildren(...saved);ui.value=name;run()};
      const search=async()=>{const q=si.value.trim(),n=++seq;lb.textContent='Searching…';
        try{if(!(window.DoritoAuth&&window.DoritoAuth.user())){lb.textContent='Log in to browse users. You can still type a name in the username field.';return}
          const r=await window.DoritoChat.dmUsers(q);if(n!==seq)return;lb.textContent='';if(!r.length){lb.textContent='No users found.';return}
          r.forEach(u=>{if(typeof u==='string')u={username:u};const row=el('button','fuprow'),nm=el('b');row.type='button';nm.textContent=u.username;row.append(nm);if(u.role==='admin'||u.role==='creator'){const rl=el('span','fdim');rl.textContent=' ('+(u.role==='admin'?'Admin':'Creator')+')';row.append(rl)}row.onclick=()=>back(u.username);lb.append(row)})}
        catch(err){if(n===seq)lb.textContent=err.message||'Could not search.'}};
      si.oninput=()=>{clearTimeout(st);st=setTimeout(search,300)};left.replaceChildren(cx,si,lb);si.focus();search()};
    /* helpers for the right box */
    const say=(m,bad)=>{const o=right.querySelector('.fsay');if(o)o.remove();const s=el('div','fsay'+(bad?' bad':''));s.textContent=m;right.prepend(s)};
    const reset=()=>{right.textContent='';right.scrollTop=0};
    /* the author: name + icon. Anonymous = chat icon + "From anonymous user". Admin = red icon + (Admin). Creator = purple icon + (Creator). */
    const ROLE={admin:['adminIcon','(Admin)'],creator:['creatorIcon','(Creator)']};
    const nameEl=(a,inline)=>{const s=el('span','fau'+(inline?' fin':'')+(a.role?' r-'+a.role:'')),b=el('b');b.textContent=a.name;if(a.removed){b.className='removed';s.append(b);return s}if(!a.anon&&/^#[0-9a-f]{6}$/i.test(a.color||''))b.style.color=a.color; /* the colour the account picked */
      if(a.anon){const im=el('img');im.src=MEDIA.chatGrey;im.alt='';s.append(im,b);const sm=el(inline?'span':'small');sm.textContent=(inline?' ':'')+'From anonymous user';s.append(sm)}
      else if(a.role&&ROLE[a.role]){const im=el('img');im.src=MEDIA[ROLE[a.role][0]];im.alt='';const tg=el(inline?'span':'small','frole');tg.textContent=(inline?' ':'')+ROLE[a.role][1];s.append(im,b,tg)}
      else s.append(b);return s};
    const sure=(b,label,run)=>{const t=b.textContent;let armed=0,tm=0;b.onclick=()=>{if(!armed){armed=1;b.textContent=label;tm=setTimeout(()=>{armed=0;b.textContent=t},4000);return}clearTimeout(tm);b.disabled=true;run()}}; /* two clicks to delete */
    const pager=(page,more,go)=>{const p=el('div','fpager');if(page>1)p.append(btn('<',()=>go(page-1)));const c=el('span');c.textContent='Page '+page;p.append(c);if(more)p.append(btn('>',()=>go(page+1)));return p};
    const describe=p=>{const bits=[];if(p.q)bits.push('title contains “'+p.q+'”');if(p.user)bits.push('posts by “'+p.user+'”');if(p.reply)bits.push('a reply containing '+p.reply.split(',').map(w=>w.trim()).filter(Boolean).map(w=>'“'+w+'”').join(' or '));
      if(p.from&&p.to)bits.push('created '+p.from+' to '+p.to);else if(p.from)bits.push('created from '+p.from);else if(p.to)bits.push('created until '+p.to);
      const so={az:'sorted A-Z',za:'sorted Z-A',new:'newest first',old:'oldest first'}[p.sort]||'';
      return (bits.length?'Threads with '+bits.join(', ').replace('with created','created'):(board==='suggestions'?'Suggestions':'Main forum'))+(so?' ('+so+')':'')};
    /* who am I posting as: logged-in people can tick "anonymous", everybody else is anonymous with a typed nickname */
    const ident=()=>{const w=el('div','fid'),lb=el('label'),cb=el('input'),sp=el('span'),nk=inp('Nickname (max 20 characters)',20),note=el('div','fhint');
      cb.type='checkbox';sp.textContent=' Post anonymously';lb.append(cb,sp);nk.value=NICK;w.append(lb,nk,note);
      const o={el:w,get:()=>({anon:cb.checked,nickname:nk.value.trim()}),
        sync(){const u=window.DoritoAuth?window.DoritoAuth.user():'';lb.hidden=!u;if(!u)cb.checked=true;nk.hidden=!cb.checked;
          note.textContent=u?(cb.checked?'Anonymous posts show your typed nickname with the Dorito chat icon.':'You will post as '+u+'.'):'Not logged in, choose a nickname'}};
      cb.onchange=o.sync;nk.oninput=()=>{NICK=nk.value;try{localStorage.setItem('dorito-forum-nick',NICK)}catch(e){}};idents.add(o);o.sync();return o};
    const area=(ph,max)=>{const a=el('textarea');a.placeholder=ph;a.maxLength=max;a.rows=6;a.setAttribute('aria-label',ph);return a};
    /* topic list / search results. A ding plays when somebody else starts a topic while you look at the list. */
    const watchList=()=>{stopPoll();known=-1;const tick=async()=>{if(!d.isConnected||mode!=='list')return;
        try{const r=await window.DoritoForum.latest(board);if(mode!=='list')return;if(known<0)known=r.id;else if(r.id>known){known=r.id;beep();if(curPage===1)showList(curParams,1,true)}}catch(e){}
        if(mode==='list')poll=setTimeout(tick,5000)};poll=setTimeout(tick,1500)};
    const showList=async(params,page,quiet)=>{const bd0=board;page=page||1;mode='list';curParams=params;curPage=page;openId=0;if(!quiet){stopPoll();reset();right.textContent='Loading…'}
      const st=quiet?right.scrollTop:0;
      try{const r=await window.DoritoForum.topics({...params,page,board:bd0});if(mode!=='list'||bd0!==board)return;reset();
        const hd=el('div','fdesc');hd.textContent=describe(params);if(Object.keys(params).length){hd.append(' ',btn('Show all',any))}right.append(hd);
        if(!r.topics.length){const e=el('div','fhint');e.textContent='No threads found.';right.append(e)}
        else{const ls=el('div','ftopics');r.topics.forEach(tp=>{const row=el('div','ftrow'+(tp.author.role?' r-'+tp.author.role:'')),lk=el('button','flink');lk.type='button';lk.textContent=tp.title;lk.onclick=()=>showTopic(tp.id,1);
            if(r.admin){const pb=btn(tp.pinned?'Unpin':'Pin',()=>{},'fpinbtn');pb.onclick=async()=>{pb.disabled=true;try{await window.DoritoForum.pinTopic(tp.id,!tp.pinned);LOG('Forum',Q(tp.pinned?'unpinned a thread':'pinned a thread'));showList(curParams,curPage,true)}catch(err){pb.disabled=false;say(err.message,true)}};row.append(pb);
              const lb=btn(tp.locked?'Unlock':'Lock',()=>{},'fpinbtn');lb.onclick=async()=>{lb.disabled=true;try{await window.DoritoForum.lockTopic(tp.id,!tp.locked);LOG('Forum',Q(tp.locked?'unlocked a thread':'locked a thread'));showList(curParams,curPage,true)}catch(err){lb.disabled=false;say(err.message,true)}};row.append(lb)}
            if(tp.pinned){const pn=el('img','fpin');pn.src=MEDIA.doritoStill;pn.alt='Pinned';pn.title='Pinned';const pt=el('span','fpinned');pt.textContent='pinned';row.append(pt,pn)}
            if(tp.locked){const lc=el('span','flocked');lc.textContent='(locked)';row.append(lc)} /* floats right, left of 'pinned' */
            const dash=el('span','fdim');dash.textContent=' - ';const dot=el('span','fdim');dot.textContent=' · ';const tm=el('span','fdim');tm.textContent=fmt(tp.created);
            row.append(lk);row.append(dash,nameEl(tp.author,1),dot,tm);ls.append(row)});
          right.append(ls,pager(r.page,r.more,p=>showList(params,p)))}
        right.scrollTop=st;if(!quiet){LOG('Forum',Q('looked at the thread list'));watchList()}}
      catch(e){if(mode==='list'&&!quiet){reset();say(e.message||'Could not load the forum.',true);watchList()}}};
    /* one topic: replies as chat bubbles (mine on the right, everybody else on the left) */
    const showTopic=async(id,page)=>{mode='topic';openId=id;stopPoll();reset();right.textContent='Loading…';
      try{const r=await window.DoritoForum.topic(id,page);if(openId!==id)return;reset();
        const top=el('div','fdesc');top.append(btn('‹ Back to threads',()=>showList(curParams,curPage)));
        if(r.admin){const pb=btn(r.pinned?'Unpin thread':'Pin thread',()=>{});pb.onclick=async()=>{pb.disabled=true;try{await window.DoritoForum.pinTopic(id,!r.pinned);LOG('Forum',Q(r.pinned?'unpinned a thread':'pinned a thread'));showTopic(id,r.page)}catch(err){pb.disabled=false;say(err.message,true)}};top.append(pb);
          const lb=btn(r.locked?'Unlock thread':'Lock thread',()=>{});lb.onclick=async()=>{lb.disabled=true;try{await window.DoritoForum.lockTopic(id,!r.locked);LOG('Forum',Q(r.locked?'unlocked a thread':'locked a thread'));showTopic(id,r.page)}catch(err){lb.disabled=false;say(err.message,true)}};top.append(lb);
          const db=btn('Delete thread',()=>{},'fdel');sure(db,'Really delete this thread?',async()=>{try{await window.DoritoForum.deleteTopic(id);LOG('Forum',Q('deleted a thread'));showList(curParams,1)}catch(err){db.disabled=false;say(err.message,true)}});top.append(db)}
        if(r.following!==null&&r.following!==undefined){let on=!!r.following;const fb=btn('',()=>{},'grn');const paintF=()=>{fb.textContent=on?'Stop following thread':'Follow thread'};paintF();
          fb.onclick=async()=>{fb.disabled=true;try{await window.DoritoForum.follow(id,!on);on=!on;paintF();window.dispatchEvent(new CustomEvent('dorito-follow'))}catch(err){say(err.message,true)}finally{fb.disabled=false}};top.append(fb)}
        right.append(top);
        const h=el('h3','fh');if(r.pinned){const pn=el('img','fpin');pn.src=MEDIA.doritoStill;pn.alt='Pinned';const pt=el('span','fpinned');pt.textContent='pinned';h.append(pt,pn)}if(r.locked){const lc=el('span','flocked');lc.textContent='(locked)';h.append(lc)}h.append(r.title);const meta=el('div','fhint');let count=r.replies;const paintMeta=()=>{meta.textContent='Created '+fmt(r.created)+' · '+count+' repl'+(count===1?'y':'ies')};paintMeta();right.append(h,meta);
        const pg=()=>{if(r.pages<2)return null;const p=el('div','fpager');if(r.page>1)p.append(btn('<',()=>showTopic(id,r.page-1)));const c=el('span');c.textContent='Page '+r.page+' of '+r.pages;p.append(c);if(r.page<r.pages)p.append(btn('>',()=>showTopic(id,r.page+1)));return p};
        const p1=pg();if(p1)right.append(p1);
        const msgs=el('div','fmsgs');right.append(msgs);
        const bubs={};let replyTo=null,startReply=()=>{}; /* bubs: the posts on screen (so edits by others can update them). replyTo: the post the reply form answers. */
        const fquote=rp=>{const q=el('div','fquote');if(rp.gone){q.textContent='\u21aa Original post was deleted';q.classList.add('gone');return q}
          const b=el('b');b.textContent=rp.name;q.append('\u21aa ',b,': '+rp.text+(String(rp.text).length>=120?'\u2026':''));q.title='Show that post';
          q.onclick=()=>{const t=bubs[rp.id];if(t){t.row.scrollIntoView({block:'center'});t.row.classList.add('fflash');setTimeout(()=>t.row.classList.remove('fflash'),1200)}};return q};
        const bubble=(po,first)=>{const mine=isMine(po),row=el('div','fmsg'+(first?' fsum':mine?' mine':'')+(po.author.role?' r-'+po.author.role:'')),box=el('div','fbub'),hd=el('div','fbh'),bd=el('div','fbb');
          const dt=el('span','fdim'),ed=el('span','fdim fedit');dt.textContent=' · '+fmt(po.created);ed.textContent=po.edited?' · Edit '+fmt(po.edited):'';hd.append(nameEl(po.author,1),dt,ed);bd.textContent=po.body;box.append(hd);if(po.reply)box.append(fquote(po.reply));box.append(bd);
          bubs[po.id]={po,bd,ed,row};
          {const acts=el('div','fbacts');
            if(!r.locked)acts.append(btn('Reply',()=>startReply(po),'fact2')); /* answer this post */
            if(po.mine&&(!r.locked||r.admin)){const eb=btn('Edit',()=>{ /* change your own post, right where it is */
              if(bd.dataset.ed)return;bd.dataset.ed='1';bd.hidden=true;eb.hidden=true;const w=el('div','fedwrap'),ta=area('Edit',first?5000:3000),sv=btn('Save',()=>{},'fedbtn'),cn=btn('Cancel',()=>{},'fedbtn');ta.value=po.body;ta.rows=Math.min(10,Math.max(3,po.body.split('\n').length+1));
              const bar=el('div','fedbar');bar.append(sv,cn);w.append(ta,bar);bd.after(w);ta.focus();
              const done=()=>{w.remove();bd.hidden=false;eb.hidden=false;delete bd.dataset.ed};
              sv.onclick=async()=>{const v=ta.value.trim();if(!v||v===po.body){done();return}sv.disabled=cn.disabled=true;
                try{const res=await window.DoritoForum.editPost(po.id,v);po.body=res.body;po.edited=res.edited||new Date().toISOString().slice(0,19);bd.textContent=po.body;ed.textContent=' · Edit '+fmt(po.edited);LOG('Forum',Q('edited a post'));done()}
                catch(err){sv.disabled=cn.disabled=false;say(err.message,true)}};
              cn.onclick=done;ta.onkeydown=ev=>{if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();done()}}},'fact2');acts.append(eb)}
            if(acts.children.length)box.append(acts)}
          if(r.admin&&!first){const db=btn('Delete',()=>{},'fdel');sure(db,'Really?',async()=>{try{await window.DoritoForum.deletePost(po.id);LOG('Forum',Q('deleted a reply'));showTopic(id,r.page)}catch(err){db.disabled=false;say(err.message,true)}});box.append(db)}
          row.append(box);return row};
        r.posts.forEach((po,n)=>msgs.append(bubble(po,n===0&&r.page===1)));
        let last=r.posts.length?r.posts[r.posts.length-1].id:0;
        const p2=pg();if(p2)right.append(p2);
        const f=el('form','fform'),ta=area('Reply....',3000),idn=ident(),go=el('button','btn');go.type='submit';go.textContent='Post reply';
        const fh=el('div','flab');fh.textContent='Reply';const frb=el('div','frbar');frb.hidden=true;f.append(fh,frb,ta,idn.el,go);penGate(f,'FORUM');
        const clearReply=()=>{replyTo=null;frb.hidden=true;frb.replaceChildren()};
        startReply=po=>{replyTo={id:po.id};frb.replaceChildren();const t=el('span'),nm=el('b'),cx=el('button','btn fedbtn');nm.textContent=po.author.name;t.append('Replying to ',nm,': '+po.body.replace(/\s+/g,' ').slice(0,100));cx.type='button';cx.textContent='Cancel';cx.onclick=clearReply;frb.append(t,cx);frb.hidden=false;f.scrollIntoView({block:'center'});ta.focus()};
        if(!r.locked)right.append(f); /* locked: no reply box and no message */
        f.onsubmit=async e=>{e.preventDefault();const v=ta.value.trim();if(!v){say('Write something first.',true);return}
          const w=idn.get();if(w.anon&&!w.nickname){say('Need a name...',true);return}
          go.disabled=true;try{const res=await window.DoritoForum.reply(id,{body:v,anon:w.anon,nickname:w.nickname,reply_to:replyTo&&replyTo.id});addMine(res.id);LOG('Forum',Q('posted a reply'));window.dispatchEvent(new CustomEvent('dorito-follow'));await showTopic(id,0);right.scrollTop=right.scrollHeight}
          catch(err){if(err.code==='locked'){await showTopic(id,r.page);return}say(err.message,true);go.disabled=false;right.scrollTop=0}};
        /* new replies from other people appear by themselves (with a ding) while you look at the last page of the topic */
        if(r.page===r.pages){const tick=async()=>{if(!d.isConnected||mode!=='topic'||openId!==id)return;
            try{const n=await window.DoritoForum.topicAfter(id,last);if(mode==='topic'&&openId===id&&n.locked!==undefined&&!!n.locked!==!!r.locked){showTopic(id,r.page);return} /* somebody locked or unlocked it: reload */
            if(mode==='topic'&&openId===id)(n.edits||[]).forEach(x=>{const b=bubs[x.id];if(!b||b.bd.dataset.ed||b.po.edited===x.edited)return;b.po.body=x.body;b.po.edited=x.edited;b.bd.textContent=x.body;b.ed.textContent=' · Edit '+fmt(x.edited)}); /* somebody edited a post you are looking at */
            if(mode==='topic'&&openId===id&&n.posts.length){
                const near=right.scrollHeight-right.scrollTop-right.clientHeight<90;n.posts.forEach(po=>{if(po.id>last){msgs.append(bubble(po,false));last=po.id;count++}});paintMeta();
                if(n.posts.some(po=>!isMine(po)))beep();if(near)right.scrollTop=right.scrollHeight}}
            catch(err){if(err.status===404){say('This thread was deleted.',true);return}}
            if(mode==='topic'&&openId===id)poll=setTimeout(tick,4000)};poll=setTimeout(tick,4000)}
        LOG('Forum',Q('opened a thread'))}
      catch(e){if(openId!==id)return;reset();const t0=el('div','fdesc');t0.append(btn('‹ Back to threads',()=>showList(curParams,curPage)));right.append(t0);say(e.message||'Could not load that thread.',true)}};
    /* new topic */
    const showNew=()=>{mode='new';openId=0;stopPoll();reset();const f=el('form','fform'),h=el('h3','fh'),ti=inp('Thread (1 - 100 characters)',100),ta=area('Thread summary',5000),idn=ident(),go=el('button','btn');
      h.textContent='New thread'+(board==='suggestions'?' (Suggestions)':'');go.type='submit';go.textContent='Create thread';ta.rows=9;f.append(ti,ta,idn.el,go);penGate(f,'FORUM');right.append(h,f);ti.focus();
      f.onsubmit=async e=>{e.preventDefault();const t1=ti.value.trim(),b=ta.value.trim(),w=idn.get();
        if(t1.length<1){say('Give the thread a title.',true);return}if(!b){say('Write the text of your thread.',true);return}
        if(w.anon&&!w.nickname){say('Type a nickname for your anonymous thread.',true);return}
        go.disabled=true;try{const r=await window.DoritoForum.newTopic({title:t1,body:b,anon:w.anon,nickname:w.nickname,board});addMine(r.post_id);LOG('Forum',Q('created a thread'));window.dispatchEvent(new CustomEvent('dorito-follow'));showTopic(r.id,1)}
        catch(err){say(err.message,true);go.disabled=false;right.scrollTop=0}}};
    const showColor=()=>{mode='color';openId=0;stopPoll();reset();
      if(!(window.DoritoAuth&&window.DoritoAuth.user())){const n=el('div','fhint');n.textContent='Need an account';right.append(n);return}
      right.append(colorPanel());right.scrollTop=0};
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);stopPoll();return}idents.forEach(o=>o.sync())};
    const loadAnn=async()=>{const b=board;ann.hidden=true;try{let a=await window.DoritoForum.announcement(b);if(b!==board)return;if(!a.message&&b!=='main'){a=await window.DoritoForum.announcement('main');if(b!==board)return} /* every board and thread shows the announcement */
      if(a.message){ann.textContent='';const h=el('b'),p=el('div');h.textContent='ANNOUNCEMENT';p.textContent=a.message;ann.append(h,p);ann.hidden=false}}catch(e){}};
    const setBoard=b=>{if(b===board&&mode==='list'&&!Object.keys(curParams).length)return;board=b;paintBoard();qin.value=d1.value=d2.value=ui.value='';showList({});loadAnn()};
    const start=async()=>{if(!d.isConnected)return; /* skipped for the throw-away measuring copy made at start-up */
      window.addEventListener('dorito-auth',onAuth);onAuth();window.DoritoForumUI={take:takeWant};if(FORUM_WANT){loadAnn();takeWant()}else{showList({});loadAnn()}};
    const goTopic=(id,b)=>{if((b||'main')!==board){board=(b==='suggestions')?'suggestions':'main';paintBoard();loadAnn()}showTopic(id,0)};
    const takeWant=()=>{if(!d.isConnected||!FORUM_WANT)return false;const w=FORUM_WANT;FORUM_WANT=null;goTopic(w[0],w[1]);return true}; /* the Followed topics panel asks for a topic through FORUM_WANT */
    const ready=window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(start,0)).catch(()=>{right.textContent='Could not load forum.js - is it in the same folder as index.html?'});
    return d},
  /* CHAT MODERATION: admins and creators. The chat as it is right now (it keeps scrolling by itself), with a Pause button, click messages to select
     them (highlighted; shift+click selects a range) and one button to delete all the selected messages. Every deleted message is written in the log. */
  chatmod:(t,x)=>{
    const d=el('div','sres media chat cmod'),bar=el('div','cmbar'),pz=el('button','btn yel'),mr=el('button','btn'),sa=el('button','btn'),sn=el('button','btn'),cnt=el('span','cmcount'),tg=el('button','btn yel'),del=el('button','btn red'),list=el('div','chlist'),stat=el('div','chstat');
    pz.type=mr.type=sa.type=sn.type=tg.type=del.type='button';tg.textContent='Tag as bots';tg.disabled=true;pz.textContent='Pause';mr.textContent='Load previous day';sa.textContent='Select all shown';sn.textContent='Clear selection';del.textContent='Delete selected';del.disabled=true;
    bar.append(pz,mr,sa,sn,cnt,tg,del);const rb=el('div','chrooms');d.append(rb,bar,list,stat);x.view.classList.add('sv');
    const RC={admin:['adminIcon','(Admin)','#ff4d4d'],creator:['creatorIcon','(Creator)','#e3a8ff']};
    const colorOf=n=>{let h=2166136261;const s=String(n).toLowerCase();for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,2246822507);h^=h>>>13;return 'hsl('+((h>>>0)%360)+',85%,72%)'};
    const nameSpan=(n,i)=>{const sp=el('span','cnm');sp.textContent=n;sp.style.color=colorOf(n);i=i||{};if(i.removed||/^\(Removed\)/.test(n)){sp.textContent='(Removed)';sp.className='cnm removed';sp.style.color='';return sp}if(i.anon!==true&&i.anon!==false)return sp;const w=el('span');
      if(i.anon){const g=el('span','canon');g.textContent=' (anonymous)';w.append(sp,g)}
      else{const rc=RC[i.role],im=el('img','cico');im.src=MEDIA[rc?rc[0]:'chat'];im.alt='';w.append(im,sp);if(rc){sp.style.color=rc[2];const tg=el('span','canon');tg.textContent=' '+rc[1];tg.style.color=rc[2];w.append(tg)}if(/^#[0-9a-f]{6}$/i.test(i.color||''))sp.style.color=i.color}if(i.verified){const ck=el('span','cver');ck.textContent=' \u2713';ck.title='Verified';w.append(ck)}return w};
    const sepFor=day=>{const sp=el('div','cday'),sl=el('span');sl.textContent=day;sp.append(sl);return sp};
    let lastId=0,oldest=0,lastDay='',paused=false,timer=0,polling=false,armed=0,armT=0,anchor=null,dragging=false,room='public';const sel=new Set();
    const say=(m,bad)=>{stat.textContent=m||'';stat.classList.toggle('bad',!!bad)};
    const near=()=>list.scrollHeight-list.scrollTop-list.clientHeight<60;
    const paint=()=>{const n=sel.size;cnt.textContent=n?n+' selected':'Click messages to select them';del.disabled=!n;tg.disabled=!n;if(!armed)del.textContent=n?'Delete selected ('+n+')':'Delete selected'};
    const unarm=()=>{armed=0;clearTimeout(armT);paint()};
    const rows=()=>[...list.querySelectorAll('.cme')];
    const toggle=(e,on)=>{const id=e.dataset.mid;if(on===undefined)on=!sel.has(id);if(on)sel.add(id);else sel.delete(id);e.classList.toggle('sel',on)};
    const mk=r=>{const e=el('div','cme'),h=el('div','cmh'),b=el('div','cmb'),tm=el('span');tm.textContent='  ·  '+String(r.created).slice(11,16);h.append(nameSpan(r.nickname,r),tm);
      e.style.borderLeft='3px solid '+colorOf(r.nickname);b.textContent=r.message_text;e.dataset.mid=r.message_id;e.dataset.nick=r.nickname;e.append(h,b);
      return e};
    /* selecting with the mouse: click = toggle one, shift+click = a range, DRAG over messages = select them all (the list scrolls by itself when you drag to its top or bottom edge) */
    {let st=null,iv=0,py=0,px=0;
      const rowAt=()=>{const r=list.getBoundingClientRect(),y=Math.max(r.top+4,Math.min(r.bottom-4,py)),h=document.elementFromPoint(Math.max(r.left+4,Math.min(r.right-4,px)),y),m=h&&h.closest&&h.closest('.cme');return m&&list.contains(m)?m:null};
      const apply=()=>{if(!st)return;const cur=rowAt();if(!cur)return;const all=rows(),a=all.indexOf(st.el),z=all.indexOf(cur);if(a<0||z<0)return;const lo=Math.min(a,z),hi=Math.max(a,z);
        all.forEach((e,k)=>{const on=k>=lo&&k<=hi?st.on:st.base.has(e.dataset.mid);if(e.classList.contains('sel')!==on)toggle(e,on)});paint()};
      const edge=()=>{if(!st||!st.moved)return;const r=list.getBoundingClientRect(),z=36;let v=0;if(py<r.top+z)v=-Math.ceil((r.top+z-py)/4);else if(py>r.bottom-z)v=Math.ceil((py-(r.bottom-z))/4);
        if(v){list.scrollTop+=Math.max(-40,Math.min(40,v));apply()}};
      const end=ev=>{if(!st)return;clearInterval(iv);iv=0;const s0=st;st=null;dragging=false;try{list.releasePointerCapture(ev.pointerId)}catch(_){}
        if(!s0.moved){ /* a plain click */
          if(ev.shiftKey&&anchor&&anchor.isConnected){const all=rows(),a=all.indexOf(anchor),z=all.indexOf(s0.el),lo=Math.min(a,z),hi=Math.max(a,z),on=anchor.classList.contains('sel');for(let k=lo;k<=hi;k++)toggle(all[k],on)}
          else{toggle(s0.el,s0.on);anchor=s0.el}paint()}
        else anchor=s0.el};
      list.addEventListener('pointerdown',ev=>{if(ev.button!==0||ev.pointerType==='touch')return;const e=ev.target.closest&&ev.target.closest('.cme');if(!e)return;ev.preventDefault();unarm();
        st={el:e,on:!sel.has(e.dataset.mid),base:new Set(sel),moved:false,x0:ev.clientX,y0:ev.clientY};px=ev.clientX;py=ev.clientY;try{list.setPointerCapture(ev.pointerId)}catch(_){}});
      list.addEventListener('pointermove',ev=>{if(!st)return;px=ev.clientX;py=ev.clientY;
        if(!st.moved&&Math.hypot(px-st.x0,py-st.y0)>5){st.moved=true;dragging=true;iv=setInterval(edge,40)}if(st.moved)apply()});
      list.addEventListener('pointerup',end);list.addEventListener('pointercancel',end);
      /* touch screens: tapping a message selects it (dragging there scrolls the list as usual) */
      list.addEventListener('click',ev=>{if(ev.pointerType!=='touch'&&ev.detail!==0)return;const e=ev.target.closest&&ev.target.closest('.cme');if(e){unarm();toggle(e);anchor=e;paint()}})}
    const add=r=>{if(!oldest)oldest=r.message_id;const day=String(r.created).slice(0,10);if(day!==lastDay){lastDay=day;list.appendChild(sepFor(day))}list.appendChild(mk(r))};
    const sweep=async()=>{const els=[...list.querySelectorAll('[data-mid]')].slice(-150);if(!els.length)return;
      try{const gone=new Set((await window.DoritoChat.gone(els.map(e=>e.dataset.mid))).map(String));if(!gone.size)return;
        els.forEach(e=>{if(gone.has(e.dataset.mid)){sel.delete(e.dataset.mid);e.remove()}});paint()}catch(e){}};
    const tick=async()=>{if(!d.isConnected||polling||paused)return;polling=true;let wait=window.DoritoChat.POLL_MS||2000;
      try{const r=await window.DoritoChat.fetchNew(lastId,room),stick=near()&&!dragging;r.forEach(m=>{if(m.message_id>lastId){add(m);lastId=m.message_id}});if(r.length&&stick&&!paused)list.scrollTop=list.scrollHeight;if(oldest)mr.hidden=false;say('');await sweep()}
      catch(err){say(err.message||'Could not reach the chat right now.',true);wait=6000}
      polling=false;if(d.isConnected&&!paused)timer=setTimeout(tick,document.hidden?10000:wait)};
    pz.onclick=()=>{paused=!paused;pz.textContent=paused?'Resume':'Pause';pz.classList.toggle('on',paused);d.classList.toggle('paused',paused);
      if(paused){clearTimeout(timer)}else{clearTimeout(timer);tick()}};
    mr.onclick=async()=>{if(!oldest)return;mr.disabled=true;
      try{const r=await window.DoritoChat.fetchBefore(oldest,room);if(!r.length){mr.textContent='No older messages';setTimeout(()=>{mr.textContent='Load previous day';mr.hidden=true},2000);return}
        const fr=document.createDocumentFragment();let dd='';r.forEach(m=>{const day=String(m.created).slice(0,10);if(day!==dd){dd=day;fr.appendChild(sepFor(day))}fr.appendChild(mk(m))});
        const h0=list.scrollHeight,t0=list.scrollTop;list.insertBefore(fr,list.firstChild);oldest=r[0].message_id;list.scrollTop=t0+(list.scrollHeight-h0)}
      catch(err){say(err.message||'Could not load older messages.',true)}finally{mr.disabled=false}};
    sa.onclick=()=>{unarm();rows().forEach(e=>toggle(e,true));paint()};sn.onclick=()=>{unarm();rows().forEach(e=>toggle(e,false));paint()};
    tg.onclick=async()=>{const names=[...new Set(rows().filter(e=>sel.has(e.dataset.mid)&&!/^\(Removed\)/.test(e.dataset.nick||'')).map(e=>e.dataset.nick))];if(!names.length)return;
      tg.disabled=true;try{const r=await window.DoritoChat.tagBots(names);say('Put '+r.added+' name'+(r.added===1?'':'s')+' on the bot list ('+names.length+' selected). Their new messages are refused now. Delete the old ones with "Delete selected".')}
      catch(err){say(err.message||'Could not tag them.',true)}finally{paint()}};
    del.onclick=async()=>{const n=sel.size;if(!n||del.dataset.ask)return;
      const chosen=rows().filter(e=>sel.has(e.dataset.mid)),nicks=[...new Set(chosen.filter(e=>!/^\(Removed\)/.test(e.dataset.nick||'')).map(e=>e.dataset.nick))],
        texts=[...new Set(chosen.map(e=>((e.querySelector('.cmb')||{}).textContent||'').trim()).filter(t=>t.length>=4))];
      del.dataset.ask='1';del.disabled=true;const pick=await botAsk(del.parentNode,nicks,texts,'after');delete del.dataset.ask;paint();if(!pick)return;
      del.disabled=true;const ids=[...sel],CH=3000;let gone=0;say('Working\u2026');const note=await botApply(pick,nicks,texts);
      const drop=part=>{part.forEach(id=>{const e=list.querySelector('.cme[data-mid="'+id+'"]');if(e)e.remove();sel.delete(id)});
        list.querySelectorAll('.cday').forEach(s=>{const nx=s.nextElementSibling;if(!nx||nx.classList.contains('cday'))s.remove()})};
      try{for(let k=0;k<ids.length;k+=CH){const part=ids.slice(k,k+CH);say('Removing '+Math.min(k+CH,ids.length)+' of '+ids.length+'\u2026'); /* big selections go to the server in pieces of 3000 */
          const r=await window.DoritoChat.deleteMessages(part);gone+=r.removed;drop(part)}
        armed=0;paint();say('Removed '+gone+' message'+(gone===1?'':'s')+'. Written in the log.'+(note?' Bot list: '+note+'.':''))}
      catch(err){armed=0;paint();say((gone?'Removed '+gone+' of '+ids.length+', then it stopped: ':'')+(err.message||'Could not remove them.'),true)}};
    [['public','Public chat'],['unverified','Unverified chat'],['verified','Verified chat']].forEach(([id,lab])=>{const b=el('button','btn');b.type='button';b.textContent=lab;b.setAttribute('aria-pressed',String(id===room));
      b.onclick=()=>{if(id===room)return;room=id;rb.querySelectorAll('button').forEach(c=>c.setAttribute('aria-pressed',String(c===b)));clearTimeout(timer);sel.clear();unarm();list.replaceChildren();lastId=0;oldest=0;lastDay='';mr.hidden=true;say('');paint();if(!paused)tick()};rb.append(b)});
    mr.hidden=true;paint();
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}};
    const ready=window.DoritoChat?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='chat.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);tick()},0)).catch(()=>say('Could not load chat.js - is it in the same folder as index.html?',true));
    return d},
  /* TOOLS FOLDER: a window with the programs of the Creator / Admin tools as icons. Click one to open it in its own window. */
  toolsfolder:(t,x)=>{
    const d=el('div','gal tools'),g=el('div','gg');x.view.classList.add('galv');
    (t.items||[]).forEach(id=>{const a=APPS.find(v=>v.id===id);if(!a||!mayOpen(a))return;
      const b=el('button','th tl'),im=el('img'),lb=el('span');b.type='button';im.src=MEDIA[a.icon];im.alt='';lb.textContent=a.label||a.title;b.append(im,lb);
      b.onclick=()=>launch(a);g.appendChild(b)});
    d.appendChild(g);return d},
  /* ADMIN PANEL: only the creator accounts can use it (the server checks). Lists everybody; promote a user to admin or demote them again. */
  adminpanel:(t,x)=>{
    const d=el('div','sres media forum apanel'),bar=el('div','fbar'),ttl=el('div','ftitle'),qin=el('input'),list=el('div','fright'),note=el('div','fhint');
    const ro=t.mode==='view';ttl.textContent=ro?'Admin account viewer':'Creator account viewer';qin.placeholder='Search users';qin.maxLength=40;qin.setAttribute('aria-label','Search users');
    bar.append(ttl,qin);note.textContent=ro?'Admins can look at the accounts here. Only creators can change anything.':'Creators only. Creators and built-in admins (listed in auth_api.py) can not be changed here.';d.append(bar,note,list);x.view.classList.add('sv');
    let page=1,q='',qt=0;
    const tag={creator:'(Creator)',builtin:'(Admin, built in)',admin:'(Admin)'};
    const load=async()=>{list.textContent='Loading…';
      try{const r=await (ro?window.DoritoForum.accounts(q,page):window.DoritoForum.users(q,page));list.textContent='';
        if(!r.users.length){list.textContent='No users found.';return}
        r.users.forEach(u=>{const row=el('div','ftrow arow'+(u.role==='creator'?' r-creator':u.role?' r-admin':'')),nm=el('span','aname'),b=el('b');b.textContent=u.username;nm.append(b);
          if(tag[u.role]){const tg=el('span');tg.textContent=' '+tag[u.role];nm.append(tg)}if(u.verified){const ck=el('span','cver');ck.textContent=' \u2713';ck.title='Verified';nm.append(ck)}row.append(nm);
          if(!ro&&(u.role==='admin'||!u.role)){const bt=el('button','btn');bt.type='button';bt.textContent=u.role?'Demote':'Promote to admin';
            bt.onclick=async()=>{bt.disabled=true;try{await window.DoritoForum.setAdmin(u.id,!u.role);load()}catch(err){bt.disabled=false;note.textContent=err.message;note.classList.add('bad')}};row.append(bt)}
          list.append(row)});
        const p=el('div','fpager');if(page>1){const b1=el('button','btn');b1.type='button';b1.textContent='‹ Previous';b1.onclick=()=>{page--;load()};p.append(b1)}
        if(page>1||r.more){const c=el('span');c.textContent='Page '+page;p.append(c)}
        if(r.more){const b2=el('button','btn');b2.type='button';b2.textContent='Next ›';b2.onclick=()=>{page++;load()};p.append(b2)}if(p.childNodes.length)list.append(p)}
      catch(err){list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with '+(ro?'an admin':'a creator')+' account first (Account program).':err.message||'Could not load the users.';list.append(m)}};
    qin.oninput=()=>{clearTimeout(qt);qt=setTimeout(()=>{q=qin.value.trim();page=1;load()},350)};
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const ready=window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{list.textContent='Could not load forum.js.'});
    return d},
  /* ACCOUNT REMOVAL: creators only. This program can only ASK for an account to be removed (a request in a waiting list). The accounts are really
     removed when YOU run process_removals.py on the laptop and confirm there. Until then a request can be taken back with one button. */
  acctclean:(t,x)=>{
    const d=el('div','sres media forum apanel aclean'),bar=el('div','fbar'),ttl=el('div','ftitle'),b1=el('button','btn'),b2=el('button','btn'),qin=el('input'),list=el('div','fright'),note=el('div','fhint');
    ttl.textContent='Account removal';b1.type=b2.type='button';b1.textContent='Accounts';b2.textContent='Requests';qin.placeholder='Search users';qin.maxLength=40;qin.setAttribute('aria-label','Search users');
    const bulk=el('div','fbar abulk'),bl=el('span','fdim'),bd=el('input'),bg=el('button','btn'),bq=el('button','btn');
    bl.textContent='Queue every account with no posts, threads or chat messages that is older than';bd.type='number';bd.min=1;bd.max=3650;bd.value=3;bd.setAttribute('aria-label','Days');bg.type=bq.type='button';bg.textContent='days: count them';bq.hidden=true;bulk.append(bl,bd,bg,bq);
    bar.append(ttl,b1,b2,qin);d.append(bar,bulk,note,list);x.view.classList.add('sv');
    let view='users',page=1,q='',qt=0;const fmt=s=>s?String(s).replace('T',' ').slice(0,16):'',day=s=>s?String(s).slice(0,10):'';
    const say=(m,bad)=>{note.textContent=m;note.classList.toggle('bad',!!bad)};
    const paint=()=>{b1.setAttribute('aria-pressed',String(view==='users'));b2.setAttribute('aria-pressed',String(view==='reqs'));qin.hidden=bulk.hidden=view!=='users';
      say(view==='users'?'Creators only. "Request removal" only puts the account in the waiting list (see Requests). Nothing is deleted until you run process_removals.py on the laptop and confirm there.':'Waiting requests are carried out the next time you run process_removals.py on the laptop (it saves every account in a file first, so it can be restored). You can still take one back here until then.')};
    const pager=(r)=>{const p=el('div','fpager');if(page>1){const a=el('button','btn');a.type='button';a.textContent='<';a.onclick=()=>{page--;load()};p.append(a)}
      if(page>1||r.more){const c=el('span');c.textContent='Page '+page;p.append(c)}
      if(r.more){const a=el('button','btn');a.type='button';a.textContent='>';a.onclick=()=>{page++;load()};p.append(a)}if(p.childNodes.length)list.append(p)};
    const fail=err=>{list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with a creator account first (Account program).':err.message||'Could not load.';list.append(m)};
    const loadUsers=async()=>{const r=await window.DoritoForum.users(q,page);list.textContent='';
      if(!r.users.length){list.textContent='No users found.';return}
      r.users.forEach(u=>{const row=el('div','ftrow arow'+(u.role==='creator'?' r-creator':u.role?' r-admin':'')),nm=el('span','aname'),bn=el('b'),sm=el('span','fdim');bn.textContent=u.username;nm.append(bn);
        sm.textContent='  ·  made '+day(u.created)+'  ·  '+(u.posts||0)+' forum post'+((u.posts||0)===1?'':'s');nm.append(sm);row.append(nm);
        if(!u.role&&u.queued){const bt=el('button','btn red');bt.type='button';bt.textContent='Already requested';bt.disabled=true;row.append(bt)}
        else if(!u.role){const bt=el('button','btn red');bt.type='button';bt.textContent='Request removal';let sure=0,t0=0;
          bt.onclick=async()=>{if(!sure){sure=1;bt.textContent='Sure?';t0=setTimeout(()=>{sure=0;bt.textContent='Request removal'},6000);return}
            clearTimeout(t0);bt.disabled=true;try{await window.DoritoForum.requestRemoval(u.id);bt.textContent='Already requested';say('Requested: '+u.username+' is in the waiting list. Run process_removals.py on the laptop to carry it out.')}
            catch(err){bt.disabled=false;sure=0;bt.textContent='Request removal';say(err.message,true)}};row.append(bt)}
        else if(u.role==='admin'){ /* a yellow Demote button with THREE clicks, so an admin can be made a normal account (and then removed) in a hurry */
          const bd=el('button','btn yel'),L=['Demote admin','Sure?','Really sure? Demote now'];let step=0,t1=0;bd.type='button';bd.textContent=L[0];
          bd.onclick=async()=>{if(step<2){step++;bd.textContent=L[step];clearTimeout(t1);t1=setTimeout(()=>{step=0;bd.textContent=L[0]},6000);return}
            clearTimeout(t1);bd.disabled=true;try{await window.DoritoForum.setAdmin(u.id,false);say(u.username+' is a normal account now. You can request its removal.');load()}catch(err){bd.disabled=false;step=0;bd.textContent=L[0];say(err.message,true)}};row.append(bd)}
        else{const tg=el('span','fdim');tg.textContent=u.role==='creator'?'creator':'built-in admin (set in auth_api.py)';row.append(tg)}
        list.append(row)});pager(r)};
    const STAT={queued:'waiting',done:'done',cancelled:'taken back',failed:'failed'};
    const loadReqs=async()=>{const r=await window.DoritoForum.removals();list.textContent='';
      if(!r.requests.length){list.textContent='No requests yet.';return}
      r.requests.forEach(u=>{const row=el('div','ftrow arow rq-'+u.status),nm=el('span','aname'),bn=el('b'),sm=el('span','fdim'),st=el('span','rqs');bn.textContent=u.username;nm.append(bn);
        sm.textContent='  ·  asked by '+u.requested_by_name+' on '+fmt(u.created)+(u.finished&&u.status!=='queued'?'  ·  '+fmt(u.finished):'')+(u.note?'  ·  '+u.note:'');nm.append(sm);row.append(nm);
        st.textContent=STAT[u.status]||u.status;row.append(st);
        if(u.status==='queued'){const bt=el('button','btn');bt.type='button';bt.textContent='Remove request';bt.onclick=async()=>{bt.disabled=true;try{await window.DoritoForum.cancelRemoval(u.id);load()}catch(err){bt.disabled=false;say(err.message,true)}};row.append(bt)}
        list.append(row)})};
    const load=async()=>{paint();list.textContent='Loading…';try{if(view==='users')await loadUsers();else await loadReqs()}catch(err){fail(err)}};
    b1.onclick=()=>{view='users';page=1;load()};b2.onclick=()=>{view='reqs';page=1;load()};
    let found=0;const days=()=>Math.max(1,Math.min(3650,parseInt(bd.value,10)||3));
    bd.oninput=()=>{bq.hidden=true;found=0};
    bg.onclick=async()=>{bg.disabled=true;try{const r=await window.DoritoForum.bulkRemoval(days(),true);found=r.count;
      say(r.count?r.count+' empty account'+(r.count===1?'':'s')+' older than '+r.days+' days, for example: '+(r.sample||[]).slice(0,8).join(', ')+(r.count>8?' …':'')+'. Nothing is requested until you press the button next to this.':'No empty accounts older than '+r.days+' days.');
      bq.hidden=!r.count;bq.textContent='Request removal of '+Math.min(r.count,500);bq.dataset.sure=''}catch(err){say(err.message,true)}bg.disabled=false};
    bq.onclick=async()=>{if(!bq.dataset.sure){bq.dataset.sure='1';bq.textContent='Sure? Press again';setTimeout(()=>{bq.dataset.sure='';if(found)bq.textContent='Request removal of '+Math.min(found,500)},6000);return}
      bq.disabled=true;try{const r=await window.DoritoForum.bulkRemoval(days(),false);say('Requested: '+r.count+' account'+(r.count===1?'':'s')+' in the waiting list. Run process_removals.py on the laptop to carry it out.');bq.hidden=true;view='reqs';load()}catch(err){say(err.message,true)}bq.disabled=false};
    qin.oninput=()=>{clearTimeout(qt);qt=setTimeout(()=>{q=qin.value.trim();page=1;load()},350)};
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const ready=window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{list.textContent='Could not load forum.js.'});
    return d},
  /* ACCOUNT RESTORE: creators only. Lists the accounts that were removed (each one was saved in a file on the laptop first). "Request restore" only ASKS;
     process_removals.py on the laptop puts the account back after you confirm there. */
  acctrestore:(t,x)=>{
    const d=el('div','sres media forum apanel aclean'),bar=el('div','fbar'),ttl=el('div','ftitle'),rf=el('button','btn'),list=el('div','fright'),note=el('div','fhint');
    ttl.textContent='Account restore';rf.type='button';rf.textContent='Refresh';bar.append(ttl,rf);d.append(bar,note,list);x.view.classList.add('sv');
    const fmt=s=>s?String(s).replace('T',' ').slice(0,16):'',STAT={removed:'removed',restore_queued:'restore waiting',restored:'restored'};
    const say=(m,bad)=>{note.textContent=m;note.classList.toggle('bad',!!bad)};
    const load=async()=>{say('Removed accounts. "Request restore" only puts it in the waiting list: run process_removals.py on the laptop to put the account back (same password; its old posts and chat messages show its name again).');list.textContent='Loading…';
      try{const r=await window.DoritoForum.archive();list.textContent='';
        if(!r.archive.length){list.textContent='No removed accounts yet.';return}
        r.archive.forEach(u=>{const row=el('div','ftrow arow rq-'+(u.status==='restore_queued'?'queued':u.status==='restored'?'done':'')),nm=el('span','aname'),bn=el('b'),sm=el('span','fdim'),st=el('span','rqs');
          bn.textContent=u.username;nm.append(bn);sm.textContent='  ·  removed '+fmt(u.removed)+(u.summary?'  ·  '+u.summary:'')+(u.restored?'  ·  restored '+fmt(u.restored):'')+(u.note?'  ·  '+u.note:'');nm.append(sm);row.append(nm);
          st.textContent=STAT[u.status]||u.status;row.append(st);
          if(u.status==='removed'||u.status==='restore_queued'){const bt=el('button','btn');bt.type='button';const q=u.status==='restore_queued';bt.textContent=q?'Remove request':'Request restore';
            bt.onclick=async()=>{bt.disabled=true;try{await (q?window.DoritoForum.cancelRestore(u.id):window.DoritoForum.requestRestore(u.id));load()}catch(err){bt.disabled=false;say(err.message,true)}};row.append(bt)}
          list.append(row)})}
      catch(err){list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with a creator account first (Account program).':err.message||'Could not load.';list.append(m)}};
    rf.onclick=load;
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const ready=window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{list.textContent='Could not load forum.js.'});
    return d},
  /* DMs: the side panel. A list of everybody you have DMs with, and one conversation at a time (polls every few seconds while it is open). */
  dms:(t,x)=>{
    const d=el('div','sres media chat chdms'),box=el('div','chdmbox');d.append(box);x.view.classList.add('sv');
    let timer=0,cur=DM_TARGET;DM_TARGET='';
    const authName=()=>window.DoritoAuth?window.DoritoAuth.user().replace(/ \(Not the real dorito\)$/,''):'';
    const ding=new Audio('sfx/dorito_chat_notification_skype_edit.ogg');ding.volume=.4;
    const beep=()=>{let m=false;try{m=localStorage.getItem('dorito-chat-muted')==='1'}catch(e){}if(m)return;try{ding.currentTime=0;const p=ding.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}};
    const frame=(title,back)=>{clearTimeout(timer);const bar=el('div','chdmbar'),tt=el('b');tt.textContent=title;if(back){const bk=el('button','btn pink');bk.type='button';bk.textContent='‹ All DMs';bk.onclick=back;bar.append(bk)}bar.append(tt);return bar};
    const list=async()=>{cur='';const bar=frame('Direct messages',null),lb=el('div','chdmlist'),nf=el('form','chdmnew'),ni=el('input'),nb=el('button','btn'),msg=el('div','chdmnote');let st=0,seq=0;
      ni.placeholder='Search users';ni.maxLength=30;ni.setAttribute('aria-label','Search users');nb.type='submit';nb.textContent='Search users';nf.append(ni,nb);
      msg.textContent='DMs are private as far privacy goes. Obviously for me (dorito) I could technically see them in my database if I wanted to but I won\'t do that as I value privacy a lot personally. Just like any app (including discord) I recommend to never share sensitive information.';box.replaceChildren(bar,nf,msg,lb);lb.textContent='Loading…';
      const threads=async()=>{const n=++seq;lb.textContent='Loading…';
        try{const th=await window.DoritoChat.dmThreads();if(n!==seq)return;lb.textContent='';if(!th.length){lb.textContent='No DMs';return}
          th.forEach(r=>{const row=el('button','chdmrow'),nm=el('b'),sn=el('span','fdim');row.type='button';nm.textContent=r.removed?'(Removed)':r.username;if(r.removed)nm.className='removed';
            sn.textContent='  '+(r.mine?'You: ':'')+r.last;row.append(nm,sn);if(r.unread){const u=el('b','chdmun');u.textContent=r.unread;row.append(u)}
            if(r.removed)row.disabled=true;else row.onclick=()=>conv(r.username);
            const w=el('div','chdmwrap'),x=el('button','btn chdmx');x.type='button';x.textContent='Hide DM';x.title='Hide this DM (it returns when they write again)';
            x.onclick=async()=>{x.disabled=true;try{await window.DoritoChat.dmClose(r.username,r.id);w.remove();if(!lb.children.length)lb.textContent='No DMs';if(typeof dmPoll==='function')dmPoll()}catch(err){x.disabled=false;x.textContent='Hide DM';let e0=lb.querySelector('.chdmerr');if(!e0){e0=el('div','chdmnote chdmerr');e0.style.color='#ff6b6b';lb.prepend(e0)}e0.textContent=err.message||'Could not hide it.'}};
            w.append(row,x);lb.append(w)})}
        catch(err){if(n===seq)lb.textContent=err.message||'Could not load your DMs.'}};
      const search=async force=>{const q=ni.value.trim(),n=++seq;if(!q&&!force){threads();return}lb.textContent='Searching…';
        try{const r=await window.DoritoChat.dmUsers(q);if(n!==seq)return;lb.textContent='';if(!r.length){lb.textContent='No users found.';return}
          r.forEach(u=>{if(typeof u==='string')u={username:u};const row=el('button','chdmrow'),nm=el('b');row.type='button';nm.textContent=u.username;row.append(nm);if(u.role==='admin'||u.role==='creator'){const rl=el('span','chdmrole r-'+u.role);rl.textContent=' ('+(u.role==='admin'?'Admin':'Creator')+')';row.append(rl)}row.onclick=()=>conv(u.username);lb.append(row)})}
        catch(err){if(n===seq)lb.textContent=err.message||'Could not search.'}};
      nf.onsubmit=e=>{e.preventDefault();clearTimeout(st);search(true)};ni.oninput=()=>{clearTimeout(st);st=setTimeout(()=>search(false),300)};
      threads()};
    const conv=async who=>{cur=who;const bar=frame('DM with '+who,list),ms=el('div','chdmmsgs'),f=el('form','chdmform'),i=el('input'),b=el('button','btn'),st=el('div','chdmnote'),rb=el('button','btn red'),rf=el('form','chdmrep'),ri=el('input'),pw=el('div','chdmpw'),pb=el('button','btn'),tip=el('div','chdmtip'),ra=el('div','chdmra'),sb=el('button','btn red'),cb=el('button','btn');let last=0,busy=false,picks=new Set(),replyTo=null;const rbar=el('div','crbar');rbar.hidden=true;
      i.maxLength=1000;i.placeholder='Type a DM...';i.autocomplete='off';i.setAttribute('aria-label','DM');b.type='submit';b.textContent='Send';f.append(i,b);rb.type='button';rb.textContent='Report';bar.append(rb);const xb=el('button','btn');xb.type='button';xb.textContent='Hide DM';xb.title='Take this DM off your list';xb.onclick=async()=>{xb.disabled=true;try{await window.DoritoChat.dmClose(who);if(typeof dmPoll==='function')dmPoll();list()}catch(err){xb.disabled=false;st.textContent=err.message||'Could not hide it.'}};bar.append(xb);
      ri.maxLength=500;ri.placeholder='Reason for the report';ri.autocomplete='off';ri.setAttribute('aria-label','Reason');pb.type='button';tip.textContent='Select what messages to report and send over to the admin side of my website.';pw.append(pb,tip);
      sb.type='submit';sb.textContent='Send report';cb.type='button';cb.textContent='Cancel';ra.append(sb,cb);rf.append(ri,pw,ra);rf.hidden=true;
      const pbText=()=>{pb.textContent=ms.classList.contains('picking')?'Privacy: '+picks.size+' selected (done)':'Privacy: choose messages'+(picks.size?' ('+picks.size+')':'')};
      const stopPick=()=>{ms.classList.remove('picking');pbText()};
      pb.onclick=()=>{ms.classList.toggle('picking');pbText()};
      ms.onclick=e=>{if(!ms.classList.contains('picking'))return;const m=e.target.closest('.chdmmsg');if(!m||!m.dataset.id)return;const k=+m.dataset.id;if(picks.has(k)){picks.delete(k);m.classList.remove('pick')}else{picks.add(k);m.classList.add('pick')}pbText()};
      const endReport=()=>{picks.clear();ms.querySelectorAll('.pick').forEach(m=>m.classList.remove('pick'));ms.classList.remove('picking');rf.hidden=true;f.hidden=false;rb.hidden=false;ri.value=''};
      rb.onclick=()=>{rf.hidden=false;f.hidden=true;rb.hidden=true;pbText();st.textContent='';st.classList.remove('bad');ri.focus()};cb.onclick=endReport;
      rf.onsubmit=async e=>{e.preventDefault();const why=ri.value.trim();if(!why){st.textContent='Write a reason first.';st.classList.add('bad');ri.focus();return}
        if(!picks.size){st.textContent='Press Privacy and click the messages you want to send over.';st.classList.add('bad');return}
        sb.disabled=true;try{await window.DoritoChat.dmReport(who,why,[...picks]);endReport();st.textContent='Report sent to the admins. Thank you.';st.classList.remove('bad')}
        catch(err){st.textContent=err.message||'Could not send the report.';st.classList.add('bad')}finally{sb.disabled=false}};
      penGate(f,'CHAT');box.replaceChildren(bar,ms,st,rf,rbar,f);
      /* reply + edit inside a DM (same look as in the chat rooms) */
      const clearReply=()=>{replyTo=null;rbar.hidden=true;rbar.replaceChildren()};
      const startReply=(id,name,text)=>{replyTo={id};rbar.replaceChildren();const sp=el('span'),bb=el('b'),x=el('button','cact');bb.textContent=name;sp.append('Replying to ',bb,': '+(text.length>80?text.slice(0,80)+'\u2026':text));x.type='button';x.textContent='Cancel';x.onclick=()=>{clearReply();i.focus()};rbar.append(sp,x);rbar.hidden=false;i.focus()};
      const edLabel=(e,iso)=>{const ed=e.querySelector('.cedit');if(!ed)return;if(!iso){ed.textContent='';delete e.dataset.edited;return}e.dataset.edited=iso;const c=String(e.dataset.created||''),t=String(iso);ed.textContent='  \u00b7  Edit '+(c.slice(0,10)===t.slice(0,10)?t.slice(11,16):t.slice(0,16).replace('T',' '))};
      const dmQuote=rp=>{const q=el('div','cmq');if(rp.gone){q.textContent='\u21aa Original message was deleted';q.classList.add('gone');return q}
        const b=el('b');b.textContent=rp.name;q.append('\u21aa ',b,': '+rp.text+(String(rp.text).length>=120?'\u2026':''));q.title='Show that message';
        q.onclick=()=>{const t=ms.querySelector('.chdmmsg[data-id="'+rp.id+'"]');if(t){t.scrollIntoView({block:'center'});t.classList.add('cflash');setTimeout(()=>t.classList.remove('cflash'),1200)}};return q};
      const startEdit=e=>{if(e.querySelector('.cedwrap'))return;const tx=e.querySelector('.dmtx'),sm=e.querySelector('small'),w=el('div','cedwrap'),inp=el('input','chex'),sv=el('button','btn'),cn=el('button','btn');
        inp.value=e.dataset.body;inp.maxLength=1000;inp.setAttribute('aria-label','Edit message');sv.type='button';sv.textContent='Save';cn.type='button';cn.textContent='Cancel';w.append(inp,sv,cn);tx.hidden=true;tx.after(w);inp.focus();
        const close=()=>{w.remove();tx.hidden=false};cn.onclick=close;
        const save=async()=>{const v=inp.value.trim();if(!v||v===e.dataset.body){close();return}sv.disabled=true;
          try{const r=await window.DoritoChat.dmEdit(e.dataset.id,v);e.dataset.body=v;tx.textContent=v;edLabel(e,r&&r.edited||new Date().toISOString());close();st.textContent='';st.classList.remove('bad')}
          catch(err){sv.disabled=false;st.textContent=err.message||'Could not save that.';st.classList.add('bad')}};
        sv.onclick=save;inp.onkeydown=k=>{if(k.key==='Enter'){k.preventDefault();save()}else if(k.key==='Escape'){k.preventDefault();k.stopPropagation();close()}}};
      const add=(rows,first)=>{const stick=first||ms.scrollHeight-ms.scrollTop-ms.clientHeight<60;let heard=false;rows.forEach(m=>{if(m.upd){const o=ms.querySelector('.chdmmsg[data-id="'+m.id+'"]');if(o&&!o.querySelector('.cedwrap')&&o.dataset.edited!==m.edited){o.dataset.body=m.body;o.querySelector('.dmtx').textContent=m.body;edLabel(o,m.edited)}return}
        if(m.id<=last)return;last=m.id;const e=el('div','chdmmsg'+(m.mine?' mine':'')),tm=el('small'),tx=el('span','dmtx'),ac=el('span','cacts'),ed=el('span','cedit'),rp=el('button','cact');e.dataset.id=m.id;e.dataset.body=m.body;e.dataset.created=m.created;if(picks.has(m.id))e.classList.add('pick');
        tx.textContent=m.body;tm.append(String(m.created).slice(11,16),ed);rp.type='button';rp.textContent='Reply';rp.onclick=()=>startReply(m.id,m.mine?'You':who,m.body);ac.append(rp);
        if(m.mine){const eb=el('button','cact');eb.type='button';eb.textContent='Edit';eb.onclick=()=>startEdit(e);ac.append(eb)}tm.append(ac);
        if(m.reply)e.append(dmQuote(m.reply));e.append(tx,tm);edLabel(e,m.edited);ms.append(e);if(!m.mine)heard=true});if(rows.length&&stick)ms.scrollTop=ms.scrollHeight;return heard};
      const poll=async first=>{if(cur!==who||busy||!d.isConnected)return;busy=true;try{const rows=await window.DoritoChat.dmWith(who,last);const h=add(rows,first||!last);if(h&&!first)beep();if(rows.length)dmPoll();st.textContent='';st.classList.remove('bad')}catch(err){st.textContent=err.message||'Could not load.';st.classList.add('bad')}busy=false;if(cur===who&&d.isConnected)timer=setTimeout(poll,document.hidden?15000:3000)};
      f.onsubmit=async e=>{e.preventDefault();const v=i.value.trim();if(!v)return;b.disabled=true;
        try{await window.DoritoChat.dmSend(who,v,replyTo&&replyTo.id);clearReply();i.value='';st.textContent='';st.classList.remove('bad');clearTimeout(timer);busy=false;poll(true)}
        catch(err){st.textContent=err.message||'Could not send that.';st.classList.add('bad')}finally{b.disabled=false;i.focus()}};
      /* Online / Offline of the person you are talking to (asked every 15 s while this conversation is open) */
      const on=el('span','dmon');on.hidden=true;const tl=bar.querySelector('b');if(tl)tl.after(on);
      const pres=async()=>{if(!on.isConnected)return;try{const r=await window.DoritoChat.dmOnline(who);if(!on.isConnected)return;if(r.known===false)on.hidden=true;else{on.hidden=false;on.textContent=r.online?'\u25cf Online':'\u25cb Offline';on.classList.toggle('yes',!!r.online)}}catch(e){}setTimeout(pres,15000)};pres();
      await poll(true);i.focus()};
    const render=()=>{clearTimeout(timer);if(!authName()){cur='';box.replaceChildren();box.textContent='Not logged into an account. DMs are only between accounts.';return}cur?conv(cur):list()};
    window.DoritoDM={open:n=>{cur=n||'';render()}};
    window.addEventListener('dorito-dm',function dm(e){if(!d.isConnected){window.removeEventListener('dorito-dm',dm);return}const ni=box.querySelector('.chdmnew input');if(!cur&&ni&&!ni.value)list()}); /* a new DM arrived while the list is showing: refresh it */
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}render()};
    const loadJs=(g,f)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=f;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    loadJs('DoritoChat','chat.js').then(()=>loadJs('DoritoAuth','auth.js')).then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);render()},0)).catch(()=>{box.textContent='Could not load chat.js.'});
    return d},
  /* VERIFY ACCOUNTS: admins and creators approve accounts by hand. A verified account gets a green check (only admins and creators ever see it) and may use the Verified chat. */
  verifyacct:(t,x)=>{
    const d=el('div','sres media forum apanel aclean'),bar=el('div','fbar'),ttl=el('div','ftitle'),qin=el('input'),sel=el('select'),list=el('div','fright'),note=el('div','fhint');
    ttl.textContent='Verify accounts';qin.placeholder='Search users';qin.maxLength=40;qin.setAttribute('aria-label','Search users');
    [['no','Not verified yet'],['yes','Verified'],['','All accounts']].forEach(([v,l])=>{const o=el('option');o.value=v;o.textContent=l;sel.append(o)});sel.setAttribute('aria-label','Show');
    bar.append(ttl,qin,sel);note.textContent='Verified accounts get a green check that only admins and creators can see, and may use the Verified chat.';d.append(bar,note,list);x.view.classList.add('sv');
    let page=1,q='',qt=0;const tag={creator:'(Creator)',builtin:'(Admin, built in)',admin:'(Admin)'};
    const load=async()=>{list.textContent='Loading…';
      try{const r=await window.DoritoForum.accounts(q,page,sel.value);list.textContent='';
        if(!r.users.length){list.textContent=sel.value==='no'?'Everybody is verified.':'No users found.';return}
        r.users.forEach(u=>{const row=el('div','ftrow arow'),nm=el('span','aname'),b=el('b'),bt=el('button','btn');b.textContent=u.username;nm.append(b);
          if(tag[u.role]){const tg=el('span');tg.textContent=' '+tag[u.role];nm.append(tg)}if(u.verified){const ck=el('span','cver');ck.textContent=' ✓';nm.append(ck)}
          const sm=el('span','fdim');sm.textContent='  ·  joined '+String(u.created).replace('T',' ').slice(0,10)+'  ·  '+u.posts+' forum posts';nm.append(sm);row.append(nm);
          bt.type='button';bt.textContent=u.verified?'Remove verification':'Verify';if(u.verified)bt.classList.add('red');
          bt.onclick=async()=>{bt.disabled=true;try{await window.DoritoForum.verify(u.username,!u.verified);LOG('Verify',Q((u.verified?'unverified ':'verified ')+u.username));load()}catch(err){bt.disabled=false;note.textContent=err.message;note.classList.add('bad')}};row.append(bt);list.append(row)});
        const p=el('div','fpager');if(page>1){const b1=el('button','btn');b1.type='button';b1.textContent='‹ Previous';b1.onclick=()=>{page--;load()};p.append(b1)}
        if(page>1||r.more){const c=el('span');c.textContent='Page '+page;p.append(c)}
        if(r.more){const b2=el('button','btn');b2.type='button';b2.textContent='Next ›';b2.onclick=()=>{page++;load()};p.append(b2)}if(p.childNodes.length)list.append(p)}
      catch(err){list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with an admin account first (Account program).':err.message||'Could not load the users.';list.append(m)}};
    qin.oninput=()=>{clearTimeout(qt);qt=setTimeout(()=>{q=qin.value.trim();page=1;load()},350)};sel.onchange=()=>{page=1;load()};
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const ready=window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{list.textContent='Could not load forum.js.'});
    return d},
  /* NOTIFICATION CENTER: new chat messages per room, unread DMs and followed forum threads with new comments, since you were gone. */
  notify:(t,x)=>{
    const d=el('div','sres media chat chdms'),box=el('div','chdmbox');d.append(box);x.view.classList.add('sv');
    const ROOMN={verified:'Verified chat',unverified:'Unverified chat',public:'Public chat'},cnt=k=>String(k);
    const paint=()=>{if(!d.isConnected){if(d._was){window.removeEventListener('dorito-notify',paint);window.removeEventListener('dorito-auth',paint)}return}d._was=1; /* (the first call happens before the window is on screen) */
      const bar=el('div','chdmbar ntbar'),tt=el('b'),tc=el('span','ntcount');tt.textContent='Notification center.';bar.append(tt,tc);
      const say=m=>{const n=el('div','chdmnote');n.textContent=m;box.replaceChildren(bar,n)};
      if(!window.DoritoAuth||!window.DoritoAuth.user()){say('Not signed in...');return}
      const n=NT.data;if(!n){say('Loading\u2026');return}
      const secs=[],later=()=>setTimeout(ntPoll,2500),S=ntSum(n);tc.textContent=' ('+S.all+' notification'+(S.all===1?'':'s')+').';
      const sec=(title,rows,count)=>{const p=el('div','ntpanel '+(title==='Chat rooms'?'ntp-chat':title==='Direct messages'?'ntp-dm':'ntp-forum')),h=el('div','ntsec'),lb=el('div','chdmlist ntlist');h.textContent=title+(count?' ('+count+')':'');if(rows.length)rows.forEach(r=>lb.append(r));else{const e=el('div','chdmnote');e.textContent='Nothing new';lb.append(e)}p.append(h,lb);secs.push(p)}; /* every kind keeps its own space with its own scrollbar */
      const row=(name,info,label,fn)=>{const r=el('div','ntrow'),open=el('button','folopen'),nm=el('b'),sm=el('span','fdim'),go=el('button','btn grn');nm.textContent=name;open.title=name+' \u2013 '+info;sm.textContent=info;open.type='button';open.append(nm,sm);
        go.type='button';go.textContent=label;open.onclick=go.onclick=()=>{fn();later()};r.append(open,go);return r};
      sec('Chat rooms',['verified','unverified','public'].filter(k=>n.rooms&&n.rooms[k]&&n.rooms[k].unread>0).map(k=>row(ROOMN[k],cnt(n.rooms[k].unread)+' new message'+(n.rooms[k].unread===1?'':'s'),'Open chat',()=>openChat({room:k}))),S.rooms);
      sec('Direct messages',(n.dms||[]).map(m=>row(m.username,cnt(m.unread)+' new: '+m.text,'Open DM',()=>openChat({dm:m.username}))),S.dms);
      sec('Followed forum threads',(n.threads||[]).map(h=>row(h.title,cnt(h.new)+' new comment'+(h.new===1?'':'s')+' \u00b7 '+h.by+': '+h.text,'Open thread',()=>{const a=APPS.find(v=>v.id==='forum');if(a){launch(a);if(wins.forum)front(wins.forum)}FORUM_WANT=[h.id,h.board];if(window.DoritoForumUI)window.DoritoForumUI.take()})),S.threads);
      if(!(S.all>0)){say('Nothing new :D');return}
      const grid=el('div','ntgrid');grid.append(...secs);box.replaceChildren(bar,grid)};
    window.addEventListener('dorito-notify',paint);window.addEventListener('dorito-auth',paint);paint();
    const loadJs=(g,f)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=f;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    loadJs('DoritoAuth','auth.js').then(()=>loadJs('DoritoChat','chat.js')).then(()=>{if(d.isConnected){paint();ntPoll()}}).catch(()=>{});
    return d},
  /* FOLLOWED TOPICS: the forum topics this account follows (commenting follows a topic by itself). Click a title to open it in the forum. */
  follows:(t,x)=>{
    const d=el('div','sres media chat chdms'),box=el('div','chdmbox');d.append(box);x.view.classList.add('sv');
    const fmt=s=>s?String(s).replace('T',' ').slice(0,16):'';
    const load=async()=>{const A=window.DoritoAuth,bar=el('div','chdmbar'),tt=el('b'),lb=el('div','chdmlist');tt.textContent='Followed forum threads';bar.append(tt);
      if(!A||!A.user()){box.replaceChildren(bar);const m=el('div','chdmnote');m.textContent='Log in to follow threads.';box.append(m);return}
      box.replaceChildren(bar,lb);lb.textContent='Loading…';
      try{const rows=await window.DoritoForum.following();lb.textContent='';
        if(!rows.length){lb.textContent='No followed threads yet.';return}
        rows.forEach(r=>{const row=el('div','chdmrow folrow'),open=el('button','folopen'),nm=el('b'),sm=el('span','fdim'),st=el('button','btn grn');
          nm.textContent=r.title;sm.textContent=(r.board==='suggestions'?'Suggestions':'Main forum')+' · '+r.replies+' repl'+(r.replies===1?'y':'ies')+' · last '+fmt(r.last);open.type='button';open.append(nm,sm);
          open.onclick=()=>{const a=APPS.find(v=>v.id==='forum');if(a){launch(a);if(wins.forum)front(wins.forum)}FORUM_WANT=[r.id,r.board];if(window.DoritoForumUI)window.DoritoForumUI.take()};
          st.type='button';st.textContent='Stop following thread';st.onclick=async()=>{st.disabled=true;try{await window.DoritoForum.follow(r.id,false);row.remove();window.dispatchEvent(new CustomEvent('dorito-follow'));if(!lb.children.length)lb.textContent='No followed threads yet.'}catch(err){st.disabled=false;note.textContent=err.message;note.classList.add('bad')}};
          row.append(open,st);lb.append(row)})}
      catch(err){lb.textContent=err.message||'Could not load the followed threads.'}};
    const again=()=>{if(!d.isConnected){window.removeEventListener('dorito-follow',again);window.removeEventListener('dorito-auth',again);return}load()};
    const loadJs=(g,f)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=f;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    loadJs('DoritoForum','forum.js').then(()=>loadJs('DoritoAuth','auth.js')).then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-follow',again);window.addEventListener('dorito-auth',again);load()},0)).catch(()=>{box.textContent='Could not load forum.js.'});
    return d},
  /* OFFENDERS: every account that has a penalty (mute, temp ban, ban). Admins and creators. */
  offenders:(t,x)=>{
    const d=el('div','sres media forum apanel aclean bots'),bar=el('div','fbar'),ttl=el('div','ftitle'),sel=el('select'),rf=el('button','btn'),note=el('div','fhint'),list=el('div','fright');
    ttl.textContent='Offenders';rf.type='button';rf.textContent='Refresh';[['active','Active penalties'],['all','All (history)']].forEach(([v,l])=>{const o=el('option');o.value=v;o.textContent=l;sel.append(o)});sel.setAttribute('aria-label','Show');
    bar.append(ttl,sel,rf);d.append(bar,note,list);x.view.classList.add('sv');
    const fmt=s=>s?String(s).replace('T',' ').slice(0,16):'',KIND={mute:'Muted',tempban:'Temp banned',ban:'Banned',bot:'Auto-marked as BOT'};
    const say=(m,bad)=>{note.textContent=m;note.classList.toggle('bad',!!bad)};
    const load=async msg=>{say((typeof msg==='string'&&msg)||'Accounts with a mute, temp ban or ban. Penalised accounts keep their login but can not send anything (they see a red bar in the chat and forum). Times are server time.');list.textContent='Loading…';
      try{const rows=await window.DoritoChat.offenses(sel.value==='all');list.textContent='';
        if(!rows.length){list.textContent=sel.value==='all'?'Nobody has been penalised yet.':'No active penalties.';return}
        rows.forEach(o=>{const row=el('div','ftrow repbox'),a=el('div'),b=el('b'),k=el('span','offk off-'+o.kind),w=el('span','fdim'),why=el('div','fdim'),st=el('span','fdim');
          b.textContent=o.account;k.textContent='  '+KIND[o.kind]+(o.kind==='ban'||o.kind==='bot'?' (until an admin lifts it)':' until '+fmt(o.until));
          w.textContent='  ·  by '+o.by+' on '+fmt(o.created)+(o.report_id?'  ·  report #'+o.report_id:'');a.append(b,k,w);
          st.textContent=o.lifted?'Lifted by '+o.lifted_by+' on '+fmt(o.lifted):o.active?'Active now':'Expired';
          why.textContent=(o.reason?'Reason: '+o.reason+'  ·  ':'')+st.textContent;row.append(a,why);
          if(o.active){const lb=el('button','btn');lb.type='button';lb.textContent='Lift penalty';
            lb.onclick=async()=>{lb.disabled=true;try{await window.DoritoChat.offenseLift(o.id);await load('Lifted the penalty of '+o.account+'.')}catch(err){lb.disabled=false;say(err.message,true)}};row.append(lb)}
          list.append(row)})}
      catch(err){list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with an admin account first (Account program).':err.message||'Could not load the list.';list.append(m)}};
    sel.onchange=()=>load();rf.onclick=()=>load();
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const loadJs=(g,f)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=f;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    loadJs('DoritoChat','chat.js').then(()=>loadJs('DoritoAuth','auth.js')).then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{list.textContent='Could not load chat.js.'});
    return d},
  /* ONE REPORT (opened with "View report" from a log line): reason, the picked messages and the action that was chosen. */
  reportview:(t,x)=>{
    const d=el('div','sres media forum apanel aclean bots'),list=el('div','fright'),fmt=s=>s?String(s).replace('T',' ').slice(0,16):'';d.append(list);x.view.classList.add('sv');
    const msgs=(box,rows)=>{box.textContent='';rows.forEach(m=>{const r=el('div','repmsg'),b=el('b');b.textContent=m.from;const tm=el('span','fdim');tm.textContent='  '+fmt(m.created)+'  ';r.append(b,tm,document.createTextNode(m.body));box.append(r)})};
    const load=async()=>{list.textContent='Loading…';
      try{const p=await window.DoritoChat.reportGet(t.reportId);list.textContent='';
        const row=el('div','repbox'),h=el('div'),tm=el('span','fdim'),b=el('b'),why=el('div','repwhy'),did=el('div','repwhy repdid'),st=el('div','fdim'),ms=el('div','repmsgs'),acts=el('div','repact'),full=el('div','repmsgs repfull');
        tm.textContent='#'+p.id+'  ·  '+fmt(p.created)+'  ·  ';b.textContent=p.reporter+' reported '+p.reported;h.append(tm,b);
        why.textContent='Reason: '+p.reason;did.textContent=p.action?'Action taken: '+p.action:'No action was taken.';
        st.textContent=p.status==='closed'?'Handled by '+p.handled_by+' on '+fmt(p.handled):'Still open';msgs(ms,p.messages);row.append(h,why,did,st,ms,acts,full);
        const A=window.DoritoAuth;if(A&&A.role&&A.role()==='creator'){const fb=el('button','btn');fb.type='button';fb.textContent='Show whole DM';let on=false;
          fb.onclick=async()=>{if(on){on=false;full.textContent='';fb.textContent='Show whole DM';return}fb.disabled=true;try{msgs(full,await window.DoritoChat.reportFull(p.id));on=true;fb.textContent='Hide whole DM'}catch(err){full.textContent=err.message}finally{fb.disabled=false}};acts.append(fb)}
        list.append(row)}
      catch(err){list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with an admin account first (Account program).':err.message||'Could not load the report.';list.append(m)}};
    const loadJs=(g,f)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=f;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    loadJs('DoritoChat','chat.js').then(()=>loadJs('DoritoAuth','auth.js')).then(()=>setTimeout(()=>{if(d.isConnected)load()},0)).catch(()=>{list.textContent='Could not load chat.js.'});
    return d},
  /* REPORTS CENTER: admins and creators. DM reports with the messages the reporter picked. Creators may also open the whole DM. */
  reports:(t,x)=>{
    const d=el('div','sres media forum apanel aclean bots'),bar=el('div','fbar'),ttl=el('div','ftitle'),sel=el('select'),rf=el('button','btn'),note=el('div','fhint'),list=el('div','fright');
    ttl.textContent='Reports center';rf.type='button';rf.textContent='Refresh';[['open','Open reports'],['closed','Handled reports']].forEach(([v,l])=>{const o=el('option');o.value=v;o.textContent=l;sel.append(o)});sel.setAttribute('aria-label','Show');
    bar.append(ttl,sel,rf);d.append(bar,note,list);x.view.classList.add('sv');
    const fmt=s=>s?String(s).replace('T',' ').slice(0,16):'';
    const say=(m,bad)=>{note.textContent=m;note.classList.toggle('bad',!!bad)};
    const isCreator=()=>{const A=window.DoritoAuth;return !!(A&&A.role&&A.role()==='creator')};
    const msgs=(box,rows)=>{box.textContent='';rows.forEach(m=>{const r=el('div','repmsg'),b=el('b');b.textContent=m.from;const tm=el('span','fdim');tm.textContent='  '+fmt(m.created)+'  ';r.append(b,tm,document.createTextNode(m.body));box.append(r)})};
    const load=async msg=>{say((typeof msg==='string'&&msg)||'Reports from users. You only see the messages the reporter chose to send.'+(isCreator()?' As a creator you can open the whole DM (that is written in the creator log).':''));list.textContent='Loading…';
      try{const r=await window.DoritoChat.reports(sel.value);list.textContent='';
        if(!r.reports.length){list.textContent=sel.value==='open'?'No open reports.':'No handled reports.';return}
        r.reports.forEach(p=>{const row=el('div','ftrow repbox'),a=el('div'),tm=el('span','fdim'),b=el('b'),why=el('div','repwhy'),ms=el('div','repmsgs'),acts=el('div','repact'),full=el('div','repmsgs repfull');
          tm.textContent='#'+p.id+'  ·  '+fmt(p.created)+'  ·  ';b.textContent=p.reporter+' reported '+p.reported;a.append(tm,b);if(p.handled_by){const h=el('span','fdim');h.textContent='  ·  handled by '+p.handled_by+' '+fmt(p.handled);a.append(h)}
          why.textContent='Reason: '+p.reason;msgs(ms,p.messages);const took=el('div','repwhy repdid');took.textContent=p.action?'Action taken: '+p.action:'No action taken yet.';
          const cl=el('button','btn');cl.type='button';cl.textContent=p.status==='open'?'Mark handled':'Open again';
          cl.onclick=async()=>{cl.disabled=true;try{await window.DoritoChat.reportClose(p.id,p.status==='open');load()}catch(err){cl.disabled=false;say(err.message,true)}};acts.append(cl);
          const timed=(label,kind)=>{const w=el('div','repdo'),lb=el('span','fdim'),n=el('input'),u=el('select'),go=el('button','btn red');lb.textContent=label+' for ';n.type='number';n.min='1';n.step='1';n.placeholder='time';n.setAttribute('aria-label',label+' time');
            ['seconds','minutes','hours','days','weeks','years'].forEach(v=>{const o=el('option');o.value=v;o.textContent=v;u.append(o)});u.value='hours';u.setAttribute('aria-label','Unit');go.type='button';go.textContent=label;
            go.onclick=async()=>{const amt=parseInt(n.value,10);if(!(amt>=1)){say('Type a time first (a whole number), for example 30 and pick "minutes".',true);n.focus();return}
              go.disabled=true;try{const r=await window.DoritoChat.reportAction(p.id,kind,amt,u.value);await load(r.label+': '+r.name+'.')}catch(err){go.disabled=false;say(err.message,true)}};
            w.append(lb,n,u,go);return w};
          const banw=el('div','repdo'),bb=el('button','btn red');bb.type='button';bb.textContent='Ban (permanent)';let armed=0,at=0;
          bb.onclick=async()=>{if(!armed){armed=1;bb.textContent='ARE YOU SURE?';at=setTimeout(()=>{armed=0;bb.textContent='Ban (permanent)'},5000);return}clearTimeout(at);bb.disabled=true;
            try{const r=await window.DoritoChat.reportAction(p.id,'ban');await load(r.label+': '+r.name+'.')}catch(err){bb.disabled=false;armed=0;bb.textContent='Ban (permanent)';say(err.message,true)}};
          const bl=el('span','fdim');bl.textContent=' Banned accounts keep their login but see a red bar and can not send anything.';banw.append(bb,bl);
          const pen=el('div','reppen');pen.append(timed('Mute','mute'),timed('Temp ban','tempban'),banw);
          row.append(a,why,ms,took,pen,acts,full);
          if(isCreator()){const fb=el('button','btn');fb.type='button';fb.textContent='Show whole DM';let on=false;
            fb.onclick=async()=>{if(on){on=false;full.textContent='';fb.textContent='Show whole DM';return}fb.disabled=true;try{msgs(full,await window.DoritoChat.reportFull(p.id));on=true;fb.textContent='Hide whole DM'}catch(err){say(err.message,true)}finally{fb.disabled=false}};acts.append(fb)}
          list.append(row)})}
      catch(err){list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with an admin account first (Account program).':err.message||'Could not load the reports.';list.append(m)}};
    sel.onchange=load;rf.onclick=load;
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const loadJs=(g,f)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=f;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    loadJs('DoritoChat','chat.js').then(()=>loadJs('DoritoAuth','auth.js')).then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{list.textContent='Could not load chat.js.'});
    return d},
  /* BOT LIST: admins and creators. Names the bot filter refuses (caught automatically or tagged by hand), the bad words, and the messages it blocked. */
  botlist:(t,x)=>{
    const d=el('div','sres media forum apanel aclean bots'),bar=el('div','fbar'),ttl=el('div','ftitle'),rf=el('button','btn'),note=el('div','fhint'),list=el('div','fright'),qs=el('input');
    ttl.textContent='Bot list';rf.type='button';rf.textContent='Refresh';qs.placeholder='Search the bot list';qs.maxLength=60;qs.setAttribute('aria-label','Search the bot list');bar.append(ttl,qs,rf);d.append(bar,note,list);x.view.classList.add('sv');
    const fmt=s=>s?String(s).replace('T',' ').slice(0,16):'';
    const say=(m,bad)=>{note.textContent=m;note.classList.toggle('bad',!!bad)};
    const head=txt=>{const h=el('div','bhead');h.textContent=txt;return h};
    const adder=(ph,kind,go)=>{const f=el('div','badd'),i=el('input'),b=el('button','btn');i.placeholder=ph;i.maxLength=60;i.setAttribute('aria-label',ph);b.type='button';b.textContent='Add';
      const run=async()=>{const v=i.value.trim();if(!v)return;b.disabled=true;try{await go(v);i.value='';await load()}catch(err){say(err.message,true)}finally{b.disabled=false}};
      b.onclick=run;i.onkeydown=e=>{if(e.key==='Enter')run()};f.append(i,b);return f};
    let paintAll=()=>{};qs.oninput=()=>paintAll();
    const load=async()=>{say('Names on the list cannot write in the chat or forum as anonymous. Admins and creators are never filtered. The search box filters every list below.');
      try{const r=await window.DoritoForum.bots();list.textContent='';
        const nickRow=n=>{const row=el('div','ftrow arow'),nm=el('span','aname'),b=el('b'),sm=el('span','fdim'),rm=el('button','btn');b.textContent=n.nickname;sm.textContent='  ·  '+(n.source==='auto'?'caught: ':'tagged: ')+(n.reason||'')+'  ·  tried '+n.hits+'x  ·  last '+fmt(n.last_seen);nm.append(b,sm);
          rm.type='button';rm.textContent='Remove';rm.onclick=async()=>{rm.disabled=true;try{await window.DoritoForum.botNickRemove(n.id);load()}catch(err){rm.disabled=false;say(err.message,true)}};row.append(nm,rm);return row};
        const blockRow=m=>{const row=el('div','ftrow'),a=el('div'),tm=el('span','fdim'),b=el('b'),q=el('div','fdim');tm.textContent=fmt(m.created)+' · ';b.textContent=m.nickname||'(no name)';
          const w=el('span','fdim');w.textContent='  ·  '+m.ip+'  ·  '+m.reason;a.append(tm,b,w);q.textContent=m.message||'';row.append(a,q);return row};
        /* every list is a section: a heading, an optional "add" box, and rows that the search box filters */
        const secs=[
          {title:'Bot nicknames',add:['Add a nickname',v=>window.DoritoForum.botNicks([v])],items:r.nicks,text:n=>[n.nickname,n.reason,n.source==='auto'?'caught':'tagged'],row:nickRow,none:'None yet.'},
          {title:'Bad words in a nickname',add:['Word that may not be in a nickname',v=>window.DoritoForum.botWord('nick',v)],items:r.words.filter(w=>w.kind==='nick'),text:w=>[w.word],row:wordRow,none:'None yet.'},
          {title:'Bad phrases in a message',add:['Phrase that may not be in a message',v=>window.DoritoForum.botWord('text',v)],items:r.words.filter(w=>w.kind==='text'),text:w=>[w.word],row:wordRow,none:'None yet.'},
          {title:'Blocked messages (newest first, '+r.today+' in the last 24 hours)',items:r.blocked,text:m=>[m.nickname,m.ip,m.reason,m.message],row:blockRow,none:'Nothing blocked yet.',count:false}];
        secs.forEach(sc=>{sc.h=head('');sc.box=el('div');list.append(sc.h);if(sc.add)list.append(adder(sc.add[0],'',sc.add[1]));list.append(sc.box)});
        paintAll=()=>{const q=qs.value.trim().toLowerCase();
          secs.forEach(sc=>{const rows=q?sc.items.filter(it=>sc.text(it).some(v=>String(v||'').toLowerCase().includes(q))):sc.items;sc.box.textContent='';
            sc.h.textContent=sc.title+(sc.count===false?'':' ('+(q?rows.length+' of '+sc.items.length:sc.items.length)+')');
            if(!rows.length){const e=el('div','fdim');e.textContent=q?'Nothing matches "'+qs.value.trim()+'".':sc.none;sc.box.append(e)}
            rows.forEach(it=>sc.box.append(sc.row(it)))})};
        paintAll()}
      catch(err){list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with an admin account first (Account program).':err.message||'Could not load.';list.append(m)}};
    const wordRow=w=>{const row=el('div','ftrow arow'),nm=el('span','aname'),b=el('b'),rm=el('button','btn');b.textContent=w.word;nm.append(b);rm.type='button';rm.textContent='Remove';
      rm.onclick=async()=>{rm.disabled=true;try{await window.DoritoForum.botWordRemove(w.id);load()}catch(err){rm.disabled=false;say(err.message,true)}};row.append(nm,rm);return row};
    rf.onclick=load;
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const ready=window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{list.textContent='Could not load forum.js.'});
    return d},
  /* DELETED TOPIC: the copy that was saved when an admin deleted a topic (kept 30 days), shown like the forum shows a topic. Read only. */
  deletedtopic:(t,x)=>{
    const d=el('div','sres media forum fdeleted'),right=el('div','fright'),fmt=s=>s?String(s).replace('T',' ').slice(0,16):'';d.append(right);x.view.classList.add('sv');
    const fail=m=>{right.textContent='';const o=el('div','fsay bad');o.textContent=m;right.append(o)};
    const load=async()=>{right.textContent='Loading…';
      try{const r=await window.DoritoForum.deletedTopic(t.topicId);right.textContent='';
        const note=el('div','fdesc');note.textContent='Deleted '+fmt(r.deleted)+' by '+r.deleted_by+'. This is a read-only copy and will be permanently removed 30 days after deletion.';
        const h=el('h3','fh');h.append(r.title);const meta=el('div','fhint');meta.textContent=(r.board==='suggestions'?'Suggestions':'Main forum')+' · '+(r.posts.length-1)+' repl'+(r.posts.length===2?'y':'ies');
        const msgs=el('div','fmsgs');
        r.posts.forEach((po,n)=>{const anon=/ \(anonymous\)$/.test(po.author),row=el('div','fmsg'+(n===0?' fsum':'')),box=el('div','fbub'),hd=el('div','fbh'),bd=el('div','fbb'),dt=el('span','fdim'),nm=el('span','fau fin'),b=el('b');
          b.textContent=anon?po.author.replace(/ \(anonymous\)$/,''):po.author;if(po.author==='(Removed)')b.className='removed';
          if(anon){const im=el('img');im.src=MEDIA.chatGrey;im.alt='';const sm=el('span');sm.textContent=' From anonymous user';nm.append(im,b,sm)}else nm.append(b);
          dt.textContent=' · '+fmt(po.created);hd.append(nm,dt);bd.textContent=po.body;box.append(hd,bd);row.append(box);msgs.append(row)});
        const rb=el('button','btn yel'),rs=el('span','fdim');rb.type='button';rb.textContent='Restore thread';
        if(r.restored){rb.disabled=true;rb.textContent='Already back in the forum'}
        else{let armed=0,tm=0;rb.onclick=async()=>{if(!armed){armed=1;rb.textContent='ARE YOU SURE?';tm=setTimeout(()=>{armed=0;rb.textContent='Restore thread'},5000);return}
          clearTimeout(tm);rb.disabled=true;try{await window.DoritoForum.restoreTopic(t.topicId);rb.textContent='Restored';rs.textContent=' Restored forum thread and replies :)';rs.style.color='#7dff9a'}
          catch(err){rb.disabled=false;armed=0;rb.textContent='Restore thread';rs.textContent=' '+(err.message||'Could not restore it.');rs.style.color='#ff8080'}}}
        const act=el('div','fdesc');act.append(rb,rs);
        right.append(note,act,h,meta,msgs)}
      catch(err){fail(err.status===401?'Log in with an admin account first (Account program).':err.message||'Could not load the thread.')}};
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const ready=window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{right.textContent='Could not load forum.js.'});
    return d},
  /* FORUM LOG: "Admin log" = who deleted which reply / topic (admins + creators may look). "Creator log" = every admin action (creators only). The server checks who is asking. */
  forumlog:(t,x)=>{
    const d=el('div','sres media forum flog'),bar=el('div','fbar'),ttl=el('div','ftitle'),ba=el('button','btn'),bc=el('button','btn'),rf=el('button','btn'),note=el('div','fhint'),list=el('div','fright');
    ttl.textContent=t.kind==='all'?'Creator log':'Admin log';ba.type=bc.type=rf.type='button';ba.textContent='Admin log';bc.textContent='Creator log';rf.textContent='Refresh';bar.append(ttl,rf);
    /* removed chat messages can be selected (tick boxes) and their nicknames or texts put on the bot list */
    const picks=new Map(),sbar=el('div','logsel'),sc=el('span'),bn=el('button','btn yel'),bm=el('button','btn yel'),bx=el('button','btn'),ss=el('div','fhint');sbar.hidden=true;ss.hidden=true;
    bn.type=bm.type=bx.type='button';bn.textContent='Add nicknames to bot list';bm.textContent='Add messages to bot list';bx.textContent='Clear';sbar.append(sc,bn,bm,bx);d.append(bar,note,sbar,ss,list);x.view.classList.add('sv');
    const paintSel=()=>{const n=picks.size;sbar.hidden=!n;sc.textContent=n+' selected';if(!n)list.querySelectorAll('.logpick').forEach(c=>c.checked=false)};
    const pick=(key,info,on)=>{on?picks.set(key,info):picks.delete(key);paintSel()};
    const tick=(key,info)=>{const c=el('input','logpick');c.type='checkbox';c.setAttribute('aria-label','Select this message');c.checked=picks.has(key);c.onchange=()=>pick(key,info,c.checked);return c};
    const sayS=(m,bad)=>{ss.hidden=!m;ss.textContent=m||'';ss.classList.toggle('bad',!!bad)};
    bx.onclick=()=>{picks.clear();paintSel();sayS('')};
    bn.onclick=async()=>{const names=[...new Set([...picks.values()].map(v=>v.nick).filter(Boolean))];if(!names.length)return;bn.disabled=true;
      try{const r=await window.DoritoForum.botNicks(names);sayS('Put '+r.added+' of '+names.length+' nickname'+(names.length===1?'':'s')+' on the bot list (names that were already there or belong to an account are skipped).')}catch(err){sayS(err.message||'Could not do that.',true)}finally{bn.disabled=false}};
    bm.onclick=async()=>{const texts=[...picks.values()].map(v=>v.text).filter(Boolean);if(!texts.length)return;bm.disabled=true;
      try{const r=await window.DoritoForum.botPhrases(texts);sayS('Added '+r.added+' bad phrase'+(r.added===1?'':'s')+' to the bot list'+(r.skipped?' ('+r.skipped+' skipped: too short or the same text)':'')+'. Messages containing them are refused now.')}catch(err){sayS(err.message||'Could not do that.',true)}finally{bm.disabled=false}};
    let kind=t.kind==='all'?'all':'admin',page=1;const fmt=s=>s?String(s).replace('T',' ').slice(0,16):'',BOARD={main:'Main forum',suggestions:'Suggestions'};
    const paint=()=>{ba.setAttribute('aria-pressed',String(kind==='admin'));bc.setAttribute('aria-pressed',String(kind==='all'));
      note.textContent=kind==='admin'?'Admin log: threads, replies and chat messages that admins deleted (with the text), and locks.':'Creator log: everything admins do: deletes, pins, admin promotions and account removals (creators only).'};
    const line=e=>{const row=el('div','ftrow'),h=el('div'),tm=el('span','fdim'),bd=BOARD[e.board]?' ('+BOARD[e.board]+')':'',T='“'+(e.topic_title||'')+'”';tm.textContent=fmt(e.created)+' · ';
      const who=el('b');who.textContent=e.actor_name;let txt='';
      if(e.action==='delete_post')txt=' deleted a reply by '+e.target+' from the thread '+T+bd;
      else if(e.action==='delete_topic')txt=' deleted the thread '+T+bd+(e.target?' ('+e.target+')':'');
      else if(e.action==='pin')txt=' pinned the thread '+T+bd;else if(e.action==='unpin')txt=' unpinned the thread '+T+bd;else if(e.action==='lock')txt=' locked the thread '+T+bd;else if(e.action==='unlock')txt=' unlocked the thread '+T+bd;
      else if(e.action==='chat_lock')txt=' locked the '+e.target+' chat for '+(e.body==='anon'?'anonymous users':'everyone');else if(e.action==='chat_unlock')txt=' unlocked the '+e.target+' chat';
      else if(e.action==='promote')txt=' made '+e.target+' an admin';else if(e.action==='demote')txt=' removed admin from '+e.target;
      else if(e.action==='delete_message')txt=' deleted a chat message by '+e.target;
      else if(e.action==='delete_messages')txt=' deleted '+e.target;
      else if(e.action==='request_removal')txt=/ empty accounts /.test(e.target||'')?' asked for '+e.target+' to be removed':' asked for the account '+e.target+' to be removed';
      else if(e.action==='cancel_removal')txt=' took back the removal request for the account '+e.target;
      else if(e.action==='restore_topic')txt=' restored the thread '+T+bd+(e.target?' ('+e.target+')':'');
      else if(e.action==='report_handled')txt=' marked the report #'+e.topic_id+' about '+e.target+' as handled';else if(e.action==='offense_add')txt=' gave a penalty to the account '+e.target;else if(e.action==='offense_lift')txt=' lifted a penalty of the account '+e.target;
      else if(e.action==='verify')txt=' verified the account '+e.target;else if(e.action==='report_full_dm')txt=' opened the whole DM of '+e.target+' ('+(e.body||'')+')';else if(e.action==='unverify')txt=' removed the verification of the account '+e.target;
      else if(e.action==='bot_tag')txt=' put '+e.target+' on the bot list';else if(e.action==='bot_untag')txt=' took '+e.target+' off the bot list';
      else if(e.action==='bot_word')txt=' added '+(e.body&&/^(nick|text)$/.test(e.body)?'the bad '+(e.body==='nick'?'name word ':'phrase ')+'“'+e.target+'”':e.target)+' to the bot list';
      else if(e.action==='request_restore')txt=' asked for the removed account '+e.target+' to be restored';
      else if(e.action==='cancel_restore')txt=' took back the restore request for the account '+e.target;
      else if(e.action==='account_restored')txt=' restored the account '+e.target;
      else if(e.action==='account_removed')txt=' removed the account '+e.target+(e.body?' ('+e.body+')':'');else txt=' did '+e.action;
      if(e.action==='delete_message')h.append(tick('s'+e.id,{nick:e.target,text:e.body}),' ');
      h.append(tm,who,txt);row.append(h);
      if(e.action==='delete_messages'){ /* a mass deletion is ONE line; the texts are fetched only when you press the button (they can be long) */
        const sb=el('button','btn');sb.type='button';sb.textContent='Show messages';let box=null;
        sb.onclick=async()=>{if(box){box.hidden=!box.hidden;sb.textContent=box.hidden?'Show messages':'Hide messages';return}
          sb.disabled=true;box=el('div','delbox delmsgs');row.append(box);
          try{const r=await window.DoritoForum.logBody(e.id);box.textContent='';sb.textContent='Hide messages';
            const ls=String(r.body||'').split('\n').filter(Boolean);if(!ls.length)box.textContent='(empty)';
            else{const all=el('label','logall'),ac=el('input');ac.type='checkbox';all.append(ac,' Select all '+ls.length+' messages in this log');box.append(all);const cs=[];
              ls.forEach((ln,k)=>{const m=ln.match(/^\S+ \S+\s+([^:]+): ([\s\S]*)$/),info=m?{nick:m[1].trim(),text:m[2]}:{nick:'',text:ln},rw=el('label','logline'),c=tick('g'+e.id+'_'+k,info);cs.push(c);rw.append(c,' ',ln);box.append(rw)});
              ac.onchange=()=>cs.forEach(c=>{if(c.checked!==ac.checked){c.checked=ac.checked;c.onchange()}})}}
          catch(err){box.textContent=err.message||'Could not load the messages.';box.classList.add('bad');sb.textContent='Show messages'}sb.disabled=false};
        h.append(' ',sb)}
      if(e.action==='report_handled'||e.action==='offense_add'){const vb=el('button','btn');vb.type='button';vb.textContent='View report';
        vb.onclick=()=>{const all=t.kind==='all';launch({id:'report-'+e.topic_id+(all?'c':'a'),need:all?'creator':'admin',title:'Report #'+e.topic_id+' ('+(all?'Creator':'Admin')+' log tool)',label:'Report #'+e.topic_id,icon:all?'creatorIcon':'adminIcon',winclass:'delwin '+(all?'purplewin':'redwin'),
          address:'dorito.net://report/'+e.topic_id,w:640,h:520,tabs:[{label:'Report',template:'reportview',reportId:e.topic_id}]})};h.append(' ',vb)}
      if(e.action==='delete_topic'){
        if(e.kept){const sb=el('button','btn');sb.type='button';sb.textContent='Show thread';
          sb.onclick=()=>{const all=t.kind==='all'; /* the deleted topic opens in its own purple (creator log) or red (admin log) window */
            launch({id:'deleted-'+e.topic_id+(all?'c':'a'),need:all?'creator':'admin',title:e.topic_title+' ('+(all?'Creator':'Admin')+' log tool)',label:e.topic_title,icon:all?'creatorIcon':'adminIcon',winclass:'delwin '+(all?'purplewin':'redwin'),
              address:'dorito.net://deleted-topic/'+e.topic_id,w:640,h:520,tabs:[{label:'Deleted thread',template:'deletedtopic',topicId:e.topic_id}]})};
          h.append(' ',sb)}
        else{const gone=el('span','fdim');gone.textContent=' (copy no longer stored)';h.append(gone)}}
      if(e.body&&e.action!=='account_removed'&&e.action!=='request_removal'){const q=el('div','flogq');q.textContent=e.body;row.append(q)}return row};
    const load=async()=>{paint();picks.clear();paintSel();sayS('');list.textContent='Loading…';
      try{const r=await window.DoritoForum.log(kind,page);list.textContent='';
        if(!r.entries.length){list.textContent='Nothing logged yet.';return}
        r.entries.forEach(e=>list.append(line(e)));
        const p=el('div','fpager');if(page>1){const b1=el('button','btn');b1.type='button';b1.textContent='<';b1.onclick=()=>{page--;load()};p.append(b1)}
        if(page>1||r.more){const c=el('span');c.textContent='Page '+page;p.append(c)}
        if(r.more){const b2=el('button','btn');b2.type='button';b2.textContent='>';b2.onclick=()=>{page++;load()};p.append(b2)}if(p.childNodes.length)list.append(p)}
      catch(err){list.textContent='';const m=el('div','fsay bad');m.textContent=err.status===401?'Log in with an admin account first (Account program).':err.message||'Could not load the log.';list.append(m)}};
    rf.onclick=load;
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}load()};
    const ready=window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);load()},0)).catch(()=>{list.textContent='Could not load forum.js.'});
    return d},
  /* UPDATE LOG: the entries live in the database (table update_log; you edit them with edit_updates.py on the laptop). The newest entry is the biggest. If the
     server cannot be reached, the built-in text UPDATE_LOG at the top of this file is shown instead. Opening this window marks the newest entry as seen. */
  update:(t,x)=>{const d=el('div','page upd'),h=el('h2'),list=el('div','ulist');h.textContent='Update log';d.append(h,list);
    const showText=(s,cls)=>{const q=el('p',cls||'ue u4');q.textContent=s;list.append(q)};
    (UPDATE_LOG.trim()||'Nothing new right now.').split('\n').forEach(l=>showText(l));
    const day=c=>{const m=String(c).match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[3]+'/'+m[2]+'/'+m[1]:''};
    loadUpdates().then(r=>{if(!d.isConnected||!r||!r.entries||!r.entries.length)return;list.textContent='';
      r.entries.forEach((e,i)=>{const p=el('p','ue u'+Math.min(i,4)),dt=el('b','ud');dt.textContent=day(e.created)+': ';p.append(dt,e.text);
        if(i===0){const nw=el('span','unew');nw.textContent='NEW';p.append(' ',nw)}list.append(p)});
      try{localStorage.setItem('dorito-update-seen',r.latest||'')}catch(_){}}).catch(()=>{});
    return d},
  account:(t,x)=>{const d=el('div','sres media acct'),modes=el('div','acmodes'),bl=el('button','btn'),br=el('button','btn'),bh=el('button','btn'),how=howStored(),ib=el('button','btn'),cpb=el('button','btn'),cpf=el('form','acform accp'),c0=el('input'),c1=el('input'),c2=el('input'),cgo=el('button','btn'),lob=el('button','btn'),lof=el('form','acform accp'),l0=el('input'),lgo=el('button','btn'),lnote=el('div','acnote'),
      form=el('form','acform'),ui=el('input'),pi=el('input'),p2=el('input'),si=el('input'),ei=el('input'),xt=el('div','acxt'),extra=el('div','acextra'),go=el('button','btn'),
      stat=el('div','acstat'),note=el('div','acnote'),inbox=el('div','acin'),who=el('div','acwho'),out=el('button','btn');
    let mode='login',busy=false,howOpen=false,cpOpen=false,loOpen=false,coOpen=false;form.noValidate=true; /* our own messages, not the browser's pop-up bubbles */
    /* a password box with a Show / Hide button inside it */
    const pw=i=>{const w=el('div','acpw'),b=el('button','acshow');b.type='button';b.textContent='Show';b.setAttribute('aria-label','Show password');
      b.onclick=()=>{const hid=i.type==='password';i.type=hid?'text':'password';b.textContent=hid?'Hide':'Show';b.setAttribute('aria-label',hid?'Hide password':'Show password')};w.append(i,b);return w};
    ui.placeholder='Username';ui.maxLength=30;ui.autocomplete='username';ui.setAttribute('aria-label','Username');
    pi.type='password';pi.placeholder='Password';pi.maxLength=128;pi.setAttribute('aria-label','Password');
    p2.type='password';p2.placeholder='Repeat password';p2.maxLength=128;p2.autocomplete='new-password';p2.setAttribute('aria-label','Repeat password');
    si.type='password';si.placeholder='Super secret password';si.maxLength=128;si.autocomplete='off';si.setAttribute('aria-label','Super secret password (optional)');
    ei.type='email';ei.placeholder='Email (optional)';ei.maxLength=254;ei.autocomplete='email';ei.setAttribute('aria-label','Email (optional)');
    const w2=pw(p2),ws=pw(si);
    for(const[i,ph,au]of[[c0,'Current password','current-password'],[c1,'New password','new-password'],[c2,'Repeat new password','new-password']]){i.type='password';i.placeholder=ph;i.maxLength=128;i.autocomplete=au;i.setAttribute('aria-label',ph)}
    cgo.type='submit';cgo.textContent='Change password';cpb.type='button';cpb.textContent='Change password';cpf.noValidate=true;cpf.append(pw(c0),pw(c1),pw(c2),cgo);
    l0.type='password';l0.placeholder='Your password';l0.maxLength=128;l0.autocomplete='current-password';l0.setAttribute('aria-label','Your password');
    lgo.type='submit';lgo.textContent='Log out everywhere';lob.type='button';lnote.textContent='This logs out every device that is logged in to this account, including this one. Type your password to confirm.';lof.noValidate=true;lof.append(lnote,pw(l0),lgo);
    xt.textContent='Optional input fields to prove account ownership to me (dorito)';
    extra.append(xt,ws,ei);
    bl.type=br.type=bh.type=ib.type=out.type='button';go.type='submit';bl.textContent='Log in';br.textContent='Create account';bh.textContent='How is data stored';ib.textContent='How is data stored';out.textContent='Log out';how.hidden=true;
    note.textContent='DM: MisterGerbelle on Discord if you forgot your account and/or need help.';
    modes.append(bl,br,bh);form.append(ui,pw(pi),w2,extra,go);const cob=el('button','btn'),cop=el('div','accolor');cob.type='button';cob.textContent='Username color';cop.hidden=true;inbox.append(who,cpb,cob,out,lob,ib);d.append(modes,form,inbox,cpf,lof,cop,stat,note,how);x.view.classList.add('sv');
    const say=(m,bad)=>{stat.textContent=m||'';stat.classList.toggle('bad',!!bad)};
    /* one place decides what is visible: logged in or out, which tab, and whether the explanation is open */
    const view=()=>{if(!d.isConnected)return;const u=window.DoritoAuth?window.DoritoAuth.user():'',h=mode==='how';
      modes.hidden=!!u;form.hidden=note.hidden=!!u||h;inbox.hidden=!u;how.hidden=u?!howOpen:!h;ib.textContent=howOpen?'Hide explanation':'How is data stored';cpf.hidden=!u||!cpOpen;cpb.textContent=cpOpen?'Cancel password change':'Change password';lof.hidden=!u||!loOpen;lob.textContent=loOpen?'Cancel log out':'Log out all devices';
      cop.hidden=!u||!coOpen;cob.textContent=coOpen?'Close color picker':'Username color';
      if(u){who.textContent='';who.append('Logged in as ');const b=el('b');b.textContent=u;const c=window.DoritoAuth.color();if(c)b.style.color=c;who.append(b);say('')}};
    const setMode=m=>{mode=m;const reg=m==='register';bl.setAttribute('aria-pressed',String(m==='login'));br.setAttribute('aria-pressed',String(reg));bh.setAttribute('aria-pressed',String(m==='how'));w2.hidden=extra.hidden=!reg;
      pi.autocomplete=reg?'new-password':'current-password';go.textContent=reg?'Create account':'Log in';say('');view()};
    const paint=view;
    bl.onclick=()=>{setMode('login');ui.focus()};br.onclick=()=>{setMode('register');ui.focus()};bh.onclick=()=>setMode('how');ib.onclick=()=>{howOpen=!howOpen;view()};
    cob.onclick=()=>{coOpen=!coOpen;cpOpen=loOpen=false;c0.value=c1.value=c2.value=l0.value='';say('');if(coOpen)cop.replaceChildren(colorPanel());view()};
    cpb.onclick=()=>{cpOpen=!cpOpen;loOpen=false;coOpen=false;l0.value='';c0.value=c1.value=c2.value='';say('');view();if(cpOpen)c0.focus()};
    lob.onclick=()=>{loOpen=!loOpen;cpOpen=false;coOpen=false;c0.value=c1.value=c2.value=l0.value='';say('');view();if(loOpen)l0.focus()};
    lof.onsubmit=async e=>{e.preventDefault();if(busy)return;const a=l0.value;
      if(!a){say('Type your password to confirm.',true);return}
      busy=lgo.disabled=true;say('Logging out everywhere...');
      try{await window.DoritoAuth.logoutAll(a);LOG('Account',Q('logged out on all devices'));l0.value='';loOpen=cpOpen=howOpen=false;setMode('login');ui.value=pi.value=p2.value=si.value=ei.value='';say('Logged out on all devices, including this one.')}
      catch(err){say(err.message,true)}
      busy=lgo.disabled=false};
    cpf.onsubmit=async e=>{e.preventDefault();if(busy)return;const a=c0.value,b=c1.value;
      if(!a){say('Type your current password.',true);return}
      if(!b){say('Type a new password.',true);return}
      if(b!==c2.value){say('The two new passwords are not the same.',true);return}
      busy=cgo.disabled=true;say('Changing...');
      try{await window.DoritoAuth.changePassword(a,b);LOG('Account',Q('password changed'));c0.value=c1.value=c2.value='';cpOpen=false;view();say('Password changed. Your other devices were logged out.')}
      catch(err){say(err.message,true)}
      busy=cgo.disabled=false};
    form.onsubmit=async e=>{e.preventDefault();if(busy)return;const u=ui.value.trim(),p=pi.value,em=ei.value.trim();
      if(mode==='register'){
        if(!/^[A-Za-z0-9_-]{1,30}$/.test(u)){say('Username: 1-30 letters, numbers, _ or - (no spaces).',true);return}
        if(!p){say('Type a password.',true);return}
        if(p!==p2.value){say('The two passwords are not the same.',true);return}
        if(em&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){say('That email does not look right (or leave it empty).',true);return}}
      else if(!u||!p){say('Type your username and password.',true);return}
      busy=go.disabled=true;say(mode==='register'?'Creating account...':'Logging in...');
      try{await(mode==='register'?window.DoritoAuth.register(u,p,si.value,em):window.DoritoAuth.login(u,p));LOG('Account',Q((mode==='register'?'created ':'logged in as ')+u));pi.value=p2.value=si.value=ei.value=''}
      catch(err){say(err.message,true)}
      busy=go.disabled=false};
    out.onclick=async()=>{howOpen=false;cpOpen=false;loOpen=false;c0.value=c1.value=c2.value=l0.value='';await window.DoritoAuth.logout();LOG('Account',Q('logged out'));setMode('login');ui.value=pi.value=p2.value=si.value=ei.value='';say('Logged out.')};
    setMode('login');
    const onAuth=()=>{if(!d.isConnected){window.removeEventListener('dorito-auth',onAuth);return}paint()};
    const ready=window.DoritoAuth?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='auth.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
    ready.then(()=>setTimeout(async()=>{if(!d.isConnected)return;window.addEventListener('dorito-auth',onAuth);
      try{say('Checking...');await window.DoritoAuth.me();say('')}catch(err){say(err.message,true)}paint()},0)).catch(()=>say('Could not load auth.js - is it in the same folder as index.html?',true));
    return d},
  reset:(t,x)=>{const d=el('div','page'),h=el('h2'),p=el('p'),b=el('button','btn rbtn');
    h.textContent='Reset settings';p.textContent='Reset the websites saved cache; opened programs, program positions, tabs and window sizes';
    b.textContent='Reset?';b.type='button';
    b.onclick=()=>{if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent='Reset? confirm? LIKE REALLY SURE?';setTimeout(()=>{b.dataset.sure='';b.textContent='Reset?'},4000);return}
      restoring=true;clearTimeout(saveTimer);
      /* also log out of the account: end the session on the server (fire and forget) and forget the login on this device.
         The super secret token waiting in 'dorito-pending-token' (if any) is deliberately NOT touched: that would lose it. */
      try{const t=localStorage.getItem('dorito-auth-token');
        if(t)fetch((window.DoritoAuth?window.DoritoAuth.API:'https://api.dorito.net')+'/api/auth/logout',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json',Authorization:'Bearer '+t},body:'{}'}).catch(()=>{})}catch(e){}
      try{localStorage.removeItem(LAYOUT_KEY);localStorage.removeItem('dorito-icons-2');localStorage.removeItem('dorito-auth-token')}catch(e){}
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
const LAYOUT_VERSION=4;     /* CHANGE THIS NUMBER (2, 3, ...) after you change the default layout, so everybody's old saved layout is dropped and they see your new one */
const LAYOUT_KEY='dorito-layout';
if(/[?&]reset\b/.test(location.search)){try{localStorage.removeItem(LAYOUT_KEY);localStorage.removeItem('dorito-icons-2')}catch(e){}} /* index.html?reset wipes the saved layout */
const REMEMBER=SAVE_LAYOUT; /* icon positions follow the same switch */
let saved={};if(REMEMBER){try{saved=JSON.parse(localStorage.getItem('dorito-icons-2')||'{}')}catch(e){}}
const rows=Math.max(1,Math.floor((innerHeight-24)/ROW));
APPS.forEach((a,i)=>{
  if(a.hidden)return;
  const c=el('div','cell'),b=el('button','icon'+(a.id==='chat'?' hot':a.id==='reset'?' dred':(a.id==='forum'||a.id==='account')?' dlblue':''));b.type='button';b.innerHTML='<img alt=""><span></span>';
  b.firstChild.src=MEDIA[a.icon];b.lastChild.textContent=a.label||a.title;c.appendChild(b);c.dataset.app=a.id;
    if(a.id==='notify'){const bg=el('span','dmbadge');bg.hidden=true;bg.title='New things since you were gone';c.appendChild(bg)}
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
  if(a.need){c.style.display='none';c.dataset.need=a.id} /* admin programs stay hidden until the server says you may see them */
  box.appendChild(c);
});

/* the unread DM number on the chat icon: needs auth.js and chat.js, so load them here even when the chat window is closed */
(()=>{const lo=(g,f)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=f;sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});
  lo('DoritoAuth','auth.js').then(()=>lo('DoritoChat','chat.js')).then(()=>{window.addEventListener('dorito-auth',()=>{dmPoll();ntPoll()});setTimeout(dmPoll,1500);setTimeout(ntPoll,2200);setInterval(()=>{if(!document.hidden)dmPoll()},15000);setInterval(()=>{if(!document.hidden)ntPoll()},30000)}).catch(()=>{})})();

/* WHO MAY SEE WHAT: the Creator tools are for creator accounts, the Forum log for admins and creators. Everybody else
   (not logged in, or a normal account) does not see these icons and cannot open them. This only hides things -
   the server checks the account again on every single action, so hiding is for tidiness, not the lock. */
const mayOpen=a=>{if(!a.need)return true;const r=window.DoritoAuth?window.DoritoAuth.role():'';return a.need==='creator'?r==='creator':(r==='admin'||r==='creator')};
function applyRoles(){APPS.forEach(a=>{if(!a.need)return;const ok=mayOpen(a),c=document.querySelector('.cell[data-need="'+a.id+'"]');if(c)c.style.display=ok?'':'none';
  if(!ok&&wins[a.id]){const x=wins[a.id].querySelector('.x');if(x)x.click()}})}
window.addEventListener('dorito-auth',applyRoles);
(()=>{const go=()=>window.DoritoAuth.me().catch(()=>{}).then(applyRoles);
  if(window.DoritoAuth){go();return}
  const sc=document.createElement('script');sc.src='auth.js';sc.onload=go;document.head.appendChild(sc)})(); /* ask once at start-up who is logged in */

/* the update log from the server (forum.js talks to the API). Resolves with {entries, latest}. */
function loadUpdates(){return (window.DoritoForum?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='forum.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)})).then(()=>window.DoritoForum.updates())}
function front(w){document.querySelectorAll('.win').forEach(x=>x.classList.remove('top'));w.classList.add('top');w.style.zIndex=++z;saveSoon()}

function launch(a){
  if(!mayOpen(a))return;
  if(wins[a.id]){const o=wins[a.id];LOG('Focus',Q(a.title));if(o._dockTab&&wins.browser){front(wins.browser);o._dockTab.sel()}else front(o);return}
  LOG('Opening',Q(a.title));
  const w=el('div','win'+(a.winclass?' '+a.winclass:a.id==='reset'?' redwin':a.id==='update'?' orangewin':(a.id==='account'||a.id==='forum'||a.id==='dms'||a.id==='follows')?' bluewin':''));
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
    const BW=Math.min(innerWidth-12,Math.max(a.fmin||0,Math.round(a.fw*innerWidth))),BH=Math.min(innerHeight-12,Math.round((a.fh||a.fw)*innerHeight));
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

/* ===================== "HOW IS DATA STORED" explanation (Account window) =====================
   Plain language on purpose. If you change how accounts work (auth_api.py), keep this text true.   */
function howStored(){
  const root=el('div','achow');
  const sec=(title,...parts)=>{const h=el('h3');h.textContent=title;root.appendChild(h);parts.forEach(p=>{if(Array.isArray(p)){const ul=el('ul');p.forEach(t=>{const li=el('li');li.textContent=t;ul.appendChild(li)});root.appendChild(ul)}else{const e=el('p');e.textContent=p;root.appendChild(e)}})};
  sec('How is my password stored?','Your password is hashed, and only the hash goes into my database. The password itself is never saved. The site uses the scrypt method.');
  sec('What is hashing?','Think of a smoothie: it is easy to blend a banana into one, but impossible to turn the smoothie back into the banana. A hash is a smoothie made out of your password. When you log in, what you type is blended the same way and compared with the saved one.');
  if(window.crypto&&crypto.subtle){const box=el('div','achash'),lab=el('div'),inp=el('input'),out=el('div','achout');
    lab.textContent='Simplified hash previewer';inp.placeholder='Type something';inp.maxLength=60;inp.setAttribute('aria-label','Text to hash');out.textContent='(the hash shows up here)';
    inp.oninput=async()=>{if(!inp.value){out.textContent='(the hash shows up here)';return}
      const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(inp.value));out.textContent=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};
    const nt=el('div','acsmall');nt.textContent='If one letter is changed it regenerates the entire hash. It can not be reversed. Uses a simplified version of the SHA-256 scrambler method. Uses scrypt.';
    box.append(lab,inp,out,nt);root.appendChild(box)}
  return root;
}

/* ===================== SUPER SECRET TOKEN POPUP =====================
   auth.js fires 'dorito-recovery' when the server hands out a new super secret token (at sign-up, then every 30 days).
   The server keeps only a fingerprint, so THIS popup is the only time the token can be seen. It stays until the person
   confirms they saved it (and comes back after a refresh until they do).   */
function recoveryPopup(info){
  if(!info){try{info=JSON.parse(localStorage.getItem('dorito-pending-token')||'null')}catch(e){info=null}}
  if(!info||!info.t||document.querySelector('.rcover'))return;
  const ov=el('div','rcover'),bx=el('div','rcbox'),h=el('h2'),p=el('p'),tk=el('div','rctoken'),p2=el('p'),p3=el('p'),row=el('div','rcrow'),cp=el('button','btn'),dl=el('button','btn'),ok=el('button','btn rcok');
  ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  h.textContent='Your super secret token';
  p.textContent='This is a super secret token that is always valid. It is a token you may give me and I can compare it to a token in my database server. ';
  tk.textContent=info.t;
  p2.textContent='It is only shown ONCE. And a new one is generated every 30 days. Older ones are still valid.';
  p3.textContent='If you ever forget your super secret password, token and are unable to prove email ownership to that is provided to the account then I will have to refuse a password change and your account could pretty much be lost.\nI am a flexible person though but this is the principle behind it';
  p3.style.cssText='color:#ff4d4d;font-weight:bold;white-space:pre-line';
  cp.type=dl.type=ok.type='button';cp.textContent='Copy';dl.textContent='Download .txt';ok.textContent='I have backed it up';
  cp.onclick=async()=>{try{await navigator.clipboard.writeText(info.t);cp.textContent='Copied!'}catch(e){const r=document.createRange();r.selectNodeContents(tk);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);cp.textContent='Selected: press Ctrl+C'}setTimeout(()=>cp.textContent='Copy',2500)};
  const mask=n=>{n=String(n||'');return n.length>5?n.slice(0,3)+'*'.repeat(n.length-5)+n.slice(-2):n.slice(0,1)+'*'.repeat(Math.max(n.length-1,0))};
  dl.onclick=()=>{const b=new Blob(['Dorito super secret token\r\n\r\nAccount: '+mask(info.u)+'\r\nHanded out: '+(info.d||'')+'\r\nToken: '+info.t+'\r\n'],{type:'text/plain'}),a=document.createElement('a');
    a.href=URL.createObjectURL(b);a.download='dorito-super-secret-token.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};
  let sure=0,sureT;
  ok.onclick=()=>{if(!sure){sure=1;ok.textContent='DID YOU REALLY ???';sureT=setTimeout(()=>{sure=0;ok.textContent='I have backed it up'},8000);return}
    clearTimeout(sureT);try{localStorage.removeItem('dorito-pending-token')}catch(e){}ov.remove()};
  row.append(cp,dl);bx.append(h,p,p2,tk,p3,row,ok);ov.append(bx);document.body.appendChild(ov);ok.focus();
}
addEventListener('dorito-recovery',e=>recoveryPopup(e.detail));
setTimeout(()=>recoveryPopup(),600); /* a token that was handed out but never confirmed comes back after a refresh */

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
  if(!ok){APPS.filter(a=>a.open).forEach(launch);if(wins.forum)front(wins.forum);if(wins.browser)front(wins.browser);if(wins.update)front(wins.update)} /* nothing saved yet: open the programs marked open:true */
  restoring=false;saveNow();
  setInterval(saveNow,4000);addEventListener('pagehide',saveNow);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
}else APPS.filter(a=>a.open).forEach(launch); /* the Dorito OS Browser opens first */

/* every time the site loads: is the newest update log entry newer than the last one this browser has seen? Then show the Update Log window. */
loadUpdates().then(r=>{const l=r&&r.latest;if(!l)return;let seen='';try{seen=localStorage.getItem('dorito-update-seen')||''}catch(_){}
  if(l>seen){const a=APPS.find(v=>v.id==='update');if(a&&!wins.update)launch(a)}}).catch(()=>{});


/* ===================== COLOR PICKER (round wheel + brightness slider) =====================
   colorPanel(onSaved) -> a ready-made box: the wheel (hue = angle, saturation = distance from the middle), a Brightness slider
   underneath, a hex box (#rrggbb), a live preview, and Save / Reset buttons. Save sends the colour to the server through
   DoritoAuth.setColor, and from then on everybody sees your name in that colour. Too-dark colours are not possible (unreadable). */
function colorPanel(onSaved){
  const A=window.DoritoAuth,root=el('div','cpick'),cv=el('canvas','cwheel'),vrow=el('div','cvrow'),vl=el('span'),sl=el('input','cval'),hrow=el('div','cvrow'),hl=el('span'),hx=el('input','chex'),pv=el('div','cprev'),row=el('div','cbtns'),sv=el('button','btn'),rs=el('button','btn'),st=el('div','chstat');
  const S=168,R=S/2-4,VMIN=40;let h=190,s=.6,v=100;
  const hsv=(h,s,v)=>{v/=100;const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5),f(3),f(1)].map(x=>Math.round(x*255))};
  const hex=()=>'#'+hsv(h,s,v).map(x=>x.toString(16).padStart(2,'0')).join('');
  const fromHex=t=>{const m=/^#?([0-9a-f]{6})$/i.exec(t.trim());if(!m)return false;const n=parseInt(m[1],16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;
    h=d?(mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4)*60:h;s=mx?d/mx:0;v=Math.max(VMIN,Math.round(mx*100));return true};
  cv.width=cv.height=S;cv.setAttribute('aria-label','Color wheel');cv.style.touchAction='none';
  const draw=()=>{const g=cv.getContext('2d'),im=g.createImageData(S,S);
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){const dx=x-S/2+.5,dy=y-S/2+.5,r=Math.hypot(dx,dy),i=(y*S+x)*4;if(r>R+.5){im.data[i+3]=0;continue}
      const c=hsv((Math.atan2(dy,dx)*180/Math.PI+360)%360,Math.min(r/R,1),v);im.data[i]=c[0];im.data[i+1]=c[1];im.data[i+2]=c[2];im.data[i+3]=255}
    g.putImageData(im,0,0);const a=h*Math.PI/180,px=S/2+Math.cos(a)*s*R,py=S/2+Math.sin(a)*s*R;
    g.beginPath();g.arc(px,py,7,0,7);g.lineWidth=3;g.strokeStyle='#000';g.stroke();g.lineWidth=1.5;g.strokeStyle='#fff';g.stroke()};
  const paint=(fromText)=>{const c=hex();draw();sl.value=v;const top=hsv(h,s,100);sl.style.background='linear-gradient(90deg,#000,rgb('+top.join(',')+'))';if(!fromText)hx.value=c;pv.style.color=c;pv.textContent=(A&&A.user()?A.user().replace(/ \(Not the real dorito\)$/,''):'Your name')};
  const pick=e=>{const r=cv.getBoundingClientRect(),dx=(e.clientX-r.left)*S/r.width-S/2,dy=(e.clientY-r.top)*S/r.height-S/2;h=(Math.atan2(dy,dx)*180/Math.PI+360)%360;s=Math.min(Math.hypot(dx,dy)/R,1);paint()};
  let down=false;cv.onpointerdown=e=>{down=true;cv.setPointerCapture(e.pointerId);pick(e)};cv.onpointermove=e=>{if(down)pick(e)};cv.onpointerup=cv.onpointercancel=()=>{down=false};
  sl.type='range';sl.min=VMIN;sl.max=100;sl.setAttribute('aria-label','Brightness');sl.oninput=()=>{v=+sl.value;paint()};
  hx.maxLength=7;hx.spellcheck=false;hx.setAttribute('aria-label','Hex color');hx.oninput=()=>{if(fromHex(hx.value))paint(true)};
  vl.textContent='Brightness';hl.textContent='Hex';vrow.append(vl,sl);hrow.append(hl,hx);pv.className='cprev';
  sv.type=rs.type='button';sv.textContent='Save color';rs.textContent='Reset to normal';
  const say=(m,bad)=>{st.textContent=m||'';st.style.color='';st.classList.toggle('bad',!!bad)};
  const go=async c=>{sv.disabled=rs.disabled=true;say('Saving...');try{await A.setColor(c);if(!c){h=190;s=.6;v=100}paint();say('Saved.');if(c)st.style.color=c;else st.style.color='';if(onSaved)onSaved()}catch(err){say(err.message||'Could not save.',true)}sv.disabled=rs.disabled=false};
  sv.onclick=()=>go(hex());rs.onclick=()=>go('');
  row.append(sv,rs);const ctl=el('div','cctl');ctl.append(vrow,hrow,pv,row,st);root.append(cv,ctl);
  const cur=A&&A.color?A.color():'';if(!cur||!fromHex(cur)){h=190;s=.6;v=100}
  paint();return root}
