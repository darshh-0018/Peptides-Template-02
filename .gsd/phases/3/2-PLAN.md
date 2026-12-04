---
phase: 3
plan: 2
wave: 1
depends_on: []
gap_closure: false
files_modified:
  - src/components/VialImage.tsx
  - src/components/ProductCard.tsx
  - src/components/sections/TrustBar.tsx
  - src/components/sections/CategoriesSection.tsx
  - src/components/sections/QualitySection.tsx
  - src/components/sections/CoaSection.tsx
  - src/components/sections/StatsSection.tsx
  - src/components/sections/BundleSection.tsx
  - src/components/sections/Footer.tsx
autonomous: true

must_haves:
  truths:
    - "At >= 1440px (min-[1440px]:), VialImage, ProductCard, TrustBar, CategoriesSection, QualitySection, CoaSection, StatsSection, BundleSection, and Footer retain exact Phase 2 pixel dimensions, paddings, grids, typography tokens, and QualitySection 1200x300 horizontal timeline"
    - "At 375px (mobile), 768px (tablet), and 1280px (small desktop), none of these 9 components cause horizontal overflow or clipped text/vials"
    - "QualitySection renders a clean responsive vertical/2-col stepper below 1440px (min-[1440px]:hidden) and the exact 1200x300 horizontal timeline at >= 1440px (hidden min-[1440px]:block)"
    - "White-label overrides remain intact across all modified files: BrandLogo ('YOUR LOGO'), VialImage (vial-unlabeled.png + centered 'YOUR LOGO'), zero NexPept strings, zero Figma asset URLs"
  artifacts:
    - "Responsive src/components/VialImage.tsx and src/components/ProductCard.tsx"
    - "Responsive TrustBar, CategoriesSection, QualitySection, CoaSection, StatsSection, BundleSection, and Footer using min-[1440px]: desktop overrides"
  key_links:
    - "All 1440px-specific fixed widths (w-[386px], w-[1200px], w-[660px], w-[460px], w-[520px], w-[340px], w-[285px], px-[120px]) are scoped under min-[1440px]: so viewports from 375px to 1439px flow fluidly"
    - "Files modified in Plan 3.2 are 100% disjoint from Plan 3.1 to allow safe Wave 1 parallel execution"
---

# Plan 3.2: Responsive Primitives, Mid-Page & Footer Sections (375px / 768px Adaptation with 1440px Parity)

## Objective
Adapt `VialImage`, `ProductCard`, `TrustBar`, `CategoriesSection`, `QualitySection`, `CoaSection`, `StatsSection`, `BundleSection`, and `Footer` cleanly for mobile (`375px`), tablet (`768px`), and intermediate desktop (`1024px–1439px`) viewports while scoping all exact Figma `1440px` measurements under Tailwind v4 `min-[1440px]:` overrides so desktop parity never regresses.

## Context
Load these files for context:
- .gsd/SPEC.md
- .gsd/phases/3/RESEARCH.md
- src/index.css
- src/components/VialImage.tsx
- src/components/ProductCard.tsx
- src/components/sections/TrustBar.tsx
- src/components/sections/CategoriesSection.tsx
- src/components/sections/QualitySection.tsx
- src/components/sections/CoaSection.tsx
- src/components/sections/StatsSection.tsx
- src/components/sections/BundleSection.tsx
- src/components/sections/Footer.tsx

## Tasks

