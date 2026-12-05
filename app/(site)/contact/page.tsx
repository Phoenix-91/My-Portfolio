import { AtSign, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import { ContactForm, CopyEmail } from '@/components/ContactClient';
import Art from '@/components/Art';
import Fade from '@/components/Fade';
import PageHeader from '@/components/PageHeader';
import { profile } from '@/lib/data';

export default function ContactPage() {
  return <Fade>
    <PageHeader icon={<AtSign size={22} className="text-[#7ab4ff]" />} title="Let's Connect" sub="Have a project in mind, an opportunity, or just want to say hello?" />
    <div className="grid gap-4 px-5 sm:px-9 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="min-w-0 space-y-4">
        <section className="card !p-5">
          <h2 className="h3"><Mail size={16} className="text-ac" />Start a conversation</h2>
          <p className="mb-5 text-[13px] leading-relaxed text-mut">Open to internships, collaborations, and opportunities in full stack development, AI, and cloud engineering.</p>
          <div className="rounded-lg border border-line bg-panel p-3">
            <p className="mb-1.5 text-xs text-mut">Email me directly</p>
            <div className="flex items-center justify-between gap-3"><a href={`mailto:${profile.email}`} className="break-all text-[13px] text-[#aab9ff] hover:underline">{profile.email}</a><CopyEmail /></div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={`https://${profile.github}`} target="_blank" rel="noopener noreferrer" className="btn"><Github size={15} />GitHub</a>
            <a href={`https://${profile.linkedin}`} target="_blank" rel="noopener noreferrer" className="btn"><Linkedin size={15} />LinkedIn</a>
            <a href={`https://${profile.leetcode}`} target="_blank" rel="noopener noreferrer" className="btn"><SiLeetcode size={15} />LeetCode</a>
          </div>
        </section>
        <Art src="/gif%202.gif" pixelated className="h-[150px] rounded-xl border border-line" />
      </div>
      <section className="card min-w-0 !p-5">
        <h2 className="h3"><MessageSquare size={16} className="text-ac" />Write a message</h2>
        <p className="mb-5 text-xs leading-relaxed text-mut">Send me a message directly using the form below.</p>
        <ContactForm />
      </section>
    </div>
  </Fade>;
}
