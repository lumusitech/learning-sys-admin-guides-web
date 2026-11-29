import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const MAX_BYTES = 80 * 1024 * 1024;

function totalSize(dir) {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      total += totalSize(path);
    } else if (entry.isFile()) {
      total += statSync(path).size;
    }
  }
  return total;
}

if (!statSync(DIST, { throwIfNoEntry: false })?.isDirectory()) {
  console.error(`No existe ${DIST}. Ejecuta pnpm build antes de check:dist.`);
  process.exit(1);
}

const bytes = totalSize(DIST);
const mb = bytes / (1024 * 1024);
console.log(`Tamaño de dist: ${mb.toFixed(1)} MB (límite ${(MAX_BYTES / (1024 * 1024)).toFixed(0)} MB)`);

if (bytes > MAX_BYTES) {
  console.error('dist supera el presupuesto. Revisa assets pesados en public/labs.');
  process.exit(1);
}
