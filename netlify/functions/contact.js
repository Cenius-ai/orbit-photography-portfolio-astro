// Netlify serverless function for contact form
// Deployed to /.netlify/functions/contact — routed as /api/contact
//
// Email delivery via Resend (default) or SendGrid.
// Configure: RESEND_API_KEY or SENDGRID_API_KEY in Netlify env vars.
// Falls back to a local outbox file for development without API keys.

const fs = require('fs');
const path = require('path');

const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'elara@orbit.photo';
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY || '';

async function sendViaResend(name, email, subject, message) {
  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Orbit Contact <contact@orbit.photo>',
      to: CONTACT_EMAIL,
      reply_to: email,
      subject: subject || `New inquiry from ${name}`,
      html: `<p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
<p><strong>Subject:</strong> ${subject || '(none)'}</p>
<hr/>
<p>${message.replace(/\n/g, '<br/>')}</p>`,
    }),
  });

  if (!resp.ok) {
    const body = await resp.text();
    throw new Error(`Resend API error ${resp.status}: ${body}`);
  }

  return await resp.json();
}

async function sendViaSendGrid(name, email, subject, message) {
  const resp = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SENDGRID_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: CONTACT_EMAIL }] }],
      from: { email: 'contact@orbit.photo', name: 'Orbit Contact' },
      reply_to: { email: email, name: name },
      subject: subject || `New inquiry from ${name}`,
      content: [{
        type: 'text/plain',
        value: `From: ${name} <${email}>\nSubject: ${subject || '(none)'}\n\n${message}`,
      }],
    }),
  });

  if (!resp.ok) {
    const body = await resp.text();
    throw new Error(`SendGrid API error ${resp.status}: ${body}`);
  }
}

function writeOutbox(name, email, subject, message) {
  const outboxDir = path.resolve('/tmp', 'orbit-contact-outbox');
  if (!fs.existsSync(outboxDir)) {
    fs.mkdirSync(outboxDir, { recursive: true });
  }
  const filename = `email-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`;
  const record = {
    to: CONTACT_EMAIL,
    from_name: name,
    from_email: email,
    subject: subject || '(none)',
    message: message,
    sent_at: new Date().toISOString(),
    method: 'outbox',
  };
  fs.writeFileSync(path.join(outboxDir, filename), JSON.stringify(record, null, 2), 'utf-8');
  console.log(`[contact] Email written to outbox: ${filename}`);
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed.' }),
    };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'Invalid JSON body.' }),
    };
  }

  const { name, email, subject, message } = body;

  const errors = [];
  if (typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters.');
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (typeof email !== 'string' || !emailRegex.test(email.trim())) {
    errors.push('A valid email is required.');
  }
  if (typeof message !== 'string' || message.trim().length < 10) {
    errors.push('Message must be at least 10 characters.');
  }

  if (errors.length > 0) {
    return {
      statusCode: 400,
      body: JSON.stringify({ errors }),
    };
  }

  const safeName = name.trim();
  const safeEmail = email.trim().toLowerCase();
  const safeSubject = (typeof subject === 'string' ? subject.trim() : '').slice(0, 300);
  const safeMessage = message.trim();

  try {
    if (RESEND_API_KEY) {
      await sendViaResend(safeName, safeEmail, safeSubject, safeMessage);
      console.log(`[contact] Email sent via Resend from ${safeEmail}`);
    } else if (SENDGRID_API_KEY) {
      await sendViaSendGrid(safeName, safeEmail, safeSubject, safeMessage);
      console.log(`[contact] Email sent via SendGrid from ${safeEmail}`);
    } else {
      writeOutbox(safeName, safeEmail, safeSubject, safeMessage);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (err) {
    console.error('[contact] Failed to send email:', err.message);

    // Fallback to outbox if API send fails
    if (RESEND_API_KEY || SENDGRID_API_KEY) {
      try {
        writeOutbox(safeName, safeEmail, safeSubject, safeMessage);
        console.log('[contact] Fallback: wrote to outbox after API failure');
      } catch (_) { /* outbox is best-effort; API error already logged */ }
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  }
};
