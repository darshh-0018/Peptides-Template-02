---
phase: 3
researched_at: 2026-12-04
discovery_level: 1
---

# Phase 3 Research

## Objective
Determine:
1. Which interactive behaviors are already wired vs static/noop across `src/App.tsx` and all 11 components in `src/components/sections/`, and what state/components are needed for full storefront interactivity.
2. Which exact fixed widths, paddings, `whitespace-nowrap` rules, and `absolute`-positioned layouts in `src/components/sections/*.tsx`, `src/components/VialImage.tsx`, `src/components/ProductCard.tsx`, and `src/index.css` overflow or break at `768px` (tablet), `375px` (mobile), and `< 1440px`, and what Tailwind responsive strategy preserves exact `1440px` parity.
3. What local verification tools are available on disk for rendered layout, interactive state, console error, horizontal overflow, and visual reference verification against `.gsd/phases/1/figma-reference.png`.

## Discovery Level
**Level 1** — Direct inspection of `src/`, `package.json`, `.gsd/` specs, and local runtime/browser tooling.

---

## Findings

### 1. Interactivity Audit: Wired vs Static/Noop

#### Wired State in `src/App.tsx`
- **Search query filtering (`src/App.tsx:30, 51-63, 89-91`):** `searchQuery` filters `PRODUCTS` (17 items in `src/data/catalog.ts:155-365`) across `name`, `category`, `subtitle`, `slug`, and `dosage`, driving `visibleProducts` in `BestSellersSection`.
- **Category tab & "View all" filtering (`src/App.tsx:31-32, 65-102`):** `activeTab` (default `'All'`) and `showAllProducts` (default `false`) toggle between `BEST_SELLERS` (`8` items, `src/data/catalog.ts:367`), category-filtered `PRODUCTS`, or all `17` `PRODUCTS`.
- **Category sync + smooth scroll (`src/App.tsx:24-27, 76-81`):** `handleSelectCategory` updates `activeTab`, clears `searchQuery` and `showAllProducts`, and calls `document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth', block: 'start' })`.
- **Cart item addition & count (`src/App.tsx:34-49, 104-126`):** `cartItems` initializes from `INITIAL_CART_ITEMS` (`glp-1-s-10mg` qty `1` + `bpc-157-10mg` qty `1` in `src/data/catalog.ts:780-783`), yielding initial `cartCount = 2` (`Cart (2)`). `handleAddToCart` increments quantities and sets `recentAddedId` for `1800ms` (`Added` feedback on `ProductCard`).
- **FAQ accordion (`src/App.tsx:33, 128-130`):** `openFaqId` initializes to `DEFAULT_OPEN_FAQ_ID` (`'faq-return'`, item 2 in `src/data/catalog.ts:716`); `handleToggleFaq` toggles one open item at a time.

