/* ---------------------------------------------------------------------------
   farukozdemir.com — blog TR / EN toggle (vanilla JS)
   • Reads localStorage['farukozdemir-lang'] (default: tr)
   • Sets <html lang>, swaps <title> and <meta description> via data attributes
   • Shows only the active [data-i18n-content] block, hides the other
   • Same #lang-toggle / .lang-btn behaviour as the homepage (no reload)
--------------------------------------------------------------------------- */

const STORAGE_KEY = 'farukozdemir-lang';
const toggle = document.getElementById('lang-toggle');
const langButtons = document.querySelectorAll('[data-lang]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let currentLang = 'tr';

function pathLanguage() {
  return /\/blog\/en(?:\/|$)/.test(window.location.pathname) ? 'en' : 'tr';
}

function readStoredLanguage() {
  const pathLang = pathLanguage();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'en' || stored === 'tr') {
      // An explicit /blog/en/ URL should always open in English; otherwise
      // honour the visitor's saved site-wide preference.
      return pathLang === 'en' ? 'en' : stored;
    }
  } catch (_) {
    /* storage may be unavailable in private browsing — fall back to URL */
  }
  return pathLang;
}

function applyLanguage(lang) {
  const titleEl = document.querySelector('title');
  if (titleEl) {
    const value = lang === 'en' ? titleEl.dataset.i18nTitleEn : titleEl.dataset.i18nTitleTr;
    if (value) document.title = value;
  }

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) {
    const value = lang === 'en' ? descEl.dataset.i18nDescEn : descEl.dataset.i18nDescTr;
    if (value) descEl.setAttribute('content', value);
  }

  document.querySelectorAll('[data-i18n-content]').forEach((el) => {
    el.hidden = el.dataset.i18nContent !== lang;
  });

  document.documentElement.lang = lang;

  if (toggle) toggle.dataset.active = lang;
  langButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });
}

function setLanguage(lang) {
  if (lang === currentLang) return;

  const commit = () => {
    currentLang = lang;
    applyLanguage(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* storage may be unavailable in private browsing — no problem */
    }
  };

  if (reducedMotion.matches) {
    commit();
    return;
  }

  document.body.classList.add('lang-fading');
  window.setTimeout(() => {
    commit();
    window.requestAnimationFrame(() => document.body.classList.remove('lang-fading'));
  }, 150);
}

/* Language toggle ---------------------------------------------------------- */
if (toggle) {
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  toggle.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = event.key === 'ArrowLeft' ? 'tr' : 'en';
    setLanguage(next);
    toggle.querySelector(`[data-lang="${next}"]`)?.focus();
  });
}

/* Initialise with stored choice (default TR) ------------------------------- */
currentLang = readStoredLanguage();
applyLanguage(currentLang);
