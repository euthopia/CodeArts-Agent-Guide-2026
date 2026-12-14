# Luma Home — Architecture Documentation

This document describes the technical architecture of the Luma Home storefront. It covers the
file structure, the build-free static technology choices and their rationale, the design-token
system, the section composition of the homepage, and the client-side interaction model.

The site is a single-page, build-free static storefront. There is no backend, no build step, no
framework, and no external runtime dependency beyond an optional web-font CDN with local
fallbacks.

---

## 1. File Structure

The project lives entirely under `luma-shop/`. Every delivered artifact is a plain file that can be
opened or served directly.

```
luma-shop/
├── index.html                        # Single-page semantic markup + static content
├── README.md                         # Project overview and how to open the site
├── assets/
│   ├── css/
│   │   └── styles.css                # All presentation, driven by design tokens
│   ├── js/
│   │   └── main.js                   # Client-side interactivity (progressive enhancement)
│   └── images/                       # Local SVG placeholder art (no external image calls)
│       ├── *.svg                     # Category tiles, product art, brand/editorial imagery
└── docs/
    ├── product-documentation.md      # Customer-facing product documentation
    └── architecture-documentation.md # This document
```

### Responsibilities by file

| Path | Responsibility | Contents |
| ---- | -------------- | -------- |
| `index.html` | Full semantic structure and canonical content | All sections from `#announcement-bar` through `#site-footer`; category tiles and product cards rendered statically; interaction hooks (`data-*` attributes) attached to elements. Readable and complete without JavaScript. |
| `assets/css/styles.css` | All presentation | Design tokens declared under `:root`, followed by layout, component, and responsive rules. No inline styles required to achieve the intended look. |
| `assets/js/main.js` | Interactivity only | Mobile nav toggle, category filtering, cart badge increment + toast, newsletter validation, and smooth scrolling. Pure DOM enhancements; contains no content. |
| `assets/images/*.svg` | Local visual assets | Hand-authored SVG art referenced by `<img>`/CSS so the page renders completely offline with no external image dependency. |
| `README.md` | Entry point for readers | Short overview, links to both docs, and instructions for opening `index.html`. |
| `docs/product-documentation.md` | Customer-facing documentation | Brand, category taxonomy, featured catalog with prices, and homepage section descriptions. |
| `docs/architecture-documentation.md` | Technical documentation | This file. |

### Separation of concerns

The architecture enforces a strict separation:

- **Structure & content** live in `index.html`.
- **Presentation** lives in `styles.css` and is expressed through design tokens.
- **Behavior** lives in `main.js` and attaches only to declarative `data-*` hooks.

Because content is authored statically in HTML, the page is fully functional with JavaScript
disabled. JavaScript is a progressive enhancement layer, never a rendering dependency. This keeps
the page fast, resilient, and crawlable.

---

## 2. Build-free Static Technology Choices and Rationale

### 2.1 Technology stack

| Layer | Technology | Notes |
| ----- | ---------- | ----- |
| Markup | Semantic HTML5 | Landmark elements (`header`, `nav`, `main`, `section`, `footer`), meaningful heading hierarchy, ARIA where state must be exposed. |
| Styling | Hand-written CSS with custom-property design tokens | No preprocessor, no utility framework. Tokens declared once in `:root` and consumed everywhere. |
| Behavior | Vanilla JavaScript (ES5/ES2015-compatible, no modules, no transpilation) | Loaded as a classic script; uses standard DOM APIs only. |
| Assets | Local SVG | Vector art authored in-repo; no external image CDN. |
| Fonts | Google Fonts via `<link>` with local fallbacks | Optional enhancement; the design remains acceptable if the CDN is unreachable. |

### 2.2 Why build-free

The requirement is a premium single-page storefront with a small, well-understood feature set
(category browsing, a filterable featured grid, and a few UI interactions). A toolchain would add
cost without delivering value at this scale. The build-free approach was chosen deliberately:

- **Zero toolchain / zero install.** There is no `package.json`, no dependency tree, and no
  `node_modules`. Anyone can open the project and read every file.
