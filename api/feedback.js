export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const { APPS_SCRIPT_URL, API_TOKEN } = process.env;
  if (!APPS_SCRIPT_URL || !API_TOKEN) return res.status(500).json({ error: 'Set APPS_SCRIPT_URL and API_TOKEN in Vercel.' });
  try {
    const r = await fetch(APPS_SCRIPT_URL + '?token=' + encodeURIComponent(API_TOKEN));
    const data = await r.json();
    if (data.error) return res.status(502).json({ error: data.error });
    return res.status(200).json(data);
  } catch (e) {
    return res.status(502).json({ error: 'Could not reach the Apps Script. Check the URL and that access is set to Anyone.' });
  }
}
