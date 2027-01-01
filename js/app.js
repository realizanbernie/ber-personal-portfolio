const $ = (selector, root=document) => root.querySelector(selector);
const app = $('#app');
const CATS = [...new Set(P.map(project => project.cat))];
// DEEP is defined in js/data.js and shared by the page scripts.
const initialParams = new URLSearchParams(location.search);
let filters = { q:initialParams.get('q')||'', c:initialParams.get('category')||'' };
const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const row = (heading, body, meta='') => `<div class="row"><b>${escapeHTML(heading)}</b><div>${body}</div>${meta ? `<small>${escapeHTML(meta)}</small>` : ''}</div>`;
const rows = items => items.map(item => row(...item.split('|'))).join('');
const projectList = items => items.length ? `<div class="project-grid">${items.map(project => `<a class="project-card" href="#project-${P.indexOf(project)}"><span class="project-card-kicker">${escapeHTML(project.cat)}</span><h3>${escapeHTML(project.n)}</h3><p>${escapeHTML(project.d)}</p><span class="project-tags">${(project.tags&&project.tags.length)?project.tags.map(tag=>`<span class="tag">${escapeHTML(tag)}</span>`).join(''):'<span class="tag tag-placeholder">Tech tags not provided yet</span>'}</span><span class="project-card-link">Explore project <span aria-hidden="true">↗</span></span></a>`).join('')}</div>` : '<p class="empty-state">No matching projects. Try another search or category.</p>';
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
const fieldValue = value => value ? escapeHTML(value) : '<span class="placeholder">Not provided yet.</span>';
function syncFilterURL(){const params=new URLSearchParams(location.search);filters.q?params.set('q',filters.q):params.delete('q');filters.c?params.set('category',filters.c):params.delete('category');const query=params.toString();history.replaceState(null,'',`${location.pathname}${query?'?'+query:''}${location.hash}`);}
const V = {
  home: () => `<section class="hero-console" aria-labelledby="hero-title">
    <div class="hero-console-copy">
      <p class="eyebrow">Independent tech explorer · Philippines</p>
      <h1 id="hero-title">I’m <span>BerEalIzan.</span></h1>
      <p class="hero-lede">I explore how software, networks, AI and hardware work together — then turn what I learn into practical experiments and systems.</p>
      <div class="hero-actions"><a class="btn primary" href="#projects">See projects</a><a class="btn subtle" href="#contact">Contact</a></div>
      <div class="hero-meta"><span><i></i> Independent technology exploration</span><span>NETWORKS / LINUX / AI / HARDWARE</span></div>
    </div>
    <div class="hero-console-art" aria-hidden="true"><div class="console-grid"></div><div class="console-orbit orbit-a"></div><div class="console-orbit orbit-b"></div><div class="console-chip"><span>BER</span><small>SYSTEMS LAB</small></div><span class="console-node node-a"></span><span class="console-node node-b"></span><span class="console-node node-c"></span><div class="console-readout"><span>FIELD NOTES</span><b>EXPLORE / TEST / LEARN</b></div></div>
  </section>
  <section class="home-section" aria-labelledby="featured-title">
    <div class="section-heading"><p class="eyebrow">Selected work</p><h2 id="featured-title">Projects worth exploring</h2><p>A selection drawn from the projects with existing notes in this portfolio. Details that have not been supplied are clearly marked.</p></div>
    ${projectList(featured)}
    <p class="section-more"><a class="text-link" href="#projects">Browse all ${P.length} listed projects ↗</a></p>
  </section>
  <section class="lab-preview" aria-labelledby="lab-preview-title">
    <div><p class="eyebrow">Experiment log</p><h2 id="lab-preview-title">Curiosity, documented.</h2><p>Questions, methods and observations belong beside the projects. The lab log will show verified experiments as they are documented.</p></div>
    <a class="btn subtle" href="#lab-log">View lab log</a>
  </section>`,

  about: () => H('About me', `<p>I'm BER, an independent technology enthusiast from the Philippines, born January 10, 2004. I explore Linux, networking, programming, AI, embedded computing and automation, and I like learning how the parts work together.</p><h2>Education</h2>${row('High school graduate','I briefly attended college (five days), then chose to learn independently through hands-on projects.')}<h2>How I learn and where I'm headed</h2><p>Curiosity, experiments, failure, troubleshooting and steady improvement. My direction is turning BER projects into practical tools that join these disciplines.</p>`),
  projects: () => H('Projects', `<p>Search and category filters can be shared through the page URL. Project status is intentionally hidden until verified.</p><div class="tools"><input id="q" type="search" placeholder="Search projects" aria-label="Search projects"><button id="clear" type="button">Clear filters</button></div><div class="chips" aria-label="Filter by category"><button data-c="">All (${P.length})</button>${CATS.map(category => `<button data-c="${escapeHTML(category)}">${escapeHTML(category)} (${P.filter(project => project.cat===category).length})</button>`).join('')}</div><p id="count" role="status" aria-live="polite"></p><div id="list"></div>`),
  expertise: () => H('Technical expertise', `<p>These are areas of study and use, not certified or expert ratings.</p>${rows(['Networking|MikroTik RouterOS, VLAN, PPPoE, RADIUS, FTTH, EPON/GPON concepts, multi-WAN, troubleshooting','Operating systems|Ubuntu, Linux, Termux, Armbian, Kali, ARM','Programming|Python, JavaScript, TypeScript, Node.js, React, FastAPI, Express','Databases|PostgreSQL, Prisma, Supabase','Infrastructure|Docker, Linux servers, SSH, Tailscale, Nginx','AI|Ollama, llama.cpp, local models, AI-assisted automation','Security|Nmap, discovery, firewall concepts, secure remote access, Linux security'])}`),
  experience: () => H('Experience', `<p>Self-directed technical practice, not employment. Outcomes and unfinished work will be added per item.</p>${rows(['Linux and Ubuntu|Installing and managing environments.','Orange Pi and Armbian|Single-board experiments.','Kali ARMHF|Setting up a security environment on ARM.','Local AI runtimes|Running models locally.','BER Local AI|Building a local assistant.','Tailscale|Remote networking between devices.','Monitoring agent|Python, distributed nodes.','Network discovery|Finding and mapping devices.','MikroTik and FTTH|Infrastructure planning.','BER LAN CHESS|Direct debugging.','App development|React, Node.js and Python.','Docker and PostgreSQL|Database-backed apps.'])}`),
  research: () => H('Research and ideas', ['Distributed computing|Idle small devices|Share work across nodes|Network overhead','Local AI infrastructure|Cloud dependence|Self-hosted models|Limited memory','ISP automation|Manual setup errors|Templated configuration|Safe rollback','Network management|Vendor lock-in|Open tooling|Device differences','Portable computing and ARM servers|Power and cost|Small ARM boards|Performance','Embedded electronics and wireless audio|Wired speakers|ESP8266 streaming|Keeping zones in sync','Solar-powered computing|Power interruptions|Solar and battery supply|Sizing capacity','Network caching|Repeated downloads|Local cache|Encrypted traffic limits caching','AI-assisted infrastructure|Slow diagnosis|AI suggestions with human approval|Wrong advice'].map(item => { const [name,problem,proposal,challenge]=item.split('|'); return row(name,`Problem: ${problem}. Proposal: ${proposal}. Challenge: ${challenge}. Next experiment: build a small test and record results.`,'Research'); }).join('')),
  journey: () => H('Development journey', `<p>November 2026 to January 2027: growing system architecture thinking, more hands-on Linux and terminal work, local AI experiments, distributed computing concepts, ISP platform architecture, debugging and project consolidation.</p><h2>What I am working to improve</h2><p>Programming fundamentals, networking depth, Linux administration, software architecture, testing, cybersecurity, documentation, finishing projects, communication and business development.</p>`),
  recognition: () => H('Recognition', `<p>Personal portfolio recognitions, not official awards or certifications.</p>${rows(['Systems Connector|Joining different technologies.','Independent Learner|Learning by self-direction.','Persistent Experimenter|Trying again after failure.','Infrastructure Explorer|Studying how networks and servers fit.','Creative Architecture|Designing system concepts.','Continuous Improvement|Refining skills and projects.'])}<p>My objective is to understand, connect and build systems that solve real problems.</p>`),
  'lab-log': () => H('Experiments / Lab Log', `<p>A record of dated questions, methods and observed results. No experiment entries have been supplied yet.</p>${LAB_LOG.length ? `<div class="lab-log-list">${LAB_LOG.map(entry => `<article class="lab-entry"><time>${escapeHTML(entry.date)}</time><h2>${escapeHTML(entry.question)}</h2><dl><dt>Method</dt><dd>${escapeHTML(entry.method)}</dd><dt>Result</dt><dd>${escapeHTML(entry.result)}</dd></dl></article>`).join('')}</div>` : '<div class="lab-empty"><span class="eyebrow">Awaiting verified notes</span><h2>First experiment not yet recorded</h2><p>Entries will be added when the date, question, method and result are available.</p><div class="lab-empty-fields"><span>Date <b>Not provided</b></span><span>Question <b>Not provided</b></span><span>Method <b>Not provided</b></span><span>Result <b>Not provided</b></span></div></div>'}`),
  contact: () => H('Contact', `<p>For technical discussions and project collaboration, use the contact details below.</p><div class="contact-links">${EMAIL ? `<a class="contact-card" href="mailto:${escapeHTML(EMAIL)}"><span>Email</span><strong>${escapeHTML(EMAIL)}</strong></a>` : ''}${Object.entries(LINKS).filter(([,url])=>url).map(([label,url])=>`<a class="contact-card" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(label)}</span><strong>Open profile ↗</strong></a>`).join('')}</div>`)
};
function filteredProjects() { return P.filter(project => (project.n+' '+project.d+' '+project.cat+' '+(project.tags||[]).join(' ')).toLowerCase().includes(filters.q.toLowerCase()) && (!filters.c || project.cat===filters.c)); }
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
    const note=DEEP[project.n],detail=PROJECT_DETAILS[project.n]||{};
    const placeholder='<span class="placeholder">Not provided yet — add verified project information.</span>';
    const screenshot=detail.screenshot? `<img class="project-screenshot" src="${escapeHTML(detail.screenshot)}" alt="Screenshot of ${escapeHTML(project.n)}">` : `<div class="screenshot-placeholder">Project screenshot not supplied yet</div>`;
    app.innerHTML=H(escapeHTML(project.n),`<a class="btn subtle" href="#projects">← Back to projects</a><p class="project-intro">${escapeHTML(project.d)}</p><p class="project-category">${escapeHTML(project.cat)}</p><div class="detail-sections"><section class="detail-section"><h2>Problem</h2><p>${fieldValue(detail.problem)}</p></section><section class="detail-section"><h2>What I built</h2><p>${fieldValue(detail.built)}</p></section><section class="detail-section"><h2>Existing project notes</h2><p>${escapeHTML(note?note[0]:project.d)}</p>${note?`<p>${escapeHTML(note[1])}</p>`:''}</section><section class="detail-section"><h2>Tools and technologies</h2>${detail.tools&&detail.tools.length?`<div class="project-tags">${detail.tools.map(tool=>`<span class="tag">${escapeHTML(tool)}</span>`).join('')}</div>`:placeholder}</section><section class="detail-section"><h2>What I learned</h2><p>${fieldValue(detail.learned)}</p></section><section class="detail-section"><h2>Next step</h2><p>${fieldValue(detail.nextStep)}</p></section><section class="detail-section"><h2>Screenshot</h2>${screenshot}</section><section class="detail-section"><h2>Repository</h2>${detail.repo?`<a href="${escapeHTML(detail.repo)}" target="_blank" rel="noopener noreferrer">Open project repository ↗</a>`:placeholder}</section></div>`);
  } else app.innerHTML=V[hash]?V[hash]():H('Page not found','<p><a href="#home">Go to the home page</a></p>');
  document.title=project?`${project.n} | BerEalIzan`:`${hash==='home'?'BerEalIzan':hash[0].toUpperCase()+hash.slice(1)} | BerEalIzan`;
  document.querySelectorAll('#site-nav a').forEach(link=>link.hash==='#'+(project?'projects':hash)?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current'));
  $('#site-nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded','false'); $('#menu').setAttribute('aria-label','Open navigation');
  if($('#q')) {
    $('#q').value=filters.q;
    $('#q').oninput=event=>{filters.q=event.target.value;syncFilterURL();drawProjects();};
    document.querySelectorAll('.chips button').forEach(button=>button.onclick=()=>{filters.c=button.dataset.c;syncFilterURL();drawProjects();});
    $('#clear').onclick=()=>{filters={q:'',c:''};syncFilterURL();$('#q').value='';drawProjects();};
    drawProjects();
  }
  document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',()=>{filters={q:'',c:link.dataset.category};syncFilterURL();}));
  if($('#copy')) $('#copy').onclick=()=>navigator.clipboard.writeText(EMAIL).then(()=>$('#ok').textContent='Copied',()=>$('#ok').textContent='Copy failed');
  if(hash==='home'){renderCarousel();initShowcase();}
  initReveal();
  app.focus({preventScroll:true}); window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
const nav=$('#site-nav');
nav.innerHTML=Object.keys(V).map(name=>`<a href="#${name}">${icon(iconPaths[name]||'M4 4h16v16H4z')}${name.replace(/-/g,' ').replace(/\b\w/g,char=>char.toUpperCase())}</a>`).join('');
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
