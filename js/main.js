// ========== Shared footer (written once, used by every page) ==========
const footer = document.querySelector('.site-footer');
const currentPage = location.pathname.split('/').pop() || 'index.html';

const footerLinks = [
    { href: 'index.html', key: 'footer.home', text: 'Home' },
    { href: 'store.html', key: 'footer.store', text: 'Store' },
    { href: 'legal.html#privacy', key: 'footer.privacy', text: 'Privacy Policy' },
    { href: 'legal.html#terms', key: 'footer.terms', text: 'Terms and Conditions' }
];

footer.innerHTML = `
    <div class="footer-inner">
        <div class="footer-brand">
            <a href="index.html" class="footer-logo">Solvanta</a>
            <p data-i18n="hero.tagline">You bring the problem. We build the solution.</p>
        </div>
        <nav aria-label="Footer" data-i18n-label="footer.label">
            <ul class="footer-links">
                ${footerLinks.map((link) => `
                    <li><a href="${link.href}" data-i18n="${link.key}"${link.href === currentPage ? ' aria-current="page"' : ''}>${link.text}</a></li>
                `).join('')}
            </ul>
        </nav>
    </div>
    <p class="footer-copy">
        © <span class="footer-year">${new Date().getFullYear()}</span> Solvanta.
        <span data-i18n="footer.rights">All rights reserved.</span>
    </p>
`;


// ========== Theme (Light / Dark) ==========
const THEME_KEY = 'theme';
const themeToggle = document.getElementById('theme-toggle');

// First visit: follow the device setting. After that: use the saved choice.
function getInitialTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;

    const isDark = theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.textContent = isDark ? '☀️' : '🌙';
}

// Kept here (not read from the page) because, with the fade, the page changes
// a moment after the click: a fast second click must still know the new theme.
let currentTheme = getInitialTheme();
applyTheme(currentTheme);

themeToggle.addEventListener('click', () => {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    currentTheme = newTheme;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // A quick, smooth fade between the two themes (CSS sets its speed).
    // Old browsers, or people who asked for less motion: switch at once.
    if (document.startViewTransition && !reduceMotion) {
        document.startViewTransition(() => applyTheme(newTheme));
    } else {
        applyTheme(newTheme);
    }

    localStorage.setItem(THEME_KEY, newTheme);
});


// ========== Language (English / Arabic) ==========
const LANG_KEY = 'lang';
const langToggle = document.getElementById('lang-toggle');

