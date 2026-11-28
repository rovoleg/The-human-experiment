import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {runInNewContext} from 'node:vm';
import worker from '../src/index.js';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');

test('both written catalogs and CSVs open independently at exact batch boundaries', async t => {
  const raw = new DatabaseSync(':memory:');
  t.after(() => raw.close());
  for (const path of ['schema.sql','migrations/0016_results_releases.sql','migrations/0017_public_answer_export_notice.sql']) raw.exec(read('db/'+path));
  const DB = {prepare(sql) {
    let args = [];
    return {
      bind(...values) { args = values; return this; },
      first: async () => raw.prepare(sql).get(...args),
      all: async () => ({results: raw.prepare(sql).all(...args)}),
      run: async () => raw.prepare(sql).run(...args),
    };
  }};
  const get = path => worker.fetch(new Request('https://example.test/api/'+path),{DB});
  const data = async path => {
    const response = await get(path);
    assert.equal(response.status,200);
    return response.json();
  };
  const collective = raw.prepare("INSERT INTO responses (public_id,free_answer,language,q2,q3,q4,created_at,is_public,export_notice_version) VALUES (?,?,'en',1,1,1,'2026-11-01',?,1)");
  const personal = raw.prepare("INSERT INTO hypothetical_preferences (language,answers_json,comment,delete_token_hash,created_at,aggregate_consent,public_consent,export_notice_version) VALUES ('en',?, ?, ?,'2026-11-01',?, ?,1)");
  const choices = JSON.stringify({scope:'none',motivation:[]});
  const addCollective = n => collective.run('c-'+n,'Collective written response '+n,1);
  const addPersonal = n => personal.run(choices,'Personal written response '+n,'key-'+n,0,1);
  const csv = (stream,threshold,part=1) => get(`results/export?kind=answers&stream=${stream}&threshold=${threshold}&part=${part}`);
  collective.run('author-answer-1','Seeded example from the author',1);
  collective.run('private','Private written response',0);
  personal.run(choices,null,'legacy-empty',1,1);
  personal.run(choices,'Private written response','legacy-private',1,0);
  for (let n=1;n<=98;n++) { addCollective(n); addPersonal(n); }
  assert.equal((await data('public-responses')).total,0);
  assert.equal((await data('preferences/public')).total,0);
  assert.equal((await data('results')).unlocked,false);
  assert.equal((await csv('collective',100)).status,404);
  assert.equal((await csv('hypothetical',100)).status,404);

  // Even a historical statistics release with an oversized ID boundary does not authorize text.
  raw.exec("INSERT INTO results_releases VALUES ('hypothetical',100,110,9999,'2026-11-01','{}')");
  assert.equal((await csv('hypothetical',100)).status,404);
  addCollective(99);
  assert.equal((await data('results')).unlocked,true);
  assert.equal((await data('public-responses?limit=100')).total,99);
  assert.equal((await data('public-responses?id=author-answer-1')).total,0);
  assert.equal((await data('preferences/public')).total,0);

  // The first personal visit occurs after more than 100 written answers already exist.
  for (let n=99;n<=105;n++) addPersonal(n);
  let list = await data('preferences/public');
  assert.equal(list.writtenThreshold,100);
  assert.equal(list.total,99);
  assert.equal((await data('preferences/public?q=response+105')).total,0);
  assert.doesNotMatch(await (await csv('hypothetical',100)).text(),/response 105|Private written/);
  assert.match(await (await csv('hypothetical',100)).text(),/response 99"/);

  for (let n=100;n<=198;n++) addCollective(n);
  assert.equal((await data('public-responses?id=c-100')).total,0);
  assert.equal((await data('public-responses?q=response+198')).total,0);
  assert.equal((await data('public-responses?offset=99')).items.length,0);
  assert.equal((await data('results')).publishedThreshold,100);
  addCollective(199);
  const stats = await data('results');
  assert.equal(stats.publishedThreshold,200);
  assert.equal(stats.writtenThreshold,200);
  assert.equal((await data('public-responses')).total,199);
  assert.match(await (await csv('collective',200,2)).text(),/response 199"/);
  assert.doesNotMatch(await (await csv('collective',100)).text(),/response 100"/);
  assert.equal((await data('preferences/public')).total,99);

  raw.exec("DELETE FROM hypothetical_preferences WHERE delete_token_hash='key-99'");
  assert.equal((await data('preferences/public')).total,98);
  assert.equal((await data('preferences/public?q=response+100')).total,0);
  for (let n=106;n<=200;n++) addPersonal(n);
  list = await data('preferences/public');
  assert.equal(list.writtenThreshold,200);
  assert.equal(list.total,199);
  assert.equal((await data('preferences/stats')).stats.publishedThreshold,100);
});

test('all nine locales show distinct locked and published messages', () => {
  const window = {};
  runInNewContext(read('public/results-releases.js'),{window});
  for (const lang of ['en','ru','es','pt','zh','de','ja','fr','ar']) {
    const locked = window.writtenReleaseMessage(lang,0);
    const open = window.writtenReleaseMessage(lang,200);
    assert.ok(locked);
    assert.notEqual(locked,open);
    assert.ok(open.includes((200).toLocaleString(lang)));
    if(lang!=='en') assert.notEqual(locked,window.writtenReleaseMessage('en',0));
  }
  assert.equal(window.writtenReleaseMessage('ru',undefined),'');
});
