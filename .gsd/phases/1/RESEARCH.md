---
phase: 1
researched_at: 2026-12-04
discovery_level: 1
---

# Phase 1 Research — Figma Design System & White-Label Asset Manifest

## Objective
Document the exact Figma tokens, typography, component structure, white-label brand/bottle overrides, and all 34 local assets (33 Figma SVG icons + `vial-unlabeled.png`) for `Landing 2 · Clinical White` (Figma file `0mJkVqHJAox65oo2b4ycVG`, node `23:3351`).

## Discovery Level
**Level 1** — Direct extraction from Figma MCP `get_design_context`, `get_variable_defs`, `.gsd/phases/1/figma-reference.png`, and `C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png`.

## Key Decisions

### Decision 1: White-Label Brand & Copy Overrides
- **Header & Footer Logo:** Replace `imgLogo` and `imgLogo1` (NexPept SVGs) with a reusable `BrandLogo` component rendering a clean, crisp `"YOUR LOGO"` placeholder badge/wordmark matching the header (`132×62.5px` slot) and footer (`200×94.7px` slot) footprint in `#061a3f` / `#5c0ac0`.
- **Centralized Brand Config (`src/data/brand.ts` or in `src/data/nexpept.ts`):**
  - `brandName`: `"Your Brand"`
  - `logoText`: `"YOUR LOGO"`
  - `domain`: `"yourbrand.com"`
  - `supportEmail`: `"support@yourbrand.com"`
  - `lotPrefix`: `"YB"` (e.g., `Lot YB-RETA-02` in COA card, or keep generic `Lot YB-RETA-02`)
  - Replace all `"NexPept"`, `"nexpept.is"`, and `"support@nexpept.is"` occurrences in FAQ and Footer using this centralized config.

### Decision 2: Unified Unlabeled Bottle (`vial-unlabeled.png`) + Centered `"YOUR LOGO"` Overlay
- **Source File:** `C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png` → copy to `public/assets/images/vial-unlabeled.png`.
- **Visual Geometry of `vial-unlabeled.png`:** Transparent-background front-facing glass peptide vial with red flip-off cap and blank matte-white cylindrical label centered horizontally on the vial body (approx `top: 42%` to `84%` vertically, centered horizontally).
- **Reusable `VialImage` Component:** Renders `public/assets/images/vial-unlabeled.png` with `"YOUR LOGO"` cleanly centered on the white bottle label across:
  - Hero visual stage (`520×520` container)
  - 6 Category card thumbnails (`122×122` container)
  - 8 Best Sellers product cards (`300×300` inside `285×300` tile)
  - Bundle tier overlapping vial strips (`44×110` clipped frames containing `110×110` vial instances)
- Ensure `"YOUR LOGO"` on the label scales proportionally to the container size (using `cqw` / percentage sizing or explicit `size` variant: `"hero" | "card" | "category" | "bundle"`) so it never overflows the white label edge at small sizes like `110×110` or `122×122`!

### Decision 3: Tailwind CSS & `Archivo` Typography
- Use React + Vite + TypeScript + `@tailwindcss/vite` (Tailwind v4).
- Load Google Fonts `Archivo` weights `400;600;700;800` in `index.html`.
- On Windows PowerShell, execute npm scripts using `npm.cmd` (not `npm`) due to execution policy restrictions on `npm.ps1`.

## Design Tokens (from `get_variable_defs` & `get_design_context`)

