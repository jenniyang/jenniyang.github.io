'use strict';
const $ = (s) => document.querySelector(s);
const html = (v) => String(v ?? '').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = (v) => {
  const raw=String(v??'');
  if (/^(https?:\/\/|mailto:)/i.test(raw)) return html(raw);
  if (/^(\/|assets\/)[^\s<>]*$/i.test(raw) && !raw.startsWith('//')) return html(raw);
  return '#';
};
const projectUrl = p => 'project.html?id='+encodeURIComponent(p.id);
const escClass = val => ['teal','lavender','green','blue'].includes(val)?val:'teal';
function tags(v){return (v||[]).map(t=>`<span class="tag">${html(t)}</span>`).join('')}
function header(profile,home){
  const prefix=home?'':'index.html';
  $('#header').innerHTML=`<div class="shell header-inner"><a class="brand" href="index.html" aria-label="${html(profile.name)} home">${profile.avatar?`<img class="avatar" src="${safeUrl(profile.avatar)}" alt="" width="40" height="40">`:`<span class="monogram">${html(profile.initials)}</span>`}<span>${html(profile.name)}</span></a>
  <button class="mobile-menu" type="button" aria-expanded="false" aria-controls="site-nav">Menu <span aria-hidden="true">☰</span></button>
  <nav id="site-nav" aria-label="Main navigation"><a href="${prefix}#about">About</a><a href="${prefix}#work">Work</a><a href="${prefix}#experience">Experience</a><a class="nav-contact" href="${prefix}#contact">Get in touch</a></nav></div>`;
  const btn=$('.mobile-menu');const nav=$('#site-nav');
  btn.addEventListener('click',()=>{const b=btn.getAttribute('aria-expanded')==='true';btn.setAttribute('aria-expanded',String(!b));nav.classList.toggle('open',!b)});
  nav.addEventListener('click',()=>{btn.setAttribute('aria-expanded','false');nav.classList.remove('open')});
}
function footer(profile){$('#footer').innerHTML=`<span>© ${new Date().getFullYear()} ${html(profile.name)}</span><a href="${safeUrl('mailto:'+profile.email)}">Email</a><a href="${safeUrl(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a><a class="back-top" href="#main">Back to top</a>`}
function sectionHead(title,body){return `<div class="section-head"><h2>${html(title)}</h2>${body?`<p>${html(body)}</p>`:''}</div>`}
function visual(p){
  const theme=escClass(p.theme);
  if(p.image) return `<div class="project-visual image-visual ${p.imageFit==='contain'?'fit-contain ':''}${theme}"><img src="${safeUrl(p.image)}" alt="${html(p.imageAlt||p.title+' project image')}" loading="lazy"></div>`;
  if(p.visual==='retrieval') return `<div class="project-visual teal" aria-label="Conceptual retrieval workflow"><div class="visual-inner retrieval-art"><div class="art-card record"><span class="art-caption">Structured record</span><div class="record-line"></div><div class="record-line short"></div><div class="record-line"></div><div class="record-highlight"><span></span><span></span></div><div class="record-line short"></div></div><div class="art-connector"><span></span></div><div class="retrieval-stack"><div class="art-card retrieval-mini"><span class="art-dot"></span><div><b>Relevant context</b><small>Section-aware retrieval</small></div></div><div class="art-card retrieval-mini"><span class="art-dot hollow"></span><div><b>AI response</b><small>Information support</small></div></div></div></div><div class="visual-note">Conceptual system diagram</div></div>`;
  if(p.visual==='research') return `<div class="project-visual lavender" aria-label="Conceptual model evaluation workflow"><div class="visual-inner research-art"><div class="scenario"><div class="scenario-shape square"></div><div class="scenario-shape circle"></div><div class="scenario-path"></div><span>Visual scenario</span></div><div class="research-lines"><i></i><i></i><i></i></div><div class="models"><span>ChatGPT</span><span>Claude</span><span>Gemini</span></div><div class="research-lines second"><i></i><i></i><i></i></div><div class="trial"><span class="trial-num">${html((p.metrics||[]).find(m=>m.label.toLowerCase()==="trials")?.value || "Trials")}</span><small>trials</small></div></div><div class="visual-note">Conceptual evaluation diagram</div></div>`;
  if(p.visual==='intervention') return `<div class="project-visual green" aria-label="Conceptual context-aware intervention workflow"><div class="visual-inner intervention-art"><div class="context-cards"><div class="art-card context-card"><span class="context-icon bars"><i></i><i></i><i></i></span><div><b>Browsing</b><small>Activity context</small></div></div><div class="art-card context-card"><span class="context-icon calendar">▦</span><div><b>Calendar</b><small>Commitment context</small></div></div></div><div class="art-connector"></div><div class="nudge"><div class="nudge-mark">✳</div><span>Personalized<br>intervention</span><div class="nudge-rule"></div><small>AI-assisted</small></div></div><div class="visual-note">Conceptual interaction flow</div></div>`;
  if(p.visual==='onboarding') return `<div class="project-visual blue" aria-label="Conceptual student onboarding workflow"><div class="visual-inner onboard-art"><div class="onboard-card"><span class="onboard-icon">.edu</span><b>Student entry</b><div class="mini-field"></div><div class="mini-button"></div></div><div class="art-connector"></div><div class="onboard-card middle"><span class="avatar-shape"></span><b>Profile</b><div class="mini-field"></div><div class="mini-field short"></div></div><div class="art-connector"></div><div class="onboard-card last"><span class="onboard-icon">✓</span><b>Ready</b><div class="mini-field"></div><div class="mini-button"></div></div></div><div class="visual-note">Conceptual onboarding flow</div></div>`;
  return `<div class="project-visual ${theme} simple-art"><span>${html(p.title)}</span><small>${html(p.category)}</small></div>`;
}
function zoom(src,label,inner){return `<a class="zoom-link" href="${safeUrl(src)}" target="_blank" rel="noopener noreferrer" aria-label="${html(label)} (open full-size image in a new tab)">${inner}<span class="zoom-hint" aria-hidden="true">View full size</span></a>`}
function gallery(p){return p.gallery?.length?`<section><h2>Inside the project</h2>${p.gallery.map(g=>`<figure class="gallery-item">${zoom(g.image,g.alt,`<img src="${safeUrl(g.image)}" alt="${html(g.alt)}" loading="lazy">`)}${g.caption?`<figcaption>${html(g.caption)}</figcaption>`:''}</figure>`).join('')}</section>`:''}
function projectCard(p){
 return `<article class="project-card"><a class="project-card-link" href="${projectUrl(p)}" aria-label="Read case study: ${html(p.title)}">${visual(p)}<div class="project-content"><p class="eyebrow">${html(p.category)}</p><h3>${html(p.title)}</h3><p class="project-description">${html(p.description)}</p><div class="tags">${tags(p.tags)}</div><div class="card-tail"><span>${html(p.organization)}</span><span class="case-link">View case study</span></div></div></a></article>`;
}
// Homepage sections, in display order. Reorder them here.
const homeSections=['about','work','experience','toolkit','contact'];
function layoutSections(){
  document.querySelectorAll('#main > .section').forEach(el=>el.remove());
  $('#hero').insertAdjacentHTML('afterend',homeSections.map(id=>`<section id="${id}" class="shell section${id==='contact'?' contact-section':''}"${id==='toolkit'?' aria-label="Technical toolkit and interests"':''}></section>`).join(''));
}
function home(data){
  layoutSections();
  const p=data.profile;
  const [school,...study]=p.education.split(' · ');
  $('#hero').innerHTML=`<div class="hero-copy"><div class="hero-meta"><span class="hero-meta-dot"></span><div><span>${html([school,p.graduation].filter(Boolean).join(" · "))}</span>${study.length?`<span>${html(study.join(" · "))}</span>`:""}</div></div><p class="hero-name">Hi, I’m ${html(p.name)}.</p><h1>${html(p.headline)}</h1><p class="hero-intro">${html(p.intro)}</p><div class="hero-actions"><a class="button primary" href="#work">Explore my work</a><a class="button secondary" href="${safeUrl(p.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></div></div><aside class="hero-aside"><figure class="portrait">${p.photo?`<div class="portrait-frame"><img src="${safeUrl(p.photo)}" alt="Portrait of ${html(p.name)}" width="717" height="1000"></div>`:''}<span class="chip chip-a"><i aria-hidden="true">✦</i>Cognitive science</span><span class="chip chip-b"><i aria-hidden="true">✦</i>AI engineering</span><span class="chip chip-c"><i aria-hidden="true">✦</i>Human–AI interaction</span><figcaption><p>${html(p.role)}</p><span>${html(p.location)}</span></figcaption></figure></aside>`;
  $('#work').innerHTML=sectionHead('Selected work','A collection of research, engineering, and interactive products.')+`<div class="project-grid">${data.projects.map(projectCard).join('')}</div>`;
  $('#experience').innerHTML=sectionHead('Experience','From empirical research to applied AI systems.')+`<div class="timeline">${data.experience.map(e=>`<article class="experience-row"><div class="experience-time">${html(e.period)}</div><div><h3>${html(e.role)}</h3><p class="organization">${html(e.organization)}</p><p>${html(e.description)}</p>${e.linkProject?`<a class="inline-link" href="${projectUrl({id:e.linkProject})}">Related project</a>`:''}</div></article>`).join('')}</div>`;
  $('#about').innerHTML=sectionHead('About me','')+`<div class="about-grid"><div class="about-main"><h3 class="about-statement">Understanding people.<br><em>Building better systems.</em></h3><p>${html(p.about)}</p><p>${html(p.personal)}</p><div class="interest-tags">${tags(p.interests)}</div></div><div class="principles"><h3>How I approach my work</h3>${p.principles.map(k=>`<div class="principle"><span class="principle-mark">✦</span><span>${html(k)}</span></div>`).join('')}</div></div>`;
  $('#toolkit').innerHTML=`<div class="skills-block"><h3>Technical toolkit</h3><div class="skill-grid">${data.skills.map(s=>`<div><h4>${html(s.group)}</h4><div class="tags">${tags(s.items)}</div></div>`).join('')}</div></div><div class="outside-block"><h3>Beyond technology</h3><div class="activity-grid">${data.activities.map(a=>`<article><h4>${html(a.title)}</h4><p>${html(a.description)}</p></article>`).join('')}</div></div>`;
  $('#contact').innerHTML=`<div class="contact-panel"><div><p class="eyebrow">Let's connect</p><h2>Have something<br>interesting in mind?</h2><p>I'm always happy to connect about AI, research, and opportunities to build thoughtful technology.</p></div><div class="contact-actions"><a class="button contact-button" href="${safeUrl('mailto:'+p.email)}">${html(p.email)}</a><a class="button contact-secondary" href="${safeUrl(p.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></div></div>`;
}
function detail(data){
 const id=new URLSearchParams(location.search).get('id');
 const p=data.projects.find(x=>x.id===id);
 if(!p){$('#project').innerHTML='<div class="not-found"><h1>Project not found</h1><p>Explore my other projects.</p><a class="button primary" href="index.html#work">View all work</a></div>';return}
 document.title=p.title+' | '+data.profile.name;
 document.querySelector('meta[name="description"]').setAttribute('content',p.description);
 const next=data.projects[(data.projects.indexOf(p)+1)%data.projects.length];
 $('#project').innerHTML=`<div class="detail-top"><a class="inline-link" href="index.html#work">All selected work</a><p class="eyebrow">${html(p.category)}</p><h1>${html(p.title)}</h1><p class="detail-deck">${html(p.description)}</p><div class="tags">${tags(p.tags)}</div></div>
 <div class="detail-hero">${p.image?zoom(p.image,p.imageAlt||p.title,visual(p)):visual(p)}</div>
 <p class="figure-caption">${html(p.note)}</p>
 <div class="detail-meta"><div><span>Organization</span><b>${html(p.organization)}</b></div><div><span>My role</span><b>${html(p.role)}</b></div><div><span>Timeline</span><b>${html(p.period)}</b></div></div>
 ${p.metrics.length?`<div class="metric-grid" style="--metric-count:${p.metrics.length}">${p.metrics.map(m=>`<div><strong>${html(m.value)}</strong><span>${html(m.label)}</span></div>`).join('')}</div>`:''}
 <div class="detail-body"><article><section><h2>The problem</h2><p>${html(p.problem)}</p></section><section><h2>My contribution</h2><p>${html(p.contribution)}</p></section>${gallery(p)}<section><h2>Approach & decisions</h2><div class="workflow">${p.workflow.map(w=>`<div>${html(w)}</div>`).join('')}</div>${p.decisions.map(d=>`<div class="decision"><h3>${html(d.title)}</h3><p>${html(d.body)}</p></div>`).join('')}</section><section><h2>Outcome & reflection</h2><p>${html(p.outcome)}</p></section><section class="next-steps"><h2>What I would explore next</h2><p>${html(p.next)}</p></section>${p.links.length?`<section><h2>Project links</h2>${p.links.map(l=>`<a class="button secondary" href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer">${html(l.label)}</a>`).join('')}</section>`:''}</article><aside class="detail-aside"><h3>Explore more work</h3>${data.projects.filter(x=>x.id!==p.id).map(x=>`<a href="${projectUrl(x)}"><span>${html(x.category)}</span><strong>${html(x.title)}</strong></a>`).join('')}</aside></div>
 <div class="detail-bottom"><a class="button secondary" href="index.html#work">Back to all work</a><a class="button primary" href="${projectUrl(next)}">Next: ${html(next.title)}</a></div>`;
}
async function init(){try{
 const res=await fetch('./content.json');if(!res.ok)throw new Error('Unable to load portfolio');
 const data=await res.json();const isHome=document.body.dataset.page==='home';
 header(data.profile,isHome);footer(data.profile);if(isHome)home(data);else detail(data);
 if(location.hash && isHome)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
 }catch(err){console.error(err);const el=$('.loading');if(el)el.textContent='The portfolio couldn’t be loaded. Please refresh the page.';}}
init();
