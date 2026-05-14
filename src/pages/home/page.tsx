import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PortfolioSection from './components/PortfolioSection';
import BeerMaxxSection from './components/BeerMaxxSection';
import SolutionsSection from './components/SolutionsSection';
import EcommerceSection from './components/EcommerceSection';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PortfolioSection />
      <BeerMaxxSection />
      <SolutionsSection />
      <EcommerceSection />
      <Footer />
    </main>
  );
}