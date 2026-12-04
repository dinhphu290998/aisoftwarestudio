import { NextResponse } from 'next/server';
import { getSeenCount } from '@/lib/uaAsoEngine';

export async function GET() {
  try {
    const count = getSeenCount();
    return NextResponse.json({ total_seen: count });
  } catch {
    return NextResponse.json({ total_seen: 0 });
  }
}
