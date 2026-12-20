// AFTER ng build: GitHub Pages shows /404.html for an unknown address; Angular prerendered it as 404/index.html.
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(import.meta.dirname, '..', 'dist', 'simplify-help', 'browser');
fs.copyFileSync(path.join(OUT, '404', 'index.html'), path.join(OUT, '404.html'));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log('postbuild: 404.html and .nojekyll written.');
