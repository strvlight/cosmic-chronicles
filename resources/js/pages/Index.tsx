import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import StarField from '@/components/StarField';
import HeroSection from '@/components/HeroSection';
import FeaturedSection from '@/components/FeaturedSection';
import FeaturesSection from '@/components/FeaturesSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Cosmic Explorer - A Journey Through the Cosmos</title>
        <meta name="description" content="Explore the wonders of our universe through stunning astronomical imagery from NASA. Save your favorite discoveries and create your personal cosmic collection." />
      </Helmet>

      <div className="min-h-screen cosmic-bg">
        <StarField />
        <Navbar />
        
        <main className="relative z-10">
          <HeroSection />
          <FeaturedSection />
          <FeaturesSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Index;
