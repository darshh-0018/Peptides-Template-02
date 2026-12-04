---
phase: 2
plan: 3
wave: 3
depends_on: ["1-PLAN.md", "2-PLAN.md"]
gap_closure: false
files_modified:
  - src/components/sections/QualitySection.tsx
  - src/components/sections/CoaSection.tsx
  - src/components/sections/StatsSection.tsx
  - src/components/sections/BundleSection.tsx
  - src/components/sections/FaqSection.tsx
  - src/components/sections/Footer.tsx
  - src/App.tsx
autonomous: true

must_haves:
  truths:
    - "QualitySection renders the 5-step horizontal verification timeline (Steps 01-03 #5c0ac0 circles, Steps 04-05 white bordered circles, #ece0fa connecting line) on #fbfaff"
    - "CoaSection renders the 460px copy column and 660px Certificate of analysis card with --shadow-coa, Passed pill, 4-row table (99.63%, Lot YB-RETA-02), and footer"
    - "StatsSection renders the 4 equal centered stat columns (52, 100%, 2 PM, 5.0 / 5) with #ece0fa left dividers"
    - "BundleSection renders 3 bottom-aligned 386px cards (3+ 5% off, 5+ 10% off, 10+ 20% off Best Value #2e075e card with --shadow-bundle-best) displaying 3, 5, and 5 clipped 44x110 VialImage size='bundle' strips"
    - "FaqSection renders 8 expandable FAQ rows with item 2 ('What is the return policy?') open by default displaying BRAND_CONFIG.supportEmail"
    - "Footer renders Newsletter block with --gradient-subscribe-btn Subscribe button, BrandLogo variant='footer' with centralized supportEmail, 3 link columns (Shop, Support, Company), #e9e5fd Compliance bar with 4 payment chips, and centralized copyrightText"
    - "App.tsx assembles all 11 sections in exact Figma node 23:3351 order with clean baseline state (Cart (2), FAQ item 2 open, category filtering, search, Add to cart) and zero NexPept or Figma URL leaks"
  artifacts:
    - "src/components/sections/QualitySection.tsx"
    - "src/components/sections/CoaSection.tsx"
    - "src/components/sections/StatsSection.tsx"
    - "src/components/sections/BundleSection.tsx"
    - "src/components/sections/FaqSection.tsx"
    - "src/components/sections/Footer.tsx"
    - "src/App.tsx"
  key_links:
    - "BundleSection renders VialImage size='bundle' inside 44x110 overflow-hidden frames for all 13 bottle instances"
    - "Footer renders BrandLogo variant='footer' and consumes BRAND_CONFIG.supportEmail and BRAND_CONFIG.copyrightText"
    - "App.tsx imports and connects all 11 sections from src/components/sections/ and data/config from src/data/"
---

# Plan 2.3: Proof, Bundle, Bottom Sections & Full Page Assembly

## Objective
Implement the lower six storefront sections (`QualitySection`, `CoaSection`, `StatsSection`, `BundleSection`, `FaqSection`, `Footer`) matching Figma node `23:3351` at 1440px, assemble the complete landing page in `src/App.tsx`, and run full build, typecheck, asset-coverage, and white-label checks.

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
- `src/components/sections/Header.tsx`
- `src/components/sections/HeroSection.tsx`
- `src/components/sections/BestSellersSection.tsx`

## Tasks

