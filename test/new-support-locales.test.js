import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../public/support.js',import.meta.url),'utf8');
const html=readFileSync(new URL('../public/support.html',import.meta.url),'utf8');
const dictionary=runInNewContext(source.slice(source.indexOf('const supportText'),source.indexOf('  const evmAddress'))+'\nsupportText');
test('four new support locales translate every field and retain payment placeholders',()=>{
 for(const locale of ['hi','id','bn','ur']) {
  assert.deepEqual(Object.keys(dictionary[locale]).sort(),Object.keys(dictionary.en).sort());
  for(const [key,value] of Object.entries(dictionary[locale])){assert.ok(value.trim());assert.notEqual(value,dictionary.en[key],locale+': '+key);}
  assert.match(dictionary[locale].warning,/\{asset\}/);assert.match(dictionary[locale].warning,/\{network\}/);
  assert.ok(html.includes('value="'+locale+'"'));
 }
 assert.ok(source.includes("['ar', 'ur'].includes(lang) ? 'rtl'"));
});
test('four new shared navigation dictionaries cover sharing and footer labels',()=>{
 const nav=readFileSync(new URL('../public/nav.js',import.meta.url),'utf8');
 for(const name of ['translations','footerCopy','shareLabels']) {
  const start=nav.indexOf('const '+name+' = {');const end=nav.indexOf('\n  };',start);
  const words=runInNewContext(nav.slice(start,end+5)+'\n'+name);
  for(const locale of ['hi','id','bn','ur'])assert.deepEqual(Object.keys(words[locale]).sort(),Object.keys(words.en).sort(),name+': '+locale);
 }
});
