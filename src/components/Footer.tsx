'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star,
  ChevronRight,
  Sparkles,
  UtensilsCrossed,
  HelpCircle
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useSiteConfig } from '@/context/SiteConfigContext';
import { OfficialWhatsAppIcon } from './WhatsAppButton';
import styles from './Footer.module.css';

export const Footer = () => {
  const { selectedLocationSlug, selectedLocation } = useCart();
  const siteConfig = useSiteConfig();
  const isChelmsford = selectedLocationSlug === 'chelmsford';
  const activeLoc = siteConfig.locations.find((l) => l.slug === selectedLocationSlug) || selectedLocation;
  const b = siteConfig.branding;
  const whatsappNumber = (b.whatsappNumber || '19783288409').replace(/\D/g, '') || '19783288409';
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    isChelmsford
      ? 'Hi Tiffin Wales! I would like to inquire about Chelmsford, MA Pure Veg Tiffins & menu.'
      : 'Hi Tiffin Wales! I would like to inquire about Cambridge & Boston daily tiffin plans.'
  )}`;
  return (
    <footer className={styles.footer}>
      {/* Main Footer Content */}
      <div className={`tw-container ${styles.footerContainer}`}>
        {/* Col 1: Brand & Bio */}
        <div className={styles.brandCol}>
          <Link href="/home" className={styles.logo}>
            <div className={styles.logoGlowRing}>
              <Image
                src="/logo.png"
                alt="Tiffin Wales Logo"
                width={46}
                height={46}
                className={styles.footerLogoImg}
              />
            </div>
            <div className={styles.logoTextWrapper}>
              <span className={styles.logoText}>{b.brandName}</span>
              <span className={styles.logoTagline}>{b.brandTagline}</span>
            </div>
          </Link>

          <p className={styles.brandDesc}>
            {isChelmsford ? b.chelmsfordBio : b.cambridgeBio}
          </p>

          <div className={styles.ratingBadge}>
            <div className={styles.starsRow}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className={styles.starIcon} fill="#ff6413" color="#ff6413" />
              ))}
            </div>
            <span>{b.ratingText}</span>
          </div>

          <div className={styles.socialRow}>
            <a 
              href={b.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`${styles.socialBtn} ${styles.instagramBtn}`}
              aria-label="Instagram"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
              </svg>
              <span>Instagram</span>
            </a>
            <a 
              href={b.facebookUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`${styles.socialBtn} ${styles.facebookBtn}`}
              aria-label="Facebook"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialBtn} ${styles.whatsappBtn}`}
              aria-label="WhatsApp"
            >
              <OfficialWhatsAppIcon size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Col 2: Meal Plans */}
        <div className={styles.linkCol}>
          <h4 className={styles.colTitle}>
            <span className={styles.colTitleDot}></span>
            {isChelmsford ? 'Chelmsford Menu' : 'Meal Plans'}
          </h4>
          <ul className={styles.linkList}>
            {isChelmsford ? (
              <>
                <li>
                  <Link href="/chelmsford">
                    <ChevronRight size={13} className={styles.linkArrow} />
                    <span>Daily &amp; Weekly Veg Tiffins</span>
                  </Link>
                </li>
                <li>
                  <Link href="/menu?category=Special+Snacks">
                    <ChevronRight size={13} className={styles.linkArrow} />
                    <span>Vada Pav &amp; Dabeli</span>
                  </Link>
                </li>
                <li>
                  <Link href="/menu?category=Sandwiches">
                    <ChevronRight size={13} className={styles.linkArrow} />
                    <span>Grilled Sandwiches</span>
                  </Link>
                </li>
                <li>
                  <Link href="/menu?category=Drinks">
                    <ChevronRight size={13} className={styles.linkArrow} />
                    <span>Chaas &amp; Mango Lassi</span>
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/tiffin">
                    <ChevronRight size={13} className={styles.linkArrow} />
                    <span>Veg Tiffin</span>
                  </Link>
                </li>
                <li>
                  <Link href="/tiffin">
                    <ChevronRight size={13} className={styles.linkArrow} />
                    <span>Non-Veg Tiffin</span>
                  </Link>
                </li>
                <li>
                  <Link href="/tiffin">
                    <ChevronRight size={13} className={styles.linkArrow} />
                    <span>Veg &amp; Non-Veg Mix</span>
                  </Link>
                </li>
                <li>
                  <Link href="/tiffin">
                    <ChevronRight size={13} className={styles.linkArrow} />
                    <span>All Tiffin Plans</span>
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

        {/* Col 3: Quick Links & Information */}
        <div className={styles.linkCol}>
          <h4 className={styles.colTitle}>
            <span className={styles.colTitleDot}></span>
            Quick Links
          </h4>
          <ul className={styles.linkList}>
            <li>
              <Link href="/home">
                <ChevronRight size={13} className={styles.linkArrow} />
                <span>Home</span>
              </Link>
            </li>
            <li>
              <Link href="/">
                <ChevronRight size={13} className={styles.linkArrow} />
                <span>Change Kitchen Location</span>
              </Link>
            </li>
            <li>
              <Link href="/about">
                <ChevronRight size={13} className={styles.linkArrow} />
                <span>About Us</span>
              </Link>
            </li>
            <li>
              <Link href="/contact">
                <ChevronRight size={13} className={styles.linkArrow} />
                <span>Contact Us</span>
              </Link>
            </li>
            <li>
              <Link href="/account">
                <ChevronRight size={13} className={styles.linkArrow} />
                <span>My Account &amp; Tracking</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact & Kitchen Info */}
        <div className={styles.contactCol}>
          <h4 className={styles.colTitle}>
            <span className={styles.colTitleDot}></span>
            Kitchen &amp; Pickup
          </h4>
          
          <div className={styles.contactCard}>
            <div className={styles.contactItem}>
              <div className={styles.contactIconWrap}>
                <MapPin size={16} />
              </div>
              <div>
                <strong>Kitchen &amp; Pickup Counter</strong>
                <p>{activeLoc.fullAddress}</p>
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIconWrap}>
                <Clock size={16} />
              </div>
              <div>
                <strong>{isChelmsford ? 'Open : Mon–Tue & Thu–Sun' : 'Open : Monday to Sunday'}</strong>
                <p>{activeLoc.hours}</p>
                {activeLoc.closedNote && <p>{activeLoc.closedNote}</p>}
              </div>
            </div>

            <div className={styles.contactItem}>
              <div className={styles.contactIconWrap}>
                <Phone size={16} />
              </div>
              <div>
                <strong>Order Support &amp; WhatsApp</strong>
                <p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                  >
                    {activeLoc.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className={styles.bottomBar}>
        <div className={`tw-container ${styles.bottomContainer}`}>
          <div className={styles.copyrightText}>
            © {new Date().getFullYear()} <strong>{b.copyrightText}</strong>
          </div>
        </div>
      </div>
    </footer>
  );
};
