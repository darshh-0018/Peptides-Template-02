---
phase: 2
plan: 1
wave: 1
depends_on: []
gap_closure: false
files_modified:
  - src/data/brand.ts
  - src/data/catalog.ts
  - src/components/Button.tsx
  - src/components/ProductCard.tsx
autonomous: true

must_haves:
  truths:
    - "src/data/brand.ts exports centralized BRAND_CONFIG with Figma-aligned copyrightText ('© 2026 Your Brand · yourbrand.com is our only website.') and zero NexPept references"
    - "src/data/catalog.ts matches Figma node 23:3351 copy, 8 featured Best Sellers SKUs/prices, Hero GLP-1 (S) 10mg $80.00 chip, tab labels (Secretagogue, Dermal), category card counts, COA lot data (Lot YB-RETA-02, 99.63%), Stats, Bundle tiers, 8 FAQ items, and Footer columns/payment chips while retaining extra catalog items for category/search filtering"
    - "src/components/Button.tsx supports exact Figma pill CTAs (rounded-[999px] px-[26px] py-[16px] gap-[10px] border-[1.5px]) alongside compact card action buttons (h-[44px] rounded-[10px] text-[14px])"
    - "src/components/ProductCard.tsx matches Figma Card / Product / 2 · Clinical White (borderless #fbfaff 300px VialImage tile, gap-[12px], 18px font-bold name & price, 44px rounded-[10px] Add to cart button)"
  artifacts:
    - "src/data/brand.ts with composed centralized white-label BRAND_CONFIG"
    - "src/data/catalog.ts aligned to Figma node 23:3351 copy and Best Sellers catalog"
    - "src/components/Button.tsx with pill shape support and 1.5px secondary/outline-lilac borders"
    - "src/components/ProductCard.tsx matching Figma product card geometry and VialImage composition"
  key_links:
    - "src/data/catalog.ts derives COA lot prefix, FAQ contact email, FAQ brand name, Footer email, and copyright from BRAND_CONFIG"
    - "src/components/ProductCard.tsx composes VialImage size='card' and Button variant='dark' size='card'"
---

# Plan 2.1: Phase 1 Delta Alignment (Brand Config, Catalog Copy, Button & ProductCard)

## Objective
Resolve the Phase 1-to-Figma `23:3351` deltas documented in `.gsd/phases/2/RESEARCH.md` across `src/data/brand.ts`, `src/data/catalog.ts`, `src/components/Button.tsx`, and `src/components/ProductCard.tsx` before building the 11 full-page section components.

## Context
Load these files for context:
- `.gsd/SPEC.md`
- `.gsd/phases/2/RESEARCH.md`
- `src/data/brand.ts`
- `src/data/catalog.ts`
- `src/components/Button.tsx`
- `src/components/ProductCard.tsx`

## Tasks

