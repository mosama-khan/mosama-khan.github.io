// Built-in labels in the page's language (<html lang="de"> on German pages)
const UI = {
  en: { notFound: 'Entry not found.', goBack: 'Go back', glance: 'At a Glance', courses: 'Courses', coursesEmpty: 'Courses will be listed here soon.' },
  de: { notFound: 'Eintrag nicht gefunden.', goBack: 'Zurück', glance: 'Auf einen Blick', courses: 'Module', coursesEmpty: 'Die Module werden hier in Kürze aufgeführt.' }
}[document.documentElement.lang === 'de' ? 'de' : 'en'];

const params   = new URLSearchParams(window.location.search);
const academic = ACADEMICS[params.get('id')];

if (!academic) {
  document.querySelector('.pd-inner').innerHTML =
    '<p style="padding:60px 0;color:var(--text-muted)">' + UI.notFound + ' <a href="index.html">' + UI.goBack + '</a></p>';
} else {
  document.title = academic.degree + ' — Mohammad Osama Khan';

  document.getElementById('ac-year').textContent        = academic.year;
  document.getElementById('ac-degree').textContent      = academic.degree;
  document.getElementById('ac-institution').textContent = academic.institution + ' · ' + academic.location;
  document.getElementById('ac-overview').textContent    = academic.overview;
  document.getElementById('ac-website').href            = academic.website;

  const tagsEl = document.getElementById('ac-tags');
  academic.tags.forEach(function (tag) {
    const span = document.createElement('span');
    span.className   = 'tag tag-small';
    span.textContent = tag;
    tagsEl.appendChild(span);
  });

  const sectionsEl = document.getElementById('ac-sections');
  academic.sections.forEach(function (section) {
    const div = document.createElement('div');
    div.className = 'pd-section';
    div.innerHTML = `
      <h3 class="pd-section-heading">${section.heading}</h3>
      <p class="pd-section-body">${section.body}</p>
    `;
    sectionsEl.appendChild(div);
  });

  const highlightsEl = document.getElementById('ac-highlights');
  highlightsEl.innerHTML = '<p class="pd-highlights-label">' + UI.glance + '</p>';
  academic.highlights.forEach(function (h) {
    const div = document.createElement('div');
    div.className   = 'pd-highlight-item';
    div.textContent = h;
    highlightsEl.appendChild(div);
  });

  // Courses accordion
  const coursesSectionEl = document.getElementById('ac-courses-section');
  if (coursesSectionEl && academic.courses !== undefined) {
    let html = '<div class="ac-courses-section"><h2 class="ac-courses-title">' + UI.courses + '</h2>';

    if (academic.courses.length === 0) {
      html += '<p class="ac-courses-empty">' + UI.coursesEmpty + '</p>';
    } else {
      html += '<div class="ac-courses-list">';
      academic.courses.forEach(function (course, i) {
        html += `
          <div class="ac-course-item" id="course-${i}">
            <div class="ac-course-header" onclick="toggleCourse(${i})">
              <div class="ac-course-header-left">
                ${course.code ? `<span class="ac-course-code">${course.code}</span>` : ''}
                <span class="ac-course-name">${course.name}</span>
              </div>
              <span class="ac-course-semester">${course.semester || ''}</span>
              <svg class="ac-course-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
            <div class="ac-course-body" id="course-body-${i}">
              <div class="ac-course-body-inner">
                <p class="ac-course-description">${course.description || ''}</p>
              </div>
            </div>
          </div>`;
      });
      html += '</div>';
    }

    html += '</div>';
    coursesSectionEl.innerHTML = html;
  }
}

function toggleCourse(i) {
  const item = document.getElementById('course-' + i);
  const body = document.getElementById('course-body-' + i);
  item.classList.toggle('open');
  body.classList.toggle('open');
}
