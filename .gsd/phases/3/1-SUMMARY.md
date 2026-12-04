---
phase: 3
plan: 1
completed_at: 2026-12-04T16:32:00+05:30
commits: none (deferred — sandbox .git/index.lock restriction)
---

# Summary: Plan 3.1 — Storefront Interactivity

## Results
- 3/3 tasks completed
- All verifications passed (`npx.cmd tsc --noEmit`, `npm.cmd run build`, zero `NexPept` / `figma.com/api/mcp/asset` matches, white-label overrides verified)
- commits: none (deferred — sandbox .git/index.lock restriction)

## Tasks Completed
| Task | Description | Commit | Status |
|------|-------------|--------|--------|
| 1 | Build interactive `CartDrawer` with quantity controls, 3+/5+/10+ bundle discount tiers, and $250 CAD shipping tracker | Deferred (`.git/index.lock` sandbox restriction) | ✅ |
| 2 | Build interactive `CoaModal` and `AccountModal` using `PRODUCTS`, `BUNDLE_TIERS`, and `BRAND_CONFIG` | Deferred (`.git/index.lock` sandbox restriction) | ✅ |
| 3 | Wire `CartDrawer`, `CoaModal`, `AccountModal`, `Header` live search dropdown, `HeroSection` feedback, `BestSellersSection` bundle banner, and `FaqSection` expand/collapse-all in `App.tsx` | Deferred (`.git/index.lock` sandbox restriction) | ✅ |

## Deviations Applied
None — executed as planned.

*(Environment note: Per `.gsd/STATE.md` and invocation constraints, git commits inside `.git/` are blocked by sandbox `.git/index.lock` permissions and deferred outside sandbox.)*

## Files Changed
- `src/components/CartDrawer.tsx` — Created slide-over research cart drawer (`role="dialog"`, Escape & backdrop dismissal) with `56x56` `VialImage` previews, `-`/`+`/Remove/Clear actions, `calculateBundleDiscount` + `BUNDLE_TIERS` bundle discount progress, `$250 CAD` free tracked Xpresspost shipping bar, and sample checkout confirmation (`${BRAND_CONFIG.lotPrefix}-ORD-2026`).
- `src/components/CoaModal.tsx` — Created accessible COA Library modal (`role="dialog"`) initialized to `retatrutide-10mg` with compound/lot search filtering across all 17 `PRODUCTS`, deterministic lot labels using `BRAND_CONFIG.lotPrefix`, HPLC-UV / Mass spec / USP `<85>` / USP `<233>` table, quick `Add to cart` with `Added` feedback, and `BRAND_CONFIG.supportEmail` lab contact link.
- `src/components/AccountModal.tsx` — Created accessible Researcher Account modal (`role="dialog"`) displaying `BRAND_CONFIG.brandName`, active session cart summary + `View cart` action, automatic `BUNDLE_TIERS` summary, validated Order Status Lookup form (`Order ID` + email regex), and `BRAND_CONFIG.supportEmail` / `BRAND_CONFIG.domain`.
- `src/components/sections/Header.tsx` — Added `onAddToCart` and `onSelectSearchResult` props, search bar focus/outside-click/Escape handling, clear (`×`) button, and live search results popover (`role="listbox"`) with up to 6 `PRODUCTS` matches, jump-to-catalogue, and quick `+ Add` button while preserving `360px × 48px` desktop dimensions.
- `src/components/sections/HeroSection.tsx` — Added `isFeaturedAdded` prop and `#12b76a` checkmark + `"Added"` badge feedback on the featured hero chip `+` button without altering chip height (`76px`).
- `src/components/sections/BestSellersSection.tsx` — Added `activeBundleTier`, `cartCount`, `onDismissBundle`, and `onOpenCart` props and rendered a dismissible tier-aware bundle progress banner directly above the product grid when a bundle tier is active.
- `src/components/sections/FaqSection.tsx` — Updated `openFaqId` to `openFaqIds: string[]` so `DEFAULT_OPEN_FAQ_ID` stays open initially and `"View all FAQs"` / `"Collapse all FAQs"` toggles all 8 FAQ items cleanly.
- `src/App.tsx` — Wired single-source-of-truth state (`isCartOpen`, `isCoaOpen`, `isAccountOpen`, `activeBundleTier`, `openFaqIds`) and handlers (`handleUpdateQuantity`, `handleRemoveFromCart`, `handleClearCart`, `handleToggleAllFaqs`, `handleStartBundle`, `handleSelectSearchResult`), plus mounted `<CartDrawer />`, `<CoaModal />`, and `<AccountModal />`.

## Verification
- `npx.cmd tsc --noEmit` (after Task 1, Task 2, and final Task 3 edits): ✅ Exited 0 (zero TypeScript errors)
- `npm.cmd run build`: ✅ Exited 0 (`tsc --noEmit && vite build`, 49 modules transformed, built in 2.28s)
- `Get-ChildItem -Path src -Recurse -File | Select-String -Pattern "nexpept|figma\.com/api/mcp/asset" -CaseSensitive:$false`: ✅ 0 matches
- Compiled CSS utility check (`dist/assets/*.css`): ✅ Confirmed `.w-[56px]!` / `.h-[56px]!` (`!important`) compiled for compact cart `VialImage` tiles
- White-label check (`BrandLogo.tsx`, `VialImage.tsx`, `brand.ts`): ✅ Preserved `YOUR LOGO`, `/assets/images/vial-unlabeled.png`, and `BRAND_CONFIG`