// Every text on the page that can change. Keys match data-i18n="..." in the HTML.
const translations = {
    en: {
        'title.home': 'Home',
        'title.store': 'Store',
        'title.legal': 'Terms & Policies',
        'nav.label': 'Main navigation',
        'nav.home': 'Home',
        'nav.services': 'Services',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
        'nav.store': 'Store',
        'theme.label': 'Toggle dark mode',
        'cart': 'Cart',
        'hero.tagline': 'You bring the problem. We build the solution.',
        'vision.eyebrow': 'Our Vision',
        'vision.title': 'It all begins with a single wingbeat',
        'vision.p1': 'There is an old idea that the flutter of a butterfly’s wings on one side of the world can stir a storm on the other. We believe in it, not as a theory, but as the way good work travels.',
        'vision.p2': 'Every problem we solve begins small: a slow page, a lost order, a process that steals someone’s afternoon. We fix it with care. Then something quiet happens. A business saves an hour and gives it back to its people. A customer finds exactly what they needed. A team that was struggling starts to grow. One solution becomes many, branching outward in ways we may never fully see.',
        'vision.p3': 'That is what we build for. Not just software that works, but small beginnings that keep moving, carrying a little more hope into the world with every problem we solve.',
        'vision.step1.title': 'A small fix',
        'vision.step1.text': 'One problem, solved with care.',
        'vision.step2.title': 'It ripples outward',
        'vision.step2.text': 'Time saved, doors opened, people helped.',
        'vision.step3.title': 'Hope, multiplied',
        'vision.step3.text': 'Small beginnings that grow into something greater.',
        'vision.quote': 'One small solution. Countless ripples of hope.',
        'services.eyebrow': 'What we do',
        'services.title': 'Our Services',
        'services.intro': 'From the first idea to launch day, we turn problems into products people love.',
        'services.web.title': 'Web Development',
        'services.web.text': 'Fast, elegant websites and web apps that look beautiful on every screen and grow with your business.',
        'services.mobile.title': 'Mobile Apps',
        'services.mobile.text': 'Smooth iOS and Android apps your customers will love to open, every single day.',
        'services.design.title': 'UI/UX Design',
        'services.design.text': 'Thoughtful interfaces built around real people, so every tap and click feels natural.',
        'services.cloud.title': 'Cloud & Backend',
        'services.cloud.text': 'Secure, scalable systems and APIs that keep your product running around the clock.',
        'projects.eyebrow': 'Our work',
        'projects.title': 'Our Projects',
        'projects.intro': 'One is already out in the world. The others are still taking shape in the dark.',
        'projects.live': 'Live',
        'projects.soon': 'Coming soon',
        'projects.classified': 'Classified',
        'projects.unavailable': 'Unavailable',
        'projects.store.title': 'Solvanta Store',
        'projects.store.text': 'A complete online store built on a real product API, with instant search, smart filters and a smooth cart.',
        'projects.store.link': 'Visit the store',
        'projects.store.preview': 'Preview of the Solvanta Store',
        'projects.secret.text': 'The details are still a secret.',
        'projects.secret2.title': 'Project Nº 02',
        'projects.secret2.hint': 'A hint: it fits in your pocket.',
        'projects.secret3.title': 'Project Nº 03',
        'projects.secret3.hint': 'A hint: it never sleeps.',
        'contact.eyebrow': 'Get in touch',
        'contact.title': "Let's build what's next",
        'contact.intro': "Tell us about the problem that keeps you up at night. We'll take it from there.",
        'contact.open': "We're online now",
        'contact.closed': "We're away, we'll reply soon",
        'contact.email.title': 'Write to us',
        'contact.send': 'Send an email',
        'contact.copy': 'Copy email',
        'contact.copied': 'Copied!',
        'contact.copyFail': 'Copy failed, please select it manually',
        'contact.reply': 'We read every message and usually reply within one business day.',
        'contact.hours.title': 'Working hours',
        'contact.hours.days': 'Sunday – Thursday',
        'contact.hours.time': '9:00 AM – 5:00 PM (Amman time)',
        'contact.phone.title': 'Phone',
        'contact.phone.note': 'During working hours',
        'contact.location.title': 'Location',
        'contact.location.city': 'Amman, Jordan',
        'contact.location.note': 'And wherever you are, online.',
        'contact.languages.title': 'Languages',
        'contact.languages.text': 'Arabic & English',
        'contact.languages.note': 'Talk to us in the one you love.',
        'footer.label': 'Footer',
        'footer.home': 'Home',
        'footer.store': 'Store',
        'footer.privacy': 'Privacy Policy',
        'footer.terms': 'Terms and Conditions',
        'footer.rights': 'All rights reserved.',
        // The language button always offers the OTHER language
        'lang.button': 'العربية',
        'lang.buttonLang': 'ar',
        'lang.label': 'التبديل إلى العربية'
    },
    ar: {
        'title.home': 'الرئيسية',
        'title.store': 'المتجر',
        'title.legal': 'الشروط والسياسات',
        'nav.label': 'القائمة الرئيسية',
        'nav.home': 'الرئيسية',
        'nav.services': 'خدماتنا',
        'nav.projects': 'مشاريعنا',
        'nav.contact': 'تواصل معنا',
        'nav.store': 'المتجر',
        'theme.label': 'تبديل الوضع الليلي',
        'cart': 'السلة',
        'hero.tagline': 'أحضِر لنا المشكلة، ونحن نبني الحل.',
        'vision.eyebrow': 'رؤيتنا',
        'vision.title': 'كل شيء يبدأ بخفقة جناح واحدة',
        'vision.p1': 'هناك فكرة قديمة تقول إن رفرفة جناحَي فراشة في طرفٍ من العالم قد تُثير عاصفة في طرفه الآخر. نحن نؤمن بها، لا كنظرية، بل كالطريقة التي ينتقل بها العمل الجيد.',
        'vision.p2': 'كل مشكلة نحلّها تبدأ صغيرة: صفحة بطيئة، أو طلب ضائع، أو إجراء يسرق من أحدهم ساعات يومه. نُصلحها بعناية، ثم يحدث شيء هادئ. شركةٌ توفّر ساعة فتمنحها لفريقها. عميلٌ يجد تماماً ما كان يحتاجه. فريقٌ كان يتعثّر يبدأ بالنمو. يصبح الحلّ الواحد حلولاً كثيرة، تتفرّع وتمتدّ بطرقٍ قد لا نراها كلها أبداً.',
        'vision.p3': 'ولهذا نبني. لا برمجياتٍ تعمل فحسب، بل بداياتٍ صغيرة تبقى في حركة، تحمل مع كل مشكلة نحلّها شيئاً من الأمل إلى العالم.',
        'vision.step1.title': 'حلٌّ صغير',
        'vision.step1.text': 'مشكلة واحدة، نحلّها بعناية.',
        'vision.step2.title': 'أثرٌ يتّسع',
        'vision.step2.text': 'وقتٌ يُوفَّر، وأبوابٌ تُفتح، وأناسٌ يُساعَدون.',
        'vision.step3.title': 'أملٌ يتضاعف',
        'vision.step3.text': 'بداياتٌ صغيرة تكبر لتصبح شيئاً أعظم.',
        'vision.quote': 'حلٌّ صغيرٌ واحد… وموجاتٌ لا تُحصى من الأمل.',
        'services.eyebrow': 'ماذا نقدّم',
        'services.title': 'خدماتنا',
        'services.intro': 'من الفكرة الأولى حتى يوم الإطلاق، نحوّل المشكلات إلى منتجات يحبّها الناس.',
        'services.web.title': 'تطوير المواقع',
        'services.web.text': 'مواقع وتطبيقات ويب سريعة وأنيقة، تبدو رائعة على كل شاشة وتنمو مع أعمالك.',
        'services.mobile.title': 'تطبيقات الموبايل',
        'services.mobile.text': 'تطبيقات iOS وAndroid سلسة، يحبّ عملاؤك فتحها كل يوم.',
        'services.design.title': 'تصميم الواجهات وتجربة المستخدم',
        'services.design.text': 'واجهات مدروسة مبنية حول الناس الحقيقيين، لتبدو كل لمسة ونقرة طبيعية.',
        'services.cloud.title': 'الأنظمة السحابية والخوادم',
        'services.cloud.text': 'أنظمة وواجهات برمجية آمنة وقابلة للتوسّع، تُبقي منتجك يعمل على مدار الساعة.',
        'projects.eyebrow': 'أعمالنا',
        'projects.title': 'مشاريعنا',
        'projects.intro': 'واحدٌ منها انطلق إلى العالم، والبقية ما زالت تتشكّل في الظل.',
        'projects.live': 'متاح الآن',
        'projects.soon': 'قريباً',
        'projects.classified': 'سرّي',
        'projects.unavailable': 'غير متاح',
        'projects.store.title': 'متجر Solvanta',
        'projects.store.text': 'متجر إلكتروني متكامل مبني على واجهة منتجات حقيقية، مع بحث فوري وفلاتر ذكية وسلة سلسة.',
        'projects.store.link': 'زُر المتجر',
        'projects.store.preview': 'معاينة لمتجر Solvanta',
        'projects.secret.text': 'التفاصيل ما زالت سرّاً.',
        'projects.secret2.title': 'المشروع Nº 02',
        'projects.secret2.hint': 'تلميح: يتّسع في جيبك.',
        'projects.secret3.title': 'المشروع Nº 03',
        'projects.secret3.hint': 'تلميح: إنه لا ينام أبداً.',
        'contact.eyebrow': 'تواصل معنا',
        'contact.title': 'لنبنِ ما هو قادم',
        'contact.intro': 'أخبرنا عن المشكلة التي تؤرّقك، ودَع الباقي علينا.',
        'contact.open': 'نحن متّصلون الآن',
        'contact.closed': 'خارج أوقات العمل، وسنردّ قريباً',
        'contact.email.title': 'راسِلنا',
        'contact.send': 'أرسِل بريداً',
        'contact.copy': 'انسخ البريد',
        'contact.copied': 'تم النسخ!',
        'contact.copyFail': 'تعذّر النسخ، يرجى تحديده يدوياً',
        'contact.reply': 'نقرأ كل رسالة، ونردّ عادةً خلال يوم عمل واحد.',
        'contact.hours.title': 'أوقات العمل',
        'contact.hours.days': 'الأحد – الخميس',
        'contact.hours.time': '9:00 صباحاً – 5:00 مساءً (بتوقيت عمّان)',
        'contact.phone.title': 'الهاتف',
        'contact.phone.note': 'خلال أوقات العمل',
        'contact.location.title': 'الموقع',
        'contact.location.city': 'عمّان، الأردن',
        'contact.location.note': 'وأينما كنت، عبر الإنترنت.',
        'contact.languages.title': 'اللغات',
        'contact.languages.text': 'العربية والإنجليزية',
        'contact.languages.note': 'تحدّث إلينا باللغة التي تحبها.',
        'footer.label': 'تذييل الصفحة',
        'footer.home': 'الرئيسية',
        'footer.store': 'المتجر',
        'footer.privacy': 'سياسة الخصوصية',
        'footer.terms': 'الشروط والأحكام',
        'footer.rights': 'جميع الحقوق محفوظة.',
        'lang.button': 'English',
        'lang.buttonLang': 'en',
        'lang.label': 'Switch to English'
    }
};

