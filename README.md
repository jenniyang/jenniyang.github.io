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
- **index.html** — homepage shell. The order of homepage sections is set by `homeSections` in app.js.
- **project.html** — reusable case study page.
- **assets/** — images, locally hosted fonts, and favicon.

To add a project, duplicate a project object in the `projects` array in content.json and edit its fields. Give the project a unique hyphenated `id`; its page will automatically be available at `project.html?id=your-project-id`. Reorder projects by reordering these objects in the array.

To replace a conceptual diagram with a real project screenshot, put the image in assets/ and set the project's `image`, `imageAlt`, and `note` fields. For example, set `image` to `assets/touch-grass.webp`. Set `imageFit` to `contain` to show a diagram uncropped on its homepage card. To show more screenshots on the case study page, add a `gallery` array of objects of the form `{"image":"assets/...","alt":"...","caption":"..."}`. Add GitHub or project-demo links under the project's `links` array using objects of the form `{"label":"GitHub","url":"https://github.com/..."}`.

Fonts: Inter and Playfair Display (SIL Open Font License; license files included under assets/).
