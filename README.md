# Rithwik VN / Parallax

A static portfolio built with Vite, vanilla JavaScript, Three.js, Lenis and GSAP. The HTML document contains all eight locations. WebGL enhances it with a single camera journey from the opening aperture to the final horizon.

## Run locally

Use Node.js 22.12+ or Node.js 24 and npm. In the project directory run

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Opening the source HTML directly will leave template fields unresolved.

Select **Play 3D tour** to travel through all eight sections. Pause and resume with the footer control, or scroll to take over. Drag the pilot or any instrument to rotate it. Click or tap to make the pilot wave or reveal the moving parts of an instrument. Tap again to reset. With the model focused, use the arrow keys to rotate, Enter to toggle and Escape to reset. Vertical swipes still scroll the page.

## Edit the portfolio

The first **Play 3D tour** click starts the music unless the visitor has muted it. **Music off** also starts it during manual browsing. The score continues while the tour is paused and suspends in a hidden tab. Edit the 32-bar arrangement in `src/music.js`.

The manual scroll gaps are in `src/style.css`. The guided tour and Continue timing are in `src/motion.js`. The tunnel length in scene units is `SPAN` in `src/world/transit.js`.

Edit `src/content.js` and restart the dev server. Vite renders the profile and projects into the document at build time.

- Set `email` to a public address to enable the email and copy actions. When it is empty, the primary contact action opens GitHub.
- Fill in the LinkedIn and résumé fields in `contact`. For a local résumé, place a PDF in `public/` and set the URL to `/resume.pdf`.
- Add projects to the appropriate collection in `projects`. Use `source` for a verified repository URL, `status` for the current stage and `notes` for completed work, proposals and next steps.
- Keep the three collection IDs and order aligned with the sculptures. Adding entries to a collection preserves the eight camera stops. Run `node tests/projects.mjs` to check the detail views.
- The previous HTML pages, scripts and images are kept in `legacy/` and excluded from the deployment.

## Build and deploy

```sh
npm run build
npm run preview -- --host 127.0.0.1
```

Publish only `dist/`. For Vercel or Netlify, use the project root, the build command `npm run build`, Node.js 24 and the output directory `dist`. There is no server function or form submission service. All fonts and visual assets are served locally.

Set the build environment variable `SITE_URL` to the final public origin, including HTTPS, for an absolute Open Graph image URL. By default the build also recognizes `VERCEL_PROJECT_PRODUCTION_URL` and Netlify's `URL`. The share image is `public/preview.jpg`.

## Verify

With the preview server running, use a second PowerShell window.

```powershell
$env:URL='http://127.0.0.1:4173'
npm run verify
node tests/inspection.mjs
node tests/guided.mjs
node tests/network.mjs
node tests/tour.mjs
```

Run `node tests/music.mjs` against the Vite development server to check playback, mute and the entire score including its loop point. Run `node tests/motion.mjs` to check desktop and mobile spacing and navigation.

The default tests use installed Chrome. Install additional Playwright engines with `npx playwright install firefox webkit` and set `$env:BROWSER='chrome,firefox,webkit'` for the multi-engine suite. Use `$env:QUICK='1'` for a short smoke test. The suite stores screenshots and reports under `.verification/`. The network test uses a cold browser cache, a 10 Mbps connection and 40 ms simulated latency. The tour records a silent WebM of the live portfolio.

The frame metric counts animation callbacks. Verify actual presentation and input latency on target phones and Safari before launch. Test fast swipes, rotating the phone, jumping to a project, toggling reduced motion, backgrounding and returning to the tab, and activating the final contact link.

## Implementation map

- `vite.config.js` and `src/locations.js` render semantic content and lightweight static diagrams.
- `src/main.js` manages the loading sequence, navigation, fallback and WebGL lifecycle.
- `src/motion.js` runs Lenis and the camera from the GSAP ticker. Progress corresponds to actual section offsets, allowing long mobile content to scroll before the next move.
- `src/world/scene.js` positions the camera on a Catmull–Rom spline, manages lazy instrument creation, adapts rendering resolution and releases GPU resources.
- `src/world/aperture.js`, `instruments.js` and `film.js` implement the mechanical lens, portfolio sculptures and atmospheric effects.
- `src/world/pilot.js` animates the robot. `src/world/landscape.js` generates the rocky surface, debris and the six animated data fields.
- `src/controls.js` implements the mobile menu, opt-in synthesized audio, copy action, cursor and pointer feedback.

The static version is selected when WebGL 2 is unavailable or reduced motion is requested. The fallback also remains readable when JavaScript is disabled.
