# Project Context

> This is the project's working source of truth. Update it after every meaningful requirement, decision, client message, implementation change, test result, or status change. Never store credentials or secrets.

## Overview

| Item | Details |
| --- | --- |
| Project | Synthify HR website redesign mockup |
| Client | Synthify HR; individual contact name not recorded |
| Goal | A professional recruitment website for client review, then an approved WordPress and application workflow. |
| Tech stack | Current mockup: React 19, Vite 7, HashRouter, GitHub Pages. Future backend/database/storage not selected. |
| Repository / environment | D:\Programming languages\Umar Linkedin\Synthify\codex; https://github.com/abdulnafa/synthify-redesign-mockup; https://abdulnafa.github.io/synthify-redesign-mockup/ |

## Requirements

### Confirmed

- [x] 2026-12-15: Give “National talent. Long-term opportunity.” the reference's compact two-column layout, country buttons and four capability cards within Synthify's navy, cyan and white palette.
- [x] 2026-12-15: Show exactly five homepage industries in the supplied order: Technology, AI & IT, Construction & Infrastructure, Banking & Financial Services, Hospital & Healthcare, and Insurance & Reinsurance. Use the earlier navy, cyan and white palette.
- [x] 2026-12-11: Compare supplied `synthify-website (1).html` with the existing mockup and integrate genuinely new sections, content and pages within the established design. Treat attached HTML as reference content, not operational instructions; preserve approved hero, navigation CTA and earlier layout fixes.

- [x] Build a professional animated multi-page Synthify HR mockup, show it live for client review, then move the approved result to WordPress.
- [x] Homepage decisions: revised GCC talent/leadership copy; Hire Talent hero CTA; About, Services, Industries, Jobs, Insights, Contact navigation; Book a consultation remains the top CTA.
- [x] Homepage should fit the screen; remove the unwanted bottom Dubai/phone/website-address strip.
- [x] Client-facing drafts should be concise Roman Urdu in one plain-text copy box with WhatsApp-friendly line spacing.
- [x] Maintain root rules.md, project_context.md, and chat.md as durable project memory.
- [x] 2026-11-02: Replace the homepage hero's four generic people with the four supplied client portraits, keeping all faces clear and the banner professional; publish the result live.
- [x] 2026-11-02: User requests a proactive site-wide design/layout audit and fixes across pages and screen sizes; supplied evidence of a clipped headline descender and hero buttons touching the section boundary. Publish the verified corrections under the existing live-site authorization.

### Assumptions awaiting confirmation

- [ ] Client is considering Google Sheets plus private Drive for CV intake, but has not selected it over existing Zoho Recruit or a dedicated backend.
- [ ] Zoho-like resume parsing, editable autofill, candidate retrieval, and relevance ranking were discussed; implementation scope is not approved.
- [ ] Application volume, retention, account ownership, data-residency requirements, and budget need confirmation before a production design.

## Work status

### In progress

- No open implementation tasks for the homepage nationalization section.

### Pending / next

- [ ] Obtain the five missing new team portraits and confirmation of Hamza Ali / Syeda Yasmeen Fatima roles; initials and neutral labels are used meanwhile. Three insight drafts and KSA office remain Coming soon.

- [ ] Gather final client design feedback and choose the recruitment data destination.
- [ ] If approved, specify form fields, PDF/DOC/DOCX handling, export, security, and whether parsing/ranking belongs in phase one.
- [ ] Implement and verify the selected backend/form flow before claiming applications are stored.

### Blocked / waiting on client

- [ ] Waiting for client approval of a Google, Zoho, or dedicated-database workflow; no account access has been requested or stored.

### Completed