<task type="auto">
  <name>Align centralized brand config and catalog copy/SKUs with Figma node 23:3351</name>
  <files>
    src/data/brand.ts
    src/data/catalog.ts
  </files>
  <action>
    Update `src/data/brand.ts` and `src/data/catalog.ts` so every section heading, subcopy, nav label, tab name, product SKU/price, COA field, stat, bundle tier, FAQ question/answer, footer column link, compliance text, and payment chip matches Figma node `23:3351` verbatim while routing all brand/contact/lot strings through `BRAND_CONFIG`.

    Steps:
    1. In `src/data/brand.ts`, compose `BRAND_CONFIG` from `BRAND_NAME = 'Your Brand'` and `BRAND_DOMAIN = 'yourbrand.com'`, keeping `logoText: 'YOUR LOGO'`, `supportEmail: 'support@yourbrand.com'`, `lotPrefix: 'YB'`, `vialImage: '/assets/images/vial-unlabeled.png'`, `siteTitle: 'Your Brand — Lab-Verified Research Peptides'`, and updating `copyrightText` to `'© 2026 Your Brand · yourbrand.com is our only website.'` (built from `BRAND_NAME` and `BRAND_DOMAIN`).
    2. In `src/data/catalog.ts`, update `BestSellerTab` to `'All' | 'Metabolic' | 'Cellular' | 'Secretagogue' | 'Neuro' | 'Dermal' | 'Blends'` (and allow `Product['category']` / `NavLink['tabFilter']` to also support `'Lab supplies'` for category navigation filtering).
    3. Update `UTILITY_MESSAGES` (`'99%+ purity, third-party tested'`, `'Free tracked shipping over $250 CAD'`), `UTILITY_LINKS` (`'Track order'`, `'FAQ'`, `'Contact'`), and `CATEGORY_NAV_LINKS` (`'Metabolic'`, `'Cellular'`, `'Dermal'`, `'Secretagogue'`, `'Neuro'`, `'Blends'`, `'Lab supplies'`, `'COA Library'` highlighted, `'Bundles'`).
    4. Replace the first 8 entries in `PRODUCTS` (so `BEST_SELLERS = PRODUCTS.slice(0, 8)`) with the exact 8 Figma Best Sellers in exact order:
       - `retatrutide-50mg`: `Retatrutide`, `Metabolic`, `'METABOLIC'`, `'50mg · $5.80/mg'`, `290` (`$290.00`)
       - `cjc-1295-ipamorelin`: `CJC-1295 + Ipamorelin`, `Secretagogue`, `'SECRETAGOGUE'`, `'5mg / 5mg blend'`, `75` (`$75.00`)
       - `glp-1-s-10mg`: `GLP-1 (S)`, `Metabolic`, `'METABOLIC'`, `'10mg · $8.00/mg'`, `80` (`$80.00`)
       - `ss-31-10mg`: `SS-31`, `Cellular`, `'CELLULAR'`, `'10mg · $7.00/mg'`, `70` (`$70.00`)
       - `thymosin-alpha-1`: `Thymosin Alpha-1`, `Cellular`, `'CELLULAR'`, `'5mg · $12.00/mg'`, `59.99` (`$59.99`)
       - `cagrilintide-10mg`: `Cagrilintide`, `Metabolic`, `'METABOLIC'`, `'10mg · $9.50/mg'`, `95` (`$95.00`)
       - `semax-selank-10mg`: `Semax / Selank`, `Neuro`, `'NEURO'`, `'10mg / 10mg blend'`, `80` (`$80.00`)
       - `5-amino-1mq-50mg`: `5-Amino-1MQ`, `Metabolic`, `'METABOLIC'`, `'50mg · $4.00/mg'`, `199.99` (`$199.99`)
       Retain additional catalog entries after index 7 (`bpc-157-10mg`, `retatrutide-10mg`, `ghk-cu-50mg`, `snap-8-10mg`, `bpc-tb500-blend`, `glow-blend-70mg`, `ipamorelin-10mg`, `dsip-5mg`, and a `bacteriostatic-water-30ml` `Lab supplies` item) using `BRAND_CONFIG.vialImage` so searching `"BPC-157"` and filtering `Dermal` / `Blends` / `Lab supplies` work with real products.
    5. Update `HERO_DATA` to match Figma verbatim:
       - `badgeText: 'Lab-tested in Canada · every lot tracked'`
       - `headlineHighlight: 'Lab-verified'`
       - `headlineRemainder: ' peptides. Shipped across Canada.'`
       - `subcopy: '52 research compounds, each with a published certificate of analysis. Order before 2 PM EST and it ships the same day by Canada Post Xpresspost.'`
       - `primaryCtaLabel: 'Browse catalogue'`, `secondaryCtaLabel: 'View COA library'`
       - `ratingSubtext: '5.0 from verified researchers'`
       - `purityCard: { icon: '/assets/icons/check-hero.svg', title: 'HPLC 99.63%', subtitle: 'Independent lab' }`
       - `dispatchCard: { icon: '/assets/icons/clock-hero.svg', title: 'Ships today', subtitle: 'Order before 2 PM EST' }`
       - `featuredProduct: getProductById('glp-1-s-10mg')`
       - `featuredChipTitle: 'GLP-1 (S) · 10mg'`, `featuredChipSubtext: 'Lot-tracked · COA published'`
    6. Align `TRUST_PILLARS` (`Third-party tested` / `HPLC and MS on every lot`, `COA published` / `Read it before you order`, `Same-day dispatch` / `Order before 2 PM EST`, `Free tracked shipping` / `On orders over $250 CAD`), `RESEARCH_CATEGORIES_SECTION` (`'Browse by research area'`, `'Every category lists the lot data for each compound.'`), `RESEARCH_CATEGORIES` (`14 products`, `9 products`, `8 products`, `8 products`, `4 products`, `5 products`, `'Dermal Research'`, `'Geroscience & Blends'`, `'Shop now'`), `QUALITY_SECTION` & `QUALITY_STEPS` (exact 5 Figma steps), `COA_SECTION` & `COA_DOCUMENT` (`'PUBLISHED, NOT ON REQUEST'`, `'The certificate is on the product page.'`, `'Check purity, identity and safety screens for the exact lot before you order. Older lots stay online too.'`, `'Open the COA library'`, `` `Retatrutide 10mg  ·  Lot ${BRAND_CONFIG.lotPrefix}-RETA-02  ·  Sep 26, 2026` ``, `99.63%`, `Mass spec`, `USP <85>`, `USP <233>`, `'Independent third-party laboratory · full PDF in the COA library'`), `STATS_ITEMS` (`52`/`100%`/`2 PM`/`5.0 / 5` exact labels), `BUNDLE_SECTION` & `BUNDLE_TIERS` (`'Mix any compounds. The discount is applied automatically at checkout.'`, `'Applied to every vial in the cart. Free tracked shipping over $250 CAD.'`, `'Start a bundle'`, `BEST VALUE`), `FAQ_SECTION` & 8 `FAQ_ITEMS` (`'HELP CENTRE'`, `` `Everything about ordering, shipping and lab testing at ${BRAND_CONFIG.brandName}.` ``, `'Didn’t find it?'`, item 2 `'What is the return policy?'` open by default referencing `${BRAND_CONFIG.supportEmail}`), `FOOTER_NEWSLETTER`, `FOOTER_BRAND`, `FOOTER_COLUMNS` (`SHOP`, `SUPPORT`, `COMPANY` exact labels), `COMPLIANCE_BAR`, `PAYMENT_CHIPS` (`['Visa', 'Mastercard', 'Interac e-Transfer', 'Crypto']`), and `INITIAL_CART_ITEMS` (`glp-1-s-10mg` + `bpc-157-10mg`, total 2 items).

    AVOID: Leaving any `'NexPept'`, `'nexpept.is'`, `'NP-'`, or `'figma.com/api/mcp/asset'` strings anywhere in `brand.ts` or `catalog.ts` because Phase 2 enforces strict white-label asset/copy isolation.
    USE: Centralized `${BRAND_CONFIG.brandName}`, `${BRAND_CONFIG.supportEmail}`, `${BRAND_CONFIG.lotPrefix}`, `${BRAND_CONFIG.domain}`, and `BRAND_CONFIG.vialImage` interpolations.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    $hits = Select-String -Path "src\data\brand.ts","src\data\catalog.ts" -Pattern "nexpept|figma\.com|NP-" -CaseSensitive:$false
    if ($hits) { $hits; exit 1 }
  </verify>
  <done>
    TypeScript compilation passes with exit code 0, Select-String returns 0 forbidden matches, and `BEST_SELLERS` contains the exact 8 Figma node 23:3351 SKUs in order while `PRODUCTS` retains extended category/search compounds.
  </done>
