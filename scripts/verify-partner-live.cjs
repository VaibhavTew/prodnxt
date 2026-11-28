// Creates uniquely labelled synthetic enquiries, verifies the app/database flow,
// and deletes only those rows. No emails or webhooks are sent by the test server.
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { spawn } = require('node:child_process');
const path = require('node:path');
require('@next/env').loadEnvConfig(path.resolve(__dirname, '..'));
const { createAdminClient } = require('@supabase/server/core');
const db = createAdminClient();
const marker = randomUUID();
const emails = [`partner-${marker}@example.invalid`, `company-${marker}@example.invalid`];
const password = randomUUID();
const base = 'http://127.0.0.1:3002';
const server = spawn(process.execPath, [require.resolve('next/dist/bin/next'), 'start', '-p', '3002', '-H', '127.0.0.1'], {
  cwd: path.resolve(__dirname, '..'), windowsHide: true,
  env: { ...process.env, NODE_ENV: 'production', NEXT_DIST_DIR: '.next-verify', ADMIN_PASSWORD: password, ADMIN_SECRET: password, ADMIN_EMAIL: '', RESEND_API_KEY: '', FORM_WEBHOOK_URL: '' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let output = ''; let startupError; let stage = 'startup';
server.stdout.on('data', (data) => { output += data.toString(); });
server.stderr.on('data', (data) => { output += data.toString(); });
server.on('error', (error) => { startupError = error; });
const request = (url, init = {}) => fetch(base + url, { ...init, redirect: 'manual', signal: AbortSignal.timeout(20000) });
const post = (url, body) => request(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

async function main() {
  for (let attempt = 0; !output.includes('Ready in'); attempt++) {
    if (startupError) throw startupError;
    if (server.exitCode !== null || attempt > 100) throw new Error('Preview failed to start');
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  const input = {type:'partner',name:'Prodathon Partner Integration Test',email:emails[0],organization:'Automated Verification College',role:'Faculty',phone:'+91 98765 43210',message:'Synthetic enquiry; remove after verification.',partnerType:'college',offering:'future-ready-skills'};
  stage = 'validation';
  assert.equal((await post('/api/lead', {...input, phone:'-------'})).status,400);
  assert.equal((await post('/api/lead', {...input, offering:'invalid'})).status,400);
  stage = 'college submission';
  const saved = await post('/api/lead',input);
  assert.equal(saved.status,200); assert.equal((await saved.json()).ok,true);
  const result = await db.from('partner').select('*').eq('work_email',emails[0]).single();
  assert.equal(result.error,null);
  assert.equal(result.data.name,input.name);
  assert.equal(result.data.college,input.organization);
  assert.equal(String(result.data.phone),'919876543210');
  assert.equal(result.data.role,input.role);
  assert.equal(result.data.interested,'Build Future-Ready Skills');
  assert.equal(result.data.description,'[College]\n'+input.message);
  stage = 'company and optional fields';
  assert.equal((await post('/api/lead',{...input,email:emails[1],partnerType:'company',organization:'Automated Verification Company',role:'',phone:'',offering:''})).status,200);
  const optional = await db.from('partner').select('phone,role,interested,description').eq('work_email',emails[1]).single();
  assert.equal(optional.error,null); assert.equal(optional.data.phone,null); assert.equal(optional.data.role,null);
  assert.equal(optional.data.interested,'General enquiry'); assert.equal(optional.data.description.startsWith('[Company]'),true);
  stage = 'admin exports';
  assert.equal((await request('/api/admin/records?collection=partners')).status,401);
  const login = await post('/api/admin/login',{password}); assert.equal(login.status,200);
  const headers = {cookie:login.headers.get('set-cookie').split(';')[0]};
  const records = await request('/api/admin/records?collection=partners',{headers}); assert.equal(records.status,200);
  const row = (await records.json()).find((item)=>item.email===emails[0]); assert.equal(row.interested,'Build Future-Ready Skills');
  const csv = await request('/api/admin/records?collection=partners&format=csv',{headers}); assert.equal(csv.status,200);
  assert.equal((await csv.text()).includes(emails[0]),true);
  assert.equal((await request('/colleges')).status,200);
  assert.equal((await request('/register')).status,307);
  stage = 'public access check';
  if (process.env.SUPABASE_PUBLISHABLE_KEY) {
    const url = new URL('/rest/v1/partner',process.env.SUPABASE_URL);
    url.searchParams.set('select','id'); url.searchParams.set('work_email',`eq.${emails[0]}`);
    const publicRead = await fetch(url,{method:'HEAD',headers:{apikey:process.env.SUPABASE_PUBLISHABLE_KEY,Prefer:'count=exact'},signal:AbortSignal.timeout(15000)});
    const exposed = publicRead.ok && publicRead.headers.get('content-range')?.endsWith('/1');
    console.log(exposed ? 'ACTION REQUIRED: public API access can read partner rows. Run supabase/migrations/202611110001_partner_privacy.sql before collecting real enquiries.' : 'Public-key access could not read the synthetic partner row.');
  } else console.log('Public access check skipped: no publishable key configured. Apply the included privacy SQL before launch.');
  console.log('PASS: Supabase saves, full field mapping, college/company, optional phone/role, validation, admin authorization/JSON/CSV, partnership page and Google Form registration.');
}
main().catch(()=>{console.error(`Partner live verification failed at ${stage}; private request data suppressed.`);process.exitCode=1;}).finally(async()=>{
  try {
    const cleanup = await db.from('partner').delete().in('work_email',emails).eq('name','Prodathon Partner Integration Test');
    if (cleanup.error) throw new Error('Cleanup failed');
    const check = await db.from('partner').select('id',{count:'exact',head:true}).in('work_email',emails);
    if (check.error || check.count !== 0) throw new Error('Cleanup not verified');
    console.log('Removed all temporary partner test rows.');
  } catch {console.error('Unable to clean up synthetic enquiries named Prodathon Partner Integration Test.');process.exitCode=1;}
  server.kill();
});
