'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Cloud, Globe, LayoutGrid, Plus, Sparkles, type LucideIcon } from 'lucide-react';
import { projects } from '@/lib/data';
import Art from './Art';
import ProjectCard from './ProjectCard';

const cats: { name: string; icon: LucideIcon }[] = [{ name: 'All', icon: LayoutGrid }, { name: 'Web Apps', icon: Globe }, { name: 'AI / ML', icon: Sparkles }, { name: 'DevOps', icon: Cloud }, { name: 'Other', icon: Plus }];

export default function ProjectsView() {
  const [cat, setCat] = useState('All');
  useEffect(() => {
    const revealProject = () => {
      if (!projects.some(p => `#${p.slug}` === window.location.hash)) return;
      setCat('All');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'start' });
      }));
    };
    revealProject();
    window.addEventListener('hashchange', revealProject);
    return () => window.removeEventListener('hashchange', revealProject);
  }, []);
  const list = projects.filter((p) => cat === 'All' || p.cat === cat);
  return (
    <div className="px-5 sm:px-9">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
          {cats.map(({ name, icon: Icon }) => (
            <button key={name} type="button" aria-pressed={cat === name} onClick={() => setCat(name)} className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${cat === name ? 'border-line bg-[#26263a] text-white' : 'border-transparent text-mut hover:text-white'}`}><Icon size={13} />{name}</button>
          ))}
        </div>

      </div>

      <motion.div layout className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div layout key={p.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}><ProjectCard p={p} /></motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="card text-center text-[13px] text-mut">No projects in “{cat}” yet. Pick another category to see more.</p>}

      <section className="card relative mt-5 flex flex-wrap items-center justify-between gap-4 overflow-hidden !p-0 pr-5">
        <div className="flex min-w-0 items-center">
          <Art src="/images/cta.png" className="h-[68px] w-[140px] shrink-0 sm:w-[190px]" />
          <div className="pl-4"><p className="flex items-center gap-2 text-[13px]"><ArrowRight size={13} />Let’s Build Something Amazing</p><p className="text-sm font-medium text-[#a9a4f5]">Explore more of my work and feel free to reach out!</p></div>
        </div>
        <Link href="/contact" className="btn">Go to Contact <ArrowRight size={14} /></Link>
      </section>
    </div>
  );
}
