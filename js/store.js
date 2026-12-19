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
        'store.add': 'Add',
        'store.addOne': 'Add {title} to cart',
        'store.adding': 'Adding…',
        'store.added': 'Added',
        'store.cart.added': '"{title}" was added to your cart',
        'store.cart.title': 'Your cart',
        'store.cart.empty': 'Your cart is empty',
        'store.cart.emptyHint': 'Find something you love in the store.',
        'store.cart.continue': 'Continue shopping',
        'store.cart.quantity': 'Quantity',
        'store.cart.decrease': 'Decrease quantity of {title}',
        'store.cart.increase': 'Increase quantity of {title}',
        'store.cart.remove': 'Remove {title}',
        'store.cart.quantityNow': '{title}: quantity {quantity}',
        'store.cart.removed': '{title} was removed from your cart',
        'store.cart.confirm': 'Remove this item?',
        'store.cart.keep': 'No, keep it',
        'store.cart.confirmRemove': 'Yes, remove',
        'store.cart.kept': '{title} is still in your cart',
        'store.cart.total': 'Total',
        'store.cart.button': 'Cart, {count} items',
        'store.cart.buttonOne': 'Cart, 1 item',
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
        'store.add': 'أضِف',
        'store.addOne': 'أضف {title} إلى السلة',
        'store.adding': 'جارٍ الإضافة…',
        'store.added': 'تمت الإضافة',
        'store.cart.added': 'أُضيف «{title}» إلى سلتك',
        'store.cart.title': 'سلتك',
        'store.cart.empty': 'سلتك فارغة',
        'store.cart.emptyHint': 'اعثر على شيء تحبه في المتجر.',
        'store.cart.continue': 'متابعة التسوق',
        'store.cart.quantity': 'الكمية',
        'store.cart.decrease': 'إنقاص كمية {title}',
        'store.cart.increase': 'زيادة كمية {title}',
        'store.cart.remove': 'إزالة {title}',
        'store.cart.quantityNow': '{title}: الكمية {quantity}',
        'store.cart.removed': 'أُزيل {title} من سلتك',
        'store.cart.confirm': 'إزالة هذا المنتج؟',
        'store.cart.keep': 'لا، أبقِه',
        'store.cart.confirmRemove': 'نعم، أزِله',
        'store.cart.kept': 'ما زال {title} في سلتك',
        'store.cart.total': 'المجموع',
        'store.cart.button': 'السلة، عدد المنتجات: {count}',
        'store.cart.buttonOne': 'السلة، منتج واحد',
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
    categoryDropdown.refresh(); // our drop-down shows the new categories too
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

    // "Add" straight from the card, without opening the details.
    // It sits above the card's invisible layer, so clicking it doesn't open the modal.
    const addCardButton = createElement('button', 'card-add');
    addCardButton.type = 'button';
    addCardButton.dataset.id = product.id;
    addCardButton.setAttribute('aria-label', t('store.addOne', { title: product.title }));
    const spinner = createElement('span', 'spinner');
    spinner.setAttribute('aria-hidden', 'true');
    const label = createElement('span', 'card-add-label', t('store.add'));
    addCardButton.append(
        createIcon('M6 8h12l-1 12H7L6 8zM9 8a3 3 0 0 1 6 0', 'icon-bag'),
        spinner,
        createIcon('M5 12.5l4.5 4.5L19 7.5', 'icon-check'),
        label
    );

    const footer = createElement('div', 'product-footer');
    footer.append(price, addCardButton);

    body.append(category, title, rating, description, footer);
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
    categoryDropdown.refresh(); // show "All" and "Featured" in our drop-downs too
    sortDropdown.refresh();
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


