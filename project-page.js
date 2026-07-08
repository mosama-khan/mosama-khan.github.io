const params  = new URLSearchParams(window.location.search);
const project = PROJECTS[params.get('id')];

if (!project) {
  document.querySelector('.pd-inner').innerHTML =
    '<p style="padding:60px 0;color:var(--text-muted)">Project not found. <a href="index.html#projects">Go back</a></p>';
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
  highlightsEl.innerHTML = '<p class="pd-highlights-label">Key Highlights</p>';
  project.highlights.forEach(h => {
    const div = document.createElement('div');
    div.className   = 'pd-highlight-item';
    div.textContent = h;
    highlightsEl.appendChild(div);
  });
}
