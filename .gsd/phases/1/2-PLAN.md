---
phase: 1
plan: 2
wave: 2
depends_on: ["1-PLAN.md"]
gap_closure: false
files_modified:
  - src/index.css
  - src/data/brand.ts
  - src/data/catalog.ts
  - src/components/BrandLogo.tsx
  - src/components/VialImage.tsx
  - src/components/Button.tsx
  - src/components/ProductCard.tsx
  - src/App.tsx
autonomous: true

must_haves:
  truths:
    - "src/index.css defines all exact Figma colour variables, gradients, shadows, Archivo font family, and 12 typography scale classes"
    - "src/data/brand.ts exports centralized white-label BRAND_CONFIG (YOUR LOGO, Your Brand, support@yourbrand.com, yourbrand.com, YB lot prefix) with zero NexPept references"
    - "BrandLogo renders crisp YOUR LOGO header (132x62.5) and footer (200x94.7) wordmark variants without external logo SVGs"
    - "VialImage renders /assets/images/vial-unlabeled.png with YOUR LOGO centered cleanly on the white bottle label and scales proportionally across hero, card, category, and bundle sizes"
    - "src/data/catalog.ts exports strict TypeScript types and full storefront datasets wired to BRAND_CONFIG, /assets/images/vial-unlabeled.png, and the 33 local /assets/icons/*.svg files"
    - "Button, ProductCard, and App.tsx wire all Phase 1 primitives cleanly with zero TypeScript errors, zero NexPept strings, and zero figma.com/api/mcp/asset URLs"
  artifacts:
    - "src/index.css with Tailwind v4 @theme tokens, custom properties, shadows, gradients, and .text-* typography classes"
    - "src/data/brand.ts with centralized white-label BRAND_CONFIG"
    - "src/components/BrandLogo.tsx implementing header and footer YOUR LOGO wordmark/badge variants"
    - "src/components/VialImage.tsx rendering vial-unlabeled.png with centered proportional YOUR LOGO bottle label overlay"
    - "src/data/catalog.ts with typed domain models, verbatim Figma copy with brand substitutions, and calculateBundleDiscount"
    - "src/components/Button.tsx implementing dark, primary, secondary, outline-lilac, white, and subscribe variants"
    - "src/components/ProductCard.tsx pairing VialImage and Button in the Figma Best Sellers card layout"
    - "src/App.tsx wired as a Phase 1 primitive verification harness"
  key_links:
    - "src/data/catalog.ts imports BRAND_CONFIG from src/data/brand.ts for FAQ, COA lot prefix, and brand/contact copy"
    - "BrandLogo.tsx and VialImage.tsx consume BRAND_CONFIG from src/data/brand.ts"
    - "ProductCard.tsx composes VialImage, Button, and Product type from src/data/catalog.ts"
    - "App.tsx renders BrandLogo, VialImage (all 4 sizes), Button variants, and ProductCard with BEST_SELLERS"
---

# Plan 1.2: Design Tokens, White-Label Brand Primitives & Catalog Data

## Objective
Establish the clinical-white design system in `src/index.css`, centralize white-label brand config in `src/data/brand.ts`, implement `BrandLogo`, `VialImage` (overlaying `"YOUR LOGO"` centered on `vial-unlabeled.png`), `Button`, and `ProductCard` primitives, and populate complete typed storefront datasets in `src/data/catalog.ts` matching Figma file `0mJkVqHJAox65oo2b4ycVG` node `23:3351` (`Landing 2 · Clinical White`).

## Context
Load these files for context:
- `.gsd/SPEC.md`
- `.gsd/phases/1/RESEARCH.md`
- `.gsd/phases/1/figma-reference.png`
- `src/index.css`
- `src/App.tsx`

## Tasks

