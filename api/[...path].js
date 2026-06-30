export default async function handler(req, res) {
  const base =
    process.env.BASE44_APP_BASE_URL ||
    process.env.VITE_BASE44_APP_BASE_URL;

  if (!base) {
    return res.status(500).json({ error: 'Base44 backend URL is not configured' });
  }

  const { path } = req.query;
  const segments = Array.isArray(path) ? path.join('/') : path || '';
  const targetUrl = `${base.replace(/\/$/, '')}/api/${segments}`;

  const url = new URL(targetUrl);
  for (const [key, value] of Object.entries(req.query)) {
    if (key !== 'path') {
      url.searchParams.set(key, value);
    }
  }

  const headers = { ...req.headers };
  delete headers.host;
  delete headers.connection;
  delete headers['content-length'];

  try {
    const response = await fetch(url.toString(), {
      method: req.method,
      headers,
      body: ['GET', 'HEAD'].includes(req.method)
        ? undefined
        : req.body
          ? JSON.stringify(req.body)
          : undefined,
    });

    const contentType = response.headers.get('content-type') || '';
    res.status(response.status);

    if (contentType.includes('application/json')) {
      const data = await response.json();
      return res.json(data);
    }

    const text = await response.text();
    res.setHeader('Content-Type', contentType);
    return res.send(text);
  } catch (err) {
    console.error('Base44 proxy error:', err);
    return res.status(502).json({ error: 'Failed to reach Base44 backend' });
  }
}
