(function(){
"use strict";
var C=window.SITE_CONFIG;
if(!C){document.body.insertAdjacentHTML("afterbegin","<p style='padding:2rem'>config.js gagal dimuat.</p>");return;}
var P=C.personal||{},S=C.social||{},W=C.website||{},T=C.theme||{},D=C.display||{},H=C.hero||{},A=C.about||{},K=C.contact||{};
var $=function(s){return document.querySelector(s)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var ok=function(u){return typeof u==="string"&&u.trim()!==""};
var on=function(a){return(Array.isArray(a)?a:[]).filter(function(x){return x&&x.enabled!==false})};
var show=function(k){return D[k]!==false};
var year=P.copyright&&P.copyright.year&&P.copyright.year!=="auto"?P.copyright.year:new Date().getFullYear();
var init=P.profileInitial||(P.name||"X").slice(0,2).toUpperCase();
/* theme -> css variables */
var vars={"--primary":T.primaryColor,"--accent":T.accentColor,"--bg":T.backgroundColor,"--bg2":T.secondaryBackground,"--text":T.primaryText,"--muted":T.secondaryText,"--border":T.borderColor};
Object.keys(vars).forEach(function(k){if(vars[k])document.documentElement.style.setProperty(k,vars[k])});
/* seo */
document.documentElement.lang=W.language||"id";
document.title=W.seoTitle||W.websiteTitle||P.name;
function meta(sel,attr,val){if(!ok(val))return;var m=$(sel);if(!m){m=document.createElement("meta");var p=sel.match(/\[(\w+:?\w*)="([^"]+)"\]/);m.setAttribute(p[1],p[2]);document.head.appendChild(m)}m.setAttribute(attr,val)}
meta('meta[name="description"]',"content",W.seoDescription||W.websiteDescription);
meta('meta[property="og:title"]',"content",W.seoTitle||W.websiteTitle);
meta('meta[property="og:description"]',"content",W.seoDescription);
meta('meta[property="og:url"]',"content",W.websiteUrl);
meta('meta[property="og:image"]',"content",W.ogImage);
if(ok(W.favicon))$('link[rel="icon"]').href=W.favicon;
/* icons */
var IC={code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',server:'<rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/>',layout:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 14h.01M15 14h.01"/>',git:'<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="9" r="2"/><path d="M6 8v8M18 11c0 4-6 2-12 5"/>',cloud:'<path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 18z"/>',github:'<path d="M9 19c-4 1-4-2-6-2m12 4v-3a3 3 0 00-1-2c3 0 6-2 6-5a5 5 0 00-1-3 4 4 0 000-3s-1 0-3 1a10 10 0 00-6 0C8 5 7 5 7 5a4 4 0 000 3 5 5 0 00-1 3c0 3 3 5 6 5a3 3 0 00-1 2v3"/>',telegram:'<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',whatsapp:'<path d="M3 21l1.6-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1-.5-2-1.500-2.500-2.500l1-1-1-2z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'};
var ico=function(n){return'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(IC[n]||IC.code)+'</svg>'};
/* socials */
var links=[["github","GitHub",S.github],["telegram","Telegram",S.telegram],["instagram","Instagram",S.instagram],["whatsapp","WhatsApp",S.whatsapp],["mail","Email",ok(S.email)?"mailto:"+S.email:""],["globe","Website",S.website]].filter(function(l){return ok(l[2])});
var ext=function(u){return/^https?:/.test(u)?' target="_blank" rel="noopener noreferrer"':""};
/* sections */
var secs=[["home","Home",1],["about","About",show("showAbout")],["skills","Skills",show("showSkills")],["projects","Projects",show("showProjects")],["experience","Experience",show("showExperience")],["services","Services",show("showServices")],["contact","Contact",show("showContact")]].filter(function(s){return s[2]});
var skills=on(C.skills),projects=on(C.projects),exp=on(C.experience),ach=on(C.achievements),svc=on(C.services),tst=on(C.testimonials);
var html="";
/* hero */
var stack=skills.slice(0,5).map(function(s){return"'"+esc(s.name)+"'"}).join(", ");
var code=[["const "+esc(P.username||P.name)+" = {",1],["  role: '"+esc(P.profession)+"',",0],["  focus: ['WhatsApp Bot', 'Telegram Bot', 'REST API'],",0],["  location: '"+esc(P.location)+"',",0],["  since: "+esc(P.started||"")+",",0],["  stack: ["+stack+"],",0],["  mission: '"+esc(H.terminalMission||P.tagline)+"',",0],["};",0]];
var lines=code.map(function(l,i){var t=l[0].replace(/^(const)/,'<span class="k">$1</span>').replace(/'([^']*)'/g,'<span class="s">\'$1\'</span>');return'<span class="n">'+String(i+1).padStart(2,"0")+"</span>"+t}).join("\n")+'\n<span class="n">'+String(code.length+1).padStart(2,"0")+'</span><span class="c">// '+esc(P.tagline)+'</span> <span class="cur"></span>';
html+='<section id="home" class="hero"><div class="rail">'+links.slice(0,4).map(function(l){return'<a href="'+esc(l[2])+'"'+ext(l[2])+' aria-label="'+l[1]+'">'+ico(l[0]).replace('class="ic"','class="ic" style="margin:0"')+"</a>"}).join("")+'</div><div class="wrap"><div>'+
(show("showAvailabilityBadge")&&ok(P.availabilityStatus)?'<div class="hello badge"><i></i>'+esc(P.availabilityStatus)+"</div>":'<div class="hello">&lt; Hello, I\'m /&gt;</div>')+
'<h1><span>'+esc(P.name)+'</span></h1><div class="role">'+esc(P.profession)+'</div><p class="head">'+esc(H.heading)+'</p><p class="d">'+esc(P.description)+'</p><div class="ctas">'+(show("showProjects")?'<a class="btn p" href="#projects">'+esc(H.ctaPrimary||"Explore Projects")+' →</a>':"")+(show("showContact")?'<a class="btn" href="#contact">'+esc(H.ctaSecondary||"Contact Me")+"</a>":"")+'</div><div class="loc">// '+esc(P.location)+'</div></div>'+
'<div class="term" role="img" aria-label="Code editor menampilkan profil developer"><div class="bar"><i></i><i></i><i></i><em>'+esc(P.username)+'@dev</em></div><pre>'+lines+"</pre></div></div></section>";
/* about */
if(show("showAbout")){html+='<section id="about"><div class="wrap about rv"><div class="avatar" aria-hidden="true"><b>'+esc(init)+'</b></div><div><span class="lbl">ABOUT ME</span><h2>'+esc(A.title||"About Me")+"</h2>"+(A.paragraphs||[]).map(function(p){return"<p>"+esc(p)+"</p>"}).join("")+
'<dl class="info"><div><dt>Name</dt><dd>'+esc(P.name)+"</dd></div><div><dt>Role</dt><dd>"+esc(P.profession)+"</dd></div><div><dt>Location</dt><dd>"+esc(P.location)+"</dd></div>"+(ok(P.started)?"<div><dt>Started</dt><dd>"+esc(P.started)+"</dd></div>":"")+"</dl>"+
(show("showAchievements")&&ach.length?'<div class="ach" style="margin-top:2rem">'+ach.map(function(a){return'<div><div class="big"><span data-count="'+esc(a.number)+'">'+esc(a.number)+"</span>"+esc(a.suffix||"")+'</div><div style="font-weight:500">'+esc(a.title)+'</div></div><p class="quote" style="max-width:28ch">'+esc(a.description)+"</p>"}).join("")+"</div>":"")+"</div></div></section>"}
/* skills */
if(show("showSkills")&&skills.length)html+='<section id="skills"><div class="wrap rv"><span class="lbl">SKILLS &amp; TECHNOLOGIES</span><div class="grid g5">'+skills.map(function(s){return'<div class="card">'+ico(s.icon)+"<h3>"+esc(s.name)+"</h3><small>"+esc(s.category)+"</small></div>"}).join("")+"</div></div></section>";
/* projects */
if(show("showProjects")&&projects.length)html+='<section id="projects"><div class="wrap rv"><span class="lbl">FEATURED PROJECTS</span><div class="grid g3">'+projects.map(function(p){var th=ok(p.thumbnail)?'<img src="'+esc(p.thumbnail)+'" alt="Thumbnail '+esc(p.name)+'" loading="lazy">':"<b>"+esc(p.name.split(/\s+/).map(function(w){return w[0]}).join("").slice(0,3).toUpperCase())+"</b>";
return'<article class="card"><div class="thumb'+(ok(p.thumbnail)?"":" gen")+'">'+th+(ok(p.status)?'<span class="st">'+esc(p.status)+"</span>":"")+'</div><span class="cat">'+esc(p.category)+"</span><h3>"+esc(p.name)+"</h3><p>"+esc(p.description)+'</p><div class="tags">'+(p.technologies||[]).map(function(t){return"<span>"+esc(t)+"</span>"}).join("")+'</div><div class="pl">'+(ok(p.demoUrl)?'<a class="btn sm" href="'+esc(p.demoUrl)+'"'+ext(p.demoUrl)+">View Project</a>":"")+(ok(p.githubUrl)?'<a class="btn sm" href="'+esc(p.githubUrl)+'"'+ext(p.githubUrl)+">GitHub</a>":"")+"</div></article>"}).join("")+"</div></div></section>";
/* experience */
if(show("showExperience")&&exp.length)html+='<section id="experience"><div class="wrap rv"><span class="lbl">EXPERIENCE</span><ol class="tl">'+exp.map(function(e){return'<li><span class="y">'+esc(e.year)+"</span><h3>"+esc(e.title)+"</h3><p>"+esc(e.description)+"</p></li>"}).join("")+"</ol></div></section>";
/* services */
if(show("showServices")&&svc.length)html+='<section id="services"><div class="wrap rv"><span class="lbl">SERVICES</span><div class="grid g3">'+svc.map(function(s){return'<div class="card">'+ico(s.icon)+"<h3>"+esc(s.name)+"</h3><p>"+esc(s.description)+"</p></div>"}).join("")+"</div></div></section>";
/* testimonials */
if(show("showTestimonials")&&tst.length)html+='<section id="testimonials"><div class="wrap rv"><span class="lbl">TESTIMONIALS</span><div class="grid g3">'+tst.map(function(t){return'<div class="card quote">“'+esc(t.text)+"”<b>"+esc(t.name)+'</b><small>'+esc(t.role||"")+"</small></div>"}).join("")+"</div></div></section>";
/* contact */
if(show("showContact"))html+='<section id="contact"><div class="wrap contact rv"><div><span class="lbl">CONTACT</span><h2>'+esc(K.heading)+'</h2><p class="muted">'+esc(K.description)+'</p></div><div class="cl">'+links.map(function(l){return'<a href="'+esc(l[2])+'"'+ext(l[2])+">"+ico(l[0])+"<span>"+(l[0]==="mail"?esc(S.email):l[1])+"</span></a>"}).join("")+"</div></div></section>";
$("#app").innerHTML=html;
/* nav */
var logo=ok(W.logo)?'<img src="'+esc(W.logo)+'" alt="" width="28" height="28">':'<span class="logo-mark">'+esc(init)+"<i>_</i></span>";
$("#nav").innerHTML='<div class="wrap"><a href="#home" aria-label="Home" style="display:flex;gap:.7rem;align-items:center">'+logo+'<span class="mono" style="font-size:.85rem">'+esc(P.name)+'</span></a><nav aria-label="Main"><button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Toggle menu">☰</button><ul id="menu">'+secs.map(function(s){return'<li><a class="lk" href="#'+s[0]+'">'+s[1]+"</a></li>"}).join("")+"</ul></nav>"+(show("showContact")?'<a class="btn sm" href="#contact">Let\'s Talk</a>':"")+"</div>";
var burger=$(".burger"),menu=$("#menu");
burger.addEventListener("click",function(){var o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.textContent=o?"✕":"☰"});
menu.addEventListener("click",function(e){if(e.target.closest("a")){menu.classList.remove("open");burger.textContent="☰"}});
$("#loaderMark").textContent=init;
/* footer */
$("#footer").innerHTML='<div class="wrap"><div><strong style="color:var(--text)">'+esc(P.name)+"</strong><br>"+esc((C.footer||{}).credit||"")+"</div><div>© "+esc(year)+" "+esc(P.name)+". "+esc((P.copyright||{}).text||"All Rights Reserved.")+"</div></div>";
/* back to top */
var top=$("#top");
if(show("showBackToTop")){addEventListener("scroll",function(){top.hidden=scrollY<600},{passive:true});top.addEventListener("click",function(){scrollTo({top:0})})}
/* active nav + reveal + counters */
var lk=[].slice.call(document.querySelectorAll("a.lk"));
if("IntersectionObserver"in window){
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)lk.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section").forEach(function(s){so.observe(s)});
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add("in");ro.unobserve(e.target);
e.target.querySelectorAll("[data-count]").forEach(function(n){var to=+n.dataset.count;if(reduce||!to)return;var t0=performance.now();(function f(t){var p=Math.min((t-t0)/1200,1);n.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(el){ro.observe(el)})}
else document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")});
addEventListener("load",function(){setTimeout(function(){$("#loader").classList.add("done")},250)});
})();
