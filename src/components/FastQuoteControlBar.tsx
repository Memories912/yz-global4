import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const steps = [
  { labelKey: 'fastTrack.step1', subKey: 'fastTrack.step1', highlight: false, valueKey: null },
  { labelKey: 'fastTrack.step2', subKey: 'fastTrack.step2', highlight: true, valueKey: 'fastTrack.step2value' },
  { labelKey: 'fastTrack.step3', subKey: 'fastTrack.step3', highlight: true, valueKey: 'fastTrack.step3value' },
  { labelKey: 'fastTrack.step4', subKey: 'fastTrack.step4', highlight: false, valueKey: null },
  { labelKey: 'fastTrack.step5', subKey: 'fastTrack.step5', highlight: false, valueKey: null },
  { labelKey: 'fastTrack.step6', subKey: 'fastTrack.step6', highlight: false, valueKey: null },
  { labelKey: 'fastTrack.step7', subKey: 'fastTrack.step7', highlight: false, valueKey: null },
];

export default function FastQuoteControlBar() {
  const { t } = useLanguage();

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold tracking-widest text-arctic-cyan uppercase">{t('fastTrack.label')}</p>
          <h2 className="text-3xl font-bold text-carbon-navy mt-1">{t('fastTrack.title')}</h2>
        </div>

        {/* Desktop Pipeline */}
        <div className="hidden md:block">
          <div className="glass-card p-6 overflow-hidden">
            <div className="flex items-center gap-0">
              {steps.map((step, i) => (
                <div key={step.labelKey} className="flex-1 flex items-center min-w-0">
                  {/* Step */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="flex flex-col items-center text-center px-2"
                  >
                    <motion.div
                      className={`w-3 h-3 rounded-full mb-2 ${step.highlight ? 'bg-arctic-cyan' : 'bg-cool-silver'}`}
                      animate={step.highlight ? { scale: [1, 1.3, 1] } : {}}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    />
                    <span className="text-[11px] font-semibold text-carbon-navy whitespace-nowrap">{t(step.labelKey)}</span>
                    {step.highlight && step.valueKey && (
                      <span className="text-[10px] font-bold text-signal-blue mt-0.5">{t(step.valueKey)}</span>
                    )}
                  </motion.div>

                  {/* Connector */}
                  {i < steps.length - 1 && (
                    <div className="flex-1 h-px mx-2 relative overflow-hidden">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-cool-silver/40 via-arctic-cyan/40 to-cool-silver/40"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Pipeline */}
        <div className="md:hidden space-y-2">
          {steps.map((step, i) => (
            <motion.div
              key={step.labelKey}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="flex items-center gap-3"
            >
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${step.highlight ? 'bg-arctic-cyan' : 'bg-cool-silver'}`} />
                {i < steps.length - 1 && <div className="w-px h-6 bg-cool-silver/60" />}
              </div>
              <div className="flex-1 glass-card px-4 py-2.5 flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-carbon-navy">{t(step.labelKey)}</span>
                </div>
                {step.highlight && step.valueKey && (
                  <span className="text-xs font-bold text-signal-blue">{t(step.valueKey)}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