<task type="auto">
  <name>Implement Figma design tokens, centralized brand config, BrandLogo, and VialImage primitives</name>
  <files>
    src/index.css
    src/data/brand.ts
    src/components/BrandLogo.tsx
    src/components/VialImage.tsx
  </files>
  <action>
    Establish exact Figma tokens/typography in `src/index.css`, centralized white-label brand config in `src/data/brand.ts`, and reusable `BrandLogo` and `VialImage` primitives.

    Steps:
    1. Update `src/index.css`:
       - Keep `@import "tailwindcss";` at the top and define `@theme` mapping `--font-sans: 'Archivo', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;` plus all Figma color tokens (`--color-navy: #061a3f`, `--color-ink: #0b1b3a`, `--color-muted: #51607a`, `--color-line: #d6e4f5`, `--color-success: #12b76a`, `--color-purple: #5c0ac0`, `--color-purple-deep: #2e075e`, `--color-surface-tint: #fbfaff`, `--color-lilac-light: #ece0fa`, `--color-lilac-mid: #cdb6ea`, `--color-lilac-strong: #c293fc`, `--color-lilac-border: #e1c8fe`, `--color-compliance-bg: #e9e5fd`, `--color-coa-pill: #f1f1f3`, `--color-purity-pill: #e7f8ef`).
       - Define `:root` custom properties (`--colour-navy`, `--colour-ink`, `--colour-muted`, `--colour-white`, `--colour-line`, `--colour-success`, `--gradient-primary-btn`, `--gradient-subscribe-btn`, `--shadow-float`, `--shadow-coa`, `--shadow-bundle-best`, `--shadow-subscribe`, `--shadow-primary-btn`) from `.gsd/phases/1/RESEARCH.md` lines 44-71.
       - Set `html { scroll-behavior: smooth; }` and `body { font-family: var(--font-sans); background-color: var(--colour-white); color: var(--colour-ink); -webkit-font-smoothing: antialiased; margin: 0; }`.
       - Define all 12 exact typography scale utility classes (`text-display-l`, `text-heading-h1`, `text-heading-h2`, `text-stat-number`, `text-heading-h4`, `text-ui-price`, `text-body-l`, `text-body-m`, `text-body-s`, `text-ui-nav`, `text-ui-button`, `text-label-caps`) from `.gsd/phases/1/RESEARCH.md` lines 73-87.
    2. Create `src/data/brand.ts` exporting `BrandConfig` and `BRAND_CONFIG`:
       - `brandName: 'Your Brand'`
       - `logoText: 'YOUR LOGO'`
       - `domain: 'yourbrand.com'`
       - `supportEmail: 'support@yourbrand.com'`
       - `lotPrefix: 'YB'`
       - `vialImage: '/assets/images/vial-unlabeled.png'`
       - `siteTitle: 'Your Brand — Lab-Verified Research Peptides'`
       - `copyrightText: '© 2026 Your Brand. All rights reserved.'`
    3. Create `src/components/BrandLogo.tsx`:
       - Props: `variant?: 'header' | 'footer'`, `className?: string`.
       - Renders `BRAND_CONFIG.logoText` (`"YOUR LOGO"`) as a crisp clinical wordmark/badge styled in `#061a3f` (`--colour-navy`) and `#5c0ac0` (`--colour-purple`) with `Archivo` ExtraBold typography, fitting the Header (`w-[132px] h-[62.5px]`) and Footer (`w-[200px] h-[94.7px]`) slots cleanly without relying on any external logo SVG file.
    4. Measure `public/assets/images/vial-unlabeled.png` exact pixel dimensions and white-label bounding box via Node (`fs` + built-in `zlib` PNG IHDR/IDAT scan) before coding `src/components/VialImage.tsx`. Create `src/components/VialImage.tsx`:
       - Props: `size?: 'hero' | 'card' | 'category' | 'bundle'`, `alt?: string`, `className?: string`.
       - Render `/assets/images/vial-unlabeled.png` inside an aspect-ratio-locked `relative` inner wrapper (`style={{ aspectRatio: '<exact W>/<exact H>', containerType: 'inline-size' }}`) sized cleanly for `'hero'` (`520×520`), `'card'` (`285×300` tile), `'category'` (`122×122`), and `'bundle'` (`110×110` inside `44×110` clipped strip) so the glass vial fills its visual slot cleanly.
       - Overlay `<span>{BRAND_CONFIG.logoText}</span>` centered strictly inside the measured white matte label coordinates (`top%`, `left%`, `width%`, `height%`) using `cqw`-scaled uppercase `Archivo` ExtraBold typography (`#061a3f`, with optional subtle `#5c0ac0` hairline accent) so `"YOUR LOGO"` never overflows the white label edge at `110×110` or `122×122` and stays razor-sharp at `520×520`.

    AVOID: Adding global `svg { width: 100%; height: 100%; }` CSS resets that distort intrinsic `/assets/icons/*.svg` dimensions.
    AVOID: Positioning the `"YOUR LOGO"` overlay relative to an outer non-aspect-locked container because horizontal/vertical padding in `vial-unlabeled.png` will misalign the text off the bottle label across sizes.
    AVOID: Hardcoding `"NexPept"` or referencing `logo-header.svg` / `logo-footer.svg`.
    USE: Centralized `BRAND_CONFIG` and exact PNG aspect-locked coordinates with `cqw` font scaling.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    npm.cmd run build
    node -e "const fs=require('fs'); const files=['src/index.css','src/data/brand.ts','src/components/BrandLogo.tsx','src/components/VialImage.tsx']; for(const f of files){const c=fs.readFileSync(f,'utf8'); if(/nexpept/i.test(c)||c.includes('figma.com/api/mcp/asset')){console.error('Disallowed ref in',f);process.exit(1);}} const css=fs.readFileSync('src/index.css','utf8'); const classes=['text-display-l','text-heading-h1','text-heading-h2','text-stat-number','text-heading-h4','text-ui-price','text-body-l','text-body-m','text-body-s','text-ui-nav','text-ui-button','text-label-caps']; for(const cls of classes){if(!css.includes(cls)){console.error('Missing CSS class:',cls);process.exit(1);}} const brand=fs.readFileSync('src/data/brand.ts','utf8'); for(const k of ['YOUR LOGO','yourbrand.com','support@yourbrand.com']){if(!brand.includes(k)){console.error('Missing brand config:',k);process.exit(1);}} const logo=fs.readFileSync('src/components/BrandLogo.tsx','utf8'); if(!logo.includes('header')||!logo.includes('footer')){console.error('BrandLogo missing variants');process.exit(1);} const vial=fs.readFileSync('src/components/VialImage.tsx','utf8'); for(const sz of ['hero','card','category','bundle']){if(!vial.includes(sz)){console.error('VialImage missing size:',sz);process.exit(1);}} console.log('Brand primitives and tokens verified');"
  </verify>
  <done>
    `src/index.css`, `src/data/brand.ts`, `src/components/BrandLogo.tsx`, and `src/components/VialImage.tsx` compile cleanly, contain zero NexPept/Figma URL references, and `VialImage` locks `"YOUR LOGO"` strictly inside the white bottle label bounds across all 4 sizes.
  </done>
