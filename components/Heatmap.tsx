'use client';
import { useEffect, useState } from 'react';
import { Github } from 'lucide-react';
import { profile } from '@/lib/data';
import { parseContributions, type Contribution } from '@/lib/contributions';

const levels = ['l0', 'l1', 'l2', 'l3', 'l4'];

export default function Heatmap({ compact = false }: { compact?: boolean }) {
  const [days, setDays] = useState<Contribution[] | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    let active = true;
    setError(false);
    fetch('/api/contributions', { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error('Unavailable'); return response.json(); })
      .then((data) => { if (active) setDays(parseContributions(data)); })
      .catch(() => { if (active) setError(true); })
      .finally(() => clearTimeout(timeout));
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [attempt]);

  const visible = days ? (compact ? days.slice(-84) : days) : [];
  const offset = visible.length ? new Date(`${visible[0].date}T00:00:00Z`).getUTCDay() : 0;
  const cells: (Contribution | null)[] = [...Array<null>(offset).fill(null), ...visible];
  const weeks = Math.ceil(cells.length / 7);
  const total = visible.reduce((sum, day) => sum + day.count, 0);
  const months = Array.from({ length: weeks }, (_, week) => {
    const first = cells.slice(week * 7, week * 7 + 7).find((day) => day?.date.endsWith('-01'));
    return first && week < weeks - 2 ? new Date(`${first.date}T00:00:00Z`).toLocaleDateString('en', { month: 'short', timeZone: 'UTC' }) : '';
  });

  return <div>
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <h2 className={compact ? 'flex items-center gap-1.5 text-xs font-semibold' : 'h3 !mb-0'}><Github size={compact ? 14 : 16} className="text-mut" />GitHub Activity</h2>
      {!compact && <a href={`https://${profile.github}`} className="text-xs text-mut hover:text-white">View profile</a>}
    </div>
    {error ? <div className="rounded-lg border border-line p-3 text-xs text-mut" role="status">
      Activity is temporarily unavailable. <button className="text-ac underline" onClick={() => setAttempt((value) => value + 1)}>Retry</button>
      <a href={`https://${profile.github}`} className="mt-2 block text-ac">View on GitHub</a>
    </div> : !days ? <p role="status" className="py-5 text-xs text-mut">Loading GitHub activity...</p> : <>
      <div className={compact ? '' : 'overflow-x-auto pb-1'}>
        <div className={compact ? '' : 'min-w-[520px]'}>
          {!compact && <div className="mb-1.5 grid text-[10px] text-mut" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))`, gap: 3 }}>{months.map((month, i) => <span key={i} className="overflow-visible">{month}</span>)}</div>}
          <div className="grid grid-flow-col grid-rows-7" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))`, gap: compact ? 2 : 3 }} role="img" aria-label={`${total} GitHub contributions from ${visible[0].date} to ${visible[visible.length - 1].date}`}>
            {cells.map((day, i) => <span key={day?.date ?? i} title={day ? `${day.count} contributions on ${day.date}` : undefined} className={day ? `${levels[day.level]} aspect-square rounded-[2px]` : 'aspect-square'} />)}
          </div>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-mut">
        <span>{total.toLocaleString()} contributions · {compact ? 'last 12 weeks' : 'past year'}</span>
        {!compact && <span className="flex items-center gap-1" aria-hidden="true">Less {levels.map((level) => <i key={level} className={`${level} h-2.5 w-2.5 rounded-[2px]`} />)} More</span>}
      </div>
    </>}
  </div>;
}
