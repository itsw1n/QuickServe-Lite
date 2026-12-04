import { DatabaseSync } from 'node:sqlite';
const db=new DatabaseSync(':memory:');
db.exec("CREATE TABLE meals(name TEXT); INSERT INTO meals VALUES ('Chef''s pasta');");
const sample="Chef's pasta"; // fixed ordinary dummy input; never accepts command-line input
const query="SELECT name FROM meals WHERE name = ?";
console.log('SECURE: prepared statement separates data from query syntax.');
console.log(query);
const rows=db.prepare(query).all(sample);
console.log(rows);
if(rows.length!==1||rows[0].name!==sample)throw new Error('Expected one matching record');
db.close();
