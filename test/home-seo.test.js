import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import worker from '../src/index.js';
import { translations } from '../public/app.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const template = read('public/index.html');
const app = read('public/app.js');
const origin = 'https://humanexperiment.world';
const languages = 'en ru es pt zh de ja fr ar id hi bn ur'.split(' ');
const env = { ASSETS: { fetch: async request => {
  assert.equal(request.url, origin + '/');
  return new Response(template, {headers: {'Content-Type':'text/html', etag:'template'}});
}}};
const get = (path, method = 'GET') => worker.fetch(new Request(origin + path, {method}), env);
const decode = text => text.replaceAll('&quot;', '"').replaceAll('&gt;', '>').replaceAll('&lt;', '<').replaceAll('&amp;', '&');

test('13 server-rendered homepages share one reciprocal alternate set and sitemap', async () => {
  const sitemap = [...read('public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.equal(new Set(sitemap).size, sitemap.length);
  assert.equal(sitemap.length, 21);
  assert.ok(sitemap.every(url => url.startsWith(origin + '/') && !/[?#]|\.html|\/share\//.test(url)));
  const unique = [new Set(), new Set(), new Set()];
  const routes = JSON.parse(read('wrangler.jsonc')).assets.run_worker_first;
  for (const lang of [...languages, 'x-default']) {
    const path = lang === 'x-default' ? '/' : '/' + lang + '/';
    assert.ok(routes.includes(path) && sitemap.includes(origin + path));
    const response = await get(path + '?utm_source=test#survey-form');
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('etag'), null);
    assert.equal(response.headers.get('x-frame-options'), 'DENY');
    const html = await response.text();
    assert.deepEqual([...html.matchAll(/rel="canonical" href="([^"]+)"/g)].map(m => m[1]), [origin + path]);
    assert.equal((html.match(/hreflang=/g) || []).length, 14);
    assert.ok(html.includes('hreflang="x-default" href="' + origin + '/"'));
    for (const code of languages) {
      assert.ok(html.includes('hreflang="' + code + '" href="' + origin + '/' + code + '/"'));
      assert.ok(html.includes('<a lang="' + code + '" href="/' + code + '/">'));
    }
    for (const id of ['survey-form', 'role-paths']) {
      assert.ok(html.includes('href="#' + id + '"') && html.includes('id="' + id + '"'));
    }
    assert.ok(html.includes('href="/preferences.html"'));
    assert.doesNotMatch(html, /noindex/i);
    if (lang === 'x-default') continue;
    const copy = translations[lang];
    assert.ok(html.includes('<html lang="' + lang + '" dir="' + (['ar','ur'].includes(lang) ? 'rtl' : 'ltr') + '">'));
    assert.ok(html.includes('<option value="' + lang + '" selected'));
    const fields = [html.match(/<title>(.*?)<\/title>/)[1], html.match(/name="description" content="([^"]+)"/)[1], html.match(/<h1[^>]*>(.*?)<\/h1>/)[1]].map(decode);
    assert.deepEqual(fields, ['THE HUMAN EXPERIMENT — ' + copy.eyebrow, copy.intro1, copy.title]);
    fields.forEach((value, i) => unique[i].add(value));
    for (const [,key,text] of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
      assert.equal(decode(text), copy[key], lang + ' ' + key);
    }
    const head = await get(path, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(head.body, null);
  }
  assert.deepEqual(unique.map(set => set.size), [13,13,13]);
});

test('language paths, query and share links agree with browser language selection', async () => {
  const init = app.slice(app.indexOf("let savedLanguage='';"), app.indexOf('renderLanguage(savedLanguage);') + 'renderLanguage(savedLanguage);'.length);
  for (const lang of languages) {
    for (const path of ['/' + lang + '/?utm_source=test', '/share/' + lang, '/?lang=' + lang, '/share/en?lang=' + lang]) {
      const location = new URL(origin + path + '#role-paths');
      const html = await (await get(path)).text();
      assert.ok(html.includes('rel="canonical" href="' + origin + '/' + lang + '/"'));
      assert.ok(html.includes('<html lang="' + lang + '"'));
      let selected;
      runInNewContext(init, {translations, localStorage:{getItem:()=> 'de'}, window:{location}, navigator:{languages:['fr']}, URLSearchParams, renderLanguage:value => selected=value});
      assert.equal(selected, lang);
    }
  }
});
