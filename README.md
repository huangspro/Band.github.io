# Band Site

A static band site for GitHub Pages. On every push to `main`, the GitHub
Actions workflow scans the `resources/` folder, generates four resource HTML
files, and deploys the result. The main page only fetches those generated
files.

## Add or change content

Do not edit generated HTML. Edit the text files and media in `resources/`,
then push to `main`. The workflow builds and redeploys the site.

Folders whose names start with `_` are templates and are ignored by the build.
Copy a template folder, give it a name, and fill it in. A numeric prefix sets
the display order.

### Hero

Edit these files in `resources/hero/`:

- `name.txt`: band name.
- `motto.txt`: short line under the name.
- `poster.jpg`: optional poster; png, webp and avif also work.

### Members

Each member has one folder under `resources/members/`, for example
`resources/members/01-name/`.

1. Copy `resources/members/_template/` to the new member folder.
2. Write `name.txt`, `role.txt` and `bio.txt`. The introduction goes in
   `bio.txt` as plain text. Leave a blank line for a new paragraph. The build
   places it beside the member pictures.
3. Add two or more pictures named `photo-1.jpg`, `photo-2.jpg` and so on.

Every member block shows a picture mosaic and the text beside it. Pictures are
not cropped, so portrait and landscape pictures both work.

### Videos

Each video has one folder under `resources/videos/`.

1. Copy `resources/videos/_template/` to a new folder.
2. Write `title.txt`.
3. Add `video.mp4` or `video.webm`.
4. Optionally add `poster.jpg`, shown before the video plays.

### Music

Each track has one folder under `resources/music/`.

1. Copy `resources/music/_template/` to a new folder.
2. Write `title.txt`.
3. Add `track.mp3`.

### Pictures

| File | Where it appears | How it is shown | Good source size |
| --- | --- | --- | --- |
| `hero/poster.jpg` | First block of the page | Full width, whole picture, no crop | Landscape, 16:9 or 3:2, about 2400 px wide |
| `members/<name>/photo-1.jpg` | Member block, two or more files | Two-column mosaic, whole picture, no crop | 800 x 1000 px or similar |
| `videos/<name>/poster.jpg` | Video before it plays | 16:9 player frame, optional | 1280 x 720 px |

These are example names. Accepted picture types are jpg, jpeg, png, webp and
avif. A picture with the wrong name is not picked up.

## Structure

- `index.html`: page shell with navigation, lightbox and back-to-top button.
- `css/`: `base.css`, `hero.css`, `sections.css`, `effects.css`, `piano.css`.
- `js/`: `main.js` loads sections; `nav.js`, `gallery.js`, `effects.js`,
  `snake.js`, `piano.js` add navigation, the photo lightbox, reveal animations,
  the audio equalizer, the pointer-following snake and the silent piano.
- `resources/`: all text, pictures, videos and tracks.
- `scripts/scan.js`: reads the fixed folder and file names.
- `scripts/build.js`: generates the pages into `_site/`.
- `.github/workflows/pages.yml`: builds and deploys on every push.

Theme colors are in the `:root` block of `css/base.css`.

## Preview locally

Run the build, start any HTTP server in the project folder, and visit the
address it prints:

```
node scripts/build.js
python3 -m http.server 8000
```

Open `http://localhost:8000/_site/`. Opening `index.html` directly from disk
does not work because the browser blocks the resource files there.

## Deploy

1. Push the project to a GitHub repository on the `main` branch.
2. In Settings, open Pages, and set the source to GitHub Actions.
3. Push any change to `main`. The workflow rebuilds and deploys the site.

The site works under a repository subpath such as
`https://name.github.io/repo/`.
