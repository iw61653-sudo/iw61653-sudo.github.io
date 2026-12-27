const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
const languages = document.querySelectorAll('.languages button');
const translations = document.querySelectorAll('[data-es]');

// Save the original English labels before switching languages.
translations.forEach(item => item.dataset.en = item.textContent);
function changeLanguage(lang) {
  document.documentElement.lang = lang;
  document.title = lang === 'es' ? 'Omar Lopez | TI y ciberseguridad' : 'Omar Lopez | IT & Cybersecurity';
  translations.forEach(item => item.textContent = item.dataset[lang]);
  languages.forEach(button => button.setAttribute('aria-pressed', button.lang === lang));
  highlight();
}
languages.forEach(button => button.addEventListener('click', () => changeLanguage(button.lang)));

function showMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? '×' : '☰';
}
menu.addEventListener('click', () => showMenu(!links.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});

// Side-by-side sections share a position, so favor the selected link.
const anchors = [...links.querySelectorAll('a')];
function highlight() {
  const visible = anchors.filter(link => {
    const box = document.querySelector(link.hash).getBoundingClientRect();
    return box.top < innerHeight * .45 && box.bottom > 76;
  });
  const current = visible.find(link => link.hash === location.hash) || visible[0];
  anchors.forEach(link => link.classList.toggle('active', link === current));
}
window.addEventListener('scroll', highlight);
window.addEventListener('resize', highlight);
window.addEventListener('hashchange', highlight);
highlight();
