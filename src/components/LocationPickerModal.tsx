'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useSiteConfig } from '@/context/SiteConfigContext';
import { KitchenLocation } from '@/lib/locations';
import { MapPin, Clock, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import styles from './LocationPickerModal.module.css';

export const LocationPickerModal: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const {
    isLocationModalOpen,
    hasConfirmedLocation,
    selectedLocationSlug,
    setSelectedLocation,
    closeLocationModal,
  } = useCart();
  const siteConfig = useSiteConfig();

  useEffect(() => {
    if (!isLocationModalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isLocationModalOpen]);

  if (!isLocationModalOpen) return null;

  const handleSelect = (loc: KitchenLocation) => {
    setSelectedLocation(loc.slug);

    // If switching kitchens while on a location-specific page, navigate cleanly; otherwise reveal the tailored page
    if (loc.slug === 'chelmsford') {
      if (pathname?.startsWith('/tiffin') || pathname?.startsWith('/locations')) {
        router.push('/chelmsford');
      }
    } else if (loc.slug === 'cambridge') {
      if (pathname?.startsWith('/chelmsford') || pathname?.startsWith('/locations')) {
        router.push('/tiffin');
      }
    }
  };

  return (
    <div
      className={`${styles.overlay} ${!hasConfirmedLocation ? styles.fullGate : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="select-location-title"
      onClick={() => {
        if (hasConfirmedLocation) closeLocationModal();
      }}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {hasConfirmedLocation && (
          <button
            type="button"
            onClick={closeLocationModal}
            className={styles.closeBtn}
            aria-label="Close location selector"
          >
            <X size={18} />
          </button>
        )}

        <div className={styles.header}>
          <div className={styles.logoRow}>
            <Image
              src="/logo.png"
              alt="Tiffin Wales"
              width={46}
              height={46}
              className={styles.logoImg}
            />
            <span className={styles.brandName}>{siteConfig.branding.brandName}</span>
          </div>
          <h2 id="select-location-title" className={styles.title}>
            Select Your Kitchen Location
          </h2>
          <p className={styles.subtitle}>
            Choose your nearest Tiffin Wales kitchen to view its fresh daily menu and order.
          </p>
        </div>

        <div className={styles.cardsGrid}>
          {siteConfig.locations.map((loc) => {
            const isActive = hasConfirmedLocation && selectedLocationSlug === loc.slug;
            return (
              <button
                key={loc.slug}
                type="button"
                onClick={() => handleSelect(loc)}
                className={`${styles.locationCard} ${isActive ? styles.locationCardActive : ''}`}
              >
                <div className={styles.cardImageWrap}>
                  <img
                    src={loc.image}
                    alt={`${loc.name} — ${loc.cuisine}`}
                    className={styles.cardImage}
                  />
                  <div className={styles.cardImageOverlay} />
                  <div className={styles.cardTopOnImage}>
                    <span className={styles.badge}>{loc.badge}</span>
                    {isActive && (
                      <span className={styles.activeTag}>
                        <CheckCircle2 size={13} />
                        Selected
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.kitchenName}>{loc.name}</h3>
                  <p className={styles.cuisine}>{loc.cuisine}</p>

                  <div className={styles.metaRows}>
                    <div className={styles.metaRow}>
                      <MapPin size={14} className={styles.metaIcon} />
                      <span>{loc.fullAddress}</span>
                    </div>
                    <div className={styles.metaRow}>
                      <Clock size={14} className={styles.metaIcon} />
                      <span>
                        {loc.hours}
                        {loc.closedNote ? ` (${loc.closedNote})` : ''}
                      </span>
                    </div>
                  </div>

                  <div className={styles.cardAction}>
                    <span>Browse {loc.shortName} Menu</span>
                    <ArrowRight size={15} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