- **Direct execution.** Opening `index.html` in a browser or serving the folder with any static
  file server is the entire deployment procedure. No compile, no bundle, no artifact.
- **Fast first paint.** No framework runtime, no JS bundle to download or hydrate. The markup and
  styles are the app.
- **Durable and portable.** Plain HTML/CSS/JS rendered by every browser; the site does not rot with
  framework churn or dependency updates.
- **Smallest readable structure.** The smallest structure that reads clearly and delivers a fast,
  premium landing page wins over speculative architecture.

### 2.3 Rendering boundary

The rendering boundary is explicitly defined:

- `index.html` holds the **full semantic structure and static content** for categories and
  products. Everything a visitor reads is present in the HTML source.
- `main.js` adds **interactivity only** — it never injects content and never gates visibility of
  core content.
- `styles.css` owns **all presentation** through tokens.
- `assets/images/` supplies **local SVG art**, eliminating any external image dependency so the
  page looks complete offline.

### 2.4 Data model

Categories and products are **static, canonical content** baked into the markup. There is no
backend, no persistence layer, and no checkout. The only mutable state is an in-memory cart counter
used for the bag badge. Explicitly out of scope: authentication, real inventory, server APIs, and
e-commerce transactions.

### 2.5 Hosting

Because the output is purely static, the folder can be hosted by any static host (object storage,
a CDN, GitHub Pages, or a local `python -m http.server`). No server-side runtime is required.

---

## 3. Design-Token System

All visual decisions are centralized as CSS custom properties declared under `:root` in
`assets/css/styles.css`. Components reference these tokens rather than hard-coded values, so the
entire look can be retuned from one place. The design system is warm-neutral and premium, pairing
an elegant serif display face with a clean sans-serif body face.

### 3.1 Color tokens

| Token | Value | Role |
| ----- | ----- | ---- |
| `--color-ink` | `#1f1b16` | Primary text / darkest neutral |
| `--color-espresso` | `#3a332b` | Secondary text, deep surfaces |
| `--color-clay` | `#b08968` | Accent / warm mid-tone |
| `--color-sand` | `#f4efe7` | Section background |
| `--color-cream` | `#fbf8f2` | Page / card background |
| `--color-stone` | `#d8cfc2` | Muted fills, borders |
| `--color-line` | `#e6dfd4` | Hairline dividers |
| `--color-gold` | `#c2a878` | Metallic accent / highlights |
| `--color-white` | `#ffffff` | Pure white |

### 3.2 Typography tokens

| Token | Value | Role |
| ----- | ----- | ---- |
| `--font-display` | `"Playfair Display", Georgia, "Times New Roman", serif` | Headings, hero, editorial display text |
| `--font-body` | `"Inter", -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` | Body copy and UI text |

Fonts are loaded via a Google Fonts `<link>` in `index.html`. The fallback stacks above guarantee
that the design remains acceptable if the web fonts fail to load — the serif/sans pairing degrades
gracefully to system faces.

### 3.3 Spacing tokens (rem)

| Token | Value | Token | Value |
| ----- | ----- | ----- | ----- |
| `--space-1` | `0.25rem` | `--space-8` | `2rem` |
| `--space-2` | `0.5rem` | `--space-12` | `3rem` |
| `--space-3` | `0.75rem` | `--space-16` | `4rem` |
| `--space-4` | `1rem` | `--space-24` | `6rem` |
| `--space-6` | `1.5rem` | `--space-32` | `8rem` |

The spacing scale provides a consistent rhythm for padding, margins, and gaps across sections and
components.

### 3.4 Radius tokens

| Token | Value | Role |
| ----- | ----- | ---- |
| `--radius-sm` | `6px` | Small controls, chips |
| `--radius-md` | `12px` | Cards, tiles |
| `--radius-lg` | `20px` | Large surfaces, media panels |
| `--radius-pill` | `999px` | Pills, tags, circular buttons |

### 3.5 Shadow tokens

