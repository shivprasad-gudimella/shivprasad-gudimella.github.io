(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))l(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&l(r)}).observe(document,{childList:!0,subtree:!0});function i(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function l(n){if(n.ep)return;n.ep=!0;const s=i(n);fetch(n.href,s)}})();const Y={hero:{name:"Shivprasad Gudimella",subtitle:"I find the weak points in applications before attackers do.",roleNote:"Final-year Cybersecurity Engineering · University of Mumbai"},patch:{summary:"One of three hosts is communicating outside its expected baseline. Compare the sample logs, then make a containment decision.",statusUnpatched:"Investigation open",statusPatched:"Incident contained"},projects:[{id:"web-vuln-scanner",index:"01",title:"OBSCURE · Web Vulnerability Scanner",artifactLabel:"3D scanning ring",shortDesc:"Enterprise-grade vulnerability scanner built for Indian SMBs.",description:"Designed and engineered an automated web application security scanner tailored for Indian small and medium businesses. Performs reconnaissance, header and TLS posture checks, injection surface probing, and prioritized remediation reporting without enterprise licensing overhead. The desktop interface includes live logs, session history, and PDF and JSON reports. Findings combine NVD/CVE enrichment with India-focused compliance mapping.",stack:["Python","OWASP Top 10","Automated Recon","Remediation Reporting"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/OBSCURE"}]},{id:"stocksage",index:"02",title:"StockSage",artifactLabel:"3D ascending signal lattice",shortDesc:"Full-stack Indian stock screening and forecasting platform combining technical indicators, ML models (MLP/XGBoost/LSTM), and LLM-generated financial summaries.",description:"Full-stack Indian equity screening and forecasting platform uniting classical technical indicators with multi-model ML forecasting (MLP, XGBoost, LSTM) and LLM-generated financial summaries. Built with a Django REST backend, PostgreSQL persistence, and a React frontend.",stack:["Django","PostgreSQL","React","MLP / XGBoost / LSTM","LLM Summaries"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/StockSage"}]},{id:"openwhoop",index:"03",title:"OpenWhoop",shortDesc:"Bluetooth protocol research on wearable devices.",description:"Analyzed Bluetooth Low Energy packet streams from WHOOP 4.0 and Fireblott devices and reconstructed how the devices encode their data.",stack:["Bluetooth Low Energy","Protocol analysis"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/OpenWhoop"}]}],experience:[{id:"airzac",org:"Airzac Ltd.",role:"Cybersecurity intern · Feb–Jul 2025",detail:"Conducted hands-on vulnerability assessments, attack-surface mapping, and security hardening across production web applications. Used Burp Suite for manual and automated DAST, documented evidence for remediation, and contributed to assessments of AI and chatbot applications."},{id:"learnsmasher",org:"LearnSmasher EduTech LLP",role:"Cybersecurity intern · Jan–Feb 2024",detail:"Developed Python utilities for hashing, password-strength analysis, and network reconnaissance with Nmap."},{id:"simulations",org:"Deloitte Australia & Mastercard",role:"Virtual job simulations",detail:"Completed structured cyber threat analysis, phishing defense, and incident response simulations modeled on enterprise security teams."}],notebooks:[{category:"Disclosures",id:"note-sql-injection",indexTitle:"SQL injection",status:"Remediation observed",title:"SQL injection in a live web application",detail:"Parameter fuzzing revealed an input validation bypass that allowed SQL injection. I reported the finding and later observed remediation."},{category:"Disclosures",id:"note-stack-trace",indexTitle:"Stack trace exposure",status:"Reported to vendor",title:"Information disclosure in an ASP.NET stack trace",detail:"I found that essenvision.beehivehcm.com exposed an ASP.NET stack trace and reported the information disclosure to the vendor. I classified it as a security misconfiguration under OWASP Top 10 (2021), A05."},{category:"Disclosures",id:"note-otp-rate-limiting",indexTitle:"OTP rate limiting",status:"Vendor confirmed",title:"OTP rate limiting",detail:"I reported a rate-limiting vulnerability in the one-time password flow of a tournament-management application. The vendor confirmed the finding and is working on a fix."},{category:"Disclosures",id:"note-access-control",indexTitle:"Web & API access control",status:"Reported to vendor",title:"Web & API access control",detail:"I reported broken access control and unauthorized price changes on an e-commerce platform and recorded video evidence to support remediation."},{category:"Labs",title:"TryHackMe fieldwork",detail:"The résumé records 48+ completed labs and a top 7% ranking, covering OSINT, privilege escalation, and CTFs.",url:"https://tryhackme.com/p/G.Shivprasad",link:"View lab profile"},{category:"Labs",title:"AWS cloud security",detail:"Completed hands-on Cybr labs covering IAM, S3, secrets, enumeration, and temporary credentials through STS."},{category:"Labs",title:"Malware analysis",detail:"A collection of security research notes and malware analysis work.",url:"https://github.com/shivprasad-gudimella/MalwareAnalysis",link:"Open research repository"},{category:"Labs",title:"Offensive labs",detail:"A collection of completed Proving Grounds Play lab work.",url:"https://github.com/shivprasad-gudimella/OffSec-Proving-Grounds-Play",link:"Open lab repository"}],focusAreas:[{id:"vapt",title:"VAPT",detail:"Web, API, and network vulnerability assessment & penetration testing."},{id:"bug-bounty",title:"Bug Bounty",detail:"Systematic target recon, logic flaw discovery, and responsible disclosure."},{id:"ml-security",title:"ML in Security",detail:"Applying machine learning and VLMs to anomaly detection and automated pipelines."},{id:"cloud-security",title:"Cloud Security (AWS)",detail:"IAM least-privilege, workload isolation, and infrastructure posture hardening."}],education:{degree:"B.E. Cybersecurity Engineering",institution:"Yadavrao Tasgaonkar College of Engineering and Management",university:"University of Mumbai",status:"Final-year undergraduate"},contact:{heading:"Establish a direct channel",note:"Open to cybersecurity engineering roles and internships, VAPT engagements, and security research collaborations.",links:[{label:"Email",handle:"shivprasadgudimella1@gmail.com",url:"mailto:shivprasadgudimella1@gmail.com"},{label:"Phone",handle:"+91 7045525969",url:"tel:+917045525969"},{label:"GitHub",handle:"github.com/shivprasad-gudimella",url:"https://github.com/shivprasad-gudimella"},{label:"LinkedIn",handle:"linkedin.com/in/shivprasadgudimella07",url:"https://linkedin.com/in/shivprasadgudimella07"}]}},N=[{name:"web-01",type:"Web gateway",event:"Inbound HTTPS",detail:"Requests arrive at irregular intervals from a mix of client addresses. This matches the public web gateway baseline."},{name:"relay-02",type:"Message relay",event:"Outbound TLS",detail:"Every 30 seconds, the relay contacts a new external destination. Its approved peers are all internal."},{name:"db-03",type:"Database",event:"Internal backup",detail:"A burst of reads goes to the approved backup service during its scheduled window."}];function K(e,t){const i=e.querySelector(".hosts");i.innerHTML=N.map(c=>`<button type="button" aria-pressed="false">${c.name}</button>`).join("");const l=[...i.querySelectorAll("button")];let n=0;const s=e.querySelector("#contain-host"),r=e.querySelector("#incident-feedback"),p=e.querySelector("#incident-log"),u=[["09:10:03   Client A → gateway","09:10:17   Client B → gateway","09:10:42   Client C → gateway"],["09:10:00   Relay → external peer","09:10:30   Relay → external peer","09:11:00   Relay → external peer"],["09:10:00   Backup window opens","09:10:02   Database → backup","09:10:51   Snapshot complete"]];let f=!1;function h(c){const b=N[c];n=c,l.forEach((x,S)=>x.setAttribute("aria-pressed",String(S===c))),e.querySelector("#host-heading").textContent=`${b.type} · ${b.event}`,p.textContent=u[c].join(`
`),e.querySelector("#host-evidence").textContent=b.detail,r.textContent=f?"Relay isolated. The external connection is blocked. The database can go back to minding its own business.":""}l.forEach((c,b)=>c.addEventListener("click",()=>h(b))),s.addEventListener("click",()=>{if(f)f=!1,h(0);else if(n===1)f=!0,r.textContent="Relay isolated. The external connection is blocked. The database can go back to minding its own business.";else{r.textContent="This traffic matches the host baseline. Compare the other hosts before isolating a service.";return}s.textContent=f?"Replay incident":"Isolate selected host",t(f)}),h(0)}const v=document.querySelector("#project-panel");v.addEventListener("click",e=>{const t=v.getBoundingClientRect();e.target===v&&(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&v.close()});function U(e){v.querySelector("#panel-index").textContent=`Project file ${e.index}`,v.querySelector("#panel-title").textContent=e.title,v.querySelector("#panel-summary").textContent=e.shortDesc,v.querySelector("#panel-description").textContent=e.description,v.querySelector("#panel-stack").innerHTML=e.stack.map(i=>`<li>${i}</li>`).join(""),v.querySelector("#panel-links").innerHTML=e.links.map(i=>`<a href="${i.url}" target="_blank" rel="noopener noreferrer">${i.label} ↗</a>`).join("");const t=v.querySelector("#obscure-preview");t.hidden=e.id!=="web-vuln-scanner",t.open=!1,t.querySelectorAll("details").forEach(i=>{i.open=!1}),v.showModal()}function X(e,t){const i=e.querySelector(".file-filters"),l=e.querySelector(".file-list"),n=e.querySelector(".file-copy"),s=[...new Set(t.map(a=>a.category))],r=new Map,p=e.querySelector(".review-file"),u=e.querySelector(".imprints"),f="casebook.notebook.stamps.v1";let h,c=new Set;try{const a=JSON.parse(localStorage.getItem(f));Array.isArray(a)&&(c=new Set(a.filter(o=>s.includes(o))))}catch{}function b(){u.innerHTML=s.map(o=>`<span class="${c.has(o)?"inked":""}">${o.slice(0,3)}</span>`).join("");const a=c.size===s.length;e.querySelector(".score").textContent=a?"3/3 · Honorary paper detective":`${c.size} of ${s.length} folders stamped`,p.setAttribute("aria-pressed",String(c.has(h))),p.textContent=c.has(h)?"✓ Folder stamped":"Stamp this folder",p.setAttribute("aria-disabled",String(c.has(h)))}p.addEventListener("click",()=>{if(!c.has(h)){c.add(h);try{localStorage.setItem(f,JSON.stringify([...c]))}catch{}b()}}),i.innerHTML=s.map(a=>`<button type="button" data-category="${a}" aria-pressed="false">${a}</button>`).join("");function x(a,o){const m=t[o];r.set(a,o),l.querySelectorAll("button").forEach(A=>{A.setAttribute("aria-pressed",String(Number(A.dataset.file)===o))}),m.id?n.id=m.id:n.removeAttribute("id"),n.innerHTML=`<small>${m.category}</small><h3>${m.title}</h3>
      ${m.role?`<i>${m.role}</i>`:""}<p>${m.detail}</p>
      ${m.url?`<a href="${m.url}" target="_blank" rel="noopener noreferrer">${m.link} ↗</a>`:""}`}function S(a){h=a,b(),i.querySelectorAll("button").forEach(o=>{o.setAttribute("aria-pressed",String(o.dataset.category===a))}),l.innerHTML=t.map((o,m)=>o.category===a?`<button type="button" data-file="${m}">${o.title}<span aria-hidden="true">→</span></button>`:"").join(""),x(a,r.get(a)??t.findIndex(o=>o.category===a))}i.addEventListener("click",a=>{const o=a.target.closest("[data-category]");o&&S(o.dataset.category)}),l.addEventListener("click",a=>{const o=a.target.closest("[data-file]");if(o){const m=Number(o.dataset.file);x(t[m].category,m)}});function T(){const a=t.findIndex(m=>m.id&&location.hash===`#${m.id}`);if(a===-1)return!1;const o=t[a].category;return r.set(o,a),S(o),n.tabIndex=-1,n.focus({preventScroll:!0}),n.scrollIntoView({block:"center"}),!0}window.addEventListener("hashchange",T),document.querySelector(".disclosure-index").addEventListener("click",a=>{const o=a.target.closest("a");o&&o.hash===location.hash&&!a.ctrlKey&&!a.metaKey&&!a.shiftKey&&!a.altKey&&(a.preventDefault(),T())}),T()||S(s[0])}function _(e){const t=window.AudioContext||window.webkitAudioContext;if(!t){e.hidden=!0;return}let i=!0,l;const n="casebook.sound";try{i=localStorage.getItem(n)!=="off"}catch{}function s(){e.setAttribute("aria-pressed",String(i)),e.textContent=i?"Sound on":"Sound off"}async function r(p){try{if(l??(l=new t),l.state!=="running"&&await l.resume(),!i)return;const u=l.currentTime,f=p?.12:.055,h=l.createOscillator(),c=l.createGain();h.type="triangle",h.frequency.setValueAtTime(p?170:690,u),h.frequency.exponentialRampToValueAtTime(p?55:350,u+f),c.gain.setValueAtTime(1e-4,u),c.gain.exponentialRampToValueAtTime(.065,u+.004),c.gain.exponentialRampToValueAtTime(1e-4,u+f),h.connect(c).connect(l.destination),h.onended=()=>{h.disconnect(),c.disconnect()},h.start(u),h.stop(u+f)}catch{}}s(),document.addEventListener("click",p=>{const u=p.target.closest("button, a[href], summary");if(!(!p.isTrusted||!u||u.matches(":disabled,[aria-disabled=true]"))){if(u===e){i=!i;try{localStorage.setItem(n,i?"on":"off")}catch{}s()}i&&r(u.matches(".review-file, #contain-host"))}},!0)}const J=[{e:-1,top:"#070a0e",mid:"#0b1016",hor:"#101822",stars:.75,sweep:.3,grid:.16},{e:-.25,top:"#080c11",mid:"#0c1219",hor:"#121b26",stars:.65,sweep:.28,grid:.15},{e:-.05,top:"#0c1118",mid:"#121a24",hor:"#1b2633",stars:.42,sweep:.24,grid:.14},{e:.15,top:"#0e141c",mid:"#141e29",hor:"#1d2a38",stars:.22,sweep:.18,grid:.13},{e:1,top:"#101720",mid:"#16212d",hor:"#202e3d",stars:.15,sweep:.15,grid:.12}];function B(e){return[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)]}function D(e,t,i){return`rgb(${Math.round(e[0]+(t[0]-e[0])*i)},${Math.round(e[1]+(t[1]-e[1])*i)},${Math.round(e[2]+(t[2]-e[2])*i)})`}function Q(e){if(e>=6&&e<=18.5)return Math.sin(Math.PI*(e-6)/(18.5-6));const l=e>=18.5?e-18.5:e+24-18.5;return-Math.sin(Math.PI*l/(24-(18.5-6)))}function Z(e,t){return t<-.14?"Midnight Op":t<.08?e<12?"Pre-Dawn Recon":"Dusk Intrusion":"Daylight Audit"}function ee(){const e=[];let t=4219;const i=()=>(t=t*1664525+1013904223>>>0,t/4294967296);for(let l=0;l<52;l++){const n=(i()*1560+20).toFixed(1),s=(i()*540+20).toFixed(1),r=(.7+i()*.9).toFixed(2),p=l%9===0?"#4fd1c0":l%13===0?"#e9bc55":"#8fa2b7",u=(3.4+i()*4.6).toFixed(2),f=(-i()*5).toFixed(2);e.push(`<circle class="cyber-star" cx="${n}" cy="${s}" r="${r}" fill="${p}" style="--dur:${u}s;--del:${f}s"/>`)}return e.join("")}function te(){return Array.from({length:18},(e,t)=>{const i=72+t*16;return`<path d="${Array.from({length:96},(n,s)=>{const r=s*Math.PI/48,p=i*(1+.15*Math.sin(r*3)+.08*Math.cos(r*5+t*.04)),u=410+p*Math.cos(r)*1.32,f=170+p*Math.sin(r)*.72;return`${s?"L":"M"}${u.toFixed(1)} ${f.toFixed(1)}`}).join(" ")}Z" stroke-width="${t%5===0?1.4:.7}"/>`}).join("")}function ie(){return`
    <div class="cyber-layer cyber-grid" data-depth="0.06"></div>
    <svg class="survey-contours" viewBox="0 0 740 480" fill="none" focusable="false">
      ${te()}
    </svg>
    <div class="cyber-layer cyber-stars" data-depth="0.12">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" focusable="false">
        ${ee()}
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
        <g class="packet-traces">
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
  `}function ae(e){const t=document.createElement("div");t.id="cyber-backdrop",t.setAttribute("aria-hidden","true"),t.innerHTML=ie(),document.body.prepend(t);const i=document.documentElement,l=J.map(d=>({...d,topRgb:B(d.top),midRgb:B(d.mid),horRgb:B(d.hor)}));function n(d){const y=Q(d);let w=0;for(;w<l.length-2&&y>l[w+1].e;)w++;const g=l[w],L=l[w+1],M=Math.min(1,Math.max(0,(y-g.e)/(L.e-g.e)));return i.style.setProperty("--sky-top",D(g.topRgb,L.topRgb,M)),i.style.setProperty("--sky-mid",D(g.midRgb,L.midRgb,M)),i.style.setProperty("--sky-hor",D(g.horRgb,L.horRgb,M)),i.style.setProperty("--stars-o",(g.stars+(L.stars-g.stars)*M).toFixed(3)),i.style.setProperty("--sweep-o",(g.sweep+(L.sweep-g.sweep)*M).toFixed(3)),i.style.setProperty("--grid-o",(g.grid+(L.grid-g.grid)*M).toFixed(3)),Z(d,y)}let s=!0;const r=document.createElement("div");r.className="watch-control",r.innerHTML=`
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
  `,e&&e.appendChild(r);const p=r.querySelector(".watch-btn"),u=r.querySelector(".watch-panel"),f=r.querySelector(".watch-time"),h=r.querySelector(".watch-phase"),c=r.querySelector(".watch-range"),b=r.querySelector(".watch-live");function x(d){const y=String(Math.floor(d/60)%24).padStart(2,"0"),w=String(d%60).padStart(2,"0");return`${y}:${w}`}function S(){if(!s)return;const d=new Date,y=d.getHours()*60+d.getMinutes();c.value=String(y),f.textContent=x(y),h.textContent=n(y/60)}S();const T=window.setInterval(S,3e4);p.addEventListener("click",d=>{d.stopPropagation(),u.hasAttribute("hidden")?(u.removeAttribute("hidden"),p.setAttribute("aria-expanded","true")):(u.setAttribute("hidden",""),p.setAttribute("aria-expanded","false"))}),document.addEventListener("click",d=>{!r.contains(d.target)&&!u.hasAttribute("hidden")&&(u.setAttribute("hidden",""),p.setAttribute("aria-expanded","false"))}),c.addEventListener("input",()=>{s=!1,b.removeAttribute("hidden");const d=Number(c.value);f.textContent=x(d),h.textContent=n(d/60)}),b.addEventListener("click",()=>{s=!0,b.setAttribute("hidden",""),S()});const a=window.matchMedia("(prefers-reduced-motion: reduce)"),o=[...t.querySelectorAll("[data-depth]")];let m=0,A=0,P=0,E=0,k=null;function G(){P+=(m-P)*.08,E+=(A-E)*.08;const d=Math.min(window.scrollY*.03,30);for(const y of o){const w=parseFloat(y.dataset.depth||"0.1"),g=(P*w*28).toFixed(2),L=(E*w*20-d*w).toFixed(2);y.style.transform=`translate3d(${g}px, ${L}px, 0)`}Math.abs(m-P)>.001||Math.abs(A-E)>.001?k=window.requestAnimationFrame(G):k=null}function q(){!a.matches&&k===null&&(k=window.requestAnimationFrame(G))}function F(d){m=(d.clientX/window.innerWidth-.5)*2,A=(d.clientY/window.innerHeight-.5)*2,q()}function O(){window.removeEventListener("pointermove",F),window.removeEventListener("scroll",q),a.matches?(k!==null&&window.cancelAnimationFrame(k),k=null,o.forEach(d=>d.style.removeProperty("transform")),t.querySelector(".cyber-horizon").pauseAnimations()):(t.querySelector(".cyber-horizon").unpauseAnimations(),window.addEventListener("pointermove",F,{passive:!0}),window.addEventListener("scroll",q,{passive:!0}))}return a.addEventListener("change",O),O(),{setContained(d){t.classList.toggle("is-contained",!!d)},destroy(){window.clearInterval(T),k!==null&&window.cancelAnimationFrame(k),a.removeEventListener("change",O),window.removeEventListener("pointermove",F),window.removeEventListener("scroll",q),t.remove()}}}const{hero:I,patch:R,projects:V,experience:ne,notebooks:z,focusAreas:H,education:C,contact:j}=Y;document.querySelector("#author").textContent=I.name;document.querySelector("#university").textContent=C.university;const $=document.querySelector("main");$.innerHTML=`
  <section class="lead" aria-labelledby="lead-title">
    <div class="lead-copy">
      <h2 id="lead-title">${I.name}</h2>
      <p class="lead-headline">${I.subtitle}</p>
      <p class="lead-role">${I.roleNote}</p>
      <p class="lead-status"><a href="#section-contact">Open to work and internships</a></p>
      <div class="lead-actions">
        <a class="primary" href="#section-patch">Open case file <span aria-hidden="true">⟶</span></a>
        <a class="secondary" href="/Shivprasad_Resume.pdf" download>Download résumé <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <aside class="disclosure-index" aria-labelledby="disclosure-heading">
      <h3 id="disclosure-heading">Disclosure index</h3>
      <ul>${z.filter(e=>e.category==="Disclosures").map(e=>`<li><a href="#${e.id}"><span><strong>${e.indexTitle}</strong><small>${e.status}</small></span><b aria-hidden="true">↘</b></a></li>`).join("")}</ul>
    </aside>
  </section>
  <section class="work" id="section-projects" aria-labelledby="work-title">
    <div class="work-head">
      <div><h2 id="work-title">Selected <em>work</em></h2></div>

    </div>
    <div class="work-grid">
      ${V.map(e=>`
        <button class="project" data-project-id="${e.id}">
          <div class="project-top"><small>Project ${e.index}</small><b aria-hidden="true">${e.id==="web-vuln-scanner"?"Sample report ↗":"↗"}</b></div>
          <strong>${e.title}</strong>
          <p class="project-desc">${e.shortDesc}</p>
          <ul class="project-tags" aria-label="Tech stack">${e.stack.slice(0,3).map(t=>`<li>${t}</li>`).join("")}</ul>
        </button>
      `).join("")}
    </div>
  </section>
  <section class="case spread" id="section-patch">
    <header><small>Interactive case file</small><h2>Three-host investigation</h2><p>${R.summary}</p><p class="stamp" id="patch-status-text">${R.statusUnpatched}</p></header>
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
    <div class="disciplines" role="group" aria-label="Choose a discipline">${H.map((e,t)=>`<button type="button" aria-pressed="${t===0}" data-focus="${e.id}">${e.title}</button>`).join("")}</div>
    <p class="discipline-note" aria-live="polite">${H[0].detail}</p></section>
    <section id="section-education"><h2>Education</h2><ul class="academic">
    <li><small>2023–2027 · ${C.status}</small><h3>${C.degree}</h3><p>${C.institution}<br>${C.university} · Karjat</p></li>
    <li><small>2020–2022</small><h3>HSC, Science</h3><p>S.S.S Multipurpose Junior College · Mumbai</p></li>
    <li><small>Certification</small><h3>Ethical Hacker</h3><p>Cisco Networking Academy</p></li></ul></section></div>
  <footer id="section-contact"><div><small>Contact</small><h2>${j.heading}</h2><p>${j.note}</p></div><div class="links">${j.links.map(e=>`<a href="${e.url}" ${e.url.startsWith("https://")?'target="_blank" rel="noopener noreferrer"':""}>${e.label} ↗<span>${e.handle}</span></a>`).join("")}</div></footer>`;X($.querySelector(".field-notes"),[...ne.map(e=>({category:"Experience",title:e.org,role:e.role,detail:e.detail})),...z]);const se=ae(document.querySelector("header nav"));K($,e=>{document.querySelector("#patch-status-text").textContent=e?R.statusPatched:R.statusUnpatched,se.setContained(e)});$.querySelectorAll("[data-project-id]").forEach(e=>{e.addEventListener("click",()=>U(V.find(t=>t.id===e.dataset.projectId)))});const W=$.querySelectorAll("[data-focus]");W.forEach(e=>e.addEventListener("click",()=>{W.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),$.querySelector(".discipline-note").textContent=H.find(t=>t.id===e.dataset.focus).detail}));_(document.querySelector(".sound-toggle"));
