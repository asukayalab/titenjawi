import './styles/tokens.css';
import './styles/base.css';
import { mount as mountHome } from './features/home/index.js';
import { mount as mountProfil } from './features/profil/index.js';
import { mount as mountKodratRejeki } from './features/kodrat-rejeki/index.js';
import { mount as mountPuasaWeton } from './features/puasa-weton/index.js';
import { mount as mountHariNikah } from './features/hari-nikah/index.js';
import { mount as mountPeringatan } from './features/peringatan/index.js';

const ROUTES = {
  kalender: { label: 'Kalender', mount: mountHome },
  profil: { label: 'Cek Profil Diri', mount: mountProfil },
  'kodrat-rejeki': { label: 'Hitung Kodrat Rejeki', mount: mountKodratRejeki },
  'hari-nikah': { label: 'Hari Baik Pernikahan', mount: mountHariNikah },
  'puasa-weton': { label: 'Hitung Puasa Weton', mount: mountPuasaWeton },
  peringatan: { label: 'Peringatan Orang Meninggal', mount: mountPeringatan },
};

const DEFAULT_ROUTE = 'kalender';

let currentUnmount = null;

function mountComingSoon(container) {
  container.innerHTML = `<h2>Segera hadir</h2><p>Modul ini masih dalam pengerjaan.</p>`;
}

function getRoute() {
  const hash = location.hash.replace('#', '');
  return ROUTES[hash] || ROUTES[DEFAULT_ROUTE];
}

function setMobileNavOpen(open) {
  const wrapper = document.getElementById('sidebar-nav-wrapper');
  const toggle = document.getElementById('sidebar-toggle');
  // display:none <-> flex (bukan max-height) supaya animasi fadeIn/drawItem
  // benar-benar restart tiap kali dibuka, persis kayak sc-if di spek desain
  wrapper.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

function closeMobileNav() {
  setMobileNavOpen(false);
}

function render() {
  const routeKey = location.hash.replace('#', '');
  const route = getRoute();

  document.querySelectorAll('.sidebar__link').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.route === routeKey);
  });
  closeMobileNav();

  if (currentUnmount) {
    currentUnmount();
    currentUnmount = null;
  }

  const content = document.getElementById('content');
  content.classList.remove('content--fade-in');
  void content.offsetWidth; // restart animation
  content.classList.add('content--fade-in');
  content.classList.toggle('content--centered', route.mount !== mountHome);

  currentUnmount = (route.mount ?? mountComingSoon)(content) || null;
}

function renderFooter() {
  const footer = document.getElementById('footer');
  const tahunSekarang = new Date().getFullYear();
  const tahunText = tahunSekarang > 2025 ? `2025-${tahunSekarang}` : '2025';

  footer.innerHTML = `
    <div class="site-footer__inner">
      &copy;${tahunText} | <span class="site-footer__brand">TitenJawi</span> bagian dari
      <a href="http://asukayalab.com" target="_blank" rel="noopener" class="site-footer__credit-link">Asukayalab</a>
    </div>
  `;
}

function renderShell() {
  const app = document.getElementById('app');
  const navItems = Object.entries(ROUTES)
    .map(([key, { label }], i) => `<li><a class="sidebar__link" href="#${key}" data-route="${key}" style="animation-delay:${0.04 * i}s">${label}</a></li>`)
    .join('');

  app.innerHTML = `
    <nav class="sidebar">
      <div class="sidebar__top">
        <div class="sidebar__top-row">
          <h1 class="sidebar__title"><a href="#kalender" class="sidebar__title-link">TitenJawi</a></h1>
          <button id="sidebar-toggle" class="sidebar__toggle" aria-label="Buka menu" aria-expanded="false">
            <span class="hamburger"></span>
          </button>
        </div>
        <div class="sidebar__nav-wrapper" id="sidebar-nav-wrapper">
          <ul class="sidebar__nav">${navItems}</ul>
        </div>
      </div>
    </nav>
    <main id="content" class="content"></main>
  `;

  const toggle = document.getElementById('sidebar-toggle');
  const wrapper = document.getElementById('sidebar-nav-wrapper');
  toggle.addEventListener('click', () => {
    setMobileNavOpen(!wrapper.classList.contains('is-open'));
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.sidebar') && wrapper.classList.contains('is-open')) {
      closeMobileNav();
    }
  });
}

renderShell();
renderFooter();
window.addEventListener('hashchange', render);
render();
