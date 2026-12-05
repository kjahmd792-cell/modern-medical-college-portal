import { mkdir, cp, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const appDir = resolve(new URL('.', import.meta.url).pathname);
const snapshotDir = resolve(appDir, '..');
const assetsDir = resolve(snapshotDir, 'assets');
const imageDir = resolve(assetsDir, 'images');

await mkdir(resolve(appDir, 'assets'), { recursive: true });
await mkdir(resolve(appDir, 'images'), { recursive: true });

await cp(resolve(assetsDir, 'index-DYt8V-B6.js'), resolve(appDir, 'assets/index.js'));
await cp(resolve(assetsDir, 'index-Ch3wrxVU.css'), resolve(appDir, 'assets/index.css'));
await cp(resolve(assetsDir, 'font-awesome-6.4.0.css'), resolve(appDir, 'assets/font-awesome.css'));
await cp(resolve(assetsDir, 'remixicon-4.5.0.min.css'), resolve(appDir, 'assets/remixicon.css'));
await cp(imageDir, resolve(appDir, 'images'), { recursive: true });

const imageMap = new Map();
const imageTable = await readFile(resolve(snapshotDir, 'analysis/downloaded-images.tsv'), 'utf8');
for (const line of imageTable.split(/\r?\n/)) {
  if (!line.trim()) continue;
  const [, filename, url] = line.split('\t');
  if (filename && url) imageMap.set(url, `/images/${filename}`);
}

let bundle = await readFile(resolve(appDir, 'assets/index.js'), 'utf8');
for (const [url, localPath] of imageMap) bundle = bundle.split(url).join(localPath);
bundle = bundle
  .replaceAll('/preview/74ab7a03-066b-402d-af04-03036acc54d8/16209123', '')
  .replaceAll('https://public.readdy.ai/gen_page/readdy-logo.png', '/images/29-9458b734a5.png')
  .replaceAll('https://public.readdy.ai/gen_page/watermark.png', '/images/30-2d911587ba.png')
  .replaceAll('https://readdy.ai?ref=b', '#')
  .replaceAll('https://fonts.googleapis.com/css2?family=Geist:wght@600&display=swap', '')
  .replaceAll('https://static.readdy.ai', '')
  .replaceAll('https://cdn.jsdelivr.net/npm/posthog-js@^1.438.3/dist/array.full.min.js', '');
await writeFile(resolve(appDir, 'assets/index.js'), bundle);

const html = `<!doctype html>
<html lang="ar" dir="rtl" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#0b1324" />
    <title>الكلية العصرية للعلوم الطبية والتقنية</title>
  <link rel="stylesheet" href="/assets/font-awesome.css" />
  <link rel="stylesheet" href="/assets/remixicon.css" />
  <link rel="stylesheet" href="/assets/index.css?v=local-2" />
    <style>#watermark, #close-button, #generate-button { display: none !important; }</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/assets/index.js?v=local-2"></script>
  </body>
</html>
`;
await writeFile(resolve(appDir, 'legacy-index.html'), html);

console.log(`Prepared local Readdy app in ${appDir}`);
console.log(`Replaced ${imageMap.size} remote image URLs with local files.`);
console.log('Jitsi remains external because it is a live conferencing service.');
