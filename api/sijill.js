// تسجيل المعلمين: الاسم والبريد والتاريخ في قاعدة Upstash Redis المربوطة بمشروع فيرسل (جدول واحد kh:members، والمفتاح هو البريد).
// GET يعيد {on,n}: هل القاعدة مربوطة، وعدد المسجّلين. POST {n,e} يرسل الكود (أو يسجّل مباشرة إن لم يُربط البريد)، ومعه c يؤكد، و{e,del:true} يحذف. لا يعيد أي اسم أو بريد أبدًا.
const { createHash, randomInt } = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, KEY = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
// بعد ربط Resend من متجر فيرسل: لا يُسجَّل إلا من أدخل الكود الذي وصل إلى بريده، وفي جدول مستقل kh:teachers
const MAIL = process.env.RESEND_API_KEY || process.env[Object.keys(process.env).find(k => /RESEND.*API_KEY$/.test(k))], TAB = MAIL ? 'kh:teachers' : 'kh:members';
const db = async cmds => { const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + KEY }, body: JSON.stringify(cmds), signal: AbortSignal.timeout(6000) }); if (!r.ok) throw Error('db ' + r.status); const L = await r.json(); for (const x of L) if (x.error) throw Error('db'); return L.map(x => x.result); };
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !KEY) return res.status(req.method === 'GET' ? 200 : 503).json({ on: false, n: 0 });
  try {
    if (req.method === 'GET') return res.status(200).json({ on: true, mail: !!MAIL, n: (await db([['HLEN', TAB]]))[0] });
    if (req.method !== 'POST') return res.status(405).end();
    if (!/^application\/json/.test(req.headers['content-type'] || '') || req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).end();
    const b = req.body && typeof req.body === 'object' ? req.body : {}, s = v => typeof v === 'string' ? v : '';
    if (s(b.x)) return res.status(200).json({ ok: true });   // خانة مخفية لا يملؤها إلا برنامج آلي
    const e = s(b.e).trim().toLowerCase(), n = s(b.n).replace(/[\p{C}<>]/gu, '').replace(/^[=+\-@\s]+/, '').trim().slice(0, 60);
    if (e.length > 120 || !/^[^\s@"'<>=+][^\s@"'<>]*@[^\s@"'<>]+\.[a-z]{2,}$/.test(e) || (!b.del && n.length < 2)) return res.status(400).end();
    // حد المحاولات: ٦٠ في الساعة لكل شبكة (المدرسة كلها قد تخرج من عنوان واحد). يُحفظ العنوان مشفّرًا ساعة واحدة
    const k = 'kh:rl:' + createHash('sha256').update(KEY + (req.headers['x-real-ip'] || '') + Math.floor(Date.now() / 36e5)).digest('hex').slice(0, 24);
    if ((await db([['INCR', k], ['EXPIRE', k, 3600]]))[0] > 60) return res.status(429).end();
    const save = v => db([b.del ? ['HDEL', TAB, e] : ['HSETNX', TAB, e, JSON.stringify({ n, d: new Date().toISOString().slice(0, 10) })]]).then(() => res.status(200).json({ ok: true, v }));
    if (!MAIL) return await save(false);
    // تأكيد البريد: كود من ٦ أرقام يصلح ١٥ دقيقة، و٥ محاولات، ورسالة واحدة في الدقيقة. يُحفظ الكود مشفّرًا
    const o = 'kh:otp:' + e, h = c => createHash('sha256').update(KEY + e + c).digest('hex');
    if (b.c === undefined) {
      if ((await db([['SET', 'kh:cd:' + e, 1, 'EX', 60, 'NX']]))[0] !== 'OK') return res.status(409).end();
      const c = String(randomInt(1e5, 1e6)); await db([['SET', o, h(c), 'EX', 900], ['DEL', 'kh:try:' + e]]);
      const r = await fetch(process.env.RESEND_URL || 'https://api.resend.com/emails', { method: 'POST', headers: { Authorization: 'Bearer ' + MAIL, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(8000), body: JSON.stringify({ from: 'كابتن الحصة <tasjil@kaptinalhissa.com>', to: [e], subject: `كود التأكيد: ${c}`,
        text: `كود التأكيد في موقع كابتن الحصة: ${c}\nيصلح ١٥ دقيقة. إن لم تطلبه فتجاهل الرسالة.`, html: `<div dir="rtl" style="font:18px/1.8 Tahoma,Arial,sans-serif;color:#0F1B2D;max-width:460px;margin:auto;padding:24px"><b style="font-size:22px">كابتن الحصة</b><p>كود التأكيد:</p><p dir="ltr" style="font-size:36px;font-weight:bold;letter-spacing:8px;background:#C6F24E;border-radius:12px;padding:10px;text-align:center">${c}</p><p>يصلح ١٥ دقيقة. إن لم تطلبه فتجاهل الرسالة.</p></div>` }) });
      if (!r.ok) { console.error('resend', r.status, await r.text()); await db([['DEL', 'kh:cd:' + e]]); return res.status(503).end(); }
      return res.status(200).json({ code: true });
    }
    const [t, , want] = await db([['INCR', 'kh:try:' + e], ['EXPIRE', 'kh:try:' + e, 900], ['GET', o]]);
    if (t > 5 || !want || want !== h(s(b.c))) return res.status(401).end();
    await db([['DEL', o]]); await save(true);
  } catch (x) { res.status(502).json({ error: 'try again' }); }
};