#### Section-by-Section Status (`src/components/sections/*.tsx`)
| Section | Already Wired | Still Static / Noop / Missing | Citations |
|---|---|---|---|
| `Header` | Search input (`onSearchChange`), category nav links (`onSelectCategory`), `Cart ({cartCount})` button (`onCartClick`), `Account` button (`onAccountClick`), utility anchor links | `onCartClick` and `onAccountClick` are `undefined` in `App.tsx:138-144` (clicks are no-ops); no live search dropdown popover or clear (`×`) button; no mobile drawer/menu toggle below desktop; `COA Library` link has `highlight: true` (`catalog.ts:151`) keeping it permanently `#5c0ac0` | `Header.tsx:20-150`, `App.tsx:138-144` |
| `HeroSection` | Featured `+` button calls `onAddToCart(HERO_DATA.featuredProduct)`; `Browse catalogue` calls `onBrowseCatalogue` + `#best-sellers`; `View COA library` jumps to `#coa-library` | No visual `'Added'` confirmation on the Hero `+` button (`recentAddedId` not passed to `HeroSection`); `View COA library` does not open a COA modal | `HeroSection.tsx:36-47, 145-157`, `App.tsx:147-154` |
| `TrustBar` | Informational only (4 trust pillars) | None required (matches static Figma strip) | `TrustBar.tsx:3-33` |
| `CategoriesSection` | All 6 category `<button>` cards call `onSelectCategory(cat.tabFilter)` -> syncs tab + scrolls to `#best-sellers` | Fully wired | `CategoriesSection.tsx:26-53` |
| `BestSellersSection` | 7 category tabs (`onTabChange`), `View all 52 products` / `Show featured 8` (`onToggleShowAll`), conditional `Lab supplies` / search filter chip + `Clear`, empty-state `Reset filters`, `ProductCard` `Add to cart` (`recentAddedId` `'Added'` state) | Note: label says `'View all 52 products'` (`catalog.ts:504`) while `PRODUCTS` contains `17` items (`catalog.ts:155-365`) | `BestSellersSection.tsx:22-137`, `ProductCard.tsx:37-46` |
| `QualitySection` | Informational only (5-step timeline) | None required (matches static Figma timeline) | `QualitySection.tsx:6-69` |
| `CoaSection` | Renders `"Open the COA library"` `<Button onClick={onOpenCoa}>` | `onOpenCoa` is `undefined` in `App.tsx:169` (button click is a no-op; no COA Library modal exists) | `CoaSection.tsx:19-26`, `App.tsx:169` |
| `StatsSection` | Informational only (4 metric columns) | None required | `StatsSection.tsx:3-25` |
| `BundleSection` | 3 tier cards (`3+` 5%, `5+` 10%, `10+` 20% `BEST VALUE`) call `onStartBundle(tier)` | `App.tsx:132-134` ignores `_tier` and only calls `scrollToSection('best-sellers')`; no active bundle tier banner, quick-add/builder feedback, or cart discount tie-in | `BundleSection.tsx:23-93`, `App.tsx:132-134` |
| `FaqSection` | All 8 FAQ rows toggle via `onToggleFaq` with `aria-expanded` + `+`/`-` icons; item 2 open initially | `"View all FAQs"` button calls `onViewAllFaqs`, which is `undefined` in `App.tsx:172` (click is a no-op) | `FaqSection.tsx:29-74`, `App.tsx:172` |
| `Footer` | Newsletter form validates email (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), renders error/success status (`status` state), clears email on valid submit; `All products` & `Laboratory supplies` footer links call `onSelectCategory` | `onSubscribe` prop is unused in `App.tsx:175`, though local state already handles validation & confirmation UI cleanly | `Footer.tsx:18-43, 56-94, 136-150`, `App.tsx:175` |

#### Components & State Needed for Full Storefront Interactivity
1. **Cart Drawer (`CartDrawer.tsx`) + Cart State in `App.tsx`:**
   - State: `isCartOpen: boolean`, `onUpdateQuantity(productId, deltaOrQty)`, `onRemoveItem(productId)`, `onClearCart()`, `checkoutSubmitted` demo confirmation state.
   - Automatic bundle discount calculation using existing `calculateBundleDiscount(totalVials)` (`src/data/catalog.ts:650-655`: `>=10 -> 0.20`, `>=5 -> 0.10`, `>=3 -> 0.05`, else `0`) and `BUNDLE_TIERS` (`src/data/catalog.ts:609-648`):
     - Initial 2 vials (`GLP-1 (S)` `$80.00` + `BPC-157` `$65.00` = `$145.00`) shows `0%` discount and prompt `"Add 1 more vial for 5% off (3+ vials)"`.
     - Free tracked shipping progress against `$250 CAD` threshold (`src/data/catalog.ts:126, 440, 617`).
   - Subtotal, discount amount (`-5%` / `-10%` / `-20%`), estimated shipping (`Free` >= `$250 CAD`), and discounted total.
2. **Live Search Dropdown in `Header.tsx`:**
   - Local `isSearchOpen` state (opens when `searchQuery.trim() !== ''` and input focused, closes on Escape / outside click / result selection).
   - Displays matching `PRODUCTS` with name, dosage, category, price, quick `+ Add` button, and click-to-filter/scroll to `#best-sellers`, plus a clear (`×`) button.
3. **COA Library Modal (`CoaModal.tsx`) + `isCoaOpen` state in `App.tsx`:**
   - Wired to `CoaSection` `"Open the COA library"` (`onOpenCoa`), and optionally accessible from Header `COA Library` / Hero `View COA library` / Footer `COA library` (or keeping `#coa-library` anchor scroll + button trigger).
   - Allows searching/switching across catalog compounds (`PRODUCTS`) to view lot metadata (`${BRAND_CONFIG.lotPrefix}-...`), `HPLC-UV` purity (`product.purity`), `Mass spec`, `Endotoxin USP <85>`, `Heavy metals USP <233>`, and `Passed` status.
