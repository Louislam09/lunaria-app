'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';
import { Shield, Lock, Database, Eye, CheckCircle } from 'lucide-react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Privacy() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-primary-50 via-pink-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-500 rounded-3xl mb-6 shadow-lg">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
            {t.privacy.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.privacy.subtitle}
          </p>
        </motion.div>

        {/* Privacy Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {t.privacy.points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-primary-100"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <p className="text-gray-700 leading-relaxed">{point}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Privacy Architecture Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-primary-200"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {/* Local Storage */}
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-2xl mx-auto">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display font-semibold text-gray-900">
                {t.privacy.points[0].split(' ')[0]} {/* "Datos" or "Data" */}
              </h3>
              <p className="text-gray-600 text-sm">
                {t.privacy.points[0]}
              </p>
            </div>

            {/* Offline First */}
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-2xl mx-auto">
                <Lock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display font-semibold text-gray-900">
                {t.privacy.points[1].split(' ')[0]} {/* "Funciona" or "Works" */}
              </h3>
              <p className="text-gray-600 text-sm">
                {t.privacy.points[1]}
              </p>
            </div>

            {/* User Control */}
            <div className="space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-500 rounded-2xl mx-auto">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-display font-semibold text-gray-900">
                {t.privacy.points[2].split(' ')[0]} {/* "Sincronización" or "Optional" */}
              </h3>
              <p className="text-gray-600 text-sm">
                {t.privacy.points[2]}
              </p>
            </div>
          </div>

          {/* Additional info */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{t.privacy.points[3]}</p>
                  <p className="text-sm text-gray-600">{t.privacy.points[4]}</p>
                </div>
              </div>
              <a
                href="/privacy-policy"
                className="text-primary-600 hover:text-primary-700 font-semibold underline underline-offset-4"
              >
                {t.footer.privacyPolicy} →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
