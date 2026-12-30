# northsouthlabs.co

Portfolio site for North South Labs, served by Vercel at
[northsouthlabs.co](https://northsouthlabs.co). A single-page Vite + React + Tailwind app.

## Contents

| Path | Purpose |
| --- | --- |
| `index.html` | Vite entry: metadata, fonts, and the `#root` element |
| `src/data.ts` | All page copy and the architecture diagram data. Edit text here |
| `src/App.tsx` | Page layout: nav, hero, project deck, method, contact. `src/Reel.tsx` is the 3D row of project clips and `src/shots.ts` lists the clips |
| `src/Diagram.tsx` | Draws each architecture diagram from the grid data in `data.ts` |
| `src/hooks.ts` | Scroll reveal and the hero's contour animation |
| `src/styles.css` | Site styles. Tailwind is loaded here for the `components/ui` pieces |
| `src/components/ui/` | Components copied from Magic UI (as listed on 21st.dev): browser frame, border beam, number ticker, blur fade |
| `public/` | Files served as they are: `threshold.html`, `og.png`, `og-source.html`, icons, `robots.txt`, `sitemap.xml`, and `shots/` (project clips and their poster stills) |
| `vercel.json` | Build settings, routing, headers, and the Threshold download redirects |

## Deploying

The Vercel project `northsouthlabs-co` is connected to this repo, so **a push to `main` deploys
to production**. `vercel.json` sets the framework, build command and output directory, so the
project's dashboard settings do not need to match.

It was CLI-only (`vercel --prod`) until 2026-08-22, which is worth knowing because the failure
mode of a manual deploy is silence — the sibling Archive project sat a day behind five merged
commits without anything indicating it.

If the connection ever needs redoing, note that `vercel git connect` reads the local `origin`
and cannot parse this repo's SSH alias (`git@github-nslabs:…`, which selects the right key for
the nslabs account); it also ignores a URL passed as an argument. Point `origin` at
`https://github.com/allen-nslabs/northsouthlabs.co.git` for the length of the connect, then
restore the alias — pushing depends on it.

## Routing

`vercel.json` holds the Threshold download redirects and two site-wide headers
(`X-Content-Type-Options` and `Referrer-Policy`). The rewrite that once served the Archive under
`/ai/archive` was removed in commit `180b0e3`, so this site no longer shares an origin with it.

## Airport Day playtest

