// تسجيل المعلمين: الاسم والبريد والتاريخ في قاعدة Upstash Redis المربوطة بمشروع فيرسل (جدول واحد kh:members، والمفتاح هو البريد).
// GET يعيد {on,n}: هل القاعدة مربوطة، وعدد المسجّلين. POST {n,e} يرسل الكود (أو يسجّل مباشرة إن لم يُربط البريد)، ومعه c يؤكد، و{e,del:true} يحذف.
// بعد تأكيد الكود يُعطى الجهاز رمزًا (t) يفتح حساب صاحبه وحده: {e,t} يقرأ، ومعه u اسم المستخدم، أو add:[المسار،العنوان]، أو rm:المسار، أو del. لا يعيد بيانات أي حساب بلا رمزه.
const { createHash, createHmac, timingSafeEqual, randomInt } = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL, KEY = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
// بعد ربط Resend من متجر فيرسل: لا يُسجَّل إلا من أدخل الكود الذي وصل إلى بريده، وفي جدول مستقل kh:teachers
const MAIL = process.env.RESEND_API_KEY || process.env[Object.keys(process.env).find(k => /RESEND.*API_KEY$/.test(k))], TAB = MAIL ? 'kh:teachers' : 'kh:members';
const db = async cmds => { const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + KEY }, body: JSON.stringify(cmds), signal: AbortSignal.timeout(6000) }); if (!r.ok) throw Error('db ' + r.status); const L = await r.json(); for (const x of L) if (x.error) throw Error('db'); return L.map(x => x.result); };
const tok = e => createHmac('sha256', KEY).update('hisab:' + e).digest('hex'), same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
// الدخول يبقى سنة: كعكة لا تقرؤها الصفحة (سفاري يمسح ذاكرة الصفحات بعد أسبوع بلا زيارة)، ومعها علامة khm تعرف بها الصفحة أن هناك حسابًا
const stay = (res, e) => res.setHeader('Set-Cookie', [['kh', e ? Buffer.from(e).toString('base64url') + '.' + tok(e) : '', '; HttpOnly'], ['khm', e ? 1 : '', '']].map(([k, v, x]) => `${k}=${v}; Path=/; Max-Age=${e ? 31536000 : 0}; Secure; SameSite=Lax${x}`));
// اسم المستخدم يتغيّر كل ١٤ يومًا (قرار إبراهيم ٢٦ ديسمبر)، ومعها ساعة بعد التغيير لتصحيح الخطأ. until: موعد التغيير التالي، أو صفر إن كان مفتوحًا
const until = m => m.ud && Date.now() - m.ud > 36e5 && Date.now() - m.ud < 12096e5 ? m.ud + 12096e5 : 0;
const PATH = /^\/(?:[a-z0-9-]{1,60}\/){1,3}$/;
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !KEY) return res.status(req.method === 'GET' ? 200 : 503).json({ on: false, n: 0 });
  try {
    if (req.method === 'GET') return res.status(200).json({ on: true, mail: !!MAIL, n: (await db([['HLEN', TAB]]))[0] });
    if (req.method !== 'POST') return res.status(405).end();
    if (!/^application\/json/.test(req.headers['content-type'] || '') || req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).end();
    const b = req.body && typeof req.body === 'object' ? req.body : {}, s = v => typeof v === 'string' ? v : '', clean = (v, l) => s(v).replace(/[\p{C}<>]/gu, '').replace(/^[=+\-@\s]+/, '').trim().slice(0, l);
    if (s(b.x)) return res.status(200).json({ ok: true });   // خانة مخفية لا يملؤها إلا برنامج آلي
    if (b.out) { stay(res); return res.status(200).json({ ok: true }); }
    if (b.me) {   // هذا الجهاز دخل من قبل
      const [, a, t] = /(?:^|;\s*)kh=([\w-]+)\.([0-9a-f]{64})/.exec(req.headers.cookie || '') || [], e = a && Buffer.from(a, 'base64url').toString();
      const m = e && MAIL && same(t, tok(e)) && JSON.parse((await db([['HGET', TAB, e]]))[0] || 'null'); if (!m) { stay(res); return res.status(401).end(); }
      stay(res, e); return res.status(200).json({ ok: true, v: true, e, t, n: m.n, u: m.u || '', d: m.d, w: until(m), f: m.f || [] });
    }
    const e = s(b.e).trim().toLowerCase(), n = clean(b.n, 60) || (b.in ? clean(e.split('@')[0], 60) : '');
    if (e.length > 120 || !/^[^\s@"'<>=+][^\s@"'<>]*@[^\s@"'<>]+\.[a-z]{2,}$/.test(e) || (!b.del && !b.in && b.t === undefined && n.length < 2)) return res.status(400).end();
    const read = async () => JSON.parse((await db([['HGET', TAB, e]]))[0] || 'null'), show = m => ({ ok: true, n: m.n, u: m.u || '', d: m.d, w: until(m), f: m.f || [] });
    if (b.t !== undefined) {   // صاحب الحساب
      if (!MAIL || !/^[0-9a-f]{64}$/.test(s(b.t)) || !same(s(b.t), tok(e))) return res.status(401).end();
      const l = 'kh:ra:' + e; if ((await db([['INCR', l], ['EXPIRE', l, 3600]]))[0] > 300) return res.status(429).end();
      const m = await read(); if (!m) return res.status(401).end();
      if (b.del) { await db([['HDEL', TAB, e]]); stay(res); return res.status(200).json({ ok: true }); }
      const p = b.add ? s(b.add[0]) : s(b.rm); if ((b.add || b.rm) && !PATH.test(p)) return res.status(400).end();
      if (b.add || b.rm) m.f = (m.f || []).filter(x => x[0] !== p); if (b.add) m.f = [[p, clean(b.add[1], 90)], ...m.f].slice(0, 200);
      if (b.u !== undefined && clean(b.u, 24) !== (m.u || '')) { if (until(m)) return res.status(423).end(); m.u = clean(b.u, 24); if (!m.ud || Date.now() - m.ud >= 12096e5) m.ud = Date.now(); }
      if (b.add || b.rm || b.u !== undefined) await db([['HSET', TAB, e, JSON.stringify(m)]]);
      if (b.k === true) stay(res, e); return res.status(200).json(show(m));
    }
    // حد المحاولات: ٦٠ في الساعة لكل شبكة (المدرسة كلها قد تخرج من عنوان واحد). يُحفظ العنوان مشفّرًا ساعة واحدة
    const k = 'kh:rl:' + createHash('sha256').update(KEY + (req.headers['x-real-ip'] || '') + Math.floor(Date.now() / 36e5)).digest('hex').slice(0, 24);
    if ((await db([['INCR', k], ['EXPIRE', k, 3600]]))[0] > 60) return res.status(429).end();
    const save = () => db([b.del ? ['HDEL', TAB, e] : ['HSETNX', TAB, e, JSON.stringify({ n, d: new Date().toISOString().slice(0, 10) })]]).then(() => res.status(200).json({ ok: true, v: false }));
    if (!MAIL) return await save();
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
    await db([['DEL', o], b.del ? ['HDEL', TAB, e] : ['HSETNX', TAB, e, JSON.stringify({ n, d: new Date().toISOString().slice(0, 10) })]]);
    if (b.del) stay(res); else if (b.k !== false) stay(res, e);
    res.status(200).json(b.del ? { ok: true, v: true } : { ...show(await read()), v: true, t: tok(e) });
  } catch (x) { res.status(502).json({ error: 'try again' }); }
};
Object.assign(module.exports, { db, tok, same, TAB, ready: !!(URL_ && KEY && MAIL) });   // يستخدمها musaid.js
