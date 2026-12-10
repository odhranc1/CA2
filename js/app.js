// Ódhran Chamberlain portfolio - custom JavaScript
// Bootstrap handles the navbar collapse, accordion, collapse cards, modals and carousels.

document.addEventListener('DOMContentLoaded', function () {

  // 0. Scrollspy - highlights the current section in the navbar 
  const scrollSpy = new bootstrap.ScrollSpy(document.body, { target: '#mainNav' });

  // 1. Project filter: type buttons + year dropdown + live search 
  const projectItems = document.querySelectorAll('.project-item');
  const typeButtons = document.querySelectorAll('[data-type-filter]');
  const yearFilter = document.getElementById('yearFilter');
  const projectSearch = document.getElementById('projectSearch');
  const projectCount = document.getElementById('projectCount');
  const noProjects = document.getElementById('noProjects');
  let activeType = 'all';

  function applyProjectFilters() {
    const searchTerm = projectSearch.value.trim().toLowerCase();
    let matches = 0;

    projectItems.forEach(function (item) {
      const typeOk = activeType === 'all' || item.dataset.type === activeType;
      const yearOk = yearFilter.value === 'all' || item.dataset.year === yearFilter.value;
      const textOk = item.dataset.keywords.includes(searchTerm);
      const show = typeOk && yearOk && textOk;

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
  yearFilter.addEventListener('change', applyProjectFilters);

  document.getElementById('clearFilters').addEventListener('click', function () {
    projectSearch.value = '';
    yearFilter.value = 'all';
    typeButtons[0].click();
    projectSearch.focus();
  });

  applyProjectFilters();

  // 2. Project details modal 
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

  // 3. Contact form validation + personalised feedback 
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    formSuccess.classList.add('d-none');
    contactForm.classList.add('was-validated');

    if (!contactForm.checkValidity()) {
      const firstProblem = contactForm.querySelector(':invalid');
      if (firstProblem) firstProblem.focus();
      return;
    }

    const formValues = new FormData(contactForm);
    const firstName = String(formValues.get('fullName')).trim().split(/\s+/)[0];
    const reason = formValues.get('reason');

    formSuccess.textContent = 'Thanks ' + firstName + '! Your message about "' +
      reason + '" passed validation. (Demo only - no email was sent.)';
    formSuccess.classList.remove('d-none');

    contactForm.reset();
    contactForm.classList.remove('was-validated');
    formSuccess.focus();
  });

});