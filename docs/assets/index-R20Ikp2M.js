(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const l of n.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function a(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(s){if(s.ep)return;s.ep=!0;const n=a(s);fetch(s.href,n)}})();const W={hero:{name:"Shivprasad Gudimella",subtitle:"I find the weak points in software before attackers do.",roleNote:"Final-year Cybersecurity Engineering · University of Mumbai"},patch:{summary:"One of three hosts is communicating outside its expected baseline. Compare the sample logs, then make a containment decision.",statusUnpatched:"Investigation open",statusPatched:"Incident contained"},projects:[{id:"web-vuln-scanner",index:"01",title:"OBSCURE · Web Vulnerability Scanner",artifactLabel:"3D scanning ring",shortDesc:"Enterprise-grade vulnerability scanner built for Indian SMBs.",description:"Designed and engineered an automated web application security scanner tailored for Indian small and medium businesses. Performs reconnaissance, header and TLS posture checks, injection surface probing, and prioritized remediation reporting without enterprise licensing overhead. The desktop interface includes live logs, session history, and PDF and JSON reports. Findings combine NVD/CVE enrichment with India-focused compliance mapping.",stack:["Python","OWASP Top 10","Automated Recon","Remediation Reporting"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/OBSCURE"}]},{id:"stocksage",index:"02",title:"StockSage",artifactLabel:"3D ascending signal lattice",shortDesc:"Full-stack Indian stock screening and forecasting platform combining technical indicators, ML models (MLP/XGBoost/LSTM), and LLM-generated financial summaries.",description:"Full-stack Indian equity screening and forecasting platform uniting classical technical indicators with multi-model ML forecasting (MLP, XGBoost, LSTM) and LLM-generated financial summaries. Built with a Django REST backend, PostgreSQL persistence, and a React frontend.",stack:["Django","PostgreSQL","React","MLP / XGBoost / LSTM","LLM Summaries"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/StockSage"}]},{id:"openwhoop",index:"03",title:"OpenWhoop",shortDesc:"Bluetooth protocol research on wearable devices.",description:"Analyzed Bluetooth Low Energy packet streams from WHOOP 4.0 and Fireblott devices and reconstructed how the devices encode their data.",stack:["Bluetooth Low Energy","Protocol analysis"],links:[{label:"GitHub Repository",url:"https://github.com/shivprasad-gudimella/OpenWhoop"}]}],experience:[{id:"airzac",org:"Airzac Ltd.",role:"Cybersecurity intern · Feb–Jul 2025",detail:"Conducted hands-on vulnerability assessments, attack-surface mapping, and security hardening across production web applications. Used Burp Suite for manual and automated DAST, documented evidence for remediation, and contributed to assessments of AI and chatbot applications."},{id:"learnsmasher",org:"LearnSmasher EduTech LLP",role:"Cybersecurity intern · Jan–Feb 2024",detail:"Developed Python utilities for hashing, password-strength analysis, and network reconnaissance with Nmap."},{id:"simulations",org:"Deloitte Australia & Mastercard",role:"Virtual job simulations",detail:"Completed structured cyber threat analysis, phishing defense, and incident response simulations modeled on enterprise security teams."}],notebooks:[{category:"Disclosures",title:"SQL injection in a live web application",detail:"Parameter fuzzing revealed an input validation bypass that allowed SQL injection. I reported the finding and later observed remediation."},{category:"Disclosures",title:"Information disclosure in an ASP.NET stack trace",detail:"I found that essenvision.beehivehcm.com exposed an ASP.NET stack trace and reported the information disclosure to the vendor. I classified it as a security misconfiguration under OWASP Top 10 (2021), A05."},{category:"Disclosures",title:"OTP rate limiting",detail:"I reported a rate-limiting vulnerability in the one-time password flow of a tournament-management application. The vendor confirmed the finding and is working on a fix."},{category:"Disclosures",title:"Web & API access control",detail:"I reported broken access control and unauthorized price changes on an e-commerce platform and recorded video evidence to support remediation."},{category:"Labs",title:"TryHackMe fieldwork",detail:"The résumé records 48+ completed labs and a top 7% ranking, covering OSINT, privilege escalation, and CTFs.",url:"https://tryhackme.com/p/G.Shivprasad",link:"View lab profile"},{category:"Labs",title:"AWS cloud security",detail:"Completed hands-on Cybr labs covering IAM, S3, secrets, enumeration, and temporary credentials through STS."},{category:"Labs",title:"Malware analysis",detail:"A collection of security research notes and malware analysis work.",url:"https://github.com/shivprasad-gudimella/MalwareAnalysis",link:"Open research repository"},{category:"Labs",title:"Offensive labs",detail:"A collection of completed Proving Grounds Play lab work.",url:"https://github.com/shivprasad-gudimella/OffSec-Proving-Grounds-Play",link:"Open lab repository"}],focusAreas:[{id:"vapt",title:"VAPT",detail:"Web, API, and network vulnerability assessment & penetration testing."},{id:"bug-bounty",title:"Bug Bounty",detail:"Systematic target recon, logic flaw discovery, and responsible disclosure."},{id:"ml-security",title:"ML in Security",detail:"Applying machine learning and VLMs to anomaly detection and automated pipelines."},{id:"cloud-security",title:"Cloud Security (AWS)",detail:"IAM least-privilege, workload isolation, and infrastructure posture hardening."}],education:{degree:"B.E. Cybersecurity Engineering",institution:"Yadavrao Tasgaonkar College of Engineering and Management",university:"University of Mumbai",status:"Final-year undergraduate"},contact:{heading:"Establish a direct channel",note:"Open to cybersecurity engineering roles and internships, VAPT engagements, and security research collaborations.",links:[{label:"Email",handle:"shivprasadgudimella1@gmail.com",url:"mailto:shivprasadgudimella1@gmail.com"},{label:"Phone",handle:"+91 7045525969",url:"tel:+917045525969"},{label:"GitHub",handle:"github.com/shivprasad-gudimella",url:"https://github.com/shivprasad-gudimella"},{label:"LinkedIn",handle:"linkedin.com/in/shivprasadgudimella07",url:"https://linkedin.com/in/shivprasadgudimella07"}]}},H=[{name:"web-01",type:"Web gateway",event:"Inbound HTTPS",detail:"Requests arrive at irregular intervals from a mix of client addresses. This matches the public web gateway baseline."},{name:"relay-02",type:"Message relay",event:"Outbound TLS",detail:"Every 30 seconds, the relay contacts a new external destination. Its approved peers are all internal."},{name:"db-03",type:"Database",event:"Internal backup",detail:"A burst of reads goes to the approved backup service during its scheduled window."}];function V(e,t){const a=e.querySelector(".hosts");a.innerHTML=H.map(i=>`<button type="button" aria-pressed="false">${i.name}</button>`).join("");const r=[...a.querySelectorAll("button")];let s=0;const n=e.querySelector("#contain-host"),l=e.querySelector("#incident-feedback"),h=e.querySelector("#incident-log"),d=[["09:10:03   Client A → gateway","09:10:17   Client B → gateway","09:10:42   Client C → gateway"],["09:10:00   Relay → external peer","09:10:30   Relay → external peer","09:11:00   Relay → external peer"],["09:10:00   Backup window opens","09:10:02   Database → backup","09:10:51   Snapshot complete"]];let m=!1;function u(i){const b=H[i];s=i,r.forEach((L,S)=>L.setAttribute("aria-pressed",String(S===i))),e.querySelector("#host-heading").textContent=`${b.type} · ${b.event}`,h.textContent=d[i].join(`
`),e.querySelector("#host-evidence").textContent=b.detail,l.textContent=m?"Relay isolated. The external connection is blocked. The database can go back to minding its own business.":""}r.forEach((i,b)=>i.addEventListener("click",()=>u(b))),n.addEventListener("click",()=>{if(m)m=!1,u(0);else if(s===1)m=!0,l.textContent="Relay isolated. The external connection is blocked. The database can go back to minding its own business.";else{l.textContent="This traffic matches the host baseline. Compare the other hosts before isolating a service.";return}n.textContent=m?"Replay incident":"Isolate selected host",t(m)}),u(0)}const w=document.querySelector("#project-panel");w.addEventListener("click",e=>{const t=w.getBoundingClientRect();e.target===w&&(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&w.close()});function z(e){w.querySelector("#panel-index").textContent=`Project file ${e.index}`,w.querySelector("#panel-title").textContent=e.title,w.querySelector("#panel-summary").textContent=e.shortDesc,w.querySelector("#panel-description").textContent=e.description,w.querySelector("#panel-stack").innerHTML=e.stack.map(t=>`<li>${t}</li>`).join(""),w.querySelector("#panel-links").innerHTML=e.links.map(t=>`<a href="${t.url}" target="_blank" rel="noopener noreferrer">${t.label} ↗</a>`).join(""),w.showModal()}function Y(e,t){const a=e.querySelector(".file-filters"),r=e.querySelector(".file-list"),s=e.querySelector(".file-copy"),n=[...new Set(t.map(p=>p.category))],l=new Map,h=e.querySelector(".review-file"),d=e.querySelector(".imprints"),m="casebook.notebook.stamps.v1";let u,i=new Set;try{const p=JSON.parse(localStorage.getItem(m));Array.isArray(p)&&(i=new Set(p.filter(c=>n.includes(c))))}catch{}function b(){d.innerHTML=n.map(c=>`<span class="${i.has(c)?"inked":""}">${c.slice(0,3)}</span>`).join("");const p=i.size===n.length;e.querySelector(".score").textContent=p?"3/3 · Honorary paper detective":`${i.size} of ${n.length} folders stamped`,h.setAttribute("aria-pressed",String(i.has(u))),h.textContent=i.has(u)?"✓ Folder stamped":"Stamp this folder",h.setAttribute("aria-disabled",String(i.has(u)))}h.addEventListener("click",()=>{if(!i.has(u)){i.add(u);try{localStorage.setItem(m,JSON.stringify([...i]))}catch{}b()}}),a.innerHTML=n.map(p=>`<button type="button" data-category="${p}" aria-pressed="false">${p}</button>`).join("");function L(p,c){const f=t[c];l.set(p,c),r.querySelectorAll("button").forEach(x=>{x.setAttribute("aria-pressed",String(Number(x.dataset.file)===c))}),s.innerHTML=`<small>${f.category}</small><h3>${f.title}</h3>
      ${f.role?`<i>${f.role}</i>`:""}<p>${f.detail}</p>
      ${f.url?`<a href="${f.url}" target="_blank" rel="noopener noreferrer">${f.link} ↗</a>`:""}`}function S(p){u=p,b(),a.querySelectorAll("button").forEach(c=>{c.setAttribute("aria-pressed",String(c.dataset.category===p))}),r.innerHTML=t.map((c,f)=>c.category===p?`<button type="button" data-file="${f}">${c.title}<span aria-hidden="true">→</span></button>`:"").join(""),L(p,l.get(p)??t.findIndex(c=>c.category===p))}a.addEventListener("click",p=>{const c=p.target.closest("[data-category]");c&&S(c.dataset.category)}),r.addEventListener("click",p=>{const c=p.target.closest("[data-file]");if(c){const f=Number(c.dataset.file);L(t[f].category,f)}}),S(n[0])}function U(e){const t=window.AudioContext||window.webkitAudioContext;if(!t){e.hidden=!0;return}let a=!0,r;const s="casebook.sound";try{a=localStorage.getItem(s)!=="off"}catch{}function n(){e.setAttribute("aria-pressed",String(a)),e.textContent=a?"Sound on":"Sound off"}async function l(h){try{if(r??(r=new t),r.state!=="running"&&await r.resume(),!a)return;const d=r.currentTime,m=h?.12:.055,u=r.createOscillator(),i=r.createGain();u.type="triangle",u.frequency.setValueAtTime(h?170:690,d),u.frequency.exponentialRampToValueAtTime(h?55:350,d+m),i.gain.setValueAtTime(1e-4,d),i.gain.exponentialRampToValueAtTime(.065,d+.004),i.gain.exponentialRampToValueAtTime(1e-4,d+m),u.connect(i).connect(r.destination),u.onended=()=>{u.disconnect(),i.disconnect()},u.start(d),u.stop(d+m)}catch{}}n(),document.addEventListener("click",h=>{const d=h.target.closest("button, a[href], summary");if(!(!h.isTrusted||!d||d.matches(":disabled,[aria-disabled=true]"))){if(d===e){a=!a;try{localStorage.setItem(s,a?"on":"off")}catch{}n()}a&&l(d.matches(".review-file, #contain-host"))}},!0)}const X=[{e:-1,top:"#09070c",mid:"#130d18",hor:"#25121c",stars:.98,beam:.72,grid:.3},{e:-.25,top:"#0c0a12",mid:"#17111e",hor:"#2d1622",stars:.88,beam:.65,grid:.28},{e:-.05,top:"#141222",mid:"#2b1c2d",hor:"#5c2824",stars:.48,beam:.56,grid:.24},{e:.15,top:"#151d2e",mid:"#212e42",hor:"#3b3336",stars:.2,beam:.38,grid:.2},{e:1,top:"#182436",mid:"#24344a",hor:"#354354",stars:.12,beam:.3,grid:.18}];function I(e){return[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)]}function F(e,t,a){return`rgb(${Math.round(e[0]+(t[0]-e[0])*a)},${Math.round(e[1]+(t[1]-e[1])*a)},${Math.round(e[2]+(t[2]-e[2])*a)})`}function J(e){if(e>=6&&e<=18.5)return Math.sin(Math.PI*(e-6)/(18.5-6));const r=e>=18.5?e-18.5:e+24-18.5;return-Math.sin(Math.PI*r/(24-(18.5-6)))}function _(e,t){return t<-.14?"Midnight Op":t<.08?e<12?"Pre-Dawn Recon":"Dusk Intrusion":"Daylight Audit"}function K(){const e=[];let t=4219;const a=()=>(t=t*1664525+1013904223>>>0,t/4294967296);for(let r=0;r<72;r++){const s=(a()*1580+10).toFixed(1),n=(a()*580+15).toFixed(1),l=(.8+a()*1.5).toFixed(2),h=r%6===0,d=r%9===0,m=h?"#ef4444":d?"#e9bc55":"#e2e6ec",u=(2.8+a()*4.4).toFixed(2),i=(-a()*5).toFixed(2);e.push(`<circle class="cyber-star" cx="${s}" cy="${n}" r="${l}" fill="${m}" style="--dur:${u}s;--del:${i}s"/>`)}return e.join("")}function Q(){return`
    <div class="cyber-layer cyber-grid" data-depth="0.08"></div>
    <div class="cyber-layer cyber-stars" data-depth="0.14">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" focusable="false">
        ${K()}
      </svg>
    </div>
    <div class="cyber-layer" data-depth="0.22">
      <div class="cyber-beam-wrap">
        <div class="cyber-beam"></div>
      </div>
    </div>
    <div class="cyber-layer" data-depth="0.34">
      <svg class="cyber-horizon" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <linearGradient id="skylineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#191622" stop-opacity="0.94"/>
            <stop offset="100%" stop-color="#090a0e" stop-opacity="0.99"/>
          </linearGradient>
          <radialGradient id="pktRed">
            <stop offset="0%" stop-color="#ffd9d9" stop-opacity="1"/>
            <stop offset="38%" stop-color="#ef4444" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="pktAmber">
            <stop offset="0%" stop-color="#fff4d1" stop-opacity="1"/>
            <stop offset="38%" stop-color="#e9bc55" stop-opacity="0.65"/>
            <stop offset="100%" stop-color="#e9bc55" stop-opacity="0"/>
          </radialGradient>
          <path id="attackPathA" d="M-40,785 C250,720 490,805 775,700 C1020,760 1290,715 1640,750"/>
          <path id="attackPathB" d="M1640,825 C1320,775 1040,850 760,795 C460,745 220,825 -40,805"/>
          <path id="attackPathC" d="M160,865 C470,810 770,710 1090,755 C1240,775 1312,645 1312,645"/>
        </defs>

        <!-- Target infrastructure & server-rack perimeter skyline -->
        <path d="M0,1000 L0,835 L95,835 L95,785 L155,785 L155,820 L230,820 L230,750 L295,750 L295,805 L385,805 L385,770 L455,770 L455,825 L570,825 L570,740 L640,740 L640,790 L745,790 L745,725 L805,725 L805,785 L920,785 L920,755 L995,755 L995,815 L1120,815 L1120,735 L1195,735 L1195,795 L1282,795 L1282,685 L1342,685 L1342,780 L1475,780 L1475,810 L1600,810 L1600,1000 Z" fill="url(#skylineGrad)"/>

        <!-- Recon / C2 sweeping tower mast -->
        <line x1="1312" y1="685" x2="1312" y2="645" stroke="#5a4b52" stroke-width="2.5"/>
        <circle class="cyber-beacon-ring" cx="1312" cy="645" r="9" fill="none" stroke="#ef4444" stroke-width="1.5"/>
        <circle cx="1312" cy="645" r="3.4" fill="#ef4444"/>

        <!-- Compromised target relay (turns amber when isolated in Case File) -->
        <line x1="775" y1="725" x2="775" y2="700" stroke="#5a4b52" stroke-width="2"/>
        <circle class="cyber-beacon-ring target-ring" cx="775" cy="700" r="8" fill="none" stroke="#ef4444" stroke-width="1.4"/>
        <circle class="target-led" cx="775" cy="700" r="3" fill="#ef4444"/>

        <!-- Attack-vector & probe paths -->
        <use href="#attackPathA" fill="none" stroke="#ef4444" stroke-opacity="0.22" stroke-width="1.3" stroke-dasharray="5 7"/>
        <use href="#attackPathB" fill="none" stroke="#e9bc55" stroke-opacity="0.18" stroke-width="1.2" stroke-dasharray="3 8"/>
        <use href="#attackPathC" fill="none" stroke="#ef4444" stroke-opacity="0.15" stroke-width="1.1"/>

        <!-- Animated probe & exfil packets -->
        <g>
          <circle r="13" fill="url(#pktRed)">
            <animateMotion dur="16s" repeatCount="indefinite" begin="-2s"><mpath href="#attackPathA"/></animateMotion>
          </circle>
          <circle r="2.6" fill="#ffd9d9">
            <animateMotion dur="16s" repeatCount="indefinite" begin="-2s"><mpath href="#attackPathA"/></animateMotion>
          </circle>

          <circle r="12" fill="url(#pktAmber)">
            <animateMotion dur="22s" repeatCount="indefinite" begin="-9s"><mpath href="#attackPathB"/></animateMotion>
          </circle>
          <circle r="2.4" fill="#fff4d1">
            <animateMotion dur="22s" repeatCount="indefinite" begin="-9s"><mpath href="#attackPathB"/></animateMotion>
          </circle>

          <circle r="11" fill="url(#pktRed)">
            <animateMotion dur="13s" repeatCount="indefinite" begin="-5s"><mpath href="#attackPathC"/></animateMotion>
          </circle>
          <circle r="2.2" fill="#ef4444">
            <animateMotion dur="13s" repeatCount="indefinite" begin="-5s"><mpath href="#attackPathC"/></animateMotion>
          </circle>
        </g>

        <!-- Target rack LEDs -->
        <g opacity="0.82">
          <rect x="248" y="768" width="3" height="2" fill="#ef4444"/>
          <rect x="256" y="768" width="3" height="2" fill="#e9bc55"/>
          <rect x="588" y="758" width="3" height="2" fill="#e9bc55"/>
          <rect x="596" y="758" width="3" height="2" fill="#ef4444"/>
          <rect x="760" y="744" width="3" height="2" class="target-led" fill="#ef4444"/>
          <rect x="1142" y="752" width="3" height="2" fill="#e9bc55"/>
          <rect x="1150" y="752" width="3" height="2" fill="#ef4444"/>
          <rect x="1300" y="706" width="3" height="2" fill="#e9bc55"/>
          <rect x="1308" y="706" width="3" height="2" fill="#ef4444"/>
        </g>
      </svg>
    </div>
  `}function Z(e){const t=document.createElement("div");t.id="cyber-backdrop",t.setAttribute("aria-hidden","true"),t.innerHTML=Q(),document.body.prepend(t);const a=document.documentElement,r=X.map(o=>({...o,topRgb:I(o.top),midRgb:I(o.mid),horRgb:I(o.hor)}));function s(o){const y=J(o);let v=0;for(;v<r.length-2&&y>r[v+1].e;)v++;const g=r[v],k=r[v+1],M=Math.min(1,Math.max(0,(y-g.e)/(k.e-g.e)));return a.style.setProperty("--sky-top",F(g.topRgb,k.topRgb,M)),a.style.setProperty("--sky-mid",F(g.midRgb,k.midRgb,M)),a.style.setProperty("--sky-hor",F(g.horRgb,k.horRgb,M)),a.style.setProperty("--stars-o",(g.stars+(k.stars-g.stars)*M).toFixed(3)),a.style.setProperty("--beam-o",(g.beam+(k.beam-g.beam)*M).toFixed(3)),a.style.setProperty("--grid-o",(g.grid+(k.grid-g.grid)*M).toFixed(3)),_(o,y)}let n=!0;const l=document.createElement("div");l.className="watch-control",l.innerHTML=`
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
  `,e&&e.appendChild(l);const h=l.querySelector(".watch-btn"),d=l.querySelector(".watch-panel"),m=l.querySelector(".watch-time"),u=l.querySelector(".watch-phase"),i=l.querySelector(".watch-range"),b=l.querySelector(".watch-live");function L(o){const y=String(Math.floor(o/60)%24).padStart(2,"0"),v=String(o%60).padStart(2,"0");return`${y}:${v}`}function S(){if(!n)return;const o=new Date,y=o.getHours()*60+o.getMinutes();i.value=String(y),m.textContent=L(y),u.textContent=s(y/60)}S();const p=window.setInterval(S,3e4);h.addEventListener("click",o=>{o.stopPropagation(),d.hasAttribute("hidden")?(d.removeAttribute("hidden"),h.setAttribute("aria-expanded","true")):(d.setAttribute("hidden",""),h.setAttribute("aria-expanded","false"))}),document.addEventListener("click",o=>{!l.contains(o.target)&&!d.hasAttribute("hidden")&&(d.setAttribute("hidden",""),h.setAttribute("aria-expanded","false"))}),i.addEventListener("input",()=>{n=!1,b.removeAttribute("hidden");const o=Number(i.value);m.textContent=L(o),u.textContent=s(o/60)}),b.addEventListener("click",()=>{n=!0,b.setAttribute("hidden",""),S()});const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches,f=[...t.querySelectorAll("[data-depth]")];let x=0,q=0,P=0,T=0,A=null;function D(){P+=(x-P)*.08,T+=(q-T)*.08;const o=Math.min(window.scrollY*.035,36);for(const y of f){const v=parseFloat(y.dataset.depth||"0.1"),g=(P*v*34).toFixed(2),k=(T*v*24-o*v).toFixed(2);y.style.transform=`translate3d(${g}px, ${k}px, 0)`}Math.abs(x-P)>.001||Math.abs(q-T)>.001?A=window.requestAnimationFrame(D):A=null}function j(){!c&&A===null&&(A=window.requestAnimationFrame(D))}return c||(window.addEventListener("pointermove",o=>{x=(o.clientX/window.innerWidth-.5)*2,q=(o.clientY/window.innerHeight-.5)*2,j()},{passive:!0}),window.addEventListener("scroll",j,{passive:!0})),{setContained(o){t.classList.toggle("is-contained",!!o)},destroy(){window.clearInterval(p),A!==null&&window.cancelAnimationFrame(A),t.remove()}}}const{hero:E,patch:R,projects:N,experience:ee,notebooks:te,focusAreas:B,education:$,contact:O}=W;document.querySelector("#author").textContent=E.name;document.querySelector("#university").textContent=$.university;const C=document.querySelector("main");C.innerHTML=`
  <section class="lead" aria-labelledby="lead-title">
    <div class="lead-copy"><h2 id="lead-title">Which host would you <em>isolate?</em></h2>
      <p>Examine the evidence from a simulated three-host environment and decide.</p>
      <a class="primary" href="#section-patch">Open case file <span aria-hidden="true">⟶</span></a>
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
    <header><small>Interactive case file</small><h2>Three-host investigation</h2><p>${R.summary}</p><p class="stamp" id="patch-status-text">${R.statusUnpatched}</p></header>
    <article class="evidence">
      <h3>Host evidence</h3><div class="hosts" role="group" aria-label="Inspect host"></div>
      <div aria-live="polite"><h4 id="host-heading"></h4><pre id="incident-log"></pre><p id="host-evidence"></p></div>
      <button class="primary" id="contain-host">Isolate selected host</button><p id="incident-feedback" role="status"></p>
    </article>
  </section>
  <section class="about" id="about"><small>About the author</small><h2>${E.name}</h2><p class="statement">${E.subtitle}</p><i>${E.roleNote}</i><p><a href="#section-contact">Open to work and internships</a></p><p class="resume-line"><a class="primary" href="/Shivprasad_Resume.pdf" download>Download résumé <span aria-hidden="true">↓</span></a> <small>PDF · 1 page</small></p></section>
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
    <li><small>2023–2027 · ${$.status}</small><h3>${$.degree}</h3><p>${$.institution}<br>${$.university} · Karjat</p></li>
    <li><small>2020–2022</small><h3>HSC, Science</h3><p>S.S.S Multipurpose Junior College · Mumbai</p></li>
    <li><small>Certification</small><h3>Ethical Hacker</h3><p>Cisco Networking Academy</p></li></ul></section></div>
  <footer id="section-contact"><div><small>Contact</small><h2>${O.heading}</h2><p>${O.note}</p></div><div class="links">${O.links.map(e=>`<a href="${e.url}" ${e.url.startsWith("https://")?'target="_blank" rel="noopener noreferrer"':""}>${e.label} ↗<span>${e.handle}</span></a>`).join("")}</div></footer>`;Y(C.querySelector(".field-notes"),[...ee.map(e=>({category:"Experience",title:e.org,role:e.role,detail:e.detail})),...te]);const ae=Z(document.querySelector("header nav"));V(C,e=>{document.querySelector("#patch-status-text").textContent=e?R.statusPatched:R.statusUnpatched,ae.setContained(e)});C.querySelectorAll("[data-project-id]").forEach(e=>{e.addEventListener("click",()=>z(N.find(t=>t.id===e.dataset.projectId)))});const G=C.querySelectorAll("[data-focus]");G.forEach(e=>e.addEventListener("click",()=>{G.forEach(t=>t.setAttribute("aria-pressed",String(t===e))),C.querySelector(".discipline-note").textContent=B.find(t=>t.id===e.dataset.focus).detail}));U(document.querySelector(".sound-toggle"));
