import { HeroSection } from '@/components/HeroSection';
import { HowItWorks } from '@/components/HowItWorks';
import { ExtraDelightsSection } from '@/components/ExtraDelightsSection';
import { HomeKitchenGallery } from '@/components/HomeKitchenGallery';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { WeeklyMenuSection } from '@/components/WeeklyMenuSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ServiceAreasSection } from '@/components/ServiceAreasSection';

export const metadata = {
  title: 'Home | Tiffin Wales — Fresh Homemade Indian Tiffin Service',
  description:
    'Fresh homemade Indian tiffin meals, daily thalis, meal plans, and street food delivered across Cambridge, Boston, and Chelmsford, MA.',
};

export default function KitchenHomePage() {
  return (
    <>
      {/* 1. Hero Banner with delivery checker & customer trust badges */}
      <HeroSection />

      {/* 2. How TiffinWales Works (4-Step Process) */}
      <HowItWorks />

      {/* 3. Extra Delights (Perfect Add-Ons for Every Meal) */}
      <ExtraDelightsSection />

      {/* 4. A Glimpse of Our Home Kitchen Gallery */}
      <HomeKitchenGallery />

      {/* 5. Why TiffinWales ?? */}
      <WhyChooseUs />

      {/* 6. Explore Our Daily Menus (4-Week Rotation for Cambridge) */}
      <WeeklyMenuSection />

      {/* 7. What Community Says (Customer Testimonials) */}
      <TestimonialsSection />

      {/* 8. Service Areas & Delivery Coverage */}
      <ServiceAreasSection />
    </>
  );
}
