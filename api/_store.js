import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { get as blobGetSdk, list as blobList, put as blobPut } from '@vercel/blob';

const AUTH_SALT = 'KP_WB_2027_SEC_SALT_9f4a7c2e';
const EXPECTED_ID_HASH = 'c461c6a31ba75d70d9e5b77dc9a1241b85f84c1f2df336016360dd5a57352ad4';
const EXPECTED_PW_HASH = '5bd27e859307e1a13eaae85783a43358538255a3b215570aa9213d0c816a0926';
const LOCAL_STORE_PATH = path.resolve(process.cwd(), '.data', 'kp-store.json');

let detectedBlobAccess = null;

function getRedisCreds() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  return url && token ? { url: url.replace(/\/$/, ''), token } : null;
}

function hasVercelBlob() {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.BLOB_STORE_ID && (process.env.VERCEL_OIDC_TOKEN || process.env.VERCEL))
  );
}

function getBlobPathname(key) {
  const digest = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`blob:${key}`)
    .digest('hex')
    .slice(0, 24);
  return `kp-store/${digest}.json`;
}

export function isCloudStoreConfigured() {
  return Boolean(getRedisCreds()) || hasVercelBlob() || !process.env.VERCEL;
}

export function getStoreMode() {
  if (getRedisCreds() || hasVercelBlob()) return 'cloud';
  if (!process.env.VERCEL) return 'local-file';
  return 'unconfigured';
}

async function readLocalStore() {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function writeLocalStore(data) {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export async function kvGet(key, fallback = null) {
  const redis = getRedisCreds();
  if (redis) {
    const resp = await fetch(`${redis.url}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${redis.token}` },
    });
    if (!resp.ok) throw new Error(`Redis GET failed (${resp.status})`);
    const payload = await resp.json();
    if (payload.result == null) return fallback;
    try {
      return typeof payload.result === 'string' ? JSON.parse(payload.result) : payload.result;
    } catch {
      return fallback;
    }
  }

  if (hasVercelBlob()) {
    const pathname = getBlobPathname(key);
    const { blobs } = await blobList({ prefix: pathname, limit: 1 });
    const match = blobs.find((b) => b.pathname === pathname) || blobs[0];
    if (!match) return fallback;
    const access = match.url.includes('.private.blob.') ? 'private' : 'public';
    detectedBlobAccess = access;
    const result = await blobGetSdk(match.url, { access, useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) return fallback;
    const raw = await new Response(result.stream).text();
    try {
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  if (!process.env.VERCEL) {
    const store = await readLocalStore();
    return key in store ? store[key] : fallback;
  }

  return fallback;
}

export async function kvSet(key, value) {
  const redis = getRedisCreds();
  if (redis) {
    const resp = await fetch(redis.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${redis.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['SET', key, JSON.stringify(value)]),
    });
    if (!resp.ok) throw new Error(`Redis SET failed (${resp.status})`);
    return true;
  }

  if (hasVercelBlob()) {
    const pathname = getBlobPathname(key);
    const body = JSON.stringify(value);
    const accessOrder = detectedBlobAccess === 'public' ? ['public', 'private'] : ['private', 'public'];
    let lastError = null;
    for (const access of accessOrder) {
      try {
        await blobPut(pathname, body, {
          access,
          allowOverwrite: true,
          addRandomSuffix: false,
          cacheControlMaxAge: 60,
          contentType: 'application/json',
        });
        detectedBlobAccess = access;
        return true;
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error('Vercel Blob PUT failed');
  }

  if (!process.env.VERCEL) {
    const store = await readLocalStore();
    store[key] = value;
    await writeLocalStore(store);
    return true;
  }

  return false;
}

function hashIterated(secret) {
  let buf = Buffer.from(`${AUTH_SALT}:${secret}`, 'utf8');
  for (let i = 0; i < 5000; i++) {
    buf = crypto.createHash('sha256').update(buf).digest();
  }
  return buf.toString('hex');
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getSigningSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    `${AUTH_SALT}:${EXPECTED_ID_HASH.slice(0, 16)}:${EXPECTED_PW_HASH.slice(0, 16)}`
  );
}

export function verifyCredentialsServer(accessId, password) {
  const cleanId = String(accessId || '').trim();
  const cleanPw = String(password || '').trim();

  if (process.env.ADMIN_ACCESS_ID && process.env.ADMIN_PASSWORD) {
    return (
      safeEqual(cleanId, process.env.ADMIN_ACCESS_ID.trim()) &&
      safeEqual(cleanPw, process.env.ADMIN_PASSWORD.trim())
    );
  }

  return (
    safeEqual(hashIterated(cleanId), EXPECTED_ID_HASH) &&
    safeEqual(hashIterated(cleanPw), EXPECTED_PW_HASH)
  );
}

export function issueAdminToken() {
  const exp = Date.now() + 4 * 60 * 60 * 1000;
  const nonce = crypto.randomBytes(12).toString('hex');
  const payload = `${nonce}.${exp}`;
  const sig = crypto.createHmac('sha256', getSigningSecret()).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export function verifyAdminRequest(req) {
  const header = req.headers?.authorization || req.headers?.Authorization || '';
  const match = String(header).match(/^Bearer\s+(.+)$/i);
  if (!match) return false;
  const parts = match[1].trim().split('.');
  if (parts.length !== 3) return false;
  const [nonce, expStr, sig] = parts;
  const exp = Number(expStr);
  if (!nonce || !Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${nonce}.${expStr}`)
    .digest('hex');
  return safeEqual(sig, expectedSig);
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body);
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}
