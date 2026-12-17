// ========== Legal page only ==========
// Shared code (theme, language, navigation bar, footer) lives in main.js

// ========== Texts of this page (English / Arabic) ==========
// They live here, not in main.js, because only this page needs them.
const legalTranslations = {
    en: {
        'legal.eyebrow': 'Legal',
        'legal.title': 'Terms & Policies',
        'legal.intro': 'Clear, simple and honest: how we treat your data, and what we expect when you use our website.',
        'legal.tabs.label': 'Legal documents',
        'legal.tab.privacy': 'Privacy Policy',
        'legal.tab.terms': 'Terms and Conditions',
        'legal.updated': 'Last updated: December 17, 2026',
        'privacy.title': 'Privacy Policy',
        'privacy.lead': 'Your trust matters more to us than any line of code. This policy explains, in plain words, what we collect and why.',
        'privacy.collect.title': 'Information we collect',
        'privacy.collect.text': 'We only collect what we need: the details you choose to send us, like your name and email when you write to us, and basic anonymous data such as the pages you visit and the type of device you use.',
        'privacy.use.title': 'How we use it',
        'privacy.use.text': 'To answer your messages, deliver the services you ask for, and make our website better. We never sell your data, to anyone, ever.',
        'privacy.storage.title': 'Cookies and local storage',
        'privacy.storage.text': 'We use your browser’s local storage only to remember your choices, like the theme, the language and the items in your cart. We don’t use tracking cookies.',
        'privacy.sharing.title': 'Sharing your information',
        'privacy.sharing.text': 'We share information only with trusted providers that help us run our services, such as hosting, and only when it’s needed, or when the law requires it.',
        'privacy.security.title': 'Keeping it safe',
        'privacy.security.text': 'We protect your information with modern security practices, and we keep it only for as long as we really need it.',
        'privacy.rights.title': 'Your rights',
        'privacy.rights.text': 'You can ask to see, correct or delete your data at any time. Just write to us and we’ll take care of it.',
        'terms.title': 'Terms and Conditions',
        'terms.lead': 'A few simple rules that keep this website fair and safe for everyone.',
        'terms.accept.title': 'Accepting these terms',
        'terms.accept.text': 'By using this website, you agree to these terms. If you don’t agree with them, please don’t use the site.',
        'terms.use.title': 'Using the website',
        'terms.use.text': 'Please use the site legally and respectfully. Don’t try to break it, overload it, or use it to harm others.',
        'terms.store.title': 'The Solvanta Store',
        'terms.store.text': 'The products and prices in our store come from a demo product service and are for display only. No real orders are placed and no payments are taken.',
        'terms.ip.title': 'Intellectual property',
        'terms.ip.text': 'The Solvanta name, logo, designs and content belong to Solvanta. Please don’t copy or reuse them without our permission.',
        'terms.liability.title': 'Limitation of liability',
        'terms.liability.text': 'We work hard to keep the site accurate and available, but it is provided “as is”, and we can’t promise it will always be free of errors.',
        'terms.changes.title': 'Changes to these terms',
        'terms.changes.text': 'We may update these terms from time to time. The date at the top of this page always shows the latest version.',
        'legal.contact.title': 'Questions about any of this?',
        'legal.contact.text': 'We’re happy to explain. Write to us at',
    },
    ar: {
        'legal.eyebrow': 'قانوني',
        'legal.title': 'الشروط والسياسات',
        'legal.intro': 'بوضوح وبساطة وصدق: كيف نتعامل مع بياناتك، وما نتوقّعه منك عند استخدام موقعنا.',
        'legal.tabs.label': 'الوثائق القانونية',
        'legal.tab.privacy': 'سياسة الخصوصية',
        'legal.tab.terms': 'الشروط والأحكام',
        'legal.updated': 'آخر تحديث: 17 ديسمبر 2026',
        'privacy.title': 'سياسة الخصوصية',
        'privacy.lead': 'ثقتك أهمّ عندنا من أي سطر برمجي. توضّح هذه السياسة بكلمات بسيطة ما الذي نجمعه ولماذا.',
        'privacy.collect.title': 'المعلومات التي نجمعها',
        'privacy.collect.text': 'نجمع فقط ما نحتاجه: البيانات التي تختار أن ترسلها لنا، مثل اسمك وبريدك الإلكتروني عندما تراسلنا، وبيانات عامة مجهولة الهوية مثل الصفحات التي تزورها ونوع جهازك.',
        'privacy.use.title': 'كيف نستخدمها',
        'privacy.use.text': 'للردّ على رسائلك، وتقديم الخدمات التي تطلبها، وتحسين موقعنا. ولن نبيع بياناتك أبداً، لأي أحد.',
        'privacy.storage.title': 'ملفات تعريف الارتباط والتخزين المحلي',
        'privacy.storage.text': 'نستخدم التخزين المحلي في متصفحك فقط لتذكّر اختياراتك، مثل المظهر واللغة والمنتجات في سلتك. ولا نستخدم ملفات تتبّع.',
        'privacy.sharing.title': 'مشاركة معلوماتك',
        'privacy.sharing.text': 'لا نشارك المعلومات إلا مع مزوّدين موثوقين يساعدوننا في تشغيل خدماتنا، مثل الاستضافة، وفقط عند الحاجة أو عندما يفرض القانون ذلك.',
        'privacy.security.title': 'حماية بياناتك',
        'privacy.security.text': 'نحمي معلوماتك بممارسات أمان حديثة، ولا نحتفظ بها إلا للمدة التي نحتاجها فعلاً.',
        'privacy.rights.title': 'حقوقك',
        'privacy.rights.text': 'يمكنك في أي وقت أن تطلب الاطلاع على بياناتك أو تصحيحها أو حذفها. راسلنا فقط وسنتولّى الأمر.',
        'terms.title': 'الشروط والأحكام',
        'terms.lead': 'بعض القواعد البسيطة التي تُبقي هذا الموقع عادلاً وآمناً للجميع.',
        'terms.accept.title': 'قبول هذه الشروط',
        'terms.accept.text': 'باستخدامك لهذا الموقع فإنك توافق على هذه الشروط. وإن لم توافق عليها، نرجو منك عدم استخدام الموقع.',
        'terms.use.title': 'استخدام الموقع',
        'terms.use.text': 'نرجو استخدام الموقع بشكل قانوني ومحترم، وعدم محاولة تعطيله أو إثقاله أو استخدامه لإيذاء الآخرين.',
        'terms.store.title': 'متجر Solvanta',
        'terms.store.text': 'المنتجات والأسعار في متجرنا مصدرها خدمة منتجات تجريبية، وهي للعرض فقط. لا تُنفَّذ أي طلبات حقيقية ولا تُؤخذ أي مدفوعات.',
        'terms.ip.title': 'الملكية الفكرية',
        'terms.ip.text': 'اسم Solvanta وشعارها وتصاميمها ومحتواها ملكٌ لـ Solvanta. نرجو عدم نسخها أو إعادة استخدامها دون إذن منا.',
        'terms.liability.title': 'حدود المسؤولية',
        'terms.liability.text': 'نبذل جهدنا ليبقى الموقع دقيقاً ومتاحاً، لكنه مقدَّم «كما هو»، ولا يمكننا أن نضمن خلوّه من الأخطاء دائماً.',
        'terms.changes.title': 'التعديلات على هذه الشروط',
        'terms.changes.text': 'قد نحدّث هذه الشروط من وقت لآخر، والتاريخ في أعلى الصفحة يوضّح دائماً أحدث نسخة.',
        'legal.contact.title': 'هل لديك أي سؤال؟',
        'legal.contact.text': 'يسعدنا أن نوضّح لك. راسلنا على',
    }
};

