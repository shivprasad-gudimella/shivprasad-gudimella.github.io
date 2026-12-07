import { mountIncident } from './IncidentExercise.js';
import { PORTFOLIO_DATA, WAYPOINTS } from '../data/portfolio.js';

/**
 * Renders the semantic HTML sections synced to scroll waypoints and manages
 * the HUD waypoint progress indicator. Used identically in both 3D and 2D modes.
 */
export class Overlay {
  constructor(rootEl, waypointListEl, { onOpenProject, onJumpToSection, onContainment } = {}) {
    this.rootEl = rootEl;
    this.waypointListEl = waypointListEl;
    this.onOpenProject = onOpenProject;
    this.onJumpToSection = onJumpToSection;

    this.waypointButtons = new Map();
    this._renderWaypoints();
    this._renderSections();
    mountIncident(rootEl, onContainment);
  }

  _renderWaypoints() {
    this.waypointListEl.innerHTML = '';
    WAYPOINTS.forEach((wp) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'waypoint-btn';
      btn.textContent = wp.label;
      btn.dataset.waypointId = wp.id;
      btn.addEventListener('click', () => {
        if (this.onJumpToSection) {
          this.onJumpToSection(wp.id);
        }
      });
      li.appendChild(btn);
      this.waypointListEl.appendChild(li);
      this.waypointButtons.set(wp.id, btn);
    });
  }

  _renderSections() {
    const { hero, patch, projects, experience, focusAreas, education, contact } =
      PORTFOLIO_DATA;

    this.rootEl.innerHTML = `
      <section id="section-hero" class="scroll-section" data-waypoint="hero">
        <div class="hero-block">
          <p class="section-kicker">Cybersecurity engineering portfolio</p>
          <h1 class="hero-title">${hero.name}</h1>
          <p class="hero-subtitle">${hero.subtitle}</p>
          <p class="hero-note">${hero.roleNote}</p>
          <div class="hero-actions"><a href="#section-patch">Work the incident ↓</a><a href="#section-projects">View projects ↗</a></div>
        </div>
        <div class="scope"></div>
      </section>

      <section id="section-patch" class="scroll-section scroll-section--patch" data-waypoint="patch">
        <div class="section-block section-block--right">
          <p class="section-kicker">Incident exercise</p>
          <h2 class="section-heading">${patch.title}</h2>
          <p class="section-copy">${patch.summary}</p>
          <div class="evidence">
            <label for="host-select">Inspect host</label>
            <select id="host-select"></select>
            <pre id="incident-log" aria-label="Sample event log"></pre>
            <p id="host-evidence"></p>
            <button class="inline-action" id="contain-host" type="button">Isolate selected host</button>
            <p id="incident-feedback" role="status"></p>
          </div>
          <div id="patch-status-badge" class="patch-status" aria-live="polite">
            <span class="patch-status-dot" aria-hidden="true"></span>
            <span id="patch-status-text">${patch.statusUnpatched}</span>
          </div>
        </div>
      </section>

      <section id="section-projects" class="scroll-section scroll-section--projects" data-waypoint="projects">
        <div class="section-block section-block--wide">
          <p class="section-kicker">02 / Selected Work</p>
          <h2 class="section-heading">Projects</h2>
          <ul class="editorial-list">
            ${projects
              .map(
                (p) => `
              <li class="editorial-item">
                <span class="editorial-index">${p.index}</span>
                <div>
                  <div class="editorial-title-row">
                    <h3 class="editorial-title">${p.title}</h3>
                    <span class="editorial-tag">${p.artifactLabel}</span>
                  </div>
                  <p class="editorial-desc">${p.shortDesc}</p>
                  <button
                    type="button"
                    class="inline-action"
                    data-project-id="${p.id}"
                  >
                    Inspect details
                  </button>
                </div>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      </section>

      <section id="section-experience" class="scroll-section scroll-section--experience" data-waypoint="experience">
        <div class="section-block section-block--right section-block--wide">
          <p class="section-kicker">03 / Field Experience</p>
          <h2 class="section-heading">Experience</h2>
          <ul class="editorial-list">
            ${experience
              .map(
                (exp, i) => `
              <li class="editorial-item">
                <span class="editorial-index">0${i + 1}</span>
                <div>
                  <div class="editorial-title-row">
                    <h3 class="editorial-title">${exp.org}</h3>
                    <span class="editorial-tag">${exp.role}</span>
                  </div>
                  <p class="editorial-desc">${exp.detail}</p>
                </div>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      </section>

      <section id="section-focus" class="scroll-section scroll-section--focus" data-waypoint="focus">
        <div class="section-block section-block--wide">
          <p class="section-kicker">04 / Core Disciplines</p>
          <h2 class="section-heading">Focus Areas</h2>
          <div class="focus-grid">
            ${focusAreas
              .map(
                (area) => `
              <div class="focus-cell">
                <h3 class="focus-cell-title">${area.title}</h3>
                <p class="focus-cell-desc">${area.detail}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section id="section-education" class="scroll-section scroll-section--education" data-waypoint="education">
        <div class="section-block section-block--right">
          <p class="section-kicker">05 / Academic Foundation</p>
          <h2 class="section-heading">Education</h2>
          <div class="surface-frame">
            <h3 class="editorial-title">${education.degree}</h3>
            <p class="editorial-desc">${education.institution}</p>
            <p class="hero-note">${education.university} · ${education.status}</p>
          </div>
        </div>
      </section>

      <section id="section-contact" class="scroll-section scroll-section--contact" data-waypoint="contact">
        <div class="section-block">
          <p class="section-kicker">06 / Contact</p>
          <h2 class="section-heading">${contact.heading}</h2>
          <p class="section-copy">${contact.note}</p>
          <div class="contact-links">
            ${contact.links
              .map(
                (link) => `
              <a
                class="contact-link"
                href="${link.url}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="contact-link-label">${link.label}</span>
                <span class="contact-link-handle">${link.handle}</span>
              </a>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;

    this.rootEl.querySelectorAll('[data-project-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.onOpenProject) {
          this.onOpenProject(btn.dataset.projectId, btn);
        }
      });
    });

    this.patchBadge = this.rootEl.querySelector('#patch-status-badge');
    this.patchStatusText = this.rootEl.querySelector('#patch-status-text');
  }

  setActiveWaypoint(waypointId) {
    this.waypointButtons.forEach((btn, id) => {
      btn.classList.toggle('is-active', id === waypointId);
    });
  }

  setPatchState(isPatched) {
    if (!this.patchBadge || !this.patchStatusText) return;
    this.patchBadge.classList.toggle('is-patched', isPatched);
    this.patchStatusText.textContent = isPatched
      ? PORTFOLIO_DATA.patch.statusPatched
      : PORTFOLIO_DATA.patch.statusUnpatched;
  }
}
