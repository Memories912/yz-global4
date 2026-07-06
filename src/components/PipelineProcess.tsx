import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { processSteps } from '../data/process';
import { useLanguage } from '../context/LanguageContext';

const statusColors = ['#00A7C4', '#2563EB', '#0F9F8F', '#7C3AED', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#14B8A6', '#6366F1'];

export default function PipelineProcess() {
  const { t, lang } = useLanguage();

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold tracking-widest text-arctic-cyan uppercase">{t('pipeline.label')}</p>
          <h2 className="text-4xl font-bold text-carbon-navy mt-2">{t('pipeline.title')}</h2>
        </div>

        {/* Desktop two-row pipeline */}
        <div className="hidden md:block space-y-12">
          {[0, 1].map((row) => (
            <div key={row} className="relative">
              <div className="grid grid-cols-5 gap-4">
                {processSteps.slice(row * 5, row * 5 + 5).map((step, i) => {
                  const idx = row * 5 + i;
                  const color = statusColors[idx % statusColors.length];
                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      className="glass-card p-5 glass-card-hover group relative"
                    >
                      {/* Step number */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-lg font-bold" style={{ color }}>{step.step}</span>
                        <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                      </div>

                      <h3 className="text-sm font-bold text-carbon-navy">{lang === 'en' ? step.titleEn : step.titleZh}</h3>

                      <ul className="space-y-1 mb-3">
                        {step.items.map((item, j) => (
                          <li key={j} className="flex items-start gap-1.5">
                            <div className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: color, opacity: 0.5 }} />
                            <span className="text-[11px] text-graphite/60">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 border-t border-cool-silver/40">
                        <p className="text-[10px] font-semibold text-emerald-teal">{lang === 'en' ? step.resultEn : step.resultZh}</p>
                      </div>

                      {/* Connector line between steps */}
                      {i < 4 && (
                        <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-px overflow-hidden">
                          <motion.div
                            className="h-full w-full"
                            style={{
                              background: `linear-gradient(90deg, ${color}, ${statusColors[(idx + 1) % statusColors.length]})`,
                              animation: 'lineFlow 2s ease-in-out infinite',
                            }}
                          />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Row connector */}
              {row === 0 && (
                <div className="flex justify-center mt-2">
                  <motion.div
                    className="w-8 h-8 rounded-full bg-mist-blue border border-cool-silver flex items-center justify-center"
                    animate={{ y: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00A7C4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                  </motion.div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden space-y-4">
          {processSteps.map((step, i) => {
            const color = statusColors[i % statusColors.length];
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="flex items-start gap-3"
              >
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: color }}>
                    {step.id}
                  </div>
                  {i < processSteps.length - 1 && <div className="w-px h-8" style={{ background: `${color}30` }} />}
                </div>
                <div className="flex-1 glass-card p-4">
                  <h4 className="text-sm font-bold text-carbon-navy">{lang === 'en' ? step.titleEn : step.titleZh}</h4>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {step.items.map((item, j) => (
                      <span key={j} className="text-[10px] px-2 py-0.5 rounded-full bg-mist-blue text-graphite/70">{item}</span>
                    ))}
                  </div>
                  <p className="text-xs font-medium text-emerald-teal">{lang === 'en' ? step.resultEn : step.resultZh}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-base font-medium text-carbon-navy">{t('pipeline.ctaTitle')}</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 mt-4 px-6 py-3 rounded-full bg-deep-ocean text-white text-sm font-medium hover:-translate-y-0.5 transition-all duration-300"
          >
            {t('pipeline.ctaBtn')} <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
