// Every package in package-lock.json comes from the public npm registry over
// HTTPS, with a sha512 integrity hash. A pull request could otherwise point one
// package at another server, and a collapsed lockfile diff would hide it.
//
//   node scripts/check-lockfile.mjs [package-lock.json]
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const REGISTRY = 'https://registry.npmjs.org/';

/** What is wrong with a parsed package-lock.json, as messages; empty when it is fine. */
export function lockfileProblems(lock) {
  const out = [];
  if (!(lock.lockfileVersion >= 2)) out.push('package-lock.json: lockfileVersion must be 2 or 3');
  for (const [path, pkg] of Object.entries(lock.packages ?? {})) {
    // The root project and workspace links have no download.
    if (path === '' || pkg.link) continue;
    if (!pkg.resolved?.startsWith(REGISTRY)) {
      out.push(`${path}: resolved from ${pkg.resolved ?? 'nowhere'}, not ${REGISTRY}`);
    }
    if (!/^sha512-[A-Za-z0-9+/]+=*$/.test(pkg.integrity ?? '')) {
      out.push(`${path}: needs a sha512 integrity hash`);
    }
  }
  return out;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = process.argv[2] ?? 'package-lock.json';
  const problems = lockfileProblems(JSON.parse(readFileSync(file, 'utf8')));
  for (const problem of problems) console.error(problem);
  if (problems.length) process.exit(1);
  console.log(`${file}: every package comes from ${REGISTRY} with a sha512 hash.`);
}