// English is the default; after that, use the saved choice.
function getInitialLanguage() {
    const savedLang = localStorage.getItem(LANG_KEY);
    return savedLang === 'ar' ? 'ar' : 'en';
}

function applyLanguage(lang) {
    const text = translations[lang];

    // 1. Language and direction of the whole page
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // 2. Visible text
    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.dataset.i18n;
        if (text[key]) {
            element.textContent = text[key];
        }
    });

    // 3. aria-label (text for screen readers)
    document.querySelectorAll('[data-i18n-label]').forEach((element) => {
        const key = element.dataset.i18nLabel;
        if (text[key]) {
            element.setAttribute('aria-label', text[key]);
        }
    });

    // 3a. alt (text that describes an image)
    document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
        const key = element.dataset.i18nAlt;
        if (text[key]) {
            element.alt = text[key];
        }
    });

    // 3b. placeholder (hint text inside an input)
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
        const key = element.dataset.i18nPlaceholder;
        if (text[key]) {
            element.placeholder = text[key];
        }
    });

    // 4. The language button offers the other language
    langToggle.textContent = text['lang.button'];
    langToggle.lang = text['lang.buttonLang'];
    langToggle.setAttribute('aria-label', text['lang.label']);
}

applyLanguage(getInitialLanguage());

langToggle.addEventListener('click', () => {
    const newLang = document.documentElement.lang === 'ar' ? 'en' : 'ar';
    applyLanguage(newLang);
    localStorage.setItem(LANG_KEY, newLang);
});


// ========== Navigation bar: hide on scroll down, show on scroll up ==========
const header = document.querySelector('header');
const SCROLL_THRESHOLD = 10; // ignore tiny movements (px)

let lastScrollY = window.scrollY;
let ticking = false;

function updateHeader() {
    const currentScrollY = window.scrollY;
    const difference = currentScrollY - lastScrollY;

    if (currentScrollY <= header.offsetHeight) {
        // At the top of the page: always visible
        header.classList.remove('is-hidden');
    } else if (difference > SCROLL_THRESHOLD) {
        // Scrolling down: hide
        header.classList.add('is-hidden');
    } else if (difference < -SCROLL_THRESHOLD) {
        // Scrolling up: show
        header.classList.remove('is-hidden');
    }

    if (Math.abs(difference) > SCROLL_THRESHOLD) {
        lastScrollY = currentScrollY;
    }

    ticking = false;
}

window.addEventListener('scroll', () => {
    // Run at most once per frame for smooth scrolling
    if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
    }
}, { passive: true });