// ========== Our own drop-down lists (same look in every browser) ==========
// The browser draws the OPEN list of a <select> itself, differently on every device.
// So we build our own list on top. The real <select> stays in the page, hidden:
// it keeps the chosen value and still fires "change", so the code above doesn't change.
// (Without JavaScript, the normal <select> simply stays visible.)
function createCustomSelect(select) {
    const field = select.closest('.field');
    const label = field.querySelector(`label[for="${select.id}"]`);
    label.id = `${select.id}-label`;

    // The box you see: shows the chosen option
    const box = createElement('div', 'cselect');
    const button = createElement('div', 'cselect-button');
    button.id = `${select.id}-button`;
    button.tabIndex = 0;
    button.setAttribute('role', 'combobox');
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', `${select.id}-listbox`);
    button.setAttribute('aria-labelledby', label.id);
    const valueText = createElement('span', 'cselect-value');
    button.append(valueText);

    // The list that opens
    const listbox = createElement('ul', 'cselect-list');
    listbox.id = `${select.id}-listbox`;
    listbox.setAttribute('role', 'listbox');
    listbox.setAttribute('aria-labelledby', label.id);
    listbox.tabIndex = -1;
    listbox.hidden = true;

    box.append(button, listbox);
    select.after(box);
    select.hidden = true; // still there for the code, just not shown
    label.addEventListener('click', () => button.focus()); // the label points to the hidden <select>

    let activeIndex = 0; // the option the keyboard is on while the list is open

    const optionItems = () => [...listbox.children];

    // Build the options again from the real <select> (new categories, new language…)
    function refresh() {
        const items = [...select.options].map((option, index) => {
            const item = createElement('li', 'cselect-option', option.textContent);
            item.id = `${select.id}-option-${index}`;
            item.setAttribute('role', 'option');
            item.setAttribute('aria-selected', String(index === select.selectedIndex));
            item.dataset.index = index;
            return item;
        });
        listbox.replaceChildren(...items);
        valueText.textContent = select.options[select.selectedIndex]?.textContent ?? '';
    }

    function setActive(index) {
        const items = optionItems();
        activeIndex = Math.max(0, Math.min(index, items.length - 1)); // stay inside the list
        items.forEach((item, i) => item.classList.toggle('is-active', i === activeIndex));
        // Screen readers follow the option the keyboard is on
        button.setAttribute('aria-activedescendant', items[activeIndex].id);
        items[activeIndex].scrollIntoView({ block: 'nearest' });
    }

    function open(index = select.selectedIndex) {
        if (!listbox.hidden) return;
        listbox.hidden = false;
        button.setAttribute('aria-expanded', 'true');

        // Not enough room below? Open upwards
        const rect = button.getBoundingClientRect();
        const roomBelow = window.innerHeight - rect.bottom;
        box.classList.toggle('opens-up', roomBelow < listbox.offsetHeight + 12 && rect.top > roomBelow);

        setActive(index);
    }

    function close() {
        if (listbox.hidden) return;
        listbox.hidden = true;
        button.setAttribute('aria-expanded', 'false');
        button.removeAttribute('aria-activedescendant');
    }

    // Choose an option: write it into the real <select>, which tells the rest of the page
    function choose(index) {
        close();
        if (index !== select.selectedIndex) {
            select.selectedIndex = index;
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
        refresh();
    }

    // Typing letters jumps to the option that starts with them (like a normal <select>)
    let typed = '';
    let typedTimer;
    function typeAhead(letter) {
        clearTimeout(typedTimer);
        typed += letter.toLowerCase();
        typedTimer = setTimeout(() => { typed = ''; }, 600);

        const items = optionItems();
        const start = typed.length === 1 ? activeIndex + 1 : activeIndex; // a new letter moves on
        for (let i = 0; i < items.length; i++) {
            const index = (start + i) % items.length;
            if (items[index].textContent.toLowerCase().startsWith(typed)) {
                open(index);
                setActive(index);
                return;
            }
        }
    }

    // ----- Mouse and touch -----
    button.addEventListener('click', () => (listbox.hidden ? open() : close()));

    // Keep the focus on the box while clicking an option (otherwise the list closes first)
    listbox.addEventListener('mousedown', (event) => event.preventDefault());

    listbox.addEventListener('click', (event) => {
        const item = event.target.closest('.cselect-option');
        if (item) {
            choose(Number(item.dataset.index));
            button.focus();
        }
    });

    listbox.addEventListener('mousemove', (event) => {
        const item = event.target.closest('.cselect-option');
        if (item && Number(item.dataset.index) !== activeIndex) setActive(Number(item.dataset.index));
    });

    // Clicking anywhere else closes it; so does the focus leaving it
    document.addEventListener('pointerdown', (event) => {
        if (!box.contains(event.target)) close();
    });
    button.addEventListener('blur', close);

    // ----- Keyboard -----
    button.addEventListener('keydown', (event) => {
        const isOpen = !listbox.hidden;
        const last = optionItems().length - 1;

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault(); // don't scroll the page
                if (event.altKey || !isOpen) open();
                else setActive(activeIndex + 1);
                break;
            case 'ArrowUp':
                event.preventDefault();
                if (event.altKey && isOpen) choose(activeIndex);
                else if (!isOpen) open();
                else setActive(activeIndex - 1);
                break;
            case 'Home':
                event.preventDefault();
                isOpen ? setActive(0) : open(0);
                break;
            case 'End':
                event.preventDefault();
                isOpen ? setActive(last) : open(last);
                break;
            case 'PageDown':
                if (isOpen) { event.preventDefault(); setActive(activeIndex + 5); }
                break;
            case 'PageUp':
                if (isOpen) { event.preventDefault(); setActive(activeIndex - 5); }
                break;
            case 'Enter':
            case ' ':
                event.preventDefault();
                if (isOpen) choose(activeIndex);
                else open();
                break;
            case 'Escape':
                if (isOpen) {
                    event.preventDefault();
                    close(); // close without changing anything
                }
                break;
            case 'Tab':
                close(); // move on, keep the old choice
                break;
            default:
                // A single letter or number (not a shortcut like Ctrl+C)
                if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
                    typeAhead(event.key);
                }
        }
    });

    refresh();
    return { refresh, close };
}

