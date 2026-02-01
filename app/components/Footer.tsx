'use client';

import { useLanguage } from '@/lib/LanguageContext';
import Image from 'next/image';
import { Mail, Shield } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/icon.png"
                alt="Lunaria"
                width={48}
                height={48}
                className="rounded-xl"
              />
              <span className="text-2xl font-display font-bold">Lunaria</span>
            </div>
            <p className="text-gray-400 text-sm">
              {t.hero.subtitle}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              {t.footer.support}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/privacy-policy"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Shield className="w-4 h-4" />
                  {t.footer.privacyPolicy}
                </a>
              </li>
              <li>
                <a
                  href="mailto:lunaria.support@luismartinez.site"
                  className="text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  lunaria.support@luismartinez.site
                </a>
              </li>
            </ul>
          </div>

          {/* Download */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">
              {t.hero.downloadOn}
            </h3>
            <a
              href="https://play.google.com/store/apps/details?id=com.louislam09.lunaria&utm_source=landing&utm_medium=web&utm_campaign=footer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <div className="bg-white text-black px-6 py-3 rounded-xl font-semibold flex items-center gap-3 hover:bg-gray-100 transition-colors">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs opacity-70">{t.hero.downloadOn}</div>
                  <div className="text-sm font-bold">Google Play</div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              {t.footer.copyright}
            </p>
            <p className="text-gray-400 text-sm">
              {t.footer.madeWith}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
