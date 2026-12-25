import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('x-tw-revalidate-secret') || req.nextUrl.searchParams.get('secret') || '';
    const expectedSecret = process.env.TW_REVALIDATE_SECRET || 'tw-frontend-sync-2026';

    if (authHeader !== expectedSecret) {
      return NextResponse.json({ ok: false, error: 'Unauthorized revalidation token' }, { status: 401 });
    }

    revalidatePath('/', 'layout');
    revalidatePath('/');
    revalidatePath('/tiffin');
    revalidatePath('/chelmsford');
    revalidatePath('/menu');
    revalidatePath('/locations');
    revalidatePath('/checkout');

    return NextResponse.json({
      ok: true,
      revalidatedAt: new Date().toISOString(),
    });
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err?.message || 'Revalidation error' }, { status: 500 });
  }
}
