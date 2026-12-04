import { DatabaseSync } from 'node:sqlite';
const db=new DatabaseSync(':memory:');
db.exec("CREATE TABLE meals(name TEXT); INSERT INTO meals VALUES ('Chef''s pasta');");
const sample="Chef's pasta"; // fixed ordinary dummy input; never accepts command-line input
const query="SELECT name FROM meals WHERE name = '"+sample+"'";
console.log('UNSAFE: query text includes user data directly.');
console.log(query);
try { console.log(db.prepare(query).all()); } catch { console.log('Expected demonstration: ordinary apostrophe breaks SQL syntax. A malicious input could change query meaning.'); }
db.close();
