import { decide, issueReset, openDatabase } from './database.js';

const [command, id] = process.argv.slice(2);
const db = openDatabase();
try {
  if (command === 'reset' && id) {
    console.log('Single-use reset code valid for 15 minutes. Deliver only to the registered address.');
    console.log(issueReset(db,id));
  } else if (command === 'reviews') {
    console.table(db.prepare('SELECT r.id, u.email, broker, account, region, status, created, decided FROM reviews r JOIN users u ON r.user=u.id ORDER BY r.id DESC').all());
  } else if (command === 'inbox') {
    const rows = db.prepare('SELECT r.id,kind,created,u.email,details FROM requests r LEFT JOIN users u ON r.user=u.id ORDER BY r.id DESC').all();
    for (const row of rows) console.log({...row, details:JSON.parse(row.details)});
  } else if (['approve','decline','revoke'].includes(command) && Number.isSafeInteger(Number(id))) {
    decide(db, Number(id), command + 'd');
    console.log('Review', id, command + 'd');
  } else {
    throw Error('Use reviews, inbox, reset <email>, approve <id>, decline <id> or revoke <id>.');
  }
} finally { db.close(); }
