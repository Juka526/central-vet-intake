import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { createMcpHandler } from '../cloud/mcp.mjs';
import { makeServer } from '../cloud/server.mjs';

// Pass the installed Miniflare module path if it lives outside this checkout.
const require = createRequire(import.meta.url);
const { Miniflare, convertV4MiniflareOptions } = require(process.argv[2] ?? 'miniflare');
const algorithm = { name:'ECDSA', namedCurve:'P-256' };
const keys = await crypto.subtle.generateKey(algorithm, true, ['sign','verify']);
const audience = 'https://intake.synthetic.invalid/internal/mcp';
const handler = createMcpHandler({verificationKey:keys.publicKey,audience});
const server = makeServer(async()=>({}), undefined, handler);

const fixture = `
import { createMcpWorker } from './mcp/worker.mjs';
export default {
  async fetch(request, env) {
    const algorithm = { name:'ECDSA', namedCurve:'P-256' };
    const privateKey = await env.FIXTURE_KEY.fetch('https://fixture-key.invalid').then(response=>response.json());
    const signingKey = await crypto.subtle.importKey('jwk',privateKey,algorithm,false,['sign']);
    return createMcpWorker({
      authenticate:async request=>request.headers.get('authorization') === 'Bearer synthetic-local-session'
        ? {provider:'google',sub:'synthetic-guardian',scopes:['mcp:read']} : null,
      signingKey, audience:'${audience}', forward:(url,init)=>env.CLOUD_RUN.fetch(url,init),
    })(request);
  },
};
`;
const paths = ['mcp/worker.mjs','lib/mcp-guardian-grant.mjs'];
const modules = await Promise.all(paths.map(async path=>({
  type:'ESModule',path,contents:await readFile(new URL('../'+path,import.meta.url),'utf8'),
})));
const privateJwk = await crypto.subtle.exportKey('jwk',keys.privateKey);
server.listen(0,'127.0.0.1');
await once(server,'listening');
const internal = 'http://127.0.0.1:'+server.address().port+'/internal/mcp';
let local;
let forwarded = 0;
try {
  const options = {
    name:'synthetic-mcp-fixture',host:'127.0.0.1',port:0,cf:false,compatibilityDate:'2026-12-05',
    modules:[{type:'ESModule',path:'fixture.mjs',contents:fixture}, ...modules],
    serviceBindings:{
      FIXTURE_KEY:()=>Response.json(privateJwk),
      CLOUD_RUN:async request=>{
        forwarded++;
        assert.equal(request.url,audience);
        for (const name of ['x-user-id','authorization','x-serverless-authorization','x-demo-role']) {
          assert.equal(request.headers.has(name),false);
        }
        return fetch(internal,{method:'POST',headers:request.headers,body:await request.text()});
      },
    },
  };
  local = new Miniflare(convertV4MiniflareOptions ? convertV4MiniflareOptions(options) : options);
  const init = {
    method:'POST',
    headers:{
      'content-type':'application/json','x-user-id':'synthetic-other',
      'x-serverless-authorization':'untrusted','x-central-vet-guardian':'untrusted','x-demo-role':'vet',
    },
    body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/list'}),
  };
  assert.equal((await local.dispatchFetch('http://localhost/mcp',init)).status,401);
  const authenticated = {...init,headers:{...init.headers,authorization:'Bearer synthetic-local-session'}};
  const joined = await local.dispatchFetch('http://localhost/mcp',authenticated);
  assert.equal(joined.status,200);
  assert.deepEqual(await joined.json(),{jsonrpc:'2.0',id:1,result:{tools:[]}});
  assert.equal(forwarded,1);
  assert.equal((await fetch(internal,init)).status,401);
  const unsigned = {method:'POST',headers:{'content-type':'application/json'},body:init.body};
  assert.equal((await fetch(internal,unsigned)).status,401);
  console.log('Miniflare to loopback Cloud Run: signed request, header filtering, unauthenticated Worker, and forged or unsigned Cloud Run requests passed.');
} finally {
  try {
    await local?.dispose();
  } finally {
    await new Promise(resolve=>server.close(resolve));
  }
}
