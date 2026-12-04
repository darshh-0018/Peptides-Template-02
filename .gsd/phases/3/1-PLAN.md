---
phase: 3
plan: 1
wave: 1
depends_on: []
gap_closure: false
files_modified:
  - src/components/CartDrawer.tsx
  - src/components/CoaModal.tsx
  - src/components/AccountModal.tsx
  - src/components/sections/Header.tsx
  - src/components/sections/HeroSection.tsx
  - src/components/sections/BestSellersSection.tsx
  - src/components/sections/FaqSection.tsx
  - src/App.tsx
autonomous: true

must_haves:
  truths:
    - "Clicking Header Cart (N) opens CartDrawer showing line items with VialImage, +/- quantity controls, item removal, automatic 3+/5+/10+ vial bundle discount (5%/10%/20% off via calculateBundleDiscount), $250 CAD free tracked shipping progress/status, and sample checkout confirmation"
    - "Typing in Header search opens a live search dropdown showing matching PRODUCTS with quick + Add and click-to-jump to #best-sellers, plus a clear (x) button and Escape/outside-click dismissal"
    - "Clicking CoaSection 'Open the COA library' opens an interactive CoaModal listing all catalog PRODUCTS with search/filter, lot number using BRAND_CONFIG.lotPrefix, HPLC-UV purity, Mass spec, USP <85>, USP <233>, and quick Add to cart"
    - "Clicking Header 'Account' opens AccountModal with researcher order tracking lookup, active bundle tier summary, and centralized BRAND_CONFIG support details"
    - "Clicking BundleSection 'Start a bundle' selects that BundleTier, scrolls to #best-sellers, and displays a dismissible tier-aware bundle progress banner in BestSellersSection with cart progress and 'Open cart'"
    - "FaqSection preserves item 2 open by default (DEFAULT_OPEN_FAQ_ID) and toggles all 8 FAQs open/collapsed when clicking 'View all FAQs' / 'Collapse all FAQs'; Hero '+' chip shows temporary Added feedback matching ProductCard"
  artifacts:
    - "src/components/CartDrawer.tsx"
    - "src/components/CoaModal.tsx"
    - "src/components/AccountModal.tsx"
    - "src/App.tsx wiring CartDrawer, CoaModal, AccountModal, Header live search, Hero feedback, BestSellers bundle banner, and FaqSection expand-all state"
  key_links:
    - "CartDrawer imports calculateBundleDiscount, BUNDLE_TIERS, and BRAND_CONFIG instead of duplicating pricing or brand literals"
    - "App.tsx manages single source of truth for cartItems, activeBundleTier, openFaqIds, isCartOpen, isCoaOpen, and isAccountOpen"
    - "Zero NexPept strings or external figma.com/api/mcp/asset URLs appear in any new or edited file"
---

# Plan 3.1: Storefront Interactivity (Cart Drawer, Search Dropdown, COA & Account Modals, Bundle & FAQ Wiring)

## Objective
Build the missing interactive storefront overlay components (`CartDrawer`, `CoaModal`, `AccountModal`) and wire complete interactive behaviors across `App.tsx`, `Header`, `HeroSection`, `BestSellersSection`, and `FaqSection` so every button, search input, cart control, bundle CTA, COA lookup, and FAQ control on the landing page performs real client-side state transitions while preserving initial `1440px` layout geometry and white-label (`BRAND_CONFIG` / `YOUR LOGO`) integrity.

## Context
Load these files for context:
- .gsd/SPEC.md
- .gsd/phases/3/RESEARCH.md
- src/data/brand.ts
- src/data/catalog.ts
- src/App.tsx
- src/components/Button.tsx
- src/components/VialImage.tsx
- src/components/sections/Header.tsx
- src/components/sections/HeroSection.tsx
- src/components/sections/BestSellersSection.tsx
- src/components/sections/FaqSection.tsx

## Tasks

