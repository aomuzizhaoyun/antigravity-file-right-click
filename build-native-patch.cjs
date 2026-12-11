const fs = require('node:fs');
const path = require('node:path');
const { Script } = require('node:vm');
const { readAsarLayout, patchAsarArchive, validateAsarCandidate } = require('./asar-patcher.cjs');
const original = process.argv[2];
const stage = process.argv[3];
const main = 'dist/ipcHandlers.js';
const preload = 'dist/preload.js';
const token = 'local-file-open-menu-v1';
const before = readAsarLayout(original);
if (before.files.get(preload).body.includes(Buffer.from(token))) throw new Error('Already patched');
const patch = filename => fs.readFileSync(path.join(__dirname, filename), 'utf8');
const anchor = "    // Safe external shell launch\n";
const changes = new Map([
    [main, body => {
        const source = body.toString('utf8');
        const newline = source.includes('\r\n') ? '\r\n' : '\n';
        const target = anchor.replace('\n', newline);
        if (source.split(target).length !== 2) throw new Error('Context menu insertion point changed');
        return Buffer.from(source.replace(target, () => patch('native-menu-main.js') + newline + target));
    }],
    [preload, body => body + '\n' + patch('native-menu-preload.js') + '\n']
]);
const result = patchAsarArchive(original, stage, changes);
validateAsarCandidate(original, stage, [main,preload], [{file:main,marker:token},{file:preload,marker:token}]);
for (const [file, content] of result) new Script(content.toString('utf8'), {filename:file});
console.log('Verified ASAR file list and JavaScript syntax:', [...result.keys()].join(', '));
