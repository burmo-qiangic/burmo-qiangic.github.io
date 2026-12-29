/* Progressive enhancement: the complete conference content works without JS. */
document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const groups = [...document.querySelectorAll('.nav-group')];

function closeGroups(except = null) {
  groups.forEach(group => {
    if (group !== except) group.open = false;
  });
}

function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  closeGroups();
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  navigation.classList.toggle('is-open', !isOpen);
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  if (isOpen) closeGroups();
});

groups.forEach(group => group.addEventListener('toggle', () => {
  if (group.open) closeGroups(group);
}));

navigation.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  closeMenu();
  const fragment = link.getAttribute('href');
  if (fragment && fragment.startsWith('#')) {
    const destination = document.querySelector(fragment);
    if (destination) {
      destination.setAttribute('tabindex', '-1');
      destination.focus({ preventScroll: true });
      destination.addEventListener('blur', () => destination.removeAttribute('tabindex'), { once: true });
    }
  }
});

document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openGroup = groups.find(group => group.open);
  if (openGroup) {
    openGroup.querySelector('summary').focus();
    closeGroups();
  } else if (menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

window.matchMedia('(min-width: 981px)').addEventListener('change', closeMenu);