<task type="auto">
  <name>Build QualitySection, CoaSection, and StatsSection</name>
  <files>
    src/components/sections/QualitySection.tsx
    src/components/sections/CoaSection.tsx
    src/components/sections/StatsSection.tsx
  </files>
  <action>
    Create `QualitySection.tsx`, `CoaSection.tsx`, and `StatsSection.tsx` inside `src/components/sections/`.

    Steps:
    1. Create `src/components/sections/QualitySection.tsx`:
       - `<section id="quality" className="w-full bg-[#fbfaff]">`, inner `w-full max-w-[1440px] mx-auto px-[120px] py-[112px] flex flex-col items-center gap-[56px]`.
       - Header (`flex flex-col items-center gap-[12px] text-center`): `<h2 className="text-heading-h1 text-[#061a3f]">{QUALITY_SECTION.title}</h2>` and `<p className="text-body-l text-[#51607a]">{QUALITY_SECTION.subtitle}</p>`.
       - Timeline (`relative w-[1200px] h-[300px]`):
         - Connecting bar: `<div aria-hidden="true" className="absolute left-[120px] top-[31px] w-[960px] h-[2px] bg-[#ece0fa] z-0" />`.
         - Map `QUALITY_STEPS` using column centers `[120, 360, 600, 840, 1080]` (`stepLeft = center - 32` for the `64×64` circle):
           - Circle (`absolute top-0 z-10 size-[64px] rounded-[999px] flex items-center justify-center`, `style={{ left: `${center - 32}px` }}`): if `step.highlighted` use `bg-[#5c0ac0]`, else `bg-white border border-[#ece0fa]`. Inside: `<img src={step.icon} alt="" aria-hidden="true" className="w-[26px] h-[26px]" />`.
           - Step label (`absolute top-[92px] w-[220px] -translate-x-1/2 text-center text-label-caps text-[#5c0ac0]`, `style={{ left: `${center}px` }}`): `{step.step}`.
           - Title (`absolute top-[116px] w-[220px] -translate-x-1/2 text-center text-[18px] font-bold leading-[1.25] tracking-[-0.09px] text-[#061a3f]`, `style={{ left: `${center}px` }}`): `{step.title}`.
           - Description (`absolute top-[190px] w-[210px] -translate-x-1/2 text-center text-body-s text-[#51607a]`, `style={{ left: `${center}px` }}`): `{step.description}`.
    2. Create `src/components/sections/CoaSection.tsx` exporting `CoaSectionProps` (`onOpenCoa?: () => void`):
       - `<section id="coa-library" className="w-full bg-white">`, inner `w-full max-w-[1440px] mx-auto px-[120px] py-[112px]`.
       - Row `w-full max-w-[1200px] mx-auto flex items-center justify-between`:
         - Left column (`w-[460px] flex flex-col items-start gap-[20px]`):
           - `<p className="text-label-caps text-[#5c0ac0]">{COA_SECTION.kicker}</p>`
           - `<h2 className="text-heading-h1 text-[#061a3f]">{COA_SECTION.title}</h2>`
           - `<p className="text-body-l text-[#51607a] w-[440px]">{COA_SECTION.description}</p>`
           - `<Button variant="dark" shape="pill" iconSrc={COA_SECTION.ctaIcon} onClick={onOpenCoa}>{COA_SECTION.ctaLabel}</Button>`
         - Right Certificate document card (`w-[660px] bg-white border border-[#ece0fa] rounded-[20px] overflow-hidden shrink-0`, `style={{ boxShadow: 'var(--shadow-coa)' }}`):
           - Header (`bg-[#fbfaff] px-[28px] py-[24px] flex items-center justify-between`): left stack (`flex flex-col gap-[4px]`) with `<h3 className="text-heading-h4 text-[#061a3f]">{COA_DOCUMENT.title}</h3>` and `<p className="text-body-s text-[#51607a] whitespace-pre">{COA_DOCUMENT.lotLabel}</p>`; right Passed badge (`bg-[#f1f1f3] px-[12px] py-[6px] rounded-[999px] inline-flex items-center gap-[6px]`): `COA_DOCUMENT.statusIcon` (`14×14`) + `<span className="text-[13px] font-bold leading-[1.2] text-[#12b76a]">{COA_DOCUMENT.status}</span>`.
           - Table header (`bg-white px-[28px] py-[14px] flex items-start text-label-caps text-[#51607a]`): `Test` (`w-[220px]`), `Method` (`w-[220px]`), `Result` (`w-[164px]`).
           - Table rows (`COA_DOCUMENT.rows`): `border-t border-[#ece0fa] px-[28px] py-[18px] flex items-start text-body-m`: Test (`w-[220px] font-semibold text-[#0b1b3a]`), Method (`w-[220px] font-normal text-[#51607a]`), Result (`w-[164px] font-bold text-[#5c0ac0]`).
           - Card footer (`bg-[#fbfaff] px-[28px] py-[16px] flex items-center gap-[10px]`): `COA_DOCUMENT.footerIcon` (`16×16`) + `<p className="text-body-s text-[#51607a]">{COA_DOCUMENT.verifiedText}</p>`.
    3. Create `src/components/sections/StatsSection.tsx`:
       - `<section className="w-full bg-white">`, inner `w-full max-w-[1440px] mx-auto px-[120px] py-[80px]`.
       - Row (`w-full max-w-[1200px] mx-auto flex items-start text-center`): map `STATS_ITEMS` with index; each `flex-1 min-w-0 px-[32px] py-[8px] flex flex-col items-center gap-[8px]`, `index > 0` adds `border-l border-[#ece0fa]`.
       - Value: `<p className="text-stat-number text-[#061a3f] whitespace-nowrap">{stat.value}</p>`.
       - Label: `<p className="text-body-m text-[#51607a] w-[230px]">{stat.label}</p>`.

    AVOID: Hardcoding `Lot NXP-` or `NexPept` anywhere in `CoaSection`; read all values from `COA_DOCUMENT` (which already interpolates `BRAND_CONFIG.lotPrefix`).
    USE: CSS custom properties `--shadow-coa` from `src/index.css` and `QUALITY_*`, `COA_*`, `STATS_ITEMS` from `src/data/catalog.ts`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    $hits = Select-String -Path "src\components\sections\QualitySection.tsx","src\components\sections\CoaSection.tsx","src\components\sections\StatsSection.tsx" -Pattern "nexpept|figma\.com|NXP-" -CaseSensitive:$false
    if ($hits) { $hits; exit 1 }
  </verify>
  <done>
    `QualitySection.tsx`, `CoaSection.tsx`, and `StatsSection.tsx` compile cleanly with zero NexPept/NXP-/Figma URL matches.
  </done>