| Token | Value | Role |
| ----- | ----- | ---- |
| `--shadow-soft` | `0 10px 30px rgba(31,27,22,0.08)` | Resting elevation for cards |
| `--shadow-hover` | `0 18px 48px rgba(31,27,22,0.14)` | Hover / interactive elevation |

### 3.6 Layout tokens

| Token | Value | Role |
| ----- | ----- | ---- |
| `--maxw` | `1240px` | Maximum content width for the page shell |
| `--header-h` | `72px` | Sticky header height (and offsets dependent upon it) |

### 3.7 Rationale

Centralizing tokens yields three benefits: **consistency** (every component draws from one palette
and scale), **maintainability** (theme changes are made in one `:root` block), and **clarity**
(the tokens double as living documentation of the design system). The token names are semantic
(`--color-ink`, `--radius-pill`), which keeps the CSS intent-readable.

---

## 4. Homepage Section Composition

`index.html` renders a coherent top-to-bottom flow of ten sections. The exact `id` attributes,
their order, and their purpose are fixed as follows:

| # | `id` | Purpose |
| - | ---- | ------- |
| 1 | `announcement-bar` | Thin promotional strip (e.g. "Complimentary shipping over $150"). |
| 2 | `site-header` | Logo "Luma Home", primary nav (Shop, Categories, Collections, Journal, About), utility icons (search, account, bag with count), and a mobile menu toggle. Sticky at the top. |
| 3 | `hero` | Headline, subcopy, primary CTA ("Explore the collection") plus a secondary link. |
| 4 | `featured-categories` | Grid of the 8 categories; each tile links to `#bestsellers`. |
| 5 | `bestsellers` | Filter chips (All + the 8 categories) and a product grid of the 8 featured products, each with an Add-to-bag action. |
| 6 | `values` | Brand-story editorial band with three value props: Materials, Craft, Sustainability. |
| 7 | `collections` | Lookbook feature cards. |
| 8 | `testimonials` | Three customer quotes. |
| 9 | `newsletter` | Email signup with an inline validation message. |
| 10 | `site-footer` | Columns (Shop, Company, Support), social links, copyright, and payment marks. |

### 4.1 Category taxonomy (8 categories)

Each category is a tile in `featured-categories` and also supplies a filter chip in `bestsellers`.

| `id` | Name | Tagline |
| ---- | ---- | ------- |
| `living-room` | Living Room | Sink-in comfort, quietly refined. |
| `bedroom` | Bedroom | Rest, elevated to a ritual. |
| `kitchen-dining` | Kitchen & Dining | Everyday meals, made occasion. |
| `lighting` | Lighting | Warm light, considered forms. |
| `bath-spa` | Bath & Spa | A private, daily escape. |
| `decor-accents` | Decor & Accents | The finishing gestures. |
| `textiles` | Textiles | Layers that soften a room. |
| `outdoor-garden` | Outdoor & Garden | Open-air living, indoor ease. |

### 4.2 Featured products (8 products)

Each product card in `bestsellers` carries name, category, price, and an Add-to-bag action.

| Product | Category | Price |
| ------- | -------- | ----- |
| Aria Linen Sofa | `living-room` | $1,890 |
| Marlow Oak Coffee Table | `living-room` | $640 |
| Cloud Nine Duvet Set | `bedroom` | $220 |
| Halcyon Table Lamp | `lighting` | $185 |
| Terra Stoneware Dinner Set | `kitchen-dining` | $145 |
| Serene Cotton Robe | `bath-spa` | $95 |
| Woven Jute Rug | `textiles` | $320 |
| Solstice Ceramic Vase | `decor-accents` | $78 |

### 4.3 Composition notes

- **Semantic landmarks.** The header, nav, main content, each `section`, and the footer use
  semantic elements so the document outline is meaningful to assistive technology and search
  engines.
- **Content-first rendering.** All section content — category names/taglines, product names,
  categories, prices — is authored directly in the HTML and is readable without JavaScript.
