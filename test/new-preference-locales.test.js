import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
for (const locale of ['id', 'hi', 'bn', 'ur']) test(locale+': preference UI covers every existing field and both language pickers',()=>{
 const source=readFileSync(new URL('../public/preferences-i18n.js',import.meta.url),'utf8');
 const start=source.indexOf('  const locales = {'),end=source.indexOf('  const sharedKey');
 const words=runInNewContext(source.slice(start,end)+'\nlocales');
 assert.equal(words[locale].dir,locale==='ur'?'rtl':'ltr');
 assert.deepEqual(Object.keys(words[locale]).sort(),Object.keys(words.en).sort());
 for(const [key,value]of Object.entries(words.en)){
  if(Array.isArray(value)){assert.equal(words[locale][key].length,value.length);}
  else assert.ok(words[locale][key].trim(),key);
 }
 for(const name of ['preferences','volunteers-voice']){
  const html=readFileSync(new URL('../public/'+name+'.html',import.meta.url),'utf8');
  assert.ok(html.includes('<option value="'+locale+'"'));
 }
});
