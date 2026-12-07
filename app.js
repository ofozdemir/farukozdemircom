/* ---------------------------------------------------------------------------
   farukozdemir.com — vanilla JS
   • TR / EN language switching without reload (default: TR, remembered)
   • Scroll reveals, active nav state
   • Web3Forms-ready contact form with inline status messages
--------------------------------------------------------------------------- */

document.documentElement.classList.add('js');

const I18N = {
  tr: {
    'meta.title': 'Ömer Faruk Özdemir — Kinetron Teknoloji A.Ş. Kurucu Ortak',
    'meta.description':
      'Ömer Faruk Özdemir kişisel portföyü: Kinetron Teknoloji, Qura Leather, SaraçCAD, hamveri.io ve DeveWood projeleri. Zanaat ve teknoloji, aynı tezgâhda.',

    'a11y.skip': 'İçeriğe geç',
    'nav.about': 'Hakkımda',
    'nav.projects': 'Projeler',
    'nav.blog': 'Blog',
    'nav.contact': 'İletişim',
    'nav.cta': 'Konuşalım',

    'hero.eyebrow': 'KİŞİSEL PORTFÖY — 2026',
    'hero.role': 'ENDÜSTRİYEL OTOMASYON · MEKATRONİK · ZANAAT',
    'hero.about1':
      'Endüstriyel otomasyon sistemleri ve mekatronik projeler geliştiriyorum. Su parkı güvenlik sistemlerinden el yapımı deri ürünlere, özel CAD çözümlerinden ahşap aksesuarlara uzanan çok yönlü bir üretim yolculuğundayım.',
    'hero.about2':
      'Gündüz teknoloji tezgâhında, akşam ise hobilerim için zanaat tezgâhında çalışıyorum. Vakit buldukça bu alanı kişisel bir not defteri gibi kullanıp uğraşılarımla ilgili notlar paylaşacağım; bazen elektronik ve yazılım üzerine teknik bir detay, bazen iyi bir deri ürün seçme kılavuzu...',
    'hero.ctaProjects': 'Projeleri keşfet',
    'hero.ctaContact': 'İletişime geç',

    'art.label': 'CRAFT × TECHNOLOGY',
    'art.caption': 'El emeği, kodla buluştu.',
    'art.leather': 'DERİ',
    'art.wood': 'AHŞAP',
    'art.code': 'KOD',

    'aria.kinetron': 'Kinetron Teknoloji — siteyi yeni sekmede ziyaret et',
    'aria.qura': 'Qura Leather — siteyi yeni sekmede ziyaret et',
    'aria.saraccad': 'SaraçCAD — siteyi yeni sekmede ziyaret et',
    'aria.hamveri': 'hamveri.io — siteyi yeni sekmede ziyaret et',
    'aria.devewood': 'DeveWood — siteyi yeni sekmede ziyaret et',

    'ticker.1': 'SU PARKI GÜVENLİĞİ',
    'ticker.2': 'DERİ İŞÇİLİĞİ',
    'ticker.3': 'ÖZEL CAD',
    'ticker.4': 'AHŞAP TASARIM',

    'projects.eyebrow': '01 / MARKALAR & PROJELER',
    'projects.title': 'Tezgâhtan teknolojiye.',
    'projects.subtitle': 'Beş ayrı disiplin, tek bir üretim anlayışı.',

    'kinetron.tag1': 'Güvenlik Teknolojisi',
    'kinetron.tag2': 'Anahtar Teslim',
    'kinetron.desc':
      'Su parkı güvenlik ekipmanları üreten, dünyada birçok tesiste kurulu çözümleriyle sektörüne yıllardır anahtar teslim güvenlik ortaklığı sunan teknoloji markası.',

    'qura.tag1': 'El Yapımı',
    'qura.tag2': 'Hakiki Deri',
    'qura.desc':
      'Hobi olarak başlayan bir serüvenin ürünü; hakiki deriden tamamen el kesimi ve el dikişiyle üretilen cüzdan, çanta, kartlık ve kemer koleksiyonu.',

    'saraccad.tag1': 'Özel Yazılım',
    'saraccad.desc':
      'Deri üretimindeki kendi ihtiyaçlarımdan yola çıkarak geliştirdiğim, kalıp ve tasarım süreçlerini hızlandıran özel CAD uygulaması. Topluluk sayfasında kullanabileceğiniz ücretsiz deri kalıpları. Yapay zeka ajanları için MCP.',

    'hamveri.short': 'Bulut IoT',
    'hamveri.tag1': 'Bulut IoT Platformu',
    'hamveri.tag2': 'Ultra Hafif',
    'hamveri.desc':
      'Saniyeler içinde cihaz ve uygulamalarınızı IoT platformuna bağlayın. Telegram ve Slack bildirimleri alın, canlı paneller tasarlayın ve müşterilerinizle paylaşın.',

    'devewood.tag1': 'Ahşap Aksesuar',
    'devewood.tag2': 'Doğal Malzeme',
    'devewood.desc':
      'Doğal ahşabın karakterini modern formlarla buluşturan, günlük kullanıma yönelik özgün ahşap aksesuar markası.',

    'notes.eyebrow': '02 / NOTLAR & BLOG',
    'notes.title': 'Tezgâhtan notlar.',
    'notes.subtitle':
      'Elektronikten yazılıma, deriden ahşaba; tezgâhta biriken notlar, kılavuzlar ve denemeler.',
    'notes.indexName': 'Notlar & Blog',
    'notes.indexTag': 'Editoryal',
    'notes.read': 'Oku',
    'notes.all': 'Tüm notları gör',
    'notes.post1Title': "SaraçCAD: Deri kalıbının CAD'i",
    'notes.post1Desc':
      "Deri kalıbını milimetre hassasiyetinde çizen tarayıcı tabanlı CAD'in nasıl doğduğunu ve nasıl çalıştığını anlattım.",
    'notes.post2Title': 'Ajanlar tezgâhta: SaraçCAD ve MCP',
    'notes.post2Desc':
      'MCP sunucusu yapay zekâ ajanlarına sıfırdan ya da mevcut kalıbı klonlayarak deri kalıbı tasarlama yeteneği veriyor.',

    'contact.eyebrow': '03 / İLETİŞİM',
    'contact.title': 'Birlikte bir şey üretelim.',
    'contact.subtitle': 'Sorular, iş birlikleri ya da sadece merhaba demek için yazın.',
    'contact.note1': 'DERİ · AHŞAP · TEKNOLOJİ',
    'contact.note2': 'YENİ FİKİRLERE AÇIK',

    'form.name': 'Ad',
    'form.namePlaceholder': 'Adınız',
    'form.email': 'E-posta',
    'form.emailPlaceholder': 'ornek@eposta.com',
    'form.subject': 'Konu',
    'form.subjectPlaceholder': 'Bir konu seçin',
    'form.subject1': 'Genel görüşme',
    'form.subject2': 'Kinetron Teknoloji',
    'form.subject3': 'Qura Leather',
    'form.subject4': 'Diğer',
    'form.message': 'Mesaj',
    'form.messagePlaceholder': 'Mesajınızı yazın...',
    'form.submit': 'Mesaj gönder',
    'form.footnote': 'WEB3FORMS İLE GÜVENLİ İLETİM',
    'form.sending': 'Mesajınız gönderiliyor...',
    'form.success': 'Mesajınız iletildi. Yazdığınız için teşekkürler!',
    'form.error': 'Mesajınız şu anda iletilemedi. Lütfen tekrar deneyin.',
    'form.keyError':
      'Web3Forms erişim anahtarı henüz yapılandırılmadı. Lütfen site sahibiyle iletişime geçin.',
    'form.invalid': 'Lütfen zorunlu alanları geçerli bilgilerle doldurun.',

    'footer.rights': '© 2026 Ömer Faruk Özdemir. Tüm hakları saklıdır.',
    'footer.craft': 'CRAFT × CODE',
    'footer.top': 'Yukarı dön ↑',
  },

  en: {
    'meta.title': 'Ömer Faruk Özdemir — Co-founder, Kinetron Teknoloji A.Ş.',
    'meta.description':
      'Personal portfolio of Ömer Faruk Özdemir: Kinetron Teknoloji, Qura Leather, SaraçCAD, hamveri.io and DeveWood. Craft and technology on the same workbench.',

    'a11y.skip': 'Skip to content',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.cta': "Let's talk",

    'hero.eyebrow': 'PERSONAL PORTFOLIO — 2026',
    'hero.role': 'INDUSTRIAL AUTOMATION · MECHATRONICS · CRAFT',
    'hero.about1':
      'I develop industrial automation systems and mechatronic projects. My production journey spans from waterpark safety systems and custom CAD software to handcrafted leather goods and wooden accessories.',
    'hero.about2':
      'By day I work at the technology bench; by evening, at the craft bench for my passions. Whenever time permits, I’ll use this space as a personal notebook to share notes on what I’m building—anything from electronics and software to a guide on choosing quality leather goods.',
    'hero.ctaProjects': 'Explore projects',
    'hero.ctaContact': 'Get in touch',

    'art.label': 'CRAFT × TECHNOLOGY',
    'art.caption': 'Where handcraft meets code.',
    'art.leather': 'LEATHER',
    'art.wood': 'WOOD',
    'art.code': 'CODE',

    'aria.kinetron': 'Kinetron Teknoloji — visit website in a new tab',
    'aria.qura': 'Qura Leather — visit website in a new tab',
    'aria.saraccad': 'SaraçCAD — visit website in a new tab',
    'aria.hamveri': 'hamveri.io — visit website in a new tab',
    'aria.devewood': 'DeveWood — visit website in a new tab',

    'ticker.1': 'WATER PARK SAFETY',
    'ticker.2': 'LEATHER CRAFT',
    'ticker.3': 'CUSTOM CAD',
    'ticker.4': 'WOOD DESIGN',

    'projects.eyebrow': '01 / BRANDS & PROJECTS',
    'projects.title': 'From workbench to technology.',
    'projects.subtitle': 'Five disciplines, one way of making.',

    'kinetron.tag1': 'Safety Technology',
    'kinetron.tag2': 'Turnkey',
    'kinetron.desc':
      'A technology brand manufacturing water park safety equipment, with installations at facilities around the world and years of turnkey safety partnership behind it.',

    'qura.tag1': 'Handcrafted',
    'qura.tag2': 'Genuine Leather',
    'qura.desc':
      'The product of a journey that began as a hobby: wallets, bags, card holders and belts, entirely hand-cut and hand-stitched from genuine leather.',

    'saraccad.tag1': 'Custom Software',
    'saraccad.desc':
      'A bespoke CAD application I developed from my own needs in leather production, speeding up pattern-making and design workflows. Free leather patterns on the community page, plus MCP support for AI agents.',

    'hamveri.short': 'Cloud IoT',
    'hamveri.tag1': 'Cloud IoT Platform',
    'hamveri.tag2': 'Ultra Lightweight',
    'hamveri.desc':
      'Connect your devices and applications to the IoT platform in seconds. Get Telegram and Slack notifications, design live dashboards and share them with your customers.',

    'devewood.tag1': 'Wooden Accessories',
    'devewood.tag2': 'Natural Material',
    'devewood.desc':
      'An original line of wooden accessories for everyday use, bringing the character of natural wood together with modern forms.',

    'notes.eyebrow': '02 / NOTES & BLOG',
    'notes.title': 'Notes from the bench.',
    'notes.subtitle':
      'Notes, guides and experiments gathered at the bench, from electronics and software to leather and wood.',
    'notes.indexName': 'Notes & Blog',
    'notes.indexTag': 'Editorial',
    'notes.read': 'Read',
    'notes.all': 'View all notes',
    'notes.post1Title': 'SaraçCAD: A CAD for leather patterns',
    'notes.post1Desc':
      'How the browser-based CAD that draws leather patterns in millimetre precision came to be, and how it works.',
    'notes.post2Title': 'Agents at the bench: SaraçCAD and MCP',
    'notes.post2Desc':
      'The MCP server lets AI agents design leather patterns from scratch or by cloning an existing one.',

    'contact.eyebrow': '03 / CONTACT',
    'contact.title': "Let's make something together.",
    'contact.subtitle': 'For questions, collaborations, or simply to say hello.',
    'contact.note1': 'LEATHER · WOOD · TECHNOLOGY',
    'contact.note2': 'OPEN TO NEW IDEAS',

    'form.name': 'Name',
    'form.namePlaceholder': 'Your name',
    'form.email': 'Email',
    'form.emailPlaceholder': 'you@example.com',
    'form.subject': 'Subject',
    'form.subjectPlaceholder': 'Choose a subject',
    'form.subject1': 'General inquiry',
    'form.subject2': 'Kinetron Teknoloji',
    'form.subject3': 'Qura Leather',
    'form.subject4': 'Other',
    'form.message': 'Message',
    'form.messagePlaceholder': 'Write your message...',
    'form.submit': 'Send message',
    'form.footnote': 'SECURE DELIVERY VIA WEB3FORMS',
    'form.sending': 'Sending your message...',
    'form.success': 'Your message was sent. Thanks for reaching out!',
    'form.error': "Your message couldn't be sent. Please try again.",
    'form.keyError':
      "The Web3Forms access key isn't configured yet. Please contact the site owner.",
    'form.invalid': 'Please fill in all required fields with valid information.',

    'footer.rights': '© 2026 Ömer Faruk Özdemir. All rights reserved.',
    'footer.craft': 'CRAFT × CODE',
    'footer.top': 'Back to top ↑',
  },
};

