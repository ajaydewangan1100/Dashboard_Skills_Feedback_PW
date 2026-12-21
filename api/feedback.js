export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const { APPS_SCRIPT_URL, API_TOKEN } = process.env;
  if (!APPS_SCRIPT_URL || !API_TOKEN) return res.status(500).json({ error: 'Set APPS_SCRIPT_URL and API_TOKEN in Vercel.' });
  const url = APPS_SCRIPT_URL.trim().replace(/^["']|["']$/g, '');
  if (!/^https:\/\/script\.google\.com\/.*\/exec$/.test(url)) {
    return res.status(502).json({ error: 'APPS_SCRIPT_URL must be the web app link: it starts with https://script.google.com/ and ends with /exec.' });
  }
  try {
    const r = await fetch(url + '?token=' + encodeURIComponent(API_TOKEN.trim()));
    const text = await r.text();
    let data;
    try { data = JSON.parse(text); } catch {
      const title = (text.match(/<title>([^<]*)<\/title>/i) || [])[1] || 'no title';
      const message = (text.replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 200);
      return res.status(502).json({ error: `Apps Script returned a web page instead of data (status ${r.status}, "${title}"). ${message}` });
    }
    if (data.error) return res.status(502).json({ error: data.error });
    return res.status(200).json(data);
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach the Apps Script: ' + e.message });
  }
}
