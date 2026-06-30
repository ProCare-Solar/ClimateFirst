const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICE_LABELS = {
  split: 'Split System Installation',
  ducted: 'Ducted Air Conditioning',
  reverse: 'Reverse Cycle System',
  upgrade: 'AC Replacement/Upgrade',
  commercial: 'Commercial HVAC',
  service: 'Servicing & Maintenance',
  rebate: 'VEU Rebate Enquiry',
};

function sanitize(str, maxLen = 500) {
  return String(str || '').trim().slice(0, maxLen);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, service, postcode, message, website } = req.body || {};

  if (website) {
    return res.status(200).json({ success: true });
  }

  const cleanName = sanitize(name, 100);
  const cleanEmail = sanitize(email, 254);
  const cleanPhone = sanitize(phone, 30);
  const cleanPostcode = sanitize(postcode, 10);
  const cleanMessage = sanitize(message, 2000);
  const serviceLabel = SERVICE_LABELS[service] || sanitize(service, 100) || 'Not specified';

  if (!cleanName || !cleanEmail || !cleanPhone) {
    return res.status(400).json({ error: 'Name, email, and phone are required.' });
  }

  if (!EMAIL_RE.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured');
    return res.status(503).json({ error: 'Email service is not configured. Please call us directly.' });
  }

  const to = process.env.CONTACT_TO || 'info@climatefirst.com.au';
  const from = process.env.CONTACT_FROM || 'Climate First <onboarding@resend.dev>';

  const html = `
    <h2>New quote request — Climate First</h2>
    <p><strong>Name:</strong> ${escapeHtml(cleanName)}</p>
    <p><strong>Email:</strong> ${escapeHtml(cleanEmail)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(cleanPhone)}</p>
    <p><strong>Postcode:</strong> ${escapeHtml(cleanPostcode || '—')}</p>
    <p><strong>Service:</strong> ${escapeHtml(serviceLabel)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(cleanMessage || '—').replace(/\n/g, '<br>')}</p>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: cleanEmail,
        subject: `Quote request from ${cleanName}`,
        html,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Resend error:', err);
      return res.status(502).json({ error: 'Failed to send your request. Please try calling us.' });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Contact form error:', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again or call us.' });
  }
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
