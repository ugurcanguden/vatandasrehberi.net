/* =====================================================
   VATANDAŞ REHBERİ — script.js
   Yeni yayın eklemek için PUBLICATIONS dizisine
   yeni bir nesne ekleyin.
   ===================================================== */

// ---- Yayın Konfigürasyonu ----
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
  },
  {
    title: "Hukuk Rehberi",
    description: "Hukuki süreçler, dava, itiraz, tüketici hakları ve günlük hayatta karşılaşılan hukuki konulara dair anlaşılır rehberler.",
    url: "https://hukukrehberi.vatandasrehberi.net/",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 6h14"/><path d="M3 10l4 4-4 4"/><path d="M21 10l-4 4 4 4"/><path d="M6 18h12"/></svg>`
  }
  /* Yeni yayın için buraya yeni nesne ekleyin:
  {
    title: "Yeni Rehber",
    description: "Açıklama metni.",
    url: "https://yenirehber.vatandasrehberi.net/",
    iconSvg: `...`
  }
  */
];

// ---- AdSense ----
const ADSENSE_CLIENT = 'ca-pub-9339461513261360';

function loadAdSense() {
  if (document.querySelector('script[src*="adsbygoogle"]')) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
  s.crossOrigin = 'anonymous';
  document.head.appendChild(s);
}

// ---- Çerez Onay Yönetimi ----
const CONSENT_KEY = 'vr_cookie_consent';

function getConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
}
function setConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
}

function initCookieConsent() {
  const consent = getConsent();
  if (consent === 'accepted') {
    loadAdSense();
    return;
  }
  if (consent === 'rejected') return;

  // İlk ziyaret — banner göster
  const banner = document.createElement('div');
  banner.id = 'cookie-banner';
  banner.className = 'cookie-banner';
  banner.setAttribute('role', 'alertdialog');
  banner.setAttribute('aria-label', 'Çerez bildirimi');
  banner.innerHTML = `
    <div class="cookie-banner-inner">
      <p class="cookie-banner-text">
        Bu site deneyimi iyileştirmek, ziyaretleri analiz etmek ve reklam hizmetleri
        sunmak için çerezler kullanabilir.
      </p>
      <div class="cookie-banner-actions">
        <button id="cookie-reject" class="cookie-btn cookie-btn-ghost">Reddet</button>
        <a href="/cerez-politikasi.html" class="cookie-btn cookie-btn-outline">Detayları Gör</a>
        <button id="cookie-accept" class="cookie-btn cookie-btn-primary">Kabul Et</button>
      </div>
    </div>
  `;
  document.body.appendChild(banner);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => banner.classList.add('visible'));
  });

  banner.querySelector('#cookie-accept').addEventListener('click', () => {
    setConsent('accepted');
    hideBanner(banner);
    loadAdSense();
  });

  banner.querySelector('#cookie-reject').addEventListener('click', () => {
    setConsent('rejected');
    hideBanner(banner);
  });
}

function hideBanner(banner) {
  banner.classList.remove('visible');
  setTimeout(() => { if (banner.parentNode) banner.parentNode.removeChild(banner); }, 400);
}

// ---- Yayın Kartları ----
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

// ---- Mobile Nav ----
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

// ---- Scroll Header ----
function initScrollHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  renderPublications();
  initMobileNav();
  initScrollHeader();
  initCookieConsent();
});
