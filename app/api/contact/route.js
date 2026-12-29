import { NextResponse } from 'next/server';
import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';

export async function POST(request) {
  let data;
  try { data = await request.json(); } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }); }
  if (!data || typeof data !== 'object') return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length < 10 || message.length > 5000)
    return NextResponse.json({ error: 'Invalid fields' }, { status: 400 });
  try {
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO && process.env.CONTACT_FROM) {
      const response = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ from: process.env.CONTACT_FROM, to: [process.env.CONTACT_TO], reply_to: email, subject: 'Portfolio enquiry', text: `From: ${name} <${email}>\n\n${message}` }) });
      if (!response.ok) throw new Error('Delivery failed');
      return NextResponse.json({ ok: true });
    }
    if (process.env.NODE_ENV === 'development') {
      const dir = path.join(process.cwd(), '.data');
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, 'messages.jsonl'), JSON.stringify({ name, email, message, date: new Date().toISOString() }) + '\n');
      return NextResponse.json({ ok: true, preview: true });
    }
  } catch { /* Return a generic delivery error. */ }
  return NextResponse.json({ error: 'Delivery unavailable' }, { status: 503 });
}
