import assert from 'node:assert/strict';
import test from 'node:test';
import { Readable } from 'node:stream';
import { createHash } from 'node:crypto';
import { issueGuardianGrant, verifyGuardianGrant } from '../lib/mcp-guardian-grant.mjs';
import { createMcpWorker } from '../mcp/worker.mjs';
import { createMcpHandler } from '../cloud/mcp.mjs';

const keys = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']);
const other = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']);
const subject = { provider:'google', sub:'synthetic-guardian', scopes:['mcp:read'] };
const audience = 'https://intake.synthetic.invalid/internal/mcp';
const now = () => 1_800_000_000_000;
const verifiedSubject = { ...subject, expiresAt:now()+60_000 };
const rpc = (method, params, id = 1) => ({ jsonrpc:'2.0', method, params, id });
async function token(identity = subject) {
  return issueGuardianGrant(keys.privateKey, { identity, audience, now });
}
function cloudRequest(value, grant, headers = {}) {
  return Object.assign(Readable.from([Buffer.from(typeof value === 'string' ? value : JSON.stringify(value))]), {
    method:'POST', headers:{'content-type':'application/json', 'x-central-vet-guardian':grant, ...headers},
  });
}
function workerRequest() {
  return new Request('http://localhost/mcp?ignore=1', { method:'POST', headers:{
    'content-type':'application/json', 'x-central-vet-guardian':'untrusted',
    'x-user-id':'another-owner', 'x-demo-role':'vet', 'x-serverless-authorization':'untrusted',
    authorization:'Bearer synthetic-client-token',
  }, body:JSON.stringify(rpc('tools/list')) });
}

test('grants are expiring, audience-bound, and signed by the Worker key', async () => {
  const grant = await token();
  assert.deepEqual(await verifyGuardianGrant(grant, keys.publicKey, {audience,now}), verifiedSubject);
  assert.equal(await verifyGuardianGrant(grant, keys.publicKey, {audience,now:()=>now()+60_000}), null);
  assert.equal(await verifyGuardianGrant(grant, keys.publicKey, {audience,now:()=>now()-1000}), null);
  assert.equal(await verifyGuardianGrant(grant, keys.publicKey, {audience:'https://different.invalid',now}), null);
  assert.equal(await verifyGuardianGrant(grant, other.publicKey, {audience,now}), null);
  const [header,payload,signature] = grant.split('.');
  const altered = (payload[0] === 'A' ? 'B' : 'A') + payload.slice(1);
  assert.equal(await verifyGuardianGrant([header,altered,signature].join('.'), keys.publicKey, {audience,now}), null);
  await assert.rejects(token({...subject, scopes:['admin']}));
});

test('Worker rejects unauthenticated requests and rebuilds the upstream header allowlist', async () => {
  let forwarded = 0;
  const forward = async (url, init) => {
    forwarded++;
    assert.equal(url, audience);
    assert.equal(init.redirect, 'manual');
    assert.deepEqual([...init.headers.keys()], ['content-type','x-central-vet-guardian']);
    assert.deepEqual(await verifyGuardianGrant(init.headers.get('x-central-vet-guardian'), keys.publicKey, {audience,now}), verifiedSubject);
    return Response.json({ok:true});
  };
  const opts = { signingKey:keys.privateKey, audience, forward, now };
  assert.equal((await createMcpWorker(opts)(workerRequest())).status, 401);
  assert.equal((await createMcpWorker({...opts, authenticate:async()=>subject, forward:undefined})(workerRequest())).status, 503);
  assert.equal((await createMcpWorker({...opts, authenticate:async()=>subject})(workerRequest())).status, 200);
  const redirect = async () => Response.redirect('https://redirect.synthetic.invalid');
  assert.equal((await createMcpWorker({...opts, authenticate:async()=>subject, forward:redirect})(workerRequest())).status,502);
  assert.equal(forwarded,1);
});

test('Cloud Run rejects missing or forged grants and browser identity headers', async () => {
  const rpcHandler = createMcpHandler({ verificationKey:keys.publicKey, audience, now });
  const forged = await issueGuardianGrant(other.privateKey, { identity:subject, audience, now });
  const expired = await issueGuardianGrant(keys.privateKey, { identity:subject, audience, now:()=>now()-60_000 });
  const wrongAudience = await issueGuardianGrant(keys.privateKey, { identity:subject,
    audience:'https://other.synthetic.invalid/internal/mcp', now });
  for (const grant of [undefined, forged, 'not-a-grant', expired, wrongAudience]) {
    assert.equal((await rpcHandler(cloudRequest(rpc('ping'), grant, {'x-user-id':subject.sub}))).status,401);
  }
});