4. **Bundle Tier Selection Feedback (`activeBundleTier` in `App.tsx`):**
   - `handleStartBundle(tier)` sets `activeBundleTier` (`3+`, `5+`, or `10+`), scrolls to `#best-sellers`, and renders a dismissible progress banner in `BestSellersSection` showing vials in cart vs `tier.minVials` (plus an `"Open Cart"` button).
5. **FAQ `"View all FAQs"` & Header `Account` Wiring:**
   - Support expanding all 8 FAQs via `"View all FAQs"` (e.g., `openFaqIds: string[]` initialized to `[DEFAULT_OPEN_FAQ_ID]`, toggling all open/collapsed when clicking `"View all FAQs"` / `"Collapse all FAQs"`, while preserving single-item default on initial render).
   - Wire `Account` button (`Header.tsx:87-99`) to a lightweight demo Account / Order Lookup modal or notice (`isAccountOpen`) so zero header controls are dead clicks.
6. **Hero `+` Feedback:**
   - Pass `isFeaturedAdded={recentAddedId === HERO_DATA.featuredProduct.id}` to `HeroSection` so clicking the Hero chip `+` button gives visible confirmation (and optionally `"View cart"` or badge pulse).

---

### 2. Responsive Layout & Overflow Audit (`768px`, `375px`, and `< 1440px`)

Tailwind CSS `4.3.5` is installed (`@tailwindcss/vite`). Standard breakpoints (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) fall below `1440px` — several sections use `1200px` content inside `px-[120px]` (`120 + 1200 + 120 = 1440px`), which would already overflow at `1280px` (`xl`) if left fixed.

