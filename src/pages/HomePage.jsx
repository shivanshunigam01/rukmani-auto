import HeroSlider from '../components/HeroSlider.jsx';
import ProductsSlider from '../components/ProductsSlider.jsx';
import AboutSection from '../components/AboutSection.jsx';
import LegacySection from '../components/LegacySection.jsx';
import ExpertiseSection from '../components/ExpertiseSection.jsx';
import SpotlightSection from '../components/SpotlightSection.jsx';
import CareerCta from '../components/CareerCta.jsx';

/** Home sections only; chrome comes from `SiteLayout`. */
export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <ProductsSlider />
      <AboutSection />
      <LegacySection />
      <ExpertiseSection />
      <SpotlightSection />
      <CareerCta />
    </>
  );
}
