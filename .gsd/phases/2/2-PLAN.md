---
phase: 2
plan: 2
wave: 2
depends_on: ["1-PLAN.md"]
gap_closure: false
files_modified:
  - src/components/sections/Header.tsx
  - src/components/sections/HeroSection.tsx
  - src/components/sections/TrustBar.tsx
  - src/components/sections/CategoriesSection.tsx
  - src/components/sections/BestSellersSection.tsx
autonomous: true

must_haves:
  truths:
    - "Header renders all 3 bands (38px Utility bar, 96px Main bar with 360px search input, BrandLogo variant='header', Account/Cart (N), and 56px Category nav with COA Library in #5c0ac0)"
    - "HeroSection renders the 2-column 1200px layout with Lab-verified 72px Display H1, pill CTAs, 5-star rating, and 560x600 radial-gradient visual stage featuring hero-ellipse.svg, VialImage size='hero', HPLC 99.63% purity card, Ships today dispatch card, and GLP-1 (S) 10mg $80.00 product chip"
    - "TrustBar renders 4 equal #fbfaff pillars with #c293fc top/bottom borders and #cdb6ea vertical dividers"
    - "CategoriesSection renders 6 386x150 research category cards with 122x122 VialImage size='category' thumbnails and Shop now category filter triggers"
    - "BestSellersSection renders the 7 category filter tabs, View all 52 products trigger, and 4x2 ProductCard grid matching Figma 285px column geometry at 1440px"
  artifacts:
    - "src/components/sections/Header.tsx"
    - "src/components/sections/HeroSection.tsx"
    - "src/components/sections/TrustBar.tsx"
    - "src/components/sections/CategoriesSection.tsx"
    - "src/components/sections/BestSellersSection.tsx"
  key_links:
    - "Header and CategoriesSection emit category selection events compatible with BestSellersSection tab filtering"
    - "HeroSection product chip '+' button and BestSellersSection ProductCards invoke onAddToCart"
    - "Header and HeroSection consume BrandLogo and VialImage (no NexPept logo SVGs or vial PNGs)"
---

# Plan 2.2: Top Fold & Commerce Sections (Header, Hero, Trust, Categories, Best Sellers)

## Objective
Implement the upper five storefront sections (`Header`, `HeroSection`, `TrustBar`, `CategoriesSection`, `BestSellersSection`) matching Figma node `23:3351` (`Landing 2 · Clinical White`) at 1440px pixel-for-pixel while routing all brand marks and bottle imagery through `BrandLogo`, `VialImage`, and `BRAND_CONFIG`.

## Context
Load these files for context:
- `.gsd/SPEC.md`
- `.gsd/phases/2/RESEARCH.md`
- `src/index.css`
- `src/data/brand.ts`
- `src/data/catalog.ts`
- `src/components/BrandLogo.tsx`
- `src/components/VialImage.tsx`
- `src/components/Button.tsx`
- `src/components/ProductCard.tsx`

## Tasks

