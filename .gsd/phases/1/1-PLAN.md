---
phase: 1
plan: 1
wave: 1
depends_on: []
gap_closure: false
files_modified:
  - package.json
  - vite.config.ts
  - tsconfig.json
  - .gitignore
  - index.html
  - src/index.css
  - src/main.tsx
  - src/App.tsx
  - public/assets/images/vial-unlabeled.png
  - public/assets/icons/*.svg
autonomous: true

must_haves:
  truths:
    - "React + Vite + TypeScript + Tailwind CSS project installs cleanly and builds with zero errors using npm.cmd / npx.cmd"
    - "Archivo Google Font (weights 400, 600, 700, 800) is configured in index.html"
    - "All 34 white-label static assets exist locally: 1 unlabeled vial PNG (public/assets/images/vial-unlabeled.png) copied from C:\\Darsh\\Peptides-Template-01\\public\\images\\vial-unlabeled.png and 33 non-logo Figma SVG icons in public/assets/icons/"
    - "Zero NexPept logo SVGs (logo-header.svg, logo-footer.svg), zero NexPept vial PNGs, zero NexPept brand strings, and zero external figma.com/api/mcp/asset URLs exist in index.html, src/, or public/assets/"
  artifacts:
    - "package.json with react, react-dom, vite, typescript, tailwindcss, and @tailwindcss/vite"
    - "vite.config.ts with @vitejs/plugin-react and @tailwindcss/vite plugins"
    - "tsconfig.json with strict TypeScript and react-jsx settings"
    - "index.html loading Google Fonts Archivo (400;600;700;800) with white-label page title"
    - "public/assets/images/vial-unlabeled.png (validated PNG) and public/assets/icons/ (33 validated SVG icons)"
  key_links:
    - "index.html mounts /src/main.tsx which imports src/index.css and src/App.tsx"
    - "Vite production build copies public/assets/ into dist/assets/ (1 PNG + 33 SVGs)"
---

# Plan 1.1: Project Scaffold & White-Label Asset Pipeline

## Objective
Initialize a clean React + Vite + TypeScript + Tailwind CSS v4 project in the workspace root alongside `.gsd/`, configure `Archivo` webfont loading in `index.html` with white-label branding, copy `vial-unlabeled.png` locally, and download and verify all 33 non-logo, non-vial Figma SVG icons from `.gsd/phases/1/RESEARCH.md` before their 7-day MCP URL expiration.

## Context
Load these files for context:
- `.gsd/SPEC.md`
- `.gsd/STATE.md`
- `.gsd/phases/1/RESEARCH.md`

## Tasks

<task type="auto">
  <name>Scaffold React, Vite, TypeScript, and Tailwind CSS configuration</name>
  <files>
    package.json
    vite.config.ts
    tsconfig.json
    .gitignore
  </files>
  <action>
    Create the root project configuration files directly (because the workspace already contains `.gsd/` and `.agents/`), then install dependencies using `npm.cmd`.

    Steps:
    1. Create `package.json` with name `"peptides-storefront"`, `"private": true`, `"type": "module"`, scripts `"dev": "vite"`, `"build": "tsc --noEmit && vite build"`, `"preview": "vite preview"`, `"typecheck": "tsc --noEmit"`, dependencies `"react"` and `"react-dom"`, and devDependencies `"@tailwindcss/vite"`, `"@types/react"`, `"@types/react-dom"`, `"@vitejs/plugin-react"`, `"tailwindcss"`, and `"typescript"`.
    2. Create `vite.config.ts` importing `defineConfig` from `"vite"`, `react` from `"@vitejs/plugin-react"`, and `tailwindcss` from `"@tailwindcss/vite"`, exporting `defineConfig({ plugins: [react(), tailwindcss()] })`.
    3. Create `tsconfig.json` targeting `"ES2022"`, module `"ESNext"`, moduleResolution `"bundler"`, `jsx: "react-jsx"`, `strict: true`, `noEmit: true`, `skipLibCheck: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `isolatedModules: true`, `include: ["src", "vite.config.ts"]`.
    4. Create `.gitignore` ignoring `node_modules/`, `dist/`, `.vite/`, and `*.local`.
    5. Run `npm.cmd install` in the workspace root so `node_modules/` and `package-lock.json` are generated cleanly.

    AVOID: Running `npm` or `npx` without `.cmd` because Windows PowerShell execution policy blocks `npm.ps1`.
    AVOID: Running `npm.cmd create vite@latest .` because it fails or prompts interactively in a non-empty directory containing `.gsd/`.
    AVOID: Naming the package `"nexpept-landing"` or embedding NexPept branding anywhere in configuration files.
    USE: Explicit white-label configuration + `npm.cmd install` so Tailwind v4 (`@tailwindcss/vite`) and strict TypeScript are wired deterministically.
  </action>
  <verify>
    node -e "const fs=require('fs'); const req=['package.json','package-lock.json','vite.config.ts','tsconfig.json','.gitignore','node_modules/react','node_modules/vite','node_modules/tailwindcss','node_modules/@tailwindcss/vite']; const missing=req.filter(p=>!fs.existsSync(p)); if(missing.length){console.error('Missing:',missing); process.exit(1);} const pkg=fs.readFileSync('package.json','utf8'); if(/nexpept/i.test(pkg)){console.error('NexPept found in package.json'); process.exit(1);} console.log('Scaffold OK');"
    npx.cmd tsc --version
  </verify>
  <done>
    All configuration files exist without NexPept branding, `npm.cmd install` exits 0, and `node_modules/` contains `react`, `vite`, `typescript`, `tailwindcss`, and `@tailwindcss/vite`.
  </done>
</task>

<task type="auto">
  <name>Configure index.html with Archivo font and white-label bootstrap src entry</name>
  <files>
    index.html
    src/index.css
    src/main.tsx
    src/App.tsx
  </files>
  <action>
    Create the HTML entry loading the `Archivo` font family and minimal compiling white-label `src/` bootstrap files so Wave 1 passes both typecheck and build cleanly before Plan 1.2 populates full design tokens, brand config, and data.

    Steps:
    1. Create `index.html` with `<!doctype html>`, `<html lang="en">`, `<meta charset="UTF-8" />`, `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`, `<title>Your Brand — Lab-Verified Research Peptides</title>`, Google Fonts `<link rel="preconnect" href="https://fonts.googleapis.com" />`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`, `<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700;800&display=swap" rel="stylesheet" />`, `<div id="root"></div>`, and `<script type="module" src="/src/main.tsx"></script>`.
    2. Create `src/index.css` with `@import "tailwindcss";` as the Tailwind v4 CSS entry (full Figma tokens and typography classes will be added in Plan 1.2).
    3. Create `src/main.tsx` mounting `<StrictMode><App /></StrictMode>` into `document.getElementById('root')!` and importing `./index.css`.
    4. Create a minimal placeholder `src/App.tsx` rendering `<main className="min-h-screen bg-white text-[#061a3f] p-8 font-sans">Your Brand Design System Initializing</main>`.

    AVOID: Omitting weights `600` or `800` from the Google Fonts `Archivo` URL because Figma text styles (`Display/L` 800, `Heading/H1` 800, `UI/Nav` 600) require exact weights `400;600;700;800`.
    AVOID: Putting `"NexPept"` in `<title>` or `src/App.tsx`.
    USE: Standard Google Fonts stylesheet with `Archivo:wght@400;600;700;800&display=swap` and `"Your Brand"` white-label title.
  </action>
  <verify>
    npx.cmd tsc --noEmit
    npm.cmd run build
    node -e "const fs=require('fs'); const html=fs.readFileSync('index.html','utf8'); const app=fs.readFileSync('src/App.tsx','utf8'); if(!html.includes('Archivo:wght@400;600;700;800')||/nexpept/i.test(html+app)){process.exit(1);} console.log('Bootstrap OK');"
  </verify>
  <done>
    `npx.cmd tsc --noEmit` and `npm.cmd run build` exit 0 with zero errors, `index.html` loads `Archivo:wght@400;600;700;800`, and zero NexPept references exist.
  </done>
</task>

<task type="auto">
  <name>Copy unlabeled vial PNG and download/verify all 33 non-logo Figma SVG icons</name>
  <files>
    public/assets/images/vial-unlabeled.png
    public/assets/icons/*.svg
  </files>
  <action>
    Localize ONLY the white-label visual assets: copy `vial-unlabeled.png` from `C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png` and download the 33 non-logo, non-vial Figma SVG icons listed in `.gsd/phases/1/RESEARCH.md` into `public/assets/icons/`.

    Steps:
    1. Create directories `public/assets/images` and `public/assets/icons`.
    2. Copy `C:\Darsh\Peptides-Template-01\public\images\vial-unlabeled.png` to `public/assets/images/vial-unlabeled.png`. Because the source path is outside the active workspace, pass `BypassSandbox: true` on the copy shell command if the sandbox blocks reading `C:\Darsh\Peptides-Template-01\`, then verify `public/assets/images/vial-unlabeled.png` exists, is non-empty (`> 500` bytes), and starts with PNG magic bytes (`0x89 0x50 0x4E 0x47`).
    3. Using ONLY the 33 SVG URLs (`arrow-white.svg` through `lock-compliance.svg`) in `.gsd/phases/1/RESEARCH.md` lines 102-136, download each file via `curl.exe -fsSL "<url>" -o "public/assets/icons/<filename>"` (do not silently ignore non-200 responses).
    4. Validate all 34 assets on disk:
       - `public/assets/images/` contains strictly 1 file (`vial-unlabeled.png`), `> 500` bytes, with valid PNG magic header (`0x89 0x50 0x4E 0x47`).
       - `public/assets/icons/` contains strictly 33 `.svg` files (`> 50` bytes each, containing `<svg`, and preserving intrinsic root `width`/`height` or `viewBox` attributes).
       - Neither `logo-header.svg`, `logo-footer.svg`, nor any of the 10 NexPept vial PNGs exist anywhere in `public/assets/`.
    5. Remove any temporary download script if created, then run `npm.cmd run build` to confirm Vite copies `public/assets/` cleanly into `dist/assets/`.

    AVOID: Downloading the 10 NexPept-labeled vial PNGs (`glp1.png`, `reta50.png`, `ss31.png`, `cjc.png`, `semsel.png`, `mt1.png`, `vip.png`, `ta1.png`, `cagri.png`, `5amino1mq.png`) or the 2 NexPept logo SVGs (`logo-header.svg`, `logo-footer.svg`) — those are replaced by `vial-unlabeled.png` and `BrandLogo`.
    AVOID: Modifying, optimizing, or stripping `width`/`height`/`viewBox` attributes on downloaded SVGs because `figma-design-to-code` requires preserving exact intrinsic dimensions.
    AVOID: Skipping validation of file headers because expired/rate-limited HTTP downloads can write HTML error pages with `.svg` extensions.
    USE: `BypassSandbox: true` if needed for copying `vial-unlabeled.png`, `curl.exe -fsSL` for the 33 SVGs, and strict Node header verification across all 34 assets.
  </action>
  <verify>
    node -e "const fs=require('fs'),path=require('path'); const pngs=fs.readdirSync('public/assets/images'); const svgs=fs.readdirSync('public/assets/icons').filter(f=>f.endsWith('.svg')); if(pngs.length!==1||pngs[0]!=='vial-unlabeled.png'){console.error('Bad images dir:',pngs);process.exit(1);} const b=fs.readFileSync('public/assets/images/vial-unlabeled.png'); if(b.length<500||b[0]!==0x89||b[1]!==0x50||b[2]!==0x4e||b[3]!==0x47){console.error('Invalid vial-unlabeled.png');process.exit(1);} if(svgs.length!==33||svgs.includes('logo-header.svg')||svgs.includes('logo-footer.svg')){console.error('Bad SVG set:',svgs.length);process.exit(1);} for(const f of svgs){const s=fs.readFileSync(path.join('public/assets/icons',f),'utf8'); if(s.length<50||!s.includes('<svg')){console.error('Bad SVG:',f);process.exit(1);}} for(const f of ['index.html','src/App.tsx','src/main.tsx','src/index.css']){const c=fs.readFileSync(f,'utf8'); if(/nexpept/i.test(c)||c.includes('figma.com/api/mcp/asset')){console.error('Disallowed ref in',f);process.exit(1);}} console.log('Verified 1 PNG (vial-unlabeled.png) + 33 SVGs = 34 assets');"
    npm.cmd run build
    node -e "const fs=require('fs'); if(fs.readdirSync('dist/assets/images').length!==1||fs.readdirSync('dist/assets/icons').length!==33) process.exit(1); console.log('dist/assets verified: 1 PNG + 33 SVGs');"
  </verify>
  <done>
    `public/assets/images/vial-unlabeled.png` exists and is a valid PNG, exactly 33 valid non-logo SVG icons exist in `public/assets/icons/`, total verified assets = 34/34, zero NexPept logos/vials exist, and `dist/assets/` mirrors all 34 assets after `npm.cmd run build`.
  </done>
</task>

## Must-Haves
After all tasks complete, verify:
- [ ] `npx.cmd tsc --noEmit` and `npm.cmd run build` pass cleanly with zero errors
- [ ] `index.html` loads `Archivo` weights `400;600;700;800`
- [ ] `public/assets/images/vial-unlabeled.png` and all 33 non-logo Figma SVGs in `public/assets/icons/` are present locally and pass format-header checks
- [ ] Zero `figma.com/api/mcp/asset` URLs, zero NexPept assets, and zero NexPept brand strings appear in `index.html`, `src/`, or `public/`

## Success Criteria
- [ ] All tasks verified passing
- [ ] Must-haves confirmed
- [ ] Clean build output in `dist/` with localized white-label assets
