'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/types';
import { useCart } from '@/context/CartContext';
import { getLocationBySlug } from '@/lib/locations';
import {
  MapPin,
  Clock,
  Phone,
  Search,
  Plus,
  Check,
  ArrowRight,
  Sparkles,
  Store,
  Truck,
} from 'lucide-react';
import styles from './ChelmsfordStorefront.module.css';

interface ChelmsfordStorefrontProps {
  products: Product[];
}

const CHELMSFORD_CATEGORIES = [
  'All Items',
  'Daily & Weekly Tiffins',
  'Special Snacks',
  'Pav Bhaji & Chole Bhature',
  'Sandwiches',
  'Drinks',
  'Other Add-ons',
];

function cleanText(text: string): string {
  if (!text) return '';
  return text
    .replace(/&amp;/g, '&')
    .replace(/&#8211;/g, '–')
    .replace(/&#8217;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&#038;/g, '&')
    .replace(/<[^>]+>/g, '')
    .trim();
}

export const ChelmsfordStorefront: React.FC<ChelmsfordStorefrontProps> = ({ products }) => {
  const { addToCart, setSelectedLocation } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Items');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});

  const chelmsford = getLocationBySlug('chelmsford');

  // Automatically activate Chelmsford location when visiting /chelmsford
  useEffect(() => {
    setSelectedLocation('chelmsford');
  }, []);

  const filteredProducts = useMemo(() => {
    const order = [
      'jb-daily-tiffin',
      'jb-weekly-5-tiffins',
      'jb-4-butter-vada-pav',
      'jb-4-dabeli',
      'jb-bhaji-pav',
      'jb-chole-bhature',
      'jb-bombay-veg-sandwich',
      'jb-masala-toast-sandwich',
      'jb-veg-cheese-grill-sandwich',
      'jb-aloo-matar-cheese-grill',
      'jb-paneer-tikka-grill-sandwich',
      'jb-chocolate-cheese-grill',
      'jb-masala-chaas',
      'jb-sweet-lassi',
      'jb-mango-lassi',
      'jb-soft-drinks',
      'jb-bottled-water',
      'jb-extra-butter-naan',
      'jb-vada-pav',
      'jb-cheese-vada-pav',
      'jb-dabeli',
      'jb-gulab-jamun',
    ];
    return [...products]
      .sort((a, b) => {
        const ia = order.indexOf(a.slug);
        const ib = order.indexOf(b.slug);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return a.id - b.id;
      })
      .filter((p) => {
        const catNames = p.categories.map((c) => cleanText(c).toLowerCase());
        let catMatch = true;
        if (selectedCategory !== 'All Items') {
          catMatch = catNames.some((c) => c === selectedCategory.toLowerCase());
        }

        let searchMatch = true;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          searchMatch =
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q) ||
            catNames.some((c) => c.includes(q));
        }

        return catMatch && searchMatch;
      });
  }, [products, selectedCategory, searchQuery]);

  const handleQuickAdd = (product: Product) => {
    const isWeekly = product.slug === 'jb-weekly-5-tiffins';
    const isDaily = product.slug === 'jb-daily-tiffin';
    addToCart({
      productId: product.id,
      name: cleanText(product.name),
      slug: product.slug,
      price: product.price,
      image: product.primaryImage,
      isMealPlan: isWeekly || isDaily,
      locationSlug: 'chelmsford',
      customization: isWeekly
        ? { planDuration: 5, notes: 'Chelmsford Weekly 5-Tiffin Subscription' }
        : isDaily
        ? { planDuration: 1, notes: 'Chelmsford Daily Veg Tiffin' }
        : undefined,
    });
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <div className={styles.pageWrap}>
      {/* Chelmsford Kitchen Hero Header */}
      <section className={styles.heroBanner}>
        <div className="tw-container">
          <div className={styles.heroTopRow}>
            <div className={styles.heroInfo}>
              <div className={styles.pillRow}>
                <span className={styles.vegPill}>🟢 100% Pure Vegetarian Kitchen</span>
              </div>
              <h1 className={styles.heroTitle}>Tiffin Wales — Chelmsford, MA</h1>
              <p className={styles.heroSubtitle}>{chelmsford.tagline}</p>

              <div className={styles.infoChips}>
                <div className={styles.infoChip}>
                  <MapPin size={15} />
                  <span>{chelmsford.fullAddress}</span>
                </div>
                <div className={styles.infoChip}>
                  <Clock size={15} />
                  <span>{chelmsford.hours} • <strong>Closed Wednesdays</strong></span>
                </div>
                <div className={styles.infoChip}>
                  <Phone size={15} />
                  <span>{chelmsford.phone}</span>
                </div>
              </div>
            </div>

            <div className={styles.switchBox}>
              <span className={styles.switchLabel}>Looking for North Indian Non-Veg &amp; Curries?</span>
              <Link
                href="/tiffin"
                onClick={() => setSelectedLocation('cambridge')}
                className={styles.switchLink}
              >
                <span>Switch to Cambridge &amp; Boston Kitchen</span>
                <ArrowRight size={15} />
              </Link>
              <div className={styles.serviceNotes}>
                <span><Store size={14} /> Free Store Pick-up at 90 Drum Hill Rd</span>
                <span><Truck size={14} /> Fresh Doorstep Delivery Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Area */}
      <main className={`tw-container ${styles.catalogWrap}`}>
        {/* Category Pills & Search */}
        <div className={styles.toolbar}>
          <div className={styles.categoryPills}>
            {CHELMSFORD_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`${styles.catBtn} ${selectedCategory === cat ? styles.catBtnActive : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className={styles.searchWrap}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search Chelmsford menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>

        <div className={styles.resultsBar}>
          <span>
            Showing <strong>{filteredProducts.length}</strong> items from{' '}
            <strong>Chelmsford, MA Kitchen</strong>
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className={styles.emptyState}>
            <Sparkles size={28} />
            <h3>No Chelmsford items matched your filter</h3>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Items');
                setSearchQuery('');
              }}
              className="btn-primary btn-sm"
            >
              Show All Chelmsford Items
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredProducts.map((product) => {
              const isAdded = !!addedIds[product.id];
              const isCustomizableTiffin =
                product.slug === 'jb-daily-tiffin' ||
                product.slug === 'jb-weekly-5-tiffins' ||
                product.slug === 'jb-weekly-subscription-5-tiffins';
              const subCat = product.categories.find(
                (c) => !c.toLowerCase().includes('location:')
              );
              const hasDiscount =
                product.regularPrice && product.regularPrice > product.price;
              const cardImg =
                product.slug === 'jb-daily-tiffin'
                  ? '/locations/chelmsford-kitchen.webp'
                  : product.primaryImage || '/locations/chelmsford-kitchen.webp';

              return (
                <div key={product.id} className={styles.card}>
                  <Link href={`/product/${product.slug}`} className={styles.imgBox}>
                    <img
                      src={cardImg}
                      alt={cleanText(product.name)}
                      loading="lazy"
                      className={styles.productImg}
                    />
                  </Link>

                  <div className={styles.cardBody}>
                    {subCat && <span className={styles.subCatTag}>{cleanText(subCat)}</span>}
                    <h3 className={styles.cardTitle}>
                      <Link href={`/product/${product.slug}`}>
                        {cleanText(product.name)}
                      </Link>
                    </h3>
                    <p className={styles.cardDesc}>
                      {cleanText(product.shortDescription || product.description)}
                    </p>

                    <div className={styles.cardFooter}>
                      <div className={styles.priceWrap}>
                        <span className={styles.price}>${product.price.toFixed(2)}</span>
                        {hasDiscount && (
                          <span className={styles.oldPrice}>
                            ${product.regularPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {isCustomizableTiffin ? (
                        <Link
                          href={`/product/${product.slug}`}
                          className={styles.addBtn}
                          style={{ textDecoration: 'none' }}
                        >
                          <span>Customize</span>
                          <ArrowRight size={14} />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleQuickAdd(product)}
                          className={`${styles.addBtn} ${isAdded ? styles.addBtnAdded : ''}`}
                        >
                          {isAdded ? (
                            <>
                              <Check size={14} />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus size={14} />
                              <span>Add to Cart</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
