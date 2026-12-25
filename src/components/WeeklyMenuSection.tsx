'use client';

import React, { useState, useEffect } from 'react';
import { WEEKLY_ROTATION_DATA } from '@/lib/weekly-rotation-data';
import { useCart } from '@/context/CartContext';
import styles from './WeeklyMenuSection.module.css';

const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const CHELMSFORD_WEEKLY_DATA: Record<
  'veg' | 'paneer' | 'snacks',
  { week: number; dishes: [string, string][] }[]
> = {
  veg: [
    {
      week: 1,
      dishes: [
        ['Veg Jalfrezi', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp'],
        ['Veg Kadhi', '/products/Punjabi-kadhai-pakora-1.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Veg Kolhapuri', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp'],
        ['Veg Korma', '/products/Veg-Coconut-Korma.webp'],
        ['Paneer Butter Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Shahi Paneer', '/products/shahi-paneer-1.webp'],
      ],
    },
    {
      week: 2,
      dishes: [
        ['Veg Kolhapuri', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp'],
        ['Veg Korma', '/products/Veg-Coconut-Korma.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Veg Jalfrezi', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp'],
        ['Veg Kadhi', '/products/Punjabi-kadhai-pakora-1.webp'],
        ['Kadai Paneer', '/products/kadhai-paneer.webp'],
        ['Paneer Tikka Masala', '/products/Paneer-Tikka-Masala.webp'],
      ],
    },
    {
      week: 3,
      dishes: [
        ['Veg Kadhi', '/products/Punjabi-kadhai-pakora-1.webp'],
        ['Veg Jalfrezi', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Veg Korma', '/products/Veg-Coconut-Korma.webp'],
        ['Veg Kolhapuri', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp'],
        ['Shahi Paneer', '/products/shahi-paneer-1.webp'],
        ['Paneer Butter Masala', '/products/Paneer-Tikka-Masala.webp'],
      ],
    },
    {
      week: 4,
      dishes: [
        ['Veg Korma', '/products/Veg-Coconut-Korma.webp'],
        ['Veg Kolhapuri', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Veg Kadhi', '/products/Punjabi-kadhai-pakora-1.webp'],
        ['Veg Jalfrezi', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-daily-tiffin.webp'],
        ['Paneer Tikka Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Kadai Paneer', '/products/kadhai-paneer.webp'],
      ],
    },
  ],
  paneer: [
    {
      week: 1,
      dishes: [
        ['Paneer Butter Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Kadai Paneer', '/products/kadhai-paneer.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Shahi Paneer', '/products/shahi-paneer-1.webp'],
        ['Paneer Tikka Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Paneer Butter Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Kadai Paneer', '/products/kadhai-paneer.webp'],
      ],
    },
    {
      week: 2,
      dishes: [
        ['Shahi Paneer', '/products/shahi-paneer-1.webp'],
        ['Paneer Tikka Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Paneer Butter Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Kadai Paneer', '/products/kadhai-paneer.webp'],
        ['Shahi Paneer', '/products/shahi-paneer-1.webp'],
        ['Paneer Tikka Masala', '/products/Paneer-Tikka-Masala.webp'],
      ],
    },
    {
      week: 3,
      dishes: [
        ['Kadai Paneer', '/products/kadhai-paneer.webp'],
        ['Paneer Butter Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Paneer Tikka Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Shahi Paneer', '/products/shahi-paneer-1.webp'],
        ['Kadai Paneer', '/products/kadhai-paneer.webp'],
        ['Paneer Butter Masala', '/products/Paneer-Tikka-Masala.webp'],
      ],
    },
    {
      week: 4,
      dishes: [
        ['Paneer Tikka Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Shahi Paneer', '/products/shahi-paneer-1.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Kadai Paneer', '/products/kadhai-paneer.webp'],
        ['Paneer Butter Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Paneer Tikka Masala', '/products/Paneer-Tikka-Masala.webp'],
        ['Shahi Paneer', '/products/shahi-paneer-1.webp'],
      ],
    },
  ],
  snacks: [
    {
      week: 1,
      dishes: [
        ['4 Butter Vada Pav', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp'],
        ['4 Kutchi Dabeli', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-dabeli.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Mumbai Bhaji Pav', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-bhaji-pav.webp'],
        ['Chole Bhature', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-chole-bhature.webp'],
        ['Paneer Tikka Grill Sandwich', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-paneer-tikka-grill-sandwich.webp'],
        ['Cheese Vada Pav & Chaas', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-cheese-vada-pav.webp'],
      ],
    },
    {
      week: 2,
      dishes: [
        ['Bombay Veg Sandwich', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-bombay-veg-sandwich.webp'],
        ['Masala Toast Sandwich', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-masala-toast-sandwich.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['4 Butter Vada Pav', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp'],
        ['Veg Cheese Grill Sandwich', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-veg-cheese-grill-sandwich.webp'],
        ['Mumbai Bhaji Pav', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-bhaji-pav.webp'],
        ['Chole Bhature & Lassi', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-chole-bhature.webp'],
      ],
    },
    {
      week: 3,
      dishes: [
        ['Aloo Matar Cheese Grill', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-aloo-matar-cheese-grill.webp'],
        ['4 Kutchi Dabeli', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-dabeli.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['Chole Bhature', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-chole-bhature.webp'],
        ['Chocolate Cheese Grill', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-chocolate-cheese-grill.webp'],
        ['4 Butter Vada Pav', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp'],
        ['Paneer Tikka Grill Sandwich', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-paneer-tikka-grill-sandwich.webp'],
      ],
    },
    {
      week: 4,
      dishes: [
        ['Mumbai Bhaji Pav', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-bhaji-pav.webp'],
        ['Paneer Tikka Grill Sandwich', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-paneer-tikka-grill-sandwich.webp'],
        ['Kitchen Closed (Wed)', ''],
        ['4 Kutchi Dabeli', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-dabeli.webp'],
        ['4 Butter Vada Pav', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp'],
        ['Chole Bhature', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-chole-bhature.webp'],
        ['Gulab Jamun & Mango Lassi', 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-gulab-jamun.webp'],
      ],
    },
  ],
};

export const WeeklyMenuSection = () => {
  const { selectedLocationSlug, selectedLocation } = useCart();
  const isChelmsford = selectedLocationSlug === 'chelmsford';

  const [activeCategory, setActiveCategory] = useState<'veg' | 'nonveg' | 'mix'>('veg');
  const [chelmsfordTab, setChelmsfordTab] = useState<'veg' | 'paneer' | 'snacks'>('veg');
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    name: string;
    image: string;
    x: number;
    y: number;
  }>({
    visible: false,
    name: '',
    image: '',
    x: 0,
    y: 0,
  });

  useEffect(() => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  }, [selectedLocationSlug]);

  const handleMouseEnterDish = (e: React.MouseEvent, name: string, image: string) => {
    if (!image) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      name,
      image,
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
  };

  const handleMouseLeaveDish = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  const currentWeeks = isChelmsford
    ? CHELMSFORD_WEEKLY_DATA[chelmsfordTab] || []
    : WEEKLY_ROTATION_DATA[activeCategory] || [];

  return (
    <section className={styles.menuSection} id="weekly-menu">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.heading}>
          <span className={styles.subtitle}>
            WEEKLY ROTATION • {selectedLocation.shortName.toUpperCase()}
          </span>
          <h2 className={styles.title}>
            {isChelmsford ? 'Chelmsford Pure Veg Daily Menus' : 'Explore Our Daily Menus'}
          </h2>
          <p className={styles.desc}>
            {isChelmsford
              ? 'Hover over any dish name to preview! Open Mon–Tue & Thu–Sun (Closed Wednesdays).'
              : 'Hover over any dish name to see a live preview image!'}
          </p>
        </div>

        {/* Category Tabs */}
        <div className={styles.tabsContainer}>
          {isChelmsford ? (
            <>
              <button
                className={`${styles.tabBtn} ${chelmsfordTab === 'veg' ? styles.activeTab : ''}`}
                onClick={() => setChelmsfordTab('veg')}
              >
                🥦 Pure Veg Curries
              </button>
              <button
                className={`${styles.tabBtn} ${chelmsfordTab === 'paneer' ? styles.activeTab : ''}`}
                onClick={() => setChelmsfordTab('paneer')}
              >
                🧀 Paneer Specialties
              </button>
              <button
                className={`${styles.tabBtn} ${chelmsfordTab === 'snacks' ? styles.activeTab : ''}`}
                onClick={() => setChelmsfordTab('snacks')}
              >
                🥪 Street Food &amp; Snacks
              </button>
            </>
          ) : (
            <>
              <button
                className={`${styles.tabBtn} ${activeCategory === 'veg' ? styles.activeTab : ''}`}
                onClick={() => setActiveCategory('veg')}
              >
                🥦 Veg Menu
              </button>
              <button
                className={`${styles.tabBtn} ${activeCategory === 'nonveg' ? styles.activeTab : ''}`}
                onClick={() => setActiveCategory('nonveg')}
              >
                🍗 Non-Veg Menu
              </button>
              <button
                className={`${styles.tabBtn} ${activeCategory === 'mix' ? styles.activeTab : ''}`}
                onClick={() => setActiveCategory('mix')}
              >
                🍽️ Veg &amp; Non-Veg Mix
              </button>
            </>
          )}
        </div>

        {/* 4 Weeks Grid */}
        <div className={styles.weeksGrid}>
          {currentWeeks.map((w) => {
            const badgeClass = isChelmsford
              ? chelmsfordTab === 'snacks'
                ? styles.mixBadge
                : styles.vegBadge
              : activeCategory === 'veg'
              ? styles.vegBadge
              : activeCategory === 'nonveg'
              ? styles.nonvegBadge
              : styles.mixBadge;

            return (
              <div key={w.week} className={styles.weekCard}>
                <div className={`${styles.weekBadge} ${badgeClass}`}>
                  WEEK {w.week}
                </div>
                <div className={styles.includesText}>
                  {isChelmsford
                    ? 'Each Tiffin Includes: 1 Veg or Paneer Curry, Dal, Rice & 1 Butter Naan or 2 Phulka Rotis'
                    : 'Each Tiffin Includes: Roti / Naan, Dal, Sabji, Rice & Salad'}
                </div>

                <ul className={styles.dayList}>
                  {w.dishes.map(([dishName, dishImg], idx) => (
                    <li key={idx}>
                      <span className={styles.dayName}>{DAY_SHORT[idx]}</span>
                      <span
                        className={styles.dishName}
                        style={!dishImg ? { color: '#9ca3af', fontStyle: 'italic', cursor: 'default' } : undefined}
                        onMouseEnter={(e) => handleMouseEnterDish(e, dishName, dishImg)}
                        onMouseLeave={handleMouseLeaveDish}
                      >
                        {dishName}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Tooltip Component */}
      {tooltip.visible && tooltip.image && (
        <div
          className={styles.tooltip}
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
          }}
        >
          <div className={styles.tooltipImgWrap}>
            <img
              src={tooltip.image}
              alt={tooltip.name}
              className={styles.tooltipImg}
            />
          </div>
          <div className={styles.tooltipLabel}>{tooltip.name}</div>
        </div>
      )}
    </section>
  );
};
