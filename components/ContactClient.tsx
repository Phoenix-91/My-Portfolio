'use client';
import { useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { profile } from '@/lib/data';

export function CopyEmail() {
  const [status, setStatus] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setStatus('Copied'); }
    catch { setStatus('Select the email address to copy it.'); }
  };
  return <span className="relative shrink-0">
    <button type="button" onClick={copy} aria-label="Copy email address" className="rounded p-1.5 text-mut hover:bg-white/5 hover:text-white">{status === 'Copied' ? <Check size={15} className="text-[#3fb950]" /> : <Copy size={15} />}</button>
    <span role="status" className="absolute right-0 top-full z-10 whitespace-nowrap rounded bg-panel text-xs text-mut">{status}</span>
  </span>;
}

const field = 'w-full rounded-lg border border-line bg-[#1d1d20] px-3 py-2.5 text-[13px] text-white outline-none placeholder:text-[#777782] focus:border-ac';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const sending = useRef(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!name || !email || !subject || !message) {
      setStatus('error');
      setFeedback('Please complete every field before sending.');
      return;
    }
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setFeedback('The contact form is temporarily unavailable. Please use the email link below.');
      return;
    }
    sending.current = true;
    setStatus('sending');
    setFeedback('');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: { name, email, from_name: name, from_email: email, reply_to: email, subject, title: subject, message, to_name: profile.name },
        }),
      });
      if (!response.ok) throw new Error('Delivery failed');
      form.reset();
      setStatus('success');
      setFeedback('Message sent! Thank you for getting in touch.');
    } catch {
      setStatus('error');
      setFeedback('We could not confirm delivery. Your message is still here; try again or email me directly.');
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  };
  return <form onSubmit={submit} onChange={() => { if (status !== 'sending') { setStatus('idle'); setFeedback(''); } }} className="space-y-3.5" aria-busy={status === 'sending'}>
    <fieldset disabled={status === 'sending'} className="space-y-3.5 disabled:opacity-70">
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label htmlFor="contact-name" className="mb-1.5 block text-xs">Name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder="Your name" className={field} /></div>
        <div><label htmlFor="contact-email" className="mb-1.5 block text-xs">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className={field} /></div>
      </div>
      <div><label htmlFor="contact-subject" className="mb-1.5 block text-xs">Subject</label><input id="contact-subject" name="subject" required maxLength={150} placeholder="What would you like to discuss?" className={field} /></div>
      <div><label htmlFor="contact-message" className="mb-1.5 block text-xs">Message</label><textarea id="contact-message" name="message" required maxLength={2000} rows={5} placeholder="Tell me a little about your idea..." className={field + ' min-h-[120px] resize-y'} /></div>
      <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#4a52a8] py-2.5 text-[13px] font-semibold transition-colors hover:bg-[#5560c4] disabled:cursor-wait"><Send size={14} />{status === 'sending' ? 'Sending...' : 'Send message'}</button>
    </fieldset>
    {feedback && <p role={status === 'error' ? 'alert' : 'status'} className={'text-sm ' + (status === 'success' ? 'text-[#6edb87]' : 'text-[#f0b8b8]')}>{feedback}</p>}
    <a href={'mailto:' + profile.email} className="flex items-center gap-1.5 text-xs text-mut hover:text-white"><Mail size={12} />Prefer email? Contact me directly.</a>
  </form>;
}
