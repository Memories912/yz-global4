import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const riskKeys = [
  'riskDashboard.item1',
  'riskDashboard.item2',
  'riskDashboard.item3',
  'riskDashboard.item4',
  'riskDashboard.item5',
  'riskDashboard.item6',
  'riskDashboard.item7',
];

export default function RiskDashboard() {
  const { t } = useLanguage();

  return (
    <div className="glass-card p-6 mb-12">
      <p className="text-xs font-semibold text-carbon-navy mb-4">{t('riskDashboard.title')}</p>
      <div className="flex flex-wrap gap-2">
        {riskKeys.map((key, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            className="px-3.5 py-2 rounded-xl bg-white border border-cool-silver/60 flex items-center gap-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-teal" />
            <span className="text-xs font-medium text-carbon-navy">{t(key)}</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-teal/10 text-emerald-teal font-medium">{t('riskDashboard.managed')}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
