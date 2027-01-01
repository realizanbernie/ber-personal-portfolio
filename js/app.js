const $ = (selector, root=document) => root.querySelector(selector);
const app = $('#app');
const CATS = [...new Set(P.map(project => project.cat))];
// DEEP is defined in js/data.js and shared by the page scripts.
let filters = { q:'', c:'', s:'' };
const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const row = (heading, body, meta='') => `<div class="row"><b>${escapeHTML(heading)}</b><div>${body}</div>${meta ? `<small>${escapeHTML(meta)}</small>` : ''}</div>`;
const rows = items => items.map(item => row(...item.split('|'))).join('');
const projectList = items => items.length ? `<div class="grid">${items.map(project => `<a class="row" href="#project-${P.indexOf(project)}"><b>${escapeHTML(project.n)}</b><div>${escapeHTML(project.d)}</div><small>${escapeHTML(project.cat)}<br>${escapeHTML(project.status)}</small></a>`).join('')}</div>` : '<p>No matching projects. Try another word or press Clear filters.</p>';
const topicCards = [
  {title:'AI and intelligent systems',desc:'Running and integrating models.',cat:'AI and intelligent systems',art:'M12 3l2 6 6 3-6 2-2 7-2-7-6-2 6-3z'},
  {title:'Networking and telecommunications',desc:'Routing, fiber and ISP design.',cat:'Networking and telecommunications',art:'M5 12a10 10 0 0114 0M8 15a6 6 0 018 0M12 19h.01'},
  {title:'Software engineering',desc:'Web apps, programming and tools.',cat:'Software applications',art:'M8 7l-5 5 5 5M16 7l5 5-5 5'},
  {title:'Linux and infrastructure',desc:'Servers, operating systems and remote access.',cat:'Operating systems and tools',art:'M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01'},
  {title:'Cybersecurity and research',desc:'Authorized discovery and hardening.',cat:'Cybersecurity and research',art:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'},
  {title:'Hardware and distributed computing',desc:'Small boards and connected devices.',cat:'Hardware and distributed computing',art:'M7 7h10v10H7zM10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3'}
];
const featured = P.filter(project => Object.hasOwn(DEEP, project.n));
const carouselItems = [
  ...topicCards.map(topic => ({kind:'topic',title:topic.title,desc:topic.desc,art:topic.art,category:topic.cat})),
  ...featured.map(project => ({kind:'project',title:project.n,desc:project.d,art:'M4 7h16M7 4v6M17 4v6M5 20h14a2 2 0 002-2v-7H3v7a2 2 0 002 2z',project}))
];
const iconPaths = {
  home:'M3 11l9-8 9 8M5 10v10h14V10',about:'M12 12a4 4 0 100-8 4 4 0 000 8M4 21c0-4 4-6 8-6s8 2 8 6',
  projects:'M3 6h6l2 2h10v11H3z',expertise:'M4 17l6-5-6-5M12 19h8',experience:'M4 8h16v12H4zM9 8V4h6v4',
  research:'M9 3h6M10 3v6l-6 11h16l-6-11V3',journey:'M6 19a2 2 0 100-4 2 2 0 000 4M18 9a2 2 0 100-4 2 2 0 000 4M8 17h6a3 3 0 000-6h-4a3 3 0 010-6h6',
  recognition:'M12 14a6 6 0 100-12 6 6 0 000 12M8 13l-2 9 6-3 6 3-2-9',contact:'M3 6h18v13H3zM3 7l9 7 9-7'
};
const H = (title, content) => `<h1>${title}</h1>${content}`;
const V = {
  home: () => `<section class="showcase-hero" id="showcase-hero" aria-label="BerEalIzan introduction">
    <div class="showcase-copy">
      <p class="eyebrow">Independent technology exploration</p>
      <div class="showcase-slides" aria-live="polite">
        <article class="showcase-slide is-active"><span class="slide-index">01 / 03</span><h1>BerEalIzan<span class="hero-period">.</span></h1><h2>Explore systems. Build possibilities.</h2><p>Software, networking, AI, infrastructure and hardware — connected through practical experiments.</p></article>
        <article class="showcase-slide"><span class="slide-index">02 / 03</span><h1>Think in <em>systems.</em></h1><h2>Understand how technology connects.</h2><p>From Linux and routing to local AI and distributed devices, explore the architecture behind the tools.</p></article>
        <article class="showcase-slide"><span class="slide-index">03 / 03</span><h1>Build what comes <em>next.</em></h1><h2>Ideas become working projects.</h2><p>Follow the experiments, engineering decisions and ongoing development behind the BER projects.</p></article>
      </div>
      <div class="hero-actions"><a class="btn primary" href="#projects">Explore my projects</a><a class="btn subtle" href="#journey">Discover my journey</a><a class="btn subtle" href="#contact">Contact me</a></div>
      <div class="showcase-pagination" aria-label="Hero slides"><button type="button" data-slide="0" aria-label="Show slide 1" aria-current="true"></button><button type="button" data-slide="1" aria-label="Show slide 2"></button><button type="button" data-slide="2" aria-label="Show slide 3"></button></div>
    </div>
    <div class="showcase-art" aria-hidden="true"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-core"><span>BER</span><small>ENGINEERING<br/>EXPLORATION</small></div><i class="node node-one"></i><i class="node node-two"></i><i class="node node-three"></i><i class="node node-four"></i><svg class="art-caption-ring" viewBox="0 0 320 320" role="img" aria-label="Connect, explore and build"><defs><path id="ber-caption-circle" d="M 160,160 m -139,0 a 139,139 0 1,1 278,0 a 139,139 0 1,1 -278,0"/></defs><text><textPath href="#ber-caption-circle" startOffset="0%">CONNECT · EXPLORE · BUILD · CONNECT · EXPLORE · BUILD · </textPath></text></svg></div>
    <div class="hero-bottomline"><span>PHILIPPINES</span><span>INDEPENDENT TECHNOLOGY EXPLORATION</span><span>SCROLL TO EXPLORE ↓</span></div>
  </section>
  <section class="home-section">
    <div class="section-heading"><p class="eyebrow">Selected work</p><h2>Featured projects and topics</h2><p>Explore a selection of projects and technical areas. Select a card to open its details.</p></div>
    <section class="carousel-shell" id="feature-carousel" aria-label="Featured projects and topics carousel"><div class="carousel-track" id="carousel-track"></div></section>
    <div class="carousel-controls" aria-label="Carousel controls"><button id="carousel-prev" type="button" aria-label="Previous cards">←</button><button id="carousel-next" type="button" aria-label="Next cards">→</button></div>
  </section>
  <section class="home-section">
    <div class="section-heading"><p class="eyebrow">Explore disciplines</p><h2>Where ideas connect</h2><p>A cross-disciplinary view of the technologies and systems being explored.</p></div>
    <div class="grid topic-grid">${topicCards.map(topic => `<a class="row topic-tile" href="#projects" data-category="${escapeHTML(topic.cat)}">${icon(topic.art)}<b>${escapeHTML(topic.title)}</b><div>${escapeHTML(topic.desc)}</div><span class="tile-link">Explore area ↗</span></a>`).join('')}</div>
  </section>
  <section class="home-section">
    <div class="section-heading"><p class="eyebrow">In development</p><h2>Featured projects</h2></div>${projectList(featured)}
  </section>
  <section class="closing-panel"><p class="eyebrow">The approach</p><h2>Understand. Connect. Build.</h2><p>I don't just want to use technology. I want to understand how it works, discover how systems connect, and build solutions that make technology more accessible and useful.</p><a class="btn primary" href="#journey">Explore the journey</a></section>`,

  about: () => H('About me', `<p>I'm BER, an independent technology enthusiast from the Philippines, born January 10, 2004. I explore Linux, networking, programming, AI, embedded computing and automation, and I like learning how the parts work together.</p><h2>Education</h2>${row('High school graduate','I briefly attended college (five days), then chose to learn independently through hands-on projects.')}<h2>How I learn and where I'm headed</h2><p>Curiosity, experiments, failure, troubleshooting and steady improvement. My direction is turning BER projects into practical tools that join these disciplines.</p>`),
  projects: () => H('Projects', `<div class="tools"><input id="q" type="search" placeholder="Search projects" aria-label="Search projects"><select id="s" aria-label="Status"><option value="">All statuses</option>${['Completed','Working Prototype','In Development','Experimental','Research','Planned','Archived','Status not yet verified'].map(status => `<option>${status}</option>`).join('')}</select><button id="clear" type="button">Clear filters</button></div><div class="chips"><button data-c="">All (${P.length})</button>${CATS.map(category => `<button data-c="${escapeHTML(category)}">${escapeHTML(category)} (${P.filter(project => project.cat===category).length})</button>`).join('')}</div><p id="count" role="status" aria-live="polite"></p><div id="list"></div>`),
  expertise: () => H('Technical expertise', `<p>These are areas of study and use, not certified or expert ratings.</p>${rows(['Networking|MikroTik RouterOS, VLAN, PPPoE, RADIUS, FTTH, EPON/GPON concepts, multi-WAN, troubleshooting','Operating systems|Ubuntu, Linux, Termux, Armbian, Kali, ARM','Programming|Python, JavaScript, TypeScript, Node.js, React, FastAPI, Express','Databases|PostgreSQL, Prisma, Supabase','Infrastructure|Docker, Linux servers, SSH, Tailscale, Nginx','AI|Ollama, llama.cpp, local models, AI-assisted automation','Security|Nmap, discovery, firewall concepts, secure remote access, Linux security'])}`),
  experience: () => H('Experience', `<p>Self-directed technical practice, not employment. Outcomes and unfinished work will be added per item.</p>${rows(['Linux and Ubuntu|Installing and managing environments.','Orange Pi and Armbian|Single-board experiments.','Kali ARMHF|Setting up a security environment on ARM.','Local AI runtimes|Running models locally.','BER Local AI|Building a local assistant.','Tailscale|Remote networking between devices.','Monitoring agent|Python, distributed nodes.','Network discovery|Finding and mapping devices.','MikroTik and FTTH|Infrastructure planning.','BER LAN CHESS|Direct debugging.','App development|React, Node.js and Python.','Docker and PostgreSQL|Database-backed apps.'])}`),
  research: () => H('Research and ideas', ['Distributed computing|Idle small devices|Share work across nodes|Network overhead','Local AI infrastructure|Cloud dependence|Self-hosted models|Limited memory','ISP automation|Manual setup errors|Templated configuration|Safe rollback','Network management|Vendor lock-in|Open tooling|Device differences','Portable computing and ARM servers|Power and cost|Small ARM boards|Performance','Embedded electronics and wireless audio|Wired speakers|ESP8266 streaming|Keeping zones in sync','Solar-powered computing|Power interruptions|Solar and battery supply|Sizing capacity','Network caching|Repeated downloads|Local cache|Encrypted traffic limits caching','AI-assisted infrastructure|Slow diagnosis|AI suggestions with human approval|Wrong advice'].map(item => { const [name,problem,proposal,challenge]=item.split('|'); return row(name,`Problem: ${problem}. Proposal: ${proposal}. Challenge: ${challenge}. Next experiment: build a small test and record results.`,'Research'); }).join('')),
  journey: () => H('Development journey', `<p>November 2026 to January 2027: growing system architecture thinking, more hands-on Linux and terminal work, local AI experiments, distributed computing concepts, ISP platform architecture, debugging and project consolidation.</p><h2>What I am working to improve</h2><p>Programming fundamentals, networking depth, Linux administration, software architecture, testing, cybersecurity, documentation, finishing projects, communication and business development.</p>`),
  recognition: () => H('Recognition', `<p>Personal portfolio recognitions, not official awards or certifications.</p>${rows(['Systems Connector|Joining different technologies.','Independent Learner|Learning by self-direction.','Persistent Experimenter|Trying again after failure.','Infrastructure Explorer|Studying how networks and servers fit.','Creative Architecture|Designing system concepts.','Continuous Improvement|Refining skills and projects.'])}<p>My objective is to understand, connect and build systems that solve real problems.</p>`),
  contact: () => H('Contact', (EMAIL ? `<p><a href="mailto:${escapeHTML(EMAIL)}">${escapeHTML(EMAIL)}</a> <button id="copy" type="button">Copy email</button> <span id="ok" role="status"></span></p>` : '<p>Email: coming soon.</p>') + Object.entries(LINKS).map(([label,url]) => `<p>${url ? `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>` : `${escapeHTML(label)}: coming soon`}</p>`).join(''))
};
function filteredProjects() { return P.filter(project => (project.n+' '+project.d).toLowerCase().includes(filters.q.toLowerCase()) && (!filters.c || project.cat===filters.c) && (!filters.s || project.status===filters.s)); }
function drawProjects() { const results=filteredProjects(); $('#list').innerHTML=projectList(results); $('#count').textContent=`Showing ${results.length} of ${P.length} projects`; document.querySelectorAll('.chips button').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.c===filters.c))); }
function showPanel(item) {
  closePanel();
  let content='';
  if(item.kind==='topic') {
    const list=P.filter(project=>project.cat===item.category);
    content=`<p>${escapeHTML(item.desc)}</p><h3>Projects in this topic</h3>${projectList(list)}`;
  } else {
    const project=item.project, detail=DEEP[project.n];
    content=`<p>${escapeHTML(project.d)}</p>${row('Category and status',escapeHTML(project.cat+', '+project.status))}${detail ? row('Overview',escapeHTML(detail[0]))+row('Architecture and technologies',escapeHTML(detail[1])) : ''}${row('Challenges, progress and next steps','Not yet documented.')}${row('Repository, documentation and screenshots','Not yet published.')}<a class="btn primary" href="#project-${P.indexOf(project)}" data-panel-nav>Open project page</a>`;
  }
  const backdrop=document.createElement('div'); backdrop.className='panel-backdrop'; backdrop.id='detail-backdrop'; backdrop.innerHTML=`<section class="detail-panel" role="dialog" aria-modal="true" aria-labelledby="panel-title"><button class="panel-close" type="button" aria-label="Close details">×</button><p class="eyebrow">Explore</p><h2 id="panel-title">${escapeHTML(item.title)}</h2>${content}</section>`;
  document.body.append(backdrop); $('.panel-close',backdrop).focus();
  backdrop.addEventListener('click',event=>{ if(event.target===backdrop) closePanel(); });
  $('.panel-close',backdrop).addEventListener('click',closePanel);
  backdrop.addEventListener('keydown',event=>{ if(event.key==='Escape') closePanel(); });
  $('[data-panel-nav]',backdrop)?.addEventListener('click',closePanel);
}
function closePanel() { $('#detail-backdrop')?.remove(); }
function renderCarousel() {
  const track=$('#carousel-track'); if(!track) return;
  const cardsHTML=carouselItems.map((item,index)=>`<button class="carousel-card" type="button" data-card-index="${index}" aria-label="Open details for ${escapeHTML(item.title)}"><span class="art">${icon(item.art)}</span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.desc)}</small></button>`).join('');
  track.innerHTML=`<div class="carousel-group">${cardsHTML}</div><div class="carousel-group" aria-hidden="true">${cardsHTML.replaceAll(' type="button"',' type="button" tabindex="-1"')}</div>`;
  const shell=$('#feature-carousel'); let pointerStart=null, suppressClick=false, offset=0;
  const pause=()=>shell.classList.add('is-paused');
  const resume=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){track.style.transform='';shell.classList.remove('is-paused');}};
  const readOffset=()=>{const matrix=new DOMMatrixReadOnly(getComputedStyle(track).transform);return matrix.m41||0;};
  const moveBy=amount=>{pause();offset=readOffset()+amount;track.style.transform=`translateX(${offset}px)`;window.clearTimeout(track._resumeTimer);track._resumeTimer=window.setTimeout(resume,900);};
  $('#carousel-prev').onclick=()=>moveBy(306);
  $('#carousel-next').onclick=()=>moveBy(-306);
  shell.addEventListener('pointerdown',event=>{pause();shell.setPointerCapture?.(event.pointerId);offset=readOffset();pointerStart={x:event.clientX,y:event.clientY,id:event.pointerId,offset};suppressClick=false;});
  shell.addEventListener('pointermove',event=>{if(!pointerStart||event.pointerId!==pointerStart.id)return;const dx=event.clientX-pointerStart.x;if(Math.abs(dx)>5){track.style.transform=`translateX(${pointerStart.offset+dx}px)`;suppressClick=true;}});
  shell.addEventListener('pointerup',event=>{if(!pointerStart)return;const distance=Math.hypot(event.clientX-pointerStart.x,event.clientY-pointerStart.y);if(distance>9){offset=pointerStart.offset+(event.clientX-pointerStart.x);track.style.transform=`translateX(${offset}px)`;suppressClick=true;}pointerStart=null;window.clearTimeout(track._resumeTimer);track._resumeTimer=window.setTimeout(resume,1200);});
  shell.addEventListener('pointercancel',()=>{pointerStart=null;suppressClick=true;window.clearTimeout(track._resumeTimer);track._resumeTimer=window.setTimeout(resume,500);});
  shell.addEventListener('pointerleave',()=>{if(!pointerStart&&!shell.matches(':focus-within'))resume();});
  shell.addEventListener('focusout',()=>{window.setTimeout(()=>{if(!shell.matches(':hover')&&!shell.matches(':focus-within'))resume();},0);});
  shell.addEventListener('click',event=>{const card=event.target.closest('.carousel-card');if(!card)return;if(suppressClick){suppressClick=false;event.preventDefault();return;}showPanel(carouselItems[Number(card.dataset.cardIndex)]);});
  shell.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();moveBy(event.key==='ArrowRight'?-306:306);const cards=[...track.querySelectorAll('.carousel-group:first-child .carousel-card')];const current=cards.indexOf(document.activeElement);cards[Math.max(0,Math.min(cards.length-1,current+(event.key==='ArrowRight'?1:-1)))].focus();}});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)pause();
}