#### Exact Overflow / Breakage Culprits
| Component | Fixed / Non-Wrapping Culprits (`file:line`) | Impact at `768px` & `375px` |
|---|---|---|
| `Header.tsx` | Utility bar `px-[72px] h-[38px]` + `whitespace-nowrap` (`32, 42, 54`); Main bar `px-[72px] h-[96px]` with `w-[360px] shrink-0` search + `w-[132px]` logo + `w-[360px] shrink-0` actions = `996px` min (`64-86`); Category nav `px-[72px]` + `gap-[40px]` + 9 `whitespace-nowrap` links ≈ `1150px+` (`119-145`) | Overflows horizontally on both `768px` and `375px` across all 3 bands |
| `HeroSection.tsx` | `px-[120px]` (`13`); left col `w-[580px] shrink-0` (`15`), `h1.text-display-l w-[580px]` (`28`), `p.w-[520px]` (`33`), `whitespace-nowrap` rating (`62`); right stage `w-[560px] h-[600px] shrink-0` (`69`) with `absolute` children (`hero-ellipse` `w-[420px] left-[70px]`, vial `w-[520px] left-[20px]`, dispatch card `left-[350px]`, featured chip `left-[24px] w-[512px]`) (`79-131`) | Side-by-side layout overflows `768px`; `w-[580px]`, `w-[560px]`, `w-[520px]`, and `w-[512px]` overflow `375px`; `72px` display H1 too large at `375px`; absolute floating cards collide if stage shrinks |
| `TrustBar.tsx` | `px-[120px]` (`6`), single-row `flex items-start` (`7`) with 4 `whitespace-nowrap` pillars (`21`) + `px-[24px]` + `border-l` (`11-12`) ≈ `1180px` | Overflows horizontally at `768px` and `375px` |
| `CategoriesSection.tsx` | `px-[120px] py-[112px]` (`15`), cards `w-[386px] h-[150px] shrink-0` (`31`), `whitespace-nowrap` text column (`37`) | `w-[386px]` overflows `375px`; `px-[120px]` leaves `528px` at `768px` (forces 1 cramped col instead of clean 2-col tablet grid) |
| `BestSellersSection.tsx` & `ProductCard.tsx` & `VialImage.tsx` | `px-[120px]` (`BestSellersSection.tsx:45`), `grid-cols-4` hardcoded (`109`), `VialImage` `card` `w-[285px] h-[300px]` (`VialImage.tsx:27`), `whitespace-nowrap` in `ProductCard.tsx:22, 30` | `4` columns × `285px` + gaps > `1200px` -> massive overflow on `768px` and `375px`; `ProductCard` header `Best sellers` (`56px`) + `View all 52 products` crowds at `375px` |
| `QualitySection.tsx` | `px-[120px]` (`9`), hardcoded **`relative w-[1200px] h-[300px]`** (`15`), `w-[960px]` line (`18`), `COLUMN_CENTERS = [120, 360, 600, 840, 1080]` (`4`) | Hard `1200px` width overflows every viewport `< 1440px` (`768px`, `375px`, even `1280px`) |
| `CoaSection.tsx` | `px-[120px]` (`11`), unwrapping `flex` (`12`), copy `w-[460px]` / `w-[440px]` (`13, 16`), COA card `w-[660px] shrink-0` (`30`), `lotLabel` **`whitespace-pre`** (`38`), table cols `w-[220px]`, `w-[220px]`, `w-[164px]` `shrink-0` (`57-59, 67-75`) | Side-by-side (`1120px`) & `w-[660px]` overflow `768px` and `375px`; `whitespace-pre` + fixed `220/220/164` table widths overflow `375px` |
| `StatsSection.tsx` | `px-[120px] py-[80px]` (`6`), single-row `flex` (`7`), `text-stat-number` `whitespace-nowrap` (`15`), label **`w-[230px]`** (`18`) | `4 × 230px` + padding ≈ `1176px` -> overflows `768px` and `375px` |
| `BundleSection.tsx` | `px-[120px]` (`16`), single-row `flex items-end gap-[20px]` (`22`), cards **`w-[386px] shrink-0`** (`29`), description **`w-[322px]`** (`59`) | `3 × 386px` (`1198px`) overflows `768px`; single `w-[386px]` card overflows `375px` |
| `FaqSection.tsx` | **`px-[320px]`** (`17`), `h2.text-heading-h1 whitespace-nowrap` (`20`), subtitle **`w-[640px]`** (`23`) | `px-[320px]` leaves `128px` at `768px` and `-265px` at `375px`; `w-[640px]` and `whitespace-nowrap` `56px` heading overflow `375px` and `768px` |
| `Footer.tsx` | `px-[120px]` (`47`), newsletter form **`w-[520px]`** (`59`), middle unwrapping `flex` (`97`) with `w-[340px] shrink-0` (`98`) + `whitespace-nowrap` (`110, 123`) + `gap-[64px] whitespace-nowrap` (`129`) 3 × `w-[160px]` (`133`), unwrapping compliance bar (`157`) with `whitespace-nowrap` payment chips (`172`) | Newsletter `520px` overflows `375px`; middle section (`1188px`) and compliance bar overflow `768px` and `375px` |
| `index.css` | `@utility text-display-l` (`72px`), `text-heading-h1` (`56px`), `text-heading-h2` (`40px`), `text-stat-number` (`52px`) (`73-103`) | Static large font sizes cause awkward wrapping/tightness at `375px` unless scaled responsively at `< md` / `< xl` |

