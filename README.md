# MORE THAN THE SWOOSH
### An independent Nike advertising and globalization research project (Fall 2026)

This is a custom, responsive HTML/CSS/JavaScript website built for a college class project. No React, database, packages, build tooling or API keys are required to **view** the site.

## Preview it

1. Unzip this folder.
2. Open `index.html` in Chrome, Edge, or Safari, or use a local server:
   ```bash
   python -m http.server 8000
   ```
3. Open `http://localhost:8000`.

## Pages and assignment rubric

- `index.html` — homepage and project overview
- `history.html` — historical origins, globalization, 1964–2026 timeline, 4 research paragraphs
- `today.html` — current business, mission/values, financial regional chart, image association map, 2026 strategy, 5 research paragraphs
- `advertising.html` — 6 required analyses + 2 bonus analyses, sourced campaign links, 7 in-page video players, interactive required/bonus filter
- `sources.html` — 22 references and archive links
- `styles.css` and `script.js` — visual design and interactive behavior
- `assets/nike-brand-association-map.png` — the original assignment image
- `content.md` — the full research text used for the build
- `build_site.py` — optional regeneration script; requires `pip install mistune`

## Publish on GitHub Pages

1. Get Professor Cook's permission to submit a custom-coded website rather than Google Sites **before** submitting.
2. Create a **public** GitHub repository, e.g., `nike-global-advertising-study`.
3. Upload the files **inside** this folder to the repository's main branch (the `index.html` file should be at the repository root, not inside an extra nested folder).
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**; select `main` and `/(root)`, then click **Save**.
6. After GitHub Pages builds, your link should follow this form:
   `https://YOUR_GITHUB_USERNAME.github.io/nike-global-advertising-study/`
7. Check the URL in an incognito/private window and click each page and campaign link. Submit the **published URL** on Canvas by **December 6, 2026, 11:59 p.m.**

*No repository has been created, and this site has not been published.*

## Academic and technical notes

- The cards use editorial typography over verified YouTube video thumbnails for seven campaigns; the eighth card is an original typographic treatment, **not an original Nike ad**. Click the source link or playback button on each card to view the original creative; actual YouTube videos require internet and may be restricted by the uploader.
- Hero/background photos load from their external publishers; the site uses dark/background gradients as fallbacks. Photos are credited in the page captions. If a photo disappears, replace its URL in `build_site.py` then regenerate or replace it in the relevant HTML file.
- Financial data: Nike FY2026 ended May 31, 2026. The region data describes **NIKE Brand**, not consolidated NIKE, Inc.; all financial data and strategy are sourced on the Sources page.
- This is a **student critical analysis**, not an official Nike website. The Nike name, campaigns, and trademarks belong to Nike or respective rightsholders.
- Before submitting, **personally check every campaign link** and confirm the video/advertisement itself is accessible. An externally-hosted advertisement or image may become unavailable.
- Review the writing and adjust first-person reactions so they accurately reflect your own opinions. Temple Library's Mintel, Statista, Business Insights, and Academic Search Complete can add more independent citations if needed.

## Editing

Text is generated from `content.md` by `build_site.py`, but you can also edit the HTML directly. Modify styles in `styles.css` and behavior in `script.js`. All internal links are relative and work on GitHub Pages under a repo subdirectory.