import {
  issueAdminToken,
  readJsonBody,
  sendJson,
  verifyCredentialsServer,
} from './_store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  try {
    const body = await readJsonBody(req);
    const ok = verifyCredentialsServer(body.accessId, body.password);
    if (!ok) {
      return sendJson(res, 401, { ok: false, error: 'Invalid Admin Access ID or Password.' });
    }
    const token = issueAdminToken();
    return sendJson(res, 200, { ok: true, token });
  } catch {
    return sendJson(res, 400, { ok: false, error: 'Invalid request body.' });
  }
}
