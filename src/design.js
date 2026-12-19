// POST /api/design (called from src/worker.js)
// Receives the "Send your design" form and emails it to her, with the picture attached,
// using Resend (free tier). Settings in Cloudflare › Workers & Pages › regalcouture › Settings › Variables and secrets:
//   RESEND_API_KEY  (secret)  your Resend API key
//   TO_EMAIL                  where design requests should go
//   FROM_EMAIL      (optional) e.g. "Regal Couture <hello@yourdomain.com>" once the domain is verified in Resend.
//                              Until then the default onboarding@resend.dev sender only delivers to the
//                              email address that owns the Resend account, so use that as TO_EMAIL.

const MAX_BYTES = 8 * 1024 * 1024;
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'image/gif'];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (s, n) => String(s ?? '').trim().slice(0, n);
const back = (req, path) => Response.redirect(new URL(path, req.url).toString(), 303);

function toBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

export async function handleDesign(request, env) {
  let form;
  try { form = await request.formData(); } catch { return back(request, '/design.html?error=form'); }

  // Spam trap: real people leave this hidden field empty
  if (clip(form.get('company'), 200)) return back(request, '/thanks.html');

  const name = clip(form.get('name'), 120);
  const phone = clip(form.get('phone'), 40);
  const email = clip(form.get('email'), 200);
  const occasion = clip(form.get('occasion'), 60);
  const neededBy = clip(form.get('needed_by'), 20);
  const details = clip(form.get('details'), 4000);
  if (!name || !phone) return back(request, '/design.html?error=missing');

  const attachments = [];
  const file = form.get('design_picture');
  if (file && typeof file === 'object' && file.size > 0) {
    if (file.size > MAX_BYTES) return back(request, '/design.html?error=size');
    if (file.type && !OK_TYPES.includes(file.type)) return back(request, '/design.html?error=type');
    const safeName = clip(file.name, 100).replace(/[^\w.\- ]/g, '_') || 'design.jpg';
    attachments.push({ filename: safeName, content: toBase64(await file.arrayBuffer()) });
  }

  const rows = [['Name', name], ['WhatsApp / phone', phone], ['Email', email || '(not given)'], ['For', occasion], ['Needed by', neededBy || '(not given)']]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#5E5560">${k}</td><td style="padding:4px 0"><strong>${esc(v)}</strong></td></tr>`).join('');
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1E1A1D">
<h2 style="color:#6B1E3A;margin:0 0 12px">New design request</h2>
<table>${rows}</table>
<p style="margin:16px 0 4px;color:#5E5560">About the design:</p>
<p style="white-space:pre-wrap;margin:0">${esc(details) || '(no notes)'}</p>
<p style="margin-top:16px;color:#5E5560">${attachments.length ? 'Their picture is attached.' : 'No picture was attached.'}</p></div>`;

  const payload = {
    from: env.FROM_EMAIL || 'Regal Couture website <onboarding@resend.dev>',
    to: [env.TO_EMAIL],
    subject: `New design request from ${name}`,
    html,
    attachments,
  };
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) payload.reply_to = email;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    console.log('Resend error', res.status, await res.text());
    return back(request, '/design.html?error=send');
  }
  return back(request, '/thanks.html');
}
