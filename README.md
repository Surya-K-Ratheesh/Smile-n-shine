# Smile N Shine website

- **Preview:** double-click `start-site.bat`, then open http://localhost:8080/ (Malayalam: http://localhost:8080/ml/).
- **Publish:** upload everything inside `site/` to any web host. It is plain HTML, CSS, JavaScript and images, fonts included.
- **Edit:** clinic facts, doctors, hours and treatments are in `src/content.mjs`. Page headings and the nine specialties are in `src/specialties.mjs`. After a change run `node src/build.mjs` (needs Node.js).
- **Small pages:** the wording of the thank-you, privacy, terms and page-not-found pages, the cookie question, form errors and picture descriptions is in `src/extra.mjs`. The site's own address is there too: change it if the clinic gets a domain, then rebuild.
- **Visitor counts:** Vercel Web Analytics, loaded only after a visitor agrees. Switch it on once in the Vercel project under Analytics, then redeploy. Counts appear in the same place.
- **Share picture and icons:** `site/assets/share-*.jpg`, `icon-*.png`, `site/favicon.ico`, made by `node hero/make-icons.cjs`.
- **Home opening:** `hero/open.js` draws the scroll sequence (scene timing, panel layout, colours of the sky) from the pictures in `site/assets/open/`. After a change run `bash hero/build.sh`. Phones held upright, tablets and wide screens each get their own framing; people who ask their device for less motion get a still picture.
- **Scroll scenes on Treatments, Specialists and Contact Us:** `src/stage.js` moves the photos, the portraits and the sun; their look is in `src/style.css`.
- **3D chair (Contact Us page):** the chair, lamp and instruments were modelled for this site and are drawn live in the browser (`site/assets/hero.js`, `site/assets/3d/`). Camera moves, colours and light are in `hero/main.js`; after a change run `npm install` once in `hero/`, then `bash hero/build.sh`. `hero/export.py` rebuilds the model with Blender's Python module. Browsers without 3D support show a still picture instead. The 3D library is Three.js (MIT licence).
- **Doctor portraits:** `site/assets/people/`, made from photos the clinic supplied. Background and colour were retouched; faces and clothes were not. A doctor without a photo shows initials: add `photo:` in `src/content.mjs` once there is one.
- **Other photos:** stock photos from Unsplash, listed in `PHOTO-CREDITS.md`. They do not show this clinic, its doctors or its patients, and the footer says so. Replace them with real clinic photos of the same name when they are available.
- **Vercel:** `vercel.json` serves the `site/` folder as it is, with no build step. Run the build and commit `site/` after any change.
- **Search engines:** `vercel.json` asks search engines not to list the site while the clinic checks the details. Remove the `headers` block when it is ready to go live.

## Real team photo

Save one wide photo of the whole team, taken at the clinic (2400 px wide or more), as `site/assets/people/team.webp` and run `node src/build.mjs`. The Specialists page then shows it across the full width.
- **Security:** every page is sent with browser security rules (Content-Security-Policy and others) from `vercel.json`. The build works them out, so run it after changing any script and commit `vercel.json` too. A script, font, map or video from another website stays blocked until it is added to `policy` in `src/build.mjs`. Check the libraries with `npm audit` in `hero/`. Never put passwords or keys in this repository: it is public.
