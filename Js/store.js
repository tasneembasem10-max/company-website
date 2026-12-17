// ========== Store page only ==========
// Shared code (theme, language, navigation bar, footer) lives in main.js

// ========== Texts of this page (English / Arabic) ==========
// Only this page needs them, so they live here and join the shared dictionary.
const storeTranslations = {
    en: {
        'store.eyebrow': 'The collection',
        'store.title': 'Solvanta Store',
        'store.intro': 'Hand-picked products, all in one place. Search, filter and find what you love.',
        'store.search.label': 'Search',
        'store.search.placeholder': 'Search products…',
        'store.category.label': 'Category',
        'store.category.all': 'All',
        'store.sort.label': 'Sort by price',
        'store.sort.none': 'Featured',
        'store.sort.asc': 'Price: low to high',
        'store.sort.desc': 'Price: high to low',
        'store.view.label': 'View',
        'store.view.grid': 'Grid view',
        'store.view.list': 'List view',
        'store.products.label': 'Products',
        'store.loading': 'Loading products…',
        'store.error': 'Could not load products',
        'store.error.hint': 'Please check your internet connection and try again.',
        'store.retry': 'Try again',
        'store.rating': 'Rated {rate} out of 5, from {count} reviews',
        'category.electronics': 'Electronics',
        'category.jewelery': 'Jewelry',
        "category.men's clothing": "Men's clothing",
        "category.women's clothing": "Women's clothing"
    },
    ar: {
        'store.eyebrow': 'المجموعة',
        'store.title': 'متجر Solvanta',
        'store.intro': 'منتجات مختارة بعناية في مكان واحد. ابحث وصفِّ وجِد ما تحب.',
        'store.search.label': 'بحث',
        'store.search.placeholder': 'ابحث عن منتج…',
        'store.category.label': 'التصنيف',
        'store.category.all': 'الكل',
        'store.sort.label': 'الترتيب حسب السعر',
        'store.sort.none': 'المميّزة',
        'store.sort.asc': 'السعر: من الأقل إلى الأعلى',
        'store.sort.desc': 'السعر: من الأعلى إلى الأقل',
        'store.view.label': 'طريقة العرض',
        'store.view.grid': 'عرض شبكي',
        'store.view.list': 'عرض قائمة',
        'store.products.label': 'المنتجات',
        'store.loading': 'جارٍ تحميل المنتجات…',
        'store.error': 'تعذّر تحميل المنتجات',
        'store.error.hint': 'تأكّد من اتصالك بالإنترنت وحاول مرة أخرى.',
        'store.retry': 'حاول مرة أخرى',
        'store.rating': 'التقييم {rate} من 5، من {count} مراجعة',
        'category.electronics': 'إلكترونيات',
        'category.jewelery': 'مجوهرات',
        "category.men's clothing": 'ملابس رجالية',
        "category.women's clothing": 'ملابس نسائية'
    }
};

Object.assign(translations.en, storeTranslations.en);
Object.assign(translations.ar, storeTranslations.ar);
applyLanguage(document.documentElement.lang);

// Text in the current language. {name} in the text is replaced by values[name].
function t(key, values = {}) {
    const text = translations[document.documentElement.lang][key] || key;
    return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}


// ========== Settings and page elements ==========
const API_URL = 'https://fakestoreapi.com';
const PAGE_SIZE = 8;

const productsList = document.getElementById('products');
const storeState = document.getElementById('store-state');
const categoryField = document.getElementById('category-field');
const categorySelect = document.getElementById('category');

// All products, fetched once. Search, filters, sort and pages will work on this array.
let allProducts = [];

const priceFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });


// ========== Small helper: create an element safely ==========
// Text always goes in with textContent, never as HTML, so API text can't run as code.
function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}


// ========== Loading: skeleton cards with the same shape as real cards ==========
function showSkeletons() {
    productsList.setAttribute('aria-busy', 'true');
    categoryField.classList.add('is-loading');

    const skeletons = [];
    for (let i = 0; i < PAGE_SIZE; i++) {
        const item = createElement('li', 'product');
        item.setAttribute('aria-hidden', 'true');

        const card = createElement('div', 'product-card skeleton-card');
        const media = createElement('div', 'product-media');
        media.append(createElement('span', 'skeleton skeleton-image'));

        const body = createElement('div', 'product-body');
        body.append(
            createElement('span', 'skeleton skeleton-line skeleton-short'),  // category
            createElement('span', 'skeleton skeleton-line'),                 // title, line 1
            createElement('span', 'skeleton skeleton-line skeleton-medium'), // title, line 2
            createElement('span', 'skeleton skeleton-line skeleton-rating'), // rating
            createElement('span', 'skeleton skeleton-line skeleton-price')   // price
        );

        card.append(media, body);
        item.append(card);
        skeletons.push(item);
    }
    productsList.replaceChildren(...skeletons);
}

function hideSkeletons() {
    productsList.removeAttribute('aria-busy');
    categoryField.classList.remove('is-loading');
}


