'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { KITCHEN_LOCATIONS, LocationSlug } from '@/lib/locations';
import { 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  Search, 
  Home, 
  UtensilsCrossed, 
  Sparkles, 
  CalendarDays, 
  Heart, 
  PhoneCall, 
  ChevronRight, 
  ChevronDown, 
  LayoutDashboard,
  Utensils,
  Flame,
  Receipt,
  Info,
  MapPin,
  Check
} from 'lucide-react';
import styles from './Navbar.module.css';

export const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, setIsCartOpen, subscription, selectedLocation, selectedLocationSlug, setSelectedLocation } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectLocation = (slug: LocationSlug) => {
    setSelectedLocation(slug);
    setMobileMenuOpen(false);
    if (slug === 'chelmsford') {
      router.push('/chelmsford');
    } else if (pathname?.startsWith('/chelmsford')) {
      router.push('/tiffin');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const isLinkActive = (href: string) => {
    if (!pathname) return false;
    const current = pathname.replace(/\/$/, '') || '/';
    const target = href.split('?')[0].replace(/\/$/, '') || '/';
    if (target === '/') return current === '/';
    return current === target || current.startsWith(target + '/');
  };

  const isChelmsford =
    selectedLocationSlug === 'chelmsford' || Boolean(pathname?.startsWith('/chelmsford'));

  const orderExtrasChildren = isChelmsford
    ? [
        { name: 'SPECIAL SNACKS', href: '/menu?category=Special+Snacks', icon: Sparkles },
        { name: 'PAV BHAJI & CHOLE BHATURE', href: '/menu?category=Pav+Bhaji+%26+Chole+Bhature', icon: Utensils },
        { name: 'SANDWICHES', href: '/menu?category=Sandwiches', icon: UtensilsCrossed },
        { name: 'DRINKS & LASSI', href: '/menu?category=Drinks', icon: Heart },
        { name: 'OTHER ADD-ONS', href: '/menu?category=Other+Add-ons', icon: Sparkles },
      ]
    : [
        { name: 'VEG', href: '/menu?category=Veg', icon: Utensils },
        { name: 'NON-VEG', href: '/menu?category=Non-Veg', icon: Flame },
        { name: 'BREADS', href: '/menu?category=Breads', icon: UtensilsCrossed },
        { name: 'SAMOSA', href: '/menu?category=Samosa', icon: Sparkles },
        { name: 'MANGO LASSI', href: '/menu?category=Mango+Lassi', icon: Heart },
      ];

  const navLinks = [
    { name: 'HOME', href: '/home', icon: Home },
    {
      name: 'LOCATIONS',
      href: '/',
      icon: MapPin,
      children: [
        { name: 'Cambridge & Boston', href: '/home', icon: MapPin, locationSlug: 'cambridge' as LocationSlug },
        { name: 'Chelmsford, MA (New)', href: '/home', icon: MapPin, locationSlug: 'chelmsford' as LocationSlug },
        { name: 'All Kitchen Locations', href: '/', icon: MapPin },
      ]
    },
    { name: 'TIFFIN', href: isChelmsford ? '/chelmsford' : '/tiffin', icon: UtensilsCrossed },
    { 
      name: 'ORDER EXTRAS', 
      href: '/menu', 
      icon: Sparkles,
      children: orderExtrasChildren
    },
    ...(!isChelmsford ? [{ name: 'WEEKLY MENU', href: '/home#weekly-menu', icon: CalendarDays }] : []),
    { name: 'ABOUT US', href: '/about', icon: Info },
    { 
      name: 'ACCOUNT', 
      href: '/account', 
      icon: User,
      children: [
        { name: 'My Account', href: '/account', icon: LayoutDashboard },
        { name: 'Order History', href: '/account', icon: Receipt },
        { name: 'Contact Us', href: '/contact', icon: PhoneCall },
      ]
    },
  ];

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`tw-container ${styles.navbar}`}>
        {/* Authentic Brand Logo matching uploaded WordPress media */}
        <Link href="/home" className={styles.logo}>
          <Image
            src="/logo.png"
            alt="Tiffin Wales Logo"
            width={52}
            height={52}
            className={styles.logoImage}
            priority
          />
          <span className={styles.logoTitle}>TIFFIN WALES</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className={styles.navMenu}>
          {navLinks.map((link) => {
            if (link.children) {
              const isChildActive = link.children.some((child) => isLinkActive(child.href)) || isLinkActive(link.href);
              return (
                <div key={link.name} className={styles.navDropdownWrap}>
                  <Link
                    href={link.href}
                    className={`${styles.navLink} ${styles.dropdownTrigger} ${isChildActive ? styles.active : ''}`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown size={14} className={styles.dropdownChevron} />
                  </Link>
                  <div className={styles.dropdownMenu}>
                    <div className={styles.dropdownInner}>
                      {link.children.map((child: any) => {
                        const ChildIcon = child.icon;
                        const isLocationChild = Boolean(child.locationSlug);
                        const isCurrent = isLocationChild
                          ? child.locationSlug === selectedLocationSlug
                          : isLinkActive(child.href);
                        return (
                          <Link
                            key={child.name}
                            href={child.href}
                            onClick={() => {
                              if (child.locationSlug) {
                                setSelectedLocation(child.locationSlug);
                              }
                            }}
                            className={`${styles.dropdownItem} ${isCurrent ? styles.dropdownItemActive : ''}`}
                          >
                            <span className={styles.dropdownItemLeft}>
                              <ChildIcon size={15} className={styles.dropdownItemIcon} />
                              <span>{child.name}</span>
                            </span>
                            {isLocationChild && isCurrent && (
                              <span className={styles.activeLocBadge}>
                                <Check size={11} strokeWidth={3} />
                                <span>Active</span>
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            }

            const isActive = isLinkActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`${styles.navLink} ${isActive ? styles.active : ''}`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Header Actions */}
        <div className={styles.headerActions}>
          <Link href="/menu" className={styles.iconBtn} aria-label="Search Menu" title="Search Dishes">
            <Search size={19} />
          </Link>

          <Link href="/account" className={`${styles.iconBtn} ${styles.desktopAccountBtn}`} aria-label="Account" title="My Account">
            <User size={19} />
            {subscription && subscription.status === 'active' && (
              <span className={styles.accountBadge}>
                {subscription.remainingDays}d
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            className={styles.cartBtn}
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 ? (
              <span className={styles.cartBadge}>{cartCount}</span>
            ) : (
              <span className={styles.cartBadgeZero}>0</span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={styles.hamburgerBtn}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop & Floating Compact Half-Height Card */}
      {mobileMenuOpen && (
        <>
          <div
            className={styles.backdrop}
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className={styles.mobileDrawer}>
            <div className={styles.drawerHeader}>
              <div className={styles.headerTitleWrap}>
                <span className={styles.headerDot} />
                <span className={styles.drawerTitle}>Quick Navigation</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className={styles.closeDrawerBtn}
                aria-label="Close Menu"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.mobileLocationBar}>
              <span className={styles.mobileLocationLabel}>Active Kitchen:</span>
              <div className={styles.mobileLocationPills}>
                {KITCHEN_LOCATIONS.map((loc) => (
                  <button
                    key={loc.slug}
                    type="button"
                    onClick={() => handleSelectLocation(loc.slug)}
                    className={`${styles.mobileLocPill} ${selectedLocationSlug === loc.slug ? styles.mobileLocPillActive : ''}`}
                  >
                    📍 {loc.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.mobileNavLinks}>
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isDirectActive = isLinkActive(link.href);
                const isAnyActive = link.children ? link.children.some(c => isLinkActive(c.href)) || isDirectActive : isDirectActive;

                if (link.children) {
                  return (
                    <div key={link.name} className={styles.mobileDropdownGroup}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`${styles.mobileNavLink} ${isAnyActive ? styles.mobileActive : ''}`}
                      >
                        <div className={styles.navLinkContent}>
                          <Icon size={17} className={styles.navLinkIcon} />
                          <span>{link.name}</span>
                        </div>
                        {subscription && subscription.status === 'active' ? (
                          <span className={styles.mobileSubBadge}>
                            {subscription.remainingDays}d
                          </span>
                        ) : (
                          <ChevronRight size={15} className={styles.arrowIcon} />
                        )}
                      </Link>
                      <div className={styles.mobileSubLinks}>
                        {link.children.map((child: any) => {
                          const ChildIcon = child.icon;
                          const isLocationChild = Boolean(child.locationSlug);
                          const isChildActive = isLocationChild
                            ? child.locationSlug === selectedLocationSlug
                            : pathname === child.href;
                          return (
                            <Link
                              key={child.name}
                              href={child.href}
                              onClick={() => {
                                if (child.locationSlug) {
                                  setSelectedLocation(child.locationSlug);
                                }
                                setMobileMenuOpen(false);
                              }}
                              className={`${styles.mobileSubLink} ${isChildActive ? styles.mobileSubActive : ''}`}
                            >
                              <ChildIcon size={13} className={styles.mobileSubIcon} />
                              <span style={{ flex: 1 }}>{child.name}</span>
                              {isLocationChild && isChildActive && (
                                <span className={styles.activeLocBadge}>
                                  <Check size={10} strokeWidth={3} />
                                  <span>Active</span>
                                </span>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`${styles.mobileNavLink} ${isDirectActive ? styles.mobileActive : ''}`}
                  >
                    <div className={styles.navLinkContent}>
                      <Icon size={17} className={styles.navLinkIcon} />
                      <span>{link.name}</span>
                    </div>
                    <ChevronRight size={15} className={styles.arrowIcon} />
                  </Link>
                );
              })}
            </div>

            <div className={styles.drawerFooter}>
              <div className={styles.footerContact}>
                <p>📍 {selectedLocation.fullAddress}</p>
                <p>📞 {selectedLocation.phone}</p>
              </div>
              <Link
                href={selectedLocation.menuRoute}
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary"
                style={{ width: '100%', padding: '10px 14px', fontSize: '0.86rem', marginTop: '6px' }}
              >
                Order from {selectedLocation.shortName} →
              </Link>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
