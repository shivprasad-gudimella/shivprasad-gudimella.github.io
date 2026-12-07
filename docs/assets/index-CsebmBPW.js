(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function a(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(r){if(r.ep)return;r.ep=!0;const i=a(r);fetch(r.href,i)}})();const W={hero:{name:"Shivprasad Gudimella",subtitle:"I find the weak points in applications before attackers do.",roleNote:"Final-year Cybersecurity Engineering · University of Mumbai"},patch:{summary:"One of three hosts is communicating outside its expected baseline. Compare the sample logs, then make a containment decision.",statusUnpatched:"Investigation open",statusPatched:"Incident contained"},projects:[{id:"web-vuln-scanner",index:"01",title:"OBSCURE · Web Vulnerability Scanner",artifactLabel:"3D scanning ring",shortDesc:"Enterprise-grade vulnerability scanner built for Indian SMBs.",description:"Designed and engineered an automated web application security scanner tailored for Indian small and medium businesses. Performs reconnaissance, header and TLS posture checks, injection surface probing, and prioritized remediation reporting without enterprise licensing overhead. The desktop interface includes live logs, session history, and PDF and JSON reports. Findings combine NVD/CVE enrichment with India-focused compliance mapping.",stack:["Python","OWASP Top 10","Automated Recon","Remediation Reporting"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/OBSCURE"}]},{id:"stocksage",index:"02",title:"StockSage",artifactLabel:"3D ascending signal lattice",shortDesc:"Full-stack Indian stock screening and forecasting platform combining technical indicators, ML models (MLP/XGBoost/LSTM), and LLM-generated financial summaries.",description:"Full-stack Indian equity screening and forecasting platform uniting classical technical indicators with multi-model ML forecasting (MLP, XGBoost, LSTM) and LLM-generated financial summaries. Built with a Django REST backend, PostgreSQL persistence, and a React frontend.",stack:["Django","PostgreSQL","React","MLP / XGBoost / LSTM","LLM Summaries"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/StockSage"}]},{id:"openwhoop",index:"03",title:"OpenWhoop",shortDesc:"Bluetooth protocol research on wearable devices.",description:"Analyzed Bluetooth Low Energy packet streams from WHOOP 4.0 and Fireblott devices and reconstructed how the devices encode their data.",stack:["Bluetooth Low Energy","Protocol analysis"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/OpenWhoop"}]}],experience:[{id:"airzac",org:"Airzac Ltd.",role:"Cybersecurity intern · Feb–Jul 2025",detail:"Conducted hands-on vulnerability assessments, attack-surface mapping, and security hardening across production web applications. Used Burp Suite for manual and automated DAST, documented evidence for remediation, and contributed to assessments of AI and chatbot applications."},{id:"learnsmasher",org:"LearnSmasher EduTech LLP",role:"Cybersecurity intern · Jan–Feb 2024",detail:"Developed Python utilities for hashing, password-strength analysis, and network reconnaissance with Nmap."},{id:"simulations",org:"Deloitte Australia & Mastercard",role:"Virtual job simulations",detail:"Completed structured cyber threat analysis, phishing defense, and incident response simulations modeled on enterprise security teams."}],notebooks:[{category:"Disclosures",title:"SQL injection in a live web application",detail:"Parameter fuzzing revealed an input validation bypass that allowed SQL injection. I reported the finding and later observed remediation."},{category:"Disclosures",title:"Information disclosure in an ASP.NET stack trace",detail:"I found that essenvision.beehivehcm.com exposed an ASP.NET stack trace and reported the information disclosure to the vendor. I classified it as a security misconfiguration under OWASP Top 10 (2021), A05."},{category:"Disclosures",title:"OTP rate limiting",detail:"I reported a rate-limiting vulnerability in the one-time password flow of a tournament-management application. The vendor confirmed the finding and is working on a fix."},{category:"Disclosures",title:"Web & API access control",detail:"I reported broken access control and unauthorized price changes on an e-commerce platform and recorded video evidence to support remediation."},{category:"Labs",title:"TryHackMe fieldwork",detail:"The résumé records 48+ completed labs and a top 7% ranking, covering OSINT, privilege escalation, and CTFs.",url:"https://tryhackme.com/p/G.Shivprasad",link:"View lab profile"},{category:"Labs",title:"AWS cloud security",detail:"Completed hands-on Cybr labs covering IAM, S3, secrets, enumeration, and temporary credentials through STS."},{category:"Labs",title:"Malware analysis",detail:"A collection of security research notes and malware analysis work.",url:"https://github.com/shivprasad-gudimella/MalwareAnalysis",link:"Open research repository"},{category:"Labs",title:"Offensive labs",detail:"A collection of completed Proving Grounds Play lab work.",url:"https://github.com/shivprasad-gudimella/OffSec-Proving-Grounds-Play",link:"Open lab repository"}],focusAreas:[{id:"vapt",title:"VAPT",detail:"Web, API, and network vulnerability assessment & penetration testing."},{id:"bug-bounty",title:"Bug Bounty",detail:"Systematic target recon, logic flaw discovery, and responsible disclosure."},{id:"ml-security",title:"ML in Security",detail:"Applying machine learning and VLMs to anomaly detection and automated pipelines."},{id:"cloud-security",title:"Cloud Security (AWS)",detail:"IAM least-privilege, workload isolation, and infrastructure posture hardening."}],education:{degree:"B.E. Cybersecurity Engineering",institution:"Yadavrao Tasgaonkar College of Engineering and Management",university:"University of Mumbai",status:"Final-year undergraduate"},contact:{heading:"Establish a direct channel",note:"Open to cybersecurity engineering roles and internships, VAPT engagements, and security research collaborations.",links:[{label:"Email",handle:"shivprasadgudimella1@gmail.com",url:"mailto:shivprasadgudimella1@gmail.com"},{label:"Phone",handle:"+91 7045525969",url:"tel:+917045525969"},{label:"GitHub",handle:"github.com/shivprasad-gudimella",url:"https://github.com/shivprasad-gudimella"},{label:"LinkedIn",handle:"linkedin.com/in/shivprasadgudimella07",url:"https://linkedin.com/in/shivprasadgudimella07"}]}},H=[{name:"web-01",type:"Web gateway",event:"Inbound HTTPS",detail:"Requests arrive at irregular intervals from a mix of client addresses. This matches the public web gateway baseline."},{name:"relay-02",type:"Message relay",event:"Outbound TLS",detail:"Every 30 seconds, the relay contacts a new external destination. Its approved peers are all internal."},{name:"db-03",type:"Database",event:"Internal backup",detail:"A burst of reads goes to the approved backup service during its scheduled window."}];function V(e,t){const a=e.querySelector(".hosts");a.innerHTML=H.map(s=>`<button type="button" aria-pressed="false">${s.name}</button>`).join("");const n=[...a.querySelectorAll("button")];let r=0;const i=e.querySelector("#contain-host"),l=e.querySelector("#incident-feedback"),h=e.querySelector("#incident-log"),d=[["09:10:03   Client A → gateway","09:10:17   Client B → gateway","09:10:42   Client C → gateway"],["09:10:00   Relay → external peer","09:10:30   Relay → external peer","09:11:00   Relay → external peer"],["09:10:00   Backup window opens","09:10:02   Database → backup","09:10:51   Snapshot complete"]];let m=!1;function p(s){const b=H[s];r=s,n.forEach((L,k)=>L.setAttribute("aria-pressed",String(k===s))),e.querySelector("#host-heading").textContent=`${b.type} · ${b.event}`,h.textContent=d[s].join(`
`),e.querySelector("#host-evidence").textContent=b.detail,l.textContent=m?"Relay isolated. The external connection is blocked. The database can go back to minding its own business.":""}n.forEach((s,b)=>s.addEventListener("click",()=>p(b))),i.addEventListener("click",()=>{if(m)m=!1,p(0);else if(r===1)m=!0,l.textContent="Relay isolated. The external connection is blocked. The database can go back to minding its own business.";else{l.textContent="This traffic matches the host baseline. Compare the other hosts before isolating a service.";return}i.textContent=m?"Replay incident":"Isolate selected host",t(m)}),p(0)}const w=document.querySelector("#project-panel");w.addEventListener("click",e=>{const t=w.getBoundingClientRect();e.target===w&&(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&w.close()});function z(e){w.querySelector("#panel-index").textContent=`Project file ${e.index}`,w.querySelector("#panel-title").textContent=e.title,w.querySelector("#panel-summary").textContent=e.shortDesc,w.querySelector("#panel-description").textContent=e.description,w.querySelector("#panel-stack").innerHTML=e.stack.map(t=>`<li>${t}</li>`).join(""),w.querySelector("#panel-links").innerHTML=e.links.map(t=>`<a href="${t.url}" target="_blank" rel="noopener noreferrer">${t.label} ↗</a>`).join(""),w.showModal()}function Y(e,t){const a=e.querySelector(".file-filters"),n=e.querySelector(".file-list"),r=e.querySelector(".file-copy"),i=[...new Set(t.map(u=>u.category))],l=new Map,h=e.querySelector(".review-file"),d=e.querySelector(".imprints"),m="casebook.notebook.stamps.v1";let p,s=new Set;try{const u=JSON.parse(localStorage.getItem(m));Array.isArray(u)&&(s=new Set(u.filter(c=>i.includes(c))))}catch{}function b(){d.innerHTML=i.map(c=>`<span class="${s.has(c)?"inked":""}">${c.slice(0,3)}</span>`).join("");const u=s.size===i.length;e.querySelector(".score").textContent=u?"3/3 · Honorary paper detective":`${s.size} of ${i.length} folders stamped`,h.setAttribute("aria-pressed",String(s.has(p))),h.textContent=s.has(p)?"✓ Folder stamped":"Stamp this folder",h.setAttribute("aria-disabled",String(s.has(p)))}h.addEventListener("click",()=>{if(!s.has(p)){s.add(p);try{localStorage.setItem(m,JSON.stringify([...s]))}catch{}b()}}),a.innerHTML=i.map(u=>`<button type="button" data-category="${u}" aria-pressed="false">${u}</button>`).join("");function L(u,c){const f=t[c];l.set(u,c),n.querySelectorAll("button").forEach(x=>{x.setAttribute("aria-pressed",String(Number(x.dataset.file)===c))}),r.innerHTML=`<small>${f.category}</small><h3>${f.title}</h3>
      ${f.role?`<i>${f.role}</i>`:""}<p>${f.detail}</p>
      ${f.url?`<a href="${f.url}" target="_blank" rel="noopener noreferrer">${f.link} ↗</a>`:""}`}function k(u){p=u,b(),a.querySelectorAll("button").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.category===u))}),n.innerHTML=t.map((c,f)=>c.category===u?`<button type="button" data-file="${f}">${c.title}<span aria-hidden="true">→</span></button>`:"").join(""),L(u,l.get(u)??t.findIndex(c=>c.category===u))}a.addEventListener("click",u=>{const c=u.target.closest("[data-category]");c&&k(c.dataset.category)}),n.addEventListener("click",u=>{const c=u.target.closest("[data-file]");if(c){const f=Number(c.dataset.file);L(t[f].category,f)}}),k(i[0])}function U(e){const t=window.AudioContext||window.webkitAudioContext;if(!t){e.hidden=!0;return}let a=!0,n;const r="casebook.sound";try{a=localStorage.getItem(r)!=="off"}catch{}function i(){e.setAttribute("aria-pressed",String(a)),e.textContent=a?"Sound on":"Sound off"}async function l(h){try{if(n??(n=new t),n.state!=="running"&&await n.resume(),!a)return;const d=n.currentTime,m=h?.12:.055,p=n.createOscillator(),s=n.createGain();p.type="triangle",p.frequency.setValueAtTime(h?170:690,d),p.frequency.exponentialRampToValueAtTime(h?55:350,d+m),s.gain.setValueAtTime(1e-4,d),s.gain.exponentialRampToValueAtTime(.065,d+.004),s.gain.exponentialRampToValueAtTime(1e-4,d+m),p.connect(s).connect(n.destination),p.onended=()=>{p.disconnect(),s.disconnect()},p.start(d),p.stop(d+m)}catch{}}i(),document.addEventListener("click",h=>{const d=h.target.closest("button, a[href], summary");if(!(!h.isTrusted||!d||d.matches(":disabled,[aria-disabled=true]"))){if(d===e){a=!a;try{localStorage.setItem(r,a?"on":"off")}catch{}i()}a&&l(d.matches(".review-file, #contain-host"))}},!0)}const X=[{e:-1,top:"#070a0e",mid:"#0b1016",hor:"#101822",stars:.75,sweep:.3,grid:.16},{e:-.25,top:"#080c11",mid:"#0c1219",hor:"#121b26",stars:.65,sweep:.28,grid:.15},{e:-.05,top:"#0c1118",mid:"#121a24",hor:"#1b2633",stars:.42,sweep:.24,grid:.14},{e:.15,top:"#0e141c",mid:"#141e29",hor:"#1d2a38",stars:.22,sweep:.18,grid:.13},{e:1,top:"#101720",mid:"#16212d",hor:"#202e3d",stars:.15,sweep:.15,grid:.12}];function R(e){return[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)]}function O(e,t,a){return`rgb(${Math.round(e[0]+(t[0]-e[0])*a)},${Math.round(e[1]+(t[1]-e[1])*a)},${Math.round(e[2]+(t[2]-e[2])*a)})`}function J(e){if(e>=6&&e<=18.5)return Math.sin(Math.PI*(e-6)/(18.5-6));const n=e>=18.5?e-18.5:e+24-18.5;return-Math.sin(Math.PI*n/(24-(18.5-6)))}function _(e,t){return t<-.14?"Midnight Op":t<.08?e<12?"Pre-Dawn Recon":"Dusk Intrusion":"Daylight Audit"}function K(){const e=[];let t=4219;const a=()=>(t=t*1664525+1013904223>>>0,t/4294967296);for(let n=0;n<52;n++){const r=(a()*1560+20).toFixed(1),i=(a()*540+20).toFixed(1),l=(.7+a()*.9).toFixed(2),h=n%9===0?"#4fd1c0":n%13===0?"#e9bc55":"#8fa2b7",d=(3.4+a()*4.6).toFixed(2),m=(-a()*5).toFixed(2);e.push(`<circle class="cyber-star" cx="${r}" cy="${i}" r="${l}" fill="${h}" style="--dur:${d}s;--del:${m}s"/>`)}return e.join("")}function Q(){return`
    <div class="cyber-layer cyber-grid" data-depth="0.06"></div>
    <div class="cyber-layer cyber-stars" data-depth="0.12">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" focusable="false">
        ${K()}
      </svg>
    </div>
    <div class="cyber-layer" data-depth="0.18">
      <div class="cyber-scanline"></div>
    </div>
    <div class="cyber-layer" data-depth="0.28">
      <svg class="cyber-horizon" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id="skylineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#111822" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#070a0e" stop-opacity="0.99"/>
          </linearGradient>
          <radialGradient id="pktTeal">
            <stop offset="0%" stop-color="#d8fff9" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#4fd1c0" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#4fd1c0" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="pktAmber">
            <stop offset="0%" stop-color="#fff4d1" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#e9bc55" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#e9bc55" stop-opacity="0"/>
          </radialGradient>
          <path id="attackPathA" d="M-40,795 C250,745 490,810 775,715 C1020,765 1290,725 1640,760"/>
          <path id="attackPathB" d="M1640,835 C1320,790 1040,855 760,805 C460,760 220,830 -40,815"/>
        </defs>

        <!-- Target infrastructure & server-rack perimeter skyline -->
        <path d="M0,1000 L0,845 L95,845 L95,795 L155,795 L155,830 L230,830 L230,765 L295,765 L295,815 L385,815 L385,780 L455,780 L455,835 L570,835 L570,750 L640,750 L640,800 L745,800 L745,735 L805,735 L805,795 L920,795 L920,765 L995,765 L995,825 L1120,825 L1120,745 L1195,745 L1195,805 L1282,805 L1282,705 L1342,705 L1342,790 L1475,790 L1475,820 L1600,820 L1600,1000 Z" fill="url(#skylineGrad)"/>

        <!-- Target relay node (turns teal when isolated in Case File) -->
        <line x1="775" y1="735" x2="775" y2="712" stroke="#3c4a5c" stroke-width="2"/>
        <circle class="cyber-beacon-ring target-ring" cx="775" cy="712" r="6" fill="none" stroke="#ef4444" stroke-width="1.2"/>
        <circle class="target-led" cx="775" cy="712" r="2.4" fill="#ef4444"/>

        <!-- Network conduit traces -->
        <use href="#attackPathA" fill="none" stroke="#4fd1c0" stroke-opacity="0.16" stroke-width="1.1" stroke-dasharray="4 7"/>
        <use href="#attackPathB" fill="none" stroke="#e9bc55" stroke-opacity="0.14" stroke-width="1.1" stroke-dasharray="3 8"/>

        <!-- Crisp packet traces -->
        <g>
          <circle r="7" fill="url(#pktTeal)">
            <animateMotion dur="18s" repeatCount="indefinite" begin="-2s"><mpath href="#attackPathA"/></animateMotion>
          </circle>
          <circle r="1.8" fill="#4fd1c0">
            <animateMotion dur="18s" repeatCount="indefinite" begin="-2s"><mpath href="#attackPathA"/></animateMotion>
          </circle>

          <circle r="7" fill="url(#pktAmber)">
            <animateMotion dur="24s" repeatCount="indefinite" begin="-10s"><mpath href="#attackPathB"/></animateMotion>
          </circle>
          <circle r="1.8" fill="#e9bc55">
            <animateMotion dur="24s" repeatCount="indefinite" begin="-10s"><mpath href="#attackPathB"/></animateMotion>
          </circle>
        </g>

        <!-- Restrained rack status LEDs -->
        <g opacity="0.65">
          <rect x="248" y="782" width="2.5" height="1.8" fill="#4fd1c0"/>
          <rect x="256" y="782" width="2.5" height="1.8" fill="#e9bc55"/>
          <rect x="588" y="768" width="2.5" height="1.8" fill="#4fd1c0"/>
          <rect x="760" y="754" width="2.5" height="1.8" class="target-led" fill="#ef4444"/>
          <rect x="1142" y="762" width="2.5" height="1.8" fill="#4fd1c0"/>
          <rect x="1300" y="724" width="2.5" height="1.8" fill="#e9bc55"/>
        </g>
      </svg>
    </div>
  `}function Z(e){const t=document.createElement("div");t.id="cyber-backdrop",t.setAttribute("aria-hidden","true"),t.innerHTML=Q(),document.body.prepend(t);const a=document.documentElement,n=X.map(o=>({...o,topRgb:R(o.top),midRgb:R(o.mid),horRgb:R(o.hor)}));function r(o){const y=J(o);let v=0;for(;v<n.length-2&&y>n[v+1].e;)v++;const g=n[v],S=n[v+1],M=Math.min(1,Math.max(0,(y-g.e)/(S.e-g.e)));return a.style.setProperty("--sky-top",O(g.topRgb,S.topRgb,M)),a.style.setProperty("--sky-mid",O(g.midRgb,S.midRgb,M)),a.style.setProperty("--sky-hor",O(g.horRgb,S.horRgb,M)),a.style.setProperty("--stars-o",(g.stars+(S.stars-g.stars)*M).toFixed(3)),a.style.setProperty("--sweep-o",(g.sweep+(S.sweep-g.sweep)*M).toFixed(3)),a.style.setProperty("--grid-o",(g.grid+(S.grid-g.grid)*M).toFixed(3)),_(o,y)}let i=!0;const l=document.createElement("div");l.className="watch-control",l.innerHTML=`
    <button class="watch-btn" type="button" aria-expanded="false" aria-label="Toggle operation window time-of-day control">
      <span class="watch-dot" aria-hidden="true"></span>
      <span class="watch-time">--:--</span>
      <span class="watch-phase"></span>
    </button>
    <div class="watch-panel" hidden>
      <div class="watch-panel-head">
        <span>Op Window</span>
        <button class="watch-live" type="button" hidden>Live</button>
      </div>
      <input class="watch-range" type="range" min="0" max="1435" step="5" value="720" aria-label="Time of day">
      <div class="watch-ticks" aria-hidden="true"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>
    </div>
  `,e&&e.appendChild(l);const h=l.querySelector(".watch-btn"),d=l.querySelector(".watch-panel"),m=l.querySelector(".watch-time"),p=l.querySelector(".watch-phase"),s=l.querySelector(".watch-range"),b=l.querySelector(".watch-live");function L(o){const y=String(Math.floor(o/60)%24).padStart(2,"0"),v=String(o%60).padStart(2,"0");return`${y}:${v}`}function k(){if(!i)return;const o=new Date,y=o.getHours()*60+o.getMinutes();s.value=String(y),m.textContent=L(y),p.textContent=r(y/60)}k();const u=window.setInterval(k,3e4);h.addEventListener("click",o=>{o.stopPropagation(),d.hasAttribute("hidden")?(d.removeAttribute("hidden"),h.setAttribute("aria-expanded","true")):(d.setAttribute("hidden",""),h.setAttribute("aria-expanded","false"))}),document.addEventListener("click",o=>{!l.contains(o.target)&&!d.hasAttribute("hidden")&&(d.setAttribute("hidden",""),h.setAttribute("aria-expanded","false"))}),s.addEventListener("input",()=>{i=!1,b.removeAttribute("hidden");const o=Number(s.value);m.textContent=L(o),p.textContent=r(o/60)}),b.addEventListener("click",()=>{i=!0,b.setAttribute("hidden",""),k()});const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=[...t.querySelectorAll("[data-depth]")];let x=0,I=0,$=0,P=0,A=null;function D(){$+=(x-$)*.08,P+=(I-P)*.08;const o=Math.min(window.scrollY*.03,30);for(const y of f){const v=parseFloat(y.dataset.depth||"0.1"),g=($*v*28).toFixed(2),S=(P*v*20-o*v).toFixed(2);y.style.transform=`translate3d(${g}px, ${S}px, 0)`}Math.abs(x-$)>.001||Math.abs(I-P)>.001?A=window.requestAnimationFrame(D):A=null}function j(){!c&&A===null&&(A=window.requestAnimationFrame(D))}return c||(window.addEventListener("pointermove",o=>{x=(o.clientX/window.innerWidth-.5)*2,I=(o.clientY/window.innerHeight-.5)*2,j()},{passive:!0}),window.addEventListener("scroll",j,{passive:!0})),{setContained(o){t.classList.toggle("is-contained",!!o)},destroy(){window.clearInterval(u),A!==null&&window.cancelAnimationFrame(A),t.remove()}}}const{hero:E,patch:q,projects:N,experience:ee,notebooks:te,focusAreas:B,education:T,contact:F}=W;document.querySelector("#author").textContent=E.name;document.querySelector("#university").textContent=T.university;const C=document.querySelector("main");C.innerHTML=`
  <section class="lead" aria-labelledby="lead-title">
    <div class="lead-copy">
      <h2 id="lead-title">${E.name}</h2>
      <p class="lead-headline">${E.subtitle}</p>
      <p class="lead-role">${E.roleNote}</p>
      <p class="lead-status"><a href="#section-contact">Open to work and internships</a></p>
      <div class="lead-actions">
        <a class="primary" href="#section-patch">Open case file <span aria-hidden="true">⟶</span></a>
        <a class="secondary" href="/Shivprasad_Resume.pdf" download>Download résumé <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
  <section class="work" id="section-projects" aria-labelledby="work-title">
    <div class="work-head">
      <div><small>Dossier · 03 Builds</small><h2 id="work-title">Selected <em>work</em></h2></div>
      <p>Click any project to inspect architecture, stack, and source repository.</p>
    </div>
    <div class="work-grid">
      ${N.map(e=>`
        <button class="project" data-project-id="${e.id}">
          <div class="project-top"><small>Project ${e.index}</small><b aria-hidden="true">↗</b></div>
          <strong>${e.title}</strong>
          <p class="project-desc">${e.shortDesc}</p>
          <ul class="project-tags" aria-label="Tech stack">${e.stack.slice(0,3).map(t=>`<li>${t}</li>`).join("")}</ul>
        </button>
      `).join("")}
    </div>
  </section>
  <section class="case spread" id="section-patch">
    <header><small>Interactive case file</small><h2>Three-host investigation</h2><p>${q.summary}</p><p class="stamp" id="patch-status-text">${q.statusUnpatched}</p></header>
    <article class="evidence">
      <h3>Host evidence</h3><div class="hosts" role="group" aria-label="Inspect host"></div>
      <div aria-live="polite"><h4 id="host-heading"></h4><pre id="incident-log"></pre><p id="host-evidence"></p></div>
      <button class="primary" id="contain-host">Isolate selected host</button><p id="incident-feedback" role="status"></p>
    </article>
  </section>
  <section class="field-notes" id="section-experience" aria-labelledby="file-title">
    <div class="notebook-heading"><div><h2 id="file-title">Field notebook</h2>
      <p>Review a file in each folder to fill your stamp card. Paperwork finally has a perk.</p></div>
      <div class="stamp-card"><strong>Reader’s stamp card</strong><div class="imprints" aria-hidden="true"></div><small class="score" role="status"></small></div></div>
    <div class="folder">
    <div class="file-filters" role="group" aria-label="Browse by category"></div>
    <div class="file-spread"><div class="file-list" role="group" aria-label="Choose a file"></div>
    <article class="file-reader"><div class="file-copy" aria-live="polite" aria-atomic="true"></div>
    <button class="review-file" type="button" aria-pressed="false">Stamp this folder</button></article></div></div>
  </section>
  <div class="record-grid"><section id="section-focus"><h2>Focus areas</h2>
    <div class="disciplines" role="group" aria-label="Choose a discipline">${B.map((e,t)=>`<button type="button" aria-pressed="${t===0}" data-focus="${e.id}">${e.title}</button>`).join("")}</div>
    <p class="discipline-note" aria-live="polite">${B[0].detail}</p></section>
    <section id="section-education"><h2>Education</h2><ul class="academic">
    <li><small>2023–2027 · ${T.status}</small><h3>${T.degree}</h3><p>${T.institution}<br>${T.university} · Karjat</p></li>
    <li><small>2020–2022</small><h3>HSC, Science</h3><p>S.S.S Multipurpose Junior College · Mumbai</p></li>
    <li><small>Certification</small><h3>Ethical Hacker</h3><p>Cisco Networking Academy</p></li></ul></section></div>
  <footer id="section-contact"><div><small>Contact</small><h2>${F.heading}</h2><p>${F.note}</p></div><div class="links">${F.links.map(e=>`<a href="${e.url}" ${e.url.startsWith("https://")?'target="_blank" rel="noopener noreferrer"':""}>${e.label} ↗<span>${e.handle}</span></a>`).join("")}</div></footer>`;Y(C.querySelector(".field-notes"),[...ee.map(e=>({category:"Experience",title:e.org,role:e.role,detail:e.detail})),...te]);const ae=Z(document.querySelector("header nav"));V(C,e=>{document.querySelector("#patch-status-text").textContent=e?q.statusPatched:q.statusUnpatched,ae.setContained(e)});C.querySelectorAll("[data-project-id]").forEach(e=>{e.addEventListener("click",()=>z(N.find(t=>t.id===e.dataset.projectId)))});const G=C.querySelectorAll("[data-focus]");G.forEach(e=>e.addEventListener("click",()=>{G.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),C.querySelector(".discipline-note").textContent=B.find(t=>t.id===e.dataset.focus).detail}));U(document.querySelector(".sound-toggle"));