</task>

<task type="auto">
  <name>Build BundleSection, FaqSection, and Footer</name>
  <files>
    src/components/sections/BundleSection.tsx
    src/components/sections/FaqSection.tsx
    src/components/sections/Footer.tsx
  </files>
  <action>
    Create `BundleSection.tsx`, `FaqSection.tsx`, and `Footer.tsx` inside `src/components/sections/`.

    Steps:
    1. Create `src/components/sections/BundleSection.tsx` exporting `BundleSectionProps` (`onStartBundle: (tier: BundleTier) => void`):
       - `<section id="bundles" className="w-full bg-[#fbfaff]">`, inner `w-full max-w-[1440px] mx-auto px-[120px] py-[112px] flex flex-col items-center gap-[40px]`.
       - Header (`flex flex-col items-center gap-[12px] text-center`): `<h2 className="text-heading-h1 text-[#2e075e]">{BUNDLE_SECTION.title}</h2>` and `<p className="text-body-l text-[#51607a]">{BUNDLE_SECTION.subtitle}</p>`.
       - Cards row (`flex items-end gap-[20px]`): map `BUNDLE_TIERS` into 3 `w-[386px] p-[32px] rounded-[20px] flex flex-col items-start gap-[16px] shrink-0` cards:
         - Standard cards (`!tier.bestValue`): `bg-white border border-[#ece0fa]`, tier label `text-[#2e075e]`, discount `text-[#5c0ac0]`, description `text-[#51607a]`, button `<Button variant="outline-lilac" shape="pill" fullWidth iconSrc={tier.ctaIcon} onClick={() => onStartBundle(tier)}>{tier.ctaLabel}</Button>`.
         - Best Value card (`tier.bestValue`): `bg-[#2e075e]` with `style={{ boxShadow: 'var(--shadow-bundle-best)' }}`, top badge `<span className="bg-[#5c0ac0] px-[12px] py-[6px] rounded-[999px] text-label-caps text-white">{tier.badgeText}</span>`, tier label `text-white`, discount `text-white`, description `text-[#fbfaff]`, button `<Button variant="white" shape="pill" fullWidth iconSrc={tier.ctaIcon} onClick={() => onStartBundle(tier)}>{tier.ctaLabel}</Button>`.
         - Shared inner layout: tier label `text-heading-h4`, discount `text-display-l whitespace-nowrap`, description `text-body-m w-[322px]`, vial strip `flex items-start h-[110px]` rendering `Array.from({ length: tier.vialCount })` frames (`relative w-[44px] h-[110px] overflow-hidden shrink-0`) each holding `<div className="absolute left-[-33px] top-0 w-[110px] h-[110px]"><VialImage size="bundle" alt={`${tier.vialsLabel} research vial`} /></div>`.
    2. Create `src/components/sections/FaqSection.tsx` exporting `FaqSectionProps` (`openFaqId: string | null`, `onToggleFaq: (id: string) => void`, `onViewAllFaqs?: () => void`):
       - `<section id="faq" className="w-full bg-white">`, inner `w-full max-w-[1440px] mx-auto px-[320px] py-[112px] flex flex-col items-center gap-[48px]`.
       - Header (`flex flex-col items-center gap-[16px] text-center`): `<p className="text-label-caps text-[#5c0ac0]">{FAQ_SECTION.kicker}</p>`, `<h2 className="text-heading-h1 text-[#0b1b3a] whitespace-nowrap">{FAQ_SECTION.title}</h2>`, `<p className="text-body-l text-[#51607a] w-[640px]">{FAQ_SECTION.subtitle}</p>`.
       - Accordion list (`w-full flex flex-col items-start`): map `FAQ_ITEMS`, computing `const isOpen = openFaqId === item.id;`:
         - Row wrapper `w-full border-b border-[#ece0fa] py-[24px] flex flex-col items-start gap-[10px]`.
         - Trigger `<button type="button" onClick={() => onToggleFaq(item.id)} aria-expanded={isOpen} className="w-full flex items-center gap-[16px] text-left cursor-pointer">`: question `<span className="flex-1 text-[18px] font-semibold leading-[1.6] text-[#0b1b3a]">{item.question}</span>` + `<img src={isOpen ? FAQ_SECTION.minusIcon : FAQ_SECTION.plusIcon} alt="" aria-hidden="true" className="w-[20px] h-[20px] shrink-0" />`.
         - Expanded answer (when `isOpen`): `<p className="text-body-m text-[#51607a] w-full">{item.answer}</p>`.
       - Bottom row (`flex items-center gap-[12px]`): `<p className="text-body-m text-[#51607a] whitespace-nowrap">{FAQ_SECTION.footerPrompt}</p>` + `<Button variant="outline-lilac" shape="pill" iconSrc={FAQ_SECTION.ctaIcon} onClick={onViewAllFaqs}>{FAQ_SECTION.ctaLabel}</Button>`.
    3. Create `src/components/sections/Footer.tsx` exporting `FooterProps` (`onSubscribe?: (email: string) => void`, `onSelectCategory?: (tab: BestSellerTab | 'Lab supplies') => void`):
       - `<footer id="footer" className="w-full bg-white">`, inner `w-full max-w-[1440px] mx-auto pt-[96px] pb-[40px] px-[120px] flex flex-col items-start gap-[56px]`.
       - **Newsletter** (`w-full border-b border-[#e1c8fe] pb-[56px] flex flex-col items-center gap-[20px]`):
         - `<h2 className="text-heading-h2 text-[#0b1b3a] text-center">{FOOTER_NEWSLETTER.title}</h2>`
         - `<p className="text-body-l text-[#51607a] text-center">{FOOTER_NEWSLETTER.subtitle}</p>`
         - `<form>` (`w-[520px] bg-[#fbfaff] border border-[#e1c8fe] rounded-[999px] pl-[20px] pr-[6px] py-[6px] flex items-center gap-[12px]`): `<img src={FOOTER_NEWSLETTER.icon} alt="" aria-hidden="true" className="w-[18px] h-[18px] shrink-0" />`, `<input type="email" value={email} onChange={...} placeholder={FOOTER_NEWSLETTER.placeholder} aria-label="Email address" className="flex-1 min-w-0 bg-transparent text-body-m text-[#0b1b3a] placeholder:text-[rgba(11,27,58,0.6)] outline-none" />`, `<Button type="submit" variant="subscribe" shape="pill">{FOOTER_NEWSLETTER.ctaLabel}</Button>`. Maintain simple local email validation / status feedback cleanly below the pill only after submission so initial layout stays pixel-identical.
       - **Main** (`w-full flex items-start justify-between`):
         - Brand column (`w-[340px] flex flex-col items-start gap-[20px] shrink-0`): `<BrandLogo variant="footer" />`, email row (`flex items-center gap-[10px]`, `FOOTER_BRAND.emailIcon` `18×18`, `<a href={`mailto:${FOOTER_BRAND.email}`} className="text-[16px] font-semibold leading-[1.6] text-[#0b1b3a] hover:text-[#5c0ac0] whitespace-nowrap">{FOOTER_BRAND.email}</a>`), dispatch row (`flex items-center gap-[10px]`, `FOOTER_BRAND.hoursIcon` `18×18`, `<span className="text-body-s text-[#51607a] whitespace-nowrap">{FOOTER_BRAND.hoursText}</span>`).
         - Link columns (`flex items-start gap-[64px] whitespace-nowrap`): map `FOOTER_COLUMNS` into 3 `w-[160px] flex flex-col items-start gap-[14px]` blocks: `<p className="text-label-caps text-[#0b1b3a]">{col.title}</p>` + `<a key={link.label} href={link.href} onClick={...} className="text-body-m text-[#51607a] hover:text-[#5c0ac0]">{link.label}</a>`.
       - **Compliance bar** (`id="compliance" className="w-full bg-[#e9e5fd] rounded-[14px] px-[24px] py-[18px] flex items-center gap-[12px]"`): `COMPLIANCE_BAR.icon` (`18×18`), `<p className="flex-1 text-[14px] font-semibold leading-[1.5] text-[#0b1b3a]">{COMPLIANCE_BAR.text}</p>`, chips (`flex items-start gap-[8px]`): map `PAYMENT_CHIPS` into `<span key={chip} className="bg-white border border-[#e1c8fe] rounded-[6px] px-[12px] py-[6px] text-[10px] font-bold leading-[1.2] tracking-[1.2px] uppercase text-[#51607a] whitespace-nowrap">{chip}</span>`.
       - **Copyright**: `<p className="text-body-s text-[#51607a]">{COMPLIANCE_BAR.copyright}</p>`.

    AVOID: Using NexPept SVG logos or NexPept bottle PNGs in `BundleSection` or `Footer`; every bottle MUST use `<VialImage size="bundle" />` and the footer logo MUST use `<BrandLogo variant="footer" />`.
    USE: `BrandLogo`, `VialImage`, `Button`, `BUNDLE_*`, `FAQ_*`, `FOOTER_*`, `COMPLIANCE_BAR`, and `PAYMENT_CHIPS`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    $hits = Select-String -Path "src\components\sections\BundleSection.tsx","src\components\sections\FaqSection.tsx","src\components\sections\Footer.tsx" -Pattern "nexpept|figma\.com|logo-footer" -CaseSensitive:$false
    if ($hits) { $hits; exit 1 }
  </verify>
  <done>
    `BundleSection.tsx`, `FaqSection.tsx`, and `Footer.tsx` compile cleanly under `tsc --noEmit` with zero NexPept or Figma URL hits and wire `BrandLogo` and `VialImage`.
  </done>
