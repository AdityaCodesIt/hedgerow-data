import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { lockfileProblems } from '../scripts/check-lockfile.mjs';

const pkg = (resolved, integrity = 'sha512-AAAA') => ({ version: '1.0.0', resolved, integrity });

test("the repository's own lockfile passes", () => {
  assert.deepEqual(lockfileProblems(JSON.parse(readFileSync('package-lock.json', 'utf8'))), []);
});

test('a package from another server, over http, or without a sha512 hash is refused', () => {
  const problems = lockfileProblems({
    lockfileVersion: 3,
    packages: {
      '': { name: 'x' },
      'node_modules/ok': pkg('https://registry.npmjs.org/ok/-/ok-1.0.0.tgz'),
      'node_modules/elsewhere': pkg('https://evil.example/ok-1.0.0.tgz'),
      'node_modules/plain': pkg('http://registry.npmjs.org/plain/-/plain-1.0.0.tgz'),
      'node_modules/git': pkg('git+https://github.com/x/y.git'),
      'node_modules/sha1': pkg('https://registry.npmjs.org/s/-/s-1.0.0.tgz', 'sha1-AAAA'),
      'node_modules/none': { version: '1.0.0' },
      'libs/local': { link: true, resolved: 'libs/local' },
    },
  });
  assert.deepEqual(
    problems.map((p) => p.split(':')[0]),
    [
      'node_modules/elsewhere',
      'node_modules/plain',
      'node_modules/git',
      'node_modules/sha1',
      'node_modules/none',
      'node_modules/none',
    ],
  );
  assert.deepEqual(lockfileProblems({ lockfileVersion: 1, dependencies: {} }), [
    'package-lock.json: lockfileVersion must be 2 or 3',
  ]);
});
