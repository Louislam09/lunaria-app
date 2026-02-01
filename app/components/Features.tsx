'use client';

import { useLanguage } from '@/lib/LanguageContext';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Target, Heart, User, Cloud, Activity } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const icons = [Calendar, Target, Heart, User, Cloud, Activity];

export default function Features() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            {t.features.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-pink-400 mx-auto rounded-full"></div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.features.items.map((feature, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-primary-50 to-pink-50 rounded-3xl p-8 h-full border border-primary-100 hover:border-primary-300 transition-all hover:shadow-xl">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-primary-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-display font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Showcase with Screenshots */}
        <div className="mt-20 space-y-20">
          {/* Feature 1: Calendar */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div className="order-2 lg:order-1">
              <div className="relative w-full max-w-sm mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-pink-400 rounded-3xl blur-2xl opacity-20"></div>
                <div className="relative bg-white rounded-3xl p-4 shadow-2xl">
                  <Image
                    src={`/store-images/${language}/3.png`}
                    alt="Calendar Feature"
                    width={400}
                    height={800}
                    className="w-full rounded-2xl"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-block bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                {t.features.items[0].title}
              </div>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                {language === 'es'
                  ? 'Planifica con confianza. Visualiza tu período, ovulación y días fértiles de un vistazo.'
                  : 'Plan with confidence. Visualize your period, ovulation and fertile days at a glance.'}
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t.features.items[0].description}
              </p>
            </div>
          </motion.div>

          {/* Feature 2: Daily Log */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <div className="inline-block bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                {t.features.items[2].title}
              </div>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
                {language === 'es'
                  ? 'Escucha lo que sientes. Un diario personal para tu salud.'
                  : 'Listen to what you feel. A personal diary for your health.'}
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t.features.items[2].description}
              </p>
            </div>
            <div>
              <div className="relative w-full max-w-sm mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-primary-400 rounded-3xl blur-2xl opacity-20"></div>
                <div className="relative bg-white rounded-3xl p-4 shadow-2xl">
                  <Image
                    src={`/store-images/${language}/4.png`}
                    alt="Daily Log Feature"
                    width={400}
                    height={800}
                    className="w-full rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
