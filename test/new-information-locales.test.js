import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
for(const [page,name] of [['goal','GOAL_TEXT'],['privacy','PRIVACY_TEXT']]){
 test(page+': new locales cover all page text and preserve Urdu direction',()=>{
 const source=readFileSync(new URL('../public/'+page+'.js',import.meta.url),'utf8');
 const html=readFileSync(new URL('../public/'+page+'.html',import.meta.url),'utf8');
 const words=runInNewContext(source.slice(0,source.indexOf('\n};')+3)+'\n'+name);
 const required=[...html.matchAll(/data-t="([^"]+)"/g)].map(m=>m[1]);
 for(const locale of ['hi','id','bn','ur']){
 assert.deepEqual(Object.keys(words[locale]).sort(),Object.keys(words.en).sort());
 for(const key of required){assert.ok(words[locale][key]?.trim(),locale+': '+key);assert.notEqual(words[locale][key],words.en[key]);}
 assert.ok(html.includes('value="'+locale+'"'));
 }
 assert.ok(source.includes("['ar','ur'].includes(lang)?'rtl'"));
 });
}