<task type="auto">
  <name>Make VialImage, ProductCard, TrustBar, and CategoriesSection responsive below 1440px</name>
  <files>
    src/components/VialImage.tsx
    src/components/ProductCard.tsx
    src/components/sections/TrustBar.tsx
    src/components/sections/CategoriesSection.tsx
  </files>
  <action>
    Apply mobile-first responsive Tailwind classes while scoping exact `1440px` Figma geometry behind `min-[1440px]:`.

    Steps:
    1. In `src/components/VialImage.tsx`:
       - Change `VIAL_SIZE_SPECS.card.outerClass` from `'w-[285px] h-[300px]'` to `'w-full max-w-[285px] h-full min-[1440px]:w-[285px] min-[1440px]:h-[300px]'` so narrow mobile/2-col tablet product grids never overflow `285px` horizontally while `>= 1440px` remains exact `285×300`.
       - Change `VIAL_SIZE_SPECS.category.outerClass` from `'w-[122px] h-[122px]'` to `'w-[96px] h-[96px] sm:w-[122px] sm:h-[122px]'` so mobile category cards leave ample room for title text.
    2. In `src/components/ProductCard.tsx`:
       - Add `min-w-0` to `<article>` and image container (`h-[240px] sm:h-[270px] min-[1440px]:h-[300px]`).
       - Replace `whitespace-nowrap` on the subtitle + price flex row with `flex items-center justify-between gap-2 w-full min-w-0`: apply `truncate min-w-0` to subtitle and `shrink-0 whitespace-nowrap` to price so long subtitles never push price off narrow columns.
    3. In `src/components/sections/TrustBar.tsx`:
       - Replace `px-[120px] py-[40px]` with `px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px] py-6 sm:py-8 min-[1440px]:py-[40px]`.
       - Replace `flex items-start` with `grid grid-cols-1 sm:grid-cols-2 min-[1440px]:flex min-[1440px]:items-start`.
       - On each pillar: use `min-w-0 px-2 sm:px-4 min-[1440px]:px-[24px] py-3 sm:py-3 min-[1440px]:py-0 min-[1440px]:flex-1 flex items-center gap-[14px]`, apply subtle horizontal divider on mobile (`border-t border-[#cdb6ea] first:border-t-0 sm:border-t-0`) and exact desktop vertical divider (`${index > 0 ? 'min-[1440px]:border-l min-[1440px]:border-[#cdb6ea]' : ''}`), and replace bare `whitespace-nowrap` on the text column with `min-w-0 min-[1440px]:whitespace-nowrap`.
    4. In `src/components/sections/CategoriesSection.tsx`:
       - Container padding: `px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px] py-16 md:py-20 min-[1440px]:py-[112px]`.
       - Heading `h2`: `text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1 text-[#061a3f]`.
       - Cards container: `w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 min-[1440px]:flex min-[1440px]:flex-wrap gap-4 sm:gap-[20px] items-start`.
       - Card button: `w-full min-w-0 min-[1440px]:w-[386px] min-h-[124px] sm:h-[150px] pl-[14px] pr-4 sm:pr-[20px] py-[14px] rounded-[18px] ... min-[1440px]:shrink-0`.
       - Thumbnail box: `w-[96px] h-[96px] sm:w-[122px] sm:h-[122px]` matching `VialImage` `category`.
       - Card text block: replace bare `whitespace-nowrap` with `min-w-0 flex flex-col items-start gap-[6px] min-[1440px]:whitespace-nowrap`.

    AVOID: Using `xl:` (`1280px`) for `1200px` + `px-[120px]` (`1440px`) layouts because `1280px` to `1439px` would overflow horizontally. Always use `min-[1440px]:`. Also AVOID removing centered `YOUR LOGO` label behavior inside `VialImage.tsx`.
    USE: `min-[1440px]:` for all exact `1440px` measurements and `min-w-0` on grid/flex children.
  </action>
  <verify>
    npx.cmd tsc --noEmit
  </verify>
  <done>
    `VialImage`, `ProductCard`, `TrustBar`, and `CategoriesSection` compile cleanly and flow cleanly across `375px` (1-col), `768px` (2-col), `1280px` (2-col/fluid), and `>= 1440px` (exact Phase 2 geometry).
  </done>
</task>