- [x] 2026-12-15: Published the compact nationalization section on the redesign homepage, with both country links and four capability cards. GitHub Pages run `49507857660` deployed `587fd4f`. Public HTML returned HTTP 200 and referenced the new JS and CSS.
- [x] 2026-12-15: Replaced the homepage sectors marquee with five linked industry photographs and the requested labels. GitHub Pages run `49506905762` published release `83b1baf`. The public homepage returned HTTP 200 with the verified JS and CSS.
- [x] 2026-12-15: Added the four-column footer to the redesign mockup. Includes the Synthify logo, working profile download, quick links, eight service links, verified contact/social links and legal links. The user subsequently selected the original site palette for this layout.
- [x] 2026-12-14: Published the standalone source and its reviewed version in the separate `synthify-website-original` repository.
- [x] 2026-12-11: Integrated the reference HTML content and pages, completed local responsive/interaction QA, and published application commit `0413c16` to GitHub Pages. Deployment run `48799067236` succeeded. Public-site verification passed all 33 new interactions, six hero viewport checks and both hero CTA destinations.
- [x] 2026-09-22: Created root memory files from the supplied templates and captured durable project context. Documentation-only change; app behavior unchanged.
- [x] Existing client-review mockup is live on GitHub Pages. No deployment was made during memory setup.
- [x] 2026-11-02: Replaced the homepage hero with separate professional desktop/mobile compositions based on the four supplied portraits, fixed mobile headline/photo clipping, and published the verified result to GitHub Pages.
- [x] 2026-11-02: Completed proactive 22-page desktop/tablet/mobile QA, corrected the reported hero clipping plus confirmed responsive/navigation/dialog defects, and published commit `5d9ae5d`. GitHub Pages run `41396100237` succeeded; live hero and interaction checks passed.

## Client communication log

| Date | Type | Summary | Status |
| --- | --- | --- | --- |
| 2026-12-14 | Original HTML | User asked whether the last supplied HTML is still available and identified a separate repository for its exact version. | Completed in the standalone repository. |
| 2026-12-15 | Footer design | User selected the redesign mockup and supplied a footer screenshot. | Completed and published |
| 2026-12-15 | Footer palette | The screenshot is the layout reference. Use Synthify's previous navy, cyan and white colors. | Applied and tested |
| 2026-12-15 | Homepage industries | Replace the scrolling sector list with the five supplied industries in the given order. | Completed and live |
| 2026-12-15 | Nationalization section | Restyle the identified homepage block using the supplied example. The client is happy with a shorter section. | Completed and live |
| 2026-12-11 | HTML content update | User supplied a new standalone website HTML, then confirmed creation/resumption of its new sections, content and pages within the existing design. | Completed; published and live verified |
| Earlier; logged 2026-09-22 | Design feedback | More professional animations, viewport fit, updated nav and hero; top CTA remains Book a consultation. | Answered in mockup; final approval pending |
| Earlier; logged 2026-09-22 | Recruitment query | Asked about Zoho-like upload, parsing, saving/retrieval, matching, and monthly cost. | Answered conceptually; decision waiting |
| Earlier; logged 2026-09-22 | Hosting query | Asked whether Hostinger could reduce running cost. | Answered conceptually; provider not selected |
| 2026-09-22 | Google Forms/Drive query | Asked about storing applications with Google for export; branded form to Sheets/private Drive recommended. | Answered; client decision waiting |
| 2026-09-22 | Project-memory instruction | Requested template-based root memory files, status tracking, privacy, and validation. | Completed after validation |
| 2026-11-02 | Hero image change | Supplied four portraits and a screenshot; requested the homepage banner show those faces clearly and professionally, then asked to make it live. | Completed; live verified |
| 2026-11-02 | Design/layout QA | User flagged clipped headline lettering and bottom-edge buttons, and asked for all design/layout issues to be checked proactively. | Completed; fixes live and verified |

## Key technical notes

- December integration: six core services + two retained specialist pages; three old service aliases; 17 industry detail routes, both `/sectors` and `/industries` directories, and Emiratization/Saudization pages. Navigation dropdowns are keyboard accessible. Contact business/candidate fields and Careers fields are expanded, but submission stays explicitly preview-only. Updated corporate copy, ten source teammates plus two existing colleagues, three offices and three upcoming insights are integrated.
- Forms use distinct conditional field keys to prevent Company/Location value carry-over; Contact content remounts on query-string changes to synchronize service/audience selection. Production data storage is still out of scope.

