const dialog = document.querySelector('#project-panel');
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});

export function openProject(project) {
  dialog.querySelector('#panel-index').textContent = `Project file ${project.index}`;
  dialog.querySelector('#panel-title').textContent = project.title;
  dialog.querySelector('#panel-summary').textContent = project.shortDesc;
  dialog.querySelector('#panel-description').textContent = project.description;
  dialog.querySelector('#panel-stack').innerHTML = project.stack.map(item => `<li>${item}</li>`).join('');
  dialog.querySelector('#panel-links').innerHTML = project.links.map(link =>
    `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label} ↗</a>`
  ).join('');
  const preview = dialog.querySelector('#obscure-preview');
  preview.hidden = project.id !== 'web-vuln-scanner';
  preview.open = false;
  preview.querySelectorAll('details').forEach(finding => { finding.open = false; });
  dialog.showModal();
}
