import { motion } from 'motion/react';
import { guarantees } from '../data/guarantees';
import { useLanguage } from '../context/LanguageContext';

const protocolColors = ['#00A7C4', '#2563EB', '#0F9F8F', '#7C3AED', '#F59E0B', '#EF4444', '#8B5CF6', '#14B8A6', '#6366F1'];

export default function TrustProtocol() {
  const { t, lang } = useLanguage();

  return (
    <div className="space-y-4">
      {guarantees.map((g, i) => {
        const color = protocolColors[i % protocolColors.length];
        return (
          <motion.div
            key={g.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            className="glass-card overflow-hidden glass-card-hover group"
          >
            <div className="flex items-stretch">
              {/* Protocol number */}
              <div
                className="hidden md:flex w-20 shrink-0 items-center justify-center border-r border-cool-silver/40 transition-colors"
                style={{ background: `${color}05` }}
              >
                <div className="text-center">
                  <p className="text-xl font-bold" style={{ color }}>{t('trust.protocol')}</p>
                  <p className="text-3xl font-black" style={{ color }}>{String(g.id).padStart(2, '0')}</p>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-5">
                <div className="flex items-start gap-3">
                  <div className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white shrink-0" style={{ background: color }}>
                    {g.id}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-carbon-navy">{lang === 'en' ? g.titleEn : g.titleZh}</h3>
                    <div className="mt-3 flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: color }} />
                      <p className="text-xs text-graphite/70 leading-relaxed">{lang === 'en' ? g.commitmentEn : g.commitmentZh}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right accent */}
              <div className="w-1 shrink-0 rounded-r-[22px]" style={{ background: `linear-gradient(180deg, ${color}, ${color}40)` }} />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
