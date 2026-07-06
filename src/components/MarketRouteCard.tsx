import { motion } from 'motion/react';
import type { MarketItem } from '../data/markets';
import { useLanguage } from '../context/LanguageContext';

export default function MarketRouteCard({ market, index }: { market: MarketItem; index: number }) {
  const { t, lang } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="glass-card overflow-hidden glass-card-hover group"
    >
      {/* Route header */}
      <div className="px-6 py-4 border-b border-cool-silver/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full" style={{ background: market.routeColor }} />
          <div>
            <h3 className="text-lg font-bold text-carbon-navy">{lang === 'en' ? market.marketEn : market.marketZh}</h3>
          </div>
        </div>
      </div>

      {/* Route path */}
      <div className="px-6 py-3 flex items-center gap-3 bg-mist-blue/30 border-b border-cool-silver/40">
        <span className="text-xs font-medium text-carbon-navy">{market.from}</span>
        <motion.div
          animate={{ x: [0, 3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={market.routeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.div>
        <span className="text-xs font-semibold" style={{ color: market.routeColor }}>{lang === 'en' ? market.marketEn : market.marketZh}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        {/* Concerns */}
        <div className="p-5 border-r border-cool-silver/40">
          <p className="text-xs font-semibold text-red-400 mb-3 uppercase tracking-wider">{t('market.concerns')}</p>
          <ul className="space-y-1.5">
            {market.concerns.map((c, j) => (
              <li key={j} className="flex items-start gap-2 text-xs text-graphite/70">
                <div className="w-1 h-1 rounded-full mt-1.5 shrink-0 bg-red-300" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div className="p-5">
          <p className="text-xs font-semibold text-arctic-cyan mb-3 uppercase tracking-wider">{t('market.support')}</p>
          <ul className="space-y-1.5">
            {market.support.map((s, j) => (
              <li key={j} className="flex items-start gap-2 text-xs text-carbon-navy/70">
                <span className="text-emerald-teal mt-0.5">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-mist-blue/20 flex flex-wrap items-center gap-3 border-t border-cool-silver/40">
        <span className="text-[10px] font-semibold text-carbon-navy">{t('market.certification')}</span>
        <span className="text-[10px] text-signal-blue font-medium">{market.certification}</span>
        <div className="flex-1" />
        {market.services.map((s, j) => (
          <span key={j} className="text-[9px] px-2 py-0.5 rounded-full bg-white border border-cool-silver/50 text-graphite/60">{s}</span>
        ))}
      </div>
    </motion.div>
  );
}