<task type="auto">
  <name>Build Header and HeroSection matching Figma 1440px specification</name>
  <files>
    src/components/sections/Header.tsx
    src/components/sections/HeroSection.tsx
  </files>
  <action>
    Create `src/components/sections/Header.tsx` and `src/components/sections/HeroSection.tsx` with clean typed props so `App.tsx` (Plan 2.3) and Phase 3 interactive state can drive search, category navigation, and cart actions.

    Steps:
    1. Create `src/components/sections/Header.tsx` exporting `HeaderProps` (`searchQuery: string`, `onSearchChange: (value: string) => void`, `cartCount: number`, `onCartClick?: () => void`, `onAccountClick?: () => void`, `activeCategory?: string`, `onSelectCategory?: (tab: BestSellerTab | 'Lab supplies') => void`) and `Header`:
       - Outer `<header id="top" className="w-full bg-white">`.
       - **Utility bar** (`w-full bg-[#fbfaff] border-b border-[#d6e4f5]`): inner `w-full max-w-[1440px] mx-auto px-[72px] h-[38px] flex items-center justify-between`. Left `flex items-center gap-[20px]` mapping `UTILITY_MESSAGES` (`gap-[6px]`, `14×14` local SVG icon, `text-[13px] font-normal leading-[1.5] text-[#51607a]`). Right `flex items-center gap-[24px]` mapping `UTILITY_LINKS` (`<a>` links `text-[13px] font-normal leading-[1.5] text-[#51607a] hover:text-[#5c0ac0]`).
       - **Main bar** (`w-full bg-white`): inner `w-full max-w-[1440px] mx-auto px-[72px] h-[96px] flex items-center justify-between`.
         - Left search box (`w-[360px] h-[48px] px-[18px] gap-[10px] rounded-[12px] bg-[#fbfaff] border border-[#c293fc] flex items-center`): `HEADER_ICONS.search` (`18×18`) + `<input type="search" value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search compounds, e.g. BPC-157" aria-label="Search compounds" className="w-full bg-transparent text-[16px] font-normal leading-[1.6] text-[#0b1b3a] placeholder:text-[rgba(81,96,122,0.8)] outline-none" />`.
         - Center logo link (`<a href="#top" className="shrink-0" aria-label="Back to top"><BrandLogo variant="header" /></a>`).
         - Right controls (`w-[360px] flex items-center justify-end gap-[22px]`): `Account` `<button type="button" onClick={onAccountClick} className="inline-flex items-center gap-[8px] text-ui-nav text-[#0b1b3a] hover:text-[#5c0ac0] cursor-pointer">` with `HEADER_ICONS.user` (`20×20`), and `Cart ({cartCount})` `<button type="button" onClick={onCartClick} className="inline-flex items-center gap-[8px] text-ui-nav text-[#0b1b3a] hover:text-[#5c0ac0] cursor-pointer">` with `HEADER_ICONS.bag` (`20×20`).
       - **Category nav** (`w-full bg-white border-y border-[#cdb6ea]`): inner `w-full max-w-[1440px] mx-auto h-[56px] flex items-center justify-center`. `<nav aria-label="Category navigation" className="flex items-center gap-[40px]">` mapping `CATEGORY_NAV_LINKS`: `text-ui-nav whitespace-nowrap transition-colors`, `#5c0ac0` when `link.highlight` or matching `activeCategory`, otherwise `#0b1b3a hover:text-[#5c0ac0]`; items with `link.tabFilter` call `onSelectCategory?.(link.tabFilter)` and navigate to `#best-sellers`.
    2. Create `src/components/sections/HeroSection.tsx` exporting `HeroSectionProps` (`onAddToCart: (product: Product) => void`, `onBrowseCatalogue?: () => void`) and `HeroSection`:
       - Outer `<section className="w-full bg-white overflow-hidden">`, inner `w-full max-w-[1440px] mx-auto pt-[72px] pb-[96px] px-[120px]`.
       - Row `w-full max-w-[1200px] mx-auto flex items-center justify-between`.
       - Copy column (`w-[580px] flex flex-col items-start gap-[28px] shrink-0`):
         - Badge pill (`bg-[#fbfaff] border border-[#c293fc] rounded-[999px] px-[14px] py-[8px] inline-flex items-center gap-[8px]`): `HERO_DATA.badgeIcon` (`8×8`) + `text-[14px] font-semibold leading-[1.5] text-[#0b1b3a]`.
         - H1 (`text-display-l text-[#061a3f] w-[580px]`): `<span className="text-[#5c0ac0]">{HERO_DATA.headlineHighlight}</span>{HERO_DATA.headlineRemainder}`.
         - Subcopy (`w-[520px] text-body-l text-[#51607a]`): `{HERO_DATA.subcopy}`.
         - CTA Row (`flex items-center gap-[12px]`): `<Button variant="dark" shape="pill" href={HERO_DATA.primaryCtaHref} iconSrc={HERO_DATA.primaryCtaIcon} onClick={onBrowseCatalogue}>{HERO_DATA.primaryCtaLabel}</Button>` and `<Button variant="secondary" shape="pill" href={HERO_DATA.secondaryCtaHref}>{HERO_DATA.secondaryCtaLabel}</Button>`.
         - Rating row (`flex items-center gap-[10px]`): 5 `<img src={HERO_DATA.starIcon} alt="" className="w-[16px] h-[16px] shrink-0" />` inside `flex items-start gap-[2px]` + `<p className="text-body-s text-[#51607a] whitespace-nowrap">{HERO_DATA.ratingSubtext}</p>`.
       - Visual stage (`relative w-[560px] h-[600px] rounded-[32px] bg-[#f4f3ff] overflow-hidden shrink-0`) with `style={{ backgroundImage: 'radial-gradient(235.2px 252px at 280px 270px, rgba(224,221,252,1) 0%, rgba(238,236,255,1) 70%, rgba(252,252,255,1) 100%)' }}`:
         - Ellipse: `<img src={HERO_DATA.ellipseGraphic} alt="" aria-hidden="true" className="absolute left-[70px] top-[70px] w-[420px] h-[420px] pointer-events-none" />`
         - Bottle: `<div className="absolute left-[20px] top-[30px] w-[520px] h-[520px]"><VialImage size="hero" alt={HERO_DATA.featuredProduct.name} /></div>`
         - Purity float card (`absolute left-[24px] top-[120px] bg-white px-[16px] py-[14px] rounded-[16px] flex items-center gap-[10px]` with `style={{ boxShadow: 'var(--shadow-float)' }}`): `w-[32px] h-[32px] rounded-[999px] bg-[#e7f8ef] flex items-center justify-center shrink-0` + `check-hero.svg` (`16×16`) + title (`17px font-bold leading-[1.25] tracking-[-0.085px] text-[#061a3f]`) + subtitle (`12px font-normal leading-[1.5] text-[#51607a]`).
         - Dispatch float card (`absolute left-[350px] top-[330px] bg-white px-[16px] py-[14px] rounded-[16px] flex items-center gap-[10px]` with `style={{ boxShadow: 'var(--shadow-float)' }}`): `clock-hero.svg` (`22×22`) + title (`17px font-bold leading-[1.25] tracking-[-0.085px] text-[#061a3f]`) + subtitle (`12px font-normal leading-[1.5] text-[#51607a]`).
         - Product chip (`absolute left-[24px] top-[500px] w-[512px] h-[76px] pl-[20px] pr-[10px] bg-white rounded-[18px] flex items-center gap-[14px]` with `style={{ boxShadow: 'var(--shadow-float)' }}`): left text (`flex-1 min-w-0`), price (`text-ui-price text-[#061a3f] whitespace-nowrap` `$${HERO_DATA.featuredProduct.price.toFixed(2)}`), right button (`w-[52px] h-[52px] rounded-[14px] bg-[#061a3f] hover:bg-[#0b275c] flex items-center justify-center shrink-0 cursor-pointer` calling `() => onAddToCart(HERO_DATA.featuredProduct)` with `HERO_DATA.featuredPlusIcon` `20×20`).

    AVOID: Using any external Figma URL, hardcoded NexPept text, or hardcoded `w-[1440px]` without fluid `w-full max-w-[1440px] mx-auto` centering because rigid outer width causes unnecessary horizontal overflow on non-1440px screens.
    USE: `BrandLogo`, `VialImage`, and `HERO_DATA` / `UTILITY_*` / `CATEGORY_NAV_LINKS` from `src/data/catalog.ts`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    $hits = Select-String -Path "src\components\sections\Header.tsx","src\components\sections\HeroSection.tsx" -Pattern "nexpept|figma\.com" -CaseSensitive:$false
    if ($hits) { $hits; exit 1 }
  </verify>
  <done>
    `Header.tsx` and `HeroSection.tsx` compile cleanly under `tsc --noEmit` with zero NexPept or Figma URL hits and wire `BrandLogo`, `VialImage`, `Button`, and `HERO_DATA`.
  </done>