</task>

<task type="auto">
  <name>Update Button pill/card geometry and ProductCard Figma Clinical White layout</name>
  <files>
    src/components/Button.tsx
    src/components/ProductCard.tsx
  </files>
  <action>
    Update `src/components/Button.tsx` and `src/components/ProductCard.tsx` to match the exact Figma node `23:3351` dimensions, border weights, radii, and typography while preserving existing prop compatibility.

    Steps:
    1. In `src/components/Button.tsx`:
       - Keep existing `variant` (`'dark' | 'primary' | 'secondary' | 'outline-lilac' | 'white' | 'subscribe'`), `size` (`'sm' | 'md' | 'lg'`), `fullWidth`, `iconSrc`, `iconAlt`, `iconPosition`, `href`, and polymorphic `<a />` / `<button />` behavior.
       - Add `shape?: 'rounded' | 'pill' | 'card'` (default `'rounded'` for backward compatibility; `'pill'` applies `rounded-[999px] px-[26px] py-[16px] gap-[10px] text-[15px] font-bold leading-[1.2]`; `'card'` applies `h-[44px] px-[18px] rounded-[10px] gap-[8px] text-[14px] font-bold leading-[1.2]`).
       - Update `VARIANT_CLASSES` border weight on `secondary` (`border-[1.5px] border-[#d6e4f5]`) and `outline-lilac` (`border-[1.5px] border-[#ece0fa]`) to match Figma's `1.5px` stroke width, and use CSS shadow variable `shadow-[var(--shadow-subscribe)]` / inline style on `subscribe` and `primary` so `drop-shadow` / `box-shadow` matches `src/index.css`.
    2. In `src/components/ProductCard.tsx`:
       - Update root `<article>` to `flex flex-col gap-[12px] items-start w-full`.
       - Update image tile to `bg-[#fbfaff] h-[300px] overflow-hidden relative rounded-[16px] w-full flex items-center justify-center` — remove `border border-[#ece0fa]` because Figma `Card / Product / 2 · Clinical White` uses a borderless `#fbfaff` tile.
       - Keep `<VialImage size="card" alt={product.name} />` centered inside the tile (omit `w-full h-full` override so `VialImage` preserves its `285×300` container-query proportions).
       - Render category kicker directly as `<p className="text-label-caps text-[#5c0ac0] whitespace-nowrap">{product.categoryLabel}</p>`.
       - Render product title as `<h3 className="text-[18px] font-bold leading-[1.25] tracking-[-0.09px] text-[#061a3f] w-full truncate">{product.name}</h3>`.
       - Render details row (`flex items-center justify-between w-full whitespace-nowrap`): left subtitle `<span className="text-body-s text-[#51607a]">{product.subtitle}</span>`, right price `<span className="text-[18px] font-bold leading-[1.25] tracking-[-0.09px] text-[#061a3f]">${product.price.toFixed(2)}</span>`.
       - Render `<Button variant="dark" shape="card" fullWidth iconSrc="/assets/icons/bag-card.svg" iconPosition="left" onClick={() => onAddToCart(product)}>{isRecentlyAdded ? 'Added' : 'Add to cart'}</Button>`.

    AVOID: Adding a border on the ProductCard `#fbfaff` tile or keeping `rounded-[12px]` on section CTA buttons because Figma `23:3351` uses borderless `#fbfaff` product tiles and `rounded-[999px]` pill section CTAs.
    USE: `Button`'s `shape="pill"` for section CTAs and `shape="card"` for `ProductCard` `Add to cart` buttons.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    npm.cmd run build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  </verify>
  <done>
    `npx.cmd tsc --noEmit` and `npm.cmd run build` exit 0 with `Button` supporting `'pill'` and `'card'` shapes and `ProductCard` rendering borderless `#fbfaff` tiles with exact `18px` bold typography and `44px` button height.
  </done>
</task>

## Must-Haves
After all tasks complete, verify:
- [ ] `src/data/brand.ts` and `src/data/catalog.ts` match Figma node `23:3351` copy and white-label `BRAND_CONFIG` substitutions with zero NexPept or Figma URL references
- [ ] `src/components/Button.tsx` supports `shape="pill"` (`rounded-[999px] px-[26px] py-[16px]`) and `border-[1.5px]` strokes
- [ ] `src/components/ProductCard.tsx` matches Figma `Card / Product / 2 · Clinical White` geometry and uses `<VialImage size="card">`
- [ ] `npx.cmd tsc --noEmit` and `npm.cmd run build` succeed with zero errors

## Success Criteria
- [ ] All tasks verified passing
- [ ] Must-haves confirmed
- [ ] Zero TypeScript or Vite build errors