<task type="auto">
  <name>Build interactive CartDrawer with quantity controls, 3+/5+/10+ bundle discount tiers, and $250 CAD shipping tracker</name>
  <files>
    src/components/CartDrawer.tsx
  </files>
  <action>
    Create `src/components/CartDrawer.tsx` matching the clinical white/deep-navy/purple design tokens (`#ffffff`, `#fbfaff`, `#061a3f`, `#0b1b3a`, `#51607a`, `#5c0ac0`, `#ece0fa`, `#12b76a`).

    Steps:
    1. Define and export `CartDrawerProps`: `isOpen: boolean`, `onClose: () => void`, `items: CartItem[]`, `onUpdateQuantity: (productId: string, delta: number) => void`, `onRemoveItem: (productId: string) => void`, `onClearCart: () => void`, and optional `onBrowseCatalogue?: () => void`. Return `null` when `!isOpen`, and attach a `keydown` Escape listener in `useEffect` when open so pressing `Escape` closes the drawer cleanly.
    2. Compute order pricing using `calculateBundleDiscount` and `BUNDLE_TIERS` from `../data/catalog`:
       - `totalVials = items.reduce((sum, item) => sum + item.quantity, 0)`
       - `subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)`
       - `discountRate = calculateBundleDiscount(totalVials)` (`0.05` at 3+, `0.10` at 5+, `0.20` at 10+)
       - `discountAmount = subtotal * discountRate`
       - `discountedSubtotal = subtotal - discountAmount`
       - Free tracked shipping threshold is `$250` CAD (`const qualifiesForFreeShipping = discountedSubtotal >= 250; const remainingForFreeShipping = Math.max(0, 250 - discountedSubtotal); const estimatedShipping = totalVials === 0 ? 0 : qualifiesForFreeShipping ? 0 : 18; const orderTotal = discountedSubtotal + estimatedShipping;`).
       - Find next tier in `BUNDLE_TIERS` (`totalVials < tier.minVials`) and display a crisp bundle tier progress card (e.g., at 2 vials: `"Add 1 more vial for 5% off (3+ vials)"`; at 3-4: `"5% bundle discount active — add N more for 10% off"`; at 5-9: `"10% bundle discount active — add N more for 20% off"`; at 10+: `"20% maximum bundle discount active"`) plus a `$250 CAD` free tracked Xpresspost shipping progress bar.
    3. Render backdrop (`fixed inset-0 z-50 bg-[#061a3f]/40 backdrop-blur-[2px]`) and right slide-over panel (`role="dialog" aria-modal="true" aria-label="Research cart"`, `w-full max-w-[440px] h-full bg-white border-l border-[#ece0fa] flex flex-col`).
    4. Render each cart line item with a compact `56x56` `<VialImage size="bundle" />` preview tile, `item.product.name`, `item.product.subtitle`, unit price, `-` and `+` quantity controls (`aria-label={`Decrease quantity of ${item.product.name}`}` / `Increase quantity`), line total, and `Remove` action. Show an empty-cart view with a `"Browse catalogue"` `<Button>` if `items.length === 0`.
    5. Add a `"Proceed to sample checkout"` `<Button variant="dark" shape="pill" fullWidth>` that triggers a local `checkoutSubmitted` confirmation summary displaying demo order ID `${BRAND_CONFIG.lotPrefix}-ORD-2026`, applied bundle savings, shipping status, and `BRAND_CONFIG.supportEmail` (reset `checkoutSubmitted` whenever `items` changes or `"Continue browsing"` / `"Clear cart"` is clicked).

    AVOID: Duplicating discount thresholds inline (e.g., writing `total >= 10 ? 0.2 : ...`) because `src/data/catalog.ts` already exports `calculateBundleDiscount` and `BUNDLE_TIERS` as the single source of truth. Also AVOID any fixed widths exceeding `100vw` (`max-w-[440px] w-full` keeps mobile `375px` clean) or hardcoded `NexPept` strings / external URLs.
    USE: `BRAND_CONFIG`, `VialImage`, `Button`, `calculateBundleDiscount`, `BUNDLE_TIERS`, and local icons (`/assets/icons/bag-header.svg`, `/assets/icons/truck-trust.svg`, `/assets/icons/check-coa.svg`).
  </action>
  <verify>
    npx.cmd tsc --noEmit
  </verify>
  <done>
    `src/components/CartDrawer.tsx` compiles cleanly with zero TypeScript errors, exports `CartDrawer`, calculates 0%/5%/10%/20% bundle discounts via `calculateBundleDiscount`, tracks $250 CAD free shipping, and supports quantity adjustments, removal, clearing, and demo checkout confirmation.
  </done>