#### Recommended Responsive Tailwind Class Strategy
Use **mobile-first base classes + `sm:` / `md:` / `lg:` / `xl:` + `min-[1440px]:` desktop overrides** (Tailwind v4 arbitrary min-width variant) so **at `>= 1440px` every single padding, width, font size, grid column, and absolute coordinate is 100% identical to Phase 2**:
- **Horizontal container paddings:** `px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]` (Header: `px-4 sm:px-6 lg:px-10 min-[1440px]:px-[72px]`; FAQ: `px-4 sm:px-6 md:px-12 lg:px-24 min-[1440px]:px-[320px]`).
- **Fluid widths:** Replace bare `w-[580px]`, `w-[520px]`, `w-[386px]`, `w-[460px]`, `w-[660px]`, `w-[640px]`, `w-[340px]`, `w-[322px]`, `w-[230px]` with `w-full min-[1440px]:w-[...]` (and `max-w-[...]` where centering is desired on tablet/mobile).
- **Responsive grids:**
  - `TrustBar`: `grid grid-cols-1 sm:grid-cols-2 min-[1440px]:flex` (dividers `min-[1440px]:border-l` + `border-t sm:border-t-0` or clean card padding on mobile/tablet).
  - `CategoriesSection`: `grid grid-cols-1 md:grid-cols-2 min-[1440px]:flex min-[1440px]:flex-wrap gap-[16px] md:gap-[20px]`.
  - `BestSellersSection`: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 min-[1440px]:grid-cols-4`.
  - `StatsSection`: `grid grid-cols-1 sm:grid-cols-2 min-[1440px]:flex` (dividers `min-[1440px]:border-l`).
  - `BundleSection`: `grid grid-cols-1 lg:grid-cols-3 min-[1440px]:flex min-[1440px]:items-end gap-[20px] w-full max-w-[1200px]`.
- **`QualitySection` dual-layout:** Render the exact `relative w-[1200px] h-[300px]` horizontal timeline with `hidden min-[1440px]:block`, and a clean vertical/2-col responsive stepper with `min-[1440px]:hidden`.
- **`HeroSection` stage `< 1440px`:** Stack `flex-col lg:flex-row gap-10 min-[1440px]:gap-0` with responsive stage container (`w-full max-w-[560px]`): below `sm:` / `md:`, position the floating purity/dispatch/featured chips cleanly in flow or safe inset (`static` stack below/inside stage on `< 640px`, exact `absolute` coordinates restored at `sm:` / `min-[1440px]:`).
- **`Header` `< 1024px`:** Collapsible mobile menu drawer/panel for category nav links + utility links, compact single-row main bar (Logo + Search toggle/row + Account + Cart) on `< 1024px`, exact 3-band layout at `lg:` / `min-[1440px]:`.
- **`CoaSection` table & `lotLabel`:** Replace `whitespace-pre` with `whitespace-normal min-[1440px]:whitespace-pre`; use `grid grid-cols-[1.2fr_1fr_auto] gap-3 min-[1440px]:flex min-[1440px]:gap-0` so columns `220px / 220px / 164px` stay exact at `1440px` and fit cleanly at `375px`.
- **Responsive heading scale:** Apply smaller sizes below `md:`/`min-[1440px]:` (e.g., `text-[38px] leading-[1.06] tracking-[-1px] md:text-[52px] min-[1440px]:text-display-l` for Hero `h1`, and `text-[32px] md:text-[42px] min-[1440px]:text-heading-h1` for `h2`s) so `1440px` uses the exact `@utility` tokens untouched.

---

### 3. Local Verification Tools Available on Disk

| Tool | Status on Disk | Path / Version | Role in Phase 3 Verification |
|---|---|---|---|
| **Node.js** | Installed | `C:\Program Files\nodejs\node.exe` (`v24.12.0`) | Built-in `fetch` & `WebSocket` globals can drive Chrome/Edge DevTools Protocol (CDP) with zero external packages, plus run `vite preview` / asset & DOM checks |
| **npm / npx** | Installed | `npm.cmd` (`11.7.0`), `npx.cmd` | Must use `.cmd` wrapper (`npm.ps1` blocked by PowerShell execution policy per `.gsd/STATE.md:41`) |
| **Google Chrome** | Installed | `C:\Program Files\Google\Chrome\Application\chrome.exe` (`158.0.8127.89`) | Headless rendering (`--headless=new --remote-debugging-port=...`) for `1440px`, `768px`, `375px` screenshots, interactive DOM testing, console error capture, and `document.documentElement.scrollWidth <= window.innerWidth` overflow assertions |
| **Microsoft Edge** | Installed | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` (`158.0.4370.45`) | Secondary headless Chromium fallback via same CDP interface |
| **Python + PIL + NumPy** | Installed | `C:\Users\darsh\AppData\Local\Programs\Python\Python314\python.exe` (`3.14.3`), `PIL` (`True`), `numpy` (`True`) | Image dimension checks, downscaling `1440px` capture for side-by-side comparison, and structural/color diff metrics |
| **Playwright / Selenium / OpenCV** | **Not installed** | `node_modules` has Vite/React/Tailwind/TS only; `%LOCALAPPDATA%\ms-playwright` = `False`; Python `playwright`/`selenium`/`cv2` = `False` | Either use a zero-install Node 24 CDP script driving `chrome.exe` directly, or install `playwright-core` (pointed at `chrome.exe`) if npm registry access is available |

#### Unknown / Reference Image Constraint
- **`.gsd/phases/1/figma-reference.png` resolution:** Verified via Python PIL as **`(195, 1024)` RGBA** (`72,545` bytes) — a scaled-down export capped at `1024px` max height (representing the full `1440×~7562` vertical landing page at ~`13.5%` scale).
- **Implication:** Direct `1:1` pixel diff at `1440px` cannot be computed solely from `figma-reference.png` without either downscaling the `1440px` browser full-page screenshot to `195×1024` for proportional/layout/color comparison (via PIL + numpy) alongside visual inspection of full-res `1440px` section screenshots, OR exporting a higher-resolution reference from Figma (`0mJkVqHJAox65oo2b4ycVG`, node `23:3351`) if Figma MCP is invoked during verification.