### Colors
| Token / Role | Hex / Value | Usage |
|---|---|---|
| `--colour-navy` | `#061a3f` | Primary headings, Dark button bg, Add-to-cart btn bg, product price, Hero H1 |
| `--colour-ink` | `#0b1b3a` | Account/Cart/Nav text, FAQ questions, COA test labels, compliance text |
| `--colour-muted` | `#51607a` | Body copy, utility bar text, product mg/price subtitle, footer links |
| `--colour-white` | `#ffffff` | Page canvas, card backgrounds, Secondary button bg |
| `--colour-line` | `#d6e4f5` | Utility bar bottom border, Secondary button border |
| `--colour-success` | `#12b76a` | COA "Passed" badge text |
| `--colour-purple` | `#5c0ac0` | Highlighted "Lab-verified", "COA Library" nav, category labels, section kickers, active tab bg, discount headline, timeline steps 1-3 circles |
| `--colour-purple-deep` | `#2e075e` | Bundle section heading, "3+ vials"/"5+ vials" labels, "10+ vials" Best Value card bg |
| `--colour-surface-tint` | `#fbfaff` | Utility bar bg, search input bg, Trust strip bg, Category thumbnail tile bg, Product card image tile bg, Quality section bg, Bundle section bg, COA header/footer bg, Newsletter input bg |
| `--colour-border-lilac-light` | `#ece0fa` | Category cards, inactive tabs, COA card, Quality timeline line & step 4-5 circles, Bundle white cards, Stats dividers, FAQ row dividers, Secondary bundle/FAQ buttons |
| `--colour-border-lilac-mid` | `#cdb6ea` | Category nav top/bottom borders, Trust pillar vertical dividers |
| `--colour-border-lilac-strong` | `#c293fc` | Search input border, Hero badge border, Trust strip top/bottom borders |
| `--colour-border-newsletter` | `#e1c8fe` | Newsletter bottom border, Email form border, Payment chip borders |
| `--colour-compliance-bg` | `#e9e5fd` | Footer compliance strip background |
| `--colour-coa-pill-bg` | `#f1f1f3` | COA "Passed" pill background |
| `--colour-purity-pill-bg` | `#e7f8ef` | Hero floating card check circle background |
| Primary Button Gradient | `linear-gradient(167.08deg, rgb(34, 176, 242) 0%, rgb(10, 132, 232) 50%, rgb(10, 92, 184) 100%)` | Primary button variant |
| Subscribe Button Gradient | `linear-gradient(158.2deg, rgb(206, 166, 255) 0%, rgb(138, 56, 239) 50%, rgb(92, 10, 192) 100%)` | Footer newsletter Subscribe button |

### Shadows
- Floating hero cards & product chip: `0px 12px 16px rgba(6, 26, 63, 0.08)`
- COA Certificate card: `0px 24px 48px -12px rgba(92, 10, 192, 0.30)`
- Bundle Best Value card: `0px 24px 24px #e3ceff`
- Subscribe button drop shadow: `0px 10px 12px #d7cffd`
- Primary button drop shadow: `0px 10px 12px rgba(10, 132, 232, 0.35)`

### Typography Scale (`Archivo`)
| Figma Style | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|
| `Display/L` | `72px` | `800` | `1` | `-1.8px` (`-0.025em`) |
| `Heading/H1` | `56px` | `800` | `1.04` | `-1.12px` (`-0.02em`) |
| `Heading/H2` | `40px` | `800` | `1.08` | `-0.6px` (`-0.015em`) |
| `Stat/Number` | `52px` | `800` | `1` | `-1.04px` (`-0.02em`) |
| `Heading/H4` | `20px` | `700` | `1.25` | `-0.1px` (`-0.005em`) |
| `UI/Price` | `22px` | `800` | `1.1` | `-0.22px` (`-0.01em`) |
| `Body/L` | `18px` | `400` | `1.6` | `0` |
| `Body/M` | `16px` | `400` | `1.6` | `0` |
| `Body/S` | `14px` | `400` | `1.5` | `0` |
| `UI/Nav` | `15px` | `600` | `1.2` | `0` |
| `UI/Button` | `15px` | `700` | `1.2` | `0` |
| `Label/Caps` | `12px` | `700` | `1.2` | `1.44px` (`0.12em`) |

## Complete 34-Asset Manifest

### Local Vial Image (`public/assets/images/`)
> Copy from `C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png` (requires reading outside workspace — use `BypassSandbox: true` only for this copy command if sandbox blocks it).
> Do NOT download the 10 NexPept vial PNGs (`glp1.png`, `reta50.png`, etc.) or the 2 NexPept logo SVGs (`logo-header.svg`, `logo-footer.svg`).

| Local Filename | Source | Usage |
|---|---|---|
| `vial-unlabeled.png` | `C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png` | Unified bottle image for Hero, all 6 Category cards, all 8 Best Seller product cards, and all Bundle tier vials |

### 33 Vector Icons & Decorative SVGs (`public/assets/icons/` — Download via `curl.exe -L`)
> **CRITICAL:** These Figma MCP asset URLs expire after 7 days. Download all 33 into `public/assets/icons/` during Plan 1.1.

