'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { skillGroups, skillTabs } from '@/lib/data';
import { skillIcons } from '@/lib/skill-icons';
import Art from './Art';

export default function SkillsView() {
  const [tab, setTab] = useState('All Skills');
  const reduceMotion = useReducedMotion();
  const list = skillGroups.filter((g) => tab === 'All Skills' || g.tab === tab);
  return (
    <div className="px-5 sm:px-9">
      <div role="group" aria-label="Filter skills by category" className="mb-4 flex gap-1.5 overflow-x-auto pb-1">
        {skillTabs.map((t) => (
          <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)} className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs transition-colors ${t === tab ? 'border-ac/30 bg-ac/10 text-[#c6ceff]' : 'border-transparent text-mut hover:text-white'}`}>{t}</button>
        ))}
      </div>
      <motion.div layout={!reduceMotion} className="grid items-stretch gap-3.5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map(({ name, desc, skills, icon: Icon, color }) => (
            <motion.article layout={!reduceMotion} key={name} initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.18 }} className="card">
              <h2 className="h3"><Icon size={17} style={{ color }} aria-hidden="true" />{name}</h2>
              <p className="text-xs leading-relaxed text-mut">{desc}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${name} technologies`}>
                {skills.map((skill) => {
                  const SkillIcon = skillIcons[skill.icon];
                  return <li key={skill.name} className="inline-flex items-center gap-1.5 rounded-md border border-line bg-[#202023] px-2 py-1.5 text-xs text-[#dedee4]"><SkillIcon size={15} style={{ color: skill.color }} aria-hidden="true" />{skill.name}</li>;
                })}
              </ul>
            </motion.article>
          ))}
        </AnimatePresence>
        {tab === 'All Skills' && <div className="relative min-h-[164px] overflow-hidden rounded-xl border border-line">
          <Art src="/images/desk.png" pixelated className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
          <p className="absolute bottom-4 left-4 text-xs tracking-wide text-[#d4d4d8]">Code. Build. Repeat.</p>
        </div>}
      </motion.div>
    </div>
  );
}
