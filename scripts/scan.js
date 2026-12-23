/*
 * Scans the resources folder using fixed file and folder names.
 * Returns the text, pictures and media paths used to build the site.
 *
 * Usage: const data = scanResources(path.join(root, 'resources'));
 */

'use strict';

const fs = require('fs');
const path = require('path');

const IMAGE_EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];

// Read a trimmed text file, or return an empty string if it is missing.
function readText(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim() : '';
}

// List item folders in natural order, skipping templates and hidden folders.
function listFolders(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_') && !entry.name.startsWith('.'))
    .map((entry) => path.join(dir, entry.name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

// Find a file whose base name is fixed, such as poster.jpg or poster.png.
function findFile(dir, base, exts) {
  if (!fs.existsSync(dir)) return null;
  const files = new Map(fs.readdirSync(dir).map((name) => [name.toLowerCase(), name]));
  for (const ext of exts) {
    const name = files.get(base + ext);
    if (name) return path.join(dir, name);
  }
  return null;
}

// Find photo-1.jpg, photo-2.jpg and so on, sorted by number.
function findPhotos(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((name) => /^photo-\d+$/i.test(path.parse(name).name))
    .filter((name) => IMAGE_EXTS.includes(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((name) => path.join(dir, name));
}

function scanResources(resourcesDir) {
  // Site paths always start with resources/ and use forward slashes.
  const asset = (file) => {
    if (!file) return null;
    const rel = path.relative(resourcesDir, file).split(path.sep).join('/');
    return { file, rel: 'resources/' + rel };
  };
  const warn = (message, folder) => console.warn(`${message}: ${path.relative(process.cwd(), folder)}`);

  const heroDir = path.join(resourcesDir, 'hero');
  const hero = {
    name: readText(path.join(heroDir, 'name.txt')),
    motto: readText(path.join(heroDir, 'motto.txt')),
    poster: asset(findFile(heroDir, 'poster', IMAGE_EXTS)),
  };

  const members = listFolders(path.join(resourcesDir, 'members')).map((folder) => {
    const name = readText(path.join(folder, 'name.txt'));
    const photos = findPhotos(folder).map(asset);
    if (!name || photos.length === 0) {
      warn('Skipping member folder without name.txt and photos', folder);
      return null;
    }
    if (photos.length < 2) warn('Member folder has fewer than two pictures', folder);
    return {
      name,
      role: readText(path.join(folder, 'role.txt')),
      bio: readText(path.join(folder, 'bio.txt')),
      photos,
    };
  }).filter(Boolean);

  const videos = listFolders(path.join(resourcesDir, 'videos')).map((folder) => {
    const title = readText(path.join(folder, 'title.txt'));
    const video = findFile(folder, 'video', ['.mp4', '.webm']);
    if (!title || !video) {
      warn('Skipping video folder without title.txt and video.mp4 or video.webm', folder);
      return null;
    }
    return {
      title,
      video: asset(video),
      poster: asset(findFile(folder, 'poster', IMAGE_EXTS)),
    };
  }).filter(Boolean);

  const music = listFolders(path.join(resourcesDir, 'music')).map((folder) => {
    const title = readText(path.join(folder, 'title.txt'));
    const track = findFile(folder, 'track', ['.mp3']);
    if (!title || !track) {
      warn('Skipping music folder without title.txt and track.mp3', folder);
      return null;
    }
    return { title, track: asset(track) };
  }).filter(Boolean);

  return { hero, members, videos, music };
}

module.exports = { scanResources };
