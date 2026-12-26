<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## What stays constant in every version of the site

The site is redesigned in versions, each on its own branch. Keep these the same in all of them unless the user says otherwise:

1. **Structure**: the pages (`/`, `/kitchen`, `/work/<slug>`, 404), the navigation, and the homepage sections in this order: hero, Work(ing/ed), Kitchen, What I do, Where I've been, contact and footer.
2. **Content**: all copy, links, videos, images and case studies in `src/data/` and `src/config/`. Do not rewrite, add or drop content as part of a redesign.
3. **Music and the vinyl record**: the turntable intro, the spinning record in the navbar and its player, and the tracks and artwork (`VinylIntro`, `VinylDeck`, `NavbarMusic`, `useRecordAudio`, `recordAudio.ts`).
4. **"Say hi" button**: it flips to the cat GIF (`Portrait.tsx`, `public/images/say-hi.gif`).
5. **Moving background**: white dots that drift around, with lines connecting them to the cursor (`BackgroundParticles.tsx`). Choose a background colour that white dots show up on, and do not cover the dots across whole sections.

Everything else can change: typography, colour scheme, layout within a section, shapes, spacing, hover effects and other motion. The constant elements can be restyled to match a version, but must keep working the same way.

## Keep the project status current

Whenever you change anything in this project, update [PROJECT_STATUS.md](PROJECT_STATUS.md) in the same task, before you finish. Edit the sections the change affects, including open work and verification, and refresh the "Last updated" date. Record only what was actually done and checked. Skip the update when nothing changed, such as when answering a question.
