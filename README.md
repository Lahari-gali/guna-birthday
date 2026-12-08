# Guna's birthday surprise

Open index.html in a modern browser, or run `python -m http.server 8000` from this folder and visit http://localhost:8000. In VS Code, open this folder and optionally use Live Server.

## Personalize
Edit the config object at the top of script.js for photo paths, captions, reasons and letter. The visible name in index.html can also be edited. Put your photos in assets/images and change the four paths to match (e.g. assets/images/photo-1.jpg). The supplied SVGs are placeholders. Put your preferred, legally shareable song at assets/music/music.mp3. Without it the site plays a quiet original synthesized melody. Music begins after clicking Open Your Surprise; the header button toggles it. Motion can be reduced using the header control.

## Free deployment
Netlify: sign in at https://app.netlify.com/drop and drag the extracted guna-birthday folder (not its parent) into the deploy area. Share the resulting URL. GitHub Pages: create a repository, upload the contents of this folder to its root, then Settings > Pages > Deploy from a branch > main > / (root). Wait for the published URL. Photos and letter on a public site are publicly accessible; only upload material you have permission to share.

No dependencies or backend. The night landscape is a local stylized SVG, with canvas-generated fireworks and particle lettering. The photo controls highlight memories; click any photo to enlarge it.
