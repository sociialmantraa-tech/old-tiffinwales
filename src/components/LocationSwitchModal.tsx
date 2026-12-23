'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { AlertTriangle, MapPin, X } from 'lucide-react';

export const LocationSwitchModal: React.FC = () => {
  const { pendingLocationSwitch, confirmLocationSwitch, cancelLocationSwitch } = useCart();

  if (!pendingLocationSwitch) return null;

  const { fromLocation, toLocation, pendingItem } = pendingLocationSwitch;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(17, 24, 39, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={cancelLocationSwitch}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: '18px',
          maxWidth: '440px',
          width: '100%',
          padding: '24px',
          border: '1.5px solid #fed7aa',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.25)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={cancelLocationSwitch}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            background: '#fff7ed',
            border: '1px solid #fed7aa',
            borderRadius: '8px',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#9a3412',
          }}
        >
          <X size={16} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: '#fff7ed',
              border: '1px solid #fed7aa',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ea580c',
              flexShrink: 0,
            }}
          >
            <AlertTriangle size={20} />
          </div>
          <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: '#111827' }}>
            Switch Kitchen Location?
          </h3>
        </div>

        <p style={{ margin: '0 0 14px 0', fontSize: '0.9rem', lineHeight: 1.55, color: '#4b5563' }}>
          Your cart currently has items from <strong>{fromLocation.name}</strong>. Because each kitchen prepares
          and delivers fresh meals separately, an order can only contain items from one kitchen at a time.
        </p>

        <div
          style={{
            background: '#fffaf5',
            border: '1px solid #fed7aa',
            borderRadius: '10px',
            padding: '10px 12px',
            marginBottom: '18px',
            fontSize: '0.84rem',
            color: '#9a3412',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <MapPin size={15} style={{ flexShrink: 0 }} />
          <span>
            Switch to <strong>{toLocation.name}</strong>
            {pendingItem ? ` and add "${pendingItem.name}"` : ''}?
          </span>
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            type="button"
            onClick={cancelLocationSwitch}
            style={{
              padding: '10px 16px',
              borderRadius: '10px',
              border: '1.5px solid #e5e7eb',
              background: '#ffffff',
              color: '#374151',
              fontWeight: 700,
              fontSize: '0.86rem',
              cursor: 'pointer',
            }}
          >
            Keep Current Cart
          </button>
          <button
            type="button"
            onClick={confirmLocationSwitch}
            className="btn-primary"
            style={{
              padding: '10px 18px',
              borderRadius: '10px',
              fontSize: '0.86rem',
            }}
          >
            Clear Cart &amp; Switch
          </button>
        </div>
      </div>
    </div>
  );
};
