# Typing Master AI — Hindi & English Typing Coach

A lightweight static website that can be hosted free with GitHub Pages.

## Included files
- `index.html` — website structure and lessons
- `style.css` — responsive design
- `app.js` — practice passages, timer, scoring and local progress

## Run locally
Open `index.html` in a modern browser. No build step or server is required.

## Publish with GitHub Pages
1. Sign in to GitHub and create a new public repository, for example `typing-master`.
2. Upload `index.html`, `style.css`, `app.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your site URL will look like `https://YOUR-USERNAME.github.io/typing-master/`.

## Important notes
- Progress is stored in the browser's `localStorage` on the device/browser being used. It does not automatically sync across devices.
- Hindi typing requires the user to enable the selected Hindi input layout on their operating system or device. This website cannot change the system keyboard layout.
- Inscript and Remington Gail use different key mappings. Select the layout you actually have enabled.
- Mangal is a Unicode font, not a keyboard layout.
- Hindi word mode counts whitespace-separated words per minute. Hindi character mode counts characters per minute (CPM). The two metrics are not mixed.
- English WPM uses the common 5-character word convention. Net speed is gross speed multiplied by character accuracy.
- The score is a practice estimate, not an official recruitment/examination score.
