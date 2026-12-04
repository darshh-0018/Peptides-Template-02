---
phase: 3
plan: 3
wave: 2
depends_on:
  - "1-PLAN.md"
  - "2-PLAN.md"
gap_closure: false
files_modified:
  - src/components/sections/Header.tsx
  - src/components/sections/HeroSection.tsx
  - src/components/sections/BestSellersSection.tsx
  - src/components/sections/FaqSection.tsx
autonomous: true

must_haves:
  truths:
    - "Header, HeroSection, BestSellersSection, and FaqSection adapt cleanly to 375px (mobile), 768px (tablet), and 1280px with zero horizontal overflow while retaining exact 1440px layout via min-[1440px]:"
    - "Automated headless Chrome verification passes with zero console/page errors and document.documentElement.scrollWidth <= window.innerWidth at 1440px, 1280px, 768px, and 375px"
    - "Automated DOM/CDP tests prove every interactive flow works: CartDrawer bundle discounts (0% at 2 vials, 5% at 3+, 10% at 5+, 20% at 10+) + $250 CAD free shipping, Header live search dropdown + clear, CoaModal, AccountModal, Start a bundle banner, Hero '+' feedback, Best Sellers tabs, View all FAQs expand/collapse, and Footer newsletter validation"
    - "All white-label overrides pass verification: zero NexPept strings, zero external figma.com/api/mcp/asset URLs, BrandLogo renders 'YOUR LOGO', and every VialImage renders /assets/images/vial-unlabeled.png with centered 'YOUR LOGO'"
    - "Full-page browser screenshots at 1440px, 768px, and 375px are captured and compared against .gsd/phases/1/figma-reference.png"
  artifacts:
    - "Responsive src/components/sections/Header.tsx with mobile menu drawer and wrapped search row below lg:"
    - "Responsive src/components/sections/HeroSection.tsx with stacked stage and non-overlapping mobile chips below sm:"
    - "Responsive src/components/sections/BestSellersSection.tsx (1/2/3/4 cols) and FaqSection (fluid padding below 1440px)"
    - ".gsd/phases/3/verify-phase3.mjs verification script and .gsd/phases/3/verify-1440.png, .gsd/phases/3/verify-768.png, .gsd/phases/3/verify-375.png visual proof captures"
  key_links:
    - "All interactive features from Plan 3.1 (live search dropdown, Hero '+' Added state, BestSellers activeBundleTier banner, FaqSection openFaqIds/expand-all) remain intact across responsive edits"
    - "Headless Chrome verification script starts, probes, screenshots, tests, and shuts down vite preview + browser cleanly in one command"
---

# Plan 3.3: Responsive Header, Hero, BestSellers & FAQ + Build, Browser/DOM & Screenshot Verification

## Objective
Complete mobile (`375px`), tablet (`768px`), and `1280px` responsiveness on the remaining 4 dynamic sections (`Header`, `HeroSection`, `BestSellersSection`, `FaqSection`) preserving all Plan 3.1 interactivity and exact `min-[1440px]:` desktop fidelity, then run full TypeScript/Vite build verification, white-label/asset audits, automated Chrome DevTools Protocol (CDP) interactive & overflow tests across `1440px`, `1280px`, `768px`, and `375px`, and multi-viewport screenshot verification against `.gsd/phases/1/figma-reference.png`.

## Context
Load these files for context:
- .gsd/SPEC.md
- .gsd/phases/3/RESEARCH.md
- .gsd/phases/1/figma-reference.png
- src/components/sections/Header.tsx
- src/components/sections/HeroSection.tsx
- src/components/sections/BestSellersSection.tsx
- src/components/sections/FaqSection.tsx

## Tasks

