# Smile N Shine website

- **Preview:** double-click `start-site.bat`, then open http://localhost:8080/ (Malayalam: http://localhost:8080/ml/).
- **Publish:** upload everything inside `site/` to any web host. It is plain HTML, CSS, JavaScript and images, fonts included.
- **Edit:** clinic facts, doctors, hours and treatments are in `src/content.mjs`. Page headings and the nine specialties are in `src/specialties.mjs`. After a change run `node src/build.mjs` (needs Node.js).
- **Images:** all 3D images were made for this site, so there are no stock photo licences to track.
- **Vercel:** `vercel.json` serves the `site/` folder as it is, with no build step. Run the build and commit `site/` after any change.
- **Search engines:** `vercel.json` asks search engines not to list the site while the clinic checks the details. Remove the `headers` block when it is ready to go live.
