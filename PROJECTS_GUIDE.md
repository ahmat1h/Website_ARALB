# Projects guide

All project pages use ONE template: **`project.html`** (filled in by `js/site.js`).
Every project is one entry in the central file **`js/projects.js`**. A project's address is `project.html?p=<id>`.

Each project page shows: breadcrumb, title, main image, overview, work carried out, the side panel (pillar, location, highlights, enquire button), then the **gallery**, then related projects.

---

## Adding a project

1. Create a folder `images/projects/<project-id>/` (e.g. `images/projects/angel-gate/`).
2. Put all of the project's images in it.
3. Open `js/projects.js`, copy an existing `P(...)` entry, and change it.

### Ready-to-copy example

```js
  P('project-one', 'Project One', 'residential', {
    location: 'Luton',
    image: 'images/projects/project-one/image-1.jpg',   // main image + card cover
    summary: 'One-line text shown on the card',
    overview: 'Short paragraph about the project.',
    work: 'Paragraph describing the electrical work carried out.',
    highlights: ['Feature one', 'Feature two'],
    gallery: [
      'images/projects/project-one/image-2.jpg',
      'images/projects/project-one/image-3.jpg',
      { src: 'images/projects/project-one/image-4.jpg', caption: 'Optional caption' }
    ]
  }),
```
Entries sit inside `window.PROJECTS = [ ... ];` separated by commas. Only `id`, `title` and `category` are required; anything left out shows a "to be added" placeholder (or is simply hidden for gallery, location etc.).

- `id`: unique, lowercase, hyphens, no spaces. It is the page address, so don't change it once live.
- `category`: `'residential'`, `'commercial'` or `'smart-home'` (these control the Portfolio grouping and the breadcrumb).
- The `image` is the main image at the top of the page and is **not** repeated in the gallery (if you list it there too, it is skipped).

## Common changes

| Task | How |
|---|---|
| Upload images | `images/projects/<project-id>/`. Use simple names: lowercase, no spaces (`image-1.jpg`). |
| Add a gallery image | Upload it, then add its path to `gallery: [ ... ]`. List order = display order. |
| Remove a gallery image | Delete its line from `gallery`. |
| Add a caption | Change `'path.jpg'` to `{ src: 'path.jpg', caption: 'Your caption' }`. |
| Change the title | Edit the second value in `P('id', 'Title', ...)`. |
| Remove a project | Delete its whole `P(...)` entry (and its trailing comma). |
| Mark as placeholder | Add `sample: true`. Delete it for real projects. |

If a project has no gallery images the Gallery section is hidden. Missing or mistyped image paths are skipped quietly (a different capital letter in a file name is the usual cause on a live server).

Image tip: images keep their original proportions. Export at about 1600-2400px on the long edge (JPEG ~80% or WebP) for fast loading; they load lazily.

## Which file controls what

| File | Controls |
|---|---|
| `js/projects.js` | **Your content.** The only file you normally edit. |
| `project.html` | The page shell (header, footer). |
| `js/site.js` | The project page layout (`project()` function) and the project cards. |
| `js/gallery.js` | Gallery behaviour: grid, lightbox, previous/next, keyboard (arrows, Home, End, Esc), swipe, missing-image handling. |
| `css/style.css` | Look. See "Project gallery and lightbox" (grid columns, captions, lightbox) and "Portfolio project sheet" (the rest of the project page). |

Gallery columns are 1 on mobile, 2 on tablet and 3 on desktop (fewer if there are fewer images); change the `columns:` values in `css/style.css`.

The main image at the top also opens in the lightbox, as the first image of the same set.
