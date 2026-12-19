# Solvanta: Company Website

**Live demo: [tasneembasem10-max.github.io/company-website](https://tasneembasem10-max.github.io/company-website/)**

A three-page website for **Solvanta**, a fictional software company. It has a home page, an online store built on a real product API, and a legal page with the Privacy Policy and the Terms and Conditions.

Built with **plain HTML, CSS and JavaScript**, with no frameworks, libraries or build tools. The whole site works in **English and Arabic** (right to left), in **light and dark** themes, and on phones, tablets and desktops.

![Home page, light theme](screenshots/home-light.png)

---

## How to run it

The easiest way is the [live demo](https://tasneembasem10-max.github.io/company-website/). To run it on your own computer:

1. Download the project (green **Code** button → **Download ZIP**) and unzip it, or clone it:
   ```bash
   git clone https://github.com/tasneembasem10-max/company-website.git
   ```
2. Open `index.html` in a browser (Chrome, Edge, Firefox or Safari).

Nothing needs to be installed. The store needs an internet connection, because it loads its products from [FakeStoreAPI](https://fakestoreapi.com).

---

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hero, Our Vision, Services, Projects and Contact sections |
| Store | `store.html` | Products from FakeStoreAPI: search, filter, sort, pages, product details and cart |
| Legal | `legal.html` | Privacy Policy and Terms and Conditions, as two tabs |

---

## Screenshots

### Home

| Arabic, dark theme (right to left) | Projects |
|---|---|
| ![Home page in Arabic, dark theme](screenshots/home-dark-arabic.png) | ![Projects section](screenshots/projects.png) |

| Contact | Phone (375px) |
|---|---|
| ![Contact section, dark theme](screenshots/contact-dark.png) | ![Home page on a phone](screenshots/mobile-home.png) |

### Store

| Grid view | List view, dark theme |
|---|---|
| ![Store in grid view](screenshots/store-light.png) | ![Store in list view, dark theme](screenshots/store-list-dark.png) |

| Product details | Cart |
|---|---|
| ![Product details modal](screenshots/product-details.png) | ![Cart modal](screenshots/cart-dark.png) |

| Arabic on a phone | Legal page |
|---|---|
| ![Store in Arabic on a phone](screenshots/mobile-store-arabic.png) | ![Legal page, Privacy Policy tab](screenshots/legal-light.png) |

### Network tab

The store asks the API for data **only twice**: once for the products and once for the categories. Searching, filtering, sorting, changing pages and adding to the cart all work on the data already loaded, so they make **no new requests**.

In this screenshot the search says "john hardy" and the sort is "Price: high to low", and there are still only **2 requests**:

![Network tab: only two requests, products and categories](screenshots/network-tab.png)

---

## Features

### Shared by all pages

- **Same footer on every page**, with links to Home, Store, `legal.html#privacy` and `legal.html#terms`, and the copyright line. It is written once in `js/main.js`, and the current year updates by itself.
- **Light and dark themes.** The first visit follows the device setting (`prefers-color-scheme`). The toggle button switches the theme, and the choice is saved in `localStorage`. All colors are CSS variables.
- **English and Arabic.** The language button sets `lang` and `dir` on `<html>` and saves the choice in `localStorage`. Layouts use logical properties (`margin-inline-start`, `inset-inline-end`, `text-align: start`…), so they flip on their own in Arabic. Arrows flip too.
- **Responsive** at 375px, 768px and 1280px, with no sideways scrolling.
- **Navigation bar that hides** when scrolling down and comes back when scrolling up. It also comes back if a keyboard user tabs into it.
- **Relative paths only** and lowercase file names, so the site works from any folder.

### Home page

- **Semantic HTML**: `header`, `nav`, `main`, `section`, `article`, `footer`. There is one `h1` for the page, one `h2` for each section, and `h3` for the cards.
- **Scroll animations.** Each section animates in **once**, the first time it appears, using `IntersectionObserver`. When the device asks for reduced motion (`prefers-reduced-motion`), or when JavaScript is off, everything is simply shown with no movement.
- **Card feedback** on mouse hover and on keyboard focus (`:focus-visible`).
- **Projects:**
  - **Solvanta Store** is live. The whole card is clickable and opens `store.html`. Its picture is a real screenshot of the store, with one version for each theme.
  - **Projects 02 and 03** are muted, with a "Coming soon" badge and `aria-disabled="true"`. They can't be clicked. An "Unavailable" tooltip appears on hover, on keyboard focus and on tap (phones), and `Esc` hides it.
- **Contact** section without a form: email (`mailto:`) with a copy button, phone, working hours, location and languages. A small badge shows whether the team is online right now, using Amman time.

### Store

- **Data from FakeStoreAPI**: products and categories are fetched **once**, together.
- **Loading state**: skeleton cards and a skeleton category filter while the data loads.
- **Error state**: "Could not load products" with a **Try again** button, which shows that it is loading while it retries.
- **Search** with a **300 ms debounce**: it waits until typing pauses, then searches once.
- **Category filter** and **sort by price** (low to high, high to low).
- **Our own drop-down lists**, so the open list looks the same in every browser and on phones (the browser normally draws it in its own style). The real `<select>` stays in the page, hidden, and keeps the value. The new list works with the mouse, touch, keyboard (arrows, `Home` / `End`, `Enter` / `Space`, `Esc`, typing a letter) and screen readers (`role="combobox"` and `role="listbox"`). Without JavaScript, the normal `<select>` shows instead.
- **Pagination**: 8 products per page, Previous and Next buttons (disabled at the first and last pages), and "Showing 9–16 of 20". Any change to search, filter or sort goes back to page 1.
- **Order of operations**: filter → search → sort → paginate.
- **Empty state**: `No products match "xyz"`, with a button that clears the filters.
- **Grid and list views**: one class on the list switches the layout, the buttons use `aria-pressed`, and the choice is saved in `localStorage`.
- **Product details** in a modal.
- **Cart**:
  - Add to cart straight from a product card (the **Add** button), or from the product details. Both buttons show loading and "Added" feedback, and the product picture then flies to the cart button.
  - A floating cart button with the number of items.
  - Change quantities, and remove items after a "Remove this item? Yes / No" confirmation.
  - The cart is saved in `localStorage`, and it stays in step across browser tabs.
- **Modals** (product details and cart) use `<dialog>` with `showModal()`: the page behind is greyed out and doesn't scroll. They close with the close button, with `Esc`, or by clicking outside, and keyboard focus goes back to the button that opened them.
- **Safe text**: everything that comes from the API or from the user is written with `textContent`, never `innerHTML`.
- **Console logs** with a prefix for each part: `[products]`, `[search]`, `[filter]`, `[sort]`, `[page]`, `[view]`, `[product]`, `[cart]`. There are no console errors.

### Legal page

- Two tabs: **Privacy Policy** and **Terms and Conditions**.
- The URL decides which tab opens (`legal.html#privacy`, `legal.html#terms`), and switching tabs updates it.
- **Keyboard**: the arrow keys move between tabs (flipped in Arabic), and `Home` / `End` jump to the first and last tabs.
- Real headings and content, in English and Arabic.

---

## Project structure

```
company-website/
├── index.html          Home page
├── store.html          Store
├── legal.html          Privacy Policy and Terms
├── css/
│   └── styles.css      All the styles
├── js/
│   ├── main.js         Shared: footer, theme, language, navigation bar
│   ├── landing.js      Home page: scroll animations, contact, project tooltips
│   ├── store.js        Store: data, search, filters, pages, modals, cart
│   └── legal.js        Legal page: tabs
├── images/             Store previews for the Projects section
└── screenshots/        Pictures used in this README
```

---

## Built with

- HTML5, CSS3 and JavaScript (ES6+), with no frameworks or libraries
- [FakeStoreAPI](https://fakestoreapi.com) for the store's products
- [Josefin Sans](https://fonts.google.com/specimen/Josefin+Sans) from Google Fonts

**Out of scope**, as the brief asked: checkout, login and a backend.
