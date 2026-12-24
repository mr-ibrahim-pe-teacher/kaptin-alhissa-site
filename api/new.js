// آخر فيديوهات القناة من خلاصة يوتيوب العامة، فيتجدد إعلان «الحلقة الجديدة» وحده. بلا مفاتيح وبلا بيانات زوار.
// /api/new يعيد {long:[{id,t,d}],short:[...]} و /api/new?img=ID يعيد صورة الغلاف من الموقع نفسه
const CH = '0LHzASkFwe5neMPULasT7w';
const get = async u => { const r = await fetch(u, { signal: AbortSignal.timeout(6000) }); if (!r.ok) throw Error(r.status); return r; };
const text = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const feed = async p => [...(await (await get(`https://www.youtube.com/feeds/videos.xml?playlist_id=${p}${CH}`)).text()).matchAll(/<entry>[\s\S]*?<\/entry>/g)].map(([e]) => ({
  id: e.match(/<yt:videoId>([\w-]{11})</)[1], t: text(e.match(/<title>([\s\S]*?)<\/title>/)[1]), d: e.match(/<published>(.*?)</)[1] }));
module.exports = async (req, res) => {
  const id = new URL(req.url, 'http://x').searchParams.get('img');
  try {
    if (id !== null) {
      if (!/^[\w-]{11}$/.test(id)) return res.status(400).end();
      const r = await get(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`).catch(() => get(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`));
      res.setHeader('Content-Type', 'image/jpeg'); res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
      return res.end(Buffer.from(await r.arrayBuffer()));
    }
    const [long, short] = await Promise.all([feed('UULF'), feed('UUSH')]);
    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=1800, stale-while-revalidate=86400');
    res.status(200).json({ long, short });
  } catch (e) { res.setHeader('Cache-Control', 'no-store'); res.status(502).json({ error: String(e.message || e) }); }
};
