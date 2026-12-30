{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const small=matchMedia('(max-width:820px)'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pic=(s,a,f)=>/\.mp4$/i.test(s)
 ?`<button class="clip" type="button" style="--r:${ratio(s)}" aria-label="Play or pause the video: ${esc(a)}"><video src="${esc(s)}" poster="${esc(still(s))}" muted loop playsinline preload="none"></video></button>`
 :`<button class="shot${cutout(s)?' cut':''}" type="button" style="--r:${ratio(s)}" aria-label="Enlarge photo: ${esc(a)}"><img${f?` style="object-position:${esc(f)}"`:''} src="${esc(s)}" alt="${esc(a)}" loading="lazy"></button>`;
const wall=(imgs,alt,wide,f)=>each(rows(imgs,small.matches?1.45:wide),r=>`<div class="row">${each(r,s=>pic(s,alt,f))}</div>`);
const tags=[...new Set(C.projects.flatMap(p=>p.tags||[]))];
const thumb=t=>{const p=C.projects.find(p=>(p.tags||[]).includes(t));return p&&p.images[0]?still(p.images[0]):''};
const used=new Set();const thumbFor=t=>{for(const p of C.projects)if((p.tags||[]).includes(t))for(const s of p.images){const u=still(s);if(!used.has(u)&&!cutout(u)){used.add(u);return u}}return thumb(t)};
$('#nm').textContent=P.name;document.title=P.name+' | '+P.title;
let sides=0;
const job=(p,i)=>{const side=p.layout==='side',solo=side&&p.images.length===1,flip=side&&sides++%2===1;
 const lg=orgLogo(p),meta=`<div class="by">${lg}<p class="meta"><b>${esc(p.org)}</b>${esc(p.role)}, <span class="nw">${esc(p.date)}</span></p></div>`;
 const fig=`<figure><div class="ph-rows" data-i="${i}">${wall(p.images,p.title,side?1.45:2.5,p.focus)}</div><figcaption>${esc(p.caption)}</figcaption></figure>`;
 const why=`<div><h4>The problem</h4><p>${esc(p.problem)}</p>${side?'':tools(p)}</div>`,did=`<div><h4>What ${/member/i.test(p.role)&&!/leader/i.test(p.role)||/^team of/i.test(p.role)||/team of 5/i.test(p.role)?'we':'I'} did</h4>${list(p.work)}</div>`;
 const res=`<div class="stat">${p.stat?`<div class="num">${esc(p.stat)}</div><p>${esc(p.statLabel)}</p>`:''}<p class="res" style="font-weight:400;font-size:inherit;max-width:none">${esc(p.result)}</p></div>`;
 const v=`style="${tint(p)}" data-i="${i}"`;
 return side?`<article class="job side${flip?' flip':''}${solo?' solo':''}" ${v}><div class="say stick"><h3>${esc(p.title)}</h3>${meta}${res}${why}${did}${tools(p)}</div>${fig}</article>`
 :`<article class="job wall" ${v}><div class="top"><h3>${esc(p.title)}</h3>${meta}</div>${fig}<div class="say">${why}${did}${res}</div></article>`};
const tools=p=>p.tools?`<p class="tools"><b>Tools and methods:</b> ${esc(p.tools)}</p>`:'';
const photo=e=>e.image?`<img src="${esc(e.image)}" alt="${esc(e.caption||e.org)}" loading="lazy"${e.focus?` style="object-position:${esc(e.focus)}"`:''}>`:'';
const certs=C.certificates.filter(c=>c.image);
$('#m').innerHTML=`
<div class="hero"><div class="stage"><h1>${each(P.name.split(' '),w=>`<span>${esc(w)}</span> `)}</h1><img class="me" src="${esc(P.heroPhoto)}" alt="${esc(P.heroCaption)}" fetchpriority="high"></div>
<div class="band"><p class="t">${esc(P.title)}<span>${esc(P.school)}</span></p><div class="in"><p>${esc(P.intro)}</p><p class="open">${esc(P.availability)}</p></div><div class="acts"><a class="btn" href="#work">See my work</a><a class="btn line" href="pdf/Abdullah_Elgebaly_Portfolio.pdf">Portfolio PDF</a></div></div></div>
<section class="grid" aria-label="Results"><div class="wrap slots">${each(C.figures,f=>`<div class="slot"><div class="num">${esc(f.value)}</div><p>${esc(f.label)}</p></div>`)}</div></section>
${places().length?`<section class="places" id="places"><h2 class="wrap">Where I have worked and trained</h2><div>${each(places(),e=>`<figure style="${tint(e)}"><div>${logo(e)}</div><figcaption><b>${esc(e.name)}</b>${esc(e.when)}</figcaption></figure>`)}</div></section>`:''}
${(C.strengths||[]).length?`<section class="fit wrap" id="fit"><h2>What I bring to your team</h2>${each(C.strengths,s=>`<a href="?focus=${encodeURIComponent(s.tag)}#work" data-t="${esc(s.tag)}"><img src="${esc(thumbFor(s.tag))}" alt="" loading="lazy"><h3>${esc(s.title)}</h3><p>${esc(s.proof)}</p><span class="go">See projects</span></a>`)}</section>`:''}
<section id="work"><div class="workhead"><h2>Selected work</h2><div class="tags" role="group" aria-label="Filter projects"><button type="button" aria-pressed="true" data-t="">All</button>${each(tags,t=>`<button type="button" aria-pressed="false" data-t="${esc(t)}">${esc(t)}</button>`)}</div></div>${each(C.projects,job)}</section>
<section id="cad" class="cad wrap"><div class="headline"><h2>Machine design models</h2><p>${esc(C.cadNote)}</p></div><div class="models">${each(C.cad,c=>`<figure>${pic(c.image,c.title)}<figcaption>${esc(c.title)}</figcaption></figure>`)}</div></section>
<section id="experience" class="exp"><div class="look" aria-hidden="true">${each(C.experience,(e,i)=>e.image?`<figure data-e="${i}">${photo(e)}<figcaption>${esc(e.caption)}</figcaption></figure>`:'')}</div><div class="roles"><h2>Experience</h2>${each(C.experience,(e,i)=>`<div class="role" data-e="${i}" style="${tint(e)}">${photo(e)}<div class="rh"><div><h3>${esc(e.role)}</h3><p class="w"><b>${esc(e.org)}</b><span>${esc(e.place)}</span><time>${esc(e.date)}</time></p></div>${logo(e)}</div>${list(e.points)}${e.smallPhoto?`<img class="mini" src="${esc(e.smallPhoto)}" alt="${esc(e.caption)}" loading="lazy">`:''}</div>`)}</div></section>
${(C.moments||[]).length?`<section class="strips" id="moments"><div class="wrap headline"><h2>Along the way</h2><div class="nudge"><button type="button" data-n="-1">Back</button><button type="button" data-n="1">More photos</button></div></div><div class="strip" tabindex="0" role="region" aria-label="Photos, scroll sideways">${each(C.moments,m=>`<figure style="--r:${ratio(m.image)}">${pic(m.image,m.title)}<figcaption>${esc(m.title)}</figcaption></figure>`)}</div></section>`:''}
<section id="skills"><div class="wrap know"><div><h2>Skills</h2>${each(C.skills,s=>`<div class="sk"><b>${esc(s.group)}</b><span>${esc(s.items.join(', '))}</span></div>`)}</div><div><h2>Education</h2>${each(C.education,s=>`<div class="deg">${s.logo?`<img src="${esc(s.logo)}" alt="${esc(s.org)} emblem">`:''}<div><h3>${esc(s.title)}</h3><p>${esc(s.org)}<br>${esc(s.date)}</p></div></div>`)}${each([...C.certificates,...C.volunteering],s=>`<div class="ed"><div><b>${esc(s.title)}</b><span>${esc(s.org)}, ${esc(s.date)}</span></div>${logo(s)}</div>`)}</div></div>
${certs.length?`<div class="certs">${each(small.matches?rows(certs,1.4,c=>c.image):[certs],r=>`<div class="row">${each(r,c=>pic(c.image,c.title+', certificate'))}</div>`)}</div>`:''}</section>
<footer id="contact"><img src="${esc(P.endPhoto||P.heroPhoto)}" alt="" loading="lazy"><div><h2>Let's talk</h2></div><div><a class="mail" href="mailto:${esc(P.email)}">${esc(P.email)}</a>${P.phone?`<br><a class="mail tel" href="tel:${esc(P.phone.replace(/[^+\d]/g,''))}">${esc(P.phone)}</a>`:''}<div class="acts"><a class="btn in" href="${esc(P.linkedin)}">${linkedin('#fff')}LinkedIn</a><a class="btn line" href="pdf/Abdullah_Elgebaly_CV.pdf">Download CV</a><a class="btn line" href="pdf/Abdullah_Elgebaly_Portfolio.pdf">Download portfolio</a></div></div></footer>`;

// the name is as big as its side of the opening allows, whatever it says
const h1=$('.hero h1');const fit=()=>{h1.style.fontSize='100px';const room=h1.clientWidth-(small.matches?2:1.6)*parseFloat(getComputedStyle(h1).paddingLeft),by=room/Math.max(...[...h1.children].map(k=>k.offsetWidth));
 h1.style.fontSize=100*(small.matches?by:Math.min(by,.88*$('.stage').clientHeight/h1.offsetHeight))+'px'};
fit();document.fonts?.ready.then(fit);addEventListener('resize',fit);
small.addEventListener('change',()=>location.reload());
// photos that are not listed in sizes.js get their shape when they load
document.addEventListener('load',e=>{const i=e.target;if(i.tagName==='IMG'&&!(window.SIZES||{})[i.getAttribute('src')]){const b=i.closest('.shot,.strip figure');if(b)for(const x of [b,b.closest('.strip figure')])x?.style.setProperty('--r',i.naturalWidth/i.naturalHeight)}},true);

const bar=$('.tags');
const show=(t,push)=>{if(!tags.includes(t))t='';for(const x of bar.children)x.setAttribute('aria-pressed',x.dataset.t===t);
 for(const j of $$('.job'))j.hidden=!!t&&!(C.projects[j.dataset.i].tags||[]).includes(t);
 if(push)try{history.replaceState(null,'',(t?'?focus='+encodeURIComponent(t):location.pathname)+'#work')}catch{}};
bar.onclick=e=>{const b=e.target.closest('button');if(b)show(b.dataset.t,true)};
show(new URLSearchParams(location.search).get('focus')||'');
if(location.hash)try{$(location.hash)?.scrollIntoView()}catch{}

const z=$('#zoom'),zi=$('img',z);let set=[],at=0;
const put=n=>{at=(n+set.length)%set.length;zi.src=set[at].src;zi.alt=set[at].alt;$('p',z).textContent=set[at].alt+(set.length>1?` (${at+1} of ${set.length})`:'');for(const b of $$('[data-d="1"],[data-d="-1"]',z))b.hidden=set.length<2};
$('#m').addEventListener('click',e=>{const a=e.target.closest('a[data-t]');if(a){e.preventDefault();show(a.dataset.t,true);return $('#work').scrollIntoView()}
 const v=e.target.closest('.clip');if(v){const x=v.firstElementChild;return x.paused?x.play():x.pause()}
 const n=e.target.closest('[data-n]');if(n){const s=$('.strip');return s.scrollBy({left:n.dataset.n*s.clientWidth*.7,behavior:calm?'auto':'smooth'})}
 const b=e.target.closest('.shot');if(!b)return;set=$$('.shot img',b.closest('.job,.models,.strip,.certs'));put(set.indexOf(b.firstElementChild));z.showModal()});
z.onclick=e=>{const b=e.target.closest('button');if(b&&+b.dataset.d)put(at+ +b.dataset.d);else if(b||e.target===z)z.close()};
z.onkeydown=e=>{if(e.key==='ArrowRight')put(at+1);if(e.key==='ArrowLeft')put(at-1)};

// a text column taller than the screen scrolls to its end before it holds still
const hold=()=>{for(const x of $$('.stick'))x.style.top=Math.min(60,innerHeight-x.offsetHeight)+'px'};hold();document.fonts?.ready.then(hold);addEventListener('resize',hold);
const links=$$('header nav a'),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.setAttribute('aria-current',a.hash==='#'+e.target.id))}),{rootMargin:'-30% 0px -65% 0px'});
for(const a of links)io.observe($(a.hash));
// the photo beside the experience list follows the job being read
const looks=$$('.look figure'),at1=i=>{const f=looks.filter(x=>+x.dataset.e<=i).pop()||looks[0];looks.forEach(x=>x.classList.toggle('on',x===f))};at1(0);
const jo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)at1(+e.target.dataset.e)}),{rootMargin:'-42% 0px -56% 0px'});for(const r of $$('.role'))jo.observe(r);
// clips play only while on screen
const vo=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(calm)return;e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.2});for(const v of $$('video'))vo.observe(v);
}