---

## Patterns to Follow
- **Preserve exact `1440px` geometry via `min-[1440px]:` overrides:** Keep all Phase 2 pixel dimensions, gaps, paddings, and `@utility` text tokens active at `>= 1440px` so desktop fidelity verified in Phase 2 (`16/16` pass) does not regress.
- **Reuse existing `src/data/catalog.ts` helpers & `BRAND_CONFIG`:** Use `calculateBundleDiscount`, `BUNDLE_TIERS`, `PRODUCTS`, `FAQ_ITEMS`, `COA_DOCUMENT`, and `BRAND_CONFIG` (`src/data/brand.ts`) rather than duplicating pricing/brand literals.
- **Zero NexPept / Figma URL leaks:** Any new interactive UI (`CartDrawer`, `CoaModal`, `AccountModal`) must read strings/assets exclusively from `BRAND_CONFIG` and `public/assets/icons/`.

## Anti-Patterns to Avoid
- Using `xl:` (`1280px`) for `1200px` fixed-width containers + `px-[120px]` (`1440px` total) — this causes `160px` horizontal overflow between `1280px` and `1439px`. Use `min-[1440px]:` for `1440px`-calibrated layouts.
- Leaving `whitespace-nowrap` or `whitespace-pre` unconditional on long strings or multi-item rows (`Header`, `TrustBar`, `CoaSection`, `FaqSection`, `Footer`).
- Chaining PowerShell commands with `&&` or invoking `npm` instead of `npm.cmd`.

## Dependencies Identified
| Tool / Module | Version | Purpose |
|---|---|---|
| `tailwindcss` + `@tailwindcss/vite` | `4.3.5` / `4.0.0` | Responsive variants (`sm:`, `md:`, `lg:`, `min-[1440px]:`) |
| `node` (built-in `fetch` + `WebSocket`) | `v24.12.0` | CDP headless Chrome driver + build/preview checks |
| `chrome.exe` / `msedge.exe` | `158.0.8127.89` / `158.0.4370.45` | Real headless Chromium rendering at `1440px`, `768px`, `375px` |
| `python` (`PIL`, `numpy`) | `3.14.3` | Screenshot comparison against `.gsd/phases/1/figma-reference.png` |

## Recommendations for Planning
1. **Plan 3.1 (Storefront Interactivity):**
   - Build `CartDrawer.tsx` wired to `Header` `Cart (N)` with quantity `+`/`-`/remove, `calculateBundleDiscount` (`3+` 5%, `5+` 10%, `10+` 20%), `$250 CAD` free shipping progress, and demo checkout confirmation.
   - Add live search dropdown + clear button in `Header.tsx`, active bundle tier progress banner in `BestSellersSection.tsx` driven by `BundleSection` `onStartBundle(tier)`, Hero `+` `'Added'` feedback, `CoaModal.tsx` wired to `CoaSection` `"Open the COA library"`, `Account` modal wired to `Header`, and `"View all FAQs"` expand/collapse-all toggle in `FaqSection.tsx`.
2. **Plan 3.2 (Responsiveness & Verification):**
   - Apply mobile/tablet responsive overrides (`375px`, `768px`, `< 1440px`) across `Header`, `HeroSection`, `TrustBar`, `CategoriesSection`, `BestSellersSection`, `ProductCard`, `VialImage`, `QualitySection` (dual `min-[1440px]:` timeline / responsive stepper), `CoaSection`, `StatsSection`, `BundleSection`, `FaqSection`, and `Footer`, keeping `min-[1440px]:` pixel-identical.
   - Run `npx.cmd tsc --noEmit`, `npm.cmd run build`, and headless Chrome CDP verification across `1440×900`, `768×1024`, and `375×812`: assert zero console/page errors, `scrollWidth <= innerWidth` at all 3 widths, interactive state transitions (tabs, search dropdown, Cart drawer + bundle discount tier thresholds, FAQ toggle + View all, COA modal, newsletter validation), and visual comparison against `.gsd/phases/1/figma-reference.png`.
