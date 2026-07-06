import { motion } from 'motion/react';
import { Globe, MapPin, Ship } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const markets = [
  {
    icon: MapPin,
    en: 'Korea Market',
    zh: '韩国市场',
    items: ['KC certification, battery compliance', 'Fast response and after-sales coordination'],
    color: '#00A7C4',
  },
  {
    icon: Globe,
    en: 'Japan Market',
    zh: '日本市场',
    items: ['PSE, METI, UN38.3, packaging details', 'Quality stability and delivery accuracy'],
    color: '#2563EB',
  },
  {
    icon: Ship,
    en: 'Global Importers',
    zh: '全球进口商',
    items: ['Supplier verification, OEM/ODM', 'Inspection, warehousing, international shipping'],
    color: '#0F9F8F',
  },
];

export default function MarketFocus() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-widest text-arctic-cyan uppercase">{t('marketFocus.label')}</p>
          <h2 className="text-3xl font-bold text-carbon-navy mt-1">{t('marketFocus.title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {markets.map((m, i) => (
            <motion.div
              key={m.en}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="glass-card p-6 glass-card-hover group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors"
                style={{ background: `${m.color}15` }}
              >
                <m.icon size={24} style={{ color: m.color }} />
              </div>
              <h3 className="text-lg font-bold text-carbon-navy">{lang === 'en' ? m.en : m.zh}</h3>
              <ul className="space-y-2 mt-3">
                {m.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs text-graphite/70">
                    <div className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: m.color }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
