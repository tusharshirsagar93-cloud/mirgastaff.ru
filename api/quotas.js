// Vercel Serverless API: Server-Side Locked Full 3,325 Organizations Database
// Private data file ./_quotas_full_data.json is bundled server-side only (never publicly downloadable).
const FULL_DATA = require('./_quotas_full_data.json');

const FB_API_KEY = 'AIzaSyDDy_MrCLzwr2k9XCEP75Ja9SLAxEW_4Gk';
const FB_PROJECT = 'primal-future-wf900';
const FB_DB = 'ai-studio-2f4979af-3a7e-4055-b7fd-1742b177dd78';
const DIRECTOR_EMAILS = new Set([
  'rajgaikwad9891@gmail.com',
  'migrapro@imap.mail.ru'
]);

async function verifyFirebaseToken(idToken) {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${FB_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken })
    }
  );
  if (!res.ok) return null;
  const data = await res.json();
  const user = data && Array.isArray(data.users) && data.users[0];
  if (!user || !user.localId) return null;
  return {
    uid: user.localId,
    email: String(user.email || '').trim().toLowerCase()
  };
}

async function hasPaidSpecialtyUnlock(uid, country, cat, idToken) {
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${FB_PROJECT}/databases/${FB_DB}/documents:runQuery`;
    const body = {
      structuredQuery: {
        from: [{ collectionId: 'quotaOrders' }],
        where: {
          fieldFilter: {
            field: { fieldPath: 'uid' },
            op: 'EQUAL',
            value: { stringValue: uid }
          }
        },
        limit: 25
      }
    };
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${idToken}`
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) return false;
    const rows = await res.json();
    if (!Array.isArray(rows)) return false;
    return rows.some(r => {
      const f = r && r.document && r.document.fields;
      if (!f) return false;
      const st = (f.status && f.status.stringValue) || '';
      const cCode = (f.countryCode && f.countryCode.stringValue) || '';
      const sp = (f.cat && f.cat.stringValue) || '';
      return st === 'Unlocked' && (!cCode || cCode === country) && (!sp || sp === cat);
    });
  } catch (e) {
    return false;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, private');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const authHeader = String(req.headers.authorization || '');
  const idToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!idToken) {
    return res.status(401).json({ ok: false, error: 'Sign in required' });
  }

  const user = await verifyFirebaseToken(idToken);
  if (!user) {
    return res.status(401).json({ ok: false, error: 'Invalid or expired session' });
  }

  const country = String(req.query.country || '356').replace(/\D/g, '').padStart(3, '0');
  const cat = String(req.query.cat || 'all').trim().toLowerCase();
  const isDirector = DIRECTOR_EMAILS.has(user.email);

  if (!isDirector) {
    if (!cat || cat === 'all') {
      return res.status(403).json({ ok: false, error: 'Registered specialty required' });
    }
    const unlocked = await hasPaidSpecialtyUnlock(user.uid, country, cat, idToken);
    if (!unlocked) {
      return res.status(403).json({ ok: false, error: 'Specialty pack locked — payment required' });
    }
  }

  const allOrgs = Array.isArray(FULL_DATA[country]) ? FULL_DATA[country] : [];
  const filtered = (cat && cat !== 'all')
    ? allOrgs.filter(o => Array.isArray(o.c) ? o.c.includes(cat) : (o.p || []).some(p => p[1] === cat))
    : allOrgs;

  return res.status(200).json({
    ok: true,
    role: isDirector ? 'director' : 'paid',
    country,
    cat,
    total: filtered.length,
    orgs: filtered
  });
};
