import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function HomeCTA() {
  const { t } = useLanguage();

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-card p-10 md:p-14 text-center relative overflow-hidden">
          {/* Background decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-arctic-cyan/3 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-signal-blue/3 rounded-full blur-3xl" />

          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-carbon-navy">{t('cta.title')}</h2>
            <p className="text-sm text-graphite/60 mt-4 max-w-lg mx-auto leading-relaxed">
              {t('cta.desc')}
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-8 px-7 py-3 rounded-full bg-deep-ocean text-white font-medium text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-deep-ocean/20"
            >
              {t('cta.btn')}
              <ArrowRight size={16} />
            </Link>

            <div className="flex flex-wrap justify-center gap-4 mt-8 text-xs text-graphite/50">
              <span className="px-3 py-1 rounded-full bg-white/60 border border-cool-silver/60">{t('cta.whatsapp')}</span>
              <span className="px-3 py-1 rounded-full bg-white/60 border border-cool-silver/60">{t('cta.wechat')}</span>
              <span className="px-3 py-1 rounded-full bg-white/60 border border-cool-silver/60">{t('cta.kakao')}</span>
              <span className="px-3 py-1 rounded-full bg-white/60 border border-cool-silver/60">{t('cta.email')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
