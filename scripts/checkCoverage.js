import { readFile } from 'node:fs/promises';

const report = JSON.parse(await readFile('coverage/coverage-summary.json', 'utf8'));
const rulePath = Object.keys(report).find((file) =>
    file.replaceAll('\\', '/').toLowerCase().endsWith('/backend/regranegocios.js')
);

if (!rulePath) {
    throw new Error('Relatório de cobertura não contém backend/regraNegocios.js.');
}

const backendLines = report.total.lines.pct;
const ruleLines = report[rulePath].lines.pct;
console.log(`Cobertura backend: ${backendLines}% (mínimo 80%)`);
console.log(`Cobertura regraNegocios.js: ${ruleLines}% (mínimo 90%)`);

if (backendLines < 80 || ruleLines < 90) {
    process.exitCode = 1;
}