<task type="auto">
  <name>Add dual-layout QualitySection stepper/timeline and make CoaSection and StatsSection responsive</name>
  <files>
    src/components/sections/QualitySection.tsx
    src/components/sections/CoaSection.tsx
    src/components/sections/StatsSection.tsx
  </files>
  <action>
    Adapt `QualitySection`, `CoaSection`, and `StatsSection` so `375px`, `768px`, and `1280px` render cleanly while preserving exact `1440px` parity.

    Steps:
    1. In `src/components/sections/QualitySection.tsx`:
       - Container: `px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px] py-16 md:py-20 min-[1440px]:py-[112px] flex flex-col items-center gap-10 min-[1440px]:gap-[56px]`.
       - Heading `h2`: `text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1 text-[#061a3f]`.
       - Render the **mobile/tablet responsive stepper** with `w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-6 min-[1440px]:hidden`: each step card renders inside a clean clinical surface (`rounded-[18px] bg-white border border-[#ece0fa] p-6 flex items-start gap-4`, keeping the `size-[52px] sm:size-[56px] rounded-[999px]` circle `#5c0ac0` for `highlighted` and `bg-white border border-[#ece0fa]` otherwise, `step.step` in `text-label-caps text-[#5c0ac0]`, `step.title`, and `step.description`), with the 5th step centered cleanly on `md:` if desired (`md:col-span-2 md:max-w-[580px] md:mx-auto md:w-full`).
       - Wrap the **exact `1200x300` horizontal timeline** in `hidden min-[1440px]:block relative w-[1200px] h-[300px]` leaving `COLUMN_CENTERS`, `w-[960px]` `#ece0fa` connecting line, circle sizes (`size-[64px]`), and `top-*` / `left-*` offsets 100% untouched.
    2. In `src/components/sections/CoaSection.tsx`:
       - Container: `px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px] py-16 md:py-20 min-[1440px]:py-[112px]`.
       - Row wrapper: `w-full max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 lg:gap-12 min-[1440px]:gap-0`.
       - Copy column: `w-full lg:w-[420px] min-[1440px]:w-[460px] flex flex-col items-start gap-[20px]`.
       - Heading `h2`: `text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1 text-[#061a3f]`.
       - Description `p`: `text-body-l text-[#51607a] w-full min-[1440px]:w-[440px]`.
       - COA card: `w-full lg:flex-1 min-[1440px]:flex-none min-[1440px]:w-[660px] bg-white border border-[#ece0fa] rounded-[20px] overflow-hidden min-[1440px]:shrink-0`.
       - Card header: `bg-[#fbfaff] px-4 sm:px-[28px] py-5 sm:py-[24px] flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-3`; change `whitespace-pre` on `COA_DOCUMENT.lotLabel` to `whitespace-normal min-[1440px]:whitespace-pre`.
       - Table header and rows: replace rigid `flex items-start` + `w-[220px] w-[220px] w-[164px] shrink-0` with `px-4 sm:px-[28px] py-3.5 sm:py-[14px]` / `py-4 sm:py-[18px] grid grid-cols-[1.1fr_1fr_auto] gap-3 items-center min-[1440px]:flex min-[1440px]:items-start min-[1440px]:gap-0`, and give cells `min-w-0 min-[1440px]:w-[220px] min-[1440px]:shrink-0`, `min-w-0 min-[1440px]:w-[220px] min-[1440px]:shrink-0`, `text-right min-[1440px]:text-left min-[1440px]:w-[164px] min-[1440px]:shrink-0` (plus `px-4 sm:px-[28px]` on footer bar).
    3. In `src/components/sections/StatsSection.tsx`:
       - Container: `px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px] py-14 md:py-16 min-[1440px]:py-[80px]`.
       - Grid: `w-full max-w-[1200px] mx-auto grid grid-cols-2 min-[1440px]:flex min-[1440px]:items-start text-center gap-y-8 min-[1440px]:gap-y-0`.
       - Stat column: `min-w-0 px-3 sm:px-6 min-[1440px]:px-[32px] py-2 min-[1440px]:py-[8px] min-[1440px]:flex-1 flex flex-col items-center gap-[8px] ${index > 0 ? 'min-[1440px]:border-l min-[1440px]:border-[#ece0fa]' : ''}`.
       - Stat value: `text-[34px] sm:text-[44px] leading-none tracking-[-0.8px] font-extrabold min-[1440px]:text-stat-number text-[#061a3f] whitespace-nowrap`.
       - Stat label: `text-body-s sm:text-body-m text-[#51607a] w-full max-w-[230px] min-[1440px]:w-[230px]`.

    AVOID: Mutating `COLUMN_CENTERS` or removing `whitespace-pre` at `1440px` inside `CoaSection` because `>= 1440px` requires exact Phase 2 alignment.
    USE: Dual-layout class toggling (`min-[1440px]:hidden` + `hidden min-[1440px]:block`) in `QualitySection`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
  </verify>
  <done>
    `QualitySection` exposes a responsive stepper `< 1440px` and the exact `1200×300` timeline at `>= 1440px`; `CoaSection` and `StatsSection` wrap without overflow at `375px`, `768px`, and `1280px` while matching `1440px` exactly.
  </done>
</task>

