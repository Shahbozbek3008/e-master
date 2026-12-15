export type GoogleIdentity = { sub: string; email: string; name: string | null };

const DEMO_IDENTITY: GoogleIdentity = { sub: 'mock-google-demo', email: 'demo.e-usta@gmail.com', name: 'Demo Google' };

const toBase64Url = (value: object) => btoa(JSON.stringify(value)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

function fromBase64Url(segment: string) {
  const base64 = segment.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(segment.length / 4) * 4, '=');
  return new TextDecoder().decode(Uint8Array.from(atob(base64), (char) => char.charCodeAt(0)));
}

export function readGoogleIdToken(idToken: string): GoogleIdentity | null {
  const [, payload] = idToken.split('.');
  if (!payload) return null;
  try {
    const claims = JSON.parse(fromBase64Url(payload)) as Record<string, unknown>;
    if (typeof claims.sub !== 'string' || typeof claims.email !== 'string') return null;
    return { sub: claims.sub, email: claims.email, name: typeof claims.name === 'string' ? claims.name : null };
  } catch {
    return null;
  }
}

export const mockGoogleIdToken = (identity: GoogleIdentity = DEMO_IDENTITY) => `${toBase64Url({ alg: 'none', typ: 'JWT' })}.${toBase64Url(identity)}.mock`;
