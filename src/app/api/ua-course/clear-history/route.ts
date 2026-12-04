import { NextResponse } from 'next/server';
import { clearSeenHistory } from '@/lib/uaAsoEngine';

export async function POST() {
  const cleared = clearSeenHistory();
  return NextResponse.json({
    status: 'success',
    cleared_count: cleared,
    message: `Đã xóa lịch sử ${cleared} từ khóa đã quét.`,
  });
}
