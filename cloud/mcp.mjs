import { createHash } from 'node:crypto';
import { guardianGrantHeader, verifyGuardianGrant } from '../lib/mcp-guardian-grant.mjs';
import { idPattern, jsonBody } from './visits.mjs';

export const mcpPath = '/internal/mcp';
const protocolVersion = '2025-03-26';

export function createMcpHandler({ verificationKey, audience, now = Date.now, store, tools = [] }) {
  const unauthorized = { status:401, body:{error:'Guardian grant required'} };
  return async function mcp(req) {
    if (req.method !== 'POST') return { status:405, body:{error:'POST required'} };
    const guardian = await verifyGuardianGrant(req.headers[guardianGrantHeader], verificationKey, {audience,now});
    if (!guardian) return unauthorized;

    let message;
    try {
      message = await jsonBody(req, 64_000);
    } catch (error) {
      if (error.status !== 400) return {status:error.status ?? 400,body:{error:'Invalid request body'}};
      return { body:{jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}} };
    }
    if (now() >= guardian.expiresAt) return unauthorized;
    const { id, method, params } = message;
    const validId = id === undefined || typeof id === 'string' || Number.isSafeInteger(id);
    const error = (code, reason) => ({ body:{jsonrpc:'2.0',id:validId ? id ?? null : null,error:{code,message:reason}} });
    const ok = result => ({ body:{jsonrpc:'2.0',id,result} });
    if (!validId || message.jsonrpc !== '2.0' || typeof method !== 'string') return error(-32600, 'Invalid request');
    if (id === undefined) return {status:202};

    switch (method) {
      case 'initialize':
        return ok({
          protocolVersion, capabilities:{tools:{}}, serverInfo:{name:'central-vet-intake',version:'0.1.0'},
          instructions:'서버가 준 질문을 그대로 한 번에 하나씩 물어보세요. 보호자의 답변은 원문 그대로 전달하세요. ' +
            '진단이나 처방을 하지 말고 서버가 준 위험 안내는 즉시 그대로 전달하세요. 실제 개인정보를 입력하지 않도록 안내하세요.',
        });
      case 'ping':
        return ok({});
      case 'tools/list':
        return ok({tools:tools.filter(tool=>guardian.scopes.includes(tool.scope)).map(({name,description,inputSchema})=>({name,description,inputSchema}))});
      case 'tools/call': {
        const tool = tools.find(entry=>entry.name === params?.name);
        if (!tool) return error(-32602, 'Unknown tool');
        if (!guardian.scopes.includes(tool.scope)) return error(-32003, 'Insufficient scope');
        // Google sub matches the existing Pages/Cloud Run owner namespace.
        const owner = createHash('sha256').update(guardian.sub).digest('hex');
        const visits = {
          list: () => store.list(owner, now()),
          transact(id, decide) {
            if (typeof id !== 'string' || !idPattern.test(id)) throw new TypeError('Invalid visit ID');
            return store.transact(owner, id, decide);
          },
        };
        return ok(await tool.run(params?.arguments, visits));
      }
      default:
        return error(-32601, 'Method not found');
    }
  };
}
