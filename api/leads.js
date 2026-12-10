import {
  getStoreMode,
  isCloudStoreConfigured,
  kvGet,
  kvSet,
  readJsonBody,
  sendJson,
  verifyAdminRequest,
} from './_store.js';

const LEADS_KEY = 'kp:leads:v1';

export default async function handler(req, res) {
  const mode = getStoreMode();
  const configured = isCloudStoreConfigured();

  try {
    if (req.method === 'GET') {
      if (!verifyAdminRequest(req)) {
        return sendJson(res, 401, { error: 'Unauthorized' });
      }
      const leads = configured ? await kvGet(LEADS_KEY, []) : [];
      return sendJson(res, 200, {
        configured,
        mode,
        leads: Array.isArray(leads) ? leads : [],
      });
    }

    if (req.method === 'POST') {
      const body = await readJsonBody(req);
      const role = String(body.role || '').trim();
      const organizationName = String(body.organizationName || '').trim();
      const name = String(body.name || '').trim();
      const phone = String(body.phone || '').replace(/\D/g, '');

      if (!['Seller', 'Distributor', 'School'].includes(role) || !organizationName || !name || !phone) {
        return sendJson(res, 400, { error: 'Invalid lead payload' });
      }

      const record = {
        id: body.id || `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role,
        organizationName,
        name,
        phone,
        createdAt: body.createdAt || new Date().toISOString(),
        status: 'New',
      };

      if (!configured) {
        return sendJson(res, 200, { saved: false, configured: false, mode, lead: record });
      }

      const existing = await kvGet(LEADS_KEY, []);
      const list = Array.isArray(existing) ? existing : [];
      const next = [record, ...list.filter((l) => l.id !== record.id)];
      await kvSet(LEADS_KEY, next);
      return sendJson(res, 201, { saved: true, configured: true, mode, lead: record });
    }

    if (req.method === 'PATCH') {
      if (!verifyAdminRequest(req)) {
        return sendJson(res, 401, { error: 'Unauthorized' });
      }
      if (!configured) {
        return sendJson(res, 200, { saved: false, configured: false, mode });
      }
      const body = await readJsonBody(req);
      const id = String(body.id || '');
      const existing = await kvGet(LEADS_KEY, []);
      const list = Array.isArray(existing) ? existing : [];
      const next = list.map((l) => {
        if (l.id !== id) return l;
        return {
          ...l,
          ...(body.status ? { status: body.status } : {}),
          ...(typeof body.notes === 'string' ? { notes: body.notes } : {}),
        };
      });
      await kvSet(LEADS_KEY, next);
      return sendJson(res, 200, { saved: true, configured: true, mode, leads: next });
    }

    if (req.method === 'DELETE') {
      if (!verifyAdminRequest(req)) {
        return sendJson(res, 401, { error: 'Unauthorized' });
      }
      if (!configured) {
        return sendJson(res, 200, { saved: false, configured: false, mode });
      }
      const body = await readJsonBody(req);
      if (body.clearAll) {
        await kvSet(LEADS_KEY, []);
        return sendJson(res, 200, { saved: true, configured: true, mode, leads: [] });
      }
      const id = String(body.id || '');
      const existing = await kvGet(LEADS_KEY, []);
      const list = Array.isArray(existing) ? existing : [];
      const next = list.filter((l) => l.id !== id);
      await kvSet(LEADS_KEY, next);
      return sendJson(res, 200, { saved: true, configured: true, mode, leads: next });
    }

    return sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Server error' });
  }
}