</task>

<task type="auto">
  <name>Build interactive CoaModal and AccountModal using catalog and BRAND_CONFIG</name>
  <files>
    src/components/CoaModal.tsx
    src/components/AccountModal.tsx
  </files>
  <action>
    Create `src/components/CoaModal.tsx` and `src/components/AccountModal.tsx` with accessible dialog semantics (`role="dialog"`, `aria-modal="true"`, Escape key + backdrop dismissal) and mobile-friendly sizing (`max-w-[780px] w-full max-h-[90vh] overflow-y-auto` / `max-w-[480px] w-full`).

    Steps:
    1. In `src/components/CoaModal.tsx`:
       - Accept `{ isOpen, onClose, onAddToCart }: { isOpen: boolean; onClose: () => void; onAddToCart?: (product: Product) => void }`.
       - Initialize `selectedProductId` to `'retatrutide-10mg'` (matching `COA_DOCUMENT`) and `filterQuery` to `''`.
       - Derive per-product lot metadata cleanly from `PRODUCTS` and `BRAND_CONFIG.lotPrefix` (preserving exact `Lot ${BRAND_CONFIG.lotPrefix}-RETA-02 · Sep 26, 2026` for `'retatrutide-10mg'` and generating consistent deterministic lot labels `${BRAND_CONFIG.lotPrefix}-${code}-02 · Sep 2026` for every other product).
       - Render a compound search input + scrollable compound selector pills/list on the left/top and the detailed Certificate of Analysis card on the right/bottom (Purity `HPLC-UV` = `selectedProduct.purity`, Identity `Mass spec` = `Confirmed`, Endotoxin `USP <85>` = `Pass`, Heavy metals `USP <233>` = `Pass`, `Passed` badge using `/assets/icons/check-coa.svg`, and `/assets/icons/doc-coa.svg` verification footer).
       - Provide an `"Add to cart"` `<Button>` (if `onAddToCart` passed) showing immediate `"Added"` feedback and a `"Contact lab team"` `mailto:${BRAND_CONFIG.supportEmail}` link.
    2. In `src/components/AccountModal.tsx`:
       - Accept `{ isOpen, onClose, cartCount, onOpenCart }: { isOpen: boolean; onClose: () => void; cartCount: number; onOpenCart: () => void }`.
       - Display `${BRAND_CONFIG.brandName} Researcher Account`, active cart badge summary (`{cartCount} vials in cart` + `"View cart"` button), and bundle discount tiers overview (`3+ vials: 5% off`, `5+ vials: 10% off`, `10+ vials: 20% off`).
       - Include an Order Status Lookup mini-form (`Order ID` input e.g. `YB-1042` + `Email` input) with client-side validation (`orderId.trim()` and email regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) displaying either inline validation error or demo dispatch lookup result (`Canada Post Xpresspost · Tracked Ontario dispatch`), plus direct `BRAND_CONFIG.supportEmail` and `BRAND_CONFIG.domain` info.

    AVOID: Putting real auth/login claims or any `NexPept` / `figma.com/api/mcp/asset` literals in either modal. Also AVOID fixed desktop-only widths (`w-[660px]`) inside modals so they fit `375px` mobile viewports cleanly.
    USE: `PRODUCTS`, `COA_DOCUMENT`, `BUNDLE_TIERS` from `../data/catalog`, `BRAND_CONFIG` from `../data/brand`, and `Button` from `./Button`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
  </verify>
  <done>
    Both `src/components/CoaModal.tsx` and `src/components/AccountModal.tsx` compile cleanly, support Escape/backdrop closing, filter/inspect all 17 catalog COAs, and run client-side order lookup validation using `BRAND_CONFIG`.
  </done>