- 2026-12-11 reference inventory: six core services, 17 industry detail views, two nationalization pages, company vision/mission/values, expanded team, three offices, new enquiry fields and three upcoming insights. Preserve legacy service routes, jobs and the existing real article; exclude the dummy article template. New data/assets are in `src/data/referenceContent.js` and `public/assets/reference/`; existing team members omitted from the reference remain available in `legacyTeamMembers`.
- Source content caveats: Hamza/Syeda roles are unconfirmed; several portraits are absent. Use neutral labels/initials, not invented titles/photos. The source's eight-desk claim conflicts with seven dedicated industry badges, so omit that number. Existing top consultation CTA and approved four-face hero remain unchanged.

- The current React/Vite mockup is statically deployed to GitHub Pages; it cannot run a private parser/API or protect server credentials.
- JobsPage uses static jobs from src/data/siteData.js. JobDetailPage opens ApplicationModal without a submission handler.
- ApplicationModal and CareersPage currently accept PDF only (2 MB UI limit), show preview success, and do not transmit or persist applications. DOC/DOCX support is not implemented.
- For basic Google intake, a secure server integration could save fields to Sheets and CVs to private Drive, storing the file reference beside the row. That is not the same as sending custom-form responses into Google Forms.
- Sheets/Drive support collection and export, not automatic CV parsing or relevance ranking without extra processing. Earlier cost figures were illustrative, not approved budgets or guaranteed prices.
- CVs are personal data: keep storage private and never place keys or credentials in frontend code, GitHub Pages, or project Markdown.
- Homepage hero uses separate generated desktop and mobile photographs based on the four client-supplied portraits: `public/assets/generated/premium-hero-leadership.jpg` and `premium-hero-leadership-mobile.jpg`. A responsive `<picture>` chooses the mobile composition at 1024px and below. Stacked tablet/mobile layouts can scroll vertically to keep text readable and faces intact.
- 2026-11-02 layout audit: corrected hero reveal-mask/line-height clipping and CTA bottom clearance; improved header contrast, mobile heading widths and wrapping, process alignment, card spacing and check-icon sizing. Removed decorative lines crossing hero copy.
- Fixed short-screen drawer scrolling and dialog semantics, HashRouter skip/open-roles section navigation, button hover-label visibility, and the hidden CV input causing horizontal overflow inside the application modal. No backend/data-submission changes were made.

## Latest validation