</task>

<task type="auto">
  <name>Build TrustBar and CategoriesSection matching Figma 1440px specification</name>
  <files>
    src/components/sections/TrustBar.tsx
    src/components/sections/CategoriesSection.tsx
  </files>
  <action>
    Create `src/components/sections/TrustBar.tsx` and `src/components/sections/CategoriesSection.tsx`.

    Steps:
    1. Create `src/components/sections/TrustBar.tsx`:
       - `<section id="trust" className="w-full bg-[#fbfaff] border-y border-[#c293fc]">`
       - Inner `w-full max-w-[1440px] mx-auto px-[120px] py-[40px]`.
       - Row `w-full max-w-[1200px] mx-auto flex items-start`: map `TRUST_PILLARS` with index. Each pillar is `flex-1 min-w-0 px-[24px] flex items-center gap-[14px]`, and `index > 0` adds `border-l border-[#cdb6ea]`.
       - Icon: `<img src={pillar.icon} alt="" aria-hidden="true" className="w-[26px] h-[26px] shrink-0" />`.
       - Text (`flex flex-col gap-[2px] whitespace-nowrap`): `<p className="text-[17px] font-bold leading-[1.25] tracking-[-0.085px] text-[#061a3f]">{pillar.title}</p>` and `<p className="text-body-s text-[#51607a]">{pillar.description}</p>`.
    2. Create `src/components/sections/CategoriesSection.tsx` exporting `CategoriesSectionProps` (`onSelectCategory: (tab: BestSellerTab) => void`):
       - `<section id="categories" className="w-full bg-white">`
       - Inner `w-full max-w-[1440px] mx-auto px-[120px] py-[112px] flex flex-col items-center gap-[40px]`.
       - Heading block (`flex flex-col items-center gap-[12px] text-center`): `<h2 className="text-heading-h1 text-[#061a3f]">{RESEARCH_CATEGORIES_SECTION.title}</h2>` and `<p className="text-body-l text-[#51607a]">{RESEARCH_CATEGORIES_SECTION.subtitle}</p>`.
       - Grid (`w-full max-w-[1200px] flex flex-wrap gap-[20px] items-start`): map `RESEARCH_CATEGORIES` into clickable `<button type="button" key={cat.id} onClick={() => onSelectCategory(cat.tabFilter)} className="group bg-white border border-[#ece0fa] hover:border-[#cdb6ea] transition-colors flex items-center gap-[18px] w-[386px] h-[150px] pl-[14px] pr-[20px] py-[14px] rounded-[18px] text-left shrink-0 cursor-pointer">`:
         - Thumbnail box (`bg-[#fbfaff] rounded-[14px] w-[122px] h-[122px] overflow-hidden shrink-0 flex items-center justify-center`): `<VialImage size="category" alt={cat.title} />`.
         - Text column (`flex flex-col items-start gap-[6px] whitespace-nowrap`):
           - `<p className="text-[18px] font-bold leading-[1.25] tracking-[-0.09px] text-[#061a3f]">{cat.title}</p>`
           - `<p className="text-body-s text-[#51607a]">{cat.countLabel}</p>`
           - `<span className="inline-flex items-center gap-[6px] text-[14px] font-bold leading-[1.5] text-[#5c0ac0]">Shop now <img src={cat.arrowIcon} alt="" aria-hidden="true" className="w-[14px] h-[14px] shrink-0 transition-transform group-hover:translate-x-0.5" /></span>`

    AVOID: Putting raw `<img>` tags with external or individual SKU vial paths inside `CategoriesSection`; all 6 category thumbnails MUST render `<VialImage size="category" />` so `"YOUR LOGO"` stays centered on `vial-unlabeled.png`.
    USE: `TRUST_PILLARS`, `RESEARCH_CATEGORIES_SECTION`, `RESEARCH_CATEGORIES`, and `VialImage` (`size="category"`).
  </action>
  <verify>
    npx.cmd tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    $hasVial = Select-String -Path "src\components\sections\CategoriesSection.tsx" -Pattern "VialImage"
    if (-not $hasVial) { throw "CategoriesSection must render VialImage"; }
  </verify>
  <done>
    `TrustBar.tsx` and `CategoriesSection.tsx` compile cleanly under `tsc --noEmit` and render all 4 trust pillars and 6 `386×150` category cards with `VialImage size="category"`.
  </done>
