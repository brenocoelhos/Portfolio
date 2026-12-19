import { copyFile, mkdir } from 'node:fs/promises';

// Publish the static page with the same relative paths used in development.
const files = [
  'index.html',
  'style.css',
  'script.js',
  'Curriculo-breno.pdf',
  'mainimg.png',
  'Breno_memoji.png',
  'logomen.png',
];

await mkdir('dist', { recursive: true });
await Promise.all(files.map(file => copyFile(file, `dist/${file}`)));