<task type="auto">
  <name>Make Header and HeroSection responsive across 375px, 768px, and 1280px while preserving Plan 3.1 interactivity and 1440px parity</name>
  <files>
    src/components/sections/Header.tsx
    src/components/sections/HeroSection.tsx
  </files>
  <action>
    Update `Header.tsx` and `HeroSection.tsx` cleanly while preserving every interactive hook added in Plan 3.1 (`searchResults` dropdown, clear button, `onCartClick`, `onAccountClick`, `isFeaturedAdded`).

    Steps:
    1. In `src/components/sections/Header.tsx`:
       - Add local `mobileMenuOpen` boolean state (`false` by default).
       - **Utility Bar:** Replace `px-[72px] h-[38px]` with `px-4 sm:px-6 lg:px-10 min-[1440px]:px-[72px] py-1.5 min-[1440px]:py-0 min-h-[38px] min-[1440px]:h-[38px] flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1`. Hide `UTILITY_LINKS` below `md:` (`hidden md:flex items-center gap-[24px]`) and render them inside the mobile drawer below `lg:`. Allow `UTILITY_MESSAGES` to wrap cleanly (`flex flex-wrap items-center justify-center gap-x-4 gap-y-1`), keeping `text-[12px] sm:text-[13px] whitespace-normal sm:whitespace-nowrap`.
       - **Main Bar:** Replace `px-[72px] h-[96px]` with `px-4 sm:px-6 lg:px-10 min-[1440px]:px-[72px] py-3 lg:py-0 lg:h-[96px] flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 lg:gap-4`.
         - Add mobile menu toggle button (`lg:hidden order-1 inline-flex items-center justify-center w-10 h-10 rounded-[10px] border border-[#ece0fa] bg-[#fbfaff] text-[#061a3f] cursor-pointer`, `aria-expanded={mobileMenuOpen}`, `aria-label="Toggle navigation menu"`) using a crisp inline 18px hamburger/X `<svg>`.
         - Logo link: `order-2 shrink-0`.
         - Right actions (`Account` + `Cart (N)`): `order-3 w-auto lg:w-[260px] xl:w-[320px] min-[1440px]:w-[360px] flex items-center justify-end gap-3 sm:gap-[22px] shrink-0`. On `< sm:`, show `Account` label as `hidden sm:inline` (keeping `aria-label="Account"` on button) so `375px` Row 1 (`Menu` + `YOUR LOGO` + `User icon` + `Cart (2)`) has ample horizontal breathing room.
         - Search container + live dropdown: `order-4 lg:order-1 w-full lg:w-[260px] xl:w-[320px] min-[1440px]:w-[360px] shrink-0 relative` so below `lg:` (`< 1024px`) the search bar sits cleanly on Row 2 at full width and the live search dropdown aligns cleanly beneath it.
       - **Category Nav Band:** Wrap the horizontal `CATEGORY_NAV_LINKS` band in `hidden lg:block w-full bg-white border-y border-[#cdb6ea]`, replacing `px-[72px]` and `gap-[40px]` with `px-6 xl:px-10 min-[1440px]:px-[72px]` and `gap-5 xl:gap-7 min-[1440px]:gap-[40px] flex-wrap justify-center min-[1440px]:flex-nowrap`.
       - **Mobile/Tablet Drawer:** When `mobileMenuOpen` is true, render a `lg:hidden w-full bg-[#fbfaff] border-y border-[#cdb6ea] px-4 sm:px-6 py-4 flex flex-col gap-3` panel listing `CATEGORY_NAV_LINKS` (each closing `mobileMenuOpen` and calling `onSelectCategory` when `tabFilter` exists) plus `UTILITY_LINKS` (`Track order`, `FAQ`, `Contact`).
    2. In `src/components/sections/HeroSection.tsx`:
       - Outer container: `pt-8 pb-12 sm:pt-12 sm:pb-16 min-[1440px]:pt-[72px] min-[1440px]:pb-[96px] px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px]`.
       - Row: `w-full max-w-[1200px] mx-auto flex flex-col xl:flex-row items-center justify-between gap-10 xl:gap-8 min-[1440px]:gap-0`.
       - Left copy col: `w-full xl:w-[520px] min-[1440px]:w-[580px] flex flex-col items-start gap-5 sm:gap-6 min-[1440px]:gap-[28px] min-[1440px]:shrink-0`.
         - `h1`: `text-[38px] sm:text-[52px] md:text-[60px] leading-[1.04] tracking-[-1px] font-extrabold min-[1440px]:text-display-l text-[#061a3f] w-full min-[1440px]:w-[580px]`.
         - `p` subcopy: `w-full min-[1440px]:w-[520px] text-body-m sm:text-body-l text-[#51607a]`.
         - CTAs container: `flex flex-wrap items-center gap-[12px]`.
         - Rating text: `text-body-s text-[#51607a] whitespace-normal sm:whitespace-nowrap`.
       - Right visual stage (keep `flex-col xl:flex-row` so the 560x600 stage never squeezes below 560px when side-by-side at >= 1280px, while stacking cleanly at 375px, 768px, and 1024px):
         - Outer card: `relative w-full max-w-[560px] min-[1440px]:w-[560px] min-h-[420px] sm:h-[600px] p-4 sm:p-0 rounded-[24px] sm:rounded-[32px] bg-[#f4f3ff] overflow-hidden flex flex-col items-center justify-between gap-3 sm:block shrink-0`.
         - Background ellipse: `absolute left-1/2 top-[110px] -translate-x-1/2 w-[250px] h-[250px] sm:translate-x-0 sm:left-[70px] sm:top-[70px] sm:w-[420px] sm:h-[420px] pointer-events-none`.
         - Vial box: `relative z-10 w-[260px] h-[260px] sm:z-auto sm:absolute sm:left-[20px] sm:top-[30px] sm:w-[520px] sm:h-[520px]`.
         - On `< sm:`, wrap the two small stat cards (`HPLC 99.63%` + `Ships today`) in `w-full grid grid-cols-2 gap-2 relative z-10 sm:contents`, positioning each card cleanly in flow on `< sm:` (`p-3 rounded-[14px] flex items-center gap-2 bg-white min-w-0`) and restoring exact `sm:absolute sm:left-[24px] sm:top-[120px] sm:px-[16px] sm:py-[14px] sm:rounded-[16px] sm:gap-[10px]` and `sm:absolute sm:left-[350px] sm:top-[330px]` at `>= sm:`!
         - Featured chip (`GLP-1 (S)`): `relative z-10 w-full h-auto min-h-[72px] py-2.5 sm:py-0 sm:h-[76px] sm:absolute sm:left-[24px] sm:top-[500px] sm:w-[512px] pl-4 sm:pl-[20px] pr-[10px] bg-white rounded-[18px] flex items-center gap-3 sm:gap-[14px]`.

    AVOID: Deleting or altering Plan 3.1 props/handlers (`isFeaturedAdded`, live search dropdown, `onCartClick`, `onAccountClick`). Also AVOID `overflow-x-hidden` hacks on `body`/`html` that mask real layout overflow—fix the actual child widths instead!
    USE: `min-[1440px]:` for exact desktop geometry and clean mobile flow below `sm:` / `lg:`.
  </action>
  <verify>
    npx.cmd tsc --noEmit
  </verify>
  <done>
    `Header` and `HeroSection` compile cleanly, keep all Plan 3.1 interactive hooks intact, fit `375px`, `768px`, and `1280px` without horizontal overflow, and match `1440px` Phase 2 layout pixel-for-pixel.
  </done>
