import React from 'react';
import { getProductsByLocation } from '@/lib/api';
import { ChelmsfordStorefront } from '@/components/ChelmsfordStorefront';

export const metadata = {
  title: 'Chelmsford, MA Kitchen — Pure Veg Tiffins & Street Food | Tiffin Wales',
  description:
    'Order fresh daily Veg Tiffins, Weekly 5-Tiffin Subscriptions ($70), Butter Vada Pav, Dabeli, Bhaji Pav, Chole Bhature & Grilled Sandwiches from 90 Drum Hill Rd, Chelmsford, MA.',
};

export const revalidate = 60;

export default async function ChelmsfordPage() {
  const chelmsfordProducts = await getProductsByLocation('chelmsford');
  return <ChelmsfordStorefront products={chelmsfordProducts} />;
}
