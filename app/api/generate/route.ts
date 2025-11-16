import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const hasKey = Boolean(process.env.REPLICATE_API_TOKEN);
  if (!hasKey) {
    return NextResponse.json({ error: 'Server AI not configured' }, { status: 501 });
  }

  // Placeholder for future server-side AI pipeline (image-to-image + text-to-image)
  // Keep response predictable if misconfigured
  return NextResponse.json({ error: 'Server AI route stub. Set up model integration.' }, { status: 501 });
}
