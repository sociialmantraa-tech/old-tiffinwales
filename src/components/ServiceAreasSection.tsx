'use client';

import React from 'react';
import { MapPin, Truck, Store, Clock } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useSiteConfig } from '@/context/SiteConfigContext';
import styles from './ServiceAreasSection.module.css';

export const ServiceAreasSection = () => {
  const { selectedLocationSlug, selectedLocation } = useCart();
  const siteConfig = useSiteConfig();
  const isChelmsford = selectedLocationSlug === 'chelmsford';
  const activeLoc = siteConfig.locations.find((l) => l.slug === selectedLocationSlug) || selectedLocation;

  const defaultZones = isChelmsford
    ? [
        {
          title: 'Chelmsford & North Chelmsford',
          zips: '01824, 01863',
          neighborhoods: 'Drum Hill, Chelmsford Center, Vinal Square, East Chelmsford',
          badge: 'Daily Delivery',
        },
        {
          title: 'Lowell & UMass Lowell',
          zips: '01850, 01851, 01852, 01854',
          neighborhoods: 'UMass Lowell, Highlands, Downtown Lowell, Pawtucketville, Belvidere',
          badge: 'Low Flat Fee',
        },
        {
          title: 'Billerica & Tewksbury',
          zips: '01821, 01862, 01876',
          neighborhoods: 'Billerica Center, North Billerica, Tewksbury, Pinehurst',
          badge: 'Daily Express',
        },
        {
          title: 'Westford, Dracut & Tyngsborough',
          zips: '01886, 01826, 01879',
          neighborhoods: 'Westford, Dracut, Tyngsborough, Route 3 Corridor',
          badge: 'Daily Express',
        },
      ]
    : [
        {
          title: 'Cambridge (Core Service Radius)',
          zips: '02138, 02139, 02140, 02141, 02142',
          neighborhoods: 'Harvard Sq, MIT, Central Sq, Kendall Sq, Porter Sq, Inman Sq',
          badge: 'Daily Delivery',
        },
        {
          title: 'Somerville & Davis Sq',
          zips: '02143, 02144, 02145',
          neighborhoods: 'Davis Square, Union Square, Spring Hill, East Somerville',
          badge: 'Low Flat Fee',
        },
        {
          title: 'Boston & University Quarters',
          zips: '02215, 02115, 02116, 02114, 02111',
          neighborhoods: 'Boston University, Fenway, Northeastern, Back Bay, Downtown',
          badge: 'Daily Express',
        },
        {
          title: 'Allston & Brighton',
          zips: '02134, 02135',
          neighborhoods: 'Harvard Ave, Commonwealth Ave, Cleveland Circle, Oak Square',
          badge: 'Daily Express',
        },
      ];

  const zones = siteConfig.serviceAreas?.[selectedLocationSlug] || defaultZones;

  return (
    <section className={styles.section} id="service-areas">
      <div className={styles.bgOverlay}></div>
      <div className={`tw-container ${styles.container}`}>
        <div className={styles.sectionHeader}>
          <div className={styles.sectionTag}>
            <Truck size={14} />
            <span>Delivery Coverage</span>
          </div>
          <h2 className={styles.sectionTitle}>Areas We Proudly Serve</h2>
          <p className={styles.sectionSubtitle}>
            {isChelmsford
              ? 'Hot and fresh Pure Veg tiffins & street food across Chelmsford, Lowell, Billerica, Westford & surrounding communities, plus free in-store pickup.'
              : 'Hot and fresh delivery across Greater Boston and Cambridge, plus convenient in-store pickup.'}
          </p>
        </div>

        <div className={styles.zonesGrid}>
          {zones.map((zone, idx) => (
            <div key={idx} className={styles.zoneCard}>
              <div className={styles.zoneTop}>
                <MapPin size={20} className={styles.pinIcon} />
                <span className={styles.zoneBadge}>{zone.badge}</span>
              </div>
              <h3 className={styles.zoneTitle}>{zone.title}</h3>
              <p className={styles.zoneNeighborhoods}>{zone.neighborhoods}</p>
              <div className={styles.zipPills}>
                <strong>Zip Codes:</strong> {zone.zips}
              </div>
            </div>
          ))}
        </div>

        {/* Store Pickup Highlight Box */}
        <div className={styles.storePickupCard}>
          <div className={styles.pickupLeft}>
            <div className={styles.storeIconWrapper}>
              <Store size={32} />
            </div>
            <div>
              <span className={styles.pickupTag}>Store Pick-up Available</span>
              <h3 className={styles.pickupAddress}>{activeLoc.fullAddress}</h3>
              <p className={styles.pickupHours}>
                <Clock size={16} /> {activeLoc.hours}
                {activeLoc.closedNote ? ` • ${activeLoc.closedNote}` : ''}
              </p>
            </div>
          </div>
          <div className={styles.pickupRight}>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(activeLoc.fullAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Get Directions ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
