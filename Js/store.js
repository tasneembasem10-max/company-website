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
        'store.showing': 'Showing {from}–{to} of {total}',
        'store.empty.search': 'No products match "{query}"',
        'store.empty.filters': 'No products match your filters',
        'store.empty.hint': 'Try another word, or clear the filters to see everything.',
        'store.clear': 'Clear filters',
        'store.pagination.label': 'Pagination',
        'store.prev': 'Previous',
        'store.next': 'Next',
        'store.page': 'Page {page}',
        'store.close': 'Close',
        'store.description': 'Description',
        'store.addToCart': 'Add to cart',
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
        'store.showing': 'عرض {from}–{to} من {total}',
        'store.empty.search': 'لا توجد منتجات تطابق «{query}»',
        'store.empty.filters': 'لا توجد منتجات تطابق اختياراتك',
        'store.empty.hint': 'جرّب كلمة أخرى، أو امسح الفلاتر لرؤية كل المنتجات.',
        'store.clear': 'مسح الفلاتر',
        'store.pagination.label': 'التنقّل بين الصفحات',
        'store.prev': 'السابق',
        'store.next': 'التالي',
        'store.page': 'الصفحة {page}',
        'store.close': 'إغلاق',
        'store.description': 'الوصف',
        'store.addToCart': 'أضف إلى السلة',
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
const SEARCH_DELAY = 300; // ms to wait after the last key before searching

const productsList = document.getElementById('products');
const storeState = document.getElementById('store-state');
const resultsCount = document.getElementById('results-count');
const pagination = document.getElementById('pagination');
const searchInput = document.getElementById('search');
const categoryField = document.getElementById('category-field');
const categorySelect = document.getElementById('category');
const sortSelect = document.getElementById('sort');

// All products, fetched once. Search, filters, sort and pages all work on this array.
let allProducts = [];

// What the user has chosen so far
const view = {
    search: '',
    category: 'all',
    sort: 'none',
    page: 1
};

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
    resultsCount.textContent = '';
    pagination.hidden = true;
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
    resultsCount.textContent = '';
    pagination.hidden = true;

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


// ========== Rating: "★ 3.9 (120)" on screen, a full sentence for screen readers ==========
function createRating(product) {
    const stars = createElement('span', 'rating-visible', `★ ${product.rating.rate}`);
    stars.setAttribute('aria-hidden', 'true');
    const count = createElement('span', 'rating-count', `(${product.rating.count})`);
    count.setAttribute('aria-hidden', 'true');
    const ratingText = createElement('span', 'visually-hidden',
        t('store.rating', { rate: product.rating.rate, count: product.rating.count }));
    return [stars, ' ', count, ratingText];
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
    openButton.lang = 'en'; // API text is English: right pronunciation for screen readers
    openButton.dir = 'auto'; // keep English left-to-right, even on the Arabic page
    title.append(openButton);

    const rating = createElement('p', 'product-rating');
    rating.append(...createRating(product));

    // Description: hidden in grid view, two lines in list view (CSS decides)
    const description = createElement('p', 'product-desc', product.description);
    description.lang = 'en';
    description.dir = 'auto';

    const price = createElement('p', 'product-price', priceFormat.format(product.price));

    body.append(category, title, rating, description, price);
    card.append(media, body);
    item.append(card);
    return item;
}

// ========== The heart of the page: which products to show ==========
// Always in this order: filter, then search, then sort (then render() cuts one page).
function getVisibleProducts() {
    let products = allProducts;

    // 1. Filter by category
    if (view.category !== 'all') {
        products = products.filter((product) => product.category === view.category);
    }

    // 2. Search the titles (capital or small letters don't matter)
    if (view.search) {
        const query = view.search.toLowerCase();
        products = products.filter((product) => product.title.toLowerCase().includes(query));
    }

    // 3. Sort by price. sort() changes the array it is given, so sort a copy:
    //    allProducts must keep its original order for "Featured".
    if (view.sort === 'asc') {
        products = [...products].sort((a, b) => a.price - b.price);
    } else if (view.sort === 'desc') {
        products = [...products].sort((a, b) => b.price - a.price);
    }

    return products;
}

