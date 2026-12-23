import React from 'react';
import { LocationsSelectorSection } from '@/components/LocationsSelectorSection';

export const metadata = {
  title: 'Kitchen Locations | Tiffin Wales Cambridge & Chelmsford, MA',
  description:
    'Choose your nearest Tiffin Wales kitchen in Cambridge or Chelmsford, MA. Each kitchen has its own fresh menu, pickup counter, and 15-mile delivery radius.',
};

export default function LocationsPage() {
  return (
    <div style={{ minHeight: '70vh', background: '#fffaf5' }}>
      <LocationsSelectorSection />
    </div>
  );
}
