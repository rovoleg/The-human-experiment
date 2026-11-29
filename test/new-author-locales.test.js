import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('../public/author-answers.js',import.meta.url),'utf8');
function dictionary(name){const start=source.indexOf('  const '+name+' = {');const end=source.indexOf('\n  };',start)+5;assert.ok(start>=0&&end>start,name);return runInNewContext(source.slice(start,end)+'\n'+name);}
const original=dictionary('answers'),localized=dictionary('localizedVolunteerAnswers'),quotes=dictionary('volunteerParagraphTranslations');
for(const locale of ['hi','id','bn','ur'])test(locale+': complete volunteer answer and highlighted quotation',()=>{
 assert.equal(localized[locale].length,original.en.volunteer.length);
 for(let i=0;i<original.en.volunteer.length;i++){
  assert.ok(localized[locale][i].trim().length>30,locale+' paragraph '+i);
  assert.notEqual(localized[locale][i],original.en.volunteer[i]);
 }
 assert.equal(quotes[locale],localized[locale][3]);
 assert.ok(localized[locale][3].includes('❤️'));
});

const collective=dictionary('localizedCollectiveAnswers');
for(const locale of ['hi','id','bn','ur'])test(locale+': complete collective author answer',()=>{
 assert.equal(collective[locale].length,original.en.collective.length);
 for(let i=0;i<original.en.collective.length;i++){assert.ok(collective[locale][i].trim().length>30);assert.notEqual(collective[locale][i],original.en.collective[i]);}
});
