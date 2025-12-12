import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '@/components/Layout/Header';
import Hero from '@/components/Hero/Hero';
import LoadingSpinner from '@/components/Common/LoadingSpinner';

// Lazy load non-critical sections for performance
const Services = lazy(() => import('@/components/Services/Services'));
const HowItWorks = lazy(() => import('@/components/HowItWorks/HowItWorks'));
const MovingTimeline = lazy(() => import('@/components/MovingTimeline/MovingTimeline'));
const CostCalculator = lazy(() => import('@/components/CostCalculator/CostCalculator'));
const Cities = lazy(() => import('@/components/Cities/Cities'));
const ComparePartners = lazy(() => import('@/components/ComparePartners/ComparePartners'));
const Testimonials = lazy(() => import('@/components/Testimonials/Testimonials'));
const FAQ = lazy(() => import('@/components/FAQ/FAQ'));
const Contact = lazy(() => import('@/components/Contact/Contact'));
const Footer = lazy(() => import('@/components/Layout/Footer'));

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Skip link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      <Header />
      
      <main id="main-content">
        <Hero />
        
        <Suspense fallback={<LoadingSpinner />}>
          <Services />
          <HowItWorks />
          <MovingTimeline />
          <CostCalculator />
          <Cities />
          <ComparePartners />
          <Testimonials />
          <FAQ />
          <Contact />
        </Suspense>
      </main>
      
      <Suspense fallback={<LoadingSpinner />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;