</task>

<task type="auto">
  <name>Wire CartDrawer, CoaModal, AccountModal, Header live search dropdown, Hero feedback, BestSellers bundle banner, and FAQ expand-all in App.tsx</name>
  <files>
    src/components/sections/Header.tsx
    src/components/sections/HeroSection.tsx
    src/components/sections/BestSellersSection.tsx
    src/components/sections/FaqSection.tsx
    src/App.tsx
  </files>
  <action>
    Update the 4 interactive section components and wire all state cleanly in `src/App.tsx`.

    Steps:
    1. In `src/components/sections/Header.tsx`:
       - Extend `HeaderProps` with optional `onAddToCart?: (product: Product) => void` and `onSelectSearchResult?: (product: Product) => void`.
       - Import `PRODUCTS` and `type Product` from `../../data/catalog`.
       - Wrap the search bar in a `relative` container with `ref={searchContainerRef}` and track `isSearchFocused` local state; close on `Escape` or outside `mousedown` via `useEffect`.
       - When `searchQuery.trim().length > 0`, render a crisp `"Clear search"` (`×`) button inside the search bar (`aria-label="Clear search"`) that calls `onSearchChange('')`.
       - When `isSearchFocused && searchQuery.trim().length > 0`, render a live results popover (`role="listbox" aria-label="Matching compounds"`, `absolute left-0 right-0 top-[calc(100%+8px)] z-40 rounded-[16px] bg-white border border-[#ece0fa] p-2 max-h-[360px] overflow-y-auto`, shadow `var(--shadow-float)`):
         - Filter `PRODUCTS` across `name`, `category`, `subtitle`, `slug`, `dosage`, showing up to 6 results.
         - Each result lets the user click the compound info (`onSelectSearchResult?.(product)` or `onSearchChange(product.name)`, close dropdown, smooth scroll to `#best-sellers`) OR click an inline `"+ Add"` button (`e.stopPropagation(); onAddToCart?.(product)`) with category/dosage/price metadata.
         - If 0 matches, display `"No compounds matched \"...\""` and a `"Reset"` button.
       - Preserve exact 1440px dimensions (`w-[360px] h-[48px]`) on the search pill and all 3 Header bands so initial render does not shift.
    2. In `src/components/sections/HeroSection.tsx`:
       - Add optional `isFeaturedAdded?: boolean` to `HeroSectionProps`.
       - Keep the featured chip `+` button `w-[52px] h-[52px] rounded-[14px]` exact, changing its background to `#12b76a` when `isFeaturedAdded` is true (with an accessible inline SVG checkmark or `"Added to cart"` status `aria-label` + compact `"Added"` badge next to price that doesn't alter chip height `h-[76px]`).
    3. In `src/components/sections/BestSellersSection.tsx`:
       - Extend `BestSellersSectionProps` with optional `activeBundleTier?: BundleTier | null`, `cartCount?: number`, `onDismissBundle?: () => void`, `onOpenCart?: () => void`.
       - When `activeBundleTier` is non-null, render a compact `#fbfaff` banner (`border border-[#c293fc] rounded-[14px] px-[20px] py-[14px] w-full max-w-[1200px]`) directly above the product grid showing:
         - Active tier label (`Building ${activeBundleTier.vialsLabel} bundle · ${activeBundleTier.discountLabel}`),
         - Progress against `activeBundleTier.minVials` using `cartCount ?? 0` (either `"Bundle discount unlocked!"` or `"Add N more vial(s) to unlock ${activeBundleTier.discountLabel}"`),
         - `"Open cart"` button (`onClick={onOpenCart}`) and `"Dismiss"` button (`onClick={onDismissBundle}`).
    4. In `src/components/sections/FaqSection.tsx`:
       - Change `openFaqId: string | null` to `openFaqIds: string[]` in `FaqSectionProps` (keep `onToggleFaq: (id: string) => void` and `onViewAllFaqs?: () => void`).
       - Derive `const isOpen = openFaqIds.includes(item.id)` per FAQ row and `const allExpanded = openFaqIds.length === FAQ_ITEMS.length` so the bottom button switches cleanly between `FAQ_SECTION.ctaLabel` (`"View all FAQs"`) and `"Collapse all FAQs"`.
    5. In `src/App.tsx`:
       - Add state: `isCartOpen` (`false`), `isCoaOpen` (`false`), `isAccountOpen` (`false`), `activeBundleTier` (`null`), and replace `openFaqId` with `openFaqIds` initialized to `[DEFAULT_OPEN_FAQ_ID]` (preserving FAQ item 2 open by default!).
       - Add `handleUpdateQuantity(productId, delta)` (decrementing below `1` removes item), `handleRemoveFromCart(productId)`, `handleClearCart()`, `handleToggleFaq(id)` (toggles `id` in `openFaqIds`), `handleToggleAllFaqs()` (sets all `FAQ_ITEMS.map(item => item.id)` if not all open, else `[]`), and update `handleStartBundle(tier)` to `setActiveBundleTier(tier); setActiveTab('All'); setSearchQuery(''); setShowAllProducts(false); scrollToSection('best-sellers');`.
       - Wire `onCartClick={() => setIsCartOpen(true)}`, `onAccountClick={() => setIsAccountOpen(true)}`, `onAddToCart={handleAddToCart}`, and `onSelectSearchResult` on `Header`; `isFeaturedAdded` on `HeroSection`; `activeBundleTier`, `cartCount`, `onDismissBundle`, `onOpenCart` on `BestSellersSection`; `onOpenCoa={() => setIsCoaOpen(true)}` on `CoaSection`; `openFaqIds` and `onViewAllFaqs={handleToggleAllFaqs}` on `FaqSection`.
       - Mount `<CartDrawer />`, `<CoaModal />`, and `<AccountModal />` cleanly inside root wrapper.

    AVOID: Triggering CartDrawer auto-open when clicking `Add to cart` if it interrupts browsing—keep the inline `Added` button confirmation + live `Cart (N)` counter update, and open `CartDrawer` when clicking `Cart (N)` or `"Open cart"` in the bundle/account UI. Also AVOID breaking initial `1440px` state (`Cart (2)`, FAQ item 2 open, 8 Best Sellers shown, zero banners/modals open on first load).
    USE: Existing helpers in `src/App.tsx` and `src/data/catalog.ts`.
  </action>
  <verify>
    npx.cmd tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npm.cmd run build
  </verify>
  <done>
    `npx.cmd tsc --noEmit` and `npm.cmd run build` exit 0 with zero errors; all interactive state handlers and modals (`CartDrawer`, `CoaModal`, `AccountModal`, live search dropdown, Hero `+` feedback, tier-aware bundle banner, FAQ expand/collapse-all) are fully wired in `src/App.tsx`.
  </done>
</task>

## Must-Haves
After all tasks complete, verify:
- [ ] `CartDrawer` opens from Header `Cart (N)`, adjusts quantities, removes/clears items, applies 5%/10%/20% bundle discounts at 3+/5+/10+ vials, tracks `$250 CAD` free shipping, and shows sample checkout confirmation
- [ ] `Header` displays live search dropdown results with quick `+ Add`, jump-to-product, and clear (`×`) button
- [ ] `CoaModal` opens from `CoaSection` `"Open the COA library"` and lets users search/inspect every compound's lot COA data
- [ ] `AccountModal` opens from `Header` `"Account"` and provides researcher order tracking lookup + bundle summary using `BRAND_CONFIG`
- [ ] `BundleSection` `"Start a bundle"` activates `activeBundleTier` banner in `BestSellersSection` showing cart progress toward that tier
- [ ] `FaqSection` `"View all FAQs"` expands/collapses all 8 FAQ items while keeping item 2 open initially
- [ ] `npx.cmd tsc --noEmit` and `npm.cmd run build` pass with zero errors and zero `NexPept` / `figma.com/api/mcp/asset` references

## Success Criteria
- [ ] All tasks verified passing
- [ ] Must-haves confirmed
- [ ] No regressions in TypeScript check or production build
