import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface AboutSectionProps {
  onReadMoreClick?: () => void;
}

export default function AboutSection({ onReadMoreClick }: AboutSectionProps) {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-28 bg-white overflow-hidden scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Header and Description */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111c24] tracking-tight">
            About Us
          </h2>
          
          <div className="mt-8 text-sm sm:text-base md:text-lg text-slate-500 font-sans leading-relaxed max-w-3xl mx-auto space-y-4 font-normal">
            <p className="leading-relaxed">
              The digital divide is not just a technology gap. It is an opportunity gap. Right now, in classrooms across Uganda and Zimbabwe, Children sit shoulder to shoulder in overcrowded rooms with no access to a single computer, no library, and no internet connection.
            </p>
            <p className="leading-relaxed">
              The consequences ripple across generations: poverty deepens, inequality widens,
            </p>
            <p className="leading-relaxed">
              in sub-Saharan Africa. But it does not have to stay that way.
            </p>
          </div>

          {/* Read More button precisely mirroring screenshot */}
          <div className="mt-8 flex flex-col items-center">
            <button
              onClick={() => {
                if (onReadMoreClick) {
                  onReadMoreClick();
                } else {
                  setShowMore(!showMore);
                }
              }}
              className="px-6 py-3 bg-[#f15a24] hover:bg-[#e04f1c] active:scale-95 text-white rounded-2xl font-sans text-sm font-bold flex items-center gap-2.5 transition-all cursor-pointer shadow-md shadow-orange-500/10"
            >
              <span>Read More</span>
              <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#f15a24]">
                <ArrowRight size={12} className={`stroke-[3] transition-transform duration-300 ${showMore ? 'rotate-90' : ''}`} />
              </div>
            </button>

            {/* Expandable Info precisely hidden until clicked */}
            <AnimatePresence>
              {showMore && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden w-full max-w-2xl text-left bg-slate-50 border border-slate-100 rounded-2xl p-6 sm:p-8 mt-8 shadow-xs"
                >
                  <h4 className="font-display font-extrabold text-[#111c24] text-lg flex items-center gap-1.5">
                    Our Global Commitment & Progress
                  </h4>
                  <div className="mt-4 space-y-4 text-sm text-slate-600 font-sans leading-relaxed font-medium">
                    <p>
                      The LeNoir Foundation was established to directly empower local community schools with resources and physical workspaces. We build sustainable computer libraries and provide real mechanical keyboards to jumpstart computer literacy.
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <li className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>Interactive self-paced offline labs</span>
                      </li>
                      <li className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>Empowerment through typing and programming</span>
                      </li>
                      <li className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>High-efficiency solar classrooms</span>
                      </li>
                      <li className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>Global mentorship matching</span>
                      </li>
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Stats Grid mimicking the screenshot card heights, spacing, shadows, and content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-6xl mx-auto items-stretch mt-12 md:pb-12">
          
          {/* Card 1: Left Card */}
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className="bg-white border border-slate-300 rounded-[2rem] p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-none min-h-[360px] md:min-h-[380px]"
          >
            <span className="block font-display text-4xl sm:text-5xl font-black text-[#112335] tracking-tight mb-6">
              15,000+
            </span>
            <p className="text-slate-800 text-[13px] sm:text-sm font-sans leading-relaxed max-w-[280px] font-medium">
              Thousands of students from diverse backgrounds are empowered with essential digital skills through our intensive training programs designed for the modern global economy.
            </p>
          </motion.div>

          {/* Card 2: Center Card (Orange) */}
          <motion.div
            whileHover={{ y: 19 }} // slightly adjusted hover offset since translate-y-6 is already applied
            transition={{ duration: 0.2 }}
            className="bg-[#f15a24] text-white rounded-[2rem] p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-[0_12px_36px_rgba(241,90,36,0.22)] min-h-[360px] md:min-h-[380px] transform md:translate-y-6 overflow-hidden"
          >
            <span className="block font-display text-4xl sm:text-5xl font-black text-white tracking-tight mb-6 relative z-10">
              25+
            </span>
            <p className="text-white text-[13px] sm:text-sm font-sans leading-relaxed max-w-[280px] relative z-10 font-medium">
              Sustainable tech hubs established in rural areas provide consistent community access to tools, bridging the digital divide for youth in marginalized and remote locations.
            </p>
          </motion.div>

          {/* Card 3: Right Card */}
          <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className="bg-white border border-slate-300 rounded-[2rem] p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-none min-h-[360px] md:min-h-[380px]"
          >
            <span className="block font-display text-4xl sm:text-5xl font-black text-[#112335] tracking-tight mb-6">
              95%
            </span>
            <p className="text-slate-800 text-[13px] sm:text-sm font-sans leading-relaxed max-w-[280px] font-medium">
              Our structured curriculum ensures high rates of program completion and career placement, transforming basic digital literacy into tangible long-term professional success.
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
