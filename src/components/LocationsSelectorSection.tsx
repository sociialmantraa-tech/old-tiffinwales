'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useSiteConfig } from '@/context/SiteConfigContext';
import { KitchenLocation } from '@/lib/locations';
import { MapPin, Clock, Phone, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import styles from './LocationsSelectorSection.module.css';

interface LocationsSelectorSectionProps {
  compact?: boolean;
}

export const LocationsSelectorSection: React.FC<LocationsSelectorSectionProps> = ({ compact = false }) => {
  const router = useRouter();
  const { selectedLocationSlug, setSelectedLocation } = useCart();
  const siteConfig = useSiteConfig();

  const handleChooseKitchen = (loc: KitchenLocation) => {
    setSelectedLocation(loc.slug);
    router.push(loc.menuRoute);
  };

  return (
    <section className={`${styles.section} ${compact ? styles.compact : ''}`} id="locations">
      <div className="tw-container">
        <div className={styles.header}>
          <div className="section-tag" style={{ background: '#fff0e6', borderColor: '#fed7aa' }}>
            <Sparkles size={13} />
            <span>Multi-Kitchen Tiffin Network</span>
          </div>
          <h2 className="section-title">Select Your Nearest Tiffin Kitchen</h2>
          <p className="section-subtitle">
            Each kitchen cooks fresh daily with its own specialized menu, store pick-up counter, and doorstep delivery.
          </p>
        </div>

        <div className={styles.grid}>
          {siteConfig.locations.map((loc) => {
            const isSelected = selectedLocationSlug === loc.slug;
            return (
              <div
                key={loc.slug}
                className={`${styles.card} ${isSelected ? styles.cardActive : ''}`}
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
                    {isSelected && (
                      <span className={styles.activePill}>
                        <CheckCircle2 size={13} />
                        Active Kitchen
                      </span>
                    )}
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.kitchenName}>{loc.name}</h3>
                  <p className={styles.cuisine}>{loc.cuisine}</p>
                  <p className={styles.tagline}>{loc.tagline}</p>

                  <div className={styles.metaList}>
                    <div className={styles.metaRow}>
                      <MapPin size={15} className={styles.metaIcon} />
                      <span>{loc.fullAddress}</span>
                    </div>
                    <div className={styles.metaRow}>
                      <Clock size={15} className={styles.metaIcon} />
                      <span>
                        {loc.hours}
                        {loc.closedNote ? ` (${loc.closedNote})` : ''}
                      </span>
                    </div>
                    <div className={styles.metaRow}>
                      <Phone size={15} className={styles.metaIcon} />
                      <span>{loc.phone}</span>
                    </div>
                  </div>

                  <ul className={styles.highlights}>
                    {loc.highlights.map((h) => (
                      <li key={h}>✓ {h}</li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleChooseKitchen(loc)}
                    className={`btn-primary ${styles.ctaBtn}`}
                  >
                    <span>Explore {loc.shortName} Menu</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
