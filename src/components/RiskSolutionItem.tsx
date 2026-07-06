import { motion } from 'motion/react';
import type { SolutionItem } from '../data/solutions';
import { useLanguage } from '../context/LanguageContext';

const statusColors = ['#00A7C4', '#2563EB', '#0F9F8F', '#7C3AED', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#6366F1', '#E11D48', '#0891B2', '#D946EF', '#059669'];

export default function RiskSolutionItem({ item, index }: { item: SolutionItem; index: number }) {
  const { t, lang } = useLanguage();
  const color = statusColors[index % statusColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="glass-card overflow-hidden group relative"
    >
      {/* Header */}
      <div
        className="px-5 md:px-6 py-3 flex items-center justify-between border-b border-cool-silver/40"
        style={{ background: `${color}08` }}
      >
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold" style={{ color }}>{String(item.id).padStart(2, '0')}</span>
          <div>
            <h3 className="text-sm font-bold text-carbon-navy">{lang === 'en' ? item.titleEn : item.titleZh}</h3>
          </div>
        </div>
        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
      </div>

      {/* Desktop: side-by-side with arrow between */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-0 relative">
        {/* Pain Point Side */}
        <div className="p-6 border-r border-cool-silver/20" style={{ background: 'rgba(239, 68, 68, 0.03)' }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">{t('solution.painPoint')}</span>
          </div>
          <p className="text-sm text-graphite/70 mb-2">{lang === 'en' ? item.painPoint.en : item.painPoint.zh}</p>
          <ul className="space-y-1.5">
            {item.painItems.map((p, j) => (
              <li key={j} className="flex items-start gap-2 text-xs text-red-500/80">
                <span className="text-red-300 mt-0.5 shrink-0">✕</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Arrow between columns */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            className="w-10 h-10 rounded-full bg-white border-2 flex items-center justify-center"
            style={{ borderColor: `${color}40` }}
          >
            <motion.div
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Solution Side */}
        <div className="p-6" style={{ background: 'rgba(0, 167, 196, 0.03)' }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-arctic-cyan" />
            <span className="text-xs font-semibold text-arctic-cyan uppercase tracking-wider">{t('solution.ourSolution')}</span>
          </div>
          <ul className="space-y-2">
            {item.solutionItems.map((s, j) => (
              <li key={j} className="flex items-start gap-2 text-xs text-carbon-navy/80">
                <span className="text-emerald-teal mt-0.5 shrink-0">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile: stacked */}
      <div className="lg:hidden">
        {/* Pain Point */}
        <div className="p-5" style={{ background: 'rgba(239, 68, 68, 0.03)' }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
            <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">{t('solution.painPoint')}</span>
          </div>
          <p className="text-sm text-graphite/70 mb-2">{lang === 'en' ? item.painPoint.en : item.painPoint.zh}</p>
          <ul className="space-y-1">
            {item.painItems.map((p, j) => (
              <li key={j} className="flex items-start gap-2 text-xs text-red-500/70">
                <span className="text-red-300 mt-0.5 shrink-0">✕</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Arrow */}
        <div className="flex justify-center py-2 bg-white/50">
          <motion.div
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </div>

        {/* Solution */}
        <div className="p-5" style={{ background: 'rgba(0, 167, 196, 0.03)' }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1.5 h-1.5 rounded-full bg-arctic-cyan" />
            <span className="text-xs font-semibold text-arctic-cyan uppercase tracking-wider">{t('solution.ourSolution')}</span>
          </div>
          <ul className="space-y-1.5">
            {item.solutionItems.map((s, j) => (
              <li key={j} className="flex items-start gap-2 text-xs text-carbon-navy/70">
                <span className="text-emerald-teal mt-0.5 shrink-0">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
