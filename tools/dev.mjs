import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { startServer } from './serve.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PORT = Number(process.env.PORT) || 3000;

let building = false;
let pending = false;

function build() {
  if (building) {
    pending = true;
    return;
  }
  building = true;
  console.log('\nBuilding…');
  const result = spawnSync(
    process.execPath,
    [path.join(ROOT, 'tools', 'build.mjs')],
    { cwd: ROOT, stdio: 'inherit' },
  );
  building = false;
  if (result.status === 0) {
    console.log('Build complete. Refresh the browser to see changes.');
  } else {
    console.error('Build failed. Fix the error and save again.');
  }
  if (pending) {
    pending = false;
    build();
  }
}

let timer = null;
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(build, 180);
}

const watchers = [];
function watchTarget(target) {
  if (!fs.existsSync(target)) return;
  const stat = fs.statSync(target);
  const watcher = stat.isDirectory()
    ? fs.watch(target, { recursive: true }, (event, filename) => {
        if (!filename) return;
        const name = filename.toString();
        if (name.includes('node_modules') || name.includes('.git') || name.includes('dist')) return;
        schedule();
      })
    : fs.watch(target, schedule);
  watchers.push(watcher);
}

build();

const { url } = await startServer({ dir: DIST, port: PORT });
console.log(`\nDev preview: ${url}/`);
console.log(`  EN: ${url}/en/`);
console.log(`  AR: ${url}/ar/`);
console.log(`  Style guide: ${url}/en/styleguide.html`);
console.log('Watching src/, assets/ and tools/ for changes…');

['src', 'assets', 'tools'].forEach((dir) => watchTarget(path.join(ROOT, dir)));
watchTarget(path.join(ROOT, 'tailwind.config.js'));

process.on('SIGINT', () => {
  watchers.forEach((watcher) => watcher.close());
  process.exit(0);
});
