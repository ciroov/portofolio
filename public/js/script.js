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
var IC={terminal:'<path d="M4 17l6-6-6-6M12 19h8"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M16 4.500a3.500 3.500 0 010 7M22 20c0-3-2-5-4-5.500"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.700 3.600 3 8 3s8-1.300 8-3V5M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',pin:'<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',server:'<rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/><path d="M7 7h.01M7 17h.01"/>',layout:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 14h.01M15 14h.01"/>',git:'<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="9" r="2"/><path d="M6 8v8M18 11c0 4-6 2-12 5"/>',cloud:'<path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 18z"/>',github:'<path d="M9 19c-4 1-4-2-6-2m12 4v-3a3 3 0 00-1-2c3 0 6-2 6-5a5 5 0 00-1-3 4 4 0 000-3s-1 0-3 1a10 10 0 00-6 0C8 5 7 5 7 5a4 4 0 000 3 5 5 0 00-1 3c0 3 3 5 6 5a3 3 0 00-1 2v3"/>',telegram:'<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',whatsapp:'<path d="M3 21l1.6-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1-.5-2-1.500-2.500-2.500l1-1-1-2z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'};
var ico=function(n){return'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(IC[n]||IC.code)+'</svg>'};
/* socials */
var links=[["github","GitHub",S.github],["telegram","Telegram",S.telegram],["instagram","Instagram",S.instagram],["whatsapp","WhatsApp",S.whatsapp],["mail","Email",ok(S.email)?"mailto:"+S.email:""],["globe","Website",S.website]].filter(function(l){return ok(l[2])});
var hl=function(t){return esc(t).replace(/\{([^}]+)\}/g,"<em>$1</em>")};
var ext=function(u){return/^https?:/.test(u)?' target="_blank" rel="noopener noreferrer"':""};
/* sections */
var svc=on(C.services),skills=on(C.skills),projects=on(C.projects),exp=on(C.experience),tst=on(C.testimonials);
var secs=[["home","Home",1],["about","About",show("showAbout")],["skills","Skills",show("showSkills")||show("showServices")],["projects","Projects",show("showProjects")],["experience","Experience",show("showExperience")],["testimonials","Testimonials",show("showTestimonials")&&tst.length],["contact","Contact",show("showContact")]].filter(function(x){return x[2]});
var lbl=function(t,x){return'<div class="lbl"><span>'+t+"</span>"+(x||"")+"</div>"};
var bx=function(n){return'<span class="bx">'+ico(n)+"</span>"};
var nm=String(P.name||""),cut=Math.ceil(nm.length/2),html="";
/* hero */
var tech=skills.slice(0,5).map(function(x){return"'"+esc(x.name)+"'"});
var raw=["const "+esc(P.username||nm)+" = {","  role: '"+esc(P.profession)+"',","  focus: ['WhatsApp Bot', 'Telegram Bot', 'REST API'],","  location: '"+esc(P.location)+"',","  since: "+esc(P.started||"")+",","  mission: '"+esc(H.terminalMission||P.tagline)+"',","  tech: [","    "+tech.slice(0,3).join(", ")+",","    "+tech.slice(3).join(", "),"  ]","};","",'<span class="c">// '+esc(P.tagline)+"</span> <span class=\"cur\"></span>"];
var lines=raw.map(function(l,i){var t=l.replace(/^const/,'<span class="k">const</span>').replace(/'([^']*)'/g,'<span class="s">\'$1\'</span>');return'<span class="n">'+String(i+1).padStart(2,"0")+"</span>"+t}).join("\n");
var gl="";[-72,-48,-24,0,24,48,72].forEach(function(y){var r=Math.sqrt(9216-y*y);gl+='<ellipse cy="'+y+'" rx="'+r.toFixed(1)+'" ry="'+(r*.14).toFixed(1)+'"/>'});[28,58,84].forEach(function(r){gl+='<ellipse rx="'+r+'" ry="96"/>'});
var globe='<svg class="globe" viewBox="-110 -110 220 220" aria-hidden="true"><defs><radialGradient id="gg"><stop offset="55%" style="stop-color:#000;stop-opacity:0"/><stop offset="100%" style="stop-color:var(--accent);stop-opacity:.4"/></radialGradient></defs><circle r="100" fill="url(#gg)"/><g fill="none" stroke="var(--accent)" stroke-opacity=".4" stroke-width=".5"><circle r="96"/>'+gl+"</g></svg>";
html+='<section id="home" class="hero"><div class="rail"><i></i>'+links.slice(0,4).map(function(l){return'<a href="'+esc(l[2])+'"'+ext(l[2])+' aria-label="'+l[1]+'">'+ico(l[0])+"</a>"}).join("")+'</div><div class="wrap hg"><div class="hl"><div class="hello">'+esc(H.greeting||"< Hello, I'm />")+'</div><h1>'+esc(nm.slice(0,cut))+"<span>"+esc(nm.slice(cut))+'</span></h1><div class="role">'+esc(P.profession)+'</div><p class="d">'+esc(P.description)+'</p><div class="ctas">'+(show("showProjects")?'<a class="btn p" href="#projects">'+esc(H.ctaPrimary)+" →</a>":"")+(show("showContact")?'<a class="btn" href="#contact">'+esc(H.ctaSecondary)+"</a>":"")+"</div>"+(show("showAvailabilityBadge")&&ok(P.availabilityStatus)?'<div class="av">// '+esc(P.availabilityStatus)+"</div>":"")+'</div><div class="hr">'+globe+'<div class="term" role="img" aria-label="Code editor menampilkan profil developer"><div class="bar"><i></i><i></i><i></i><em>'+esc(P.username)+'@dev</em></div><pre>'+lines+"</pre></div></div></div></section>";
/* about */
if(show("showAbout")){var AB=C.about||{},yrs=new Date().getFullYear()-(+P.started||new Date().getFullYear());
var av=ok(AB.avatar)?'<img src="'+esc(AB.avatar)+'" alt="'+esc(nm)+'" loading="lazy">':"<b>"+esc(init)+"</b>";
html+='<section id="about"><div class="wrap rv">'+lbl("ABOUT ME")+'<div class="ab"><div class="avatar">'+av+'</div><div><h2>'+hl(AB.headline||"")+"</h2>"+(AB.paragraphs||[]).map(function(p){return'<p class="muted">'+esc(p)+"</p>"}).join("")+'<div class="stats">'+(AB.stats||[]).map(function(s){var v=s.number==="years"?yrs:s.number==="projects"?projects.length:s.number;return'<div class="st">'+bx(s.icon)+"<div><b>"+esc(v)+esc(s.suffix||"")+"</b><small>"+esc(s.label)+"</small></div></div>"}).join("")+"</div></div></div></div></section>"}
/* skills & services */
if(show("showSkills")||show("showServices"))html+='<section id="skills"><div class="wrap rv">'+lbl("SKILLS &amp; SERVICES")+(show("showServices")&&svc.length?'<div class="g6">'+svc.map(function(s){return'<div class="card">'+ico(s.icon)+"<h3>"+esc(s.name)+"</h3><p>"+esc(s.description)+"</p></div>"}).join("")+"</div>":"")+(show("showSkills")&&skills.length?'<div class="chips">'+skills.map(function(s){return"<span>"+esc(s.name)+"</span>"}).join("")+"</div>":"")+"</div></section>";
/* projects */
if(show("showProjects")&&projects.length)html+='<section id="projects"><div class="wrap rv">'+lbl("FEATURED PROJECTS",ok(S.github)?'<a href="'+esc(S.github)+'"'+ext(S.github)+">VIEW ALL PROJECTS →</a>":"")+'<div class="g3">'+projects.map(function(p){var u=ok(p.demoUrl)?p.demoUrl:p.githubUrl;
var th=ok(p.thumbnail)?'<img src="'+esc(p.thumbnail)+'" alt="Screenshot '+esc(p.name)+'" loading="lazy">':'<div class="shot"><div class="sb"><i></i><i></i><i></i><span>'+esc(p.category)+'</span></div><div class="sc"><b>'+esc(p.name)+"</b><small>"+esc(p.status||"")+"</small></div></div>";
return'<article class="card pj"><div class="thumb">'+th+(p.featured?'<span class="ft">FEATURED</span>':"")+'</div><div class="pb"><h3>'+esc(p.name)+"</h3><p>"+esc(p.description)+'</p><div class="pf"><div class="tags">'+(p.technologies||[]).map(function(t){return"<span>"+esc(t)+"</span>"}).join("")+"</div>"+(ok(u)?'<a class="go" href="'+esc(u)+'"'+ext(u)+' aria-label="View '+esc(p.name)+'">↗</a>':"")+"</div></div></article>"}).join("")+"</div></div></section>";
/* experience */
if(show("showExperience")&&exp.length)html+='<section id="experience"><div class="wrap rv">'+lbl("EXPERIENCE")+'<ol class="tl">'+exp.map(function(e){return'<li><span class="ey">'+esc(e.year)+'</span><i class="dot"></i><div class="em">'+bx(e.icon||"code")+"<div><h3>"+esc(e.title)+"</h3>"+(ok(e.subtitle)?"<small>"+esc(e.subtitle)+"</small>":"")+"</div></div><p>"+esc(e.description)+"</p></li>"}).join("")+"</ol></div></section>";
/* testimonials */
if(show("showTestimonials")&&tst.length)html+='<section id="testimonials"><div class="wrap rv">'+lbl("TESTIMONIALS")+'<div class="g3">'+tst.map(function(t){return'<figure class="card tq"><span class="qm">“</span><p>'+esc(t.text)+'</p><figcaption><span class="av2">'+esc((t.name||"?")[0])+"</span><div><b>"+esc(t.name)+"</b><small>"+esc(t.role||"")+"</small></div></figcaption></figure>"}).join("")+"</div></div></section>";
/* contact */
var mail=S.email||P.email;
if(show("showContact"))html+='<section id="contact"><div class="wrap rv">'+lbl("CONTACT")+'<div class="ct"><div><h2>'+esc(K.heading)+'</h2><p class="muted">'+esc(K.description)+'</p></div><ul class="ci">'+(ok(mail)?'<li><a href="mailto:'+esc(mail)+'">'+bx("mail")+"<span>"+esc(mail)+"</span></a></li>":"")+"<li>"+bx("pin")+"<span>"+esc(P.location)+"</span></li>"+(ok(P.availabilityStatus)?"<li>"+bx("clock")+"<span>"+esc(P.availabilityStatus)+"</span></li>":"")+"</ul>"+(ok(mail)?'<form id="cf" class="cf"><div class="r2"><input name="name" placeholder="Your Name" aria-label="Your Name" required><input name="email" type="email" placeholder="Your Email" aria-label="Your Email" required></div><select name="type" aria-label="Project Type">'+(K.projectTypes||["Other"]).map(function(t){return"<option>"+esc(t)+"</option>"}).join("")+'</select><textarea name="message" rows="4" placeholder="Tell me about your project..." aria-label="Message" required></textarea><button class="btn p" type="submit">SEND MESSAGE →</button></form>':"")+"</div></div></section>";
$("#app").innerHTML=html;
/* nav */
var logo=ok(W.logo)?'<img src="'+esc(W.logo)+'" alt="" width="28" height="28">':'<span class="logo-mark">'+esc(init)+"<i>_</i></span>";
$("#nav").innerHTML='<div class="wrap"><a href="#home" aria-label="Home">'+logo+'</a><nav aria-label="Main"><button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Toggle menu">☰</button><ul id="menu">'+secs.map(function(x){return'<li><a class="lk" href="#'+x[0]+'">'+x[1]+"</a></li>"}).join("")+"</ul></nav>"+(show("showContact")?'<a class="btn sm" href="#contact">Let\'s Talk ↗</a>':"<span></span>")+"</div>";
var burger=$(".burger"),menu=$("#menu");
burger.addEventListener("click",function(){var o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.textContent=o?"✕":"☰"});
menu.addEventListener("click",function(e){if(e.target.closest("a")){menu.classList.remove("open");burger.textContent="☰"}});
$("#loaderMark").textContent=init;
/* footer */
$("#footer").innerHTML='<div class="wrap fw"><div class="fl">'+logo+'<span>© '+esc(year)+" "+esc(nm)+". "+esc((P.copyright||{}).text||"All Rights Reserved.")+'<small>'+esc((C.footer||{}).credit||"")+'</small></span></div><nav class="fn" aria-label="Footer">'+secs.map(function(x){return'<a href="#'+x[0]+'">'+x[1]+"</a>"}).join("")+'</nav><div class="fs">'+links.map(function(l){return'<a href="'+esc(l[2])+'"'+ext(l[2])+' aria-label="'+l[1]+'">'+ico(l[0])+"</a>"}).join("")+(show("showBackToTop")?'<button id="top" class="top" aria-label="Back to top">↑</button>':"")+"</div></div>";
var tp=$("#top");if(tp)tp.addEventListener("click",function(){scrollTo({top:0})});
/* form -> mailto */
var f=$("#cf");if(f)f.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(f);location.href="mailto:"+mail+"?subject="+encodeURIComponent("["+d.get("type")+"] "+d.get("name"))+"&body="+encodeURIComponent(d.get("message")+"\n\n— "+d.get("name")+" ("+d.get("email")+")")});
/* active nav + reveal */
var lk=[].slice.call(document.querySelectorAll("#nav a.lk"));
if("IntersectionObserver"in window){
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)lk.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section").forEach(function(x){so.observe(x)});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}})},{threshold:.08});
document.querySelectorAll(".rv").forEach(function(el){ro.observe(el)})}
else document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")});
addEventListener("load",function(){setTimeout(function(){$("#loader").classList.add("done")},250)});
})();
