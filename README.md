# Band Site

A static band site for GitHub Pages. The main page is an empty shell. It loads
four HTML files from `resources/` into the page at run time, then fills any
`data-text` element from its text file.

## Structure

- `index.html`: page shell and section containers.
- `css/style.css`: all styles and theme colors.
- `js/main.js`: loads resource files and member text.
- `resources/hero.html`: poster, band name and motto.
- `resources/members.html`: member galleries, names and roles.
- `resources/members/`: one folder per member with pictures and `bio.txt`.
- `resources/videos.html`, `resources/music.html`: players.
- `resources/images/`, `resources/video/`, `resources/audio/`: media files.

## Members

Give each member one folder, for example `resources/members/member-1/`.

1. Add two or more pictures to the member folder.
2. Create `bio.txt` in the same folder and write the introduction as plain
   text. Leave a blank line to start a new paragraph.
3. In `resources/members.html`, copy the member block once for each member.
4. Set each picture path and the `data-text` path to that member folder.

Each member block shows all its pictures as a two-column mosaic with the text
beside it. Pictures are not cropped, so portrait and landscape pictures both
work. Sections alternate the gallery side on wide screens and stack on narrow
screens.

## Pictures

| Example file | Where it appears | How it is shown | Good source size |
| --- | --- | --- | --- |
| `images/poster.jpg` | First block of the page | Full width, whole picture, no crop | Landscape, 16:9 or 3:2, about 2400 px wide |
| `members/member-1/photo-1.jpg` | Member block, two or more files | Two-column mosaic, whole picture, no crop | 800 x 1000 px or similar |
| `images/video-poster.jpg` | Video before it plays | 16:9 player frame, optional | 1280 x 720 px |

The names are examples. Use any file name and update the path in the matching
resource HTML file. The poster and member pictures are `<img>` tags. The video
poster is the `poster` attribute of a `<video>` tag.

## Add content

Each file in `resources/` starts with an explanation and a commented-out
example. Edit a file by copying its example and removing the comment marks.

1. Put pictures in `resources/members/` as described above and other images,
   videos and tracks in the matching media folder.
2. Edit each resource HTML file. Leave a file empty to hide its section.
3. Use paths relative to the site root, such as
   `resources/audio/track.mp3`.
4. Use mp4 or webm for video and mp3 for audio.
5. Change the theme colors in the `:root` block of `css/style.css`.

## Preview locally

Open the folder with any HTTP server and visit the address it prints:

```
python3 -m http.server 8000
```

Opening `index.html` directly from disk does not work because the browser
blocks the resource files there.

## Deploy

1. Create a GitHub repository and push this folder to the `main` branch.
2. In the repository, open Settings, then Pages.
3. Set the source to GitHub Actions.
4. Push a change to `main`. The workflow in `.github/workflows/pages.yml`
   copies the site files and deploys them.

The page works under a repository subpath such as
`https://name.github.io/repo/`.