The unlisted page at `/airport-day` offers the Apple silicon preview through `/airport-day/mac`. The public [release repository](https://github.com/allen-nslabs/airport-day-releases/releases) contains a README and published packages only. Keep project history, source, saves and authoring files private.

For a new preview, test the extracted app, verify its signature, review notices and confirm the scope of publication. Use a new tag and versioned ZIP with a matching `SHA256SUMS.txt`. Refresh the page, screenshots, checksum and temporary redirect together. Check the signed-out download after deployment.

## Space Industrialization playtest

The unlisted page at `/space` offers the Apple silicon preview through `/space/mac`, a pinned asset in the public [release repository](https://github.com/allen-nslabs/space-industrialization-releases/releases). That repository holds only a README and packages. The name is a working title.

For a new preview, run `tools/package.sh build` and `tools/package.sh zip <number>` in the game project, test the extracted app, then publish the ZIP and `SHA256SUMS.txt` under a new tag. Update the redirect, checksum, size and screenshots in one commit and check the signed-out download.

## Timber to Towers playtest

The unlisted page at `/timber-to-towers` offers the Apple silicon preview through `/timber-to-towers/mac`, a pinned asset in the public [release repository](https://github.com/allen-nslabs/timber-to-towers-releases/releases). That repository holds only a README and packages. The name is a working title.

For a new preview, run `Tools/package.sh` and `Tools/release.sh <number>` in the game project, test the extracted app, then publish the ZIP and `SHA256SUMS.txt` under a new tag. Update the redirect, checksum, size and screenshots in one commit and check the signed-out download.

## Project Threshold downloads

`public/threshold.html` serves the unlisted playtest page at `/threshold`. Builds are public
and discoverable on [GitHub Releases](https://github.com/allen-nslabs/project-threshold-releases/releases).
The public repository contains only a README. Keep the game source and its history private.

To publish a playtest, run `python3 tools/ledger_check.py --public` in the game project.
Stage only the approved ZIPs in a separate directory. Give each ZIP
a unique versioned filename. From that directory, set the new tag and filenames, then run

    shasum -a 256 "$mac" "$windows" > SHA256SUMS.txt
    shasum -a 256 -c SHA256SUMS.txt
    gh release create "$tag" -R allen-nslabs/project-threshold-releases --draft "$mac" "$windows" SHA256SUMS.txt

For a Mac-only preview, omit `"$windows"` from both commands and add `--prerelease`
to the release command. Keep `/threshold/windows` and `/threshold/mac-playtest7`
on Playtest 7 for Windows and Intel Macs. Use `/threshold/mac` for the Apple silicon preview.

Review the draft and publish it. Verify each asset downloads anonymously and matches
its hash. Pin the relevant temporary redirects in `vercel.json` to the release asset URLs. Update the version, filenames, sizes,
installation command and hashes in `public/threshold.html` in the same commit.
After deployment, verify each site download against its release’s `SHA256SUMS.txt`.

## Yellow Shift playtest

The unlisted page at `/yellow-shift` offers a public Apple silicon ZIP without authentication. Both `/yellow-shift/mac` and the previous `/yellow-shift/unreal` link point to the same pinned asset in [yellow-shift-releases](https://github.com/allen-nslabs/yellow-shift-releases/releases). The public repository contains only a README. Keep source, history and uncooked assets in the private development repository.

For each Mac preview, stage the signed app ZIP and a single-entry `SHA256SUMS.txt` in an isolated folder. Publish those two assets as a GitHub prerelease after testing the extracted bundle. Match the filename, size and SHA-256 on the page and update both native redirects. Verify a signed-out download and compare its checksum after deployment.

The earlier Midnight Run WebGL game remains available at `/yellow-shift#browser`. Its `/yellow-shift/browser` redirect targets the versioned offline ZIP in the [`browser-builds` release](https://github.com/allen-nslabs/yellow-shift-releases/releases/tag/browser-builds). Old `/yellow-shift-files/*.zip` links redirect there too. Keep ZIPs out of `public`: every deployment stores its own copy, and that counts toward Vercel's 10 GB deployment storage limit.

Build the allowlisted ZIP with `mac_release.py` in the Yellow Shift nightdrive project. For each new version, upload the ZIP to that release and refresh its `SHA256SUMS.txt`, add the ZIP's `.sha256` file to `public/yellow-shift-files`, retain the previous version for rollback, update the filename, hash and size in `public/yellow-shift.html` and update the redirect together. Exclude development archives, raw data and working files. Run `npm run build`, verify the actual download and test the extracted Yellow Shift.html offline. Confirm public distribution before uploading.

## Editing

    npm install
    npm run dev        # http://127.0.0.1:5173
    npm run build      # typecheck, then build into dist/

Copy lives in `src/data.ts`, one object per project. Each diagram in `D` is a grid: nodes are
`[id, label, sublabel, column, row, isModel]` and edges are `[from, to, label]`. To add or drop a
project, edit `projects` and `D`; the index, the deck and the counts follow. The commit count in
the hero is a constant in `App.tsx`.

Each of the four clips in `public/shots/` is a short silent MP4 with a WebP poster, registered in
`SHOTS` at the top of `App.tsx`. They play only while on screen. How each was made:

- **Soglio:** the live site, scrolled frame by frame in headless Chrome.
- **My Race Analyst:** four pages (debrief, predictions, replay, stewards) in the app's local review harness (`/review.html?workspace=/debrief/2026/12`, then the sidebar),
  which runs on fixture data with no sign-in. The positions in it are sample data.
- **Borough:** the `grown` city from `tools/city.html` at 4,500 ticks, saved and loaded into the
  real game on the dev server, then run at 5x with a slow camera orbit.
- **Little Room:** the game's own dev server (web build, which carries no names or family photos), played by a Playwright script: trace a circle, play the chimes, pack the picnic.
- **Assay:** a scratch copy of the dev database with the verdict table emptied, served locally; the Ideas list filtered to outside the lanes, then one company brief. The copy was dropped afterwards.
- **Refinery & Archive:** the two running services, read-only: the scored list, a repo search, one item, an Archive search.
- **Meridian:** Compass on its own synthetic fixtures, with host names, key ids and paths blurred before paint.
- **Household OS:** the app's `/design` harness on invented fixture data, with every item, event and money figure blurred.
- **Isogon Cloud:** the guided demo's first-deployment wizard, driven through its five steps.
- **Project Threshold:** `godot --write-movie` with the game's own `--shots` capture mode, where a
  bot plays the lead (`--level=experiment --seed=1 --fast=0`).

On windows at least 1024px wide and 620px tall, the project sections form a horizontal deck:
`.deck` is as tall as one viewport per project, `.deck-pin` sticks, and `Deck` in `App.tsx` moves
`.deck-track` sideways as the page scrolls. Smaller windows get the same sections stacked
vertically. Keep each project's copy short enough to fit one screen.

Only projects that are safe to describe publicly are on the page. Deliberately left off: anything
naming family members, finances, an employer, or unreleased product names awaiting clearance.

Push to `main` to publish.

## Regenerating the social card

`og.png` is rendered from an HTML source with headless Chrome:

    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
      --headless --disable-gpu --hide-scrollbars \
      --virtual-time-budget=6000 --window-size=1200,630 \
      --screenshot=public/og.png file://$PWD/public/og-source.html

## Origin

Compiled from the Claude Design source in
`North South Labs Landing Page/North South Labs Splash.dc.html`. The design file depends on a
React + Babel preview runtime; this is the plain static equivalent — same layout and type, plus
responsive breakpoints, focus styles, reduced-motion support, and social metadata.

The fuller multi-section landing page (`North South Labs.dc.html`) has not been published yet.
