import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const UPSTREAM_BASE = (
  process.env.UA_COMMUNITY_API_BASE || 'https://api.snapvideo.asia/api/ua-community'
).replace(/\/+$/, '');

async function forwardRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await context.params;
    const cleanSegments = (path || []).filter(Boolean).map(encodeURIComponent);
    const search = req.nextUrl.search || '';
    const upstreamUrl = `${UPSTREAM_BASE}/${cleanSegments.join('/')}${search}`;

    const headers: Record<string, string> = {
      Accept: 'application/json',
    };
    const forwardedFor = req.headers.get('x-forwarded-for');
    if (forwardedFor) {
      headers['x-forwarded-for'] = forwardedFor;
    }
    const authHeader = req.headers.get('authorization');
    if (authHeader) {
      headers['authorization'] = authHeader;
    }

    const init: RequestInit = {
      method: req.method,
      headers,
      cache: 'no-store',
    };

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      const bodyText = await req.text();
      if (bodyText) {
        headers['Content-Type'] = 'application/json';
        init.body = bodyText;
      }
    }

    const upstreamRes = await fetch(upstreamUrl, init);
    const responseText = await upstreamRes.text();

    let jsonBody: unknown;
    try {
      jsonBody = JSON.parse(responseText);
    } catch {
      jsonBody = { success: false, error: 'Upstream returned non-JSON response' };
    }

    return NextResponse.json(jsonBody, {
      status: upstreamRes.status,
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Community server unavailable';
    return NextResponse.json(
      { success: false, error: message },
      { status: 502, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}

export async function GET(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return forwardRequest(req, ctx);
}
export async function POST(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return forwardRequest(req, ctx);
}
export async function PUT(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return forwardRequest(req, ctx);
}
export async function PATCH(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return forwardRequest(req, ctx);
}
export async function DELETE(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  return forwardRequest(req, ctx);
}
