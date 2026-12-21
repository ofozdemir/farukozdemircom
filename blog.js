/* ---------------------------------------------------------------------------
   farukozdemir.com — blog TR / EN language links (vanilla JS)
   • Every language link is a real <a href> to the matching TR or EN URL.
   • Clicking a link only records the visitor's preference in localStorage.
   • No DOM text swapping, hiding, or in-place title/meta changes.
--------------------------------------------------------------------------- */

const STORAGE_KEY = 'farukozdemir-lang';

document.querySelectorAll('#lang-toggle [data-lang]').forEach((link) => {
  link.addEventListener('click', () => {
    const lang = link.dataset.lang;
    if (lang !== 'tr' && lang !== 'en') return;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* storage may be unavailable in private browsing — navigation still works */
    }
  });
});
