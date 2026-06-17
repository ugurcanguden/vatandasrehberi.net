/* =====================================================
   VATANDAŞ REHBERİ — script.js
   Yeni yayın eklemek için PUBLICATIONS dizisine
   yeni bir nesne ekleyin.
   ===================================================== */

const PUBLICATIONS = [
  {
    title: "Tapu Mevzuat",
    description: "Tapu işlemleri, gayrimenkul mevzuatı, harçlar, ipotek, satış, miras ve resmi işlemler hakkında pratik rehberler.",
    url: "https://tapumevzuat.vatandasrehberi.net/",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`
  },
  {
    title: "Vergi Mevzuat",
    description: "Vergi mevzuatı, beyan, harç, istisna, muafiyet ve vatandaşları ilgilendiren mali konular hakkında anlaşılır içerikler.",
    url: "https://vergimevzuat.vatandasrehberi.net/",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`
  }
  /* Yeni yayın için buraya yeni nesne ekleyin:
  {
    title: "Yeni Rehber",
    description: "Açıklama metni buraya gelecek.",
    url: "https://yenirehber.vatandasrehberi.net/",
    iconSvg: `...`
  }
  */
];

function renderPublications() {
  const grid = document.getElementById('publications-grid');
  if (!grid) return;
  grid.innerHTML = PUBLICATIONS.map((pub, i) => `
    <div class="pub-card fade-in fade-in-${i + 1}">
      <div class="pub-card-icon">${pub.iconSvg}</div>
      <h3>${pub.title}</h3>
      <p>${pub.description}</p>
      <a href="${pub.url}" class="btn btn-card" target="_blank" rel="noopener noreferrer">Siteye Git →</a>
    </div>
  `).join('');
}

function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !nav.contains(e.target)) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function initScrollHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

document.addEventListener('DOMContentLoaded', () => {
  renderPublications();
  initMobileNav();
  initScrollHeader();
});
