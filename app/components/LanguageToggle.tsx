'use client';

import { useLanguage } from '@/lib/LanguageContext';
import { motion } from 'framer-motion';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-primary-200">
      <button
        onClick={() => setLanguage('es')}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${language === 'es'
            ? 'text-white'
            : 'text-gray-600 hover:text-primary-600'
          }`}
      >
        {language === 'es' && (
          <motion.div
            layoutId="language-indicator"
            className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-500 rounded-full"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
          />
        )}
        <span className="relative z-10">ES</span>
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${language === 'en'
            ? 'text-white'
            : 'text-gray-600 hover:text-primary-600'
          }`}
      >
        {language === 'en' && (
          <motion.div
            layoutId="language-indicator"
            className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-500 rounded-full"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
          />
        )}
        <span className="relative z-10">EN</span>
      </button>
    </div>
  );
}
