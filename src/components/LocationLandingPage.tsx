'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useSiteConfig } from '@/context/SiteConfigContext';
import { KitchenLocation } from '@/lib/locations';
import {
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChefHat,
  Utensils,
  Truck,
  Star,
} from 'lucide-react';
import styles from './LocationLandingPage.module.css';

export const LocationLandingPage: React.FC = () => {
  const router = useRouter();
  const { setSelectedLocation, selectedLocationSlug, hasConfirmedLocation } = useCart();
  const siteConfig = useSiteConfig();

  const handleSelectKitchen = (loc: KitchenLocation, goDirectlyToMenu = false) => {
    setSelectedLocation(loc.slug);
    if (goDirectlyToMenu) {
      router.push(loc.menuRoute);
    } else {
      router.push('/home');
    }
  };

  return (
    <div className={styles.landingWrap}>
      {/* 1. Cinematic Dark Hero Banner inspired by testing.quantorra.co */}
      <section className={styles.heroSection}>
        <div className={styles.heroBgWrap} aria-hidden="true">
          <img
            src="/locations/cambridge-kitchen.webp"
            alt=""
            className={styles.heroBgImg}
          />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={`tw-container ${styles.heroInner}`}>
          <div className={styles.heroBadgeRow}>
            <span className={styles.cuisinePill}>
              <Sparkles size={13} />
              <span>Multi-Kitchen Authentic Indian Tiffin Service</span>
            </span>
            <span className={styles.ratingPill}>
              <Star size={13} fill="#f59e0b" color="#f59e0b" />
              <span>{siteConfig.branding.ratingText}</span>
            </span>
          </div>

          <h1 className={styles.heroTitle}>
            Welcome to <span className={styles.heroGold}>{siteConfig.branding.brandName}</span>
          </h1>
          <p className={styles.heroMotto}>&ldquo;Har meal mein ghar ka swaad&rdquo;</p>
          <p className={styles.heroSubtitle}>
            Authentic homestyle Indian meals cooked fresh every day. Select your nearest kitchen
            below to explore its dedicated menu, daily tiffins, and fresh doorstep delivery.
          </p>

          {/* Quick Pick Pills right in the Hero (like testing.quantorra.co) */}
          <div className={styles.quickPickWrap}>
            <span className={styles.quickPickLabel}>
              Choose Your Kitchen to Enter Website:
            </span>
            <div className={styles.quickPickGrid}>
              {siteConfig.locations.map((loc) => (
                <button
                  key={loc.slug}
                  type="button"
                  onClick={() => handleSelectKitchen(loc, false)}
                  className={styles.quickPickCard}
                >
                  <div className={styles.quickThumbWrap}>
                    <img src={loc.image} alt={loc.name} className={styles.quickThumb} />
                  </div>
                  <div className={styles.quickText}>
                    <span className={styles.quickBadge}>{loc.badge}</span>
                    <strong>{loc.name}</strong>
                    <span className={styles.quickCuisine}>{loc.cuisine}</span>
                    <span className={styles.quickAddr}>
                      <MapPin size={12} /> {loc.address}, {loc.city}
                    </span>
                  </div>
                  <div className={styles.quickArrow}>
                    <ArrowRight size={18} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.heroContactStrip}>
            <a href="tel:+19783288409" className={styles.heroPhoneLink}>
              <Phone size={15} />
              <span>Call Kitchen: +1 (978) 328-8409</span>
            </a>
            <span className={styles.dotSep}>•</span>
            <span>100% Fresh Daily (Zero Preservatives)</span>
            <span className={styles.dotSep}>•</span>
            <span>Free Store Pick-up &amp; Hot Doorstep Delivery</span>
          </div>
        </div>
      </section>

      {/* 2. Detailed Visual Kitchen Showcase Cards */}
      <section className={styles.kitchensSection} id="select-kitchen">
        <div className="tw-container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>
              <MapPin size={13} />
              <span>SELECT YOUR KITCHEN</span>
            </span>
            <h2 className={styles.sectionTitle}>Select Your Nearest Tiffin Kitchen</h2>
            <p className={styles.sectionDesc}>
              Each kitchen prepares its own specialized regional menu fresh daily. Pick your
              location to browse its dedicated homepage and menu.
            </p>
          </div>

          <div className={styles.cardsGrid}>
            {siteConfig.locations.map((loc) => {
              const isSelected = hasConfirmedLocation && selectedLocationSlug === loc.slug;
              return (
                <div
                  key={loc.slug}
                  className={`${styles.kitchenCard} ${isSelected ? styles.kitchenCardActive : ''}`}
                >
                  <div className={styles.cardMedia} onClick={() => handleSelectKitchen(loc, false)}>
                    <img
                      src={loc.image}
                      alt={`${loc.name} — ${loc.cuisine}`}
                      className={styles.cardImg}
                    />
                    <div className={styles.cardMediaGradient} />
                    <div className={styles.cardMediaTop}>
                      <span className={styles.cardBadge}>{loc.badge}</span>
                      {isSelected && (
                        <span className={styles.activeChip}>
                          <CheckCircle2 size={13} />
                          Current Kitchen
                        </span>
                      )}
                    </div>
                    <div className={styles.cardMediaBottom}>
                      <h3 className={styles.cardTitle}>{loc.name}</h3>
                      <p className={styles.cardCuisine}>{loc.cuisine}</p>
                    </div>
                  </div>

                  <div className={styles.cardContent}>
                    <p className={styles.cardTagline}>{loc.tagline}</p>

                    <div className={styles.infoBox}>
                      <div className={styles.infoRow}>
                        <MapPin size={15} className={styles.infoIcon} />
                        <span>{loc.fullAddress}</span>
                      </div>
                      <div className={styles.infoRow}>
                        <Clock size={15} className={styles.infoIcon} />
                        <span>
                          {loc.hours}
                          {loc.closedNote ? ` • ${loc.closedNote}` : ''}
                        </span>
                      </div>
                      <div className={styles.infoRow}>
                        <Phone size={15} className={styles.infoIcon} />
                        <span>{loc.phone}</span>
                      </div>
                    </div>

                    <ul className={styles.highlightsList}>
                      {loc.highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={14} className={styles.checkIcon} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={styles.cardBtnRow}>
                      <button
                        type="button"
                        onClick={() => handleSelectKitchen(loc, false)}
                        className={`btn-primary ${styles.enterBtn}`}
                      >
                        <span>Visit {loc.shortName} Home</span>
                        <ArrowRight size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectKitchen(loc, true)}
                        className={styles.menuBtn}
                      >
                        <span>Order Menu</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Effortless 1-2-3 Strip (inspired by testing.quantorra.co) */}
      <section className={styles.stepsSection}>
        <div className="tw-container">
          <div className={styles.stepsGrid}>
            <div className={styles.stepCard}>
              <div className={styles.stepIconWrap}>
                <ChefHat size={22} />
              </div>
              <span className={styles.stepNum}>01</span>
              <h3>Choose Your Kitchen</h3>
              <p>Pick Cambridge &amp; Boston (Veg &amp; Non-Veg) or Chelmsford, MA (100% Pure Veg &amp; Street Food).</p>
            </div>

            <div className={styles.stepCard}>
              <div className={styles.stepIconWrap}>
                <Utensils size={22} />
              </div>
              <span className={styles.stepNum}>02</span>
              <h3>Customize Your Meals</h3>
              <p>Select daily tiffins, weekly meal plans, or freshly prepared snacks, breads &amp; drinks.</p>
            </div>

            <div className={styles.stepCard}>
              <div className={styles.stepIconWrap}>
                <Truck size={22} />
              </div>
              <span className={styles.stepNum}>03</span>
              <h3>Hot Delivery or Free Pickup</h3>
              <p>Enjoy fresh hot doorstep delivery or free pickup directly from your selected kitchen counter.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
