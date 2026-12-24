'use strict'; // Reads the team password from standard input and stores only a salted hash.
const C = require('node:crypto'), fs = require('node:fs'), f = (process.env.DATA_DIR || '/data') + '/admin.json';
const p = fs.readFileSync(0, 'utf8').replace(/\r?\n$/, ''); if (p.length < 12) { console.log('STOP: use at least 12 characters'); process.exit(1); }
const s = C.randomBytes(16); fs.writeFileSync(f + '.new', JSON.stringify({ salt: s.toString('hex'), key: C.scryptSync(p, s, 32).toString('hex') }), { mode: 0o600 }); fs.renameSync(f + '.new', f); console.log('OK: team password saved');