function renderProducts() {
    const products = getVisibleProducts();
    const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));
    view.page = Math.min(view.page, totalPages);

    // 4. Paginate: cut out the 8 products of the current page
    const start = (view.page - 1) * PAGE_SIZE;
    const pageProducts = products.slice(start, start + PAGE_SIZE);
    productsList.replaceChildren(...pageProducts.map(createProductCard));

    if (products.length === 0) {
        resultsCount.textContent = '';
        showEmpty();
    } else {
        clearMessage();
        resultsCount.textContent = t('store.showing', {
            from: start + 1,
            to: start + pageProducts.length,
            total: products.length
        });
    }

    renderPagination(totalPages);
}

// Run again after any change, but only once the products have arrived
function update() {
    if (allProducts.length) {
        renderProducts();
    }
}


// ========== Empty state: nothing matches ==========
function createSearchIcon() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const circle = document.createElementNS(svgNS, 'circle');
    circle.setAttribute('cx', '11');
    circle.setAttribute('cy', '11');
    circle.setAttribute('r', '6.5');
    const handle = document.createElementNS(svgNS, 'path');
    handle.setAttribute('d', 'M16 16l4.5 4.5');
    svg.append(circle, handle);
    return svg;
}

function showEmpty() {
    const box = createElement('div', 'state-box state-empty');
    const icon = createElement('span', 'state-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.append(createSearchIcon());

    // The search word is put in with textContent too, so it can never run as code
    const title = createElement('p', 'state-title', view.search
        ? t('store.empty.search', { query: view.search })
        : t('store.empty.filters'));

    const hint = createElement('p', 'state-hint', t('store.empty.hint'));

    const clearButton = createElement('button', 'state-button', t('store.clear'));
    clearButton.type = 'button';
    clearButton.addEventListener('click', clearFilters);

    box.append(icon, title, hint, clearButton);
    storeState.replaceChildren(box);
}

function clearFilters() {
    clearTimeout(searchTimer); // cancel a search that is still waiting
    searchInput.value = '';
    categorySelect.value = 'all';
    sortSelect.value = 'none';
    view.search = '';
    view.category = 'all';
    view.sort = 'none';
    view.page = 1;
    console.log('[filter] cleared all filters');
    renderProducts();
    searchInput.focus(); // the button is gone, so send focus somewhere useful
}


// ========== Pagination: Previous, 1 2 3, Next ==========
function createPageButton(text, page, className) {
    const button = createElement('button', 'page-button ' + (className || ''));
    button.type = 'button';
    button.dataset.page = page;

    if (className === 'page-prev' || className === 'page-next') {
        const arrow = createElement('span', 'page-arrow', className === 'page-prev' ? '←' : '→');
        arrow.setAttribute('aria-hidden', 'true');
        const label = createElement('span', 'page-text', text);
        if (className === 'page-prev') button.append(arrow, label);
        else button.append(label, arrow);
    } else {
        button.textContent = text;
    }
    return button;
}

function renderPagination(totalPages) {
    // One page only? No buttons needed.
    if (totalPages <= 1) {
        pagination.hidden = true;
        pagination.replaceChildren();
        return;
    }

    const list = createElement('ul', 'pagination-list');

    const previous = createPageButton(t('store.prev'), view.page - 1, 'page-prev');
    previous.disabled = view.page === 1; // nothing before the first page

    const next = createPageButton(t('store.next'), view.page + 1, 'page-next');
    next.disabled = view.page === totalPages; // nothing after the last page

    const numbers = [];
    for (let page = 1; page <= totalPages; page++) {
        const button = createPageButton(String(page), page, 'page-number');
        button.setAttribute('aria-label', t('store.page', { page }));
        if (page === view.page) {
            button.setAttribute('aria-current', 'page'); // "you are here"
        }
        numbers.push(button);
    }

    [previous, ...numbers, next].forEach((button) => {
        const item = createElement('li');
        item.append(button);
        list.append(item);
    });

    pagination.replaceChildren(list);
    pagination.hidden = false;
}

// One listener for all the page buttons (they are rebuilt on every change)
pagination.addEventListener('click', (event) => {
    const button = event.target.closest('.page-button');
    if (!button || button.disabled || button.getAttribute('aria-current')) return;

    view.page = Number(button.dataset.page);
    console.log(`[page] ${view.page}`);
    renderProducts();

    // Go back up to the first product of the new page, and put the keyboard focus there
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    resultsCount.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    productsList.querySelector('.product-open')?.focus({ preventScroll: true });
});


// ========== Search (debounced) ==========
// Every key restarts a 300 ms timer. The search only runs when the timer
// finishes, which means the user has stopped typing.
let searchTimer;

searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
        const query = searchInput.value.trim();
        if (query === view.search) return; // nothing really changed (e.g. a space)

        console.log(`[search] running for "${query}"`);
        view.search = query;
        view.page = 1; // new results start on page 1
        update();
    }, SEARCH_DELAY);
});


