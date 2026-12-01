import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const c8Cli = fileURLToPath(new URL('../node_modules/c8/bin/c8.js', import.meta.url));
const testFiles = ['unit', 'integration'].flatMap((category) =>
    readdirSync(`test/${category}`)
        .filter((name) => name.endsWith('.test.js'))
        .map((name) => `test/${category}/${name}`)
);

const run = spawnSync(process.execPath, [
    c8Cli,
    'node',
    '--env-file=.env.test',
    '--test',
    '--test-concurrency=1',
    ...testFiles
], { stdio: 'inherit' });
const testsPassed = run.status === 0;

const coverage = spawnSync(process.execPath, ['scripts/checkCoverage.js'], {
    stdio: 'inherit'
});
const coveragePassed = coverage.status === 0;

if (!testsPassed || !coveragePassed) {
    process.exitCode = 1;
}