test('tool scope and authenticated owner constrain record reads and writes', async () => {
  const records = new Map();
  const store = {
    list(owner) { return records.get(owner) ?? []; },
    transact(owner, id, decide) {
      const items = records.get(owner) ?? [];
      const {value,result} = decide(items.find(item=>item.id===id) ?? null);
      if (value) records.set(owner,[...items,value]);
      return result;
    },
  };
  const tools = [
    {name:'read_fixture',scope:'mcp:read',run:(_args, visits)=>visits.list()},
    {name:'write_fixture',scope:'mcp:write',run:({id,label}, visits)=>visits.transact(id,current=>({
      value:{id,label}, result:{previous:current?.label ?? null},
    }))},
  ];
  const handler = createMcpHandler({verificationKey:keys.publicKey,audience,now,store,tools});
  const alice = await token({...subject,scopes:['mcp:read','mcp:write']});
  const bob = await token({...subject,sub:'synthetic-other'});
  const bobCanWrite = await token({...subject,sub:'synthetic-other',scopes:['mcp:read','mcp:write']});
  const call = (name,grant,args={}) => handler(cloudRequest(rpc('tools/call',{name,arguments:args}),grant,
    {'x-user-id':subject.sub,'x-demo-role':'vet'}));
  const id = '11111111-2222-4333-8444-555555555555';
  assert.equal((await call('write_fixture',bob,{id})).body.error.code,-32003);
  assert.equal(records.size,0);
  assert.deepEqual((await call('write_fixture',alice,{id,label:'original'})).body.result,{previous:null});
  assert.deepEqual((await call('read_fixture',bob,{owner:subject.sub})).body.result,[]);
  assert.deepEqual((await call('write_fixture',bobCanWrite,{id,label:'separate'})).body.result,{previous:null});
  assert.deepEqual((await call('read_fixture',bob)).body.result,[{id,label:'separate'}]);
  assert.deepEqual((await call('read_fixture',alice)).body.result,[{id,label:'original'}]);
  await assert.rejects(call('write_fixture',alice,{id:'../other-owner'}), /Invalid visit ID/);
  assert.deepEqual([...records.keys()],[subject.sub,'synthetic-other'].map(sub=>createHash('sha256').update(sub).digest('hex')));
});

test('Cloud Run rejects grants that expire while the tool request body is arriving', async () => {
  let time = now();
  let calls = 0;
  const handler = createMcpHandler({verificationKey:keys.publicKey,audience,now:()=>time,
    tools:[{name:'read_fixture',scope:'mcp:read',run:()=>{ calls++; return {}; }}],
  });
  const grant = await token();
  async function* delayedBody() {
    time += 60_000;
    yield Buffer.from(JSON.stringify(rpc('tools/call',{name:'read_fixture'})));
  }
  const request = Object.assign(Readable.from(delayedBody()), {
    method:'POST',headers:{'content-type':'application/json','x-central-vet-guardian':grant},
  });
  assert.equal((await handler(request)).status,401);
  assert.equal(calls,0);
});

test('Cloud Run skeleton handles basic JSON-RPC and exposes no production tools', async () => {
  const handler = createMcpHandler({ verificationKey:keys.publicKey, audience, now });
  const grant = await token();
  const call = value => handler(cloudRequest(value,grant));
  assert.equal((await call(rpc('initialize',{protocolVersion:'2025-03-26'}))).body.result.protocolVersion,'2025-03-26');
  assert.deepEqual((await call(rpc('tools/list'))).body.result,{tools:[]});
  assert.deepEqual((await call(rpc('ping'))).body.result,{});
  assert.equal((await call({jsonrpc:'2.0',method:'notifications/initialized'})).status,202);
  assert.equal((await call(rpc('nope'))).body.error.code,-32601);
  assert.equal((await call(rpc('tools/call',{name:'unknown'}))).body.error.code,-32602);
  assert.equal((await call('bad json')).body.error.code,-32700);
});