</task>

<task type="auto">
  <name>Author white-label storefront types and complete catalog datasets in src/data/catalog.ts</name>
  <files>
    src/data/catalog.ts
  </files>
  <action>
    Author `src/data/catalog.ts` exporting strict TypeScript domain types and the complete structured dataset for every section of Figma node `23:3351` (`Landing 2 · Clinical White`), replacing all NexPept copy and vial/logo paths with `BRAND_CONFIG` and `vial-unlabeled.png`.

    Steps:
    1. Load `figma-design-to-code` skill and inspect Figma node `23:3351` (file `0mJkVqHJAox65oo2b4ycVG`) via `get_design_context` (requesting child section nodes if sparse) alongside `.gsd/phases/1/figma-reference.png` and `.gsd/phases/1/RESEARCH.md` to confirm exact verbatim copy, product titles, categories, mg/pack specs, prices, COA table rows, stats, bundle tiers, 8 FAQs, and navigation/footer links.
    2. Import `BRAND_CONFIG` from `./brand` and replace every `"NexPept"`, `"nexpept.is"`, `"support@nexpept.is"`, and `"NP-"` lot prefix with `BRAND_CONFIG.brandName`, `BRAND_CONFIG.domain`, `BRAND_CONFIG.supportEmail`, and `BRAND_CONFIG.lotPrefix` (e.g., `Lot ${BRAND_CONFIG.lotPrefix}-RETA-02`).
    3. Define and export TypeScript interfaces/unions:
       - `BestSellerTab` (`'All'` plus the exact 6 category filter tabs from Best Sellers)
       - `Product` (`id`, `slug`, `name`, `category`, `categoryLabel`, `subtitle`, `purity`, `dosage`, `price`, `image`, `featured?`, `badge?`)
       - `CategoryCardItem` (`id`, `title`, `countLabel`, `image`, `tabFilter`)
       - `TrustPillar`, `QualityStep`, `CoaTestRow`, `CoaDocument`, `StatItem`, `BundleTier`, `FaqItem`, `NavLink`, `FooterColumn`, `CartItem`
    4. Export complete datasets using ONLY `BRAND_CONFIG.vialImage` (`/assets/images/vial-unlabeled.png`) for vial artwork and ONLY the 33 local `/assets/icons/*.svg` paths verified in Plan 1.1:
       - `UTILITY_MESSAGES`, `UTILITY_LINKS`, `CATEGORY_NAV_LINKS` (9 links with `COA Library` highlighted)
       - `HERO_DATA` (badge, headline, subcopy, primary CTA, secondary CTA, rating summary, featured chip product, floating purity & dispatch card copy)
       - `TRUST_PILLARS` (4 pillars with local `*-trust.svg` icons)
       - `RESEARCH_CATEGORIES` (6 cards in exact 3x2 order using `BRAND_CONFIG.vialImage` & `arrow-purple-sm.svg`)
       - `BEST_SELLER_TABS` (exact 7 tabs) and `PRODUCTS` (all 8 Figma Best Sellers in exact grid order plus additional compounds so every filter tab and search query returns real items; export `BEST_SELLERS` as the first 8 items — every product `image` set to `BRAND_CONFIG.vialImage`)
       - `QUALITY_STEPS` (5 steps `01`–`05`, highlighting steps `01`–`03` vs `04`–`05` matching Figma)
       - `COA_SECTION` & `COA_DOCUMENT` (lot `${BRAND_CONFIG.lotPrefix}-RETA-02`, 4 test rows with `Passed` status, verified footer stamp)
       - `STATS_ITEMS` (4 metrics: `52`, `100%`, `2 PM`, `5.0 / 5` with exact Figma labels)
       - `BUNDLE_TIERS` (`3+ vials` 5% off, `5+ vials` 10% off, `10+ vials` 20% off Best Value) and `calculateBundleDiscount(totalVials: number)` returning `0.20` for `>=10`, `0.10` for `>=5`, `0.05` for `>=3`, else `0`
       - `FAQ_ITEMS` (8 items, interpolating `BRAND_CONFIG.brandName` and `BRAND_CONFIG.supportEmail`, setting `DEFAULT_OPEN_FAQ_ID` to item #2 `"What is the return policy?"`)
       - `FOOTER_COLUMNS`, `COMPLIANCE_BAR` (using `BRAND_CONFIG.brandName` / `BRAND_CONFIG.copyrightText`), `PAYMENT_CHIPS`, `INITIAL_CART_ITEMS` (totaling quantity `2` so initial header badge reads `Cart (2)`).

    AVOID: Leaving any `NexPept`, `nexpept.is`, `support@nexpept.is`, `NP-` prefix, `glp1.png`/`reta50.png`, `logo-header.svg`/`logo-footer.svg`, or `figma.com/api/mcp/asset` URL in `src/data/catalog.ts`.
    AVOID: Duplicating product records across Hero/Bundle/Cart — reference canonical `PRODUCTS` entries or IDs so price and metadata stay consistent.
    USE: Exact verbatim section copy from Figma node `23:3351` with centralized `BRAND_CONFIG` substitutions and `/assets/images/vial-unlabeled.png` + `/assets/icons/*.svg`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    node -e "const fs=require('fs'); const src=fs.readFileSync('src/data/catalog.ts','utf8'); if(src.includes('figma.com/api/mcp/asset')||/nexpept/i.test(src)||/logo-(header|footer)\.svg/.test(src)||/glp1\.png|reta50\.png/.test(src)){console.error('Disallowed URL or NexPept reference found');process.exit(1);} if(!src.includes('BRAND_CONFIG')){console.error('catalog.ts must import BRAND_CONFIG');process.exit(1);} const refs=[...src.matchAll(/['\x22](\/assets\/[^'\x22]+)['\x22]/g)].map(m=>m[1]); if(refs.length===0){console.error('No /assets/ paths found in catalog.ts');process.exit(1);} const missing=refs.filter(r=>!fs.existsSync('public'+r)); if(missing.length){console.error('Missing asset files:',missing);process.exit(1);} if(!src.includes('calculateBundleDiscount')||!src.includes('BEST_SELLERS')||!src.includes('FAQ_ITEMS')){console.error('Missing required exports');process.exit(1);} console.log('Verified catalog.ts with',refs.length,'local icon/asset refs');"
  </verify>
  <done>
    `src/data/catalog.ts` compiles under strict TypeScript, contains zero NexPept/temporary-Figma references, exports all typed storefront datasets wired to `BRAND_CONFIG`, and every referenced `/assets/*` path resolves to an existing file in `public/`.
  </done>
</task>

<task type="auto">
  <name>Build reusable Button and ProductCard primitives and wire Phase 1 verification harness</name>
  <files>
    src/components/Button.tsx
    src/components/ProductCard.tsx
    src/App.tsx
  </files>
  <action>
    Create reusable, accessible `Button` and `ProductCard` components matching the exact visual styling and proportions of Figma node `23:3351`, and wire all Phase 1 primitives (`BrandLogo`, `VialImage`, `Button`, `ProductCard`, `BRAND_CONFIG`, `BEST_SELLERS`) cleanly in `src/App.tsx`.

    Steps:
    1. Create `src/components/Button.tsx`:
       - Props: `variant?: 'dark' | 'primary' | 'secondary' | 'outline-lilac' | 'white' | 'subscribe'`, `size?: 'sm' | 'md' | 'lg'`, `fullWidth?: boolean`, `iconSrc?: string`, `iconAlt?: string`, `iconPosition?: 'left' | 'right'`, `href?: string`, standard button/anchor attributes.
       - Implement exact Figma visual styles (`dark`: `bg-[#061a3f] text-white hover:bg-[#0b275c]`, `primary`: `var(--gradient-primary-btn)` + `var(--shadow-primary-btn)`, `secondary`: `bg-white text-[#061a3f] border border-[#d6e4f5]`, `outline-lilac`: `bg-white text-[#061a3f] border border-[#ece0fa]`, `white`: `bg-white text-[#5c0ac0]`, `subscribe`: `var(--gradient-subscribe-btn)` + `var(--shadow-subscribe)`).
       - Render icons via `<img>` with `className="shrink-0 w-auto h-auto"` (preserving intrinsic SVG dimensions) and `text-ui-button` typography.
    2. Create `src/components/ProductCard.tsx`:
       - Props: `product: Product`, `onAddToCart: (product: Product) => void`, `isRecentlyAdded?: boolean`.
       - Top visual tile (`bg-[#fbfaff] border border-[#ece0fa] rounded-[16px]`) displays `<VialImage size="card" alt={product.name} />` (never a raw unlabeled `<img>`).
       - Render category kicker (`text-label-caps text-[#5c0ac0]`), compound title (`text-heading-h4 text-[#061a3f]`), subtitle (`text-body-s text-[#51607a]`) + formatted price (`text-ui-price text-[#061a3f]`), and full-width `<Button variant="dark" fullWidth iconSrc="/assets/icons/bag-card.svg" iconPosition="left" onClick={() => onAddToCart(product)}>` rendering `"Add to cart"` (or brief `"Added"` confirmation while keeping exact height).
    3. Update `src/App.tsx` as a clean Phase 1 primitive smoke test importing `BRAND_CONFIG` from `./data/brand`, `BEST_SELLERS` from `./data/catalog`, `BrandLogo`, `VialImage`, `Button`, and `ProductCard`. Render Header & Footer `BrandLogo` variants, all 4 `VialImage` sizes (`hero`, `category`, `card`, `bundle`), sample `Button` variants, and the first 4 `ProductCard` items with interactive click state so every artifact created in Plan 1.2 is actively wired, typechecked, and visually inspectable.

    AVOID: Rendering raw `<img>` instead of `<VialImage>` in `ProductCard`, because every bottle must display `"YOUR LOGO"` centered on `vial-unlabeled.png`.
    AVOID: Stretching SVG icons or duplicating `<Button>` styling markup inside `ProductCard`.
    USE: Shared `<VialImage>` and `<Button>` primitives inside `<ProductCard>` and exercise every Phase 1 component in `src/App.tsx`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    npm.cmd run build
    node -e "const fs=require('fs'),path=require('path'); function walk(d){let r=[]; for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name); if(e.isDirectory())r=r.concat(walk(p)); else r.push(p);} return r;} for(const f of ['index.html',...walk('src')]){const c=fs.readFileSync(f,'utf8'); if(/nexpept/i.test(c)||c.includes('figma.com/api/mcp/asset')){console.error('Disallowed ref in',f);process.exit(1);}} const pc=fs.readFileSync('src/components/ProductCard.tsx','utf8'); if(!pc.includes('VialImage')||!pc.includes('Button')){console.error('ProductCard must compose VialImage and Button');process.exit(1);} const app=fs.readFileSync('src/App.tsx','utf8'); for(const sym of ['BrandLogo','VialImage','Button','ProductCard','BEST_SELLERS','BRAND_CONFIG']){if(!app.includes(sym)){console.error('App missing',sym);process.exit(1);}} console.log('All Phase 1 primitives wired and white-label clean');"
  </verify>
  <done>
    `src/components/Button.tsx`, `src/components/ProductCard.tsx`, and `src/App.tsx` compile under strict TypeScript, `npm.cmd run build` succeeds with zero warnings or errors, and zero NexPept or Figma temporary URL references exist anywhere in `src/` or `index.html`.
  </done>
</task>

## Must-Haves
After all tasks complete, verify:
- [ ] `src/index.css` defines all exact Figma colour tokens, gradients, shadows, `Archivo` font family, and 12 typography classes
- [ ] `src/data/brand.ts` centralizes `BRAND_CONFIG` (`YOUR LOGO`, `Your Brand`, `support@yourbrand.com`, `yourbrand.com`, `YB` lot prefix)
- [ ] `src/components/BrandLogo.tsx` and `src/components/VialImage.tsx` render crisp `"YOUR LOGO"` header/footer marks and centered bottle labels across hero, card, category, and bundle sizes
- [ ] `src/data/catalog.ts` exports complete typed datasets for every storefront section wired to `BRAND_CONFIG`, `vial-unlabeled.png`, and the 33 local `/assets/icons/*.svg` files
- [ ] `src/components/Button.tsx` and `src/components/ProductCard.tsx` match Figma node `23:3351` tokens and are exercised in `src/App.tsx`
- [ ] `npx.cmd tsc --noEmit` and `npm.cmd run build` pass with zero errors, zero `figma.com/api/mcp/asset` URLs, and zero `NexPept` references in `src/` or `index.html`

## Success Criteria
- [ ] All tasks verified passing
- [ ] Must-haves confirmed
- [ ] Phase 1 white-label foundation ready for Phase 2 section implementation
