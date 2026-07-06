import { motion } from 'motion/react';
import { Send, MessageCircle, Mail, Clock, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const contactMethods = [
  { icon: MessageCircle, label: 'WhatsApp', color: '#25D366' },
  { icon: MessageCircle, label: 'WeChat', color: '#07C160' },
  { icon: MessageCircle, label: 'KakaoTalk', color: '#FEE500' },
  { icon: Mail, label: 'Email', color: '#2563EB' },
];

const statusStepKeys = [
  'contact.step1',
  'contact.step2',
  'contact.step3',
  'contact.step4',
  'contact.step5',
];

export default function ContactConsole() {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* Form - takes 3 columns */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="lg:col-span-3"
      >
        <div className="glass-card p-6 md:p-8">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-arctic-cyan animate-pulse-soft" />
            <span className="text-xs font-semibold text-carbon-navy uppercase tracking-wider">{t('contact.formTitle')}</span>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label={t('contact.formName')} />
              <InputField label={t('contact.formCompany')} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label={t('contact.formCountry')} />
              <InputField label={t('contact.formEmail')} type="email" />
            </div>
            <InputField label={t('contact.formSocial')} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label={t('contact.formCategory')} />
              <InputField label={t('contact.formQuantity')} />
            </div>
            <InputField label={t('contact.formImage')} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField label={t('contact.formMarket')} />
              <InputField label={t('contact.formCert')} />
            </div>
            <div>
              <label className="block text-xs font-medium text-carbon-navy mb-1.5">{t('contact.formMessage')}</label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white border border-cool-silver/60 text-sm text-carbon-navy placeholder:text-graphite/30 focus:outline-none focus:border-arctic-cyan transition-colors resize-none"
                placeholder={t('contact.formPlaceholder')}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-carbon-navy mb-1.5">{t('contact.formMethod')}</label>
                <select className="w-full px-4 py-3 rounded-xl bg-white border border-cool-silver/60 text-sm text-carbon-navy focus:outline-none focus:border-arctic-cyan transition-colors">
                  <option>WhatsApp</option>
                  <option>WeChat</option>
                  <option>KakaoTalk</option>
                  <option>Email</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-deep-ocean text-white text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-deep-ocean/20"
            >
              <Send size={16} />
              <span>{t('contact.submit')}</span>
            </button>
          </form>
        </div>
      </motion.div>

      {/* Right Sidebar - 2 columns */}
      <div className="lg:col-span-2 space-y-5">
        {/* Quick Quote Tips */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-card p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <Clock size={16} className="text-signal-blue" />
            <span className="text-xs font-semibold text-carbon-navy uppercase">{t('contact.quickTips')}</span>
          </div>
          <p className="text-xs text-signal-blue font-medium mb-2">{t('contact.quickTipsSub')}</p>
          <ul className="space-y-1.5">
            {[
              'contact.tip1',
              'contact.tip2',
              'contact.tip3',
              'contact.tip4',
              'contact.tip5',
              'contact.tip6',
            ].map((key, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-graphite/70">
                <div className="w-1 h-1 rounded-full mt-1.5 shrink-0 bg-signal-blue/50" />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Channels */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <MessageCircle size={16} className="text-arctic-cyan" />
            <span className="text-xs font-semibold text-carbon-navy uppercase">{t('contact.channels')}</span>
          </div>
          <div className="space-y-2">
            {contactMethods.map((method) => (
              <div key={method.label} className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white border border-cool-silver/40 hover:border-arctic-cyan/30 transition-colors">
                <method.icon size={16} style={{ color: method.color }} />
                <span className="text-xs font-medium text-carbon-navy">{method.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Project Status Preview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle size={16} className="text-emerald-teal" />
            <span className="text-xs font-semibold text-carbon-navy uppercase">{t('contact.afterSubmit')}</span>
          </div>
          <div className="space-y-0">
            {statusStepKeys.map((key, i) => (
              <div key={key} className="flex items-center gap-3 py-2 border-b border-cool-silver/20 last:border-0">
                <div className="w-6 h-6 rounded-full bg-emerald-teal/10 flex items-center justify-center">
                  <span className="text-[10px] font-bold text-emerald-teal">{i + 1}</span>
                </div>
                <div>
                  <p className="text-xs font-medium text-carbon-navy">{t(key)}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InputField({ label, type = 'text' }: { label: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs font-medium text-carbon-navy mb-1.5">{label}</label>
      <input
        type={type}
        className="w-full px-4 py-3 rounded-xl bg-white border border-cool-silver/60 text-sm text-carbon-navy placeholder:text-graphite/30 focus:outline-none focus:border-arctic-cyan transition-colors"
        placeholder={`Enter ${label.split(' ')[0]}...`}
      />
    </div>
  );
}
