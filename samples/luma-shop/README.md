# Luma Home

Luma Home is a premium home-goods storefront delivered as a single, responsive static homepage. It presents a calm editorial flow — hero, category showcase, featured products, brand story, collections, testimonials, newsletter, and footer — rendered in a warm-neutral palette with an elegant serif-and-sans type pairing.

Built with semantic HTML5, hand-written CSS (custom-property design tokens), and vanilla JavaScript. There is no framework, no bundler, and no build step, so the site runs by opening `index.html` directly.

## Highlights

- **8 product categories**, each with a name, tagline, and visual tile.
- **8 featured products** with prices and an "Add to bag" action.
- **Wishlist** — every product card carries a heart toggle (with an accessible label) that saves or removes a piece; a live count sits in the header beside the bag, and saved items persist in `localStorage` across reloads.
- Client-side category filtering, add-to-bag counter, mobile navigation, newsletter validation, and smooth in-page scrolling.
- Fully responsive, with a single-column mobile layout and collapsible navigation at ≤ 768px.

## Documentation

- **[Product Documentation](docs/product-documentation.md)** — the brand, the full category taxonomy, the featured product catalogue with prices, and a walkthrough of every homepage section.
- **[Architecture Documentation](docs/architecture-documentation.md)** — the file structure, technology choices, design-token system, section composition, and the client-side interaction model.

## Running the site

No installation or build is required.

1. Open `luma-shop/index.html` directly in any modern browser, **or**
2. Serve the folder with any static file server, for example:

   ```bash
   npx serve luma-shop
   ```

   then visit the printed local URL.

All content is present in the HTML and readable without JavaScript; JavaScript only enhances the page with the interactions listed above.

## Project structure

```
luma-shop/
├── index.html
├── README.md
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── images/
└── docs/
    ├── product-documentation.md
    └── architecture-documentation.md
```