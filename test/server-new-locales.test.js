import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../src/index.js';
const locales=['hi','id','bn','ur'];
function environment(){
 const raw=new DatabaseSync(':memory:');raw.exec(readFileSync(new URL('../db/schema.sql',import.meta.url),'utf8'));
 raw.exec('ALTER TABLE responses ADD COLUMN export_notice_version INTEGER NOT NULL DEFAULT 0; ALTER TABLE hypothetical_preferences ADD COLUMN export_notice_version INTEGER NOT NULL DEFAULT 0;');
 const DB={prepare(sql){let params=[];return {bind(...p){params=p;return this;},async first(){return raw.prepare(sql).get(...params)||null;},async all(){return {results:raw.prepare(sql).all(...params)};},async run(){const result=raw.prepare(sql).run(...params);return {success:true,meta:{changes:Number(result.changes),last_row_id:Number(result.lastInsertRowid)}};}};}};
 return {raw,env:{DB,TURNSTILE_SECRET_KEY:'test-secret',RATE_LIMIT_SALT:'test-salt',PREFERENCES_ENABLED:'true'}};
}
test('new languages persist through both real SQL submission paths',async()=>{
 const previous=globalThis.fetch;globalThis.fetch=async()=>new Response(JSON.stringify({success:true}),{headers:{'content-type':'application/json'}});
 try{for(const language of locales){const {raw,env}=environment();try{
  const request=(path,body)=>new Request('https://example.test'+path,{method:'POST',headers:{'content-type':'application/json','CF-Connecting-IP':'127.0.0.1'},body:JSON.stringify(body)});
  const main=await worker.fetch(request('/api/submit',{language,freeAnswer:'This answer respects personal choices.',q2:0,q3:0,q4:0,authorConfirmed:true,turnstileToken:'test-token',aiTextConsent:true,exportNoticeVersion:1}),env);
  assert.equal(main.status,200,language+': '+await main.text());
  const personal=await worker.fetch(request('/api/preferences',{language,answers:{scope:'trust_conditions',motivation:['curiosity']},comment:'I would retain personal choice in this experiment.',consentToStore:true,aggregateConsent:true,publicConsent:true,aiTextConsent:true,exportNoticeVersion:1,turnstileToken:'test-token'}),env);
  assert.equal(personal.status,200,language+': '+await personal.text());
  for(const table of ['responses','hypothetical_preferences'])assert.equal(raw.prepare('SELECT language FROM '+table).get().language,language);
 }finally{raw.close();}}}finally{globalThis.fetch=previous;}
});
test('new-language share pages return localized metadata without referencing missing images',async()=>{
 for(const language of locales){const env={ASSETS:{fetch:async()=>new Response('<html lang="en"><head><!-- social-preview-start --><!-- social-preview-end --></head><body></body></html>')}};const response=await worker.fetch(new Request('https://example.test/share/'+language),env);assert.equal(response.status,200);const html=await response.text();assert.ok(html.includes('lang="'+language+'"'));assert.ok(html.includes('logo-human-crowd.png'));assert.ok(html.includes('og:title'));if(language==='ur')assert.ok(html.includes('dir="rtl"'));}
});
