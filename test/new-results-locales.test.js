import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../public/results.js',import.meta.url),'utf8');
const words=runInNewContext(source.slice(0,source.indexOf('\n};')+3)+'\nUI');
for (const locale of ['id','hi','bn','ur']) test(locale+': result labels cover the base dictionary, topics and threshold message',()=>{
 assert.deepEqual(Object.keys(words[locale]).sort(),Object.keys(words.en).sort());
 assert.deepEqual(Object.keys(words[locale].topics).sort(),Object.keys(words.en.topics).sort());
 for(const [key,value]of Object.entries(words[locale]))if(typeof value==='string')assert.ok(value.trim(),key);
 assert.match(words[locale].locked(100),/100/);assert.match(words[locale].locked(500),/500/);
 assert.notEqual(words[locale].locked(100),words.en.locked(100));
});

for (const locale of ['id','hi','bn','ur']) test(locale+': results views cover every stream and filter label',()=>{
 const start=source.indexOf('const RESULTS_VIEW_UI = {'),end=source.indexOf('\n};',start)+3;
 const views=runInNewContext(source.slice(start,end)+'\nRESULTS_VIEW_UI');
 assert.deepEqual(Object.keys(views[locale]).sort(),Object.keys(views.en).sort());
 for(const [key,value] of Object.entries(views[locale]))assert.ok(value.trim(),key);
});
