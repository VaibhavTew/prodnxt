const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const load = Module._load;
let localWrites = 0;
Module._load = function (name, parent, main) {
  if (name === 'server-only') return {};
  if (name === '@/lib/store') return {addRecord: async (_collection, data) => {localWrites++; return {id:'local-test',createdAt:new Date().toISOString(),...data}}};
  if (name.startsWith('@/')) name = path.join(__dirname, '..', name.slice(2));
  return load.call(this, name, parent, main);
};
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  }).outputText, filename);
};
process.env.SUPABASE_URL = 'https://test-project.supabase.co';
process.env.SUPABASE_SECRET_KEY = 'sb_secret_test';
delete process.env.SUPABASE_SECRET_KEYS;
delete process.env.ADMIN_EMAIL;
let transport;
global.fetch = async (input, init = {}) => transport(new URL(String(input)), init);
const {partnerPayload, listPartnerEnquiries, PartnerValidationError} = require('../lib/partner-submissions.ts');
const {POST} = require('../app/api/lead/route.ts');
const {AUDIENCES} = require('../lib/partners.ts');
const input = {type:'partner',name:' Test Partner ',email:' Partner@Example.Invalid ',organization:'Test College',role:'Faculty',phone:'+91 (98765) 43210',message:'A campus event',partnerType:'college',offering:AUDIENCES.college.offerings[0].id};
const expected = {name:'Test Partner',work_email:'partner@example.invalid',college:'Test College',role:'Faculty',phone:'919876543210',description:'[College]\nA campus event',interested:AUDIENCES.college.offerings[0].title};
const reply = (data, status=200) => new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json'}});
const row = {id:42,created_at:new Date().toISOString(),...expected,phone:919876543210};
const request = body => new Request('http://localhost/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
(async()=>{
 assert.deepEqual(partnerPayload(input),expected);
 const optional = partnerPayload({...input,role:'',phone:'',offering:'',message:''});
 assert.equal(optional.phone,null);assert.equal(optional.role,null);assert.equal(optional.interested,'General enquiry');
 for(const phone of ['-------','123','1234567890123456','98abc76543210']) assert.throws(()=>partnerPayload({...input,phone}),PartnerValidationError);
 assert.throws(()=>partnerPayload({...input,partnerType:'invalid'}),PartnerValidationError);
 assert.throws(()=>partnerPayload({...input,offering:AUDIENCES.company.offerings[0].id}),PartnerValidationError);
 transport = async (url, init) => {
  assert.equal(url.pathname,'/rest/v1/partner');assert.equal(init.method,'POST');assert.deepEqual(JSON.parse(init.body),expected);
  return reply(row);
 };
 assert.equal((await POST(request(input))).status,200);assert.equal(localWrites,0);
 let pages=0;
 transport=async(url)=>{
  const offset=Number(url.searchParams.get('offset'));assert.equal(offset,pages++*500);
  return reply(Array.from({length:offset===0?500:1},(_,i)=>({...row,id:offset+i+1})));
 };
 const records=await listPartnerEnquiries();assert.equal(records.length,501);assert.equal(records[500].id,'501');assert.equal(records[0].email,expected.work_email);
 assert.equal((await POST(request({...input,phone:'-------'}))).status,400);
 assert.equal((await POST(request({...input,offering:'invalid'}))).status,400);
 transport=()=>{throw new Error('A contact form must not call Supabase')};
 assert.equal((await POST(request({...input,type:'contact'}))).status,200);assert.equal(localWrites,1);
 const log=console.error;console.error=()=>{};
 try {
  transport=async()=>reply({code:'42501',message:'private diagnostic'},403);
  const failure=await POST(request(input));assert.equal(failure.status,503);assert.equal((await failure.text()).includes('private diagnostic'),false);assert.equal(localWrites,1);
 } finally {console.error=log;}
 console.log('PASS: partner field mapping, interest/audience validation, optional and bigint phones, Supabase-only partner saves, contact isolation, pagination and private error responses.');
})().catch(e=>{console.error(e);process.exitCode=1});
