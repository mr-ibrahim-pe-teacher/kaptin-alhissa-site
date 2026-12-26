// تسجيل المعلمين: الاسم والبريد والتاريخ في قاعدة Upstash Redis المربوطة بمشروع فيرسل (جدول واحد kh:members، والمفتاح هو البريد).
// GET يعيد {on,n}: هل القاعدة مربوطة، وعدد المسجّلين. POST {n,e} يسجّل، و{e,del:true} يحذف. لا يعيد أي اسم أو بريد أبدًا.
const { createHash } = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, KEY = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const db = async cmds => { const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + KEY }, body: JSON.stringify(cmds), signal: AbortSignal.timeout(6000) }); if (!r.ok) throw Error('db ' + r.status); const L = await r.json(); for (const x of L) if (x.error) throw Error('db'); return L.map(x => x.result); };
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !KEY) return res.status(req.method === 'GET' ? 200 : 503).json({ on: false, n: 0 });
  try {
    if (req.method === 'GET') return res.status(200).json({ on: true, n: (await db([['HLEN', 'kh:members']]))[0] });
    if (req.method !== 'POST') return res.status(405).end();
    if (!/^application\/json/.test(req.headers['content-type'] || '') || req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).end();
    const b = req.body && typeof req.body === 'object' ? req.body : {}, s = v => typeof v === 'string' ? v : '';
    if (s(b.x)) return res.status(200).json({ ok: true });   // خانة مخفية لا يملؤها إلا برنامج آلي
    const e = s(b.e).trim().toLowerCase(), n = s(b.n).replace(/[\p{C}<>]/gu, '').replace(/^[=+\-@\s]+/, '').trim().slice(0, 60);
    if (e.length > 120 || !/^[^\s@"'<>=+][^\s@"'<>]*@[^\s@"'<>]+\.[a-z]{2,}$/.test(e) || (!b.del && n.length < 2)) return res.status(400).end();
    // حد المحاولات: ٦٠ في الساعة لكل شبكة (المدرسة كلها قد تخرج من عنوان واحد). يُحفظ العنوان مشفّرًا ساعة واحدة
    const k = 'kh:rl:' + createHash('sha256').update(KEY + (req.headers['x-real-ip'] || '') + Math.floor(Date.now() / 36e5)).digest('hex').slice(0, 24);
    if ((await db([['INCR', k], ['EXPIRE', k, 3600]]))[0] > 60) return res.status(429).end();
    await db([b.del ? ['HDEL', 'kh:members', e] : ['HSETNX', 'kh:members', e, JSON.stringify({ n, d: new Date().toISOString().slice(0, 10) })]]);
    res.status(200).json({ ok: true });
  } catch (x) { res.status(502).json({ error: 'try again' }); }
};
