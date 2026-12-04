'use client';
import { useState, type FormEvent } from 'react';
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
  const [opened, setOpened] = useState(false);
  const [draft, setDraft] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!name || !subject || !message) {
      setCopyStatus('Please add your name, subject, and message.');
      return;
    }
    const body = `${message}\n\nFrom: ${name}\nReply to: ${email}`;
    setDraft(`To: ${profile.email}\nSubject: ${subject}\n\n${body}`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
    setCopyStatus('');
  };
  const copyDraft = async () => {
    try { await navigator.clipboard.writeText(draft); setCopyStatus('Draft copied. Paste it into your email app.'); }
    catch { setCopyStatus('Copy the draft below into your email app.'); }
  };
  return <form onSubmit={submit} onChange={() => { setOpened(false); setCopyStatus(''); }} className="space-y-3.5">
    <div className="grid gap-3 sm:grid-cols-2">
      <div><label htmlFor="contact-name" className="mb-1.5 block text-xs">Name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} placeholder="Your name" className={field} /></div>
      <div><label htmlFor="contact-email" className="mb-1.5 block text-xs">Email</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className={field} /></div>
    </div>
    <div><label htmlFor="contact-subject" className="mb-1.5 block text-xs">Subject</label><input id="contact-subject" name="subject" required maxLength={150} placeholder="What would you like to discuss?" className={field} /></div>
    <div><label htmlFor="contact-message" className="mb-1.5 block text-xs">Message</label><textarea id="contact-message" name="message" required maxLength={2000} rows={5} placeholder="Tell me a little about your idea..." className={`${field} min-h-[120px] resize-y`} /></div>
    <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#4a52a8] py-2.5 text-[13px] font-semibold transition-colors hover:bg-[#5560c4]"><Send size={14} />Open email draft</button>
    {opened && <div className="rounded-lg border border-line p-3 text-xs leading-relaxed text-mut">
      <p role="status">Your email app should open. Send the draft there to deliver your message.</p>
      <button type="button" onClick={copyDraft} className="mt-2 inline-flex items-center gap-1.5 text-[#aab9ff]"><Copy size={13} />Copy draft instead</button>
      <details className="mt-2"><summary className="cursor-pointer">Email app didn&apos;t open?</summary><p className="mt-2">Copy this draft into your email service:</p><pre className="mt-2 whitespace-pre-wrap break-words font-sans">{draft}</pre></details>
    </div>}
    {copyStatus && <p role="status" className="text-xs text-mut">{copyStatus}</p>}
    <p className="flex items-center gap-1.5 text-[11px] text-mut"><Mail size={12} />Your message is sent through your own email app.</p>
  </form>;
}