| Local Filename | Figma Var | Source URL |
|---|---|---|
| `arrow-white.svg` | `imgArrow` | `https://www.figma.com/api/mcp/asset/ec152202-8507-41a4-b643-427641769e66.svg` |
| `arrow-dark.svg` | `imgArrow1` | `https://www.figma.com/api/mcp/asset/a10276c6-4b75-4d05-8f54-2ec9b926b34a.svg` |
| `shield-utility.svg` | `imgIconShield` | `https://www.figma.com/api/mcp/asset/a96a710b-f2a7-4df1-b231-2e6fb371470e.svg` |
| `truck-utility.svg` | `imgIconTruck` | `https://www.figma.com/api/mcp/asset/19801b3f-bc91-471d-9c19-8afa7cf2a80b.svg` |
| `search-header.svg` | `imgIconSearch` | `https://www.figma.com/api/mcp/asset/05149226-eebe-4cd2-93fe-7dcbbef39b4c.svg` |
| `user.svg` | `imgIconUser` | `https://www.figma.com/api/mcp/asset/3059cf88-a47f-4689-a069-dea59ab4eeba.svg` |
| `bag-header.svg` | `imgIconBag` | `https://www.figma.com/api/mcp/asset/d9d1a8db-2fa0-4dd8-87be-12276f3e5671.svg` |
| `badge-dot.svg` | `imgEllipse` | `https://www.figma.com/api/mcp/asset/51149675-adf5-4f1e-a82c-107ac7f2119c.svg` |
| `star.svg` | `imgIconStar` | `https://www.figma.com/api/mcp/asset/b8be3eb9-85b1-49c6-a06c-57bd950c8189.svg` |
| `hero-ellipse.svg` | `imgEllipse1` | `https://www.figma.com/api/mcp/asset/1c744198-fdc7-4c9d-95eb-69c1a32e6818.svg` |
| `check-hero.svg` | `imgIconCheck` | `https://www.figma.com/api/mcp/asset/8c96f81a-8c63-44bb-8d9b-15475efff351.svg` |
| `clock-hero.svg` | `imgIconClock` | `https://www.figma.com/api/mcp/asset/f2c1f2f4-c749-40e1-9906-0475dfb823fc.svg` |
| `plus-hero.svg` | `imgIconPlus` | `https://www.figma.com/api/mcp/asset/1b47514b-d999-49e5-8694-910956f5e7fd.svg` |
| `flask-trust.svg` | `imgIconFlask` | `https://www.figma.com/api/mcp/asset/b1611ed2-e7be-4ff2-b984-d6e522f10c69.svg` |
| `doc-trust.svg` | `imgIconDoc` | `https://www.figma.com/api/mcp/asset/d5d19bfc-637d-4eff-86e5-bfc08e231911.svg` |
| `shield-trust.svg` | `imgIconShield1` | `https://www.figma.com/api/mcp/asset/fecf6727-bb35-4d89-8c1c-ac39c9907f80.svg` |
| `truck-trust.svg` | `imgIconTruck1` | `https://www.figma.com/api/mcp/asset/4c1a9f2d-b8df-4138-adca-c4e2d4573224.svg` |
| `arrow-purple-sm.svg` | `imgIconArrow` | `https://www.figma.com/api/mcp/asset/02836fac-06cf-4b15-9a2c-786a7f372aba.svg` |
| `arrow-purple-md.svg` | `imgIconArrow1` | `https://www.figma.com/api/mcp/asset/c994ce3a-9a42-429f-a163-01d3ca0751da.svg` |
| `bag-card.svg` | `imgIconBag1` | `https://www.figma.com/api/mcp/asset/ee0ca55c-7fd7-46a5-8d85-397032a3ab6f.svg` |
| `flask-quality.svg` | `imgIconFlask1` | `https://www.figma.com/api/mcp/asset/5984b611-beaf-46d1-ae8f-9a1cc710adaa.svg` |
| `search-quality.svg` | `imgIconSearch1` | `https://www.figma.com/api/mcp/asset/d69e6c9b-9888-4d0b-8756-4cea93ca0b89.svg` |
| `doc-quality.svg` | `imgIconDoc1` | `https://www.figma.com/api/mcp/asset/3ea32dd1-d077-4e92-bd8a-4c67c435d54f.svg` |
| `barcode-quality.svg` | `imgIconBarcode` | `https://www.figma.com/api/mcp/asset/28309247-36d3-487e-9c94-f1cc25edd94e.svg` |
| `check-coa.svg` | `imgIconCheck1` | `https://www.figma.com/api/mcp/asset/877b02b4-e025-40b7-9766-f5ccf741b859.svg` |
| `doc-coa.svg` | `imgIconDoc2` | `https://www.figma.com/api/mcp/asset/6c3e0626-26ac-4da9-b469-612d951e0ba6.svg` |
| `arrow-purple-btn.svg` | `imgArrow2` | `https://www.figma.com/api/mcp/asset/49746c2d-97df-47a5-a583-9920b8b53458.svg` |
| `plus-faq.svg` | `imgIconPlus1` | `https://www.figma.com/api/mcp/asset/9e50bbed-038c-4b41-a577-c832f99bbf90.svg` |
| `minus-faq.svg` | `imgIconMinus` | `https://www.figma.com/api/mcp/asset/62cbd26c-7c2d-4697-9eff-54bf91421f04.svg` |
| `mail-newsletter.svg` | `imgIconMail` | `https://www.figma.com/api/mcp/asset/2df0508d-304e-4f6e-868c-89976d75f35a.svg` |
| `mail-footer.svg` | `imgIconMail1` | `https://www.figma.com/api/mcp/asset/d486a111-9f4a-4c92-97df-b265c2021180.svg` |
| `clock-footer.svg` | `imgIconClock1` | `https://www.figma.com/api/mcp/asset/4bec3232-41ee-4945-aef9-419457d07109.svg` |
| `lock-compliance.svg` | `imgIconLock` | `https://www.figma.com/api/mcp/asset/e8328c25-4cdd-4707-aa0b-382b8ae2b363.svg` |