const customSelects = [createCustomSelect(categorySelect), createCustomSelect(sortSelect)];
const [categoryDropdown, sortDropdown] = customSelects;

// New language: the <option>s were translated by applyLanguage (main.js runs first), so rebuild
langToggle.addEventListener('click', () => customSelects.forEach((dropdown) => {
    dropdown.close();
    dropdown.refresh();
}));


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
    // Always start at the top (focusing the close button can scroll the content a little)
    dialog.querySelector('.modal-inner').scrollTop = 0;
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
    document.getElementById('detail-add').dataset.id = product.id; // which product to add
    resetAddButton(); // a fresh "Add to cart" for each product

    openModal(productDialog, opener);
    console.log(`[product] opened ${product.id}`);
}

// One listener for all the cards (they are rebuilt often)
productsList.addEventListener('click', (event) => {
    const addCardButton = event.target.closest('.card-add');
    if (addCardButton) {
        addFromCard(addCardButton);
        return;
    }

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


// ========== Cart: kept in JavaScript and saved in localStorage ==========
// The API does not keep carts, so we do. Each item keeps its own title, price and image,
// so the cart can still be shown even if the products fail to load next time.
const CART_KEY = 'cart';
const cartButton = document.getElementById('cart-button');
const cartCount = document.getElementById('cart-count');
const cartDialog = document.getElementById('cart-dialog');
const cartContent = document.getElementById('cart-content');
const cartTitleCount = document.getElementById('cart-title-count');
const cartStatus = document.getElementById('cart-status');

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(saved) ? saved.filter((item) => item && item.id && item.quantity > 0) : [];
    } catch {
        return []; // broken data in storage: start with an empty cart
    }
}

