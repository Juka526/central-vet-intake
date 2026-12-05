import { guardianGrantHeader, issueGuardianGrant } from '../lib/mcp-guardian-grant.mjs';

// The future OAuth adapter supplies authenticated grant properties. The service
// identity adapter supplies Cloud Run IAM credentials independently of the request.
export function createMcpWorker({ authenticate, forward, signingKey, audience, now } = {}) {
  return async function handle(request) {
    if (new URL(request.url).pathname !== '/mcp') return new Response(null, { status:404 });
    if (request.method !== 'POST') return new Response(null, { status:405, headers:{Allow:'POST'} });
    try {
      const identity = await authenticate?.(request);
      if (!identity) return new Response(null, { status:401, headers:{'WWW-Authenticate':'Bearer'} });
      if (!forward || !signingKey || !audience) return new Response(null, { status:503 });
      const grant = await issueGuardianGrant(signingKey, { identity, audience, now });
      const headers = new Headers({ [guardianGrantHeader]:grant });
      const contentType = request.headers.get('content-type');
      if (contentType) headers.set('content-type', contentType);
      const upstream = await forward(audience, { method:'POST', headers, body:request.body, redirect:'manual' });
      return upstream.status >= 300 && upstream.status < 400 ? new Response(null, { status:502 }) : upstream;
    } catch {
      return new Response(null, { status:503 });
    }
  };
}

export default { fetch:createMcpWorker() };
