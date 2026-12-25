'use strict'; // Makes clean copies of the databases that people filled in, ready to be packed.
const { DatabaseSync } = require('node:sqlite'), fs = require('node:fs'), d = process.env.DATA_DIR || '/data';
for (const n of ['hub', 'members']) { const to = `${d}/b_${n}.db`; fs.rmSync(to, { force: true }); new DatabaseSync(`${d}/${n}.db`).prepare('VACUUM INTO ?').run(to); }
