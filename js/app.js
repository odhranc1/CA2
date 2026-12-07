// Odhran Chamberlain portfolio - custom JavaScript
// Bootstrap handles the navbar collapse, accordion, modal and carousel.
// The features below are my own code.

document.addEventListener('DOMContentLoaded', function () {

  // 1. Project filter + live search (custom JS feature 1)
  const projectItems = document.querySelectorAll('.project-item');
  const typeButtons = document.querySelectorAll('[data-type-filter]');
  const projectSearch = document.getElementById('projectSearch');
  const projectCount = document.getElementById('projectCount');
  const noProjects = document.getElementById('noProjects');
  let activeType = 'all';

  function applyProjectFilters() {
    const searchTerm = projectSearch.value.trim().toLowerCase();
    let matches = 0;

    projectItems.forEach(function (item) {
      const typeOk = activeType === 'all' || item.dataset.type === activeType;
      const textOk = item.dataset.keywords.includes(searchTerm);
      const show = typeOk && textOk;

      item.classList.toggle('d-none', !show);
      if (show) matches++;
    });

    projectCount.textContent =
      'Showing ' + matches + ' of ' + projectItems.length + ' projects';
    noProjects.classList.toggle('d-none', matches > 0);
  }

  typeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      activeType = button.dataset.typeFilter;

      typeButtons.forEach(function (other) {
        const selected = other === button;
        other.classList.toggle('btn-dark', selected);
        other.classList.toggle('btn-outline-dark', !selected);
        other.setAttribute('aria-pressed', selected);
      });

      applyProjectFilters();
    });
  });

  projectSearch.addEventListener('input', applyProjectFilters);

  document.getElementById('clearFilters').addEventListener('click', function () {
    projectSearch.value = '';
    typeButtons[0].click();
    projectSearch.focus();
  });

  applyProjectFilters();

    // 2. Project details modal (custom JS feature 2 - dynamic content)
  const projectModal = document.getElementById('projectModal');

  projectModal.addEventListener('show.bs.modal', function (event) {
    const card = event.relatedTarget;

    document.getElementById('projectModalTitle').textContent = card.dataset.title;
    document.getElementById('projectModalSummary').textContent = card.dataset.summary;
    document.getElementById('projectModalTools').textContent = card.dataset.tools;

    const image = document.getElementById('projectModalImage');
    image.src = card.dataset.image;
    image.alt = 'Screenshot of ' + card.dataset.title;
  });

});