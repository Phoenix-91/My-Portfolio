'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Laptop, Menu, Search, X } from 'lucide-react';
import { nav, projects, skillGroups } from '@/lib/data';

const entries = [
  ...nav.map(p => ({ title: p.label, detail: 'Page', href: p.href })),
  { title: 'Experience', detail: 'Work experience', href: '/experience' },
  { title: 'Academics', detail: 'Education', href: '/academics' },
  ...projects.map(p => ({ title: p.name, detail: p.sub + ' · ' + p.tags.join(', '), href: '/projects#' + p.slug })),
  ...skillGroups.flatMap(g => g.skills.map(s => ({ title: s.name, detail: g.name + ' skill', href: '/skills' }))),
];

export default function TopBar({ title }: { title: string; home?: boolean }) {
  const [panel, setPanel] = useState<'menu' | 'search' | null>(null);
  const [query, setQuery] = useState('');
  const path = usePathname();
  const root = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLElement>(null);
  const results = entries.filter(e => (e.title + ' ' + e.detail).toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => { setPanel(null); }, [path]);
  useEffect(() => {
    if (!panel) return;
    if (panel === 'search') input.current?.focus();
    else menu.current?.querySelector('a')?.focus();
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setPanel(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanel(null);
        (panel === 'menu' ? menuButton : searchButton).current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [panel]);

  return (
    <header ref={root} onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) setPanel(null); }} className="sticky top-0 z-40 flex h-10 items-center justify-between border-b border-line bg-[#151515] px-4 text-xs">
      <div className="flex min-w-0 items-center gap-3">
        <span className="hidden gap-1.5 sm:flex" aria-hidden><i className="block h-3 w-3 rounded-full bg-[#ff5f57]" /><i className="block h-3 w-3 rounded-full bg-[#febc2e]" /><i className="block h-3 w-3 rounded-full bg-[#28c840]" /></span>
        <button ref={menuButton} type="button" aria-label="Navigation menu" aria-expanded={panel === 'menu'} aria-controls="navigation-menu" onClick={() => setPanel(panel === 'menu' ? null : 'menu')} className="rounded p-2 text-mut hover:bg-white/10 hover:text-white">{panel === 'menu' ? <X size={17} /> : <Menu size={17} />}</button>
        <span className="flex min-w-0 items-center gap-1.5 text-[#d4d4d8]"><Laptop size={13} className="shrink-0" /><span className="truncate">{title}</span></span>
      </div>
      <div className="flex items-center gap-2 text-mut">
        <button ref={searchButton} type="button" aria-label="Search portfolio" aria-expanded={panel === 'search'} aria-controls="portfolio-search" onClick={() => { setQuery(''); setPanel(panel === 'search' ? null : 'search'); }} className="rounded p-2 hover:bg-white/10 hover:text-white"><Search size={17} /></button>
        <span className="hidden rounded-md border border-line px-2.5 py-1 text-[11px] text-[#d4d4d8] sm:block">Built with Notion</span>
      </div>
      {panel === 'menu' && <nav ref={menu} id="navigation-menu" aria-label="Portfolio navigation" className="absolute left-3 top-12 w-60 rounded-xl border border-line bg-panel p-2 shadow-2xl">
        {nav.map(({ href, label, icon: Icon }) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setPanel(null)} className={'flex items-center gap-3 rounded-lg p-3 text-sm hover:bg-white/10 ' + (path === href ? 'bg-[#26263a] text-white' : 'text-mut')}><Icon size={16} />{label}</Link>)}
      </nav>}
      {panel === 'search' && <section id="portfolio-search" aria-label="Portfolio search" className="absolute left-3 right-3 top-12 rounded-xl border border-line bg-panel p-3 shadow-2xl sm:left-auto sm:w-[420px]">
        <label htmlFor="search-query" className="mb-2 block text-sm font-medium">Search portfolio</label>
        <input ref={input} id="search-query" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search pages, projects, skills..." className="w-full rounded-lg border border-line bg-card p-3 text-sm outline-none focus:border-ac" />
        <p role="status" className="my-2 text-xs text-mut">{results.length ? results.length + ' results' : 'No matches. Try a project name or skill.'}</p>
        <ul className="max-h-[60vh] overflow-y-auto">
          {results.map(result => <li key={result.href + result.title}><Link href={result.href} onClick={() => setPanel(null)} className="block rounded-lg p-3 hover:bg-white/10"><span className="block text-sm">{result.title}</span><span className="block text-xs text-mut">{result.detail}</span></Link></li>)}
        </ul>
      </section>}
    </header>
  );
}
