# Devansh Kaushik portfolio — project status

**Last updated 27 December 2026** · V2 on `codex/portfolio-version_2` · V3 in review on `portfolio-v3`

The Next.js portfolio builds successfully. The homepage, Kitchen gallery, music player and contact links are in place. All eight case studies are still drafts and can be opened directly by URL. The production URL is unset, and the live deployment has not been verified.

## Versions

| Version | Branch | Look |
| --- | --- | --- |
| V2 | `codex/portfolio-version_2`, checked out in `../portfolio devansh v2`. An earlier state is merged to `master`. | Near-black page with a grid, lime accent, DM Sans and Space Grotesk. |
| V3 “Title sequence” | `portfolio-v3` (pushed to GitHub, not merged) | Mid-century film titles: vermilion page, black cut-paper shapes, hand-cut Londrina Solid lettering with Jost for text. |

[AGENTS.md](AGENTS.md) lists what stays constant in every version: structure, content, music and vinyl record, “Say hi” cat button, and the moving white dots. V3 changes only the styling, plus small markup changes in the hero. Styles for the hidden sections now live in `src/app/optional-sections.css`.

## What’s built

| Area | Current implementation |
| --- | --- |
| Homepage | Responsive hero with an astronaut-on-horse illustration and a “Say hi” sticker that flips to a GIF. White dots drift in the background and connect to the cursor. Sections reveal on scroll. |
| Navigation | Desktop links highlight the active section. The mobile menu supports Escape and returns focus to its button. A skip link and reduced-motion support are included. |
| Work and experience | The Work link jumps to a strip linking to Superteam Earn, One Hand Clap and VORLD. The page lists three capabilities and roles at Superteam Earn, VORLD and One Hand Clap. CoinDCX work is credited under One Hand Clap. |
| Kitchen | The scrolling homepage carousel shows seven Superteam Earn videos. On V3, the full gallery at `/kitchen` adds six from Devansh’s own X account, for 13 in total. Both read from [one list](src/data/kitchenVideos.ts). Poster cards open the original X posts and pause the site music. |
| Music | The vinyl intro leads into a navbar player with artwork, play/pause, previous, next and mute controls. [Nine local tracks](src/config/recordAudio.ts) have matching covers. Playback starts with a random selection and offers an “Enable music” button if the browser blocks autoplay. |
| Contact | The shared footer links to email, X, LinkedIn and Telegram. Optional GitHub and résumé links are empty and hidden. |
| Case studies | Eight static `/work/<slug>` pages include draft notices and next-project navigation. The current homepage omits the case-study grid. |
| Offscreen and Notes | The scrapbook, draft notes and detail dialogs are implemented. [Site configuration](src/config/site.ts) hides both sections with `showOffscreenAndNotes: false`. |
| Build and sharing | Next.js App Router, TypeScript, Tailwind CSS, Motion, Lucide and local fonts. Includes a custom 404, favicon, Open Graph image, robots file, sitemap and [Vercel build configuration](vercel.json). |

## Work still open

- [ ] Make more design versions, each on its own branch, then choose the best one to go live. Leave `master` alone until then.
- [ ] Review the [eight case studies](src/data/projects.ts), replace placeholder illustrations with approved work, confirm contributions and verify outcomes. The drafts cover Superteam Earn, Creative Experiments, CoinDCX, Asgard Finance, VORLD, One Hand Clap, Technical Projects and Independent Concepts.
- [ ] Set `siteConfig.url` to the production HTTPS origin and check sharing metadata and the sitemap. The sitemap is currently empty. Once configured, it will include all eight case studies, including drafts.
- [ ] Verify the current deployment on desktop and mobile. Check the Kitchen posters and X links, music playback and autoplay fallback, navigation, contact links and reduced-motion behavior.
- [ ] If publishing Offscreen and Notes, review the personal details, images and essays before enabling them. Add GitHub and résumé links only if desired.

## Repository work outside the Next.js app

- **Water prototype** — The original WebGL water scene and light/dark toggle remain in [index.html](index.html), [styles.css](styles.css) and [water.js](water.js). It includes a floating cat on a lily pad, daytime and sleeping animations, and a speech bubble on click. The old static builder is retired.
- **Playlist artwork** — The `playlist-cover-art/` folder contains 266 images in `fav` and 13 in `old`. A ZIP copy is also present. The player uses [public/music/old/](public/music/old/) independently of this collection.

## Milestones

| Date | Change |
| --- | --- |
| 5–7 Aug 2026 | Built the interactive water site, configured static deployment and excluded generated output from Git. |
| 27 Nov 2026 | Built portfolio v2 and the Kitchen gallery in Next.js (`86df448`). |
| 28 Nov 2026 | Added the vinyl player and X links (`7728663`), then simplified the homepage and updated contact links (`6994253`). The local `origin/master` reference records the merge at `649f7fd`. |
| 26 Dec 2026 | Created this status file and added a rule to [AGENTS.md](AGENTS.md) to update it with every project change. |
| 26 Dec 2026 | Committed the water prototype cat and the playlist artwork collection. |
| 26 Dec 2026 | Designed V3 on `portfolio-v3` and recorded the constants for all versions in AGENTS.md. |
| 26 Dec 2026 | Updated the hero copy on V3: new headline and intro, “Internet Culture” in the disciplines, and no name under the astronaut. |
| 26 Dec 2026 | Added six videos from Devansh’s X account to the `/kitchen` gallery on V3. |
| 27 Dec 2026 | Changed the V3 hero headline to “Making, breaking, consuming the internet.” and reduced its size slightly so it stays on four lines on desktop. |
| 27 Dec 2026 | Removed CoinDCX from the Work(ing/ed) strip on V2 and V3. Brought V3’s headline and six extra Kitchen videos to V2. |

## Verification

**V3, 26 December 2026:** Lint, type checks and the production build passed. Checked in headless Chrome at five widths from 320 to 1440 px with no sideways overflow or console errors. The turntable intro, music panel, cat flip and cursor lines all worked. Offscreen, Notes and their dialogs are still hidden and were not checked in the new style. Not tested on a physical phone or in other browsers.

**V3 edits, 27 December 2026:** Lint, type checks and the production build passed. The new headline and three-link work strip were checked in headless Chrome screenshots at phone, tablet and desktop widths.

**V2:** On 26 December 2026, `npm run lint`, `npm run typecheck` and `npm run build` all passed locally. The build generated the homepage, Kitchen and all eight case-study pages. This check did not exercise browser interactions or external services.

[VERIFICATION.md](VERIFICATION.md) records earlier browser and HTTP checks. It predates the latest homepage, contact and music changes. For setup and editing instructions, see the [README](README.md), [content guide](CONTENT_GUIDE.md) and [asset inventory](ASSET_INVENTORY.md). Some older descriptions of placeholder content and disabled links have since changed.
