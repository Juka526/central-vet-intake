const issuer = 'central-vet-mcp-worker';
const lifetime = 60;
const allowedScopes = new Set(['mcp:read', 'mcp:write']);
const signAlgorithm = { name: 'ECDSA', hash: 'SHA-256' };
const utf8 = new TextEncoder();
const header = encode(utf8.encode(JSON.stringify({ alg:'ES256', typ:'central-vet-guardian+jwt' })));

function encode(bytes) {
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

function decode(segment) {
  return Uint8Array.from(atob(segment.replaceAll('-', '+').replaceAll('_', '/')), ch => ch.charCodeAt(0));
}

function guardianIdentity(value) {
  if (value?.provider !== 'google' || !/^[A-Za-z0-9_-]{1,255}$/.test(value.sub ?? '') ||
      typeof value.sub !== 'string' || !Array.isArray(value.scopes) || value.scopes.length === 0 ||
      value.scopes.length > allowedScopes.size || !value.scopes.every(scope => allowedScopes.has(scope)) ||
      new Set(value.scopes).size !== value.scopes.length) return null;
  return { provider: value.provider, sub: value.sub, scopes: value.scopes };
}

export async function issueGuardianGrant(key, { identity, audience, now = Date.now }) {
  const guardian = guardianIdentity(identity);
  if (!guardian || typeof audience !== 'string' || !audience) throw new TypeError('Invalid guardian or audience');
  const iat = Math.floor(now() / 1000);
  const payload = encode(utf8.encode(JSON.stringify({ ...guardian, iss:issuer, aud:audience, iat, exp:iat+lifetime })));
  const data = header + '.' + payload;
  const signature = await crypto.subtle.sign(signAlgorithm, key, utf8.encode(data));
  return data + '.' + encode(new Uint8Array(signature));
}

export async function verifyGuardianGrant(grant, key, { audience, now = Date.now }) {
  if (!key || !audience || typeof grant !== 'string' || grant.length > 2048 ||
      !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(grant)) return null;
  const [actualHeader, payload, signature] = grant.split('.');
  if (actualHeader !== header) return null;
  try {
    const verified = await crypto.subtle.verify(signAlgorithm, key, decode(signature), utf8.encode(header + '.' + payload));
    if (!verified) return null;
    const claims = JSON.parse(new TextDecoder().decode(decode(payload)));
    const time = Math.floor(now() / 1000);
    if (claims.iss !== issuer || claims.aud !== audience || !Number.isSafeInteger(claims.iat) ||
        claims.exp !== claims.iat + lifetime || time < claims.iat || time >= claims.exp) return null;
    const guardian = guardianIdentity(claims);
    return guardian && { ...guardian, expiresAt: claims.exp * 1000 };
  } catch {
    return null;
  }
}

export const guardianGrantHeader = 'x-central-vet-guardian';
