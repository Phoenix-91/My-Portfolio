import { Info, Lightbulb, UserRound, User, GraduationCap, Briefcase } from 'lucide-react';
import Art from '@/components/Art';
import Fade from '@/components/Fade';
import PageHeader from '@/components/PageHeader';
import Timeline from '@/components/Timeline';
import { academics, experience } from '@/lib/data';

export default function AboutPage() {
  return (
    <Fade>
      <PageHeader icon={<Info size={22} className="text-[#4c9be8]" />} title="About Me" />
      <div className="grid gap-4 px-5 sm:px-9 lg:grid-cols-[1fr_290px]">
        <div className="space-y-4">
          <section className="card !p-5">
            <h2 className="h3"><User size={16} className="text-mut" />Origin Story</h2>
            <p className="mb-3 text-[13px] leading-relaxed">Hi, I’m <b>Paramveer</b>, a <b>Full Stack Developer</b> from Chandigarh, India. My journey into tech started with a curiosity about how things work, leading me to a Bachelor of Computer Applications (BCA) at Chandigarh University.</p>
            <p className="text-[13px] leading-relaxed text-[#c8c8ce]">From my first React project to exploring AI, cloud and DevOps, I enjoy turning ideas into products that ship — and learning something new with every commit.</p>
          </section>
          <div className="grid gap-4 md:grid-cols-2">
            <section className="card">
              <h2 className="h3"><UserRound size={16} className="text-mut" />Who I Am</h2>
              <p className="text-[13px] leading-relaxed text-[#c8c8ce]">Passionate about building impactful software, exploring artificial intelligence, and solving real-world challenges through code.</p>
            </section>
            <section className="card">
              <h2 className="h3"><Lightbulb size={16} className="text-[#f5c542]" />A Dev’s Philosophy</h2>
              <p className="mb-2 text-[13px] font-bold">“Building scalable solutions, one commit at a time.”</p>
              <p className="text-[13px] leading-relaxed text-[#c8c8ce]">Clean code, performance, and continuous improvement.</p>
            </section>
          </div>
          <section className="card !p-5">
            <h2 className="h3"><Briefcase size={16} className="text-[#7ab4ff]" />Experience</h2>
            {experience.map((item) => (
              <div key={item.title} className="border-l border-line pl-4">
                <p className="mb-1 text-xs text-mut">{item.when}</p>
                <h3 className="text-[13px] font-semibold">{item.title}</h3>
                <p className="mt-1 text-xs text-mut">{item.place}</p>
              </div>
            ))}
          </section>
        </div>
        <div className="space-y-4">
          <section className="card">
            <h2 className="h3"><GraduationCap size={16} className="text-[#7ab4ff]" />Academics</h2>
            <Timeline items={academics} />
          </section>
          <Art src="/images/space.png" pixelated className="h-[180px] rounded-xl border border-line" />
        </div>
      </div>
    </Fade>
  );
}
