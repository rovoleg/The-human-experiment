import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../public/preferences-results-preview.js',import.meta.url),'utf8');
const start=source.indexOf('  const samples = {'),end=source.indexOf('  const sampleUiByLanguage = {');
const demo=runInNewContext(source.slice(start,end)+'\n({samples,localizedSampleText,demoAnswerTranslations})');
for(const locale of ['hi','id','bn','ur'])test(locale+': every demo answer uses localized base and additional text',()=>{
 const words=demo.demoAnswerTranslations[locale];
 assert.equal(words.collective.length,4);assert.equal(words.hypothetical.length,3);assert.equal(words.extra.length,10);
 for(const kind of ['collective','hypothetical']){
  assert.equal(demo.samples[kind].length,kind==='collective'?101:100);
  demo.samples[kind].forEach((item,index)=>{
   const text=demo.localizedSampleText(item,kind,locale);
   assert.ok(text.trim().length>30,kind+': '+index);
   assert.doesNotMatch(text,/[А-Яа-яЁё]|additional test sample|I would |I am willing/);
   if(index>=(kind==='collective'?4:3))assert.ok(text.includes(words.suffix));
  });
 }
});
test('demo translations retain local-only guard and search uses displayed translation',()=>{
 assert.match(source,/\['localhost','127\.0\.0\.1','\[::1\]'\]/);
 assert.match(source,/get\('demo'\) === '101'/);
 assert.match(source,/const displayedText = localizedSampleText\(item, 'hypothetical', locale\)/);
 assert.match(source,/const fullText = localizedSampleText\(item, kind, locale\)/);
});