let cart = loadCart();

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getItemCount() {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function updateCartCount(animate = false) {
    const count = getItemCount();
    cartCount.textContent = count;
    cartCount.classList.toggle('is-empty', count === 0); // no badge on an empty cart

    // The button is an icon only, so its label carries the number for screen readers
    cartButton.setAttribute('aria-label',
        count === 1 ? t('store.cart.buttonOne') : t('store.cart.button', { count }));

    if (animate) {
        // Restart the little "bump" animation, even if it is still running
        cartButton.classList.remove('is-bumping');
        void cartButton.offsetWidth;
        cartButton.classList.add('is-bumping');
    }
}

cartButton.addEventListener('animationend', () => cartButton.classList.remove('is-bumping'));
langToggle.addEventListener('click', () => updateCartCount()); // label in the new language

function addToCart(product) {
    const item = cart.find((entry) => entry.id === product.id);
    if (item) {
        item.quantity += 1; // already in the cart: one more, not a second line
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    saveCart();
    console.log(`[cart] added product ${product.id}`);
    // The count in the corner is updated when the flying picture lands (see flyToCart)
}

updateCartCount(); // the right number from the start


// ========== "Add to cart": Adding… → ✓ Added → modal closes → picture flies to the cart ==========
const addButton = document.getElementById('detail-add');
const addLabel = addButton.querySelector('.add-label');
const detailStatus = document.getElementById('detail-status');
let addTimer;

function setAddButton(state) {
    const keys = { idle: 'store.addToCart', loading: 'store.adding', added: 'store.added' };
    addButton.classList.toggle('is-loading', state === 'loading');
    addButton.classList.toggle('is-added', state === 'added');
    addButton.setAttribute('aria-disabled', state !== 'idle'); // no double adds
    addLabel.dataset.i18n = keys[state];
    addLabel.textContent = t(keys[state]);
}

function resetAddButton() {
    clearTimeout(addTimer);
    setAddButton('idle');
    detailStatus.textContent = '';
}

addButton.addEventListener('click', () => {
    if (addButton.getAttribute('aria-disabled') === 'true') return;

    const product = allProducts.find((item) => item.id === Number(addButton.dataset.id));
    if (!product) return;

    // Adding is instant here, so a short pause lets the user see that something happens
    setAddButton('loading');
    clearTimeout(addTimer);
    addTimer = setTimeout(() => {
        addToCart(product);
        setAddButton('added');
        detailStatus.textContent = t('store.cart.added', { title: product.title });

        // Let "✓ Added" be seen for a moment, then close and fly to the cart
        addTimer = setTimeout(flyToCart, 700);
    }, 400);
});

// From the modal: close it, and the picture flies to the cart
function flyToCart() {
    // Closed already (e.g. Esc): no flight, just the count
    if (!productDialog.open) {
        updateCartCount(true);
        return;
    }
    flyPictureToCart(document.getElementById('detail-image'), () => productDialog.close());
}

// A copy of a product picture flies to the cart button, on a soft curve.
// beforeFlight runs once the copy is in place (the modal uses it to close itself).
function flyPictureToCart(image, beforeFlight = () => {}) {
    const from = image.getBoundingClientRect();
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

    // The user prefers less motion, or the picture can't be seen: no flight, just the count
    if (reduceMotion || from.width === 0) {
        beforeFlight();
        updateCartCount(true);
        return;
    }

    const flyer = createElement('img', 'fly-image');
    flyer.src = image.src;
    flyer.alt = '';
    flyer.style.left = `${from.left}px`;  // set from JS: the position is only known now
    flyer.style.top = `${from.top}px`;
    flyer.style.width = `${from.width}px`;
    flyer.style.height = `${from.height}px`;
    document.body.append(flyer);

    beforeFlight();

    const to = cartButton.getBoundingClientRect();
    const moveX = (to.left + to.width / 2) - (from.left + from.width / 2);
    const moveY = (to.top + to.height / 2) - (from.top + from.height / 2);

    const flight = flyer.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${moveX * 0.45}px, ${moveY * 0.45 - 120}px) scale(0.5)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${moveX}px, ${moveY}px) scale(0.08)`, opacity: 0.4 }
    ], { duration: 750, easing: 'cubic-bezier(0.45, 0, 0.25, 1)' });

    // Landed: the cart bumps and the number grows.
    // The timer is a safety net in case the animation never finishes (e.g. a hidden tab).
    let landed = false;
    const land = () => {
        if (landed) return;
        landed = true;
        flyer.remove();
        updateCartCount(true);
    };
    flight.onfinish = land;
    setTimeout(land, 1000);
}


// ========== "Add" on a product card: Adding… → ✓ Added → back to "Add" ==========
const addStatus = document.getElementById('add-status');

function setCardButton(button, state) {
    // The card button is small: while loading it keeps "Add" and only the icon becomes a spinner
    const keys = { idle: 'store.add', loading: 'store.add', added: 'store.added' };
    button.classList.toggle('is-loading', state === 'loading');
    button.classList.toggle('is-added', state === 'added');
    button.setAttribute('aria-disabled', state !== 'idle'); // no double adds
    button.querySelector('.card-add-label').textContent = t(keys[state]);
}

function addFromCard(button) {
    if (button.getAttribute('aria-disabled') === 'true') return;

    const product = allProducts.find((item) => item.id === Number(button.dataset.id));
    if (!product) return;

    setCardButton(button, 'loading');
    setTimeout(() => {
        addToCart(product);
        setCardButton(button, 'added');
        addStatus.textContent = t('store.cart.added', { title: product.title });

        // The picture flies from this card (if the card is still on the page)
        const image = button.closest('.product-card')?.querySelector('.product-media img');
        if (image && image.isConnected) {
            flyPictureToCart(image);
        } else {
            updateCartCount(true);
        }

        // Back to "Add" after a moment, so the same product can be added again
        setTimeout(() => setCardButton(button, 'idle'), 1500);
    }, 400);
}


// ========== Cart modal ==========
function createIcon(pathData, className) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    if (className) svg.setAttribute('class', className);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', pathData);
    svg.append(path);
    return svg;
}

function createCartButton(action, label, content) {
    const button = createElement('button', action === 'remove' ? 'remove-button' : 'qty-button');
    button.type = 'button';
    button.dataset.action = action;
    button.setAttribute('aria-label', label);
    button.append(content);
    return button;
}

// The product that is waiting for "Yes / No" before it is removed (only one at a time)
let confirmingId = null;

// "Remove this item?  [No, keep it] [Yes, remove]" shown inside the product's row
function createRemoveConfirm(item) {
    const box = createElement('div', 'cart-confirm');
    box.setAttribute('role', 'group');
    const questionId = `confirm-${item.id}`;
    box.setAttribute('aria-labelledby', questionId);

    const question = createElement('p', 'cart-confirm-question', t('store.cart.confirm'));
    question.id = questionId;
    const title = createElement('p', 'cart-item-title', item.title);
    title.lang = 'en';
    title.dir = 'auto';

    const actions = createElement('div', 'cart-confirm-actions');
    const keep = createElement('button', 'confirm-button confirm-keep', t('store.cart.keep'));
    keep.type = 'button';
    keep.dataset.action = 'keep';
    const yes = createElement('button', 'confirm-button confirm-remove', t('store.cart.confirmRemove'));
    yes.type = 'button';
    yes.dataset.action = 'confirm-remove';
    actions.append(keep, yes);

    box.append(question, title, actions);
    return box;
}

function createCartItem(item) {
    const row = createElement('li', 'cart-item');
    row.dataset.id = item.id;

    const image = createElement('img', 'cart-image');
    image.src = item.image;
    image.alt = '';
    image.width = 64;
    image.height = 64;

    // Waiting for "Yes / No": show the question instead of the usual controls
    if (item.id === confirmingId) {
        row.classList.add('is-confirming');
        row.append(image, createRemoveConfirm(item));
        return row;
    }

    const info = createElement('div', 'cart-info');
    const title = createElement('p', 'cart-item-title', item.title);
    title.lang = 'en';
    title.dir = 'auto';
    const price = createElement('p', 'cart-item-price', priceFormat.format(item.price));
    info.append(title, price);

    // − 2 +
    const quantity = createElement('div', 'cart-qty');
    const decrease = createCartButton('decrease', t('store.cart.decrease', { title: item.title }), '−');
    decrease.disabled = item.quantity === 1; // removing is the trash button's job
    const value = createElement('span', 'qty-value');
    value.append(createElement('span', 'visually-hidden', t('store.cart.quantity') + ' '), String(item.quantity));
    const increase = createCartButton('increase', t('store.cart.increase', { title: item.title }), '+');
    quantity.append(decrease, value, increase);

    const lineTotal = createElement('p', 'cart-line-total', priceFormat.format(item.price * item.quantity));

    const remove = createCartButton('remove', t('store.cart.remove', { title: item.title }),
        createIcon('M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10 11v5M14 11v5'));

    row.append(image, info, remove, quantity, lineTotal);
    return row;
}

function renderCart() {
    cartTitleCount.textContent = cart.length ? `(${getItemCount()})` : '';

    // Empty cart
    if (!cart.length) {
        const box = createElement('div', 'state-box cart-empty');
        const icon = createElement('span', 'state-icon');
        icon.append(createIcon('M6 8h12l-1 12H7L6 8zM9 8a3 3 0 0 1 6 0'));
        const title = createElement('p', 'state-title', t('store.cart.empty'));
        const hint = createElement('p', 'state-hint', t('store.cart.emptyHint'));
        const continueButton = createElement('button', 'state-button', t('store.cart.continue'));
        continueButton.type = 'button';
        continueButton.addEventListener('click', () => cartDialog.close());
        box.append(icon, title, hint, continueButton);
        cartContent.replaceChildren(box);
        return;
    }

    const list = createElement('ul', 'cart-list');
    list.append(...cart.map(createCartItem));

    const summary = createElement('div', 'cart-summary');
    summary.append(
        createElement('span', 'cart-total-label', t('store.cart.total')),
        createElement('strong', 'cart-total', priceFormat.format(getTotal()))
    );

    cartContent.replaceChildren(list, summary);
}

cartButton.setAttribute('aria-haspopup', 'dialog');
cartButton.addEventListener('click', () => {
    confirmingId = null;
    renderCart();
    cartStatus.textContent = '';
    openModal(cartDialog, cartButton);
    console.log('[cart] opened');
});

// One listener for all the cart buttons (the list is rebuilt after every change)
cartContent.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;

    const id = Number(button.closest('.cart-item').dataset.id);
    const index = cart.findIndex((item) => item.id === id);
    const item = cart[index];
    const action = button.dataset.action;

    // Trash button: don't remove yet, ask first
    if (action === 'remove') {
        askToRemove(id);
        return;
    }

    // "No, keep it"
    if (action === 'keep') {
        cancelRemove();
        return;
    }

    confirmingId = null; // any other button closes an open question

    if (action === 'increase' || action === 'decrease') {
        item.quantity += action === 'increase' ? 1 : -1;
        console.log(`[cart] product ${id} quantity = ${item.quantity}`);
        cartStatus.textContent = t('store.cart.quantityNow', { title: item.title, quantity: item.quantity });
    } else if (action === 'confirm-remove') {
        cart.splice(index, 1);
        console.log(`[cart] removed product ${id}`);
        cartStatus.textContent = t('store.cart.removed', { title: item.title });
    }

    saveCart();
    updateCartCount();
    renderCart();

    // Keep the keyboard focus in a sensible place after the list was rebuilt
    if (action === 'confirm-remove') {
        const rows = cartContent.querySelectorAll('.cart-item');
        const nextRow = rows[index] || rows[index - 1]; // the next item, or the one before
        (nextRow ? nextRow.querySelector('.remove-button') : cartContent.querySelector('.state-button'))?.focus();
    } else {
        const row = cartContent.querySelector(`.cart-item[data-id="${id}"]`);
        const sameButton = row.querySelector(`[data-action="${action}"]`);
        // "−" turns off at 1, so then go to "+" instead
        (sameButton.disabled ? row.querySelector('[data-action="increase"]') : sameButton).focus();
    }
});

function askToRemove(id) {
    confirmingId = id;
    console.log(`[cart] asking before removing product ${id}`);
    renderCart();
    // Start on "No": the safe choice
    cartContent.querySelector('.confirm-keep').focus();
}

function cancelRemove() {
    const id = confirmingId;
    const item = cart.find((product) => product.id === id);
    confirmingId = null;
    renderCart();
    console.log(`[cart] remove cancelled for product ${id}`);
    if (item) cartStatus.textContent = t('store.cart.kept', { title: item.title });
    // Back to the trash button that was pressed
    cartContent.querySelector(`.cart-item[data-id="${id}"] .remove-button`)?.focus();
}

// Esc while the question is open = "No" (the cart stays open)
cartDialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && confirmingId !== null) {
        event.preventDefault();
        cancelRemove();
    }
});

cartDialog.addEventListener('close', () => {
    confirmingId = null;
});

// The cart changed in another tab: follow it
window.addEventListener('storage', (event) => {
    if (event.key === CART_KEY) {
        cart = loadCart();
        updateCartCount();
        if (cartDialog.open) renderCart();
    }
});
