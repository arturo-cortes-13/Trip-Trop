# Deskortez

Static personal site: open `index.html` in a browser, or deploy this folder to any static host (GitHub Pages, Netlify, etc.).

## Replacing placeholder visuals with real images

Right now each project uses a **CSS gradient block** and a **“DK” monogram** instead of a photo. To use your own image for one project:

1. Put the file in the `assets/` folder, for example `assets/wearable-tools.jpg`.
2. In `index.html`, find that project’s `<li class="project-card">`.
3. Replace the placeholder `<div class="project-card__placeholder" …>` with an image, for example:

```html
<div class="project-card__media">
  <img src="assets/wearable-tools.jpg" alt="Short description of the image" width="400" height="400" loading="lazy">
</div>
```

4. In `styles.css`, add rules if needed so `.project-card__media img` fills the card column (e.g. `width: 100%; height: auto; object-fit: cover; border-radius: 3px;`).

You can remove the monogram entirely once a real `img` is in place.

## Portrait in Story (“about me”)

### Why the picture might not show

The site looks for **`deskortez/assets/portrait.png` first**, then **`deskortez/assets/portrait.jpg`**. If neither file exists, you get a broken icon or a yellow help box in the Story section.

**Fix (Windows):**

1. In File Explorer, go to: `Cursor\deskortez\assets\` (inside your project).
2. Copy your photo into that **`assets`** folder.
3. Rename it to exactly **`portrait.png`** or **`portrait.jpg`** (lowercase, no extra words).
4. Close the browser tab and open `index.html` again, or press **Ctrl+F5** to hard refresh (this avoids an old cached “missing” image).

**If the photo still fails:** make sure you did not put the image only inside `Cursor` or only on GitHub—you need the file **in the `assets` folder next to your site** before you upload or push to GitHub.

Optional: change `alt="Portrait"` in `index.html` to your name. Optional: edit the “Deskortez” line under the photo (`<figcaption>`).

The portrait uses **black and white** in CSS (`.about__img`). For **full color**, remove the `filter` line from `.about__img` in `styles.css`.

---

## Put the site on GitHub for the first time (beginner-friendly)

**Idea:** GitHub stores your files. **GitHub Pages** can turn a folder into a free website like `https://yourusername.github.io/deskortez/`.

### 1. Important folder rule

Your **website root** must contain **`index.html`** at the **top** of what you publish.

- Good: the GitHub repository’s root has `index.html`, `styles.css`, `script.js`, and a folder `assets/` (with `portrait.png` inside).
- Avoid: only uploading the whole `Cursor` folder if `index.html` is buried inside `deskortez` **without** making `deskortez` the repo—then Pages will not find the homepage.

**Easiest approach:** create a repository that **is** your `deskortez` folder (everything inside `deskortez` becomes the repo).

### 2. Create the empty repository on GitHub

1. Log in at [github.com](https://github.com).
2. Click **+** → **New repository**.
3. Name it e.g. **`deskortez`**, set **Public**, leave “Add a README” **unchecked** (you already have files on your PC).
4. Click **Create repository**.

### 3. Upload your site (no terminal—using the website)

1. On the new empty repo page, use **uploading an existing file** (or **Add file** → **Upload files**).
2. Drag in **everything** from your **`deskortez`** folder: `index.html`, `styles.css`, `script.js`, `README.md`, and the whole **`assets`** folder **including** `portrait.png` or `portrait.jpg`.
3. Commit message: e.g. `First version of Deskortez site` → **Commit changes**.

### 4. Turn on GitHub Pages

1. Repo → **Settings** → **Pages** (left menu).
2. Under **Build and deployment** → **Source**: choose **Deploy from a branch**.
3. Branch: **`main`** (or `master`), folder **`/ (root)`** → **Save**.
4. After 1–3 minutes, refresh **Pages**; you’ll see a link like **`https://<username>.github.io/deskortez/`**.

### 5. When you change something later

After editing files on your computer, upload the changed files again (or learn **GitHub Desktop** later for smoother updates). **Always include `assets/portrait.png`** (or `.jpg`) when you upload if you want the photo on the live site.

### Optional: GitHub Desktop (still beginner-friendly)

Install [GitHub Desktop](https://desktop.github.com/). Add your **`deskortez`** folder as a repository, **Publish** to GitHub, then use **Commit** + **Push** when you change files. Turn on **Pages** the same way as in step 4.

## Section backgrounds (black & white + dark scrim)

Hero, Story, Timeline, Projects intro, and Contact use a **full-bleed photograph** that is turned **grayscale** and **darkened** in CSS, then covered with a **semi-transparent charcoal gradient** so text stays readable. URLs live in `styles.css` on classes like `.hero--photo-hero` and `.section--photo-story` via `--section-photo-bg`. Swap those URLs for your own hosted images if you prefer.

## Timeline seasons

Each career step has a **season label** (Winter, Spring, Summer, Autumn, Polar night) and a small **seasonal B&W thumbnail** defined in `styles.css` (`.timeline__item--winter` … `--polar`). Change `background-image` URLs there to use your own photos.

## Project zone banners (color, random per load)

At the top of each project group, a **wide thematic image** is loaded from [Unsplash](https://unsplash.com/) (subject to [their license](https://unsplash.com/license)). `script.js` picks **one image at random** from a small curated list per zone on each page load. To fix a single image, remove `data-zone-banner` from the `<img>` and set `src` manually, or edit the `pools` object in `script.js`. To use local files, point `src` to `assets/your-banner.jpg` and remove or adjust the script so it does not overwrite `src`.

## Editing content

- **Story, timeline, project titles, and notes:** edit the text inside `index.html`.
- **Contact links:** replace `hello@example.com` and the LinkedIn URL in the Contact section.
- **Fonts:** loaded from Google Fonts in `index.html`; change the `<link>` and the `--font-display` / `--font-body` variables in `styles.css` if you want a different pair.
