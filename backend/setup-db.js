require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

const files = ['schema.sql','indexes.sql','triggers.sql','procedures.sql','views.sql','data.sql','users.sql'];

// Ye errors normal hain (cheez pehle se bani hai), inhe skip karenge
const IGNORE = [
  'ER_TABLE_EXISTS_ERROR','ER_DUP_ENTRY','ER_DUP_KEYNAME',
  'ER_SP_ALREADY_EXISTS','ER_TRG_ALREADY_EXISTS','ER_DB_CREATE_EXISTS'
];

function splitStatements(sql) {
  const stmts = [];
  let delim = ';';
  let buf = '';
  for (const line of sql.split(/\r?\n/)) {
    const m = line.match(/^\s*DELIMITER\s+(\S+)\s*$/i);
    if (m) { delim = m[1]; continue; }
    buf += line + '\n';
    if (buf.trim().endsWith(delim)) {
      const s = buf.trim().slice(0, -delim.length).trim();
      if (s) stmts.push(s);
      buf = '';
    }
  }
  if (buf.trim()) stmts.push(buf.trim());
  return stmts;
}

(async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: { rejectUnauthorized: false }
  });
  console.log('Connected to Aiven\n');

  for (const f of files) {
    const sql = fs.readFileSync(path.join(__dirname, '..', 'database', f), 'utf8');
    let ok = 0, skipped = 0, failed = 0;

    for (const s of splitStatements(sql)) {
      if (/^\s*(CREATE\s+DATABASE|USE\s)/i.test(s)) continue;
      try {
        await conn.query(s);
        ok++;
      } catch (e) {
        if (IGNORE.includes(e.code)) {
          skipped++;
        } else {
          failed++;
          console.log('   ERROR in', f, '->', e.message.slice(0, 150));
        }
      }
    }
    console.log(failed ? 'FAIL' : 'OK  ', f, `(ok: ${ok}, already: ${skipped}, failed: ${failed})`);
  }

  await conn.end();
  console.log('\nDone');
})();