<task type="auto">
  <name>Make BundleSection and Footer responsive below 1440px</name>
  <files>
    src/components/sections/BundleSection.tsx
    src/components/sections/Footer.tsx
  </files>
  <action>
    Update `BundleSection.tsx` and `Footer.tsx` for clean mobile (`375px`), tablet (`768px`), and `1280px` layout without altering `1440px` desktop styling.

    Steps:
    1. In `src/components/sections/BundleSection.tsx`:
       - Container: `px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px] py-16 md:py-20 min-[1440px]:py-[112px] flex flex-col items-center gap-8 min-[1440px]:gap-[40px]`.
       - Title `h2`: `text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1 text-[#2e075e]`.
       - Tiers container: `w-full max-w-[1200px] grid grid-cols-1 md:grid-cols-3 min-[1440px]:flex min-[1440px]:items-end gap-5 min-[1440px]:gap-[20px]`.
       - Tier card: `w-full min-w-0 min-[1440px]:w-[386px] p-6 sm:p-[28px] min-[1440px]:p-[32px] rounded-[20px] flex flex-col items-start gap-[16px] min-[1440px]:shrink-0`.
       - Discount headline: `text-[48px] sm:text-[56px] leading-none tracking-[-1.2px] font-extrabold min-[1440px]:text-display-l whitespace-nowrap`.
       - Description: `text-body-m w-full min-[1440px]:w-[322px]`.
       - Vial strip: `flex items-start h-[110px] max-w-full overflow-hidden`.
    2. In `src/components/sections/Footer.tsx`:
       - Container: `pt-14 md:pt-20 min-[1440px]:pt-[96px] pb-8 min-[1440px]:pb-[40px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px] flex flex-col items-start gap-10 min-[1440px]:gap-[56px]`.
       - Newsletter heading: `text-[28px] sm:text-[34px] leading-[1.1] tracking-[-0.4px] font-extrabold min-[1440px]:text-heading-h2 text-[#0b1b3a] text-center`.
       - Newsletter form: `w-full max-w-[520px] min-[1440px]:w-[520px] bg-[#fbfaff] border border-[#e1c8fe] rounded-[999px] pl-4 sm:pl-[20px] pr-[6px] py-[6px] flex items-center gap-2 sm:gap-[12px]`. Give the Submit `<Button>` `className="px-4 py-3 sm:px-[26px] sm:py-[16px] shrink-0"` so on `375px` (`343px` inner width) the email input keeps plenty of space.
       - Middle row: `w-full flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-8`.
       - Brand column: `w-full lg:w-[300px] min-[1440px]:w-[340px] flex flex-col items-start gap-[20px] min-[1440px]:shrink-0`; allow `FOOTER_BRAND.hoursText` and email to wrap gracefully below `1440px` (`min-[1440px]:whitespace-nowrap` instead of unconditional `whitespace-nowrap`).
       - Link columns wrapper: `w-full lg:w-auto grid grid-cols-2 sm:grid-cols-3 min-[1440px]:flex min-[1440px]:items-start gap-8 min-[1440px]:gap-[64px] min-[1440px]:whitespace-nowrap`, and each column `w-full min-[1440px]:w-[160px] flex flex-col items-start gap-[14px]`.
       - Compliance bar: `w-full bg-[#e9e5fd] rounded-[14px] px-4 sm:px-[24px] py-4 sm:py-[18px] flex flex-col md:flex-row md:items-center gap-3 md:gap-[12px]`, and payment chips wrapper `flex flex-wrap items-start gap-[8px]`.

    AVOID: Letting newsletter button padding or unwrapping `520px` form / `340px + 3*160px` footer columns overflow `375px` or `768px`. Also AVOID dropping `BRAND_CONFIG` copyright/email/BrandLogo values.
    USE: `min-[1440px]:` for exact desktop spacing and `flex-wrap` / responsive grids below `1440px`.
  </action>
  <verify>
    npx.cmd tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npm.cmd run build
  </verify>
  <done>
    `npx.cmd tsc --noEmit` and `npm.cmd run build` exit 0; `BundleSection` and `Footer` adapt cleanly down to `375px` and `768px` while keeping `>= 1440px` geometry identical.
  </done>
</task>

## Must-Haves
After all tasks complete, verify:
- [ ] `VialImage`, `ProductCard`, `TrustBar`, `CategoriesSection`, `QualitySection`, `CoaSection`, `StatsSection`, `BundleSection`, and `Footer` wrap cleanly at `375px`, `768px`, and `1280px`
- [ ] `QualitySection` renders a clean responsive stepper `< 1440px` (`min-[1440px]:hidden`) and the exact `1200×300` horizontal timeline at `>= 1440px` (`hidden min-[1440px]:block`)
- [ ] Exact Phase 2 widths, gaps, paddings, and `@utility` type sizes are preserved under `min-[1440px]:`
- [ ] `npx.cmd tsc --noEmit` and `npm.cmd run build` exit 0 with zero errors

## Success Criteria
- [ ] All tasks verified passing
- [ ] Must-haves confirmed
- [ ] No regressions in tests or build
