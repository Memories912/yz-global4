import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AlertTriangle, MessageCircle, ShieldQuestion, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const risks: { icon: LucideIcon; key: string; color: string }[] = [
  { icon: AlertTriangle, key: 'risk.item1', color: '#EF4444' },
  { icon: MessageCircle, key: 'risk.item2', color: '#F59E0B' },
  { icon: ShieldQuestion, key: 'risk.item3', color: '#F97316' },
  { icon: Truck, key: 'risk.item4', color: '#8B5CF6' },
];

export default function RiskPreview() {
  const { t } = useLanguage();

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-semibold tracking-widest text-arctic-cyan uppercase">{t('risk.label')}</p>
            <h2 className="text-3xl font-bold text-carbon-navy mt-1">{t('risk.title')}</h2>
            <p className="text-sm text-graphite/60 mt-4 leading-relaxed">
              {t('risk.desc')}
            </p>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full bg-deep-ocean text-white text-sm font-medium hover:-translate-y-0.5 transition-all duration-300"
            >
              {t('risk.cta')}
            </Link>
          </motion.div>

          {/* Right: risk cards */}
          <div className="space-y-3">
            {risks.map((risk, i) => (
              <motion.div
                key={risk.key}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="glass-card p-4 flex items-center gap-4 group hover:border-arctic-cyan/30 transition-colors cursor-default"
              >
                <div
                  className="p-2.5 rounded-xl shrink-0"
                  style={{ background: `${risk.color}10` }}
                >
                  <risk.icon size={20} style={{ color: risk.color }} />
                </div>
                <div>
                  <p className="text-sm font-medium text-carbon-navy">{t(risk.key)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
