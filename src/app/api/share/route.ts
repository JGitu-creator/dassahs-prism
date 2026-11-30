import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { createServiceClient } from '@/lib/supabase-server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

async function authenticatedUserId(req: Request): Promise<string | null> {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '').trim();
  if (!token) return null;
  const { data, error } = await createServiceClient().auth.getUser(token);
  return error || !data.user ? null : data.user.id;
}

export async function POST(req: Request) {
  try {
    if (!supabase) {
      return NextResponse.json({ error: 'Sharing is not configured.', code: 'share_unavailable' }, { status: 503 });
    }

    const { title, data } = await req.json();
    if (!data || typeof data !== 'object') {
      return NextResponse.json({ error: 'A valid refraction is required.', code: 'invalid_share_payload' }, { status: 400 });
    }

    const userId = await authenticatedUserId(req);
    const { data: insertedData, error } = await supabase
      .from('history')
      .insert({
        user_id: userId,
        title: typeof title === 'string' && title.trim() ? title.trim().slice(0, 120) : 'Shared Prism',
        data,
      })
      .select('id')
      .single();

    if (error || !insertedData?.id) {
      console.warn('[Share] persistence_failed', { code: error?.code || 'missing_id' });
      return NextResponse.json({ error: 'A share link could not be created right now.', code: 'share_persistence_failed' }, { status: 503 });
    }

    return NextResponse.json({ id: insertedData.id }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch {
    return NextResponse.json({ error: 'A share link could not be created right now.', code: 'share_failed' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get('id');
  if (!id || id.length > 128) {
    return NextResponse.json({ error: 'A valid share ID is required.', code: 'invalid_share_id' }, { status: 400 });
  }

  try {
    if (!supabase) {
      return NextResponse.json({ error: 'Sharing is not configured.', code: 'share_unavailable' }, { status: 503 });
    }

    const { data, error } = await supabase
      .from('history')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'That share link is unavailable.', code: 'share_not_found' }, { status: 404 });
    }

    return NextResponse.json(data, { headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' } });
  } catch {
    return NextResponse.json({ error: 'That share link is unavailable.', code: 'share_read_failed' }, { status: 404 });
  }
}
