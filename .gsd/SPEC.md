# SPEC.md — Project Specification

> **Status**: `FINALIZED`
>
> ⚠️ **Planning Lock**: No code may be written until this spec is marked `FINALIZED`.

## Vision
Build a pixel-perfect, white-label peptide storefront landing page based on Figma (`Landing 2 · Clinical White`, file `0mJkVqHJAox65oo2b4ycVG`, node `23:3351`) using React, Vite, TypeScript, and Tailwind CSS. The site must match the Figma 1440px desktop layout, typography, colors, gradients, shadows, and vector iconography while replacing all NexPept branding and bottle photos with a centralized white-label brand config (`"YOUR LOGO"` wordmark/badge, generic brand copy) and the unlabeled vial image (`C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png`) featuring `"YOUR LOGO"` centered on every bottle label.

## Goals
1. **Pixel-Perfect 1440px Fidelity** — Replicate every section, token, border, shadow, gradient, typography scale (`Archivo`), and vector icon from Figma node `23:3351` with zero external temporary Figma URLs remaining in code.
2. **White-Label Branding (`YOUR LOGO`)** — Remove all NexPept logos (`logo-header.svg`, `logo-footer.svg`) and NexPept brand text mentions (`NexPept`, `nexpept.is`, `support@nexpept.is`); replace them with a clean `"YOUR LOGO"` wordmark component in Header & Footer and centralized brand config (`Your Brand`, `support@yourbrand.com`, `yourbrand.com`).
3. **Unified Unlabeled Bottle with Centered `"YOUR LOGO"`** — Use `vial-unlabeled.png` (sourced from `C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png`) for all vial imagery (Hero stage, 6 Category cards, 8 Best Sellers cards, and Bundle tier vial strips), rendering `"YOUR LOGO"` cleanly centered on the white bottle label.
4. **Complete Asset Localization** — Download all 33 non-logo Figma SVG icons/graphics locally into `public/assets/icons/` and copy `vial-unlabeled.png` into `public/assets/images/vial-unlabeled.png`.
5. **Interactive & Responsive Storefront** — Implement working product category tabs, live search filtering, FAQ accordion, newsletter subscription validation, smooth section navigation, an interactive cart drawer with automatic bundle tier discounts (3+/5+/10+ vials), and clean tablet/mobile responsiveness.

## Non-Goals (Out of Scope)
- Multi-page routing or separate backend-powered subpages beyond interactive single-page sections/drawers.
- Backend database, user authentication, payment processing, or real shipping API integration.
- Including any NexPept logo SVGs or NexPept-labeled vial PNGs in the built website.

## Constraints
- **Tech Stack**: React + Vite + TypeScript + Tailwind CSS.
- **Typography**: `Archivo` (weights 400 Regular, 600 SemiBold, 700 Bold, 800 ExtraBold).
- **Assets**: Zero `figma.com/api/mcp/asset/*` URLs at runtime; zero NexPept branding or NexPept bottle assets. All 33 SVG icons downloaded to `public/assets/icons/` and `vial-unlabeled.png` stored at `public/assets/images/vial-unlabeled.png`.
- **Design Source**: Figma node `23:3351` (`Landing 2 · Clinical White`) and its reference render `.gsd/phases/1/figma-reference.png`.

## Success Criteria
- [ ] All 33 non-logo Figma SVG icons and `vial-unlabeled.png` exist locally in `public/assets/`, are non-empty, and zero `figma.com/api/mcp/asset` URLs or NexPept assets/brand strings appear in `src/`.
- [ ] Header and Footer display `"YOUR LOGO"`, and every bottle across Hero, Categories, Best Sellers, and Bundles renders `vial-unlabeled.png` with `"YOUR LOGO"` centered on its white label.
- [ ] Desktop render at `1440px` matches `.gsd/phases/1/figma-reference.png` in layout, spacing, typography, colors, shadows, and proportions across all 10 sections.
- [ ] All interactive controls work: Best Sellers category tabs filter cards, Add to Cart updates `Cart (N)` and opens a functional cart drawer with bundle discount calculation, FAQ items toggle cleanly, search filters compounds, and newsletter form validates email input.
- [ ] Responsive layout renders cleanly on tablet (`768px`) and mobile (`375px`) viewports without horizontal overflow.
- [ ] Production build (`npm run build`) and TypeScript check pass with zero errors.

## Technical Requirements

| Requirement | Priority | Notes |
|-------------|----------|-------|
| React + Vite + TypeScript + Tailwind CSS scaffold | Must-have | Clean modern project setup in workspace root |
| Local Figma SVG icons (33) + `vial-unlabeled.png` | Must-have | Stored in `public/assets/icons/` and `public/assets/images/` |
| Centralized brand config + `BrandLogo` + `VialImage` | Must-have | `"YOUR LOGO"` wordmark & bottle label overlay; zero NexPept references |
| Exact `Archivo` font + Figma color/spacing tokens | Must-have | Match `NexPept/*` text styles and `colour/*` variables |
| Interactive tabs, search, cart drawer, FAQ, newsletter | Must-have | Initial cart badge `Cart (2)`; FAQ item 2 open by default |
| Responsive mobile & tablet breakpoints | Should-have | Fluid scaling below 1440px, exact 1440px desktop layout |

---

*Last updated: 2026-12-04*
