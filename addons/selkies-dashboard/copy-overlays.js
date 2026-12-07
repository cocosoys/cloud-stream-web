// Postbuild: publish the runtime overlay scripts into dist/overlays/ under fixed names.
//
// What these are: two independent <script> patches that used to live in the
// stream server repo (cloud-stream res/runtime-pkg/) and were injected into the
// built bundle at packaging time. They are UI, so their source belongs here;
// the packaging step only carries the built files.
//
// Why they are NOT imported from main.jsx: the packaging step injects
// `<script src="./overlays/xxx.js">` tags (apply-web-patch.py). An import would
// fold them into the hashed app chunk, leaving the injector nothing to point
// at — and the whole point of an overlay is that it can be dropped, versioned
// and disabled separately from the app bundle.
//
// Why fixed names, not hashed: the injector writes the tag text, so the file
// name is part of the contract. Cache busting is handled by the manifest
// (write-manifest.js) and the server's own no-store on index.html.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, 'src', 'overlays');
const dst = path.join(here, 'dist', 'overlays');

const OVERLAYS = [
  ['web-quality.js', 'the quality-tier switcher is missing from the left rail'],
  ['web-binding.js', 'the cloud-binding panel is missing from the left rail'],
];

let copied = 0;
for (const [name, without] of OVERLAYS) {
  const from = path.join(src, name);
  if (!fs.existsSync(from)) {
    console.warn(`WARNING: ${from} missing — ${without}.`);
    continue;
  }
  fs.mkdirSync(dst, { recursive: true });
  fs.copyFileSync(from, path.join(dst, name));
  copied += 1;
}
console.log(`overlays: ${copied} script(s) copied into dist/overlays/`);
