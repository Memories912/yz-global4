import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function PageShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  const { t } = useLanguage();

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 bg-grid pointer-events-none" />
      <div className="fixed inset-0 bg-glow-blue pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-semibold tracking-widest text-arctic-cyan uppercase">{t('pageShell.page')}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-carbon-navy mt-2 leading-tight">
            {title}
          </h1>
          <p className="text-sm text-graphite/50 mt-2">{subtitle}</p>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-px bg-gradient-to-r from-transparent via-arctic-cyan/30 to-transparent mb-12 origin-center"
        />

        {children}
      </div>
    </div>
  );
}