const STORAGE_KEY = 'farukozdemir-lang';
const toggle = document.getElementById('lang-toggle');
const langButtons = document.querySelectorAll('[data-lang]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let currentLang = 'tr';

function readStoredLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'en' || stored === 'tr' ? stored : 'tr';
  } catch (_) {
    return 'tr';
  }
}

function translateText(key, lang) {
  return (I18N[lang] && I18N[lang][key]) || key;
}

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.tr;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] === undefined) return;
    el.textContent = dict[key];
    // Keep the submitted subject in the active language as well.
    if (el.tagName === 'OPTION' && el.value !== '') el.value = dict[key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const value = dict[el.dataset.i18nPlaceholder];
    if (value !== undefined) el.setAttribute('placeholder', value);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const value = dict[el.dataset.i18nAria];
    if (value !== undefined) el.setAttribute('aria-label', value);
  });

  document.documentElement.lang = lang;
  document.title = dict['meta.title'];
  document.querySelector('meta[name="description"]')?.setAttribute('content', dict['meta.description']);

  if (toggle) toggle.dataset.active = lang;
  langButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });
}

function setLanguage(lang) {
  if (!I18N[lang] || lang === currentLang) return;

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

/* Contact form ------------------------------------------------------------- */
const form = document.getElementById('contact-form');
if (form) {
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');

  function showStatus(key, variant) {
    if (!statusEl) return;
    statusEl.className = `form-status ${variant} mt-8 items-center gap-3 px-4 py-3 text-sm`;
    statusEl.dataset.i18n = key;
    statusEl.textContent = translateText(key, currentLang);
  }

  function validate() {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !emailPattern.test(email) || !form.subject.value || !form.message.value.trim()) {
      if (!name) nameInput.focus();
      else if (!emailPattern.test(email)) emailInput.focus();
      else if (!form.subject.value) form.subject.focus();
      else form.message.focus();
      showStatus('form.invalid', 'is-error');
      return false;
    }
    return true;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = new FormData(form);
    payload.set('from_name', nameInput.value.trim());

    submitBtn.disabled = true;
    showStatus('form.sending', 'is-pending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
        headers: { Accept: 'application/json' },
      });
      const result = await response.json().catch(() => ({}));
      const keyIssue = response.status === 401 || /access[\s_-]?key/i.test(result?.message || '');

      if (response.ok && result.success) {
        form.reset();
        statusEl.dataset.i18n = 'form.success';
        showStatus('form.success', 'is-success');
      } else {
        showStatus(keyIssue ? 'form.keyError' : 'form.error', 'is-error');
      }
    } catch (_) {
      showStatus('form.error', 'is-error');
    } finally {
      submitBtn.disabled = false;
    }
  });
}

/* Scroll reveal ------------------------------------------------------------ */
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
  );
  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

/* Active navigation state -------------------------------------------------- */
const navLinks = document.querySelectorAll('[data-nav]');
if ('IntersectionObserver' in window && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === entry.target.id);
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  ['hakkinda', 'projeler', 'iletisim'].forEach((id) => {
    const section = document.getElementById(id);
    if (section) sectionObserver.observe(section);
  });
}

/* Initialise with stored choice (default TR) ------------------------------- */
currentLang = readStoredLanguage();
applyLanguage(currentLang);