function initShowcase(){
  const hero=$('#showcase-hero');if(!hero)return;
  const slides=[...hero.querySelectorAll('.showcase-slide')],dots=[...hero.querySelectorAll('[data-slide]')];
  let active=0,timer=null;
  const show=index=>{
    active=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===active));
    dots.forEach((dot,i)=>{if(i===active)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
  };
  const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
  const start=()=>{stop();if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.hidden)timer=setInterval(()=>show(active+1),7200);};
  dots.forEach(dot=>dot.addEventListener('click',()=>{show(Number(dot.dataset.slide));start();}));
  hero.addEventListener('pointerenter',stop);hero.addEventListener('pointerleave',start);
  hero.addEventListener('focusin',stop);hero.addEventListener('focusout',()=>setTimeout(()=>{if(!hero.matches(':focus-within'))start();},0));
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  show(0);start();
}
function initReveal(){
  const items=app.querySelectorAll('.home-section,.section-heading,.row,.closing-panel,.showcase-hero');
  items.forEach((item,index)=>{item.classList.add('reveal-item');item.style.setProperty('--reveal-delay',Math.min(index%6,5)*65+'ms');});
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){items.forEach(item=>item.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
  }),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  items.forEach(item=>observer.observe(item));
}
function render() {
  closePanel();
  const hash=location.hash.slice(1)||'home'; const match=hash.match(/^project-(\d+)$/); const project=match&&P[Number(match[1])];
  if(project) {
    const detail=DEEP[project.n];
    app.innerHTML=H(escapeHTML(project.n),`<a class="btn subtle" href="#projects">Back to projects</a>${row('Overview',escapeHTML(detail?detail[0]:project.d),escapeHTML(project.cat+', '+project.status))}${detail?row('Architecture and technologies',escapeHTML(detail[1])):''}${row('Challenges, progress and next steps','Not yet documented.')}${row('Repository, documentation and screenshots','Not yet published.')}${Number(match[1])>0?`<a class="btn subtle" href="#project-${Number(match[1])-1}">Previous project</a>`:''}${Number(match[1])<P.length-1?`<a class="btn primary" href="#project-${Number(match[1])+1}">Next project</a>`:''}`);
  } else app.innerHTML=V[hash]?V[hash]():H('Page not found','<p><a href="#home">Go to the home page</a></p>');
  document.title=project?`${project.n} | BerEalIzan`:`${hash==='home'?'BerEalIzan':hash[0].toUpperCase()+hash.slice(1)} | BerEalIzan`;
  document.querySelectorAll('#site-nav a').forEach(link=>link.hash==='#'+(project?'projects':hash)?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current'));
  $('#site-nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded','false'); $('#menu').setAttribute('aria-label','Open navigation');
  if($('#q')) {
    $('#q').value=filters.q; $('#s').value=filters.s;
    $('#q').oninput=event=>{filters.q=event.target.value;drawProjects();}; $('#s').onchange=event=>{filters.s=event.target.value;drawProjects();};
    document.querySelectorAll('.chips button').forEach(button=>button.onclick=()=>{filters.c=button.dataset.c;drawProjects();});
    $('#clear').onclick=()=>{filters={q:'',c:'',s:''};$('#q').value='';$('#s').value='';drawProjects();}; drawProjects();
  }
  document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',()=>{filters={q:'',c:link.dataset.category,s:''};}));
  if($('#copy')) $('#copy').onclick=()=>navigator.clipboard.writeText(EMAIL).then(()=>$('#ok').textContent='Copied',()=>$('#ok').textContent='Copy failed');
  if(hash==='home'){renderCarousel();initShowcase();}
  initReveal();
  app.focus({preventScroll:true}); window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
const nav=$('#site-nav');
nav.innerHTML=Object.keys(V).map(name=>`<a href="#${name}">${icon(iconPaths[name])}${name[0].toUpperCase()+name.slice(1)}</a>`).join('');
$('#menu').innerHTML=icon('M4 6h16M4 12h16M4 18h16');
$('#menu').onclick=()=>{const open=nav.classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));$('#menu').setAttribute('aria-label',open?'Close navigation':'Open navigation');};
document.addEventListener('pointerdown',event=>{
  if(!nav.classList.contains('open'))return;
  if(nav.contains(event.target)||$('#menu').contains(event.target))return;
  nav.classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#menu').setAttribute('aria-label','Open navigation');
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&nav.classList.contains('open')){
    nav.classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#menu').setAttribute('aria-label','Open navigation');$('#menu').focus();
  }
});
$('#back-top').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
const root=document.documentElement,systemTheme=matchMedia('(prefers-color-scheme: light)');
let storedTheme=null;try{storedTheme=localStorage.getItem('berealizan-theme');}catch{}
function setTheme(light){root.classList.toggle('light',light);$('#theme').innerHTML=icon(light?'M20 14A8 8 0 1110 4a7 7 0 0010 10z':'M12 16a4 4 0 100-8 4 4 0 000 8M12 2v2M12 20v2M2 12h2M20 12h2');$('#theme').setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');}
setTheme(storedTheme===null?systemTheme.matches:storedTheme==='light');
systemTheme.addEventListener?.('change',event=>{if(storedTheme===null)setTheme(event.matches);});
$('#theme').onclick=()=>{const light=!root.classList.contains('light');setTheme(light);storedTheme=light?'light':'dark';try{localStorage.setItem('berealizan-theme',storedTheme);}catch{}};
$('#stars').innerHTML=Array.from({length:70},(_,index)=>`<i style="left:${(index*37)%100}%;top:${(index*61)%100}%;animation-delay:-${(index%9)*.37}s"></i>`).join('');

// Weather background: ask for location permission on page opening.
// If permission is declined or unavailable, use a device-time sky without blocking the portfolio.
const WEATHER={0:'clear',1:'clear',2:'cloudy',3:'cloudy',45:'fog',48:'fog',51:'rain',53:'rain',55:'rain',56:'rain',57:'rain',61:'rain',63:'rain',65:'rain',66:'rain',67:'rain',71:'snow',73:'snow',75:'snow',77:'snow',80:'rain',81:'rain',82:'rain',85:'snow',86:'snow',95:'thunderstorm',96:'thunderstorm',99:'thunderstorm'};
let weatherCoords=null,weatherRefresh=null;
function setSky(condition,isDay,localHour=new Date().getHours()) {
  const phase=(localHour>=5&&localHour<7)||(localHour>=17&&localHour<20)?'dusk':(isDay?'day':'night');
  document.body.dataset.weather=condition;document.body.dataset.phase=phase;
}
function weatherType(code){return WEATHER[code]||'cloudy';}
function fallbackSky(){
  const now=new Date();setSky('clear',now.getHours()>=6&&now.getHours()<18,now.getHours());
}
async function fetchWeather(){
  if(!weatherCoords)return;
  const {latitude,longitude}=weatherCoords;
  try{
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&current=weather_code,is_day&timezone=auto`;
    const response=await fetch(url,{headers:{Accept:'application/json'}});
    if(!response.ok)throw new Error('Weather service unavailable');
    const data=await response.json(),current=data.current;
    if(!current)throw new Error('Weather data unavailable');
    setSky(weatherType(current.weather_code),Boolean(current.is_day),Number(current.time.slice(11,13)));
  }catch(error){fallbackSky();}
}
function requestWeatherBackground(){
  fallbackSky();
  if(!navigator.geolocation)return;
  navigator.geolocation.getCurrentPosition(position=>{
    weatherCoords={latitude:position.coords.latitude,longitude:position.coords.longitude};
    fetchWeather();
    if(weatherRefresh)clearInterval(weatherRefresh);
    weatherRefresh=setInterval(fetchWeather,15*60*1000);
  },()=>fallbackSky(),{enableHighAccuracy:false,timeout:12000,maximumAge:300000});
}
requestWeatherBackground();
document.addEventListener('visibilitychange',()=>{
  document.body.classList.toggle('is-hidden',document.hidden);
  if(document.hidden&&weatherRefresh){clearInterval(weatherRefresh);weatherRefresh=null;}
  else if(!document.hidden&&weatherCoords){fetchWeather();weatherRefresh=setInterval(fetchWeather,15*60*1000);}
});
window.addEventListener('hashchange',render);render();
