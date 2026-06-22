import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/home/HeroSection';
import AboutSection from './components/home/AboutSection';
import ImpactSection from './components/home/ImpactSection';
import TestimonialsSection from './components/home/TestimonialsSection';
import FlagshipSection from './components/home/FlagshipSection';
import BlogsSection from './components/home/BlogsSection';
import ContactSection from './components/contact/ContactSection';
import AboutUsHero from './components/about/AboutUsHero';
import AboutUsStory from './components/about/AboutUsStory';
import AboutUsBento from './components/about/AboutUsBento';
import AboutUsImpact from './components/about/AboutUsImpact';
import AboutUsTeam from './components/about/AboutUsTeam';
import NewsHero from './components/news/NewsHero';
import NewsGrid from './components/news/NewsGrid';
import ContactHero from './components/contact/ContactHero';
import ContactDetails from './components/contact/ContactDetails';
import ContactMap from './components/contact/ContactMap';
import DonationPage from './components/donation/DonationPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'about' | 'news' | 'contact' | 'donate'>('landing');

  // Scroll to absolute top on page navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleDonateRedirect = () => {
    setCurrentPage('donate');
  };

  return (
    <div id="root-viewport" className="min-h-screen bg-white text-slate-850 font-sans selection:bg-orange-500 selection:text-white flex flex-col justify-between">
      {/* Header bar navigations with routing callbacks */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main Container Sections scrollable flow */}
      <main className="flex-grow pt-16 sm:pt-20">
        {currentPage === 'landing' ? (
          <>
            <HeroSection onDonateClick={handleDonateRedirect} />
            <AboutSection onReadMoreClick={() => setCurrentPage('about')} />
            <ImpactSection />
            <TestimonialsSection />
            <FlagshipSection />
            <BlogsSection onPostClick={() => setCurrentPage('news')} />
            <ContactSection onNavigateToContact={() => setCurrentPage('contact')} />
          </>
        ) : currentPage === 'about' ? (
          <>
            <AboutUsHero onDonateClick={handleDonateRedirect} />
            <AboutUsStory />
            <AboutUsBento />
            <AboutUsImpact />
            <AboutUsTeam />
            <ContactSection onNavigateToContact={() => setCurrentPage('contact')} />
          </>
        ) : currentPage === 'news' ? (
          <>
            <NewsHero />
            <NewsGrid />
          </>
        ) : currentPage === 'contact' ? (
          <>
            <ContactHero onDonateClick={handleDonateRedirect} />
            <ContactDetails />
            <ContactMap />
          </>
        ) : (
          <DonationPage />
        )}
      </main>

      {/* Bottom informational footers with routing callbacks */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
