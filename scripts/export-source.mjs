// Keep a readable copy of the project source for the step-by-step brief.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
const files = ['package.json', 'jsconfig.json', 'postcss.config.mjs', 'eslint.config.mjs', '.env.example', '.gitignore'];
async function collect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await collect(file);
    else if (/\.(js|jsx|mjs|py|css|svg|json)$/.test(file)) files.push(file);
  }
}
for (const dir of ['app', 'components', 'lib', 'scripts']) await collect(dir);
let output = '# Portfolio source code\n\nGenerated with `node scripts/export-source.mjs`. Binary assets and the dependency lockfile are stored separately in the project.\n';
for (const file of files.sort()) {
  const ext = path.extname(file).slice(1);
  const language = ({ js: 'javascript', jsx: 'jsx', mjs: 'javascript', py: 'python', css: 'css', json: 'json', svg: 'xml' })[ext] || 'text';
  output += `\n## ${file.replaceAll('\\', '/')}\n\n\`\`\`${language}\n${await readFile(file, 'utf8')}\n\`\`\`\n`;
}
await writeFile('SOURCE.md', output);
