---
milestone: NexPept Landing Page v1
version: 1.0.0
updated: 2026-12-04T16:59:00+05:30
---

# Roadmap

> **Current Phase:** 3 - Interactivity, Responsiveness & Verification (Milestone Complete)
> **Status:** verified

## Must-Haves (from SPEC)

- [x] React + Vite + TypeScript + Tailwind CSS scaffolded cleanly in workspace
- [x] All 33 non-logo Figma SVG icons and `vial-unlabeled.png` stored locally in `public/assets/` (zero runtime Figma URLs, zero NexPept branding)
- [x] Exact 1440px pixel-perfect match to Figma node `23:3351` (`Landing 2 · Clinical White`)
- [x] Working client-side interactivity (tabs, search, cart drawer with bundle discounts, FAQ, newsletter)
- [x] Responsive layout at tablet and mobile viewports with zero horizontal overflow

---

## Phases

### Phase 1: Foundation, Assets & Design System
**Status:** ✅ Complete
**Objective:** Scaffold the React + Vite + TypeScript + Tailwind CSS project, download all 33 non-logo Figma SVG icons and copy `C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png` locally, configure `Archivo` typography and exact design tokens, and establish centralized brand config plus reusable UI primitives (`BrandLogo`, `VialImage`, `Button`, `ProductCard`, product/FAQ/COA catalog data).
**Requirements:** REQ-01 (Scaffold), REQ-02 (Local Assets), REQ-03 (Design System & Primitives)

**Plans:**
- [x] Plan 1.1: Project scaffold & local Figma asset download
- [x] Plan 1.2: Design tokens, typography & shared UI primitives + data catalog

---

### Phase 2: Pixel-Perfect Page Sections
**Status:** ✅ Complete
**Objective:** Implement all sections of `Landing 2 · Clinical White` matching the Figma 1440px specification pixel-for-pixel: Header, Hero, Trust Bar, Categories, Best Sellers, Quality Timeline, COA Spotlight, Stats, Bundle & Save, FAQ, and Footer.
**Depends on:** Phase 1

**Plans:**
- [x] Plan 2.1: Align Phase 1 brand/catalog deltas, Button & ProductCard geometry
- [x] Plan 2.2: Top fold & commerce sections (Header, Hero, Trust, Categories, Best Sellers)
- [x] Plan 2.3: Proof, bundle & bottom sections (Quality, COA, Stats, Bundle, FAQ, Footer) + App assembly

---

### Phase 3: Interactivity, Responsiveness & Verification
**Status:** ✅ Complete
**Objective:** Wire interactive state across search, category filtering, Cart drawer with automatic 3+/5+/10+ vial bundle discount tiers, FAQ accordion, and newsletter form; add responsive tablet/mobile breakpoints; and run visual + build verification against the Figma reference screenshot.
**Depends on:** Phase 2

**Plans:**
- [x] Plan 3.1: Interactive storefront drawers/modals & full app state wiring
- [x] Plan 3.2: Responsive breakpoints for primitives & mid/lower sections (375px/768px/1280px)
- [x] Plan 3.3: Responsive Header/Hero/BestSellers/FAQ & Chrome CDP visual/functional verification

---

## Progress Summary

| Phase | Status | Plans | Complete |
|-------|--------|-------|----------|
| 1 | ✅ | 2/2 | 100% |
| 2 | ✅ | 3/3 | 100% |
| 3 | ✅ | 3/3 | 100% |

---

## Timeline

| Phase | Started | Completed | Duration |
|-------|---------|-----------|----------|
| 1 | 2026-12-04 | 2026-12-04 | — |
| 2 | 2026-12-04 | 2026-12-04 | — |
| 3 | 2026-12-04 | 2026-12-04 | — |
