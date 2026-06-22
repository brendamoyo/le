import React, { useState } from 'react';
import { motion } from 'motion/react';

export default function ImpactSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const cards = [
    {
      title: 'Library & E-Lab Builds',
      description: "We don't just donate equipment, we build the rooms to house it. Each LeNoir E-Lab is a complete, digital learning environment including power, structured cabling, and community governance frameworks.",
      btnText: 'EXPLORE OUR PROJECTS',
      image: '/assets/images/hero_background_1781532776444.jpg', // Group of students in front of LeNoir Library
    },
    {
      title: 'Digital Champions',
      description: 'Technology without training is just hardware. Our Digital Champions programme embeds local educators with intensive digital literacy training, turning community member members into ongoing technology instructors. We build capability.',
      btnText: 'MEET THE CHAMPIONS',
      image: '/assets/images/digital_literacy_1781532795243.jpg', // Children looking at laptop over the shoulder
    },
    {
      title: 'IT Equipment Donations',
      description: 'We partner with UK corporations, councils, and universities to responsibly collect and redeploy end-of-life IT equipment. Laptops, desktops, and tablets are wiped, loaded with educational software, and distributed safely.',
      btnText: 'DONATE IT EQUIPMENT',
      image: '/assets/images/coding_for_kids_1781532812034.jpg', // Classroom desks/tablets study
    },
  ];

  return (
    <section id="impact" className="py-20 sm:py-28 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title and Intro Paragraph Precisely Copied */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111c24] tracking-tight">
            Our Impact
          </h2>
          <p className="mt-6 text-sm sm:text-base md:text-lg text-slate-500 font-sans leading-relaxed max-w-3xl mx-auto font-normal">
            We do not just deliver technology, we build sustainable systems that empower communities for the future. From digital infrastructure to training and mentorship, At Lenoir Foundation, we turn access to technology into transformation.
          </p>
        </div>

        {/* 3 Column Impact Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="bg-white border border-slate-200/85 rounded-[2.5rem] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Section */}
              <div className="h-56 relative overflow-hidden select-none">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Body Group */}
              <div className="p-8 sm:p-10 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#111c24]">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-xs sm:text-sm text-slate-500 font-sans leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Card Button */}
                <div className="mt-8 pt-6">
                  <a
                    href="#contact"
                    className="inline-block px-6 py-3 bg-[#f15a24] hover:bg-[#e04f1c] text-white font-bold text-[11px] sm:text-xs tracking-wider rounded-2xl transition-all font-sans uppercase hover:shadow-md cursor-pointer"
                  >
                    {card.btnText}
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Beautiful Long Rounded active slide marker indicators at bottom */}
        <div className="mt-16 flex justify-center items-center gap-1.5 select-none">
          <span className="w-10 h-1.5 bg-[#f15a24] rounded-full inline-block" />
          <span className="w-2.5 h-1.5 bg-slate-200 rounded-full inline-block" />
          <span className="w-2.5 h-1.5 bg-slate-200 rounded-full inline-block" />
          <span className="w-2.5 h-1.5 bg-slate-200 rounded-full inline-block" />
        </div>

      </div>
    </section>
  );
}
