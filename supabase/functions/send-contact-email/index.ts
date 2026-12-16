import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
const TO_EMAIL = 'info@fokusdemenz.at';
const FROM_EMAIL = 'FokusDemenz <info@fokusdemenz.at>';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()/-]{6,30}$/;

const Payload = z.object({
  role: z.string().trim().min(1).max(100),
  interest: z.string().trim().min(1).max(100),
  name: z.string().trim().min(1).max(100),
  contact: z.string().trim().max(255).refine(
    (v) => EMAIL.test(v) || (PHONE.test(v) && v.replace(/\D/g, '').length >= 6),
    'E-Mail oder Telefonnummer erforderlich',
  ),
  message: z.string().trim().min(10).max(2000),
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    if (!RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured');
      return json({ error: 'Email service not configured' }, 500);
    }

    const parsed = Payload.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return json({ error: 'Ungültige Eingabe', fields: parsed.error.flatten().fieldErrors }, 400);
    }
    const { role, interest, name, contact, message } = parsed.data;
    const isEmail = EMAIL.test(contact);

    const html = `
      <h2>Neue Kontaktanfrage über fokusdemenz.at</h2>
      <p><strong>Ich bin:</strong> ${escapeHtml(role)}</p>
      <p><strong>Interesse an:</strong> ${escapeHtml(interest)}</p>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>${isEmail ? 'E-Mail' : 'Telefon'}:</strong> ${escapeHtml(contact)}</p>
      <hr />
      <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
    `;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        ...(isEmail ? { reply_to: contact } : {}),
        subject: `[Kontakt] ${interest} – ${name}`.replace(/[\r\n]+/g, ' '),
        html,
      }),
    });

    const resendData = await resendRes.json();

    if (!resendRes.ok) {
      console.error('Resend error:', resendRes.status, resendData);
      return json({ error: 'Mail konnte nicht gesendet werden' }, 502);
    }

    return json({ success: true, id: resendData.id }, 200);
  } catch (err) {
    console.error('send-contact-email error:', err);
    return json({ error: 'Server error' }, 500);
  }
});