</task>

<task type="auto">
  <name>Assemble all 11 Figma sections in App.tsx and verify full build, assets & white-label purity</name>
  <files>
    src/App.tsx
  </files>
  <action>
    Replace the Phase 1 primitive smoke harness in `src/App.tsx` with the complete 11-section `Landing 2 · Clinical White` storefront page assembled cleanly in exact Figma node `23:3351` vertical order.

    Steps:
    1. Import all 11 section components (`Header`, `HeroSection`, `TrustBar`, `CategoriesSection`, `BestSellersSection`, `QualitySection`, `CoaSection`, `StatsSection`, `BundleSection`, `FaqSection`, `Footer`) plus `PRODUCTS`, `BEST_SELLERS`, `DEFAULT_OPEN_FAQ_ID`, `INITIAL_CART_ITEMS`, `type BestSellerTab`, `type BundleTier`, `type CartItem`, `type Product` from `./data/catalog`.
    2. Maintain clean React state in `App.tsx`:
       - `searchQuery` (`''`)
       - `activeTab` (`'All'` of type `BestSellerTab | 'Lab supplies'`)
       - `showAllProducts` (`false`)
       - `openFaqId` (`DEFAULT_OPEN_FAQ_ID` so item 2 `"What is the return policy?"` starts open)
       - `cartItems` (`INITIAL_CART_ITEMS`, giving initial `Cart (2)` badge)
       - `recentAddedId` (`null`, cleared via timeout or on next interaction)
    3. Compute `visibleProducts`:
       - If `searchQuery.trim()` is non-empty, filter `PRODUCTS` case-insensitively across `name`, `category`, `subtitle`, `slug`, and `dosage`.
       - Else if `activeTab !== 'All'`, filter `PRODUCTS` by `product.category === activeTab`.
       - Else if `showAllProducts`, return all `PRODUCTS`.
       - Else return `BEST_SELLERS` (the exact 8 Figma Best Sellers on initial load).
    4. Implement handlers:
       - `handleSelectCategory(tab: BestSellerTab | 'Lab supplies')`: sets `activeTab(tab)`, clears `searchQuery`, resets `showAllProducts(false)`, and smoothly scrolls `#best-sellers` into view.
       - `handleSearchChange(value: string)`: updates `searchQuery` (and scrolls to `#best-sellers` only if non-empty or leaves user in place cleanly).
       - `handleAddToCart(product: Product)`: increments quantity in `cartItems` (or appends `{ product, quantity: 1 }`) and sets `recentAddedId`.
       - `handleToggleFaq(id: string)`: toggles `prev === id ? null : id`.
       - `handleStartBundle(_tier: BundleTier)`: scrolls cleanly to `#best-sellers` (ready for Phase 3 Cart drawer integration).
    5. Render all 11 sections inside `<div className="min-h-screen w-full bg-white text-[#0b1b3a]">` (`Header`, `<main>` wrapping `HeroSection`, `TrustBar`, `CategoriesSection`, `BestSellersSection`, `QualitySection`, `CoaSection`, `StatsSection`, `BundleSection`, `FaqSection`, and `Footer`).
    6. Run full build, TypeScript check, white-label leak scan across `index.html`, `src/`, `public/`, and `dist/`, and asset reference check confirming every local asset (`vial-unlabeled.png` + 33 SVGs) is present and wired with zero missing files.

    AVOID: Leaving any Phase 1 smoke-test markup (`Phase 1 White-Label Primitives` or `VialImage Scale Verification`) inside `src/App.tsx`.
    USE: Clean section composition in exact Figma order (`Header` -> `HeroSection` -> `TrustBar` -> `CategoriesSection` -> `BestSellersSection` -> `QualitySection` -> `CoaSection` -> `StatsSection` -> `BundleSection` -> `FaqSection` -> `Footer`).
  </action>
  <verify>
    npx.cmd tsc --noEmit
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    npm.cmd run build
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    $hits = Select-String -Path (Get-ChildItem -Recurse -File "index.html","src","public" | ForEach-Object FullName) -Pattern "nexpept|figma\.com/api/mcp/asset|logo-header|logo-footer|NXP-" -CaseSensitive:$false
    if ($hits) { $hits; exit 1 }
    node -e "const fs=require('fs'),p=require('path');const srcFiles=[];(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const fp=p.join(d,e.name);if(e.isDirectory())walk(fp);else if(/\.(ts|tsx)$/.test(e.name))srcFiles.push(fs.readFileSync(fp,'utf8'));}})('src');const all=srcFiles.join('\n');const refs=[...new Set([...all.matchAll(/\/assets\/[a-zA-Z0-9._/-]+/g)].map(m=>m[0]))];const missing=refs.filter(r=>!fs.existsSync(p.join('public',r.slice(1))));const icons=fs.readdirSync('public/assets/icons').map(f=>'/assets/icons/'+f);const unused=icons.filter(i=>!refs.includes(i));console.log({refCount:refs.length,missing,unused});if(missing.length||unused.length)process.exit(1);"
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  </verify>
  <done>
    `npx.cmd tsc --noEmit` and `npm.cmd run build` exit 0, zero forbidden brand/Figma URLs exist across `index.html`/`src`/`public`, and the Node asset audit verifies all 34 local assets (`1` PNG + `33` SVGs) exist on disk and are referenced in `src/` with `missing: []` and `unused: []`.
  </done>
</task>

## Must-Haves
After all tasks complete, verify:
- [ ] All 11 sections (`Header`, `HeroSection`, `TrustBar`, `CategoriesSection`, `BestSellersSection`, `QualitySection`, `CoaSection`, `StatsSection`, `BundleSection`, `FaqSection`, `Footer`) are implemented matching Figma node `23:3351` at 1440px and assembled in `src/App.tsx`
- [ ] Every bottle image uses `VialImage` (`vial-unlabeled.png` + centered `"YOUR LOGO"`) and Header/Footer logos use `BrandLogo` (`"YOUR LOGO"`)
- [ ] All 33 local SVG icons and `vial-unlabeled.png` are actively referenced with zero missing or unused icons and zero external Figma URLs or NexPept references
- [ ] `npx.cmd tsc --noEmit` and `npm.cmd run build` pass with zero errors

## Success Criteria
- [ ] All 3 tasks verified passing
- [ ] Must-haves confirmed
- [ ] Zero regressions or TypeScript/Vite build errors
