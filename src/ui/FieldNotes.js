// Keep a selection per category so visitors can return to the file they were reading.
export function mountFieldNotes(root, files) {
  const filters = root.querySelector('.file-filters');
  const list = root.querySelector('.file-list');
  const reader = root.querySelector('.file-copy');
  const categories = [...new Set(files.map(file => file.category))];
  const selections = new Map();
  const stampButton = root.querySelector('.review-file');
  const marks = root.querySelector('.imprints');
  const storageKey = 'casebook.notebook.stamps.v1';
  let activeCategory;
  let stamps = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) stamps = new Set(saved.filter(item => categories.includes(item)));
  } catch { /* Reading still works when browser storage is unavailable. */ }

  function showStamps() {
    marks.innerHTML = categories.map(category =>
      `<span class="${stamps.has(category) ? 'inked' : ''}">${category.slice(0, 3)}</span>`
    ).join('');
    const complete = stamps.size === categories.length;
    root.querySelector('.score').textContent = complete
      ? '3/3 · Honorary paper detective'
      : `${stamps.size} of ${categories.length} folders stamped`;
    stampButton.setAttribute('aria-pressed', String(stamps.has(activeCategory)));
    stampButton.textContent = stamps.has(activeCategory) ? '✓ Folder stamped' : 'Stamp this folder';
    stampButton.setAttribute('aria-disabled', String(stamps.has(activeCategory)));
  }

  stampButton.addEventListener('click', () => {
    if (stamps.has(activeCategory)) return;
    stamps.add(activeCategory);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...stamps]));
    } catch { /* Keep stamps available for the current visit. */ }
    showStamps();
  });
  filters.innerHTML = categories.map(category =>
    `<button type="button" data-category="${category}" aria-pressed="false">${category}</button>`
  ).join('');

  function read(category, index) {
    const file = files[index];
    selections.set(category, index);
    list.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.file) === index));
    });
    if (file.id) reader.id = file.id;
    else reader.removeAttribute('id');
    reader.innerHTML = `<small>${file.category}</small><h3>${file.title}</h3>
      ${file.role ? `<i>${file.role}</i>` : ''}<p>${file.detail}</p>
      ${file.url ? `<a href="${file.url}" target="_blank" rel="noopener noreferrer">${file.link} ↗</a>` : ''}`;
  }

  function browse(category) {
    activeCategory = category;
    showStamps();
    filters.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.category === category));
    });
    list.innerHTML = files.map((file, index) => file.category === category
      ? `<button type="button" data-file="${index}">${file.title}<span aria-hidden="true">→</span></button>`
      : '').join('');
    read(category, selections.get(category) ?? files.findIndex(file => file.category === category));
  }

  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (button) browse(button.dataset.category);
  });
  list.addEventListener('click', event => {
    const button = event.target.closest('[data-file]');
    if (button) {
      const index = Number(button.dataset.file);
      read(files[index].category, index);
    }
  });
  function openLinkedFile() {
    const index = files.findIndex(file => file.id && location.hash === `#${file.id}`);
    if (index === -1) return false;
    const category = files[index].category;
    selections.set(category, index);
    browse(category);
    reader.tabIndex = -1;
    reader.focus({ preventScroll: true });
    reader.scrollIntoView({ block: 'center' });
    return true;
  }
  window.addEventListener('hashchange', openLinkedFile);
  // A visitor may have browsed other folders since following this same URL.
  document.querySelector('.disclosure-index').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && link.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      openLinkedFile();
    }
  });
  if (!openLinkedFile()) browse(categories[0]);
}