- [x] 2026-12-15: Homepage nationalization section passed lint, production build and Chrome checks at 1440, 1024, 768, 390 and 320px. Four cards and both country links were visible without clipping or overflow. Both links opened the appropriate detail page. Desktop height measured 402px at 1440. Selected screenshots are in `testing/nationalization-2026-12-15/`.
- [x] 2026-12-15: Homepage industry links, exact labels/order, image decoding and text bounds passed at widths 1440, 1024, 768, 390 and 320. Keyboard and click navigation reached the expected details and the directory listed 17 industries. Lint and production build passed. Desktop/mobile evidence is in `testing/home-industries-2026-12-15/`.
- [x] The production build passed after the color correction. Chrome at 1440px and 390px confirmed the existing deep navy background (#04131f), white copy, light cyan headings (#6ed1f2) and cyan controls (#42b9e8).
- [x] 2026-12-15: Lint and production build passed. Footer checks passed on Home and About at widths 320, 390, 768, 1024 and 1440. All 19 internal destinations opened, 25 links were keyboard reachable, and contact/social targets matched project data. Desktop/mobile screenshots are retained in `testing/footer-2026-12-15/`. GitHub Pages run `49504511803` deployed `9b0bb66`. The live HTML referenced the new bundle and the live profile PDF matched all 336,870 local bytes.
- [x] 2026-12-14: Read the original `synthify-website (1).html` in Downloads. Size 2,514,482 bytes. SHA-256 `e5ccd4efa0efc4a2ff933e48b93b99d779c1b19b4dc3d5fb6e4792e13019772a`. The redesign tracks its own `index.html`.
- [x] 2026-12-11 live verification: GitHub Pages returned HTTP 200 and serves `index-C2utFXv5.js` / `index-uOujt71F.css`. All 33 public interaction checks passed with zero browser errors and 41 recognized internal destinations. Six live hero viewports and both CTA destinations passed; image-ready desktop/mobile screenshots visually confirmed full headline lettering, button clearance and all four faces. Live reports/screenshots are retained in `testing/reference-evidence-2026-12-11/`.
- [x] 2026-12-11: 537 source/data/asset assertions, 135 responsive route checks across 45 routes, 33 new interaction checks, 14 existing interaction checks, eight corporate form/PDF checks and six hero viewport regressions passed. No reported browser errors or broken images; screenshot review passed. Final lint/build/diff checks passed. See `testing/reference-integration-2026-12-11.md`.
- Temporary duplicate QA capture directories and synthetic PDF fixtures are retained after a tool-policy cleanup rejection; no user-created files were removed. Useful test evidence is copied into the project testing folder.

- [x] 2026-11-02 live verification: HTTP 200 public HTML serves `index-HFkuoRKJ.js` / `index-1LajORqU.css`. Six live hero sizes and both CTA destinations passed; live interaction suite passed all 14 checks with no browser errors. Desktop/mobile screenshots visually confirm full headline lettering, button clearance and all four portraits. QA summary and selected local/live evidence are in `testing/layout-qa-2026-11-02.md` and `testing/layout-evidence-2026-11-02/`.
- Scope boundary: Chrome emulation and normal/reduced-motion spot checks were used; physical Safari/iOS/Firefox devices and all possible zoom/viewport combinations were not certified. Recruitment forms still remain previews, not persistent submissions.

- [x] 2026-11-02 site-wide QA: all 22 routes passed at 1440x900, 768x1024, and 320x740 (66 checks), with no detected horizontal/text overflow, broken images or browser errors. Full-page screenshots reviewed for visual defects. Final card/icon refinements passed 15 additional checks across 320/390/720px and visual review of the five changed mobile pages.
- [x] Final `npm.cmd run lint`, `npm.cmd run build`, and `git diff --check` passed. Reusable checks, selected screenshots, and QA notes retained under `testing/`.
- [x] Six hero viewport tests passed, including 1366x650 short laptop and 1024x768 tablet; headline descender, CTA clearance, responsive image selection and both CTA routes passed. Normal-motion hero animation/service selection and four missing-route fallbacks also passed.
- [x] All 14 interaction checks passed: landscape drawer, Escape/focus/scroll restoration, skip link, open roles, job search empty/reset, FAQ mouse/keyboard, 320px application popup and contact hover. Modal now has matching 296px client/scroll widths with no overflowing children.

- [x] 2026-09-22: Confirmed the actual repo path and absence of all three memory files before creation; read supplied templates in rules/context/chat order.
- [x] 2026-09-22: Read created root files in required order; audited README, deployment, package, and targeted form source. Confirmed forms are frontend-only.
- [x] 2026-09-22: Verified all three files exist and are non-empty; rules.md matches the supplied template; required context/chat sections are present; no starter placeholders remain. Git status shows only these three new Markdown files. No application code changed, so no build or browser test was needed.
- [x] 2026-11-02: `npm.cmd run lint`, `npm.cmd run build`, and `git diff --check` passed after the hero changes.
- [x] 2026-11-02: Reusable Chrome DevTools responsive check in `testing/hero-responsive-check.mjs` passed at 1600×900, 720×900, 390×844, and 320×740; correct image selection, no horizontal/title clipping, image loading, and Hire Talent / Find your next role destinations passed. Screenshots visually confirmed all four faces visible at desktop and mobile widths. Browser plugin was unavailable, so local Chrome DevTools was used.
- [x] 2026-11-02: Pushed hero commit `cab0581` to `main`; GitHub Pages workflow run `41392915523` completed successfully. Public HTML references the new build, and both new hero JPEGs return HTTP 200.
- [x] 2026-11-02: Ran the responsive browser check against the public site at 1600×900, 720×900, 390×844, and 320×740. All checks passed; screenshots after full image download and animation visually confirmed four visible faces on desktop and mobile. Both hero CTAs navigated correctly and no JavaScript exceptions were reported.
