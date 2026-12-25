'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { 
  ShieldCheck, 
  Truck, 
  Store, 
  CreditCard, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  Check, 
  User, 
  MapPin, 
  Sparkles,
  ShoppingBag,
  AlertCircle
} from 'lucide-react';
import { calculateDeliveryFee } from '@/lib/delivery';
import { getLocationBySlug } from '@/lib/locations';
import { useSiteConfig } from '@/context/SiteConfigContext';
import styles from './checkout.module.css';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart, activateDemoPlan, cartTotal, addOrder, selectedLocationSlug, cartLocationSlug } = useCart();
  const siteConfig = useSiteConfig();

  const activeKitchenSlug = cartLocationSlug || selectedLocationSlug;
  const activeKitchen =
    siteConfig.locations.find((l) => l.slug === activeKitchenSlug) || getLocationBySlug(activeKitchenSlug);

  // Determine initial delivery mode from cart item customization if available
  const initialMode = cart.some(i => i.customization?.deliveryType === 'pickup') ? 'pickup' : 'delivery';

  const [formData, setFormData] = useState({
    firstName: 'Tiffin',
    lastName: 'Member',
    email: 'member@tiffinwales.com',
    phone: '+1 (617) 555-0199',
    address: activeKitchen.defaultStreet,
    apartment: 'Apt 4B',
    city: activeKitchen.defaultCity,
    state: 'MA',
    zipCode: activeKitchen.defaultZip,
    deliveryMode: initialMode as 'delivery' | 'pickup',
    paymentMethod: 'card',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    notes: 'Please buzz Apt 4B or leave at front lobby.'
  });

  // Sync default street/city/zip when switching kitchens before user types custom address
  useEffect(() => {
    setFormData((prev) => {
      const isDefaultCambridge = prev.zipCode === '02138' && prev.address === '1001 Massachusetts Ave';
      const isDefaultChelmsford = prev.zipCode === '01824' && prev.address === '90 Drum Hill Rd';
      if (activeKitchenSlug === 'chelmsford' && isDefaultCambridge) {
        return {
          ...prev,
          address: activeKitchen.defaultStreet,
          city: activeKitchen.defaultCity,
          zipCode: activeKitchen.defaultZip,
        };
      }
      if (activeKitchenSlug === 'cambridge' && isDefaultChelmsford) {
        return {
          ...prev,
          address: activeKitchen.defaultStreet,
          city: activeKitchen.defaultCity,
          zipCode: activeKitchen.defaultZip,
        };
      }
      return prev;
    });
  }, [activeKitchenSlug, activeKitchen.defaultStreet, activeKitchen.defaultCity, activeKitchen.defaultZip]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [confirmedOrderNumber, setConfirmedOrderNumber] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [redirectingOrder, setRedirectingOrder] = useState<{
    orderNumber: string;
    paymentUrl: string;
  } | null>(null);
  const [pendingRetryOrder, setPendingRetryOrder] = useState<{
    orderId: number;
    orderNumber: string;
    orderKey: string;
    paymentUrl: string;
    status: string;
  } | null>(null);

  // Check if customer returned from WooCommerce Credit Card Payment page (paid vs failed/cancelled)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = sessionStorage.getItem('tw_pending_order');
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved?.orderId || !saved?.orderKey) return;

      fetch(`/api/checkout/order-status?orderId=${encodeURIComponent(saved.orderId)}&key=${encodeURIComponent(saved.orderKey)}`)
        .then((r) => r.json())
        .then((data) => {
          if (!data?.ok) return;
          if (data.isPaid) {
            sessionStorage.removeItem('tw_pending_order');
            if (saved.mealPlanDays && saved.mealPlanName) {
              activateDemoPlan(saved.mealPlanDays, saved.mealPlanName);
            }
            if (saved.localOrder) {
              addOrder({ ...saved.localOrder, orderNumber: `#${data.orderNumber}`, status: 'Active' });
            }
            clearCart();
            setConfirmedOrderNumber(data.orderNumber);
            setOrderSuccess(true);
          } else if (data.isFailed || data.status === 'pending') {
            setPendingRetryOrder({
              orderId: data.orderId,
              orderNumber: data.orderNumber,
              orderKey: saved.orderKey,
              paymentUrl: data.paymentUrl || saved.paymentUrl,
              status: data.status,
            });
          }
        })
        .catch(() => {});
    } catch {}
  }, []);

  // If delivery is selected, force paymentMethod to card
  useEffect(() => {
    if (formData.deliveryMode === 'delivery' && formData.paymentMethod !== 'card') {
      setFormData(prev => ({ ...prev, paymentMethod: 'card' }));
    }
  }, [formData.deliveryMode, formData.paymentMethod]);

  const deliveryInfo = calculateDeliveryFee(
    cart,
    formData.deliveryMode,
    {
      address: formData.address,
      apartment: formData.apartment,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode
    },
    activeKitchenSlug,
    siteConfig.deliveryPricing
  );
  const deliveryFee = deliveryInfo.deliveryFee;
  const taxRatePercent = siteConfig.deliveryPricing?.taxRatePercent ?? 6.25;
  const estimatedTax = cartTotal * (taxRatePercent / 100);
  const grandTotal = cartTotal + deliveryFee + estimatedTax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Build WhatsApp backup message in case payment gateway is unreachable
  const buildWhatsAppFallbackUrl = () => {
    const itemsList = cart.map((i) => `• ${i.quantity}x ${i.name} ($${(i.price * i.quantity).toFixed(2)})`).join('\n');
    const addr =
      formData.deliveryMode === 'pickup'
        ? `Store Pick-up (${activeKitchen.fullAddress})`
        : `${formData.address}${formData.apartment ? ` ${formData.apartment}` : ''}, ${formData.city}, ${formData.state} ${formData.zipCode}`;
    const msg = `Hi Tiffin Wales! I had an issue completing online payment and want to place my order:\n\nKitchen: ${activeKitchen.name} (${activeKitchen.fullAddress})\nCustomer: ${formData.firstName} ${formData.lastName} (${formData.phone})\nMode: ${addr}\n\nItems:\n${itemsList}\n\nEstimated Total: $${grandTotal.toFixed(2)}`;
    const waNumber = (siteConfig.branding.whatsappNumber || '19783288409').replace(/\D/g, '') || '19783288409';
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            apartment: formData.apartment,
            city: formData.city,
            state: formData.state,
            zipCode: formData.zipCode,
            notes: formData.notes,
          },
          deliveryMode: formData.deliveryMode,
          kitchenSlug: activeKitchen.slug,
          cart,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data?.ok || !data?.paymentUrl) {
        setPaymentError(
          data?.error ||
            'Could not reach our payment gateway right now. Your cart has NOT been cleared — please try again or complete your order via WhatsApp.'
        );
        setIsSubmitting(false);
        return;
      }

      // Save pending order snapshot in sessionStorage (cart stays intact until payment succeeds!)
      const mealPlanItem = cart.find((i) => i.isMealPlan);
      const pendingLocalOrder = {
        id: `ord_${data.orderId}`,
        orderNumber: `#${data.orderNumber}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        status: 'Active' as const,
        items: cart.map((item) => ({
          name: item.name,
          image: item.image,
          quantity: item.quantity,
          price: item.price,
          isMealPlan: item.isMealPlan,
          customizationSummary: item.customization
            ? [
                item.customization.breadType &&
                  (item.customization.breadType === '2roti' ? '2 Whole Wheat Rotis' : 'Naan'),
                item.customization.spiceLevel &&
                  `${item.customization.spiceLevel.charAt(0).toUpperCase() + item.customization.spiceLevel.slice(1)} Spice`,
              ]
                .filter(Boolean)
                .join(' • ')
            : undefined,
        })),
        subtotal: cartTotal,
        deliveryFee,
        tax: estimatedTax,
        total: grandTotal,
        deliveryAddress: `${formData.address}${formData.apartment ? ` ${formData.apartment}` : ''}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
        deliveryTiming:
          formData.deliveryMode === 'pickup'
            ? `Free In-Store Pickup (${activeKitchen.fullAddress})`
            : `Scheduled Daily Delivery (From ${activeKitchen.name})`,
        paymentMethod: 'Credit Card Payment (WooCommerce Gateway)',
        locationSlug: activeKitchen.slug,
        locationName: activeKitchen.name,
      };

      try {
        sessionStorage.setItem(
          'tw_pending_order',
          JSON.stringify({
            orderId: data.orderId,
            orderNumber: data.orderNumber,
            orderKey: data.orderKey,
            paymentUrl: data.paymentUrl,
            mealPlanDays: mealPlanItem ? mealPlanItem.customization?.planDuration || 5 : null,
            mealPlanName: mealPlanItem?.name || null,
            localOrder: pendingLocalOrder,
          })
        );
      } catch {}

      setRedirectingOrder({
        orderNumber: data.orderNumber,
        paymentUrl: data.paymentUrl,
      });

      // Redirect to your live WooCommerce Credit Card Payment portal (custom_payment_gateway_card)
      window.location.href = data.paymentUrl;
    } catch {
      setPaymentError(
        'Network error while connecting to the payment gateway. Your cart is safe — please check your internet connection and retry, or order via WhatsApp.'
      );
      setIsSubmitting(false);
    }
  };

  if (redirectingOrder) {
    return (
      <div className="tw-container" style={{ padding: '80px 20px', textAlign: 'center', maxWidth: '580px' }}>
        <div style={{ color: 'var(--tw-orange)', marginBottom: '16px' }}>
          <Lock size={52} style={{ margin: '0 auto' }} />
        </div>
        <h1 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '12px', color: '#111827' }}>
          Redirecting to Secure Payment...
        </h1>
        <p style={{ color: '#4b5563', fontSize: '1rem', marginBottom: '12px', lineHeight: 1.6 }}>
          Order <strong>#{redirectingOrder.orderNumber}</strong> has been created for{' '}
          <strong>{activeKitchen.name}</strong>. We are opening our encrypted
          <strong> Credit Card Payment</strong> portal on <strong>tiffinwales.com</strong>.
        </p>
        <p style={{ color: '#6b7280', fontSize: '0.88rem', marginBottom: '24px' }}>
          Kitchen Location: {activeKitchen.fullAddress}
        </p>
        <a
          href={redirectingOrder.paymentUrl}
          className="btn-primary"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <span>Continue to Credit Card Payment</span>
          <ArrowRight size={18} />
        </a>
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="tw-container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <div style={{ color: 'var(--tw-veg)', marginBottom: '16px' }}>
          <CheckCircle2 size={64} style={{ margin: '0 auto' }} />
        </div>
        <h1 style={{ fontSize: '2.4rem', fontWeight: 900, marginBottom: '12px' }}>
          Order {confirmedOrderNumber ? `#${confirmedOrderNumber} ` : ''}Confirmed!
        </h1>
        <p style={{ color: '#4b5563', fontSize: '1.05rem', maxWidth: '540px', margin: '0 auto 14px auto' }}>
          Thank you for choosing Tiffin Wales. Your payment was verified and your order has been sent to our{' '}
          <strong>{activeKitchen.name}</strong> kitchen!
        </p>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '999px',
            background: activeKitchen.slug === 'chelmsford' ? '#ecfdf5' : '#fff7ed',
            border: `1.5px solid ${activeKitchen.slug === 'chelmsford' ? '#10b981' : '#ff6413'}`,
            color: activeKitchen.slug === 'chelmsford' ? '#065f46' : '#c2410c',
            fontSize: '0.86rem',
            fontWeight: 700,
            marginBottom: '24px',
          }}
        >
          <MapPin size={15} />
          <span>{activeKitchen.name} • {activeKitchen.fullAddress}</span>
        </div>
        <br />
        <button className="btn-primary" onClick={() => router.push('/account')}>
          View My Orders &amp; Dashboard →
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="tw-container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🍱</div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '12px' }}>Your Cart is Empty</h1>
        <p style={{ color: 'var(--tw-muted)', marginBottom: '24px' }}>Please add meals to your cart before proceeding to checkout.</p>
        <button className="btn-primary" onClick={() => router.push('/tiffin')}>
          Browse Meal Plans
        </button>
      </div>
    );
  }

  return (
    <div className={styles.checkoutPageWrapper}>
      {/* 1. Top Hero Header Banner */}
      <div className={styles.checkoutHeroBanner}>
        <div className="tw-container">
          <h1 className={styles.checkoutHeading}>Complete Your Checkout</h1>
          <p className={styles.checkoutSubtext}>
            {activeKitchen.name} • {activeKitchen.cuisine}
          </p>

          {/* 3-Step Flow Indicator */}
          <div className={styles.stepsProgressBar}>
            <div className={`${styles.stepItem} ${styles.stepItemDone}`}>
              <span className={styles.stepNum}>✓</span>
              <span>1. Cart</span>
            </div>
            <div className={styles.stepSeparator}></div>
            <div className={`${styles.stepItem} ${styles.stepItemActive}`}>
              <span className={styles.stepNum}>2</span>
              <span>2. Delivery &amp; Payment</span>
            </div>
            <div className={styles.stepSeparator}></div>
            <div className={styles.stepItem}>
              <span className={styles.stepNum}>3</span>
              <span>3. Confirmation</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tw-container">
        <form onSubmit={handleSubmit} className={styles.checkoutFormGrid}>
          {/* Left Column: Form Details */}
          <div className={styles.formLeftCol}>
            {/* Step 1: Contact Information */}
            <div className={styles.formSectionCard}>
              <div className={styles.sectionHeaderRow}>
                <div className={styles.stepBadgeIcon}>1</div>
                <h2 className={styles.sectionHeading}>Contact Information</h2>
              </div>
              
              <div className={styles.formRow2}>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className={styles.textInput}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className={styles.textInput}
                  />
                </div>
              </div>

              <div className={styles.formRow2}>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.textInput}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.textInput}
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Details */}
            <div className={styles.formSectionCard}>
              <div className={styles.sectionHeaderRow}>
                <div className={styles.stepBadgeIcon}>2</div>
                <h2 className={styles.sectionHeading}>Delivery Preference</h2>
              </div>

              <div className={styles.deliveryModeGrid}>
                <div
                  onClick={() => setFormData({ ...formData, deliveryMode: 'delivery' })}
                  className={`${styles.modeCard} ${formData.deliveryMode === 'delivery' ? styles.modeCardActive : ''}`}
                >
                  <div className={styles.modeIconBox}>
                    <Truck size={20} />
                  </div>
                  <div>
                    <h3 className={styles.modeTitle}>Doorstep Delivery</h3>
                    <p className={styles.modeSubtext}>Delivered fresh to your home, dorm, or office daily</p>
                  </div>
                </div>

                <div
                  onClick={() => setFormData({ ...formData, deliveryMode: 'pickup' })}
                  className={`${styles.modeCard} ${formData.deliveryMode === 'pickup' ? styles.modeCardActive : ''}`}
                >
                  <div className={styles.modeIconBox}>
                    <Store size={20} />
                  </div>
                  <div>
                    <h3 className={styles.modeTitle}>Store Pick-up (FREE)</h3>
                    <p className={styles.modeSubtext}>Pick up counter at {activeKitchen.fullAddress}</p>
                  </div>
                </div>
              </div>

              {formData.deliveryMode === 'delivery' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Street Address *</label>
                    <input
                      type="text"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="e.g. 1001 Massachusetts Ave"
                      className={styles.textInput}
                    />
                  </div>

                  <div className={styles.formRow3}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.fieldLabel}>Apt / Suite</label>
                      <input
                        type="text"
                        name="apartment"
                        value={formData.apartment}
                        onChange={handleChange}
                        placeholder="Apt 4B"
                        className={styles.textInput}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label className={styles.fieldLabel}>City *</label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className={styles.textInput}
                      />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label className={styles.fieldLabel}>Zip Code *</label>
                      <input
                        type="text"
                        name="zipCode"
                        required
                        value={formData.zipCode}
                        onChange={handleChange}
                        className={styles.textInput}
                      />
                    </div>
                  </div>

                  {/* Real-time Distance & Delivery Rate calculation */}
                  <div className={styles.distanceBadge}>
                    <div className={styles.distanceBadgeHeader}>
                      <div className={styles.distanceBadgeHeaderLeft}>
                        <MapPin size={16} className={styles.pinIcon} />
                        <span>{deliveryInfo.matchedArea}</span>
                      </div>
                      <span className={styles.distanceBadgeMiles}>
                        📍 {deliveryInfo.distanceMiles} mi from {activeKitchen.city} kitchen
                      </span>
                    </div>
                    <div className={styles.distanceBadgeRate}>
                      <span>{deliveryInfo.zoneName}</span>
                      <strong>${deliveryInfo.dailyRate.toFixed(2)} / delivery</strong>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ marginTop: '16px' }} className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Delivery Instructions &amp; Dietary Notes</label>
                <textarea
                  name="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Gate code, drop-off spot, or allergy preferences..."
                  className={styles.textArea}
                />
              </div>
            </div>

            {/* Step 3: Payment Gateway */}
            <div className={styles.formSectionCard}>
              <div className={styles.sectionHeaderRow}>
                <div className={styles.stepBadgeIcon}>3</div>
                <h2 className={styles.sectionHeading}>Payment Gateway</h2>
              </div>

              <div className={styles.paymentMethodSelector}>
                <div className={styles.paymentHeaderBox}>
                  <div className={styles.paymentLeft}>
                    <CreditCard size={22} style={{ color: 'var(--tw-orange)' }} />
                    <div>
                      <strong style={{ display: 'block', color: '#111827', fontSize: '0.95rem', fontWeight: 800 }}>
                        Credit / Debit Card (Secure Checkout)
                      </strong>
                      <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
                        Encrypted 256-Bit SSL payment processing
                      </span>
                    </div>
                  </div>
                  <div className={styles.cardBrandsRow}>
                    <span className={styles.brandBadge}>VISA</span>
                    <span className={styles.brandBadge}>MC</span>
                    <span className={styles.brandBadge}>AMEX</span>
                    <span className={styles.brandBadge}>DISC</span>
                  </div>
                </div>

                {/* Secure WooCommerce Payment Gateway Handoff Info */}
                <div className={styles.cardFieldsContainer}>
                  <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: '#374151' }}>
                    Clicking <strong>Proceed to Secure Payment</strong> creates your official order and opens our
                    encrypted <strong>Tiffin Wales Credit Card Payment Gateway</strong> to complete payment safely.
                  </p>
                  <p style={{ margin: 0, fontSize: '0.82rem', lineHeight: 1.5, color: '#6b7280' }}>
                    If a card is declined or payment fails, your cart and order stay saved so you can retry immediately with another card.
                  </p>

                  {pendingRetryOrder && (
                    <div
                      style={{
                        background: '#fffbeb',
                        border: '1.5px solid #fcd34d',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                      }}
                    >
                      <strong style={{ fontSize: '0.86rem', color: '#92400e' }}>
                        ⚠️ Payment Not Completed for Order #{pendingRetryOrder.orderNumber} ({pendingRetryOrder.status})
                      </strong>
                      <span style={{ fontSize: '0.8rem', color: '#78350f' }}>
                        Your order was not charged. You can retry payment on that order or place a fresh order below.
                      </span>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <a
                          href={pendingRetryOrder.paymentUrl}
                          className="btn-primary"
                          style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                        >
                          Retry Payment for Order #{pendingRetryOrder.orderNumber} →
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            try { sessionStorage.removeItem('tw_pending_order'); } catch {}
                            setPendingRetryOrder(null);
                          }}
                          style={{
                            padding: '7px 12px',
                            borderRadius: '8px',
                            border: '1px solid #d1d5db',
                            background: '#ffffff',
                            color: '#374151',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          Dismiss
                        </button>
                      </div>
                    </div>
                  )}

                  <div className={styles.sslBadge} style={{ alignSelf: 'flex-start', marginTop: '4px' }}>
                    <ShieldCheck size={14} />
                    <span>256-Bit SSL Encrypted &amp; PCI-DSS Certified Gateway</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Place Order */}
          <div className={styles.summaryCol}>
            <div className={styles.orderSummaryCard}>
              <div className={styles.summaryHeader}>
                <span>Order Summary</span>
                <span className={styles.itemCountBadge}>{cart.length} {cart.length === 1 ? 'Item' : 'Items'}</span>
              </div>

              <div
                style={{
                  marginBottom: '14px',
                  padding: '10px 12px',
                  borderRadius: '10px',
                  background: activeKitchen.slug === 'chelmsford' ? '#ecfdf5' : '#fff7ed',
                  border: `1.5px solid ${activeKitchen.slug === 'chelmsford' ? '#6ee7b7' : '#fdba74'}`,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                }}
              >
                <MapPin
                  size={16}
                  style={{
                    color: activeKitchen.slug === 'chelmsford' ? '#059669' : '#ff6413',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                />
                <div style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>
                  <div
                    style={{
                      fontWeight: 800,
                      color: activeKitchen.slug === 'chelmsford' ? '#065f46' : '#9a3412',
                    }}
                  >
                    Kitchen: {activeKitchen.name}
                  </div>
                  <div style={{ color: '#4b5563', fontSize: '0.75rem' }}>
                    {activeKitchen.fullAddress}
                  </div>
                </div>
              </div>

              <div className={styles.cartItemsList}>
                {cart.map((item) => (
                  <div key={item.id} className={styles.cartItemRow}>
                    <div>
                      <div className={styles.cartItemTitle}>{item.quantity}x {item.name}</div>
                      {item.customization?.planDuration && (
                        <span className={styles.cartItemBadge}>
                          {item.customization.planDuration} Days Tiffin Subscription
                        </span>
                      )}
                    </div>
                    <span className={styles.cartItemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className={styles.calculationRows}>
                <div className={styles.calcRow}>
                  <span>Subtotal</span>
                  <strong style={{ color: '#111827' }}>${cartTotal.toFixed(2)}</strong>
                </div>

                <div className={styles.calcRow}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span>Delivery Fee</span>
                    {formData.deliveryMode === 'delivery' && deliveryInfo.totalDeliveryDays > 0 ? (
                      <span style={{ fontSize: '0.72rem', color: 'var(--tw-orange)', fontWeight: 600 }}>
                        {deliveryInfo.totalDeliveryDays > 1
                          ? `${deliveryInfo.totalDeliveryDays} Deliveries × $${deliveryInfo.dailyRate.toFixed(2)}/day (${deliveryInfo.distanceMiles} mi)`
                          : `1 Scheduled Delivery ($${deliveryInfo.dailyRate.toFixed(2)} • ${deliveryInfo.distanceMiles} mi)`}
                      </span>
                    ) : null}
                  </div>
                  {formData.deliveryMode === 'pickup' ? (
                    <strong style={{ color: 'var(--tw-veg)' }}>FREE (Store Pickup)</strong>
                  ) : (
                    <strong style={{ color: '#111827' }}>${deliveryFee.toFixed(2)}</strong>
                  )}
                </div>

                <div className={styles.calcRow}>
                  <span>Estimated Tax ({taxRatePercent}%)</span>
                  <strong style={{ color: '#111827' }}>${estimatedTax.toFixed(2)}</strong>
                </div>

                <div className={styles.calcTotalRow}>
                  <span>Total</span>
                  <span className={styles.totalAmount}>${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {paymentError && (
                <div
                  style={{
                    marginBottom: '14px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: '#fef2f2',
                    border: '1.5px solid #fecaca',
                    color: '#991b1b',
                    fontSize: '0.82rem',
                    lineHeight: 1.5,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <AlertCircle size={17} style={{ color: '#dc2626', flexShrink: 0, marginTop: '2px' }} />
                    <span>{paymentError}</span>
                  </div>
                  <a
                    href={buildWhatsAppFallbackUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: '#16a34a',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      textDecoration: 'none',
                    }}
                  >
                    <span>💬 Complete Order via WhatsApp Instead</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-primary ${styles.submitBtnFull}`}
              >
                {isSubmitting ? (
                  <span>Connecting to Payment Gateway...</span>
                ) : (
                  <>
                    <span>Proceed to Secure Payment</span>
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <div className={styles.guaranteeBox}>
                <ShieldCheck size={18} style={{ color: 'var(--tw-veg)', flexShrink: 0 }} />
                <span>Zero Risk • Automatic Live Remaining Days Tracker</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
