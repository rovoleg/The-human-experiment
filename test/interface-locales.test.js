import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext, Script} from 'node:vm';
const locales=['hi','id','bn','ur'];
test('methodology translates every field and uses all thirteen language choices',()=>{
 const html=readFileSync(new URL('../public/methodology.html',import.meta.url),'utf8');
 const start=html.indexOf('const copy={'),end=html.indexOf('\n};',start)+3;
 const words=runInNewContext(html.slice(start,end)+'\ncopy');
 for(const locale of locales){assert.deepEqual(Object.keys(words[locale]).sort(),Object.keys(words.en).sort());for(const value of Object.values(words[locale]))assert.ok(value.trim());assert.ok(html.includes('value="'+locale+'"'));}
 assert.ok(html.includes('["ar","ur"].includes(active)?"rtl"'));
});
test('explicit share and query locales override stored selection and persist through normal visits',()=>{
 const source=readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
 const start=source.indexOf("let savedLanguage='';"),end=source.indexOf('renderLanguage(savedLanguage);',start)+'renderLanguage(savedLanguage);'.length;
 for(const locale of locales){
  for(const [pathname,search,expected]of [['/share/'+locale,'',locale],['/','?lang='+locale,locale],['/','','ru']]){
   let selected;
   runInNewContext(source.slice(start,end),{translations:Object.fromEntries(['en','ru',...locales].map(k=>[k,{}])),localStorage:{getItem:()=> 'ru'},window:{location:{pathname,search}},navigator:{languages:['en']},URLSearchParams,renderLanguage:lang=>selected=lang});
   assert.equal(selected,expected);
  }
 }
});
test('inline scripts in localized public pages remain syntactically valid',()=>{
 for(const name of ['index','methodology','preferences','preferences-results','results','privacy','goal','support','volunteers-voice']){
 const html=readFileSync(new URL('../public/'+name+'.html',import.meta.url),'utf8');
 for(const [,attributes,script]of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)){
  if(/\bsrc=|application\/ld\+json|application\/json/.test(attributes)||!script.trim())continue;
  assert.doesNotThrow(()=>new Script(script),name);
 }
 }
});