// Add them to the shared dictionary, then translate the page again
Object.assign(translations.en, legalTranslations.en);
Object.assign(translations.ar, legalTranslations.ar);
applyLanguage(document.documentElement.lang);


// ========== Tabs: Privacy Policy / Terms and Conditions ==========
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function selectTab(tab, moveFocus = false) {
    tabs.forEach((item) => {
        const isSelected = item === tab;
        item.setAttribute('aria-selected', isSelected);
        item.tabIndex = isSelected ? 0 : -1; // only the selected tab is in the Tab order
        document.getElementById(item.getAttribute('aria-controls')).hidden = !isSelected;
    });

    if (moveFocus) {
        tab.focus();
    }

    const panelId = tab.getAttribute('aria-controls');

    // Keep the address in sync (#privacy / #terms) without jumping down the page
    history.replaceState(null, '', '#' + panelId);

    // The footer marks the open document as the current page
    document.querySelectorAll('.footer-links a[href^="legal.html"]').forEach((link) => {
        if (link.getAttribute('href') === 'legal.html#' + panelId) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

// Which tab does the address ask for? (#terms opens Terms, anything else opens Privacy)
function tabFromHash() {
    return tabs.find((tab) => '#' + tab.getAttribute('aria-controls') === location.hash) || tabs[0];
}

// 1. Mouse / touch
tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectTab(tab));
});

// 2. Keyboard: arrows move between tabs (flipped in Arabic), Home / End jump to the ends
document.querySelector('[role="tablist"]').addEventListener('keydown', (event) => {
    const index = tabs.indexOf(document.activeElement);
    if (index === -1) return;

    const isRtl = document.documentElement.dir === 'rtl';
    const next = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const previous = isRtl ? 'ArrowRight' : 'ArrowLeft';
    let newIndex;

    if (event.key === next) newIndex = (index + 1) % tabs.length;
    else if (event.key === previous) newIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') newIndex = 0;
    else if (event.key === 'End') newIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    selectTab(tabs[newIndex], true);
});

// 3. Opening the page with #privacy or #terms (e.g. from the footer)
selectTab(tabFromHash());

// The browser jumps down to the panel (and focuses it); keep the tabs in view instead
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    if (document.activeElement.matches('[role="tabpanel"]')) {
        document.activeElement.blur();
    }
});

// 4. Footer link clicked while already on this page: switch the tab and go back up to it
document.querySelectorAll('.footer-links a[href^="legal.html#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const panelId = link.getAttribute('href').split('#')[1];
        selectTab(document.querySelector(`[aria-controls="${panelId}"]`));
        const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
});

// 5. The # typed by hand in the address bar
window.addEventListener('hashchange', () => {
    selectTab(tabFromHash());
    setTimeout(() => window.scrollTo(0, 0)); // after the browser's own jump
});
