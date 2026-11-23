// Built-in labels in the page's language (<html lang="de"> on German pages)
const UI = {
  en: { notFound: 'Project not found.', goBack: 'Go back', highlights: 'Key Highlights' },
  de: { notFound: 'Projekt nicht gefunden.', goBack: 'Zurück', highlights: 'Highlights' }
}[document.documentElement.lang === 'de' ? 'de' : 'en'];

const params  = new URLSearchParams(window.location.search);
const project = PROJECTS[params.get('id')];

if (!project) {
  document.querySelector('.pd-inner').innerHTML =
    '<p style="padding:60px 0;color:var(--text-muted)">' + UI.notFound + ' <a href="index.html#projects">' + UI.goBack + '</a></p>';
} else {
  document.title = project.title + ' — Mohammad Osama Khan';

  document.getElementById('pd-number').textContent  = project.number;
  document.getElementById('pd-title').textContent   = project.title;
  document.getElementById('pd-overview').textContent = project.overview;
  document.getElementById('pd-github').href          = project.github;

  const tagsEl = document.getElementById('pd-tags');
  project.tags.forEach(tag => {
    const span = document.createElement('span');
    span.className   = 'tag tag-small';
    span.textContent = tag;
    tagsEl.appendChild(span);
  });

  const sectionsEl = document.getElementById('pd-sections');
  project.sections.forEach(section => {
    const div = document.createElement('div');
    div.className = 'pd-section';
    div.innerHTML = `
      <h3 class="pd-section-heading">${section.heading}</h3>
      <p class="pd-section-body">${section.body}</p>
    `;
    sectionsEl.appendChild(div);
  });

  const highlightsEl = document.getElementById('pd-highlights');
  highlightsEl.innerHTML = '<p class="pd-highlights-label">' + UI.highlights + '</p>';
  project.highlights.forEach(h => {
    const div = document.createElement('div');
    div.className   = 'pd-highlight-item';
    div.textContent = h;
    highlightsEl.appendChild(div);
  });
}
