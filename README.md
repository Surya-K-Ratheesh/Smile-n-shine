# Smile N Shine website

- **Preview:** double-click `start-site.bat`, then open http://localhost:8080/ (Malayalam: http://localhost:8080/ml/).
- **Publish:** upload everything inside `site/` to any web host. It is plain HTML, CSS, JavaScript and images, fonts included.
- **Edit:** clinic facts, doctors, hours and treatments are in `src/content.mjs`. Page headings and the nine specialties are in `src/specialties.mjs`. After a change run `node src/build.mjs` (needs Node.js).
- **Chair scene:** the chair, lamp and instruments were modelled for this site in Blender (`image-source/`). The home page plays 100 rendered frames (56 on phones) as the visitor scrolls. `film.py` renders them and `conv.py` turns them into the files in `site/assets/img/film/`.
- **Photos:** stock photos from Unsplash, listed in `PHOTO-CREDITS.md`. They do not show this clinic, its doctors or its patients, and the footer says so. Replace them with real clinic photos of the same name when they are available.
- **Vercel:** `vercel.json` serves the `site/` folder as it is, with no build step. Run the build and commit `site/` after any change.
- **Search engines:** `vercel.json` asks search engines not to list the site while the clinic checks the details. Remove the `headers` block when it is ready to go live.
