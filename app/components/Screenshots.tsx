'use client';

import { useLanguage } from '@/lib/LanguageContext';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Screenshots() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const screenshots = [
    { id: 1, name: 'Onboarding' },
    { id: 2, name: 'Dashboard' },
    { id: 3, name: 'Calendar' },
    { id: 4, name: 'Daily Log' },
    { id: 5, name: 'Predictions' },
    { id: 6, name: 'Settings' },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % screenshots.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const scrollDesktop = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollAmount = 320; // card width (w-80) + gap (gap-6 = 24px)
    container.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section ref={ref} className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            {t.screenshots.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.screenshots.subtitle}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-pink-400 mx-auto rounded-full mt-6"></div>
        </motion.div>

        {/* Mobile Carousel */}
        <div className="lg:hidden relative">
          <div className="relative w-full max-w-sm mx-auto">
            {/* Main screenshot */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white rounded-3xl p-4 shadow-2xl"
            >
              <Image
                src={`/store-images/${language}/${screenshots[currentIndex].id}.png`}
                alt={screenshots[currentIndex].name}
                width={400}
                height={800}
                className="w-full rounded-2xl"
              />
            </motion.div>

            {/* Navigation buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors"
              aria-label="Previous screenshot"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors"
              aria-label="Next screenshot"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {screenshots.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${index === currentIndex
                    ? 'bg-primary-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  aria-label={`Go to screenshot ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Navigation arrows */}
            <button
              onClick={() => scrollDesktop('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-4 shadow-xl hover:bg-gray-50 hover:shadow-2xl transition-all border border-gray-100"
              aria-label={language === 'es' ? 'Anterior' : 'Previous'}
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <button
              onClick={() => scrollDesktop('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-4 shadow-xl hover:bg-gray-50 hover:shadow-2xl transition-all border border-gray-100"
              aria-label={language === 'es' ? 'Siguiente' : 'Next'}
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>

            {/* Scrollable container */}
            <div
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory scroll-smooth"
            >
              {screenshots.map((screenshot, index) => (
                <motion.div
                  key={screenshot.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex-shrink-0 w-80 snap-center"
                >
                  <div className="relative group">
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-pink-400 rounded-3xl blur-2xl opacity-0 group-hover:opacity-30 transition-opacity"></div>

                    {/* Screenshot card */}
                    <div className="relative bg-white rounded-3xl p-4 shadow-xl hover:shadow-2xl transition-shadow">
                      <Image
                        src={`/store-images/${language}/${screenshot.id}.png`}
                        alt={screenshot.name}
                        width={400}
                        height={800}
                        className="w-full rounded-2xl"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Gradient overlays for scroll indication */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
          </div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="text-center mt-8"
          >
            <p className="text-gray-500 text-sm">
              {language === 'es' ? 'Usa las flechas o arrastra para ver más' : 'Use arrows or drag to see more'}
            </p>
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
