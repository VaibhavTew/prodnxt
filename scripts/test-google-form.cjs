const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const load = Module._load;
Module._load = function (name, parent, main) {
  if (name === 'server-only') return {};
  if (name.startsWith('@/')) name = path.join(__dirname, '..', name.slice(2));
  return load.call(this, name, parent, main);
};
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, filename);
};
const { googleFormUrl } = require('../lib/google-form.ts');
const { GET } = require('../app/register/route.ts');
const url = 'https://docs.google.com/forms/d/e/1FAIpQLTest/viewform?usp=sharing';
assert.equal(googleFormUrl(url), url);
assert.equal(googleFormUrl(' https://forms.gle/Example123 '), 'https://forms.gle/Example123');
assert.equal(googleFormUrl('1FAIpQLTest'), 'https://docs.google.com/forms/d/e/1FAIpQLTest/viewform');
assert.equal(googleFormUrl('https://docs.google.com/forms/d/form-id/edit'), 'https://docs.google.com/forms/d/form-id/viewform');
for (const input of ['', 'not a link', 'javascript:alert(1)', 'https://example.com',
  'http://forms.gle/Test', 'https://docs.google.com.evil.com/forms/d/e/Test/viewform',
  'https://user:password@forms.gle/Test', 'https://docs.google.com/document/d/Test/edit']) {
  assert.equal(googleFormUrl(input), null);
}
const previous = process.env.FORM_ID;
process.env.FORM_ID = url;
const redirect = GET();
assert.equal(redirect.status, 307);
assert.equal(redirect.headers.get('location'), url);
assert.equal(redirect.headers.get('cache-control'), 'no-store');
delete process.env.FORM_ID;
assert.equal(GET().status, 503);
if (previous !== undefined) process.env.FORM_ID = previous;
console.log('PASS: Google Form links/IDs, safe redirect destinations, redirect response and missing configuration.');
