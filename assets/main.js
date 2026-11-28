const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
      menuButton.focus();
    }
  });
}

const projectFilters = [...document.querySelectorAll('[data-project-filter]')];
if (projectFilters.length) {
  const groups = [...document.querySelectorAll('#project-list [data-project-group]')];
  const status = document.querySelector('#project-count');
  projectFilters.forEach((button) => {
    button.addEventListener('click', () => {
      const area = button.dataset.projectFilter;
      projectFilters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
      let count = 0;
      groups.forEach((group) => {
        const matches = area === 'all' || group.dataset.projectGroup === area;
        group.hidden = !matches;
        if (matches) count += group.querySelectorAll('[data-project-category]').length;
      });
      status.textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
    });
  });
}
