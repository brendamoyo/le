import React from 'react';
import { motion } from 'motion/react';

export default function NewsHero() {
  const heroImage = '/assets/images/hero_background_1781532776444.jpg';

  return (
    <section className="relative min-h-[50vh] sm:min-h-[55vh] flex items-center justify-center bg-[#070f16] overflow-hidden pt-24 sm:pt-28">
      
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img
          src={heroImage}
          alt="Our Latest News and Blogs LeNoir Foundation"
          className="w-full h-full object-cover object-center scale-100 opacity-40 brightness-75"
          referrerPolicy="no-referrer"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/55" />
      </div>

      {/* Hero Content Block */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-12 sm:py-16">
        
        {/* Main Header exactly matching the visual layout of the screenshot */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight max-w-4xl mx-auto drop-shadow-sm"
        >
          Our Latest News and Blogs
        </motion.h1>

        {/* Optional small accent ribbon under header if requested later, keeping it pristine for now */}
      </div>
      
    </section>
  );
}