// ========== Messages (loading / error) ==========
function showLoadingMessage(retryButton) {
    if (retryButton) {
        // The Try again button shows that something is happening
        retryButton.setAttribute('aria-disabled', 'true');
        retryButton.classList.add('is-loading');
        retryButton.textContent = t('store.loading');
    } else {
        const message = createElement('p', 'visually-hidden', t('store.loading'));
        message.dataset.i18n = 'store.loading';
        storeState.replaceChildren(message);
    }
}

function showError() {
    productsList.replaceChildren();

    const box = createElement('div', 'state-box state-error');
    const icon = createElement('span', 'state-icon', '!');
    icon.setAttribute('aria-hidden', 'true');

    const title = createElement('p', 'state-title', t('store.error'));
    title.dataset.i18n = 'store.error';

    const hint = createElement('p', 'state-hint', t('store.error.hint'));
    hint.dataset.i18n = 'store.error.hint';

    const retryButton = createElement('button', 'state-button', t('store.retry'));
    retryButton.type = 'button';
    retryButton.dataset.i18n = 'store.retry';
    retryButton.addEventListener('click', () => {
        if (retryButton.getAttribute('aria-disabled') === 'true') return; // already trying
        console.log('[products] trying again');
        loadStore(retryButton);
    });

    box.append(icon, title, hint, retryButton);
    storeState.replaceChildren(box);
    return retryButton;
}

function clearMessage() {
    storeState.replaceChildren();
}


// ========== Category filter: built from what the API returns ==========
function fillCategories(categories) {
    const options = categories.map((category) => {
        const option = createElement('option', '', t('category.' + category));
        option.value = category;
        option.dataset.i18n = 'category.' + category; // translated when the language changes
        return option;
    });
    categorySelect.replaceChildren(categorySelect.options[0], ...options); // keep "All" first
}


// ========== Product card ==========
function createProductCard(product) {
    const item = createElement('li', 'product');
    const card = createElement('article', 'product-card');

    // Image
    const media = createElement('div', 'product-media');
    const image = createElement('img');
    image.src = product.image;
    image.alt = ''; // the title right below already names the product
    image.loading = 'lazy';
    image.width = 200;
    image.height = 200;
    media.append(image);

    // Text
    const body = createElement('div', 'product-body');

    const category = createElement('p', 'product-category', t('category.' + product.category));
    category.dataset.i18n = 'category.' + product.category;

    // The title is a button: it will open the product details (stage 3).
    // Its invisible ::after covers the whole card, so the whole card is clickable.
    const title = createElement('h3', 'product-title');
    const openButton = createElement('button', 'product-open', product.title);
    openButton.type = 'button';
    openButton.dataset.id = product.id;
    title.append(openButton);

    const rating = createElement('p', 'product-rating');
    const stars = createElement('span', 'rating-visible', `★ ${product.rating.rate}`);
    stars.setAttribute('aria-hidden', 'true');
    const count = createElement('span', 'rating-count', `(${product.rating.count})`);
    count.setAttribute('aria-hidden', 'true');
    const ratingText = createElement('span', 'visually-hidden',
        t('store.rating', { rate: product.rating.rate, count: product.rating.count }));
    rating.append(stars, ' ', count, ratingText);

    const price = createElement('p', 'product-price', priceFormat.format(product.price));

    body.append(category, title, rating, price);
    card.append(media, body);
    item.append(card);
    return item;
}

function renderProducts() {
    // Stage 1: the first page only. Search, filter, sort and pages come in stage 2.
    const pageProducts = allProducts.slice(0, PAGE_SIZE);
    productsList.replaceChildren(...pageProducts.map(createProductCard));
}


// ========== Fetch the data (once) ==========
async function fetchJson(url) {
    const response = await fetch(url);
    // fetch only fails by itself when there is no connection,
    // so a server error (404, 500…) has to be checked by hand.
    if (!response.ok) {
        throw new Error(`${url} answered ${response.status}`);
    }
    return response.json();
}

async function loadStore(retryButton) {
    console.log('[products] loading…');
    showSkeletons();
    showLoadingMessage(retryButton);

    try {
        // Both requests run at the same time, not one after the other
        const [products, categories] = await Promise.all([
            fetchJson(`${API_URL}/products`),
            fetchJson(`${API_URL}/products/categories`)
        ]);

        allProducts = products;
        fillCategories(categories);
        clearMessage();
        renderProducts();
        console.log(`[products] loaded ${products.length} products, ${categories.length} categories`);

        // After "Try again", move focus to the first product so keyboard users aren't lost
        if (retryButton) {
            productsList.querySelector('.product-open')?.focus();
        }
    } catch (error) {
        console.warn('[products] failed to load:', error.message);
        const newRetryButton = showError();
        if (retryButton) {
            newRetryButton.focus(); // stay on the button after another failure
        }
    } finally {
        hideSkeletons();
    }
}

loadStore();


// ========== Language change: rebuild the cards (their screen-reader text has values in it) ==========
langToggle.addEventListener('click', () => {
    if (allProducts.length) {
        renderProducts();
    }
});