</task>

<task type="auto">
  <name>Build BestSellersSection with 7 category tabs and 4x2 ProductCard grid</name>
  <files>
    src/components/sections/BestSellersSection.tsx
  </files>
  <action>
    Create `src/components/sections/BestSellersSection.tsx` matching Figma node `23:3351` (`Products`, `1200px` wide with `7` filter tabs and `285px` cards in a `4×2` grid with `gap-x-[20px] gap-y-[40px]`).

    Steps:
    1. Export `BestSellersSectionProps`: `products: Product[]`, `activeTab: BestSellerTab | 'Lab supplies'`, `onTabChange: (tab: BestSellerTab) => void`, `showAllProducts: boolean`, `onToggleShowAll: () => void`, `searchQuery: string`, `onClearSearch?: () => void`, `onAddToCart: (product: Product) => void`, `recentAddedId: string | null`.
    2. Render `<section id="best-sellers" className="w-full bg-white">` with inner `w-full max-w-[1440px] mx-auto px-[120px] py-[112px] flex flex-col items-start gap-[32px]`.
    3. Header row (`w-full max-w-[1200px] flex items-center justify-between`):
       - `<h2 className="text-heading-h1 text-[#061a3f]">{BEST_SELLERS_SECTION.title}</h2>`
       - `<button type="button" onClick={onToggleShowAll} className="inline-flex items-center gap-[8px] text-ui-nav text-[#5c0ac0] hover:opacity-80 cursor-pointer whitespace-nowrap">` rendering `{showAllProducts ? 'Show featured 8' : BEST_SELLERS_SECTION.viewAllLabel}` + `<img src={BEST_SELLERS_SECTION.viewAllIcon} alt="" aria-hidden="true" className="w-[16px] h-[16px] shrink-0" />`.
    4. Tabs row (`flex flex-wrap items-start gap-[8px]`): map `BEST_SELLER_TABS` into `<button type="button" key={tab} onClick={() => onTabChange(tab)} aria-pressed={activeTab === tab}` styled `px-[18px] py-[10px] rounded-[10px] text-[14px] font-semibold leading-[1.2] whitespace-nowrap transition-colors cursor-pointer`:
       - Active (`activeTab === tab`): `bg-[#5c0ac0] text-white border border-[#5c0ac0]`
       - Inactive: `bg-white border border-[#ece0fa] text-[#0b1b3a] hover:border-[#cdb6ea]`
       If `activeTab === 'Lab supplies'` or `searchQuery.trim() !== ''`, also show a subtle filter status chip/reset link right after tabs (only visible when active, keeping initial `'All'` render 100% pixel-identical to Figma!).
    5. Product grid (`w-full max-w-[1200px] grid grid-cols-4 gap-x-[20px] gap-y-[40px]`): map filtered `products` into `<ProductCard key={product.id} product={product} onAddToCart={onAddToCart} isRecentlyAdded={recentAddedId === product.id} />`. Include a clean empty-state card with a `"Reset filters"` button if a search query matches 0 compounds.

    AVOID: Hardcoding only the 8 Best Sellers inside `BestSellersSection` without accepting filtered `products` via props, because clicking `Dermal`, `Blends`, `Lab supplies`, or searching `"BPC-157"` needs to display matching items from `PRODUCTS`.
    USE: `BEST_SELLERS_SECTION`, `BEST_SELLER_TABS`, and `ProductCard`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    npm.cmd run build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  </verify>
  <done>
    `BestSellersSection.tsx` compiles cleanly and builds via `npm.cmd run build`, rendering 7 Figma tabs and a `4×2` `285px`-column grid of `ProductCard`s.
  </done>
</task>

## Must-Haves
After all tasks complete, verify:
- [ ] All 5 section files exist in `src/components/sections/` (`Header.tsx`, `HeroSection.tsx`, `TrustBar.tsx`, `CategoriesSection.tsx`, `BestSellersSection.tsx`)
- [ ] `Header` uses `BrandLogo variant="header"`, `HeroSection` uses `VialImage size="hero"`, `CategoriesSection` uses `VialImage size="category"`, and `BestSellersSection` uses `ProductCard` (`VialImage size="card"`)
- [ ] Zero NexPept strings and zero `figma.com/api/mcp/asset` URLs appear in any created file
- [ ] `npx.cmd tsc --noEmit` and `npm.cmd run build` exit 0

## Success Criteria
- [ ] All 3 tasks verified passing
- [ ] Must-haves confirmed
- [ ] Clean build and typecheck
