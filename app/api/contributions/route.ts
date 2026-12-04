import { NextResponse } from 'next/server';
import { profile } from '@/lib/data';
import { parseContributions } from '@/lib/contributions';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(profile.githubUsername)}?y=last`, {
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error('Contribution service unavailable');
    const contributions = parseContributions(await response.json());
    return NextResponse.json({ contributions }, { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } });
  } catch {
    return NextResponse.json({ error: 'GitHub activity is temporarily unavailable.' }, { status: 502 });
  }
}
