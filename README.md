# Band Site

A static band site for GitHub Pages. The main page is an empty shell. It loads
four HTML files from `resources/` into the page at run time.

## Structure

- `index.html`: page shell and section containers.
- `css/style.css`: all styles and theme colors.
- `js/main.js`: loads the resource files.
- `resources/hero.html`: poster, band name and motto.
- `resources/members.html`: member profiles.
- `resources/videos.html`: video players.
- `resources/music.html`: audio players.
- `resources/images/`, `resources/video/`, `resources/audio/`: media files.

## Pictures

There are three picture types. Put all of them in `resources/images/`.

| Example file | Where it appears | How it is shown | Good source size |
| --- | --- | --- | --- |
| `poster.jpg` | First block of the page | Full width, whole picture, no crop | Landscape, 16:9 or 3:2, about 2400 px wide |
| `member.jpg` | Member card | Vertical frame, cropped to 4:5, centered near the face | 800 x 1000 px |
| `video-poster.jpg` | Video before it plays | 16:9 player frame, optional | 1280 x 720 px |

The names are examples. Use any file name and update the path in the matching
resource HTML file. The poster is an `<img>`, the member photo is an `<img>`,
and the video poster is the `poster` attribute of a `<video>` tag.

## Add content

Each file in `resources/` starts with an explanation and a commented-out
example. Edit a file by copying its example and removing the comment marks.

1. Put images, videos and tracks in the matching media folder.
2. Edit each resource HTML file. Leave a file empty to hide its section.
3. Use paths relative to the site root, such as
   `resources/audio/track.mp3`.
4. Use mp4 or webm for video and mp3 for audio. Other formats may not play in
   every browser.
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
