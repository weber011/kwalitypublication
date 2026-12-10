import {
  getStoreMode,
  isCloudStoreConfigured,
  kvGet,
  kvSet,
  readJsonBody,
  sendJson,
  verifyAdminRequest,
} from './_store.js';

const KEYS = {
  series: 'kp:series:v1',
  gallery: 'kp:gallery:v1',
  contact: 'kp:contact:v1',
};

export default async function handler(req, res) {
  const mode = getStoreMode();
  const configured = isCloudStoreConfigured();

  try {
    if (req.method === 'GET') {
      if (!configured) {
        return sendJson(res, 200, { configured: false, mode, data: {} });
      }
      const [series, gallery, contact] = await Promise.all([
        kvGet(KEYS.series, null),
        kvGet(KEYS.gallery, null),
        kvGet(KEYS.contact, null),
      ]);
      return sendJson(res, 200, {
        configured: true,
        mode,
        data: { series, gallery, contact },
      });
    }

    if (req.method === 'PUT') {
      if (!verifyAdminRequest(req)) {
        return sendJson(res, 401, { error: 'Unauthorized' });
      }
      if (!configured) {
        return sendJson(res, 200, { saved: false, configured: false, mode });
      }
      const body = await readJsonBody(req);
      const section = body.section;
      if (!(section in KEYS)) {
        return sendJson(res, 400, { error: 'Invalid section' });
      }
      await kvSet(KEYS[section], body.value ?? null);
      return sendJson(res, 200, { saved: true, configured: true, mode });
    }

    return sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Server error' });
  }
}