</task>

<task type="auto">
  <name>Make BestSellersSection and FaqSection responsive below 1440px while preserving Plan 3.1 state</name>
  <files>
    src/components/sections/BestSellersSection.tsx
    src/components/sections/FaqSection.tsx
  </files>
  <action>
    Update `BestSellersSection.tsx` and `FaqSection.tsx` cleanly while preserving Plan 3.1's `activeBundleTier` banner and `openFaqIds` / `"View all FAQs"` toggle.

    Steps:
    1. In `src/components/sections/BestSellersSection.tsx`:
       - Container: `px-4 sm:px-6 md:px-10 lg:px-12 min-[1440px]:px-[120px] py-16 md:py-20 min-[1440px]:py-[112px] flex flex-col items-start gap-6 sm:gap-[32px]`.
       - Top bar (`Best sellers` + `View all 52 products`): `w-full max-w-[1200px] flex flex-wrap items-center justify-between gap-3`.
       - Heading `h2`: `text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1 text-[#061a3f]`.
       - Bundle tier progress banner (from Plan 3.1): ensure `w-full max-w-[1200px] flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-[20px] sm:py-[14px]` so mobile `375px` wraps cleanly.
       - Product grid: replace bare `grid-cols-4` with `w-full max-w-[1200px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 min-[1440px]:grid-cols-4 gap-x-[20px] gap-y-8 sm:gap-y-[40px]`.
    2. In `src/components/sections/FaqSection.tsx`:
       - Container: replace `px-[320px] py-[112px]` with `px-4 sm:px-6 md:px-12 lg:px-24 min-[1440px]:px-[320px] py-16 md:py-20 min-[1440px]:py-[112px] flex flex-col items-center gap-10 min-[1440px]:gap-[48px]`.
       - Heading `h2`: replace bare `whitespace-nowrap` with `text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.6px] font-extrabold min-[1440px]:text-heading-h1 text-[#0b1b3a] whitespace-normal min-[1440px]:whitespace-nowrap`.
       - Subtitle `p`: replace bare `w-[640px]` with `text-body-m sm:text-body-l text-[#51607a] w-full max-w-[640px] min-[1440px]:w-[640px]`.
       - FAQ question text: `flex-1 text-[16px] sm:text-[18px] font-semibold leading-[1.6] text-[#0b1b3a]`.
       - Bottom prompt + `"View all FAQs"` row: `flex flex-wrap items-center justify-center gap-[12px]`.

    AVOID: Re-introducing `px-[320px]` or `grid-cols-4` unconditionally, and AVOID touching `openFaqIds` / `activeBundleTier` props/behavior from Plan 3.1.
    USE: `min-[1440px]:` for exact desktop parity (`px-[320px]`, `grid-cols-4`, `w-[640px]`).
  </action>
  <verify>
    npx.cmd tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npm.cmd run build
  </verify>
  <done>
    `npx.cmd tsc --noEmit` and `npm.cmd run build` exit 0; `BestSellersSection` scales 1/2/3/4 columns cleanly and `FaqSection` fits `375px` and `768px` cleanly while preserving `>= 1440px` layout.
  </done>
