import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
const read=name=>readFileSync(new URL('../db/'+name,import.meta.url),'utf8');
const migration=read('migrations/0020_expand_languages.sql');
const newCodes=['hi','id','bn','ur'];
function legacyDb(){
 const db=new DatabaseSync(':memory:');
 const schema=read('schema.sql').replaceAll(", 'hi', 'id', 'bn', 'ur'",'').replaceAll(",'hi','id','bn','ur'",'');
 db.exec(schema);
 db.exec(read('migrations/0017_public_answer_export_notice.sql'));
 const numbering=read('migrations/0007_stable_answer_numbers.sql');db.exec(numbering.slice(numbering.indexOf('CREATE UNIQUE INDEX')));
 db.exec('PRAGMA foreign_keys=ON;');return db;
}
const insertMain=(db,lang)=>db.prepare("INSERT INTO responses(language,free_answer,q2,q3,q4,created_at,is_public) VALUES(?,'answer',0,0,0,'date',1)").run(lang);
const insertPersonal=(db,lang)=>db.prepare("INSERT INTO hypothetical_preferences(language,answers_json,aggregate_consent,delete_token_hash,created_at) VALUES(?,'{}',0,?,'date')").run(lang,lang);
test('migration expands actual nine-language constraints while preserving all records, indexes, triggers and sequences',()=>{
 const db=legacyDb();try{
  for(const lang of newCodes){assert.throws(()=>insertMain(db,lang));assert.throws(()=>insertPersonal(db,lang));}
  db.exec("INSERT INTO responses(id,language,free_answer,q2,q3,q4,q2_other,q3_other,q4_other,gender,orientation,signature,created_at,public_id,participant_id,is_public,topic,ai_text_consent,export_notice_version) VALUES(7,'en','existing',1,2,3,'a','b','c',1,2,'signature','date','public','participant',1,'life',1,1); INSERT INTO response_reactions VALUES(7,'interesting','voter','date'); INSERT INTO topic_suggestions(response_id,suggested_topic,voter_hash,created_at) VALUES(7,'life','voter','date'); INSERT INTO hypothetical_preferences(id,language,answers_json,aggregate_consent,delete_token_hash,created_at,comment,public_consent,pseudonym,ai_text_consent,export_notice_version) VALUES(4,'ru','{\"scope\":\"none\"}',1,'hash','date','existing',1,'alias',1,1);");
  db.exec("UPDATE sqlite_sequence SET seq=500 WHERE name IN ('responses','hypothetical_preferences','topic_suggestions');");
  const tables=['responses','hypothetical_preferences','response_reactions','topic_suggestions'];
  const before=Object.fromEntries(tables.map(table=>[table,db.prepare('SELECT * FROM '+table).all()]));
  const indexes=db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%' ORDER BY name").all();
  db.exec(migration);
  for(const table of tables)assert.deepEqual(db.prepare('SELECT * FROM '+table).all(),before[table],table);
  assert.deepEqual(db.prepare("SELECT name FROM sqlite_master WHERE type='index' AND name LIKE 'idx_%' ORDER BY name").all(),indexes);
  assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);
  for(const name of ['responses','hypothetical_preferences','topic_suggestions'])assert.equal(db.prepare('SELECT seq FROM sqlite_sequence WHERE name=?').get(name).seq,500);
  for(const lang of newCodes){const main=insertMain(db,lang);assert.ok(main.lastInsertRowid>500);assert.ok(db.prepare('SELECT answer_number FROM responses WHERE id=?').get(main.lastInsertRowid).answer_number>2);assert.ok(insertPersonal(db,lang).lastInsertRowid>500);}
  assert.throws(()=>insertMain(db,'xx'));assert.throws(()=>insertPersonal(db,'xx'));
  assert.throws(()=>db.prepare("INSERT INTO response_reactions VALUES(999999,'interesting','orphan','date')").run());
  db.exec('DELETE FROM responses WHERE id=7;');assert.equal(db.prepare('SELECT COUNT(*) n FROM response_reactions').get().n,0);assert.equal(db.prepare('SELECT COUNT(*) n FROM topic_suggestions').get().n,0);
 }finally{db.close();}
});
test('migration handles empty survey tables without creating invalid sequence rows',()=>{const db=legacyDb();try{db.exec(migration);assert.ok(insertMain(db,'ur').lastInsertRowid>0);assert.ok(insertPersonal(db,'ur').lastInsertRowid>0);assert.equal(db.prepare('PRAGMA foreign_key_check').all().length,0);}finally{db.close();}});