## Page Section Inventory (1440px Canvas)
1. **Header**: Utility bar (`h-[38px]`, `px-[72px]`, `#fbfaff`) + Main bar (`h-[96px]`, `px-[72px]`, Search `w-[360px] h-[48px]`, `BrandLogo` `132×62.5`, Account + `Cart (2)`) + Category nav (`h-[56px]`, 9 links with `COA Library` in `#5c0ac0`).
2. **Hero**: `pt-[72px] pb-[96px] px-[120px]`, 2 columns (`w-[580px]` copy + `560×600` visual stage with radial gradient, `hero-ellipse.svg`, `VialImage` (`vial-unlabeled.png` + `"YOUR LOGO"`), purity card `top-[120px] left-[24px]`, dispatch card `top-[330px] left-[350px]`, product chip `top-[500px] left-[24px] w-[512px] h-[76px]`).
3. **Trust**: `px-[120px] py-[40px]`, `#fbfaff`, 4 equal pillars with `#cdb6ea` left dividers.
4. **Categories**: `px-[120px] py-[112px]`, H1 + subtitle + 3×2 grid (`gap-[20px]`, 6 cards `w-[386px] h-[150px]`, each with `VialImage`).
5. **Best sellers**: `px-[120px] py-[112px]`, H1 + "View all 52 products" link, 7 tabs, 4×2 grid (`gap-x-[20px] gap-y-[40px]`, 8 cards `w-[285px]`, each with `VialImage`).
6. **Quality**: `px-[120px] py-[112px]`, `#fbfaff`, H1 + subtitle + 5-step horizontal timeline (`w-[1200px]`, connecting line, steps 01-03 purple circles, steps 04-05 white bordered circles).
7. **COA**: `px-[120px] py-[112px]`, 2 columns (`w-[460px]` copy + `w-[660px]` Certificate document card with 4 test rows & purple shadow).
8. **Stats**: `px-[120px] py-[80px]`, 4 columns (`52`, `100%`, `2 PM`, `5.0 / 5`).
9. **Bundle**: `px-[120px] py-[112px]`, `#fbfaff`, H1 + subtitle + 3 cards aligned to bottom (`items-end`, `w-[386px]`, 3+ vials 5% off, 5+ vials 10% off, 10+ vials 20% off Best Value dark `#2e075e` card with overlapping `VialImage` strips).
10. **FAQ**: `px-[320px] py-[112px]`, kicker + H1 + subtitle + 8 accordion items (item 2 "What is the return policy?" open by default using centralized brand email) + "Didn't find it? View all FAQs".
11. **Footer**: `pt-[96px] pb-[40px] px-[120px]`, Newsletter block + Brand (`BrandLogo` `"YOUR LOGO"`, centralized email) & 3 link columns (`Shop`, `Support`, `Company`) + Compliance bar (`#e9e5fd`, 4 payment chips) + centralized copyright.

## Patterns to Follow
- Preserve SVG intrinsic `width`/`height` attributes and avoid stretching SVGs via mismatched `100%` overrides.
- Use `max-w-[1440px]` / `w-full` fluid wrappers around fixed `1200px` desktop content containers so `1440px` matches Figma pixel-for-pixel while smaller viewports remain responsive.
- Centralize all brand copy in one config module so changing `YOUR LOGO` / `Your Brand` / `support@yourbrand.com` updates Header, Footer, Vial labels, FAQ, and Compliance text in one place.
