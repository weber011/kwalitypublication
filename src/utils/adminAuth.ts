const AUTH_SALT = 'KP_WB_2027_SEC_SALT_9f4a7c2e';
const EXPECTED_ID_HASH = 'c461c6a31ba75d70d9e5b77dc9a1241b85f84c1f2df336016360dd5a57352ad4';
const EXPECTED_PW_HASH = '5bd27e859307e1a13eaae85783a43358538255a3b215570aa9213d0c816a0926';

const SESSION_KEY = 'kp_admin_session_v1';
const LOCKOUT_KEY = 'kp_admin_lockout_v1';
const IDLE_TIMEOUT_MS = 15 * 60 * 1000; // 15 minutes inactivity lock
const MAX_ATTEMPTS = 5;

interface AdminSessionRecord {
  nonce: string;
  sig: string;
  serverToken?: string;
  lastActiveAt: number;
  expiresAt: number;
}

interface LockoutRecord {
  failedAttempts: number;
  lockedUntil: number;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

// Pure-JS SHA-256 fallback only for non-HTTPS LAN preview if crypto.subtle is unavailable
function sha256Fallback(data: Uint8Array): Uint8Array {
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const l = data.length;
  const bitLenHi = Math.floor((l * 8) / 0x100000000);
  const bitLenLo = (l * 8) >>> 0;
  const padLen = ((l + 9 + 63) & ~63);
  const padded = new Uint8Array(padLen);
  padded.set(data);
  padded[l] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padLen - 8, bitLenHi);
  view.setUint32(padLen - 4, bitLenLo);

  const W = new Uint32Array(64);
  for (let offset = 0; offset < padLen; offset += 64) {
    for (let i = 0; i < 16; i++) W[i] = view.getUint32(offset + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = ((W[i - 15] >>> 7) | (W[i - 15] << 25)) ^ ((W[i - 15] >>> 18) | (W[i - 15] << 14)) ^ (W[i - 15] >>> 3);
      const s1 = ((W[i - 2] >>> 17) | (W[i - 2] << 15)) ^ ((W[i - 2] >>> 19) | (W[i - 2] << 13)) ^ (W[i - 2] >>> 10);
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) outView.setUint32(i * 4, H[i]);
  return out;
}

async function digestBytes(bytes: Uint8Array): Promise<Uint8Array> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const copy = new Uint8Array(bytes.byteLength);
    copy.set(bytes);
    const buf = await window.crypto.subtle.digest('SHA-256', copy.buffer);
    return new Uint8Array(buf);
  }
  return sha256Fallback(bytes);
}

async function hashSecretIterated(secret: string): Promise<string> {
  const encoder = new TextEncoder();
  let bytes: Uint8Array = encoder.encode(`${AUTH_SALT}:${secret}`);
  for (let i = 0; i < 5000; i++) {
    bytes = await digestBytes(bytes);
  }
  return bytesToHex(bytes);
}

function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function readLockout(): LockoutRecord {
  try {
    const raw = localStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { failedAttempts: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw) as Partial<LockoutRecord>;
    return {
      failedAttempts: typeof parsed.failedAttempts === 'number' ? parsed.failedAttempts : 0,
      lockedUntil: typeof parsed.lockedUntil === 'number' ? parsed.lockedUntil : 0,
    };
  } catch {
    return { failedAttempts: 0, lockedUntil: 0 };
  }
}

function writeLockout(record: LockoutRecord): void {
  try {
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify(record));
  } catch {
    // ignore storage errors
  }
}

export function getLockoutStatus(): { locked: boolean; remainingMs: number; failedAttempts: number } {
  const rec = readLockout();
  const remainingMs = Math.max(0, rec.lockedUntil - Date.now());
  return {
    locked: remainingMs > 0,
    remainingMs,
    failedAttempts: rec.failedAttempts,
  };
}

function computeSessionSig(nonce: string, expiresAt: number): string {
  const bytes = new TextEncoder().encode(`${AUTH_SALT}:${nonce}:${expiresAt}:${EXPECTED_ID_HASH}`);
  return bytesToHex(sha256Fallback(bytes));
}

