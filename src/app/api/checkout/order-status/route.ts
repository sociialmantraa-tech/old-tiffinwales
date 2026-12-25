import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const orderId = req.nextUrl.searchParams.get('orderId');
    const orderKey = req.nextUrl.searchParams.get('key');

    if (!orderId || !orderKey || !/^\d+$/.test(orderId)) {
      return NextResponse.json({ ok: false, error: 'Missing orderId or key' }, { status: 400 });
    }

    const wcUrl = (process.env.WC_API_URL || 'https://tiffinwales.com/wp-json/wc/v3').replace(/\/$/, '');
    const ck = process.env.WC_CONSUMER_KEY;
    const cs = process.env.WC_CONSUMER_SECRET;

    if (!ck || !cs) {
      return NextResponse.json({ ok: false, error: 'Gateway credentials missing' }, { status: 503 });
    }

    const wcRes = await fetch(
      `${wcUrl}/orders/${orderId}?consumer_key=${encodeURIComponent(ck)}&consumer_secret=${encodeURIComponent(cs)}`,
      {
        headers: {
          Accept: 'application/json',
          'User-Agent': 'TiffinWales-NextJS/1.0',
        },
        cache: 'no-store',
      }
    );

    if (!wcRes.ok) {
      return NextResponse.json({ ok: false, error: 'Could not verify order status' }, { status: wcRes.status });
    }

    const order = await wcRes.json();

    // Verify order_key matches before revealing status
    if (order.order_key !== orderKey) {
      return NextResponse.json({ ok: false, error: 'Invalid order key' }, { status: 403 });
    }

    const isPaid = order.status === 'processing' || order.status === 'completed';
    const isFailed = order.status === 'failed' || order.status === 'cancelled';

    const metaList: { key: string; value: string }[] = Array.isArray(order.meta_data) ? order.meta_data : [];
    const getMeta = (k: string) => metaList.find((m) => m?.key === k)?.value || '';

    return NextResponse.json({
      ok: true,
      orderId: order.id,
      orderNumber: order.number || String(order.id),
      status: order.status,
      isPaid,
      isFailed,
      total: order.total,
      kitchenSlug: getMeta('_tw_kitchen_slug') || 'cambridge',
      kitchenName: getMeta('_tw_kitchen_name') || '',
      kitchenAddress: getMeta('_tw_kitchen_address') || '',
      paymentUrl: order.payment_url,
    });
  } catch (err: any) {
    console.error('[Order Status] Error:', err?.message || err);
    return NextResponse.json({ ok: false, error: 'Failed to check order status' }, { status: 500 });
  }
}
