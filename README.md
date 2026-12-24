# Smile N Shine website

- **Preview:** double-click `start-site.bat`, then open http://localhost:8080/ (Malayalam: http://localhost:8080/ml/).
- **Publish:** upload everything inside `site/` to any web host. It is plain HTML, CSS, JavaScript and images, fonts included.
- **Edit:** clinic facts, doctors, hours and treatments are in `src/content.mjs`. Page headings and the nine specialties are in `src/specialties.mjs`. After a change run `node src/build.mjs` (needs Node.js).
- **Home opening:** `hero/open.js` draws the scroll sequence (scene timing, panel layout, colours of the sky) from the pictures in `site/assets/open/`. After a change run `bash hero/build.sh`. Phones held upright, tablets and wide screens each get their own framing; people who ask their device for less motion get a still picture.
- **3D chair (Specialists and Visit pages):** the chair, lamp and instruments were modelled for this site and are drawn live in the browser (`site/assets/hero.js`, `site/assets/3d/`). Camera moves, colours and light are in `hero/main.js`; after a change run `npm install` once in `hero/`, then `bash hero/build.sh`. `hero/export.py` rebuilds the model with Blender's Python module. Browsers without 3D support show a still picture instead. The 3D library is Three.js (MIT licence).
- **Doctor portraits:** `site/assets/people/`, made from photos the clinic supplied. Background, colour and clothing (scrubs taken from Dr. Shabeer's own photo) were retouched; faces were not. A doctor without a photo shows initials: add `photo:` in `src/content.mjs` once there is one.
- **Other photos:** stock photos from Unsplash, listed in `PHOTO-CREDITS.md`. They do not show this clinic, its doctors or its patients, and the footer says so. Replace them with real clinic photos of the same name when they are available.
- **Vercel:** `vercel.json` serves the `site/` folder as it is, with no build step. Run the build and commit `site/` after any change.
- **Search engines:** `vercel.json` asks search engines not to list the site while the clinic checks the details. Remove the `headers` block when it is ready to go live.
