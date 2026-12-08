import './styles/main.css';
import './styles/backdrop.css';
import { PORTFOLIO_DATA } from './data/portfolio.js';
import { mountIncident } from './ui/IncidentExercise.js';
import { openProject } from './ui/ProjectPanel.js';
import { mountFieldNotes } from './ui/FieldNotes.js';
import { mountSounds } from './ui/Sounds.js';
import { mountCyberBackdrop } from './ui/CyberBackdrop.js';

const { hero, patch, projects, experience, notebooks, focusAreas, education, contact } = PORTFOLIO_DATA;
document.querySelector('#author').textContent = hero.name;
document.querySelector('#university').textContent = education.university;
const main = document.querySelector('main');
main.innerHTML = `
  <section class="lead" aria-labelledby="lead-title">
    <div class="lead-copy">
      <h2 id="lead-title">${hero.name}</h2>
      <p class="lead-headline">${hero.subtitle}</p>
      <p class="lead-role">${hero.roleNote}</p>
      <p class="lead-status"><a href="#section-contact">Open to work and internships</a></p>
      <div class="lead-actions">
        <a class="primary" href="#section-patch">Open case file <span aria-hidden="true">⟶</span></a>
        <a class="secondary" href="${import.meta.env.BASE_URL}Shivprasad_Resume.pdf" download>Download résumé <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <aside class="disclosure-index" aria-labelledby="disclosure-heading">
      <h3 id="disclosure-heading">Disclosure index</h3>
      <ul>${notebooks.filter(file => file.category === 'Disclosures').map(file =>
        `<li><a href="#${file.id}"><span><strong>${file.indexTitle}</strong><small>${file.status}</small></span><b aria-hidden="true">↘</b></a></li>`
      ).join('')}</ul>
    </aside>
  </section>
  <section class="work" id="section-projects" aria-labelledby="work-title">
    <div class="work-head">
      <div><h2 id="work-title">Selected <em>work</em></h2></div>

    </div>
    <div class="work-grid">
      ${projects.map(p => `
        <button class="project" data-project-id="${p.id}">
          <div class="project-top"><small>Project ${p.index}</small><b aria-hidden="true">${p.id === 'web-vuln-scanner' ? 'Sample report ↗' : '↗'}</b></div>
          <strong>${p.title}</strong>
          <p class="project-desc">${p.shortDesc}</p>
          <ul class="project-tags" aria-label="Tech stack">${p.stack.slice(0, 3).map(tag => `<li>${tag}</li>`).join('')}</ul>
        </button>
      `).join('')}
    </div>
  </section>
  <section class="case spread" id="section-patch">
    <header><small>Interactive case file</small><h2>Three-host investigation</h2><p>${patch.summary}</p><p class="stamp" id="patch-status-text">${patch.statusUnpatched}</p></header>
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
    <div class="disciplines" role="group" aria-label="Choose a discipline">${focusAreas.map((area, i) =>
      `<button type="button" aria-pressed="${i === 0}" data-focus="${area.id}">${area.title}</button>`).join('')}</div>
    <p class="discipline-note" aria-live="polite">${focusAreas[0].detail}</p></section>
    <section id="section-education"><h2>Education</h2><ul class="academic">
    <li><small>2023–2027 · ${education.status}</small><h3>${education.degree}</h3><p>${education.institution}<br>${education.university} · Karjat</p></li>
    <li><small>2020–2022</small><h3>HSC, Science</h3><p>S.S.S Multipurpose Junior College · Mumbai</p></li>
    <li><small>Certification</small><h3>Ethical Hacker</h3><p>Cisco Networking Academy</p></li></ul></section></div>
  <footer id="section-contact"><div><small>Contact</small><h2>${contact.heading}</h2><p>${contact.note}</p></div><div class="links">${contact.links.map(l=>`<a href="${l.url}" ${l.url.startsWith('https://') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${l.label} ↗<span>${l.handle}</span></a>`).join('')}</div></footer>`;

mountFieldNotes(main.querySelector('.field-notes'), [
  ...experience.map(job => ({ category: 'Experience', title: job.org, role: job.role, detail: job.detail })),
  ...notebooks
]);
const cyberBackdrop = mountCyberBackdrop(document.querySelector('header nav'));
mountIncident(main, contained => {
  document.querySelector('#patch-status-text').textContent = contained ? patch.statusPatched : patch.statusUnpatched;
  cyberBackdrop.setContained(contained);
});
main.querySelectorAll('[data-project-id]').forEach(button => {
  button.addEventListener('click', () => openProject(projects.find(p => p.id === button.dataset.projectId)));
});

const disciplineButtons = main.querySelectorAll('[data-focus]');
disciplineButtons.forEach(button => button.addEventListener('click', () => {
  disciplineButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  main.querySelector('.discipline-note').textContent = focusAreas.find(area => area.id === button.dataset.focus).detail;
}));
mountSounds(document.querySelector('.sound-toggle'));
