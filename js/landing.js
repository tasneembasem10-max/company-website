// ========== Home page only ==========
// Shared code (theme, language, navigation bar) lives in main.js

// ========== Scroll animations: each section animates in once, the first time it appears ==========
// Every section with class="reveal" gets "is-visible" when it scrolls into view.
// CSS plays the animation; unobserve() makes sure it only happens once.
const revealSections = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // once is enough
            }
        });
    }, {
        threshold: 0.2,
        // Start a little after the section enters, so the movement happens where you can see it
        rootMargin: '0px 0px -15% 0px'
    });

    revealSections.forEach((section) => revealObserver.observe(section));
} else {
    // Very old browsers: just show everything
    revealSections.forEach((section) => section.classList.add('is-visible'));
}


// ========== Contact: are we online right now? (Sun–Thu, 9:00–17:00 Amman time) ==========
const contactStatus = document.getElementById('contact-status');

function isWorkingHours() {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Amman',
        weekday: 'short',
        hour: 'numeric',
        hourCycle: 'h23'
    }).formatToParts(new Date());

    const day = parts.find((part) => part.type === 'weekday').value;
    const hour = Number(parts.find((part) => part.type === 'hour').value);
    const workDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'];

    return workDays.includes(day) && hour >= 9 && hour < 17;
}

function updateContactStatus() {
    contactStatus.classList.toggle('is-open', isWorkingHours());
}

updateContactStatus();
setInterval(updateContactStatus, 60 * 1000); // check again every minute


// ========== Contact: copy the email address ==========
const copyButton = document.getElementById('copy-email');
const copyText = document.getElementById('copy-text');
const copyStatus = document.getElementById('copy-status');
let copyTimer;

function showCopyResult(key) {
    const message = translations[document.documentElement.lang][key];

    // Swap the key so a language change during the message stays correct
    copyText.dataset.i18n = key;
    copyText.textContent = message;
    copyStatus.textContent = message; // read out by screen readers
    copyButton.classList.toggle('is-copied', key === 'contact.copied');

    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
        copyText.dataset.i18n = 'contact.copy';
        copyText.textContent = translations[document.documentElement.lang]['contact.copy'];
        copyStatus.textContent = '';
        copyButton.classList.remove('is-copied');
    }, 2500);
}

copyButton.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(copyButton.dataset.email);
        showCopyResult('contact.copied');
    } catch {
        showCopyResult('contact.copyFail');
    }
});


// ========== Projects 2 & 3: "Unavailable" tooltip ==========
// Hover and keyboard focus are handled by CSS. Phones have no hover,
// so a tap shows the tooltip for 2 seconds. Esc hides it (it must be easy to dismiss).
document.querySelectorAll('.project-card.is-secret').forEach((card) => {
    let hideTimer;

    card.addEventListener('click', () => {
        card.classList.remove('tooltip-dismissed');
        card.classList.add('show-tooltip');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => card.classList.remove('show-tooltip'), 2000);
    });

    card.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            card.classList.remove('show-tooltip');
            card.classList.add('tooltip-dismissed');
        }
    });

    // Leaving the card resets everything for next time
    const reset = () => card.classList.remove('show-tooltip', 'tooltip-dismissed');
    card.addEventListener('blur', reset);
    card.addEventListener('mouseleave', reset);
});