- **Anchor-driven navigation.** Each section carries a stable `id` so in-page links (e.g. category
  tiles linking to `#bestsellers`) resolve predictably and smooth-scroll.
- **Responsive reflow.** Section layouts are grid/flex based and collapse to a single column at
  narrow viewports (≤ 768px), with the navigation switching to a collapsible menu.

---

## 5. Client-Side Interaction Model

All interactivity is implemented in `assets/js/main.js` and is bound to the markup through
declarative `data-*` hooks. The script is a progressive enhancement: it never renders content and
never blocks access to content.

### 5.1 Interaction contracts

**Mobile navigation.**
The toggle button `[data-nav-toggle]` toggles the class `is-open` on the header nav and reflects
the open state via `aria-expanded`. The menu closes when a nav link is clicked or when Escape is
pressed.

**Category filtering.**
Filter buttons carry `[data-filter="<category-id>"]` (or `"all"`) and act on product cards
`[data-product]` by matching each card's `data-category`. The active button receives the class
`is-active` and `aria-pressed="true"`; the `all` chip reveals every card. Filtering is purely
client-side — no reload and no network request.

**Add to bag.**
Each Add-to-bag button `[data-add-to-cart]` increments the header badge `[data-cart-count]` by one
and briefly reveals a toast `[data-toast]` by adding `is-visible` for roughly two seconds. The cart
is an in-memory counter that starts at 0; it performs no ordering, payment, or persistence.

**Newsletter validation.**
The form `[data-newsletter-form]` with email input `[data-newsletter-email]` and message node
`[data-newsletter-message]` intercepts submit (via `preventDefault`). It validates the value
against a standard email pattern: on success it shows a success message and clears the input; on
failure it shows an error message. No data leaves the browser.

**Smooth scrolling.**
In-page anchor links scroll smoothly to their target section by `id`.

### 5.2 DOM hook summary

| Hook | Element | Role |
| ---- | ------- | ---- |
| `[data-nav-toggle]` | Button | Mobile nav open/close; drives `is-open` + `aria-expanded`. |
| `[data-filter]` | Button | Category filter chip; value is a category id or `all`. |
| `[data-product]` | Product card | Filterable unit; carries `data-category`. |
| `[data-add-to-cart]` | Button | Increments the cart badge and triggers the toast. |
| `[data-cart-count]` | Element | Header bag count display. |
| `[data-toast]` | Element | Transient confirmation toast. |
| `[data-newsletter-form]` | Form | Newsletter submit handler. |
| `[data-newsletter-email]` | Input | Email field to validate. |
| `[data-newsletter-message]` | Element | Inline validation message target. |

### 5.3 State and accessibility

- **State is ephemeral and local.** The nav open state, active filter, cart count, and toast
  visibility all live in the DOM/JS runtime and reset on reload. Nothing is persisted.
- **Accessibility is reflected in the DOM.** Toggle states are surfaced through `aria-expanded`
  and `aria-pressed` so assistive technology perceives the current state.
- **State is idempotent on repeat interaction.** Re-filtering or re-submitting produces a
  predictable result; the cart increment is the only intentionally cumulative action.

### 5.4 Progressive enhancement guarantee

If `main.js` fails to load or JavaScript is disabled:

- Every section and all content remain visible and readable (content is authored in HTML).
- Product cards all show (no filter applied by default, i.e. the `all` view is the natural
  baseline).
- The newsletter form degrades to a standard form with no inline messaging.
- Navigation links and anchors still resolve.

This guarantees a complete, usable storefront with zero JavaScript, with the interaction layer
layered on top as an enhancement.

---

## 6. Summary

Luma Home is a deliberately small, build-free static site: semantic HTML for structure and content,
token-driven hand-written CSS for presentation, and vanilla JavaScript for progressive-enhancement
interactions. The design-token system centralizes the premium warm-neutral palette and type pairing,
the homepage composes ten ordered, anchor-linked sections presenting eight categories and eight
featured products, and the client-side model adds navigation, filtering, cart feedback, and
newsletter validation without any framework, build step, or backend.