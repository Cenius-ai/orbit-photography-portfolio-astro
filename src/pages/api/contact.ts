export const prerender = false;

import type { APIRoute } from 'astro';
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import process from 'node:process';

interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

interface EmailRecord {
  to: string;
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
  sent_at: string;
  method: string;
}

const DATA_DIR = join(process.cwd(), '.data');
const SUBMISSIONS_FILE = join(DATA_DIR, 'contact-submissions.json');
const OUTBOX_DIR = join(DATA_DIR, 'outbox');
const CONTACT_EMAIL = process.env['CONTACT_EMAIL'] || 'elara@orbit.photo';
const RESEND_API_KEY = process.env['RESEND_API_KEY'] || '';

async function ensureDir(dir: string): Promise<void> {
  try { await mkdir(dir, { recursive: true }); } catch { /* exists */ }
}

async function readSubmissions(): Promise<ContactSubmission[]> {
  try {
    const raw = await readFile(SUBMISSIONS_FILE, 'utf-8');
    return JSON.parse(raw) as ContactSubmission[];
  } catch {
    return [];
  }
}

async function appendSubmission(submission: ContactSubmission): Promise<void> {
  await ensureDir(DATA_DIR);
  const submissions = await readSubmissions();
  submissions.push(submission);
  await writeFile(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2), 'utf-8');
}

async function writeOutboxEmail(name: string, email: string, subject: string, message: string): Promise<void> {
  await ensureDir(OUTBOX_DIR);
  const filename = `email-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`;
  const record: EmailRecord = {
    to: CONTACT_EMAIL,
    from_name: name,
    from_email: email,
    subject: subject || '(none)',
    message,
    sent_at: new Date().toISOString(),
    method: 'outbox',
  };
  await writeFile(join(OUTBOX_DIR, filename), JSON.stringify(record, null, 2), 'utf-8');
  console.log(`[contact] Email written to outbox: ${filename}`);
}

async function sendViaResend(name: string, email: string, subject: string, message: string): Promise<void> {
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
}

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const rawName = body['name'];
  const rawEmail = body['email'];
  const rawSubject = body['subject'];
  const rawMessage = body['message'];

  const name = typeof rawName === 'string' ? rawName.trim() : '';
  const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';
  const subject = typeof rawSubject === 'string' ? rawSubject.trim().slice(0, 300) : '';
  const message = typeof rawMessage === 'string' ? rawMessage.trim() : '';

  const errors: string[] = [];

  if (name.length < 2 || name.length > 200) {
    errors.push('Name must be between 2 and 200 characters.');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email) || email.length > 254) {
    errors.push('A valid email address is required.');
  }

  if (message.length < 10 || message.length > 5000) {
    errors.push('Message must be between 10 and 5000 characters.');
  }

  if (errors.length > 0) {
    return new Response(JSON.stringify({ errors }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Persist submission
  const submission: ContactSubmission = {
    name,
    email,
    subject,
    message,
    submittedAt: new Date().toISOString(),
  };

  try {
    await appendSubmission(submission);
  } catch (err) {
    console.error('[contact] Failed to store submission:', err);
  }

  // Send email notification
  try {
    if (RESEND_API_KEY) {
      await sendViaResend(name, email, subject, message);
      console.log(`[contact] Email sent via Resend from ${email}`);
    } else {
      await writeOutboxEmail(name, email, subject, message);
    }
  } catch (err) {
    console.error('[contact] Email send failed, writing to outbox:', err);
    try {
      await writeOutboxEmail(name, email, subject, message);
    } catch (_) { /* best-effort */ }
  }

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const ALL: APIRoute = async () => {
  return new Response(JSON.stringify({ error: 'Method not allowed.' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  });
};
