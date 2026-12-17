// ========== Home page only ==========
// Shared code (theme, language, navigation bar) lives in main.js

// ========== Our Vision: play the animation once, when the section comes into view ==========
const visionSection = document.querySelector('.vision');

if ('IntersectionObserver' in window) {
    const visionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // once is enough
            }
        });
    }, { threshold: 0.2 });

    visionObserver.observe(visionSection);
} else {
    visionSection.classList.add('is-visible');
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
