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
      return NextResponse.json({ error: 'Feedback is not configured.', code: 'feedback_unavailable' }, { status: 503 });
    }

    const body = await req.json();
    const feedback = typeof body?.feedback === 'string' ? body.feedback.trim() : '';
    if (!feedback) {
      return NextResponse.json({ error: 'Feedback text is required.', code: 'feedback_required' }, { status: 400 });
    }
    if (feedback.length > 5000) {
      return NextResponse.json({ error: 'Feedback is too long.', code: 'feedback_too_long' }, { status: 413 });
    }

    const userId = await authenticatedUserId(req);
    const { error } = await supabase
      .from('feedback_vault')
      .insert({
        user_id: userId,
        content: feedback,
        type: 'feedback',
      });

    if (error) {
      console.warn('[Feedback] persistence_failed', { code: error.code || 'unknown' });
      return NextResponse.json({ error: 'Feedback could not be saved right now.', code: 'feedback_persistence_failed' }, { status: 503 });
    }

    return NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch {
    return NextResponse.json({ error: 'Feedback could not be saved right now.', code: 'feedback_failed' }, { status: 500 });
  }
}
