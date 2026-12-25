# Jennifer Yang — Personal Portfolio

This portfolio is built with plain HTML, CSS, and JavaScript. It has no build step, dependencies, API keys, or backend. It can be hosted on GitHub Pages or most static web hosts.

## Run locally

From this directory in Terminal:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. The website fetches its content over HTTP, so opening index.html directly as a local file will not work.

## Edit the website

- **content.json** — edit your bio, project case studies, work experience, skills, and activities. Changes affect both the homepage and the project pages.
- **styles.css** — colors, typography, spacing, and responsive layouts.
- **app.js** — reusable components and page logic.
- **index.html** — homepage structure.
- **project.html** — reusable case study page.
- **assets/** — images, locally hosted fonts, and favicon.

To add a project, duplicate a project object in the `projects` array in content.json and edit its fields. Give the project a unique hyphenated `id`; its page will automatically be available at `project.html?id=your-project-id`. Reorder projects by reordering these objects in the array.

To replace a conceptual diagram with a real project screenshot, put the image in assets/ and set the project's `image`, `imageAlt`, and `note` fields. For example, set `image` to `assets/touch-grass.webp`. Add GitHub or project-demo links under the project's `links` array using objects of the form `{"label":"GitHub","url":"https://github.com/..."}`.

## Publish on GitHub Pages

1. Create a GitHub repository named YOUR_USERNAME.github.io (for a personal homepage) or portfolio (for a project-specific URL). On GitHub Free use a public repository.
2. Upload the extracted files and folders to the root of the repository, including index.html, content.json, and assets/. Do not upload the ZIP itself.
3. Open Settings → Pages. Under Build and deployment, set Source to Deploy from a branch.
4. Select main and /(root), then Save.
5. After deployment finishes, GitHub Pages displays the site's URL. If using the personal homepage repository name, the site URL will be https://YOUR_USERNAME.github.io/. If using a portfolio repository, the URL will be https://YOUR_USERNAME.github.io/portfolio/.

Alternatively, push from Terminal after creating an empty repository:

```bash
git init -b main
git add .
git commit -m "Initial portfolio website"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Then configure Pages as described above. Future edits can be committed and pushed; GitHub Pages will publish the updated site. The original ChatGPT-hosted portfolio is a separate deployment; changes here will not automatically sync to it.

Official GitHub Pages documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Before publishing

This is a copy of the published portfolio. Review the text and contact details before putting it on another public host. The portfolio uses conceptual diagrams where real screenshots are unavailable and omits confidential patient and research data. Replace diagrams only with assets that you have permission to share.

Fonts: Inter and Playfair Display (SIL Open Font License; license files included under assets/).
