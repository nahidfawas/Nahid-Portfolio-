'use client';
import { useState } from 'react';
import Button from './ui/Button';
export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const next = {};
    if (!data.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) next.email = 'Enter a valid email address.';
    if (data.message.trim().length < 10) next.message = 'Please enter at least 10 characters.';
    setErrors(next); setStatus('');
    if (Object.keys(next).length) { form.elements[Object.keys(next)[0]].focus(); return; }
    setBusy(true);
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error('Unable to send your message. Please try again or use the direct email link.');
      setStatus(result.preview ? 'Saved locally for testing. Email delivery is not configured.' : 'Your message has been sent. Thank you.');
      form.reset();
    } catch (error) { setStatus(error.message || 'Unable to send your message.'); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} noValidate className="contact-form">
    <h3>Send a message</h3>
    {[['name','Name','text'],['email','Email','email'],['message','Message','textarea']].map(([name,label,type]) => <div className="field" key={name}>
      <label htmlFor={`contact-${name}`}>{label}</label>
      {type === 'textarea' ? <textarea id={`contact-${name}`} name={name} rows={5} required maxLength={5000} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `error-${name}` : undefined}/> :
      <input id={`contact-${name}`} name={name} type={type} autoComplete={name} required maxLength={name === 'name' ? 120 : 254} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `error-${name}` : undefined}/>}
      {errors[name] && <p className="field-error" id={`error-${name}`} role="alert">{errors[name]}</p>}
    </div>)}
    <Button type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</Button>
    <p role="status" className="form-status">{status}</p>
  </form>;
}
