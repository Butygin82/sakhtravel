'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Section {
  id: string;
  label: string;
  shortLabel?: string;
}

interface TourProgressIndicatorProps {
  sections: Section[];
}

export default function TourProgressIndicator({ sections }: TourProgressIndicatorProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = Math.min((scrollTop / docHeight) * 100, 100);
    setScrollProgress(progress);

    // Show after scrolling past hero (300px)
    setIsVisible(scrollTop > 300);

    // Determine active section
    let currentSection = 0;
    sections.forEach((section, index) => {
      const element = document.getElementById(section.id);
      if (element) {
        const rect = element.getBoundingClientRect();
        // Section is active if its top is above 40% of viewport
        if (rect.top < window.innerHeight * 0.4) {
          currentSection = index;
        }
      }
    });
    setActiveSection(currentSection);
  }, [sections]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top Progress Bar - visible on all devices */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[60px] md:top-[72px] left-0 right-0 z-40 h-[3px] bg-stone-200/80"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#D4AF37] to-[#B89968]"
              style={{ width: `${scrollProgress}%` }}
              transition={{ duration: 0.1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Navigation Dots - hidden on mobile */}
      <AnimatePresence>
        {isVisible && (
          <motion.nav
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed right-4 lg:right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-3"
            aria-label="Навигация по странице"
          >
            {/* Section counter */}
            <div className="text-xs text-stone-400 font-medium mb-2 mr-1">
              {activeSection + 1}/{sections.length}
            </div>

            {sections.map((section, index) => (
              <div
                key={section.id}
                className="flex items-center gap-2 group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Label tooltip */}
                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.span
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.15 }}
                      className="text-sm font-medium text-stone-600 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap"
                    >
                      {section.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Dot button */}
                <button
                  onClick={() => scrollToSection(section.id)}
                  className={`relative w-3 h-3 rounded-full transition-all duration-200 ${
                    index === activeSection
                      ? 'bg-[#D4AF37] scale-125 shadow-md shadow-[#D4AF37]/30'
                      : index < activeSection
                        ? 'bg-[#B89968]/60 hover:bg-[#B89968]'
                        : 'bg-stone-300 hover:bg-stone-400'
                  }`}
                  aria-label={`Перейти к секции: ${section.label}`}
                  aria-current={index === activeSection ? 'true' : undefined}
                >
                  {/* Active indicator ring */}
                  {index === activeSection && (
                    <motion.span
                      layoutId="activeRing"
                      className="absolute inset-[-3px] rounded-full border-2 border-[#D4AF37]/40"
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </button>
              </div>
            ))}

            {/* Progress percentage */}
            <div className="text-[10px] text-stone-400 mt-2 mr-0.5 tabular-nums">
              {Math.round(scrollProgress)}%
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