// ========== Category filter and sort ==========
categorySelect.addEventListener('change', () => {
    view.category = categorySelect.value;
    view.page = 1;
    console.log(`[filter] category = ${view.category}`);
    update();
});

sortSelect.addEventListener('change', () => {
    view.sort = sortSelect.value;
    view.page = 1;
    console.log(`[sort] price = ${view.sort}`);
    update();
});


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


// ========== Grid / list view ==========
// The whole switch is ONE class on the list: no "is-list" = grid, "is-list" = list.
// The cards are not rebuilt; the CSS rules for .products.is-list do the rest.
const VIEW_KEY = 'store-view';
const gridButton = document.getElementById('view-grid');
const listButton = document.getElementById('view-list');

function applyView(mode) {
    productsList.classList.toggle('is-list', mode === 'list');
    gridButton.setAttribute('aria-pressed', mode === 'grid');
    listButton.setAttribute('aria-pressed', mode === 'list');
}

gridButton.addEventListener('click', () => {
    applyView('grid');
    localStorage.setItem(VIEW_KEY, 'grid');
    console.log('[view] grid');
});

listButton.addEventListener('click', () => {
    applyView('list');
    localStorage.setItem(VIEW_KEY, 'list');
    console.log('[view] list');
});

applyView(localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid');


// ========== Modals: the same rules for product details (and, later, the cart) ==========
// showModal() already gives: dark background, Esc to close, focus kept inside.
// We add: close button, click on the background, and focus back to the opener.
const modalOpeners = new Map(); // which button opened which dialog

function openModal(dialog, opener) {
    modalOpeners.set(dialog, opener);
    dialog.showModal();
}

document.querySelectorAll('dialog.modal').forEach((dialog) => {
    // The close button
    dialog.querySelector('.modal-close').addEventListener('click', () => dialog.close());

    // A click on the dark background: the click lands on the <dialog> itself,
    // not on the content inside it (.modal-inner covers all of the box).
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    // However it was closed (Esc, button or background): focus goes back to the opener
    dialog.addEventListener('close', () => {
        let opener = modalOpeners.get(dialog);
        // If the cards were rebuilt meanwhile, find the same product's button again
        if (opener && !opener.isConnected && opener.dataset.id) {
            opener = productsList.querySelector(`.product-open[data-id="${opener.dataset.id}"]`);
        }
        opener?.focus();
        console.log(`[${dialog.dataset.name}] closed`);
    });
});


// ========== Product details ==========
const productDialog = document.getElementById('product-dialog');

function openProduct(id, opener) {
    // No new request: the product is already in the array we fetched
    const product = allProducts.find((item) => item.id === id);
    if (!product) return;

    const image = document.getElementById('detail-image');
    image.src = product.image;
    image.alt = product.title;

    const category = document.getElementById('detail-category');
    category.textContent = t('category.' + product.category);
    category.dataset.i18n = 'category.' + product.category;

    document.getElementById('detail-title').textContent = product.title;
    document.getElementById('detail-rating').replaceChildren(...createRating(product));
    document.getElementById('detail-price').textContent = priceFormat.format(product.price);
    document.getElementById('detail-description').textContent = product.description;
    document.getElementById('detail-add').dataset.id = product.id; // for the cart (stage 4)

    // Start at the top, even if the last product was scrolled down
    productDialog.querySelector('.modal-inner').scrollTop = 0;

    openModal(productDialog, opener);
    console.log(`[product] opened ${product.id}`);
}

// One listener for all the cards (they are rebuilt often)
productsList.addEventListener('click', (event) => {
    const button = event.target.closest('.product-open');
    if (button) {
        openProduct(Number(button.dataset.id), button);
    }
});


// ========== Language change: rebuild cards, messages and pages (their texts have values in them) ==========
langToggle.addEventListener('click', () => {
    if (allProducts.length) {
        renderProducts();
    }
});