function createSession(serverToken?: string): void {
  const randomArr = new Uint8Array(16);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(randomArr);
  } else {
    for (let i = 0; i < randomArr.length; i++) randomArr[i] = Math.floor(Math.random() * 256);
  }
  const nonce = bytesToHex(randomArr);
  const now = Date.now();
  const expiresAt = now + 4 * 60 * 60 * 1000; // 4 hour max session
  const session: AdminSessionRecord = {
    nonce,
    sig: computeSessionSig(nonce, expiresAt),
    serverToken,
    lastActiveAt: now,
    expiresAt,
  };
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function getAdminAuthToken(): string | null {
  try {
    if (!isAdminAuthenticated()) return null;
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as Partial<AdminSessionRecord>;
    return session.serverToken || null;
  } catch {
    return null;
  }
}

export function isAdminAuthenticated(): boolean {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return false;
    const session = JSON.parse(raw) as Partial<AdminSessionRecord>;
    if (!session.nonce || !session.sig || !session.expiresAt || !session.lastActiveAt) {
      return false;
    }
    const now = Date.now();
    if (now > session.expiresAt || now - session.lastActiveAt > IDLE_TIMEOUT_MS) {
      sessionStorage.removeItem(SESSION_KEY);
      return false;
    }
    const expectedSig = computeSessionSig(session.nonce, session.expiresAt);
    return constantTimeEquals(session.sig, expectedSig);
  } catch {
    return false;
  }
}

export function refreshAdminSession(): void {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return;
    const session = JSON.parse(raw) as AdminSessionRecord;
    if (!isAdminAuthenticated()) return;
    session.lastActiveAt = Date.now();
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore
  }
}

export function logoutAdmin(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore
  }
}

export async function verifyAdminCredentials(
  accessId: string,
  password: string
): Promise<{ ok: boolean; error?: string; lockedMs?: number }> {
  const lockStatus = getLockoutStatus();
  if (lockStatus.locked) {
    const secs = Math.ceil(lockStatus.remainingMs / 1000);
    return {
      ok: false,
      lockedMs: lockStatus.remainingMs,
      error: `Too many failed attempts. Locked for ${secs}s.`,
    };
  }

  const trimmedId = accessId.trim();
  const trimmedPw = password.trim();

  // Prefer server-side verification + signed token when /api/admin-login is available
  let serverVerified: { ok: boolean; token?: string; authoritative?: boolean } = { ok: false };
  try {
    const resp = await fetch('/api/admin-login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessId: trimmedId, password: trimmedPw }),
    });
    if (resp.ok) {
      const data = (await resp.json()) as { ok?: boolean; token?: string };
      if (data.ok && data.token) {
        serverVerified = { ok: true, token: data.token, authoritative: true };
      }
    } else if (resp.status === 401) {
      serverVerified = { ok: false, authoritative: true };
    }
  } catch {
    // Offline or static-only preview fallback below
  }

  let idOk = false;
  let pwOk = false;
  if (serverVerified.authoritative) {
    idOk = serverVerified.ok;
    pwOk = serverVerified.ok;
  } else {
    const [idHash, pwHash] = await Promise.all([
      hashSecretIterated(trimmedId),
      hashSecretIterated(trimmedPw),
    ]);
    idOk = constantTimeEquals(idHash, EXPECTED_ID_HASH);
    pwOk = constantTimeEquals(pwHash, EXPECTED_PW_HASH);
  }

  if (idOk && pwOk) {
    writeLockout({ failedAttempts: 0, lockedUntil: 0 });
    createSession(serverVerified.token);
    return { ok: true };
  }

  const prev = readLockout();
  const nextFails = prev.failedAttempts + 1;
  let lockedUntil = 0;
  if (nextFails >= 8) {
    lockedUntil = Date.now() + 5 * 60 * 1000;
  } else if (nextFails >= MAX_ATTEMPTS) {
    lockedUntil = Date.now() + 60 * 1000;
  }
  writeLockout({ failedAttempts: nextFails, lockedUntil });

  if (lockedUntil > 0) {
    const secs = Math.ceil((lockedUntil - Date.now()) / 1000);
    return {
      ok: false,
      lockedMs: lockedUntil - Date.now(),
      error: `Invalid credentials. Admin access locked for ${secs}s.`,
    };
  }

  const remainingTries = MAX_ATTEMPTS - nextFails;
  return {
    ok: false,
    error: `Invalid Admin ID or Password (${remainingTries} attempt${remainingTries === 1 ? '' : 's'} remaining before lockout).`,
  };
}