</task>

<task type="auto">
  <name>Run production build, white-label audit, and automated headless Chrome CDP verification + multi-viewport screenshots</name>
  <files>
    .gsd/phases/3/verify-phase3.mjs
    .gsd/phases/3/verify-1440.png
    .gsd/phases/3/verify-768.png
    .gsd/phases/3/verify-375.png
  </files>
  <action>
    Execute end-to-end automated empirical verification of the built site (`dist/`) using `npm.cmd`, Node v24 native `WebSocket` + `fetch`, Google Chrome headless CDP (`C:\Program Files\Google\Chrome\Application\chrome.exe`), and Python PIL/NumPy comparison against `.gsd/phases/1/figma-reference.png`.

    Steps:
    1. Run `npx.cmd tsc --noEmit` and `npm.cmd run build`.
    2. Audit `src/` and `dist/` for white-label compliance:
       - Verify 0 occurrences of `nexpept` (case-insensitive) and 0 occurrences of `figma.com/api/mcp/asset` in `src/` and `dist/`.
       - Verify `public/assets/icons/` contains all 33 non-logo SVG icons and `public/assets/images/vial-unlabeled.png` exists and is non-empty.
    3. Write and execute `.gsd/phases/3/verify-phase3.mjs` (self-contained Node v24 script) that:
       - Starts `npx.cmd vite preview --port 4173 --strictPort` (`shell: true`) and polls `http://127.0.0.1:4173` until HTTP 200.
       - Launches `C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new --disable-gpu --no-first-run --no-default-browser-check --remote-debugging-port=9222 --user-data-dir=<tempDir>` and connects via Node 24 native `WebSocket`. Wraps the entire run in `try { ... } finally { ... }` using `taskkill /pid <pid> /T /F` on Windows for both Chrome and `vite preview` + deletes `<tempDir>` so zero orphaned server/browser processes or temp profile dirs remain. Note: if Windows sandbox blocks spawning `vite preview` or `chrome.exe` listening on a port, request `BypassSandbox: true` ONLY for running this local verification command (never for git).
       - Listens to `Runtime.consoleAPICalled` (`error`) and `Runtime.exceptionThrown` and asserts `0` runtime/console errors throughout the entire run.
       - Evaluates and asserts at **`1440×900`**, **`1280×800`**, **`768×1024`**, and **`375×812`**:
         - `document.documentElement.scrollWidth <= window.innerWidth` (ZERO horizontal overflow at all 4 widths!).
         - At `1440px`: `QualitySection` horizontal timeline (`[class*="w-[1200px]"]`) is visible (`offsetWidth === 1200`), and `BrandLogo` elements contain `"YOUR LOGO"`. At `768px` and `375px`: `1200px` timeline is hidden (`offsetParent === null`) and mobile/tablet stepper is visible.
         - Every visible `<img>` has `complete && naturalWidth > 0`, and every vial image uses `/assets/images/vial-unlabeled.png` with `"YOUR LOGO"` label overlay.
         - Captures full-page PNG screenshots (`Page.captureScreenshot` with `captureBeyondViewport: true` after setting full document height or CDP `Emulation.setDeviceMetricsOverride`) to `.gsd/phases/3/verify-1440.png`, `.gsd/phases/3/verify-768.png`, and `.gsd/phases/3/verify-375.png` (captured BEFORE interactive state mutations so they reflect clean default layout).
       - Executes interactive DOM checks at `1440×900` (and mobile menu check at `375×812`):
         1. Initial state: Header shows `Cart (2)`, 8 Best Sellers cards rendered, FAQ item 2 (`What is the return policy?`) has `aria-expanded="true"` (only 1 open initially).
         2. Live search dropdown: typing `BPC` opens `role="listbox"` search dropdown with matching compound, clicking Clear (`aria-label="Clear search"`) restores 8 Best Sellers.
         3. Category tabs & View all: clicking `Metabolic` tab sets `aria-pressed="true"` and filters cards; clicking `View all 52 products` displays 17 cards.
         4. CartDrawer & bundle discount math: clicking `Cart (2)` opens CartDrawer (`role="dialog"`), initial `2` vials show `$145.00` (`0%` discount) + `"Add 1 more vial"` prompt; clicking `+` to reach `3` vials applies `5%` bundle discount; reaching `5` vials applies `10%` discount; reaching `10` vials applies `20%` discount and unlocks `"Free"` tracked shipping (`>= $250 CAD`); submitting sample checkout displays confirmation containing `YB-ORD-2026`.
         5. Bundle `"Start a bundle"`: clicking `"Start a bundle"` on `5+ vials` tier displays the bundle progress banner inside `#best-sellers`.
         6. `CoaModal`: clicking `"Open the COA library"` opens COA Library dialog displaying `HPLC-UV`, `99.63%`, `Passed`, and closes on `Escape`.
         7. `AccountModal`: clicking `Account` opens Researcher Account dialog, validates/submits order lookup (`YB-1042`, `researcher@example.com`), and closes cleanly.
         8. FAQ `"View all FAQs"`: clicking `"View all FAQs"` opens all 8 FAQ items (`aria-expanded="true"` count === 8), clicking `"Collapse all FAQs"` collapses them back to 0.
         9. Newsletter: submitting invalid email shows error message; submitting `researcher@example.com` shows success status.
    4. Inspect `.gsd/phases/3/verify-1440.png`, `.gsd/phases/3/verify-768.png`, and `.gsd/phases/3/verify-375.png` visually AND run Python PIL/NumPy check comparing downscaled `verify-1440.png` (`195×1024`) structural dimensions & color distribution against `.gsd/phases/1/figma-reference.png` (`195×1024`).

    AVOID: Leaving background `vite preview` or `chrome.exe` processes alive after verification, or invoking `npm`/`npx` instead of `npm.cmd`/`npx.cmd`, or chaining PowerShell commands with `&&`.
    USE: Node v24 `try { ... } finally { ... }` cleanup around `vite preview` and headless Chrome, `npm.cmd`/`npx.cmd`, and exact assertions printing concrete counts/measurements.
  </action>
  <verify>
    npx.cmd tsc --noEmit; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; npm.cmd run build; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; node .gsd/phases/3/verify-phase3.mjs
  </verify>
  <done>
    `tsc --noEmit` and `vite build` pass; zero `NexPept` or external Figma URLs exist; Chrome CDP verification confirms 0 console/page errors, `scrollWidth <= innerWidth` across `1440px`, `1280px`, `768px`, and `375px`, all 9 interactive test scenarios pass, and `.gsd/phases/3/verify-1440.png`, `verify-768.png`, and `verify-375.png` are generated and verified against `.gsd/phases/1/figma-reference.png`.
  </done>
</task>

## Must-Haves
After all tasks complete, verify:
- [ ] `Header`, `HeroSection`, `BestSellersSection`, and `FaqSection` render with zero horizontal overflow at `375px`, `768px`, `1280px`, and `1440px` while retaining `1440px` pixel fidelity
- [ ] Automated Chrome CDP suite verifies all interactive flows (CartDrawer 3+/5+/10+ bundle discounts & `$250 CAD` free shipping, Header live search dropdown, COA Library modal, Account modal, tier-aware `"Start a bundle"`, Hero `+` feedback, `"View all FAQs"`, tabs, newsletter) with 0 console/page errors
- [ ] Screenshots `.gsd/phases/3/verify-1440.png`, `.gsd/phases/3/verify-768.png`, and `.gsd/phases/3/verify-375.png` confirm visual fidelity and clean responsive wrapping
- [ ] White-label integrity verified: zero `NexPept`, zero external Figma URLs, `BrandLogo` (`YOUR LOGO`), and `VialImage` (`vial-unlabeled.png` + centered `YOUR LOGO`)

## Success Criteria
- [ ] All tasks verified passing
- [ ] Must-haves confirmed
- [ ] Zero regressions in build, interactivity, responsiveness, or white-label rules
