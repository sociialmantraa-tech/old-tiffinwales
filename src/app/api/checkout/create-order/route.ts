import { NextRequest, NextResponse } from 'next/server';
import { calculateDeliveryFee } from '@/lib/delivery';
import { getLocationBySlug, isValidLocationSlug, LocationSlug } from '@/lib/locations';
import { CartItem } from '@/lib/types';

export const runtime = 'nodejs';

interface CreateOrderBody {
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    apartment?: string;
    city: string;
    state?: string;
    zipCode: string;
    notes?: string;
  };
  deliveryMode: 'delivery' | 'pickup';
  kitchenSlug?: string;
  cart: CartItem[];
}

export async function POST(req: NextRequest) {
  try {
    const wcUrl = (process.env.WC_API_URL || 'https://tiffinwales.com/wp-json/wc/v3').replace(/\/$/, '');
    const ck = process.env.WC_CONSUMER_KEY;
    const cs = process.env.WC_CONSUMER_SECRET;

    if (!ck || !cs) {
      return NextResponse.json(
        {
          ok: false,
          code: 'MISSING_CONFIG',
          error:
            'Payment gateway credentials (WC_CONSUMER_KEY / WC_CONSUMER_SECRET) are not configured on the server yet. Please contact the store owner or complete your order via WhatsApp.',
        },
        { status: 503 }
      );
    }

    const body = (await req.json()) as CreateOrderBody;

    if (!body?.cart || !Array.isArray(body.cart) || body.cart.length === 0) {
      return NextResponse.json(
        { ok: false, code: 'EMPTY_CART', error: 'Your cart is empty.' },
        { status: 400 }
      );
    }

    const c = body.customer;
    if (!c?.firstName?.trim() || !c?.lastName?.trim() || !c?.email?.trim() || !c?.phone?.trim()) {
      return NextResponse.json(
        { ok: false, code: 'INVALID_CUSTOMER', error: 'Please complete your name, email, and phone number.' },
        { status: 400 }
      );
    }

    const deliveryMode: 'delivery' | 'pickup' = body.deliveryMode === 'pickup' ? 'pickup' : 'delivery';
    if (deliveryMode === 'delivery' && (!c.address?.trim() || !c.city?.trim() || !c.zipCode?.trim())) {
      return NextResponse.json(
        { ok: false, code: 'INVALID_ADDRESS', error: 'Please provide your street address, city, and zip code for delivery.' },
        { status: 400 }
      );
    }

    const kitchenSlug: LocationSlug = isValidLocationSlug(body.kitchenSlug) ? body.kitchenSlug : 'cambridge';
    const kitchen = getLocationBySlug(kitchenSlug);

    // Server-side delivery & total computation
    const deliveryInfo = calculateDeliveryFee(
      body.cart,
      deliveryMode,
      {
        address: c.address,
        apartment: c.apartment,
        city: c.city,
        state: c.state || 'MA',
        zipCode: c.zipCode,
      },
      kitchenSlug
    );

    const subtotal = body.cart.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0);
    const estimatedTax = Math.round(subtotal * 0.0625 * 100) / 100;

    // Build WooCommerce line items with exact pricing & customization metadata
    const lineItems = body.cart.map((item) => {
      const qty = Math.max(1, Number(item.quantity) || 1);
      const lineTotal = ((Number(item.price) || 0) * qty).toFixed(2);
      const meta: { key: string; value: string }[] = [
        { key: 'Kitchen Location', value: kitchen.name },
      ];

      if (item.customization?.deliveryType) {
        meta.push({
          key: 'Delivery Option',
          value: item.customization.deliveryType === 'pickup' ? 'Store Pick-up' : 'Home Delivery',
        });
      }
      if (item.customization?.planDuration) {
        meta.push({ key: 'Plan Duration', value: `${item.customization.planDuration} Days` });
      }
      if (item.customization?.breadType) {
        meta.push({
          key: 'Bread Choice',
          value: item.customization.breadType === 'naan' ? 'Naan' : '2 Whole Wheat Rotis',
        });
      }
      if (item.customization?.spiceLevel) {
        meta.push({ key: 'Spice Level', value: item.customization.spiceLevel });
      }
      if (item.customization?.notes) {
        meta.push({ key: 'Meal Details', value: item.customization.notes });
      }

      const productId = Number(item.productId);
      return {
        ...(Number.isFinite(productId) && productId > 0 ? { product_id: productId } : { name: item.name }),
        quantity: qty,
        subtotal: lineTotal,
        total: lineTotal,
        meta_data: meta,
      };
    });

    const shippingLines = [
      deliveryMode === 'pickup'
        ? {
            method_id: 'local_pickup',
            method_title: `Store Pick-up — ${kitchen.name} (${kitchen.address}) (FREE)`,
            total: '0.00',
          }
        : {
            method_id: 'flat_rate',
            method_title: `Doorstep Delivery — ${kitchen.name} (${deliveryInfo.distanceMiles} mi)`,
            total: deliveryInfo.deliveryFee.toFixed(2),
          },
    ];

    const feeLines =
      estimatedTax > 0
        ? [
            {
              name: 'Estimated Tax (6.25%)',
              total: estimatedTax.toFixed(2),
              tax_status: 'none',
            },
          ]
        : [];

    const billingAddr = {
      first_name: c.firstName.trim(),
      last_name: c.lastName.trim(),
      address_1: deliveryMode === 'pickup' ? kitchen.address : c.address.trim(),
      address_2: deliveryMode === 'pickup' ? '' : (c.apartment || '').trim(),
      city: deliveryMode === 'pickup' ? kitchen.city : c.city.trim(),
      state: (c.state || 'MA').trim(),
      postcode: deliveryMode === 'pickup' ? kitchen.zip : c.zipCode.trim(),
      country: 'US',
      email: c.email.trim(),
      phone: c.phone.trim(),
    };

    const orderPayload = {
      status: 'pending',
      set_paid: false,
      payment_method: 'custom_payment_gateway_card',
      payment_method_title: 'Credit Card Payment',
      billing: billingAddr,
      shipping: {
        first_name: billingAddr.first_name,
        last_name: billingAddr.last_name,
        address_1: billingAddr.address_1,
        address_2: billingAddr.address_2,
        city: billingAddr.city,
        state: billingAddr.state,
        postcode: billingAddr.postcode,
        country: 'US',
      },
      line_items: lineItems,
      shipping_lines: shippingLines,
      fee_lines: feeLines,
      customer_note: [
        `[KITCHEN: ${kitchen.name}] ${kitchen.fullAddress}`,
        `Mode: ${deliveryMode === 'pickup' ? 'Store Pick-up (FREE)' : `Doorstep Delivery (${deliveryInfo.distanceMiles} mi)`}`,
        c.notes?.trim() ? `Customer Notes: ${c.notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join(' | '),
      meta_data: [
        { key: '_tw_kitchen_slug', value: kitchen.slug },
        { key: '_tw_kitchen_name', value: kitchen.name },
        { key: '_tw_kitchen_address', value: kitchen.fullAddress },
        { key: '_tw_delivery_mode', value: deliveryMode },
        { key: '_tw_distance_miles', value: deliveryMode === 'delivery' ? String(deliveryInfo.distanceMiles) : '' },
        { key: '_tw_source', value: 'tiffinwales-nextjs' },
      ],
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    const wcRes = await fetch(
      `${wcUrl}/orders?consumer_key=${encodeURIComponent(ck)}&consumer_secret=${encodeURIComponent(cs)}`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'User-Agent': 'TiffinWales-NextJS/1.0',
        },
        body: JSON.stringify(orderPayload),
      }
    );

    clearTimeout(timeoutId);

    const wcText = await wcRes.text();
    let wcData: any;
    try {
      wcData = JSON.parse(wcText);
    } catch {
      wcData = { message: wcText.slice(0, 200) };
    }

    if (!wcRes.ok || !wcData?.id) {
      console.error('[Create Order] WooCommerce error:', wcRes.status, wcData);
      return NextResponse.json(
        {
          ok: false,
          code: 'WC_ORDER_FAILED',
          error:
            wcData?.message ||
            'Unable to connect to our payment gateway right now. Your cart is safe — please try again or order via WhatsApp.',
        },
        { status: 502 }
      );
    }

    const paymentUrl =
      wcData.payment_url ||
      `https://tiffinwales.com/checkout/order-pay/${wcData.id}/?pay_for_order=true&key=${encodeURIComponent(
        wcData.order_key || ''
      )}`;

    return NextResponse.json({
      ok: true,
      orderId: wcData.id,
      orderNumber: wcData.number || String(wcData.id),
      orderKey: wcData.order_key,
      status: wcData.status,
      total: wcData.total,
      kitchenSlug: kitchen.slug,
      kitchenName: kitchen.name,
      paymentUrl,
    });
  } catch (err: any) {
    const isTimeout = err?.name === 'AbortError';
    console.error('[Create Order] Exception:', err?.message || err);
    return NextResponse.json(
      {
        ok: false,
        code: isTimeout ? 'GATEWAY_TIMEOUT' : 'SERVER_ERROR',
        error: isTimeout
          ? 'Payment server took too long to respond. Your cart was NOT cleared — please retry or complete your order via WhatsApp.'
          : 'Unexpected error connecting to the payment gateway. Your cart is safe — please retry or order via WhatsApp.',
      },
      { status: 504 }
    );
  }
}
