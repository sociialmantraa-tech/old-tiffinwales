'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useSiteConfig } from '@/context/SiteConfigContext';
import styles from './ExtraDelightsSection.module.css';

interface AddonCard {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  image: string;
  link: string;
}

const CAMBRIDGE_ADDON_CARDS: AddonCard[] = [
  {
    id: 'veg-speciality',
    title: 'Veg Speciality',
    subtitle: 'Add an extra portion of fresh, home-style veg sabji to make your meal more satisfying.',
    icon: '🥗',
    image: '/addons/veg-speciality.jpg',
    link: '/menu?category=Veg',
  },
  {
    id: 'non-veg-speciality',
    title: 'Non-Veg Speciality',
    subtitle: 'Add some extra flavor to your meal with a serving of freshly prepared non-veg dishes, cooked with authentic spices.',
    icon: '🍗',
    image: '/addons/non-veg-speciality.jpg',
    link: '/menu?category=Non-Veg',
  },
  {
    id: 'breads',
    title: 'Breads',
    subtitle: 'Add some Extra rotis, naan, parathas, and freshly prepared Indian breads served hot.',
    icon: '🥖',
    image: '/addons/breads.jpg',
    link: '/menu?category=Breads',
  },
  {
    id: 'mango-lassi',
    title: 'Mango Lassi',
    subtitle: 'Add some extra refreshment to your tiffin with our rich and creamy Mango Lassi, made fresh for the perfect meal pairing.',
    icon: '🥤',
    image: '/addons/mango-lassi.webp',
    link: '/menu?category=Mango+Lassi',
  },
  {
    id: 'samosa',
    title: 'Samosa',
    subtitle: 'Add some extra crunch with freshly made samosas, crispy on the outside and packed with flavorful filling.',
    icon: '😋',
    image: '/addons/samosa.webp',
    link: '/menu?category=Samosa',
  },
];

const CHELMSFORD_ADDON_CARDS: AddonCard[] = [
  {
    id: 'special-snacks',
    title: 'Vada Pav & Dabeli',
    subtitle: 'Signature 4-piece Butter Vada Pav & authentic Kutchi Dabeli packs toasted fresh to order.',
    icon: '🥟',
    image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-4-butter-vada-pav.webp',
    link: '/menu?category=Special+Snacks',
  },
  {
    id: 'pav-bhaji',
    title: 'Pav Bhaji & Chole Bhature',
    subtitle: 'Iconic Mumbai butter-toasted Bhaji Pav and Punjabi Chole Bhature cooked fresh daily.',
    icon: '🍛',
    image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-bhaji-pav.webp',
    link: '/menu?category=Pav+Bhaji+%26+Chole+Bhature',
  },
  {
    id: 'sandwiches',
    title: 'Grilled Sandwiches',
    subtitle: 'Mumbai-style Bombay Veg, Masala Toast, Veg Cheese Grill & Paneer Tikka Grill Sandwiches.',
    icon: '🥪',
    image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-paneer-tikka-grill-sandwich.webp',
    link: '/menu?category=Sandwiches',
  },
  {
    id: 'drinks',
    title: 'Chaas & Lassi',
    subtitle: 'Refreshing homemade Masala Chaas, Sweet Lassi, and Alphonso Mango Lassi.',
    icon: '🥤',
    image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-mango-lassi-new.webp',
    link: '/menu?category=Drinks',
  },
  {
    id: 'other-addons',
    title: 'Naan & Gulab Jamun',
    subtitle: 'Extra Butter Naan, single Cheese Vada Pav, single Dabeli, and warm Gulab Jamun.',
    icon: '🍮',
    image: 'https://tiffinwales.com/wp-content/uploads/2026/12/jb-gulab-jamun.webp',
    link: '/menu?category=Other+Add-ons',
  },
];

export const ExtraDelightsSection: React.FC = () => {
  const { selectedLocationSlug } = useCart();
  const siteConfig = useSiteConfig();
  const isChelmsford = selectedLocationSlug === 'chelmsford';
  const cards =
    siteConfig.extraDelights[selectedLocationSlug] ||
    (isChelmsford ? CHELMSFORD_ADDON_CARDS : CAMBRIDGE_ADDON_CARDS);

  return (
    <section className={styles.section} id="extra-delights">
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.heading}>
          <span className={styles.subtitle}>EXTRA DELIGHTS</span>
          <h2 className={styles.title}>
            {isChelmsford ? 'Chelmsford Street Food & Add-Ons' : 'Perfect Add-Ons for Every Meal'}
          </h2>
          <p className={styles.description}>
            {isChelmsford
              ? 'Order fresh Butter Vada Pav, Kutchi Dabeli, Mumbai Bhaji Pav, Chole Bhature, grilled sandwiches, and chilled Masala Chaas standalone or alongside your tiffin.'
              : 'Enhance your tiffin with delicious add-ons available separately. Choose from extra sabji, non-veg dishes, snacks, beverages, and more to complete your meal.'}
          </p>
        </div>

        {/* 5-Card Grid */}
        <div className={styles.grid}>
          {cards.map((card) => (
            <Link
              key={card.id}
              href={card.link}
              className={styles.cardLink}
            >
              <div className={styles.card}>
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 20vw"
                  className={styles.cardImage}
                />
                <div className={styles.cardOverlay}>
                  <span className={styles.icon}>{card.icon}</span>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardSubtitle}>{card.subtitle}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
